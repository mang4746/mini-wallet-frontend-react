import { WalletList } from "../components";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Titulo */}
      <h1 className="text-2xl font-semibold">Wallet & Balances</h1>
      <p className="text-gray-500  font-semibold">Tus divisas y criptomonedas en un solo lugar</p>
      {/* <div className="divider text-gray-400"></div> */}
      <WalletList />
    </div>
  );
}