import { AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { faEye, faEyeSlash, faSpinner } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import React, { useState } from 'react'

const VerifyOrder = (props: {
    formData: {
        amount: string;
        method: string;
        price: number;
        receipt: string
        status: number;
    }
    currency: string
    formBack: () => void
    createOrderPending: boolean
    confirmed: boolean
    setConfirmed: React.Dispatch<React.SetStateAction<boolean>>
    confirmOrder: (e: React.MouseEvent) => Promise<string | number | undefined>
}) => {

    const { formData, currency, formBack, confirmed, setConfirmed, confirmOrder, createOrderPending } = props

    const [showReceipt, setShowReceipt] = useState(true)

    return (
        <div className='flex flex-col gap-5'>
            <div><p className='mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground'>Step 3 of 3</p><AlertDialogTitle>Review your payment</AlertDialogTitle><p className='mt-2 text-sm leading-6 text-muted-foreground'>Check the details and receipt before submitting.</p></div>
            {showReceipt && <div className='flex flex-col gap-2'>
                <Label>Payment receipt</Label>
                <Image width={200} height={50} className='max-h-56 w-full rounded-xl border object-contain' src={formData.receipt} alt='Receipt' />
            </div>}
            <Button
                className='flex items-center gap-2'
                onClick={() => setShowReceipt(prev => !prev)} variant={'secondary'}>
                {showReceipt ? "Hide receipt" : "Show receipt"}
                <FontAwesomeIcon icon={showReceipt ? faEyeSlash : faEye} width={16} height={16} />
            </Button>
            <div className='grid grid-cols-2 gap-4'>
                <div className='flex flex-col gap-2'>
                    <Label>Payment Method </Label>
                    <p className="rounded-xl border bg-background px-4 py-3 text-sm font-semibold">{formData.method.toUpperCase()}</p>
                </div>
                <div className='flex flex-col gap-2'>
                    <Label>Amount (sBTC)</Label>
                    <p className="rounded-xl border bg-background px-4 py-3 text-sm font-semibold">{formData.amount}</p>
                </div>
            </div>
            <div className='flex flex-col gap-2'>
                <Label>Price ({currency})</Label>
                <p className="rounded-xl border bg-background px-4 py-3 text-sm font-semibold">{formData.price}</p>
            </div>
            <div className='flex items-center gap-5'>
                <Checkbox id='confirmed' className='h-6 w-6' checked={confirmed} onCheckedChange={() => setConfirmed(prev => !prev)} />
                <Label htmlFor='confirmed' className='text-sm font-normal leading-6 text-muted-foreground'>
                    I confirm that the information provided is accurate and complete.
                </Label>
            </div>
            <div className='flex items-center justify-between w-full pt-5 border-t'>
                <Button variant={'ghost'} className='w-32' type='button' onClick={formBack}>Back</Button>
                <Button className='w-32' type='button' disabled={createOrderPending || !confirmed} onClick={confirmOrder}>{createOrderPending ?
                    <FontAwesomeIcon icon={faSpinner} width={16} height={16} className='animate-spin' />
                    : "Pay Order"}</Button>
            </div>
        </div>
    )
}


export default VerifyOrder