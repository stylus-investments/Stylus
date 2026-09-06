'use client'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Layers, ArrowLeftRight } from 'lucide-react'
import CreateInvestment from '../investment-plan/create-investment'
import BuySPHP from './sphp/buy-sphp'
import CashoutConvert from '../cashout/cashout-convert'
import ConvertSphpToSave from './sphp/convert-sphp-to-save'
import ConvertUsdcToSPHP from './sphp/convert-usdc-to-sphp'
import { Button } from '@/components/ui/button'
import { PageHeading } from '../ui/dashboard-ui'

export default function ProjectCards() {
  return <main className="padding space-y-8 py-28"><PageHeading eyebrow="Explore the ecosystem" title="Your next opportunity" description="Explore available plans, manage your positions, and convert between supported assets." />
    <div className="grid items-stretch gap-5 xl:grid-cols-2">
      <section className="dashboard-section flex flex-col overflow-hidden"><div className="border-b bg-primary/[.06] p-6 sm:p-8"><div className="flex items-center justify-between"><Image src="/icons/token/sbtc.svg" width={44} height={44} alt="sBTC" /><span className="rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground">Investment plans</span></div><h2 className="mt-7 text-2xl font-semibold">Build your sBTC position</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Choose a plan, review its duration and payment schedule, and track your contributions.</p></div><div className="flex flex-1 flex-col p-6 sm:p-8"><div className="flex items-start gap-3"><Layers size={18} className="mt-0.5 shrink-0 text-muted-foreground" /><p className="text-sm leading-6 text-muted-foreground">Review plan benefits and payment commitments before creating a position.</p></div><div className="mt-6 grid grid-cols-2 gap-3"><Button asChild variant="outline"><Link href="/dashboard/wallet/plans">My plans <ArrowUpRight size={16} /></Link></Button><CreateInvestment /></div></div></section>
      <section className="dashboard-section flex flex-col overflow-hidden"><div className="border-b bg-secondary/30 p-6 sm:p-8"><div className="flex items-center justify-between"><Image src="/icons/token/save.svg" width={44} height={44} alt="sAVE" /><span className="rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground">Liquid staking</span></div><h2 className="mt-7 text-2xl font-semibold">Explore sAVE</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Convert sPHP to sAVE and follow your staking balance and snapshots from your wallet.</p></div><div className="flex flex-1 flex-col p-6 sm:p-8"><div className="flex items-start gap-3"><ArrowLeftRight size={18} className="mt-0.5 shrink-0 text-muted-foreground" /><p className="text-sm leading-6 text-muted-foreground">Review the conversion amount before submitting your transaction.</p></div><div className="mt-6"><ConvertSphpToSave /></div></div></section>
    </div>
    <section className="dashboard-section"><div className="flex flex-wrap items-center justify-between gap-4 border-b p-6"><div className="flex items-center gap-3"><Image src="/icons/token/sphp.svg" width={40} height={40} alt="" /><div><h2 className="text-lg font-semibold">Manage sPHP</h2><p className="mt-1 text-sm text-muted-foreground">Add funds, withdraw, or convert your USDC.</p></div></div><Link href="/dashboard/wallet/sphp-orders" className="inline-flex items-center gap-2 text-xs font-semibold">Order history <ArrowUpRight size={15} /></Link></div><div className="grid divide-y lg:grid-cols-3 lg:divide-x lg:divide-y-0">{[{ title: 'Add funds', description: 'Purchase sPHP with an available payment method.', control: <BuySPHP /> }, { title: 'Cash out', description: 'Send sPHP to your chosen payment account.', control: <CashoutConvert /> }, { title: 'Convert USDC', description: 'Exchange USDC for sPHP in your wallet.', control: <ConvertUsdcToSPHP /> }].map(({ title, description, control }) => <div key={title} className="flex flex-col items-start p-6"><h3 className="text-sm font-semibold">{title}</h3><p className="mb-5 mt-2 text-sm leading-6 text-muted-foreground">{description}</p><div className="mt-auto">{control}</div></div>)}</div></section>
  </main>
}
