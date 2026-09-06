'use client'
import Link from 'next/link'
import { ArrowUpRight, ShieldCheck, ClipboardList } from 'lucide-react'
import { trpc } from '@/app/_trpc/client'
import { EmptyState, StatusBadge } from './ui/dashboard-ui'
export default function AccountStatus() {
  const { data, isLoading, error } = trpc.dashboard.getUserAccountStatus.useQuery()
  if (!data) return <EmptyState loading={isLoading} error={!!error} title={error ? 'Account status unavailable' : 'Loading account status'} />
  return <div className="grid gap-4 sm:grid-cols-2">{[{ icon: ShieldCheck, title: 'Profile verification', status: data.userStatus, description: 'Keep your identity and contact details up to date.', href: '/dashboard/profile', link: 'Manage profile' }, { icon: ClipboardList, title: 'Plan payments', status: data.hasUnpaidOrders ? 'Overdue' : 'On time', description: data.hasUnpaidOrders ? 'You have unpaid orders. Review your plan payments.' : 'No unpaid orders are currently reported.', href: '/dashboard/wallet/plans', link: 'View plans' }].map(({ icon: Icon, title, status, description, href, link }) => <section key={title} className="dashboard-section p-5 sm:p-6"><div className="flex items-center justify-between gap-3"><Icon size={20} className="text-muted-foreground" /><StatusBadge status={status} /></div><h3 className="mt-5 text-base font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p><Link href={href} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold">{link}<ArrowUpRight size={14} /></Link></section>)}</div>
}
