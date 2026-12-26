import type { currency_conversion } from "@prisma/client"
import { SAVE, SPHP, USDC_ADDRESS } from "./token_address"
import { calculateBalanceArray } from "./balances"

// Server-only Base mainnet access. Never include URLs or request bodies in errors.
function apiKey() {
    const key = process.env.ALCHEMY_BASE_API_KEY?.trim()
    if (!key || !/^[A-Za-z0-9_-]+$/.test(key)) throw new Error("Base provider is not configured")
    return key
}

const baseRpcUrl = () => 'https://base-mainnet.g.alchemy.com/v2/' + apiKey()

async function post(url: string, body: unknown) {
    for (let attempt = 0; attempt < 3; attempt++) {
        const res = await fetch(url, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body), cache: "no-store", redirect: "error",
            signal: AbortSignal.timeout(7000)
        }).catch(() => { throw new Error("Base provider unavailable") })
        if (res.status === 429 && attempt < 2) {
            await new Promise(resolve => setTimeout(resolve, 600 * (attempt + 1)))
            continue
        }
        if (!res.ok) throw new Error("Base provider HTTP " + res.status)
        return res.json().catch(() => { throw new Error("Invalid provider response") })
    }
    throw new Error("Base provider unavailable")
}

async function rpc(method: "eth_blockNumber" | "eth_call", params: unknown[]) {
    const json = await post(baseRpcUrl(), { jsonrpc: "2.0", id: 1, method, params })
    if (json?.error || json?.id !== 1 || json?.result == null) {
        throw new Error("Base request failed for " + method)
    }
    return json.result
}

async function usdcUsd(contract: string): Promise<number> {
    const address = normalize(contract)
    const result = await post('https://api.g.alchemy.com/prices/v1/' + apiKey() + '/tokens/by-address', {
        addresses: [{ network: 'base-mainnet', address }]
    })
    const token = result?.data?.[0]
    const price = Number(token?.prices?.find((p: {currency: string}) => p.currency?.toLowerCase() === 'usd')?.value)
    if (token?.network !== 'base-mainnet' || token?.address?.toLowerCase() !== address ||
        token?.error || !Number.isFinite(price) || price <= 0) throw new Error('USDC price unavailable')
    return price
}

function normalize(address: string) {
    if (!/^0x[0-9a-f]{40}$/i.test(address)) throw new Error('Invalid Base address')
    return address.toLowerCase()
}

async function readUint(to: string, data: string, block: string): Promise<bigint> {
    const raw = await rpc('eth_call', [{ to: normalize(to), data }, block])
    if (typeof raw !== 'string' || !/^0x[0-9a-f]{64}$/i.test(raw)) throw new Error('Invalid token result')
    return BigInt(raw)
}

async function decimals(token: string, block: string) {
    const n = Number(await readUint(token, '0x313ce567', block))
    if (n > 255) throw new Error('Invalid token decimals')
    return n
}

// Preserve uint256 precision until the presentation layer.
function units(value: bigint, places: number) {
    const digits = value.toString().padStart(places + 1, '0')
    if (!places) return digits
    return (digits.slice(0, -places) + '.' + digits.slice(-places)).replace(/0+$/, '').replace(/\.$/, '')
}

async function balanceOf(token: string, account: string, block: string) {
    const data = '0x70a08231' + normalize(account).slice(2).padStart(64, '0')
    return readUint(token, data, block)
}

async function blockNumber(): Promise<string> {
    const block = await rpc('eth_blockNumber', [])
    if (typeof block !== 'string' || !/^0x[0-9a-f]+$/i.test(block)) throw new Error('Invalid Base block')
    return block
}

async function tokenBalance(token: string, account: string, block = 'latest') {
    const [raw, places] = await Promise.all([balanceOf(token, account, block), decimals(token, block)])
    return units(raw, places)
}

type Quote = { usd: number, change: number | null }
type Currency = currency_conversion[]

