'use client'
import React, { useEffect, useState } from 'react'
import { Card, CardContent } from '../ui/card'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { trpc } from '@/app/_trpc/client'
import { toast } from 'sonner'
import { Copy, LoaderCircle } from 'lucide-react'

const ReferralInfo = () => {

    const [formData, setFormData] = useState({
        account_number: '',
        account_name: ''
    })

    const { mutateAsync, isPending } = trpc.referral.updateReferralPaymentInfo.useMutation({
        onSuccess: () => {
            toast.success("Success! Payment info updated.")
        },
        onError: (err) => {
            toast.error(err.message)
        }
    })

    const { refetch, data } = trpc.referral.getUserReferralInfo.useQuery()
    const getPayouts = trpc.referral.getPayoutHistory.useQuery(undefined, {
        enabled: false,
        refetchOnMount: false
    })
    const getRewards = trpc.referral.getReferals.useQuery(undefined, {
        enabled: false,
        refetchOnMount: false
    })

    const withdrawReferralReward = trpc.referral.withdrawReferralRewards.useMutation({
        onSuccess: () => {
            toast.success("Success! payout is requested.")
            refetch()
            getRewards.refetch()
            getPayouts.refetch()
        },
        onError: (err) => {
            toast.error(err.message)
        }
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const updatePaymentInfo = async (e: React.FormEvent) => {
        e.preventDefault()
        try {

            const { account_name, account_number } = formData

            if (!account_name || account_name.length < 3) return toast.error("Account name is invalid")
            if (!account_number || account_number.length !== 11) return toast.error("Account number is invalid")

            await mutateAsync({ account_number, account_name })

        } catch (error) {
            console.log(error);
            alert("Something went wrong")
        }
    }

    const copyReferralLink = () => {
        navigator.clipboard.writeText(`${process.env.NEXT_PUBLIC_URL}/join/${data?.referral_code}`).then(() => toast.success("Referral link copied"), () => toast.error("Could not copy the link"))
    }

    useEffect(() => {
        setFormData({
            account_name: data?.payment_account_name || "",
            account_number: data?.payment_account_number || ""
        })
    }, [data])

    return (
        <div className="grid w-full gap-5 xl:grid-cols-2">
            <section className="dashboard-section p-5 sm:p-6">
                <h2 className="text-base font-semibold">Your referral rewards</h2>
                <p className="mt-1 text-sm text-muted-foreground">An overview of the rewards from your network.</p>
                <dl className="mt-6 grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-background p-4"><dt className="text-xs text-muted-foreground">Total rewards</dt><dd className="mt-3 text-2xl font-semibold tracking-tight">{data ? `₱${Number(data.total_reward).toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '—'}</dd></div>
                    <div className="rounded-xl bg-primary/10 p-4"><dt className="text-xs text-muted-foreground">Unclaimed</dt><dd className="mt-3 text-2xl font-semibold tracking-tight">{data ? `₱${Number(data.unclaimed_reward).toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '—'}</dd></div>
                </dl>
                <div className="mt-6 border-t pt-5"><Label htmlFor="referral-link">Your invitation link</Label><div className="mt-2 flex gap-2"><Input id="referral-link" value={data?.referral_code ? `${process.env.NEXT_PUBLIC_URL}/join/${data.referral_code}` : 'Loading your link…'} readOnly className="min-w-0 font-mono text-xs" /><Button type="button" disabled={!data?.referral_code} onClick={copyReferralLink} aria-label="Copy referral link" className="shrink-0"><Copy size={16} /><span className="hidden sm:inline">Copy</span></Button></div><p className="mt-3 text-xs leading-5 text-muted-foreground">Share this link to invite someone to Stylus.</p></div>
            </section>
            <section className="dashboard-section p-5 sm:p-6">
                <h2 className="text-base font-semibold">Payout account</h2><p className="mt-1 text-sm text-muted-foreground">Keep your payment details up to date.</p>
                <form className="mt-6 space-y-4" onSubmit={updatePaymentInfo}>
                    <div className="grid gap-4 sm:grid-cols-[1fr_1.5fr]"><div className="space-y-2"><Label htmlFor="payment_method">Payment method</Label><Input id="payment_method" value={data?.payment_method || 'Loading…'} readOnly /></div><div className="space-y-2"><Label htmlFor="account_number">Account number</Label><Input id="account_number" name="account_number" inputMode="numeric" placeholder="11-digit account number" value={formData.account_number} onChange={handleChange} /></div></div>
                    <div className="space-y-2"><Label htmlFor="account_name">Account holder</Label><Input id="account_name" name="account_name" placeholder="Full name on the account" value={formData.account_name} onChange={handleChange} /></div>
                    <div className="flex justify-end border-t pt-4"><Button disabled={isPending || !data}>{isPending ? <><LoaderCircle className="animate-spin" size={16} />Saving…</> : 'Save payment details'}</Button></div>
                </form>
            </section>
        </div>
    )
}

export default ReferralInfo
