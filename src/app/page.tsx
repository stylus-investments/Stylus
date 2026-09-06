import type { Metadata } from 'next'
import Portfolio from '@/components/portfolio/portfolio'

export const metadata: Metadata = {
  title: 'Stylus — Your DeFi hub on Base',
  description: 'Discover Stylus: a connected ecosystem for digital assets, liquid staking, and the Savern community on Base.',
}

export default function HomePage() {
  return <Portfolio />
}