// Cache only market data, never wallet addresses or balances. Failed requests can be retried.
function memo<T>(load: () => Promise<T>) {
    let entry: { expires: number, pending: Promise<T> } | undefined
    return () => {
        if (entry && entry.expires > Date.now()) return entry.pending
        const pending: Promise<T> = load().catch(error => {
            if (entry?.pending === pending) entry = undefined
            throw error
        })
        entry = { expires: Date.now() + 60000, pending }
        return pending
    }
}

async function coinGecko(): Promise<Quote> {
    const address = USDC_ADDRESS.toLowerCase()
    const query = 'token_price/base?contract_addresses=' + address
    const key = process.env.COINGECKO_API_KEY
    try {
        const res = await fetch('https://api.coingecko.com/api/v3/simple/' + query +
            '&vs_currencies=usd&precision=full&include_24hr_change=true', {
            headers: key ? { 'x-cg-demo-api-key': key } : {}, cache: 'no-store',
            signal: AbortSignal.timeout(4500)
        })
        if (!res.ok) throw new Error()
        const data = (await res.json())[address]
        if (!Number.isFinite(data?.usd) || data.usd <= 0) throw new Error()
        return { usd: data.usd, change: Number.isFinite(data.usd_24h_change) ? data.usd_24h_change : null }
    } catch {
        throw new Error('Market data unavailable')
    }
}

const usdcQuote = memo(coinGecko)
const getUsdcPrice = memo(async () => {
    try {
        return await usdcUsd(USDC_ADDRESS)
    } catch {
        return (await usdcQuote()).usd
    }
})


const tokens = [
    { address: SPHP, symbol: "sPHP", name: "SPHP", logo: "/icons/token/sphp.svg" },
    { address: SAVE, symbol: "sAVE", name: "SAVE", logo: "/icons/token/save.svg" }
]

export function isWalletAsset(address: string) {
    return tokens.some(t => t.address.toLowerCase() === address.toLowerCase())
}

// This read path has no signer. Keep the token list available to the existing
// Send picker even when one of the network requests fails.
export async function readWalletBalances(wallet: string, rates: Currency, only?: string) {
    const selected = only ? tokens.filter(t => t.address.toLowerCase() === only.toLowerCase()) : tokens
    const usable = rates.filter(row => Number.isFinite(Number(row.conversion_rate)) && Number(row.conversion_rate) > 0)
    const php = Number(usable.find(row => row.currency === "PHP")?.conversion_rate)
    const convert = (usd: number | null) => usd === null ? [] :
        calculateBalanceArray({ currencyExchangeRate: usable, balance: String(usd) })
    const balances = async () => {
        const block = await blockNumber().catch(() => null)
        return Promise.all(selected.map(t => block === null ? null :
            tokenBalance(t.address, wallet, block).catch(() => null)))
    }
    const [amounts, usd, market] = await Promise.all([
        balances(), getUsdcPrice().catch(() => null), usdcQuote().catch(() => null)
    ])
    const assets = selected.map((token, i) => {
        const isPhp = token.address === SPHP
        const amount = amounts[i]
        const unit = usd === null || (isPhp && !php) ? null : isPhp ? usd / php : usd
        const change = market?.change == null || (isPhp && !php) ? null :
            (isPhp ? market.change / 100 * php : market.change).toFixed(4)
        const total = amount === null || unit === null ? null : Number(amount) * unit
        const value = unit === null ? null : unit.toFixed(6)
        return {
            ...token, amount, change, value, price: value, value_array: convert(unit),
            total_value: total === null ? null : total.toFixed(6), total_value_array: convert(total)
        }
    })
    const sPhp = assets.find(t => t.address === SPHP)?.amount
    const sAve = assets.find(t => t.address === SAVE)?.amount
    // Keep the legacy aggregate formula. Never report a partial total as a full balance.
    const total = !php || usd === null || sPhp == null || sAve == null ? null :
        Number(sPhp) / php + Number(sAve) * usd
    return { assets, current_save_balance: sAve, currentBalances: convert(total) }
}
