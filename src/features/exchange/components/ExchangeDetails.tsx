import { FiDollarSign } from "react-icons/fi";
import { formatDateES } from "@/utils";
import { formatFixedNoRound, formatMaxDecimalsNoRound } from "@/utils";
import { EXCHANGE_STATUS_CONFIG } from "@/features/exchange/constants";
import type { CurrencyExchangeType } from "@/features/exchange/types";

interface Props {
  currencyExchange: CurrencyExchangeType;
  previewMode?: boolean;
}

export default function ExchangeDetails({
  currencyExchange,
  previewMode = false,
}: Props) {

  const statusConfig = EXCHANGE_STATUS_CONFIG[currencyExchange.status];

  return (
    <div className="space-y-6">

      {/* STATUS SECTION (Opcional) */}
      {!previewMode && (
        <div className="flex items-center justify-between bg-base-200/60 p-3 rounded-lg">
          <div>
            <div className={`badge badge-soft ${statusConfig.className}`}>
              {statusConfig.label}
            </div>
            <div className="text-sm mt-1 text-neutral text-neutral/70">
              Última actualización:
              <span className="font-semibold ml-1">
                {formatDateES(currencyExchange.updated_at)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* SEND / RECEIVE */}
      <div className="grid grid-cols-12 gap-4">

        {/* Enviando */}
        <div className="col-span-12 md:col-span-6">
          <div className="card bg-base-100 shadow-md border border-base-300 rounded-lg p-3">
            <div className="text-base font-medium text-accent mb-2">
              { previewMode ? "Estás enviando" : "Enviaste" } 
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1 text-xl">
                  <FiDollarSign size={18} />
                  {formatFixedNoRound(
                    currencyExchange.amount_from,
                    currencyExchange.from_wallet.currency.precision
                  )}
                </div>

                <div className="font-semibold text-secondary text-sm">
                  {currencyExchange.from_wallet.currency.code} -{" "}
                  {currencyExchange.from_wallet.currency.name}
                </div>
              </div>

              <span className="badge rounded-full text-secondary">
                {currencyExchange.from_wallet.currency.currency_type}
              </span>
            </div>
          </div>
        </div>

        {/* Recibiendo */}
        <div className="col-span-12 md:col-span-6">
          <div className="card bg-base-100 shadow-md border border-base-300 rounded-lg p-3">
            <div className="text-base font-medium text-accent mb-2">
              { previewMode ? "Estás recibiendo" : "Recibiste" } 
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1 text-xl">
                  <FiDollarSign size={18} />
                  {formatFixedNoRound(
                    currencyExchange.amount_to,
                    currencyExchange.to_wallet.currency.precision
                  )}
                </div>

                <div className="font-semibold text-secondary text-sm">
                  {currencyExchange.to_wallet.currency.code} -{" "}
                  {currencyExchange.to_wallet.currency.name}
                </div>
              </div>

              <span className="badge rounded-full text-secondary">
                {currencyExchange.to_wallet.currency.currency_type}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* RATE + DATE */}
      <div className="badge badge-soft badge-warning w-full p-8">
        <div className="flex w-full">
          <div className="grid grow place-items-center text-secondary">
            <div>Tasa de cambio</div>
            <div className="font-semibold">
              1 {currencyExchange.from_wallet.currency.code} ≈{" "}
              {formatMaxDecimalsNoRound(currencyExchange.rate, 10)}{" "} 
              {currencyExchange.to_wallet.currency.code}
            </div>
          </div>

          <div className="divider divider-horizontal"></div>

          <div className="grid grow place-items-center text-secondary">
            <div>Fecha de intercambio</div>
            <div className="font-semibold">
              {formatDateES(currencyExchange.created_at)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}