import Sidebar from "./components/Sidebar";
import BalanceCard from "./components/BalanceCard";
import CurrencyChart from "./components/CurrencyChart";
import MarketCard from "./components/MarketCard";
import TransactionList from "./components/TransactionList";
import ExchangeBox from "./components/ExchangeBox";
import MarketChart from "./components/MarketChart";
import {
  balance,
  currencies,
  market,
  transactions,
  marketChartData,
} from "./data";

export default function App() {
  return (
    <div className="flex bg-[#0e0e0e] min-h-screen text-gray-200">
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN DASHBOARD */}
      <main className="flex-1 p-8 bg-linear-to-b from-gray-900 to-black  space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div className="flex items-center gap-3 bg-gray-800 p-2 rounded-xl">
            <img
              src="https://via.placeholder.com/40"
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
            <span className="text-sm font-semibold">Zaigam Akhtar</span>
          </div>
        </div>

        {/* Balance + Currencies + Profile */}
        <div className="grid grid-cols-3 gap-6">
          <BalanceCard balance={balance} />
          <CurrencyChart data={currencies} />
          <TransactionList transactions={transactions} />
          {/* Kosongin dulu kanan, sudah ada profile di atas */}
        </div>

        {/* Market Section */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xl font-semibold">Market</h2>
            <button className="text-sm text-gray-400 hover:text-white">
              View all
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {market.map((item, i) => (
              <MarketCard key={i} item={item} />
            ))}
          </div>
        </div>

        {/* Bottom Section: Market Chart + Exchange + Transactions */}
        <div className="grid grid-cols-3 gap-6 mt-6">
          {/* Market Chart */}
          <div className="col-span-2 bg-gray-900 rounded-2xl p-4">
            <MarketChart data={marketChartData} />
          </div>

          {/* Right Side: Exchange + Transactions */}
          <div className="">
            <ExchangeBox />
          </div>
        </div>
      </main>
    </div>
  );
}

