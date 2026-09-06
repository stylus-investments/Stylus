'use client'
import { useRef, useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { ArrowDown, Copy, Download } from 'lucide-react'
import { QRCode } from 'react-qrcode-logo'
import { usePrivy } from '@privy-io/react-auth'
import { toast } from 'sonner'
import { ActionButton } from '../ui/dashboard-ui'

export default function ReceiveToken() {
  const [open, setOpen] = useState(false)
  const { user } = usePrivy()
  const qrRef = useRef<QRCode>(null)
  const address = user?.wallet?.address
  return <Dialog open={open} onOpenChange={setOpen}><DialogTrigger asChild><ActionButton icon={ArrowDown} label="Receive" description="Get your address" /></DialogTrigger><DialogContent className="max-w-md"><DialogHeader><DialogTitle>Receive tokens</DialogTitle><DialogDescription>Share your wallet address or scan this code to send tokens to your wallet.</DialogDescription></DialogHeader>
    <div className="mx-auto rounded-2xl border bg-white p-3">{address ? <QRCode value={address} logoImage="/icons/logo/logo.png" logoHeight={44} logoWidth={44} ref={qrRef} size={216} logoPaddingStyle="circle" /> : <p role="status" className="p-8 text-sm text-gray-600">Loading wallet address…</p>}</div>
    <div className="rounded-xl border bg-background p-4"><p className="mb-2 text-xs font-medium text-muted-foreground">Your wallet address</p><p className="break-all font-mono text-xs leading-6">{address || 'Connecting…'}</p></div>
    <p className="rounded-xl bg-secondary p-4 text-xs leading-6 text-muted-foreground">Stylus displays supported assets on Base. Check the token and network before sending funds.</p>
    <div className="grid grid-cols-2 gap-3"><Button variant="outline" disabled={!address} onClick={() => { qrRef.current?.download('png', 'wallet_address'); toast.success('QR code downloaded') }}><Download size={16} />Save QR</Button><Button disabled={!address} onClick={async () => { try { await navigator.clipboard.writeText(address!); toast.success('Wallet address copied') } catch { toast.error('Could not copy the address') } }}><Copy size={16} />Copy address</Button></div>
  </DialogContent></Dialog>
}
