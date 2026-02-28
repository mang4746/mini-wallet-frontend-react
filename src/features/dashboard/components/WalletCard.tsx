import { FiDollarSign } from 'react-icons/fi'
import type { WalletType } from '../types'
import { formatFixedNoRound } from '@/utils'

interface Props {
  wallet: WalletType
}

export default function WalletCard({ wallet }: Props) {
  const { currency, balance } = wallet

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 border border-base-300 rounded-lg">
      <div className="card-body p-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-500">
              {currency.code}
            </h3>
            <p className="text-sm text-gray-500">
              {currency.name}
            </p>
          </div>

          <div className='pb-5'>
            <div
              className={`badge badge-soft ${currency.currency_type === 'FIAT' ? 'badge-info' : 'badge-success'}`}
            >
              {currency.currency_type}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <FiDollarSign size={22} className='font-bold' />
          <p className="text-base-content text-2xl font-semibold">
            {formatFixedNoRound(balance, currency.precision)}
          </p>

        </div>
      </div>
    </div>
  )
}