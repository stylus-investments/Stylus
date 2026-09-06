import React from 'react'
import { Inbox, LoaderCircle, AlertCircle, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export function PageHeading({ eyebrow, title, description, children }: { eyebrow?: string; title: string; description: string; children?: React.ReactNode }) {
  return <div className="flex flex-wrap items-end justify-between gap-5"><div>{eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[.12em] text-muted-foreground">{eyebrow}</p>}<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1><p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{description}</p></div>{children}</div>
}

export function PanelHeading({ title, description, children }: { title: string; description?: string; children?: React.ReactNode }) {
  return <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-6"><div><h2 className="text-base font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>}</div>{children}</div>
}

export function EmptyState({ title, description, loading = false, error = false, children }: { title: string; description?: string; loading?: boolean; error?: boolean; children?: React.ReactNode }) {
  const Icon = loading ? LoaderCircle : error ? AlertCircle : Inbox
  return <div role={error ? 'alert' : 'status'} className="dashboard-empty-state flex flex-col items-center justify-center px-5 py-12 text-center"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary"><Icon size={22} className={cn('text-muted-foreground', loading && 'animate-spin')} /></span><p className="text-sm font-semibold text-foreground">{title}</p>{description && <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{description}</p>}{children && <div className="mt-5">{children}</div>}</div>
}

export function StatusBadge({ children, status }: { children?: React.ReactNode; status: string }) {
  const value = status.toLowerCase()
  const tone = /^(verified|active|paid|completed|approved|rewarded|success|on time)$/.test(value) ? 'positive' : /^(invalid|rejected|failed|cancelled|canceled|overdue|forfeited|went below minimum)$/.test(value) ? 'negative' : /pending|holding|unpaid|processing|incomplete/.test(value) ? 'pending' : 'neutral'
  return <span className={`status-badge status-${tone}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{children || status.replaceAll('_', ' ').toLowerCase()}</span>
}

export const ActionButton = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof Button> & { icon: LucideIcon; label: string; description?: string }>(function ActionButton({ icon: Icon, label, description, className, ...props }, ref) {
  return <Button ref={ref} variant="outline" className={cn('wallet-action', className)} {...props}><span className="wallet-action-icon"><Icon size={20} /></span><span className="text-left"><span className="block text-sm font-semibold">{label}</span>{description && <span className="mt-1 hidden text-xs font-normal text-muted-foreground sm:block">{description}</span>}</span></Button>
})
