import AdminHeader from '@/components/admin/admin-header'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export default function AdminPage() {
  return <><AdminHeader currentPage="admin" /><main className="padding py-28"><p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Administration</p><h1 className="mt-3 text-3xl font-bold">Operations overview</h1><p className="mt-3 text-sm text-muted-foreground">Manage accounts, review transactions, and maintain the Stylus ecosystem.</p><div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{[
    ['User', 'Manage accounts and review profile details.'], ['Order', 'Review orders and follow their progress.'], ['Package', 'Create and manage available plans.'], ['Referral', 'Review the referral network.'], ['Snapshot', 'Review recorded account snapshots.'], ['Cashout', 'Review withdrawal requests.'], ['Cashin', 'Review incoming funds.'],
  ].map(([name, description]) => <Link key={name} href={`/admin/${name.toLowerCase()}`} className="group rounded-2xl border bg-card p-6 transition hover:border-primary/60"><div className="flex items-center justify-between"><h2 className="font-semibold">{name}s</h2><ArrowUpRight size={18} className="text-muted-foreground group-hover:text-primary" /></div><p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p></Link>)}</div></main></>
}
