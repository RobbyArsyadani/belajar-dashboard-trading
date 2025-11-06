import {
  ResponsiveContainer,
  ComposedChart,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Bar,
  Line,
} from "recharts";

export default function MarketChart({ data }) {
  return (
    <div className="bg-gray-800 p-5 rounded-xl text-white mt-6">
      <h2 className="text-lg font-bold mb-3">Market Chart</h2>
      <div className="h-64">
        <ResponsiveContainer>
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="time" stroke="#aaa" />
            <YAxis
              stroke="#aaa"
              domain={["dataMin - 0.002", "dataMax + 0.002"]}
            />
            <Tooltip
              contentStyle={{ backgroundColor: "#222", border: "none" }}
              labelStyle={{ color: "#fff" }}
            />
            <Bar
              dataKey="low"
              fill="#00ff99"
              shape={(props) => {
                const { x, y, width, height, payload } = props;
                const color =
                  payload.close > payload.open ? "#00ff99" : "#ff4d4d";
                // const top = Math.min(payload.open, payload.close);
                // const bottom = Math.max(payload.open, payload.close);
                const candleHeight =
                  Math.abs(payload.close - payload.open) * 1500; // scale visual
                return (
                  <g>
                    {/* Wick */}
                    <rect
                      x={x + width / 2 - 1}
                      y={y}
                      width={2}
                      height={height}
                      fill={color}
                    />
                    {/* Candle Body */}
                    <rect
                      x={x + width / 2 - 5}
                      y={y + (height - candleHeight) / 2}
                      width={10}
                      height={candleHeight}
                      fill={color}
                      rx={2}
                    />
                  </g>
                );
              }}
            />
            {/* Line for trend */}
            <Line
              type="monotone"
              dataKey="close"
              stroke="#00ff99"
              dot={false}
              strokeWidth={2}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

