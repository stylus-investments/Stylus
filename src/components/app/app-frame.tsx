'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Wallet, Layers, Users, UserRound, Activity, ClipboardList, ArrowDownLeft, ArrowUpRight as Outgoing, LayoutDashboard } from 'lucide-react'

const dashboard = [
  { href: '/dashboard/wallet', label: 'Wallet', icon: Wallet },
  { href: '/dashboard/project', label: 'Projects', icon: Layers },
  { href: '/dashboard/referrals', label: 'Referrals', icon: Users },
  { href: '/dashboard/reward', label: 'Rewards', icon: Activity },
  { href: '/dashboard/profile', label: 'Profile', icon: UserRound },
]
const admin = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  ...['User', 'Order', 'Package', 'Referral', 'Snapshot', 'Cashout', 'Cashin'].map((label, i) => ({ href: `/admin/${label.toLowerCase()}`, label: `${label}s`, icon: [Users, ClipboardList, Layers, Users, Activity, Outgoing, ArrowDownLeft][i] })),
]
export default function AppFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdmin = pathname.startsWith('/admin')
  const workspace = isAdmin || pathname.startsWith('/dashboard')
  if (pathname === '/') return <>{children}</>
  const links = isAdmin ? admin : dashboard
  return <div className={`app-ui min-h-screen bg-background font-sans text-foreground antialiased ${workspace ? 'app-workspace lg:pl-60' : ''}`}>
    {workspace && <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r bg-card px-5 py-7 lg:flex">
      <Link href="/" className="flex items-center gap-2.5 px-3 text-2xl font-bold tracking-tight"><Image src="/icons/logo/logo.svg" width={30} height={30} alt="" />stylus<span className="text-primary">.</span></Link>
      <p className="mb-4 mt-12 px-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{isAdmin ? 'Administration' : 'Your workspace'}</p>
      <nav aria-label={isAdmin ? 'Admin navigation' : 'Dashboard navigation'} className="space-y-1">{links.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || (href !== '/admin' && pathname.startsWith(`${href}/`))
        return <Link key={href} href={href} aria-current={active ? 'page' : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${active ? 'bg-primary/15 text-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}><Icon size={18} className={active ? 'text-primary' : ''} />{label}</Link>
      })}</nav>
      <div className="mt-auto rounded-2xl border bg-background p-4"><div className="flex items-center gap-2 text-xs font-semibold"><span className="h-2 w-2 rounded-full bg-blue-500" />Base network</div><p className="mt-2 text-xs leading-5 text-muted-foreground">Your connection to open finance.</p><Link href="/" className="mt-4 inline-flex items-center gap-2 text-xs font-medium">About Stylus <ArrowUpRight size={14} /></Link></div>
    </aside>}
    {children}
  </div>
}
