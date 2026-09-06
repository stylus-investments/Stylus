import SendToken from './send-token'
import ReceiveToken from './receive-token'
import Cashout from '../cashout/fundsOptions'
import Fee from './fee'

export default function AssetActions() {
  return <div className="padding"><div className="grid grid-cols-4 gap-2 sm:gap-4"><SendToken /><ReceiveToken /><Cashout /><Fee /></div></div>
}
