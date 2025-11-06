export default function TransactionList({ transactions }) {
  return (
    <div className="bg-gray-800 p-5 rounded-xl text-white">
      <h2 className="text-lg font-bold mb-3">Transactions</h2>
      <ul className="space-y-2">
        {transactions.map((t, i) => (
          <li
            key={i}
            className="flex justify-between text-sm border-b border-gray-700 pb-2"
          >
            <span>{t.coin}</span>
            <span>${t.amount.toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

