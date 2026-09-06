'use client'
import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import GuideAccordions from '../liquid-staking/guide-accordions'
import AssetsData from './assets-data'
import { caller } from '@/app/_trpc/server'
import StatusData from './status-data'
import { trpc } from '@/app/_trpc/client'
import CashoutHistory from './cashout-history'
const tabList = [{ value: 'assets', label: 'Assets', mobile: 'Assets' }, { value: 'status', label: 'Account & staking', mobile: 'Account' }, { value: 'cashouts', label: 'Cashout history', mobile: 'Cashouts' }]

const WalletTabs = () => {

    const [currentTab, setCurrentTab] = useState('assets')

    return (
        <Tabs defaultValue="assets" value={currentTab} onValueChange={(val) => setCurrentTab(val)} className="w-full flex flex-col gap-5 items-center padding">
            <TabsList className='bg-transparent w-full sm:w-auto self-start'>
                {tabList.map(tab => (
                    <TabsTrigger aria-label={tab.label} className='min-w-0 flex-1 px-3 sm:px-5' value={tab.value} key={tab.value}>
                        <span className="sm:hidden">{tab.mobile}</span><span className="hidden sm:inline">{tab.label}</span>
                    </TabsTrigger>
                ))}
            </TabsList>
            <TabsContent value="assets" className='w-full'>
                <AssetsData />
            </TabsContent>
            <TabsContent value="status" className='w-full'>
                <StatusData />
            </TabsContent>
            <TabsContent value="cashouts" className='w-full'>
                <CashoutHistory />
            </TabsContent>
        </Tabs>
    )
}

export default WalletTabs