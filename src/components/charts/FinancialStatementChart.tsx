"use client";

import { useState } from "react";
import { FiscalItem } from "@/data/shiga";

type HoveredItem = {
  name: string;
  amount: number;
  pct: string;
  side: "revenue" | "expenditure";
} | null;

type ItemRowProps = {
  item: FiscalItem;
  total: number;
  barColor: string;
  isHovered: boolean;
  onMouseEnter: (h: HoveredItem) => void;
  onMouseLeave: () => void;
  side: "revenue" | "expenditure";
  perCapita: boolean;
  population: number;
};

function ItemRow({ item, total, barColor, isHovered, onMouseEnter, onMouseLeave, side, perCapita, population }: ItemRowProps) {
  const pct = (item.amount / total) * 100;
  const displayAmount = perCapita
    ? Math.round((item.amount * 1_000_000) / population / 10000) // 万円/人
    : item.amount;
  const displayTotal = perCapita
    ? Math.round((total * 1_000_000) / population / 10000)
    : total;
  const barPct = (displayAmount / displayTotal) * 100;

  return (
    <div
      className={`px-3 py-2 rounded-lg cursor-default transition-colors ${
        isHovered ? "bg-gray-50" : "hover:bg-gray-50"
      }`}
      onMouseEnter={() =>
        onMouseEnter({
          name: item.name,
          amount: item.amount,
          pct: pct.toFixed(1),
          side,
        })
      }
      onMouseLeave={onMouseLeave}
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className={`text-sm font-medium truncate ${isHovered ? "text-gray-900" : "text-gray-700"}`}>
          {item.name}
        </span>
        <span className="text-sm font-semibold text-gray-900 tabular-nums shrink-0">
          {perCapita
            ? `${displayAmount.toLocaleString()}万円`
            : `${displayAmount.toLocaleString()}百万`}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{
              width: `${barPct}%`,
              backgroundColor: barColor,
              opacity: isHovered ? 1 : 0.75,
            }}
          />
        </div>
        <span className="text-xs text-gray-400 tabular-nums w-10 text-right shrink-0">
          {pct.toFixed(1)}%
        </span>
      </div>
    </div>
  );
}

type Props = {
  revenue: FiscalItem[];
  expenditure: FiscalItem[];
  population: number;
  perCapita?: boolean;
};

export function FinancialStatementChart({ revenue, expenditure, population, perCapita = false }: Props) {
  const [hovered, setHovered] = useState<HoveredItem>(null);

  const revenueTotal = revenue.reduce((s, i) => s + i.amount, 0);
  const expenditureTotal = expenditure.reduce((s, i) => s + i.amount, 0);

  const revenueSorted = [...revenue].sort((a, b) => b.amount - a.amount);
  const expenditureSorted = [...expenditure].sort((a, b) => b.amount - a.amount);

  const formatTotal = (total: number) => {
    if (perCapita) {
      const perPerson = Math.round((total * 1_000_000) / population / 10000);
      return `${perPerson.toLocaleString()} 万円/人`;
    }
    return `${(total / 100000).toFixed(1)} 千億円`;
  };

  // Tooltip content
  const tooltip = hovered ? (
    <div
      className={`text-xs px-3 py-2 rounded-lg border ${
        hovered.side === "revenue"
          ? "bg-teal-50 border-teal-200 text-teal-900"
          : "bg-indigo-50 border-indigo-200 text-indigo-900"
      }`}
    >
      <span className="font-bold">{hovered.name}</span>
      <span className="mx-2">·</span>
      <span>{hovered.amount.toLocaleString()} 百万円</span>
      <span className="mx-2">·</span>
      <span>{hovered.pct}%</span>
    </div>
  ) : (
    <div className="text-xs text-gray-300 px-3 py-2">
      項目にカーソルを合わせると詳細が表示されます
    </div>
  );

  return (
    <div className="space-y-3">
      {/* ホバー情報バー */}
      <div className="h-8 flex items-center">{tooltip}</div>

      {/* メインの2カラムレイアウト */}
      <div className="grid grid-cols-2 gap-4">
        {/* 歳入 */}
        <div>
          <div className="flex items-center justify-between mb-2 px-3">
            <h3 className="text-sm font-bold text-teal-700">歳入</h3>
            <span className="text-xs text-teal-600 font-medium">{formatTotal(revenueTotal)}</span>
          </div>
          <div className="space-y-0.5">
            {revenueSorted.map((item) => (
              <ItemRow
                key={item.name}
                item={item}
                total={revenueTotal}
                barColor="#0d9488"
                isHovered={hovered?.name === item.name && hovered?.side === "revenue"}
                onMouseEnter={setHovered}
                onMouseLeave={() => setHovered(null)}
                side="revenue"
                perCapita={perCapita}
                population={population}
              />
            ))}
            {/* 合計行 */}
            <div className="px-3 py-2 mt-1 border-t border-gray-200 flex justify-between">
              <span className="text-sm font-bold text-gray-700">合計</span>
              <span className="text-sm font-bold text-teal-700 tabular-nums">
                {perCapita
                  ? `${Math.round((revenueTotal * 1_000_000) / population / 10000).toLocaleString()}万円/人`
                  : `${revenueTotal.toLocaleString()}百万円`}
              </span>
            </div>
          </div>
        </div>

        {/* 歳出 */}
        <div>
          <div className="flex items-center justify-between mb-2 px-3">
            <h3 className="text-sm font-bold text-indigo-700">歳出</h3>
            <span className="text-xs text-indigo-600 font-medium">{formatTotal(expenditureTotal)}</span>
          </div>
          <div className="space-y-0.5">
            {expenditureSorted.map((item) => (
              <ItemRow
                key={item.name}
                item={item}
                total={expenditureTotal}
                barColor="#6366f1"
                isHovered={hovered?.name === item.name && hovered?.side === "expenditure"}
                onMouseEnter={setHovered}
                onMouseLeave={() => setHovered(null)}
                side="expenditure"
                perCapita={perCapita}
                population={population}
              />
            ))}
            {/* 合計行 */}
            <div className="px-3 py-2 mt-1 border-t border-gray-200 flex justify-between">
              <span className="text-sm font-bold text-gray-700">合計</span>
              <span className="text-sm font-bold text-indigo-700 tabular-nums">
                {perCapita
                  ? `${Math.round((expenditureTotal * 1_000_000) / population / 10000).toLocaleString()}万円/人`
                  : `${expenditureTotal.toLocaleString()}百万円`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
