'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { Layers3, MessageCircle } from 'lucide-react'
import { WalletPreview } from './wallet-preview'

export function HeroPreview() {
  const reducedMotion = useReducedMotion()
  const float = (distance: number, duration: number) => ({
    animate: reducedMotion ? { y: 0 } : { y: [0, distance, 0] },
    transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
  })

  return (
    <div className="relative mx-auto my-8 w-full max-w-[510px] py-10 sm:px-3 lg:my-0">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 inset-y-12 rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-5 inset-y-12 rotate-3 rounded-2xl border border-primary/20 bg-primary/5" />

      <WalletPreview />

      <motion.div {...float(-6, 5)} className="pointer-events-none absolute -top-1 left-0 z-10 flex items-center gap-2.5 rounded-xl border border-border/40 bg-background/95 px-3 py-2.5 shadow-lg shadow-primary/10 backdrop-blur sm:-left-5 sm:top-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary"><MessageCircle size={16} /></span>
        <div><p className="text-[11px] font-medium">Your wallet. One place.</p><p className="mt-0.5 text-[9px] text-muted-foreground">A clearer view of your assets.</p></div>
      </motion.div>
      <motion.div aria-hidden="true" {...float(7, 6)} className="pointer-events-none absolute right-2 top-0 flex h-12 w-12 items-center justify-center rounded-2xl border border-border/40 bg-background shadow-lg shadow-primary/10 sm:-right-2 sm:top-7">
        <Image src="/icons/token/usdc.png" alt="" width={30} height={30} />
      </motion.div>
      <motion.div aria-hidden="true" {...float(-5, 5.5)} className="pointer-events-none absolute bottom-0 left-3 flex h-12 w-12 items-center justify-center rounded-full border border-border/40 bg-background shadow-lg shadow-primary/10 sm:-left-3 sm:bottom-7">
        <Image src="/icons/token/sphp.svg" alt="" width={30} height={30} />
      </motion.div>
      <motion.div {...float(5, 6.5)} className="pointer-events-none absolute -bottom-2 right-0 z-10 flex items-center gap-2.5 rounded-xl border border-border/40 bg-background/95 px-3 py-2.5 shadow-lg shadow-primary/10 backdrop-blur sm:-right-5 sm:bottom-0">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary"><Layers3 size={16} /></span>
        <div><p className="text-[11px] font-medium">More to explore</p><p className="mt-0.5 text-[9px] text-muted-foreground">Staking, rewards & community.</p></div>
      </motion.div>
    </div>
  )
}
