"use client";

import { useState, useRef, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type TooltipPayloadItem = {
  name?: string;
  value?: number | string;
  color?: string;
};

type CustomTooltipProps = {
  active?: boolean;
  payload?: ReadonlyArray<TooltipPayloadItem>;
  label?: string;
};
import { FiscalItem } from "@/data/shiga";
import { DESCRIPTIONS } from "@/lib/fiscalDescriptions";

// 歳入・歳出の固定カラーパレット
const CATEGORY_COLORS: Record<string, string> = {
  // 歳出
  "民生費":       "#6366f1",
  "教育費":       "#0d9488",
  "土木費":       "#f59e0b",
  "公債費":       "#ef4444",
  "総務費":       "#8b5cf6",
  "衛生費":       "#06b6d4",
  "警察費":       "#64748b",
  "農林水産業費": "#16a34a",
  "商工費":       "#f97316",
  "労働費":       "#84cc16",
  "議会費":       "#a78bfa",
  "災害復旧費":   "#fb7185",
  // 歳入
  "地方税":       "#0d9488",
  "地方交付税":   "#6366f1",
  "国庫支出金":   "#f59e0b",
  "地方債":       "#ef4444",
  "地方譲与税":   "#06b6d4",
  "使用料・手数料": "#16a34a",
  "財産収入":     "#8b5cf6",
  "諸収入":       "#f97316",
  "その他":       "#94a3b8",
};

const DEFAULT_COLORS = [
  "#6366f1","#0d9488","#f59e0b","#ef4444","#8b5cf6",
  "#06b6d4","#16a34a","#f97316","#64748b","#84cc16",
  "#fb7185","#a78bfa",
];

type Props = {
  items: FiscalItem[];
  perCapita?: boolean;
  population?: number;
  label?: string; // X軸のラベル（例: "滋賀県"）
};

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;

  const total = payload.reduce((s, p) => s + (Number(p.value) || 0), 0);

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-xl p-4 max-w-xs">
      <p className="font-bold text-gray-900 mb-2 text-sm">{label}</p>
      {payload
        .slice()
        .reverse()
        .map((p) => {
          const val = Number(p.value);
          if (!val) return null;
          const pct = ((val / total) * 100).toFixed(1);
          const desc = DESCRIPTIONS[p.name ?? ""];
          return (
            <div key={p.name} className="mb-2 last:mb-0">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: p.color }}
                  />
                  <span className="text-xs font-medium text-gray-800">{p.name}</span>
                </div>
                <span className="text-xs font-semibold text-gray-900 shrink-0">
                  {val.toLocaleString()}
                  <span className="text-gray-400 ml-0.5 font-normal">({pct}%)</span>
                </span>
              </div>
              {desc && (
                <p className="text-xs text-gray-500 mt-0.5 ml-4 leading-relaxed">{desc}</p>
              )}
            </div>
          );
        })}
      <div className="mt-2 pt-2 border-t border-gray-100 flex justify-between text-xs font-semibold text-gray-700">
        <span>合計</span>
        <span>{total.toLocaleString()}</span>
      </div>
    </div>
  );
}

