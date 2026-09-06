import Link from 'next/link'
import { Wallet, Layers, Users, UserRound, Gift } from 'lucide-react'
const links = [
  { href: '/dashboard/wallet', value: 'wallet', label: 'Wallet', icon: Wallet },
  { href: '/dashboard/project', value: 'project', label: 'Projects', icon: Layers },
  { href: '/dashboard/referrals', value: 'referrals', label: 'Referrals', icon: Users },
  { href: '/dashboard/reward', value: 'reward', label: 'Rewards', icon: Gift },
  { href: '/dashboard/profile', value: 'profile', label: 'Profile', icon: UserRound },
]
export default function DashboardLinksFooter({ currentPage }: { currentPage: string }) {
  return <nav aria-label="Mobile dashboard navigation" className="fixed inset-x-0 bottom-0 z-40 border-t bg-card/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"><div className="mx-auto grid h-[72px] max-w-lg grid-cols-5 items-center gap-1">{links.map(({ href, value, label, icon: Icon }) => <Link key={value} href={href} aria-current={currentPage === value ? 'page' : undefined} className={`flex min-h-14 flex-col items-center justify-center gap-1.5 rounded-xl text-[10px] font-medium transition ${currentPage === value ? 'bg-primary/10 text-foreground' : 'text-muted-foreground hover:bg-secondary'}`}><Icon size={20} strokeWidth={currentPage === value ? 2.25 : 1.75} /><span>{label}</span></Link>)}</div></nav>
}
