"use client";

import { useState, useCallback, useEffect } from "react";
import { FiscalItem } from "@/data/shiga";
import { formatJPYShort } from "@/lib/format";

const CHART_HEIGHT = 480;

const REVENUE_COLORS: Record<string, string> = {
  "地方税":         "#0d9488",
  "地方交付税":     "#0891b2",
  "国庫支出金":     "#6366f1",
  "地方債":         "#f59e0b",
  "地方譲与税":     "#06b6d4",
  "使用料・手数料": "#16a34a",
  "財産収入":       "#84cc16",
  "諸収入":         "#94a3b8",
  "その他":         "#cbd5e1",
};

const EXPENDITURE_COLORS: Record<string, string> = {
  "民生費":         "#6366f1",
  "教育費":         "#0d9488",
  "土木費":         "#f59e0b",
  "公債費":         "#ef4444",
  "総務費":         "#8b5cf6",
  "衛生費":         "#06b6d4",
  "警察費":         "#64748b",
  "農林水産業費":   "#16a34a",
  "商工費":         "#f97316",
  "労働費":         "#84cc16",
  "議会費":         "#a78bfa",
  "災害復旧費":     "#fb7185",
  "その他":         "#cbd5e1",
};

const FALLBACK_COLORS = [
  "#0d9488","#6366f1","#f59e0b","#ef4444","#8b5cf6",
  "#06b6d4","#16a34a","#f97316","#64748b","#84cc16",
];

type Segment = {
  name: string;
  amount: number;
  pct: number;        // 現在表示中の合計に対する割合（中分類内割合）
  overallPct: number | null; // 全体合計に対する割合（ドリルダウン時のみ非null）
  heightPx: number;
  color: string;
  hasChildren: boolean;
};

type HoveredSegment = (Segment & {
  side: "revenue" | "expenditure";
  mouseX: number;
  mouseY: number;
}) | null;

type Drilldown = {
  parentName: string;
  children: FiscalItem[];
} | null;

type Props = {
  revenue: FiscalItem[];
  expenditure: FiscalItem[];
  population: number;
};

function buildSegments(
  items: FiscalItem[],
  total: number,
  colorMap: Record<string, string>,
  grandTotal: number | null = null
): Segment[] {
  return [...items]
    .sort((a, b) => b.amount - a.amount)
    .map((item, idx) => ({
      name: item.name,
      amount: item.amount,
      pct: (item.amount / total) * 100,
      overallPct: grandTotal !== null ? (item.amount / grandTotal) * 100 : null,
      heightPx: (item.amount / total) * CHART_HEIGHT,
      color: colorMap[item.name] ?? FALLBACK_COLORS[idx % FALLBACK_COLORS.length],
      hasChildren: !!(item.children?.length),
    }));
}

// ---- 積み上げバー ----
type BarWithLabelsProps = {
  segments: Segment[];
  hovered: HoveredSegment;
  side: "revenue" | "expenditure";
  // "left"=歳入（バー右寄り、外部ラベル左）, "right"=歳出（バー左寄り、外部ラベル右）
  direction: "left" | "right";
  onHover: (seg: Segment, side: "revenue" | "expenditure", x: number, y: number) => void;
  onLeave: () => void;
  onClickSeg: (seg: Segment) => void;
};

