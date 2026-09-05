import Image from 'next/image'
import { ArrowDownLeft, ArrowUpRight, Bell, ChevronDown, Coins, EyeOff, Wallet } from 'lucide-react'

const assets = [
  { name: 'SAVE', label: 'Savern', image: 'save.svg' },
  { name: 'sPHP', label: 'Philippine Peso', image: 'sphp.svg' },
  { name: 'USDC', label: 'USD Coin', image: 'usdc.png' },
]

export function WalletPreview() {
  return (
      <figure className="relative overflow-hidden rounded-2xl border border-border/40 bg-background shadow-2xl shadow-primary/10">
        <figcaption className="sr-only">
          Stylus wallet preview, based on the dashboard: total balance, Send,
          Receive, Cashout, and Fee actions, with Assets, Status, and Cashouts tabs.
          Balances are hidden. This is an illustration, not a connected wallet.
        </figcaption>
        <div aria-hidden="true">
          <div className="flex h-14 items-center justify-between border-b border-border/30 px-4 sm:px-6">
            <div className="flex items-center gap-2">
              <Image src="/icons/logo/logo.svg" alt="" width={23} height={23} />
              <span className="text-sm font-semibold tracking-tight">stylus.</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <Bell size={13} />
              <span className="flex items-center gap-1.5 rounded-md border border-border/40 px-2 py-1 text-[9px]">USD <ChevronDown size={10} /></span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary"><Wallet size={12} /></span>
            </div>
          </div>

          <div className="px-4 pb-2 pt-5 sm:px-6">
            <div className="text-center">
              <p className="flex items-center justify-center gap-2 text-[10px] text-muted-foreground">Total Balance <EyeOff size={12} /></p>
              <p className="my-2 text-[28px] font-medium leading-9 tracking-[.13em]">$ ••••••</p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-[8px] text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> Base network</span>
            </div>

            <div className="mx-auto my-5 grid max-w-[310px] grid-cols-4 gap-3">
              {[
                { label: 'Send', icon: ArrowUpRight },
                { label: 'Receive', icon: ArrowDownLeft },
                { label: 'Cashout', icon: Wallet },
                { label: 'Fee', icon: Coins },
              ].map(({ label, icon: Icon }) => (
                <div key={label} className="flex flex-col items-center gap-1.5">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full ${label === 'Send' ? 'bg-primary text-black' : 'border border-border/30 bg-card text-foreground'}`}><Icon size={14} /></span>
                  <span className="text-[9px] text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 rounded-lg bg-card p-1 text-center text-[10px]">
              {['Assets', 'Status', 'Cashouts'].map((tab, index) => (
                <span key={tab} className={`relative rounded-md py-2 ${index === 0 ? 'bg-background font-medium text-foreground shadow-sm' : 'text-muted-foreground'}`}>
                  {tab}
                  {index === 0 && <span className="absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-primary" />}
                </span>
              ))}
            </div>

            <div className="mt-3 flex justify-between px-1 text-[8px] uppercase tracking-wider text-muted-foreground"><span>Asset</span><span>Balance</span></div>
            {assets.map(asset => (
              <div key={asset.name} className="flex items-center gap-2.5 border-b border-border/20 py-2.5 last:border-0">
                <Image src={`/icons/token/${asset.image}`} alt="" width={26} height={26} />
                <div><p className="text-[11px] font-medium">{asset.name}</p><p className="mt-0.5 text-[8px] text-muted-foreground">{asset.label}</p></div>
                <div className="ml-auto text-right"><p className="text-xs tracking-[.15em]">••••••</p><p className="mt-0.5 text-[8px] text-muted-foreground">Balance hidden</p></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between border-t border-border/20 px-4 py-2.5 text-[8px] text-muted-foreground sm:px-6"><span>Wallet overview</span><span className="uppercase tracking-wider">Product preview</span></div>
        </div>
      </figure>
  )
}
