import { formatDateES, formatFixedNoRound } from "@/utils";
import { FiDollarSign } from "react-icons/fi";
import { EXCHANGE_STATUS_CONFIG } from "@/features/exchange/constants";
import type { CurrencyExchangeType } from "@/features/exchange/types";

interface Props {
  currencyExchange: CurrencyExchangeType,
  renderActions?: (item: CurrencyExchangeType) => React.ReactNode
}

export default function HistoryItem({ 
  currencyExchange,
  renderActions,
 }: Props) {

  const statusConfig = EXCHANGE_STATUS_CONFIG[currencyExchange.status]

  return (
    <li className="list-row bg-base-100 px-4 py-2 hover:bg-base-200/30
               flex flex-col gap-4
               md:grid md:grid-cols-4 ">

      {/* Status + Fecha */}
      <div className="space-y-1">
        <div className={`badge badge-soft ${statusConfig.className}`}>
          {statusConfig.label}
        </div>
        <div className="text-xs uppercase font-semibold opacity-90">
          {formatDateES(currencyExchange.created_at)}
        </div>
      </div>

      {/* Salida */}
      <div>
        <div className="flex items-center gap-1 text-base">
          - <FiDollarSign size={15} />  {formatFixedNoRound(
            currencyExchange.amount_from,
            currencyExchange.from_wallet.currency.precision
          )} {currencyExchange.from_wallet.currency.code}
        </div>
        <span className="badge rounded-full text-secondary">{currencyExchange.from_wallet.currency.currency_type}</span>
      </div>

      {/* Entrada */}
      <div>
        <div className="flex items-center gap-1 text-base">
          + <FiDollarSign size={15} /> {formatFixedNoRound(
            currencyExchange.amount_to,
            currencyExchange.to_wallet.currency.precision
          )}  {currencyExchange.to_wallet.currency.code}
        </div>
        <span className="badge rounded-full text-secondary">{currencyExchange.to_wallet.currency.currency_type}</span>
      </div>

      {/* Seccion de acciones */}
      <div className="flex justify-end md:justify-center">
        {renderActions?.(currencyExchange)}
      </div>
    </li>
  )
}