export function StackedFiscalChart({ items, perCapita = false, population = 1, label = "値" }: Props) {
  const categories = items.map((i) => i.name);

  const dataPoint: Record<string, number | string> = { name: label };
  items.forEach((item) => {
    dataPoint[item.name] = perCapita
      ? Math.round((item.amount * 1_000_000) / population / 1000)
      : item.amount;
  });

  const formatY = (v: number) => {
    if (perCapita) return `${v.toLocaleString()}`;
    if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}兆`;
    if (v >= 100_000)   return `${Math.round(v / 100_000)}千億`;
    if (v >= 10_000)    return `${(v / 10_000).toFixed(1)}千億`;
    if (v >= 1000) return `${(v / 1000).toFixed(0)}十億`;
    return `${v}`;
  };

  return (
    <ResponsiveContainer width="100%" height={340}>
      <BarChart
        data={[dataPoint]}
        margin={{ top: 8, right: 24, bottom: 8, left: 56 }}
        barCategoryGap="40%"
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 13, fill: "#374151", fontWeight: 600 }} />
        <YAxis
          tickFormatter={formatY}
          tick={{ fontSize: 11, fill: "#6b7280" }}
          label={{
            value: perCapita ? "千円/人" : "百万円",
            angle: -90,
            position: "insideLeft",
            style: { fontSize: 11, fill: "#6b7280" },
            offset: -12,
          }}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.04)" }} />
        <Legend
          wrapperStyle={{ fontSize: "11px", paddingTop: "16px" }}
          formatter={(value) => <span style={{ color: "#374151" }}>{value}</span>}
        />
        {categories.map((cat, idx) => (
          <Bar
            key={cat}
            dataKey={cat}
            stackId="a"
            fill={CATEGORY_COLORS[cat] ?? DEFAULT_COLORS[idx % DEFAULT_COLORS.length]}
            fillOpacity={0.88}
            radius={idx === categories.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

// 複数都道府県を比較する積み上げ棒グラフ
type MultiProps = {
  prefectures: { name: string; items: FiscalItem[]; population: number }[];
  categories: string[];
  perCapita?: boolean;
  colorMap?: Record<string, string>;
};

type MultiTooltipProps = CustomTooltipProps & { perCapita?: boolean };

function MultiTooltip({ active, payload, label, perCapita }: MultiTooltipProps) {
  if (!active || !payload?.length) return null;

  const total = payload.reduce((s, p) => s + (Number(p.value) || 0), 0);
  const unit = perCapita ? "円/人" : "百万円";

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-xl p-3 w-60">
      <p className="font-bold text-gray-900 mb-2 text-sm">{label}</p>
      {payload
        .slice()
        .reverse()
        .map((p) => {
          const val = Number(p.value);
          if (!val) return null;
          const pct = ((val / total) * 100).toFixed(1);
          return (
            <div key={p.name} className="flex items-center justify-between gap-2 mb-1 last:mb-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className="inline-block w-2 h-2 rounded-sm shrink-0"
                  style={{ backgroundColor: p.color }}
                />
                <span className="text-xs text-gray-700 truncate">{p.name}</span>
              </div>
              <span className="text-xs font-semibold text-gray-900 shrink-0 tabular-nums">
                {val.toLocaleString()}<span className="text-gray-400 font-normal text-[10px] ml-0.5">{unit}</span>
                <span className="text-gray-400 font-normal ml-0.5">({pct}%)</span>
              </span>
            </div>
          );
        })}
      <div className="mt-2 pt-2 border-t border-gray-100 flex justify-between text-xs font-semibold text-gray-700">
        <span>合計</span>
        <span className="tabular-nums">{total.toLocaleString()}<span className="text-gray-400 font-normal text-[10px] ml-0.5">{unit}</span></span>
      </div>
    </div>
  );
}

const CHART_MARGIN = { top: 8, right: 24, bottom: 24, left: 80 };
const CHART_HEIGHT = 400;

export function StackedComparisonChart({ prefectures, categories, perCapita = false }: MultiProps) {
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);
  const chartRef = useRef<HTMLDivElement>(null);

  // hoveredCat が変わるたびに DOM を直接書き換えて fill-opacity を更新する。
  // recharts の内部レンダリングキャッシュをバイパスするため DOM 操作を使う。
  useEffect(() => {
    if (!chartRef.current) return;
    categories.forEach((cat, idx) => {
      const paths = chartRef.current!.querySelectorAll<SVGPathElement>(`.recharts-bar-cat-${idx} path`);
      const opct = hoveredCat === null ? 0.88 : hoveredCat === cat ? 1 : 0.18;
      paths.forEach((path) => path.setAttribute("fill-opacity", String(opct)));
    });
  }, [hoveredCat, categories]);

  const data = prefectures.map((pref) => {
    const row: Record<string, number | string> = { name: pref.name };
    categories.forEach((cat) => {
      const found = pref.items.find((i) => i.name === cat);
      row[cat] = found
        ? perCapita
          ? Math.round((found.amount * 1_000_000) / pref.population)
          : found.amount
        : 0;
    });
    return row;
  });

  // 縦軸を必ず4分割: roughStep=maxTotal/4 以上の最小の良い数字を step に選ぶ
  const maxTotal = Math.max(
    ...data.map((row) => categories.reduce((s, cat) => s + (Number(row[cat]) || 0), 0))
  );
  const niceStepsAsc = perCapita
    ? [5_000, 10_000, 20_000, 25_000, 50_000, 100_000, 200_000, 250_000, 500_000, 1_000_000]
    : [50_000, 100_000, 200_000, 250_000, 500_000, 1_000_000, 2_000_000, 2_500_000, 5_000_000];
  const roughStep = maxTotal / 4;
  const step = niceStepsAsc.find((s) => s >= roughStep) ?? niceStepsAsc[niceStepsAsc.length - 1];
  const ticks = [0, step, 2 * step, 3 * step, 4 * step];

  const formatY = (v: number) => {
    if (v === 0) return "0";
    if (perCapita) return v.toLocaleString();
    return `${Math.round(v / 100).toLocaleString()}億円`;
  };

  const updateHover = (cat: string | null) => {
    setHoveredCat((prev) => (prev === cat ? prev : cat));
  };

  return (
    <div ref={chartRef} onMouseLeave={() => updateHover(null)}>
    <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
      <BarChart
        data={data}
        margin={CHART_MARGIN}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 12, fill: "#374151" }}
          tickFormatter={(v: string) => v.replace("県", "").replace("府", "")}
        />
        <YAxis
          width={80}
          ticks={ticks}
          tickFormatter={formatY}
          tick={{ fontSize: 11, fill: "#6b7280" }}
        />
        <Tooltip
          content={({ active, payload, label }) => (
            <MultiTooltip
              active={active}
              payload={payload as ReadonlyArray<TooltipPayloadItem>}
              label={String(label ?? "")}
              perCapita={perCapita}
            />
          )}
          cursor={false}
        />
        <Legend
          content={() => (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "16px", fontSize: "11px", justifyContent: "center" }}>
              {categories.map((cat, idx) => {
                const color = CATEGORY_COLORS[cat] ?? DEFAULT_COLORS[idx % DEFAULT_COLORS.length];
                const dimmed = hoveredCat !== null && hoveredCat !== cat;
                return (
                  <span
                    key={cat}
                    style={{ display: "flex", alignItems: "center", gap: "4px", cursor: "pointer", color: dimmed ? "#9ca3af" : "#374151" }}
                    onMouseEnter={() => updateHover(cat)}
                    onMouseLeave={() => updateHover(null)}
                  >
                    <span style={{ display: "inline-block", width: 10, height: 10, backgroundColor: color, opacity: dimmed ? 0.3 : 0.88, borderRadius: 2, flexShrink: 0 }} />
                    {cat}
                  </span>
                );
              })}
            </div>
          )}
        />
        {categories.map((cat, idx) => {
          const color = CATEGORY_COLORS[cat] ?? DEFAULT_COLORS[idx % DEFAULT_COLORS.length];
          const isTop = idx === categories.length - 1;
          return (
            <Bar
              key={cat}
              dataKey={cat}
              stackId="a"
              fill={color}
              fillOpacity={0.88}
              isAnimationActive={false}
              activeBar={false}
              radius={isTop ? [4, 4, 0, 0] : [0, 0, 0, 0]}
              className={`recharts-bar-cat-${idx}`}
              onMouseEnter={() => updateHover(cat)}
            />
          );
        })}
      </BarChart>
    </ResponsiveContainer>
    </div>
  );
}
