"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FiscalItem } from "@/data/shiga";

const COLORS = [
  "#0d9488", "#0891b2", "#7c3aed", "#db2777", "#ea580c",
  "#ca8a04", "#16a34a", "#dc2626", "#2563eb", "#9333ea",
  "#0f766e", "#0e7490",
];

type Props = {
  items: FiscalItem[];
  perCapita?: boolean;
  population?: number;
  color?: string;
};

export function FiscalBarChart({ items, perCapita = false, population = 1, color }: Props) {
  const data = items
    .map((item) => {
      const displayAmount = perCapita
        ? Math.round((item.amount * 1_000_000) / population / 1000)
        : item.amount;
      return { name: item.name, value: displayAmount };
    })
    .sort((a, b) => b.value - a.value);

  const formatY = (v: number) => {
    if (perCapita) return `${v.toLocaleString()}`;
    if (v >= 100000) return `${(v / 100000).toFixed(0)}兆`;
    if (v >= 10000) return `${(v / 10000).toFixed(0)}千億`;
    if (v >= 1000) return `${(v / 1000).toFixed(0)}十億`;
    return `${v}`;
  };

  return (
    <ResponsiveContainer width="100%" height={360}>
      <BarChart data={data} margin={{ top: 4, right: 16, bottom: 60, left: 48 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 12, fill: "#374151" }}
          angle={-35}
          textAnchor="end"
          interval={0}
        />
        <YAxis
          tickFormatter={formatY}
          tick={{ fontSize: 11, fill: "#6b7280" }}
          label={{
            value: perCapita ? "千円/人" : "百万円",
            angle: -90,
            position: "insideLeft",
            style: { fontSize: 11, fill: "#6b7280" },
            offset: -8,
          }}
        />
        <Tooltip
          formatter={(value) =>
            typeof value === "number"
              ? perCapita
                ? [`${value.toLocaleString()} 千円/人`, "金額"]
                : [`${value.toLocaleString()} 百万円`, "金額"]
              : [value, "金額"]
          }
          contentStyle={{
            borderRadius: "8px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
          }}
        />
        <Bar
          dataKey="value"
          radius={[4, 4, 0, 0]}
          fill={color ?? COLORS[0]}
          fillOpacity={0.85}
          shape={(props: { x?: number; y?: number; width?: number; height?: number; index?: number }) => {
            const { x = 0, y = 0, width = 0, height = 0, index = 0 } = props;
            const fill = color ?? COLORS[index % COLORS.length];
            return <rect x={x} y={y} width={width} height={height} fill={fill} fillOpacity={0.85} rx={4} />;
          }}
        >
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
