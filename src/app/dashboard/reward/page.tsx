import DashboardHeader from '@/components/dashboard/dashboard-header'
import DashboardLinksFooter from '@/components/dashboard/dashboard-links-footer'
import ReferralInfo from '@/components/referrals/referral-info'
import PayoutTables from '@/components/dashboard/referrals/payout-tables'
import { PageHeading } from '@/components/dashboard/ui/dashboard-ui'
export default function RewardPage() {
  return <><DashboardHeader currentPage="reward" /><DashboardLinksFooter currentPage="reward" /><main className="padding space-y-7 py-28"><PageHeading eyebrow="Your rewards" title="Track what you’ve earned" description="Review referral rewards and keep your payout information up to date." /><ReferralInfo /><PayoutTables /></main></>
}
