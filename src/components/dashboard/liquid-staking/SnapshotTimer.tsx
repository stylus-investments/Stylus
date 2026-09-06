'use client'
import { useEffect, useState } from 'react'
export default function SnapshotTimer({ nextSnapshot }: { nextSnapshot: string }) {
  const [remaining, setRemaining] = useState<number | null>(null)
  useEffect(() => { const update = () => setRemaining(Math.max(0, new Date(nextSnapshot).getTime() - Date.now())); update(); const timer = setInterval(update, 1000); return () => clearInterval(timer) }, [nextSnapshot])
  const seconds = Math.floor((remaining || 0) / 1000)
  return <section className="dashboard-section p-6"><h3 className="text-sm font-medium text-muted-foreground">Time until snapshot</h3><div className="mt-6 grid grid-cols-4 gap-2">{[['Days', Math.floor(seconds / 86400)], ['Hrs', Math.floor(seconds / 3600) % 24], ['Min', Math.floor(seconds / 60) % 60], ['Sec', seconds % 60]].map(([label, value]) => <div key={label} className="rounded-lg bg-background py-3 text-center"><p className="text-xl font-semibold">{remaining === null ? '—' : String(value).padStart(2, '0')}</p><p className="mt-1 text-[10px] text-muted-foreground">{label}</p></div>)}</div><p className="mt-5 text-xs text-muted-foreground">{remaining === 0 ? 'Waiting for the next scheduled snapshot.' : 'Countdown shown in your current session.'}</p></section>
}
