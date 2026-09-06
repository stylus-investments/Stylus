'use client'
import { useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Layers } from 'lucide-react'
import { trpc } from '@/app/_trpc/client'
import usePaginationStore from '@/state/paginationStore'
import { Button } from '@/components/ui/button'
import { PageHeading, EmptyState, StatusBadge } from '../ui/dashboard-ui'
import CreateInvestment from './create-investment'
import TablePagination from '../table-pagination'
export default function UserPlansTable() {
  const { data, isLoading, error, refetch } = trpc.investment.getUserInvestmentPlans.useQuery()
  const { currentPage, itemsPerPage, setCurrentPage } = usePaginationStore()
  useEffect(() => { setCurrentPage(1) }, [setCurrentPage])
  const plans = data?.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
  return <main className="padding space-y-7 py-28"><Link href="/dashboard/wallet" className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground"><ArrowLeft size={14} />Back to wallet</Link><PageHeading title="Your investment plans" description="Track your plans, review payment commitments, and open a plan to manage its payments."><div><CreateInvestment /></div></PageHeading>
    {isLoading ? <EmptyState loading title="Loading your plans" /> : error ? <EmptyState error title="Plans couldn’t be loaded"><Button variant="outline" onClick={() => refetch()}>Try again</Button></EmptyState> : !plans?.length ? <div className="dashboard-section"><EmptyState title="No investment plans yet" description="Explore the available durations and benefits to find a plan that fits your needs." /></div> : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{plans.map(plan => <section key={plan.id} className="dashboard-section overflow-hidden"><div className="p-6"><div className="mb-5 flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10"><Layers size={18} /></span><span className="text-xs text-muted-foreground">sBTC plan</span></div><h2 className="text-lg font-semibold">{plan.name}</h2><p className="mt-5 text-xs text-muted-foreground">Monthly payment</p><p className="mt-2 text-2xl font-semibold tracking-tight">₱{Number(plan.total_price).toLocaleString('en-US', { minimumFractionDigits: 2 })}</p><div className="mt-5 flex items-center justify-between gap-2 border-t pt-4 text-xs text-muted-foreground"><span>Profit protection</span><StatusBadge status={plan.profit_protection ? 'Included' : 'Not included'} /></div></div><Link href={`/dashboard/wallet/plans/${plan.id}`} className="flex items-center justify-between border-t bg-background/50 px-6 py-4 text-sm font-semibold transition hover:bg-secondary">View payments<ArrowUpRight size={16} /></Link></section>)}</div>}
    {data && <TablePagination data={data} />}
  </main>
}
