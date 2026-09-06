import AssetActions from '@/components/dashboard/assets/asset-actions'
import DashboardHeader from '@/components/dashboard/dashboard-header'
import DashboardLinksFooter from '@/components/dashboard/dashboard-links-footer'
import BalancesHeader from '@/components/dashboard/liquid-staking/balances-header'
import WalletTabs from '@/components/dashboard/wallet/wallet-tabs'
import React from 'react'
import { PageHeading } from '@/components/dashboard/ui/dashboard-ui'

const WalletPage = async () => {

    return (
        <div className='flex flex-col gap-5 w-full py-24'>
            <DashboardHeader currentPage='wallet' />
            <DashboardLinksFooter currentPage='wallet' />
            <div className="padding"><PageHeading eyebrow="Your workspace" title="Wallet overview" description="Balances, transfers, and staking activity in one place." /></div>
            <BalancesHeader />
            <AssetActions />
            <WalletTabs />
        </div>
    )
}

export default WalletPage