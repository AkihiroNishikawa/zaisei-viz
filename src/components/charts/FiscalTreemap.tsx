"use client";

import {
  Treemap,
  ResponsiveContainer,
  Tooltip,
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
};

type TreemapEntry = {
  name: string;
  size: number;
  originalAmount: number;
};

function formatAmount(value: number, isPerCapita: boolean): string {
  if (isPerCapita) {
    return `${value.toLocaleString()}千円/人`;
  }
  if (value >= 100000) {
    return `${(value / 100000).toFixed(1)}兆円`;
  }
  if (value >= 10000) {
    return `${(value / 10000).toFixed(1)}千億円`;
  }
  return `${value.toLocaleString()}百万円`;
}

export function FiscalTreemap({ items, perCapita = false, population = 1 }: Props) {
  const data: TreemapEntry[] = items.map((item) => {
    const amount = item.amount;
    const displayAmount = perCapita
      ? Math.round((amount * 1_000_000) / population / 1000)
      : amount;
    return {
      name: item.name,
      size: displayAmount,
      originalAmount: displayAmount,
    };
  });

  return (
    <ResponsiveContainer width="100%" height={400}>
      <Treemap
        data={data}
        dataKey="size"
        nameKey="name"
        content={<CustomContent colors={COLORS} isPerCapita={perCapita} />}
      >
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const d = payload[0].payload as TreemapEntry;
              return (
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3">
                  <p className="font-semibold text-gray-900">{d.name}</p>
                  <p className="text-teal-600 font-medium">
                    {formatAmount(d.originalAmount, perCapita)}
                  </p>
                </div>
              );
            }
            return null;
          }}
        />
      </Treemap>
    </ResponsiveContainer>
  );
}

function CustomContent({
  x, y, width, height, name, value, index, colors, isPerCapita,
}: {
  x?: number; y?: number; width?: number; height?: number;
  name?: string; value?: number; index?: number;
  colors?: string[]; isPerCapita?: boolean;
}) {
  if (!x || !y || !width || !height || width < 30 || height < 20) return null;

  const color = colors?.[index! % (colors?.length ?? 1)] ?? "#0d9488";
  const displayValue = isPerCapita
    ? `${value?.toLocaleString()}千円/人`
    : value && value >= 10000
      ? `${(value / 10000).toFixed(0)}千億`
      : `${value?.toLocaleString()}百万`;

  return (
    <g>
      <rect
        x={x + 1}
        y={y + 1}
        width={width - 2}
        height={height - 2}
        style={{ fill: color, stroke: "#fff", strokeWidth: 2 }}
        rx={4}
      />
      {width > 60 && height > 35 && (
        <>
          <text
            x={x + width / 2}
            y={y + height / 2 - 8}
            textAnchor="middle"
            fill="#fff"
            fontSize={Math.min(14, width / 6)}
            fontWeight="600"
          >
            {name}
          </text>
          <text
            x={x + width / 2}
            y={y + height / 2 + 10}
            textAnchor="middle"
            fill="#e5f9f6"
            fontSize={Math.min(11, width / 8)}
          >
            {displayValue}
          </text>
        </>
      )}
    </g>
  );
}
