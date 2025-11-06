import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function CurrencyChart({ data }) {
  return (
    <div className="bg-gray-800 p-5 rounded-xl text-white">
      <h2 className="text-lg font-bold mb-3">Currencies</h2>
      <div className="h-40">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              innerRadius={40}
              outerRadius={60}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

