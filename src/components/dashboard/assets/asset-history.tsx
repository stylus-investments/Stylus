'use client'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import usePaginationStore from '@/state/paginationStore';
import { EmptyState, PanelHeading, StatusBadge } from '@/components/dashboard/ui/dashboard-ui';
import React, { useEffect, useState } from 'react'
import TablePagination from '../table-pagination';
import { trpc } from '@/app/_trpc/client';
import BalanceHistorySkeleton from '../liquid-staking/balance-history-skeleton';
import { redirect, useSearchParams } from 'next/navigation';

const AssetHistory = ({ tokenAddress }: {
    tokenAddress: string
}) => {

    const searchParams = useSearchParams()
    const tokenName = searchParams.get("tokenName")
    const tokenSymbol = searchParams.get("tokenSymbol")
    const tokenLogo = searchParams.get("tokenLogo")

    if (!tokenName || !tokenSymbol || !tokenLogo) redirect('/dashboard/wallet')

    const { data, isLoading, error } = trpc.dashboard.getTokenBalanceHistory.useQuery(tokenAddress)
    const { data: tokenData } = trpc.dashboard.getAssetData.useQuery({ tokenAddress, tokenLogo, tokenName, tokenSymbol }, {
        enabled: false
    })

    const [currentTable, setCurrentTable] = useState<{
        number: number;
        id: string;
        type: string;
        date: string;
        amount: string;
    }[] | undefined>(undefined)

    const { getCurrentData, currentPage } = usePaginationStore()

    useEffect(() => {

        setCurrentTable(getCurrentData(data))

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data, currentPage])

    if(error) redirect('/dashboard/wallet')

    return (
        <>
            {isLoading ? <BalanceHistorySkeleton /> :
                <>
                    <PanelHeading title="Asset activity" description="Review incoming and outgoing token activity." /><Table>
                        <TableHeader>
                            <TableRow className='text-xs md:text-sm'>
                                <TableHead className='w-5'>#</TableHead>
                                <TableHead className='min-w-32'>Amount {tokenData?.name}</TableHead>
                                <TableHead className='min-w-32'>Transaction Type</TableHead>
                                <TableHead className=' min-w-52'>Date</TableHead>
                                <TableHead className='min-w-32'>Transaction ID</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {currentTable && currentTable.length > 0 ? currentTable.map((transac) => (
                                <TableRow key={transac.id} className='text-foreground text-sm'>
                                    <TableCell>{transac.number}</TableCell>
                                    <TableCell>
                                        {
                                            transac.type === 'Withdrawal' ? `(${transac.amount})` : transac.amount
                                        }
                                    </TableCell>
                                    <TableCell>{transac.type}</TableCell>
                                    <TableCell>
                                        {
                                            new Date(transac.date).toLocaleString('en-US', {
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
                                        {transac.id.substring(0, 10)}....
                                    </TableCell>
                                </TableRow>
                            )) :
                                <TableRow>
                                    <TableCell colSpan={5}><EmptyState title="No transactions yet" description="Transfers involving this asset will appear here." /></TableCell>
                                </TableRow>
                            }
                        </TableBody>
                    </Table>

                    <TablePagination data={data || []} />
                </>
            }
        </>
    )
}

export default AssetHistory