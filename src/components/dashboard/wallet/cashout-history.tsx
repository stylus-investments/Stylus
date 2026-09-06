'use client'
import { EmptyState, PanelHeading, StatusBadge } from '@/components/dashboard/ui/dashboard-ui';
import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import usePaginationStore from '@/state/paginationStore';
import { Card, CardContent } from '@/components/ui/card';
import TablePagination from '../table-pagination';
import { trpc } from '@/app/_trpc/client';
import { type RouterOutputs } from '@/types/apiTypes';
import useGlobalStore from '@/state/globalStore';

type CashoutTableType = RouterOutputs['cashout']['qCashoutHistory']

const CashoutHistory = () => {

    const { data, isLoading, error, refetch } = trpc.cashout.qCashoutHistory.useQuery(undefined, {
        refetchOnMount: false
    })

    const { copyText } = useGlobalStore()

    const [currentTable, setCurrentTable] = useState<CashoutTableType | undefined>(undefined)

    const { getCurrentData, currentPage } = usePaginationStore()

    useEffect(() => {

        setCurrentTable(getCurrentData(data))

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data, currentPage])

    const returnSnapshotStatusButton = (status: number) => {
        if (status === 1) return <StatusBadge status="Holding Period" />
        if (status === 2) return <StatusBadge status="Pending Rewards" />
        if (status === 3) return <StatusBadge status="Rewarded" />
        return <StatusBadge status="Went Below Minimum" />
    }

    if (error) return <EmptyState error title="Records couldn’t be loaded" description="Please try again to refresh this view."><button type="button" className="rounded-xl border bg-card px-4 py-2 text-sm font-semibold" onClick={() => refetch()}>Try again</button></EmptyState>

    return (
        <div>
            <Card>
                <CardContent className='flex flex-col gap-0 p-0 sm:p-0'>
                    <PanelHeading title="Cashout history" description="Review withdrawal requests and their payment details." /><Table>
                        <TableHeader>
                            <TableRow className='text-sm'>
                                <TableHead className='min-w-36'>Transaction Hash</TableHead>
                                <TableHead className='min-w-28'>Status</TableHead>
                                <TableHead className='min-w-44'>Account Name</TableHead>
                                <TableHead className='min-w-44'>Account Number</TableHead>
                                <TableHead className='min-w-36'>Payment Method</TableHead>
                                <TableHead className='min-w-36'>Amount</TableHead>
                                <TableHead className='min-w-56'>Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {currentTable && currentTable.length > 0 ?
                                currentTable.map((obj) => (
                                    <TableRow key={obj.id} className='text-foreground text-sm'>
                                        <TableCell onClick={() => copyText(obj.transaction_hash)} className='cursor-pointer'>
                                            {obj.transaction_hash.substring(0, 10)}....
                                        </TableCell>
                                        <TableCell><StatusBadge status={obj.status} /></TableCell>
                                        <TableCell>{obj.account_name}</TableCell>
                                        <TableCell>{obj.account_number}</TableCell>
                                        <TableCell>{obj.payment_method}</TableCell>
                                        <TableCell>{obj.amount}</TableCell>
                                        <TableCell>{new Date(obj.created_at).toLocaleString()}</TableCell>
                                    </TableRow>
                                ))
                                :
                                <TableRow>
                                    <TableCell colSpan={7}><EmptyState loading={isLoading} title={isLoading ? "Loading cashouts" : "No cashouts yet"} description={isLoading ? undefined : "Your withdrawal requests will appear here."} /></TableCell>
                                </TableRow>
                            }
                        </TableBody>
                    </Table>

                    <TablePagination data={data || []} />
                </CardContent>
            </Card>
        </div>
    )
}

export default CashoutHistory