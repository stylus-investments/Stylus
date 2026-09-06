'use client'
import { Eye, EyeOff, ArrowUpRight, Wallet } from 'lucide-react'
import Link from 'next/link'
import useBalanceStore from '@/state/balanceStore'
import { trpc } from '@/app/_trpc/client'
import { Skeleton } from '@/components/ui/skeleton'

export default function BalancesHeader() {
  const { data, isError } = trpc.dashboard.getWalletData.useQuery(undefined, { refetchOnMount: false })
  const { currency, showBalance, setShowBalance } = useBalanceStore()
  const balance = data?.balances.currentBalances.find(item => item.currency === currency)
  return <div className="padding"><div className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
    <section className="relative overflow-hidden rounded-2xl border border-primary/25 bg-card p-6 sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[36px] border-primary/[.06]" />
      <div className="relative flex items-center justify-between"><div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">Total wallet balance<button type="button" onClick={setShowBalance} aria-label={showBalance ? 'Hide balance' : 'Show balance'} className="rounded-lg p-2 transition hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring">{showBalance ? <Eye size={16} /> : <EyeOff size={16} />}</button></div><span className="rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold">{currency}</span></div>
      <div className="relative mt-5 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight tracking-[-.04em]">{!showBalance ? '••••••' : balance ? new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 2 }).format(Number(balance.amount)) : isError ? <span className="text-base text-muted-foreground">Balance unavailable</span> : <Skeleton className="h-14 w-48" />}</div>
      <p className="relative mt-6 flex items-center gap-2 text-xs text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-blue-500" />Assets on Base<span className="mx-1 text-border">/</span>Valued in {currency}</p>
    </section>
    <section className="flex flex-row items-center justify-between gap-4 rounded-2xl border bg-card p-4 sm:flex-col sm:items-start sm:p-8"><div><span className="mb-4 hidden h-10 w-10 sm:flex items-center justify-center rounded-xl bg-secondary"><Wallet size={19} /></span><h2 className="text-base font-semibold">Explore the ecosystem</h2><p className="mt-2 hidden max-w-xs text-sm leading-6 text-muted-foreground sm:block">Explore projects and review the plans available to you.</p></div><Link href="/dashboard/project" className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold sm:mt-5 sm:text-sm">Explore projects <ArrowUpRight size={16} /></Link></section>
  </div></div>
}
