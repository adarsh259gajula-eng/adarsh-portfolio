import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { useReducedMotion } from "framer-motion";
import { models, losses, ui } from "../data/content";
export default function Charts({
  line,
  data,
}: {
  line: boolean;
  data: typeof models;
}) {
  const animate = !useReducedMotion();
  const axes = (
    <>
      <CartesianGrid
        vertical={false}
        stroke="var(--edge)"
        strokeDasharray="4 4"
      />
      <XAxis
        dataKey={line ? "epoch" : "short"}
        axisLine={false}
        tickLine={false}
        tick={{ fill: "var(--muted)", fontSize: 11 }}
      />
      <YAxis
        width={38}
        domain={line ? [0, 1] : [0, 100]}
        unit={line ? "" : "%"}
        tick={{ fill: "var(--muted)", fontSize: 10 }}
        axisLine={false}
        tickLine={false}
      />
      <Tooltip
        cursor={{ fill: "#8882" }}
        contentStyle={{
          background: "var(--bg)",
          borderRadius: 10,
          border: "1px solid var(--edge)",
        }}
        labelFormatter={(s) => (line ? ui.epoch + " " + s : s)}
      />
    </>
  );
  return (
    <ResponsiveContainer
      initialDimension={{ width: 280, height: 220 }}
      width="100%"
      height="100%"
    >
      {line ? (
        <AreaChart data={losses.map((loss, i) => ({ epoch: i + 1, loss }))}>
          {axes}
          <defs>
            <linearGradient id="fade" x2="0" y2="1">
              <stop stopColor="#22d3ee" stopOpacity=".45" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          <Area
            name={ui.loss}
            dataKey="loss"
            type="monotone"
            stroke="#22d3ee"
            strokeWidth={3}
            fill="url(#fade)"
            isAnimationActive={animate}
          />
        </AreaChart>
      ) : (
        <BarChart data={data}>
          {axes}
          <Bar
            dataKey="accuracy"
            name={ui.columns[1]}
            unit="%"
            radius={[6, 6, 0, 0]}
            maxBarSize={34}
            isAnimationActive={animate}
          >
            {data.map((m) => (
              <Cell key={m.name} fill={m.color} />
            ))}
          </Bar>
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}
