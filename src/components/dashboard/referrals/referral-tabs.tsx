'use client'
import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ReferralsTable from './referrals-table'
import PayoutTables from './payout-tables'
import TopReferralsTable from './top-referrals-table'

const tabList = ['Rewards', 'Payouts', 'Leaderboard']

const ReferralTabs = ({ page }: {
  page: string | undefined
}) => {

  const [currentTab, setCurrentTab] = useState('rewards')

  return (
    <Tabs defaultValue="rewards" value={currentTab} onValueChange={(val) => setCurrentTab(val)} className="w-full flex flex-col gap-5 items-center">
      <TabsList className='w-full sm:w-auto self-start'>
        {tabList.map(tab => (
          <TabsTrigger className='flex-1 px-4 sm:px-6' value={tab.toLocaleLowerCase()} key={tab}>
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="rewards" className='w-full'>
        <ReferralsTable />
      </TabsContent>
      <TabsContent value="payouts" className='w-full'>
        <PayoutTables />
      </TabsContent>
      <TabsContent value="leaderboard" className='w-full'>
        <TopReferralsTable page={page} />
      </TabsContent>
    </Tabs>
  )
}

export default ReferralTabs