'use client'
import { EmptyState, PanelHeading, StatusBadge } from '@/components/dashboard/ui/dashboard-ui';
import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import usePaginationStore from '@/state/paginationStore';
import { Card, CardContent } from '@/components/ui/card';
import TablePagination from '../table-pagination';
import { trpc } from '@/app/_trpc/client';
import SnapshotHistorySkeleton from './snapshot-history-skeleton';

const SnapshotHistory = () => {

    const { data, isLoading, error, refetch } = trpc.dashboard.getUserSnapshotHistory.useQuery(undefined, {
        refetchOnMount: false
    })

    const [currentTable, setCurrentTable] = useState<{
        snapshot: {
            start_date: string;
            end_date: string;
        };
        id: number;
        stake: string;
        balance: string
        status: number;
        month: number;
    }[] | undefined | undefined>(undefined)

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
            {isLoading ? <SnapshotHistorySkeleton /> :
                <Card>
                    <CardContent className='flex flex-col gap-0 p-0 sm:p-0'>
                        <PanelHeading title="Recorded snapshots" description="Historical balances and reward status." /><Table>
                            <TableHeader>
                                <TableRow className='text-sm'>
                                    <TableHead className='min-w-10'>Month</TableHead>
                                    <TableHead className='min-w-16'>Balances</TableHead>
                                    <TableHead className='min-w-32'>Status</TableHead>
                                    <TableHead className='min-w-56'>Start</TableHead>
                                    <TableHead className='min-w-56'>Finish</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {currentTable && currentTable.length > 0 ?
                                    currentTable.map((snapshot) => (
                                        <TableRow key={(snapshot).id} className='text-foreground text-sm'>
                                            <TableCell>{snapshot.month}</TableCell>
                                            <TableCell className='flex flex-col gap-1'>
                                                <small>sAVE: {snapshot.stake}</small>
                                                <small>sBTC: {snapshot.balance}</small>
                                            </TableCell>
                                            <TableCell>{returnSnapshotStatusButton(snapshot.status)}</TableCell>
                                            <TableCell>
                                                {
                                                    new Date(snapshot.snapshot.start_date).toLocaleString('en-US', {
                                                        timeZone: 'UTC',
                                                        weekday: 'short',
                                                        day: '2-digit',
                                                        month: 'short',
                                                        year: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                    })
                                                }  UTC
                                            </TableCell>
                                            <TableCell>
                                                {
                                                    new Date(snapshot.snapshot.end_date).toLocaleString('en-US', {
                                                        timeZone: 'UTC',
                                                        weekday: 'short',
                                                        day: '2-digit',
                                                        month: 'short',
                                                        year: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                    })
                                                }  UTC
                                            </TableCell>
                                        </TableRow>
                                    ))
                                    :
                                    <TableRow>
                                        <TableCell colSpan={5}><EmptyState title="No snapshots yet" description="Recorded staking snapshots will appear here." /></TableCell>
                                    </TableRow>
                                }
                            </TableBody>
                        </Table>

                        <TablePagination data={data || []} />
                    </CardContent>
                </Card>
            }
        </div>
    )
}

export default SnapshotHistory