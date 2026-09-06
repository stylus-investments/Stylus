'use client'
import { useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import usePaginationStore from '@/state/paginationStore'
import { Button } from '../ui/button'

export default function TablePagination({ data }: { data: any[] }) {
  const { currentPage, itemsPerPage, getTotalPages, setCurrentPage, goToPreviousPage, goToNextPage } = usePaginationStore()
  const pages = getTotalPages(data)
  useEffect(() => { if (currentPage > pages) setCurrentPage(pages) }, [currentPage, pages, setCurrentPage])
  return <footer className="flex flex-wrap items-center justify-between gap-4 border-t px-5 py-4 text-xs text-muted-foreground"><p>{data.length ? `${(currentPage - 1) * itemsPerPage + 1}–${Math.min(currentPage * itemsPerPage, data.length)} of ${data.length} records` : '0 records'}</p><div className="flex items-center gap-2"><Button type="button" variant="outline" size="icon" className="h-9 w-9" aria-label="Previous page" disabled={currentPage <= 1} onClick={goToPreviousPage}><ChevronLeft size={16} /></Button><span className="px-2">{currentPage} / {pages}</span><Button type="button" variant="outline" size="icon" className="h-9 w-9" aria-label="Next page" disabled={currentPage >= pages} onClick={() => goToNextPage(data)}><ChevronRight size={16} /></Button></div></footer>
}