function BarWithLabels({ segments, hovered, side, direction, onHover, onLeave, onClickSeg }: BarWithLabelsProps) {
  const anyHovered = hovered !== null;
  const LABEL_H = 18;

  // 外部ラベルは内部ラベルが入らない小セグメントのみ
  type LabelInfo = { ideal: number; actual: number; seg: Segment };
  const smallLabels: LabelInfo[] = [];
  let cum = 0;
  for (const seg of segments) {
    if (seg.heightPx < 32) {
      smallLabels.push({ ideal: cum + seg.heightPx / 2, actual: cum + seg.heightPx / 2, seg });
    }
    cum += seg.heightPx;
  }

  // 重なり解消
  for (let pass = 0; pass < 5; pass++) {
    for (let i = smallLabels.length - 1; i > 0; i--) {
      if (smallLabels[i - 1].actual + LABEL_H > smallLabels[i].actual) {
        smallLabels[i - 1].actual = smallLabels[i].actual - LABEL_H;
      }
    }
    for (let i = 0; i < smallLabels.length; i++) {
      smallLabels[i].actual = Math.max(smallLabels[i].actual, i * LABEL_H);
    }
  }
  for (let i = smallLabels.length - 1; i >= 0; i--) {
    smallLabels[i].actual = Math.min(
      smallLabels[i].actual,
      CHART_HEIGHT - (smallLabels.length - i) * LABEL_H
    );
  }

  const barEl = (
    <div
      className="relative rounded-lg overflow-hidden border border-gray-200 shadow-sm flex-1 min-w-0"
      style={{ height: CHART_HEIGHT }}
    >
      {segments.map((seg) => {
        const isThisHovered = hovered?.name === seg.name && hovered?.side === side;
        return (
          <div
            key={seg.name}
            className="relative overflow-hidden transition-opacity duration-100"
            style={{
              height: `${seg.heightPx}px`,
              backgroundColor: seg.color,
              opacity: anyHovered && !isThisHovered ? 0.38 : 1,
              cursor: seg.hasChildren ? "pointer" : "default",
              outline: isThisHovered ? "2px solid rgba(255,255,255,0.85)" : "none",
              outlineOffset: "-2px",
            }}
            onMouseEnter={(e) => onHover(seg, side, e.clientX, e.clientY)}
            onMouseMove={(e) => onHover(seg, side, e.clientX, e.clientY)}
            onMouseLeave={onLeave}
            onClick={(e) => { e.stopPropagation(); e.nativeEvent.stopImmediatePropagation(); if (seg.hasChildren) onClickSeg(seg); }}
          >
            {/* 内部ラベル：大きいセグメントは名前＋金額＋割合、中くらいは名前＋割合 */}
            {seg.heightPx >= 52 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center px-2 pointer-events-none">
                <span
                  className="text-white font-semibold drop-shadow-sm truncate w-full text-center leading-snug"
                  style={{ fontSize: Math.min(12, seg.heightPx / 4.5) }}
                >
                  {seg.name}{seg.hasChildren && <span className="opacity-70"> ▾</span>}
                </span>
                <span
                  className="text-white/90 tabular-nums drop-shadow-sm leading-snug"
                  style={{ fontSize: Math.min(11, seg.heightPx / 5) }}
                >
                  {formatJPYShort(seg.amount)}
                </span>
                <span
                  className="text-white/80 tabular-nums drop-shadow-sm leading-snug"
                  style={{ fontSize: Math.min(10, seg.heightPx / 5.5) }}
                >
                  {seg.overallPct !== null
                    ? `内 ${seg.pct.toFixed(1)}% / 全体 ${seg.overallPct.toFixed(1)}%`
                    : `${seg.pct.toFixed(1)}%`}
                </span>
              </div>
            ) : seg.heightPx >= 32 ? (
              <div className="absolute inset-0 flex items-center justify-between px-2.5 pointer-events-none">
                <span
                  className="text-white font-semibold drop-shadow-sm truncate mr-1"
                  style={{ fontSize: Math.min(11, seg.heightPx / 2.8) }}
                >
                  {seg.name}{seg.hasChildren && <span className="ml-1 opacity-70">▾</span>}
                </span>
                <span
                  className="text-white tabular-nums drop-shadow-sm shrink-0"
                  style={{ fontSize: Math.min(10, seg.heightPx / 3) }}
                >
                  {seg.overallPct !== null
                    ? `${seg.pct.toFixed(1)}% / ${seg.overallPct.toFixed(1)}%`
                    : `${seg.pct.toFixed(1)}%`}
                </span>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );

  // 常に固定幅を確保してバーの幅が変わらないようにする
  const labelsEl = (
    <div className="relative shrink-0" style={{ height: CHART_HEIGHT, width: 120 }}>
      {smallLabels.map(({ seg, actual, ideal: idealY }) => {
        const isThisHovered = hovered?.name === seg.name && hovered?.side === side;
        const diff = idealY - actual;
        return (
          <div
            key={seg.name}
            className="absolute flex items-center gap-1.5 transition-opacity"
            style={{
              top: actual - LABEL_H / 2,
              left: direction === "right" ? 0 : "auto",
              right: direction === "left" ? 0 : "auto",
              flexDirection: direction === "left" ? "row-reverse" : "row",
              opacity: anyHovered && !isThisHovered ? 0.3 : 1,
              cursor: seg.hasChildren ? "pointer" : "default",
            }}
            onMouseEnter={(e) => onHover(seg, side, e.clientX, e.clientY)}
            onMouseLeave={onLeave}
            onClick={(e) => { e.stopPropagation(); e.nativeEvent.stopImmediatePropagation(); if (seg.hasChildren) onClickSeg(seg); }}
          >
            {/* 繋ぎ線 */}
            {direction === "right" ? (
              <svg className="absolute pointer-events-none"
                style={{ left: -14, top: LABEL_H / 2 - 0.5, width: 12, height: 1, overflow: "visible" }}>
                <line x1={0} y1={0} x2={12} y2={0} stroke={seg.color} strokeWidth={1.5}
                  strokeDasharray={Math.abs(diff) > 4 ? "2,2" : "none"} />
                {Math.abs(diff) > 4 && (
                  <line x1={0} y1={0} x2={0} y2={diff} stroke={seg.color} strokeWidth={1} opacity={0.5} />
                )}
              </svg>
            ) : (
              <svg className="absolute pointer-events-none"
                style={{ right: -14, top: LABEL_H / 2 - 0.5, width: 12, height: 1, overflow: "visible" }}>
                <line x1={0} y1={0} x2={12} y2={0} stroke={seg.color} strokeWidth={1.5}
                  strokeDasharray={Math.abs(diff) > 4 ? "2,2" : "none"} />
                {Math.abs(diff) > 4 && (
                  <line x1={12} y1={0} x2={12} y2={diff} stroke={seg.color} strokeWidth={1} opacity={0.5} />
                )}
              </svg>
            )}
            <span className="w-2 h-2 rounded-sm shrink-0" style={{ backgroundColor: seg.color }} />
            <span className="text-xs text-gray-700 font-medium truncate" style={{ maxWidth: 90 }}>
              {seg.name}{seg.hasChildren && <span className="text-gray-400 ml-0.5">▾</span>}
            </span>
          </div>
        );
      })}
    </div>
  );

  // 歳入: [外部ラベル左][バー右]  歳出: [バー左][外部ラベル右]
  return (
    <div className="flex gap-2 items-start w-full">
      {direction === "left" ? <>{labelsEl}{barEl}</> : <>{barEl}{labelsEl}</>}
    </div>
  );
}

// ---- メインコンポーネント ----
export function BalanceSheetChart({ revenue, expenditure, population }: Props) {
  const [hovered, setHovered] = useState<HoveredSegment>(null);
  // rightDrilldown: 歳入アイテムをクリック → 右カラムに歳入の中分類を表示
  const [rightDrilldown, setRightDrilldown] = useState<Drilldown>(null);
  // leftDrilldown: 歳出アイテムをクリック → 左カラムに歳出の中分類を表示
  const [leftDrilldown, setLeftDrilldown] = useState<Drilldown>(null);

  // グラフ外クリックで両ドリルダウンをリセット
  const hasDrilldown = !!(rightDrilldown || leftDrilldown);
  useEffect(() => {
    if (!hasDrilldown) return;
    const handler = () => { setRightDrilldown(null); setLeftDrilldown(null); };
    document.addEventListener("click", handler, { once: true });
    return () => document.removeEventListener("click", handler);
  }, [hasDrilldown]);

  const revenueGrandTotal = revenue.reduce((s, i) => s + i.amount, 0);
  const expenditureGrandTotal = expenditure.reduce((s, i) => s + i.amount, 0);

  // ── 左カラム ──
  const leftItems = leftDrilldown ? leftDrilldown.children : revenue;
  const leftTotal = leftItems.reduce((s, i) => s + i.amount, 0);
  const leftColorMap = leftDrilldown ? EXPENDITURE_COLORS : REVENUE_COLORS;
  // ドリルダウン時は全体合計（歳出）を渡して全体割合を計算
  const leftSegments = buildSegments(leftItems, leftTotal, leftColorMap, leftDrilldown ? expenditureGrandTotal : null);
  const leftLabel = leftDrilldown ? `${leftDrilldown.parentName} の内訳` : "歳入";
  const leftAccentText = leftDrilldown ? "text-indigo-700" : "text-teal-700";
  const leftAccentBorder = leftDrilldown ? "border-indigo-300" : "border-teal-300";

  // ── 右カラム ──
  const rightItems = rightDrilldown ? rightDrilldown.children : expenditure;
  const rightTotal = rightItems.reduce((s, i) => s + i.amount, 0);
  const rightColorMap = rightDrilldown ? REVENUE_COLORS : EXPENDITURE_COLORS;
  // ドリルダウン時は全体合計（歳入）を渡して全体割合を計算
  const rightSegments = buildSegments(rightItems, rightTotal, rightColorMap, rightDrilldown ? revenueGrandTotal : null);
  const rightLabel = rightDrilldown ? `${rightDrilldown.parentName} の内訳` : "歳出";
  const rightAccentText = rightDrilldown ? "text-teal-700" : "text-indigo-700";
  const rightAccentBorder = rightDrilldown ? "border-teal-300" : "border-indigo-300";

  const handleHover = useCallback(
    (seg: Segment, side: "revenue" | "expenditure", x: number, y: number) => {
      setHovered({ ...seg, side, mouseX: x, mouseY: y });
    }, []
  );
  const handleLeave = useCallback(() => setHovered(null), []);

  // 歳入アイテムをクリック → 右カラムに中分類（別の大項目クリックで切り替え）
  const handleClickLeft = useCallback((seg: Segment) => {
    const item = revenue.find((i) => i.name === seg.name);
    if (item?.children?.length) {
      setRightDrilldown({ parentName: seg.name, children: item.children });
      setLeftDrilldown(null);
    }
  }, [revenue, leftDrilldown]);

  // 歳出アイテムをクリック → 左カラムに中分類（別の大項目クリックで切り替え）
  const handleClickRight = useCallback((seg: Segment) => {
    const item = expenditure.find((i) => i.name === seg.name);
    if (item?.children?.length) {
      setLeftDrilldown({ parentName: seg.name, children: item.children });
      setRightDrilldown(null);
    }
  }, [expenditure, rightDrilldown]);

  // ツールチップ位置
  const ttX = hovered
    ? (hovered.mouseX + 224 > (typeof window !== "undefined" ? window.innerWidth : 1200)
        ? hovered.mouseX - 228 : hovered.mouseX + 16)
    : 0;
  const ttY = hovered
    ? Math.min(hovered.mouseY - 10, (typeof window !== "undefined" ? window.innerHeight : 800) - 150)
    : 0;

  return (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <div className="flex gap-3">

        {/* ── 左カラム：歳入 or 歳出中分類 ── */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className={`mb-3 pb-2 border-b-2 ${leftAccentBorder}`}>
            <p className={`text-xs font-semibold uppercase tracking-wide ${leftAccentText}`}>
              {leftLabel}
            </p>
            <p className="text-xl font-bold text-gray-900 tabular-nums mt-0.5">
              {formatJPYShort(leftTotal)}
            </p>
          </div>
          <BarWithLabels
            segments={leftSegments}
            hovered={hovered}
            side="revenue"
            direction="left"
            onHover={handleHover}
            onLeave={handleLeave}
            onClickSeg={handleClickLeft}
          />
        </div>

        {/* 中央区切り */}
        <div className="flex flex-col items-center justify-start shrink-0 pt-14">
          <div className="w-px bg-gray-200" style={{ height: CHART_HEIGHT + 24 }} />
        </div>

        {/* ── 右カラム：歳出 or 歳入中分類 ── */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className={`mb-3 pb-2 border-b-2 ${rightAccentBorder}`}>
            <p className={`text-xs font-semibold uppercase tracking-wide ${rightAccentText}`}>
              {rightLabel}
            </p>
            <p className="text-xl font-bold text-gray-900 tabular-nums mt-0.5">
              {formatJPYShort(rightTotal)}
            </p>
          </div>
          <BarWithLabels
            segments={rightSegments}
            hovered={hovered}
            side="expenditure"
            direction="right"
            onHover={handleHover}
            onLeave={handleLeave}
            onClickSeg={handleClickRight}
          />
        </div>
      </div>

      {/* マウス追従ツールチップ */}
      {hovered && (
        <div className="fixed z-50 pointer-events-none" style={{ left: ttX, top: ttY }}>
          <div className="bg-white border border-gray-200 rounded-xl shadow-2xl p-4 w-52">
            <p className="font-bold text-gray-900 text-sm mb-2">{hovered.name}</p>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">金額</span>
                <span className="font-semibold text-gray-900 tabular-nums">
                  {formatJPYShort(hovered.amount)}
                </span>
              </div>
              {hovered.overallPct !== null ? (
                <>
                  <div className="flex justify-between">
                    <span className="text-gray-400">中分類内割合</span>
                    <span className="font-semibold text-gray-900 tabular-nums">
                      {hovered.pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">全体に対する割合</span>
                    <span className="font-semibold text-gray-900 tabular-nums">
                      {hovered.overallPct.toFixed(1)}%
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between">
                  <span className="text-gray-400">割合</span>
                  <span className="font-semibold text-gray-900 tabular-nums">
                    {hovered.pct.toFixed(1)}%
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-1.5 border-t border-gray-100">
                <span className="text-gray-400">1人あたり</span>
                <span className="font-semibold text-gray-900 tabular-nums">
                  {(hovered.amount * 1_000_000 / population / 10_000).toFixed(1)}万円
                </span>
              </div>
              {hovered.hasChildren && (
                <p className="text-gray-400 text-[10px] pt-1 border-t border-gray-100">
                  クリックで内訳を表示 ▾
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
