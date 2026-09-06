'use client'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '../ui/button'
export default function TableServerPagination({ pagination }: { pagination: { totalPages: number; page: string; hasNextPage: boolean; hasPreviousPage: boolean; total: number } | undefined }) {
  const router = useRouter()
  if (!pagination) return null
  const { page, totalPages, total, hasNextPage, hasPreviousPage } = pagination
  const navigate = (next: number) => { const url = new URL(window.location.href); url.searchParams.set('page', String(next)); router.push(url.toString()) }
  return <footer className="flex flex-wrap items-center justify-between gap-4 border-t px-5 py-4 text-xs text-muted-foreground"><p>{total.toLocaleString()} records</p><div className="flex items-center gap-2"><Button type="button" variant="outline" size="icon" className="h-9 w-9" aria-label="Previous page" disabled={!hasPreviousPage} onClick={() => navigate(Number(page) - 1)}><ChevronLeft size={16} /></Button><span className="px-2">{page} / {Math.max(1, totalPages)}</span><Button type="button" variant="outline" size="icon" className="h-9 w-9" aria-label="Next page" disabled={!hasNextPage} onClick={() => navigate(Number(page) + 1)}><ChevronRight size={16} /></Button></div></footer>
}
