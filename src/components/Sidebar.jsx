import {
  FaWallet,
  FaBell,
  FaCog,
  FaSignOutAlt,
  FaChartPie,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="bg-linear-to-b from-green-900 to-black text-white w-64 min-h-screen p-6 flex flex-col justify-between rounded-l-2xl">
      <div>
        <h1 className="text-2xl font-bold mb-8 text-green-400">CryptoNite</h1>

        <nav className="space-y-3">
          <button className="flex items-center gap-3 bg-green-700/60 w-full py-2 px-3 rounded-lg">
            <FaChartPie /> Dashboard
          </button>
          <button className="flex items-center gap-3 hover:bg-green-700/30 w-full py-2 px-3 rounded-lg">
            <FaWallet /> Wallet
          </button>
          <button className="flex items-center gap-3 hover:bg-green-700/30 w-full py-2 px-3 rounded-lg">
            Trade
          </button>
          <button className="flex items-center gap-3 hover:bg-green-700/30 w-full py-2 px-3 rounded-lg">
            <FaBell /> Notifications
          </button>
        </nav>

        <div className="mt-10 text-sm text-center">
          <div className="bg-gray-800 p-4 rounded-xl mb-4">
            <div className="text-green-400 font-semibold">Nitecoin</div>
            <p className="text-xs text-gray-300 mt-1">
              The new cryptocurrency in town!
            </p>
          </div>
          <button className="bg-green-500 w-full py-2 rounded-md text-black font-bold">
            Buy Now
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <button className="flex items-center gap-3 hover:bg-green-700/30 w-full py-2 px-3 rounded-lg">
          <FaCog /> Settings
        </button>
        <button className="flex items-center gap-3 hover:bg-green-700/30 w-full py-2 px-3 rounded-lg">
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </aside>
  );
}

