'use client'
import { EmptyState, PanelHeading, StatusBadge } from '@/components/dashboard/ui/dashboard-ui';
import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import usePaginationStore from '@/state/paginationStore';
import { Card, CardContent } from '@/components/ui/card';
import TablePagination from '../table-pagination';
import { trpc } from '@/app/_trpc/client';
import { Skeleton } from '@/components/ui/skeleton';
import { PaymentMethods } from '@prisma/client';

const PayoutTables = () => {

    const { data, isLoading, error, refetch } = trpc.referral.getPayoutHistory.useQuery(undefined, {
        refetchOnMount: false
    })

    const [currentTable, setCurrentTable] = useState<{
        amount: string
        status: string
        payment_method: PaymentMethods
        payment_account_name: string
        payment_account_number: string
        created_at: Date
    }[] | undefined>(undefined)

    const { getCurrentData, currentPage } = usePaginationStore()

    useEffect(() => {

        setCurrentTable(getCurrentData(data))

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data, currentPage])

    if (error) return <EmptyState error title="Records couldn’t be loaded" description="Please try again to refresh this view."><button type="button" className="rounded-xl border bg-card px-4 py-2 text-sm font-semibold" onClick={() => refetch()}>Try again</button></EmptyState>

    return (
        <>
            {isLoading ? <PayoutTableSkeleton /> :
                <Card>
                    <CardContent className='flex flex-col gap-0 p-0 sm:p-0'>
                        <PanelHeading title="Payout history" description="Track payments to your referral payout account." /><Table>
                            <TableHeader>
                                <TableRow className='text-sm'>
                                    <TableHead className='min-w-32'>Amount</TableHead>
                                    <TableHead className='min-w-32'>Status</TableHead>
                                    <TableHead className='min-w-28'>Method</TableHead>
                                    <TableHead className='min-w-40'>Account Name</TableHead>
                                    <TableHead className='min-w-40'>Account Number</TableHead>
                                    <TableHead className='min-w-40'>Date</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {currentTable && currentTable.length > 0 ?
                                    currentTable.map((payout, i) => (
                                        <TableRow key={i} className='text-foreground text-sm'>
                                            <TableCell>₱{payout.amount}</TableCell>
                                            <TableCell><StatusBadge status={payout.status} /></TableCell>
                                            <TableCell>{payout.payment_method}</TableCell>
                                            <TableCell>{payout.payment_account_name}</TableCell>
                                            <TableCell>{payout.payment_account_number}</TableCell>
                                            <TableCell>{new Date(payout.created_at).toDateString()}</TableCell>
                                        </TableRow>
                                    ))
                                    :
                                    <TableRow>
                                        <TableCell colSpan={6}><EmptyState title="No payouts yet" description="Your referral payout records will appear here." /></TableCell>
                                    </TableRow>
                                }
                            </TableBody>
                        </Table>

                        <TablePagination data={data || []} />
                    </CardContent>
                </Card>
            }
        </>
    )
}

const PayoutTableSkeleton = () => {

    return (
        <Card>
            <CardContent className='flex flex-col gap-0 p-0 sm:p-0'>
                <Table>
                    <TableHeader>
                        <TableRow className='text-sm'>
                            <TableHead className='min-w-32'>Amount</TableHead>
                            <TableHead className='min-w-32'>Status</TableHead>
                            <TableHead className='min-w-28'>Method</TableHead>
                            <TableHead className='min-w-40'>Account Name</TableHead>
                            <TableHead className='min-w-40'>Account Number</TableHead>
                            <TableHead className='min-w-40'>Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {[1, 2, 3, 4, 5, 6, 7].map(skel => (
                            <TableRow key={skel} className='text-foreground text-sm'>
                                <TableCell>
                                    <Skeleton className='w-32 h-7' />
                                </TableCell>
                                <TableCell>
                                    <Skeleton className='w-32 h-7' />
                                </TableCell>
                                <TableCell>
                                    <Skeleton className='w-28 h-7' />
                                </TableCell>
                                <TableCell>
                                    <Skeleton className='w-40 h-7' />
                                </TableCell>
                                <TableCell>
                                    <Skeleton className='w-40 h-7' />
                                </TableCell>
                                <TableCell>
                                    <Skeleton className='w-40 h-7' />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <TablePagination data={[]} />
            </CardContent>
        </Card>
    )
}

export default PayoutTables