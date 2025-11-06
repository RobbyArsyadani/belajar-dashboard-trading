import { ResponsiveContainer, LineChart, Line } from "recharts";

export default function MarketCard({ item }) {
  // data dummy untuk sparkline
  const miniData = [
    { pv: item.price * 0.97 },
    { pv: item.price * 0.99 },
    { pv: item.price * 1.02 },
    { pv: item.price * 0.98 },
    { pv: item.price * 1.01 },
    { pv: item.price * 1.03 },
  ];

  const changeColor = item.change < 0 ? "text-red-500" : "text-green-400";
  const lineColor = item.change < 0 ? "#ef4444" : "#22c55e";

  return (
    <div className="bg-gray-800 p-4 rounded-xl text-white flex flex-col justify-between">
      <div>
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-xl font-bold">${item.price}</p>
        <p className={`text-sm ${changeColor}`}>{item.change}%</p>
      </div>

      {/* Sparkline Chart */}
      <div className="h-16 mt-2">
        <ResponsiveContainer>
          <LineChart data={miniData}>
            <Line
              type="monotone"
              dataKey="pv"
              stroke={lineColor}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

