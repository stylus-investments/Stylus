'use client'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Search } from 'lucide-react'
import { useState } from 'react'
import { trpc } from '@/app/_trpc/client'
import useBalanceStore from '@/state/balanceStore'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { EmptyState, PanelHeading } from '../ui/dashboard-ui'

const icons: Record<string, string> = { sPHP: 'sphp.svg', sBTC: 'sbtc.svg', sHARD: 'sbtc.svg', sAVE: 'save.svg', USDC: 'usdc.png' }
export default function AssetsData() {
  const { data, isLoading, error, refetch } = trpc.dashboard.getWalletData.useQuery()
  const { currency, showBalance } = useBalanceStore()
  const [search, setSearch] = useState('')
  const assets = data?.balances.assets.filter(asset => `${asset.name} ${asset.symbol}`.toLowerCase().includes(search.toLowerCase()))
  const money = (value: string | number | undefined, precision = 2) => {
    if (!showBalance) return '••••••'
    if (value === undefined) return '—'
    return new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: precision, maximumFractionDigits: precision }).format(Number(value))
  }
  const change = (value: string | number) => <span className={`text-xs font-medium ${Number(value) > 0 ? 'text-emerald-700 dark:text-emerald-400' : Number(value) < 0 ? 'text-red-600 dark:text-red-400' : 'text-muted-foreground'}`}>{Number(value) > 0 ? '+' : ''}{Number(value).toFixed(2)}%</span>
  return <section className="dashboard-section overflow-hidden">
    <PanelHeading title="Your assets" description="Balances and market prices for your wallet."><div className="relative w-full sm:w-56"><Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Search assets" placeholder="Search assets" value={search} onChange={e => setSearch(e.target.value)} className="h-10 pl-9" /></div></PanelHeading>
    {isLoading ? <EmptyState loading title="Loading your assets" description="Fetching the latest wallet balances." /> : error ? <EmptyState error title="Assets couldn’t be loaded" description="Try again to refresh your wallet."><Button variant="outline" onClick={() => refetch()}>Try again</Button></EmptyState> : !assets?.length ? <EmptyState title={search ? 'No matching assets' : 'No assets yet'} description={search ? 'Try another token name or symbol.' : 'Receive supported tokens to see your balances here.'} /> : <>
      <div className="divide-y border-t md:hidden">{assets.map(asset => <Link key={asset.address} href={`/dashboard/wallet/assets/${asset.address}?${new URLSearchParams({ tokenLogo: asset.logo, tokenSymbol: asset.symbol, tokenName: asset.name })}`} className="block px-5 py-5 transition hover:bg-muted/50">
        <div className="flex items-center gap-3"><Image src={icons[asset.symbol] ? `/icons/token/${icons[asset.symbol]}` : '/icons/logo/logo.svg'} alt="" width={38} height={38} className="rounded-full" /><div className="min-w-0"><p className="text-sm font-semibold">{asset.symbol}</p><p className="mt-1 truncate text-xs text-muted-foreground">{asset.name}</p></div><div className="ml-auto text-right"><p className="text-sm font-semibold">{money(asset.total_value_array.find(v => v.currency === currency)?.amount)}</p><p className="mt-1 text-xs text-muted-foreground">{showBalance ? Number(asset.amount).toLocaleString('en-US', { maximumFractionDigits: 6 }) : '••••••'} {asset.symbol}</p></div><ChevronRight size={15} className="text-muted-foreground" /></div>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground"><span>Price {money(asset.value_array.find(v => v.currency === currency)?.amount, 4)}</span><span>24h {change(asset.change)}</span></div>
      </Link>)}</div>
      <div className="hidden md:block"><Table><TableHeader><TableRow><TableHead>Asset</TableHead><TableHead className="text-right">Price</TableHead><TableHead className="text-right">24h change</TableHead><TableHead className="text-right">Balance</TableHead><TableHead className="text-right">Total value</TableHead></TableRow></TableHeader><TableBody>{assets.map(asset => <TableRow key={asset.address}>
        <TableCell><Link className="flex items-center gap-3 rounded-lg focus-visible:ring-2 focus-visible:ring-ring" href={`/dashboard/wallet/assets/${asset.address}?${new URLSearchParams({ tokenLogo: asset.logo, tokenSymbol: asset.symbol, tokenName: asset.name })}`}><Image src={icons[asset.symbol] ? `/icons/token/${icons[asset.symbol]}` : '/icons/logo/logo.svg'} alt="" width={36} height={36} className="rounded-full" /><span><span className="block font-semibold">{asset.symbol}</span><span className="mt-1 block text-xs text-muted-foreground">{asset.name}</span></span><ChevronRight size={14} className="text-muted-foreground" /></Link></TableCell>
        <TableCell className="text-right">{money(asset.value_array.find(v => v.currency === currency)?.amount, 4)}</TableCell><TableCell className="text-right">{change(asset.change)}</TableCell><TableCell className="text-right">{showBalance ? Number(asset.amount).toLocaleString('en-US', { maximumFractionDigits: 6 }) : '••••••'}</TableCell><TableCell className="text-right font-semibold">{money(asset.total_value_array.find(v => v.currency === currency)?.amount)}</TableCell>
      </TableRow>)}</TableBody></Table></div>
    </>}
  </section>
}
