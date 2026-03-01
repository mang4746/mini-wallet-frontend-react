import { WalletList } from "@/features/dashboard/components";
import { ExchangeForm } from "../components";
import { useState } from "react";

export default function ExchangePage() {

  const [refreshWalletsKey, setRefreshWalletsKey] = useState(0)

  const refreshWallets = () => {
    setRefreshWalletsKey(prev => prev + 1)
  }

  return (
    <div className="container mx-auto p-4">

      {/* Titulo */}
      <h1 className="text-2xl font-semibold">Intercambio</h1>
      <p className="text-gray-500  font-semibold">Intercambia divisas por Cripto y viceversa</p>
      <div className="divider text-gray-400"></div>

      {/* Contenido */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-6">
          <ExchangeForm onSuccessExchange={refreshWallets}/>
        </div>
        <div className="col-span-12 md:col-span-6">
          <div role="tablist" className="tabs tabs-border">
            <button
              role="tab"
              className="tab font-semibold tab-active text-primary"
            >
              Balances
            </button>
          </div>
        
          <WalletList onlyTwoColumn refreshKey={refreshWalletsKey} />
        </div>
      </div>

    </div>
  )
}
