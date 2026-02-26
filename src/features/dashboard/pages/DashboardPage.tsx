import { WalletList } from "../components";

function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold">Wallet & Balances</h1>
      <WalletList />
    </div>
  );
}

export default DashboardPage;
