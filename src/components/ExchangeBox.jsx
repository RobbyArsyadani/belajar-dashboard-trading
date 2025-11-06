export default function ExchangeBox() {
  return (
    <div className="bg-gray-800 p-5 rounded-xl text-white flex-1">
      <h2 className="text-lg font-bold mb-3">Exchange</h2>
      <p className="text-sm mb-2">1 NTC → $102.89 USD</p>
      <input
        type="number"
        placeholder="Amount"
        className="w-full bg-gray-700 p-2 rounded mb-2 text-white"
      />
      <button className="bg-green-500 w-full py-2 rounded-md text-black font-bold">
        EXCHANGE
      </button>
    </div>
  );
}

