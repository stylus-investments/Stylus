'use client'
import { useEffect } from 'react'
import { usePrivy, useWallets } from '@privy-io/react-auth'
import { useRouter } from 'next-nprogress-bar'
import Link from 'next/link'
import Image from 'next/image'
import { Copy, LogOut, ChevronDown, Wallet } from 'lucide-react'
import { toast } from 'sonner'
import { trpc } from '@/app/_trpc/client'
import useBalanceStore from '@/state/balanceStore'
import { availableCurrencies } from '@/constant/availableCurrency'
import { Button } from '@/components/ui/button'
import { ToggleTheme } from '@/components/ui/toggle-theme'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import Notifications from './notifications'

export default function DashboardHeader({ currentPage }: { currentPage: string }) {
  const router = useRouter()
  const { user, logout, authenticated, ready } = usePrivy()
  const wallet = useWallets().wallets.find(item => item.walletClientType === 'privy')
  const { currency, setCurrency } = useBalanceStore()
  trpc.user.updateUserWallet.useQuery(wallet?.address)
  useEffect(() => { if (ready && !authenticated) router.push('/connect') }, [ready, authenticated, router])
  const address = wallet?.address
  return <header className="app-topbar z-40 flex items-center justify-between gap-3 border-b">
    <div className="flex min-w-0 items-center gap-3"><Link href="/" aria-label="Stylus home" className="shrink-0 lg:hidden"><Image src="/icons/logo/logo.svg" width={28} height={28} alt="" /></Link><span className="hidden text-sm font-medium text-muted-foreground sm:block">Workspace <span className="mx-3 text-border">/</span><span className="capitalize text-foreground">{currentPage === 'project' ? 'Projects' : currentPage}</span></span></div>
    <div className="flex items-center gap-1.5 sm:gap-3"><Select value={currency} onValueChange={setCurrency}><SelectTrigger aria-label="Display currency" className="h-9 w-[76px] border-transparent bg-transparent px-2 text-xs"><SelectValue /></SelectTrigger><SelectContent>{availableCurrencies.map(item => <SelectItem key={item.currency} value={item.currency}>{item.currency}</SelectItem>)}</SelectContent></Select>
      <div className="hidden h-5 w-px bg-border sm:block" /><Notifications /><ToggleTheme />
      <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" className="h-10 gap-2 px-2.5 sm:px-3" aria-label="Wallet account menu"><Wallet size={16} /><span className="hidden font-mono text-xs md:inline">{address ? `${address.slice(0, 6)}…${address.slice(-4)}` : 'My wallet'}</span><ChevronDown size={13} /></Button></DropdownMenuTrigger><DropdownMenuContent align="end" className="w-64 rounded-xl p-2"><DropdownMenuLabel>Connected wallet</DropdownMenuLabel><p className="break-all px-2 pb-3 font-mono text-xs leading-5 text-muted-foreground">{address || 'Connecting…'}</p><DropdownMenuSeparator /><DropdownMenuItem disabled={!address} onClick={async () => { try { await navigator.clipboard.writeText(address!); toast.success('Wallet address copied') } catch { toast.error('Could not copy the address') } }} className="gap-2 py-2.5"><Copy size={15} />Copy address</DropdownMenuItem><DropdownMenuItem asChild><Link href="/dashboard/profile" className="py-2.5">Manage profile</Link></DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem onClick={logout} className="gap-2 py-2.5"><LogOut size={15} />Sign out</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
    </div>
  </header>
}
