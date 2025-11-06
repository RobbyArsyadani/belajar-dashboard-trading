export default function BalanceCard({ balance }) {
  return (
    <div className="bg-gray-800 p-5 rounded-xl text-white w-full">
      <h2 className="text-lg font-bold mb-3">Balance</h2>
      <p className="text-3xl font-semibold">
        ${balance.total.toLocaleString()}
      </p>
      <div className="flex justify-between mt-3 text-sm text-gray-400">
        <span>Income: ${balance.income.toLocaleString()}</span>
        <span>Expenses: ${balance.expenses.toLocaleString()}</span>
      </div>
    </div>
  );
}

