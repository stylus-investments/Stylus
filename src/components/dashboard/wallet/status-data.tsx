import StakingData from '../liquid-staking/staking-data'
import SnapshotHistory from '../grow-rewards/snapshot-history'
import AccountStatus from '../account-status'
export default function StatusData() {
  return <div className="space-y-7"><section><h2 className="mb-4 text-lg font-semibold">Account overview</h2><AccountStatus /></section><section><h2 className="mb-4 text-lg font-semibold">Your staking position</h2><StakingData /></section><section><h2 className="mb-4 text-lg font-semibold">Snapshot history</h2><SnapshotHistory /></section></div>
}
