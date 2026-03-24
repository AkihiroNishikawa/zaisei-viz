"use client";

import { useState } from "react";
import Link from "next/link";
import { tohokuData } from "@/data/tohoku";
import { totalAmount } from "@/data/shiga";
import { StackedComparisonChart } from "@/components/charts/StackedFiscalChart";
import { DESCRIPTIONS } from "@/lib/fiscalDescriptions";

type Tab = "revenue" | "expenditure";
type Metric = "total" | "perCapita";

const PREFECTURE_PATHS: Record<string, string> = {
  "02": "/prefecture/aomori",
  "03": "/prefecture/iwate",
  "04": "/prefecture/miyagi",
  "05": "/prefecture/akita",
  "06": "/prefecture/yamagata",
  "07": "/prefecture/fukushima",
};

const PREFECTURE_COLORS: Record<string, string> = {
  "青森県": "#0d9488",
  "岩手県": "#7c3aed",
  "宮城県": "#ea580c",
  "秋田県": "#2563eb",
  "山形県": "#ca8a04",
  "福島県": "#db2777",
};

const EXPENDITURE_CATEGORIES = [
  "民生費", "教育費", "土木費", "公債費", "総務費",
  "衛生費", "警察費", "農林水産業費", "商工費",
];

const REVENUE_CATEGORIES = [
  "地方税", "地方交付税", "国庫支出金", "地方債",
  "地方譲与税", "使用料・手数料", "諸収入",
];

export default function TohokuPage() {
  const [tab, setTab] = useState<Tab>("revenue");
  const [metric, setMetric] = useState<Metric>("total");

  // カテゴリを東北6県の合計量で降順ソート（棒グラフ最下段=最大値）
  const rawCategories = tab === "expenditure" ? EXPENDITURE_CATEGORIES : REVENUE_CATEGORIES;
  const categories = [...rawCategories].sort((a, b) => {
    const getTotal = (name: string) =>
      tohokuData.reduce((s, pref) => {
        const items = tab === "expenditure" ? pref.expenditure : pref.revenue;
        return s + (items.find((i) => i.name === name)?.amount ?? 0);
      }, 0);
    return getTotal(b) - getTotal(a); // 降順: 大きい方を配列の先頭（棒グラフ底）へ
  });

  // 1人あたりランキング
  const rankingData = tohokuData
    .map((pref) => {
      const items = tab === "revenue" ? pref.revenue : pref.expenditure;
      const total = totalAmount(items);
      const perPerson = Math.round((total * 1_000_000) / pref.population);
      return { name: pref.name, total, perPerson, population: pref.population };
    })
    .sort((a, b) =>
      metric === "perCapita" ? b.perPerson - a.perPerson : b.total - a.total
    );

  const prefSortFn = (
    a: { population: number; items: { amount: number }[] },
    b: { population: number; items: { amount: number }[] }
  ) => {
    const totalA = a.items.reduce((s, i) => s + i.amount, 0);
    const totalB = b.items.reduce((s, i) => s + i.amount, 0);
    return metric === "perCapita"
      ? totalB / b.population - totalA / a.population
      : totalB - totalA;
  };

  const prefForChart = tohokuData
    .map((pref) => ({
      name: pref.name,
      items: tab === "revenue" ? pref.revenue : pref.expenditure,
      population: pref.population,
    }))
    .sort(prefSortFn);

  const sortedTohokuData = [...tohokuData]
    .map((pref) => ({ ...pref, _items: tab === "revenue" ? pref.revenue : pref.expenditure }))
    .sort((a, b) => prefSortFn(
      { population: a.population, items: a._items },
      { population: b.population, items: b._items }
    ))
    .map(({ _items: _i, ...pref }) => pref);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <nav className="text-sm text-gray-400 mb-1">
            <Link href="/" className="hover:text-teal-600">ホーム</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-700">東北地方</span>
          </nav>
          <h1 className="text-2xl font-bold text-gray-900">東北地方 財政比較</h1>
          <p className="text-sm text-gray-400 mt-0.5">6県の歳入・歳出を比較（令和4年度決算）</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">

        {/* 都道府県カード（人口表示・人口多い順） */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {[...tohokuData].sort((a, b) => b.population - a.population).map((pref) => (
            <Link
              key={pref.code}
              href={PREFECTURE_PATHS[pref.code]}
              className="bg-white rounded-xl border border-gray-200 p-3 text-center hover:shadow-md transition"
              style={{ borderTopColor: PREFECTURE_COLORS[pref.name], borderTopWidth: 3 }}
            >
              <p className="font-semibold text-gray-800 text-sm">{pref.name}</p>
              <p className="text-lg font-bold mt-0.5" style={{ color: PREFECTURE_COLORS[pref.name] }}>
                {(pref.population / 10000).toFixed(0)}<span className="text-xs font-normal text-gray-400">万人</span>
              </p>
              <span className="text-xs text-gray-400 mt-1 block">詳細 →</span>
            </Link>
          ))}
        </div>

        {/* コントロール */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-wrap items-center gap-3">
          <div className="flex rounded-lg overflow-hidden border border-gray-200 text-sm">
            <button
              onClick={() => setTab("revenue")}
              className={`px-4 py-2 font-medium transition ${
                tab === "revenue" ? "bg-teal-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              歳入
            </button>
            <button
              onClick={() => setTab("expenditure")}
              className={`px-4 py-2 font-medium transition ${
                tab === "expenditure" ? "bg-indigo-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              歳出
            </button>
          </div>

          <div className="flex rounded-lg overflow-hidden border border-gray-200 text-sm">
            <button
              onClick={() => setMetric("total")}
              className={`px-4 py-2 font-medium transition ${
                metric === "total" ? "bg-gray-800 text-white" : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              総額
            </button>
            <button
              onClick={() => setMetric("perCapita")}
              className={`px-4 py-2 font-medium transition ${
                metric === "perCapita" ? "bg-gray-800 text-white" : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              1人あたり
            </button>
          </div>
        </div>

        {/* 積み上げ棒グラフ：カテゴリ別比較 */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="font-bold text-gray-900 mb-1">項目別内訳の比較</h2>
          <p className="text-sm text-gray-400 mb-6">
            {metric === "perCapita" ? "1人あたり（円/人）" : "総額（百万円）"}
          </p>
          <StackedComparisonChart
            prefectures={prefForChart}
            categories={categories}
            perCapita={metric === "perCapita"}
          />
        </div>

        {/* ランキング */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-900">
              {tab === "revenue" ? "歳入" : "歳出"} ランキング
            </h2>
            <span className="text-xs text-gray-400">
              {metric === "perCapita" ? "1人あたり（円/人）" : "総額（億円）"}で比較
            </span>
          </div>

          {/* ヘッダー */}
          <div className="px-6 py-2 bg-gray-50 border-b border-gray-100 grid grid-cols-12 text-xs text-gray-400 font-medium">
            <span className="col-span-1">順位</span>
            <span className="col-span-2">都道府県</span>
            <span className="col-span-2 text-right">
              {metric === "perCapita" ? "円/人" : "億円"}
            </span>
            <span className="col-span-5">比較</span>
            <span className="col-span-2 text-right">人口</span>
          </div>

          <div className="divide-y divide-gray-50">
            {rankingData.map((pref, idx) => {
              const max = rankingData[0];
              const value = metric === "perCapita" ? pref.perPerson : Math.round(pref.total / 100);
              const maxValue = metric === "perCapita" ? max.perPerson : Math.round(max.total / 100);
              const pct = (value / maxValue) * 100;
              const color = PREFECTURE_COLORS[pref.name];

              return (
                <div key={pref.name} className="px-6 py-3.5 grid grid-cols-12 items-center gap-2">
                  <span className={`col-span-1 text-sm font-bold ${idx === 0 ? "text-amber-500" : "text-gray-400"}`}>
                    {idx + 1}
                  </span>
                  <div className="col-span-2">
                    <span className="font-medium text-gray-800 text-sm">{pref.name}</span>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="text-sm font-semibold text-gray-900 tabular-nums">
                      {value.toLocaleString()}<span className="text-xs font-normal text-gray-400 ml-0.5">{metric === "perCapita" ? "円" : "億円"}</span>
                    </span>
                  </div>
                  <div className="col-span-5">
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: color }}
                      />
                    </div>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="text-sm text-gray-600">{(pref.population / 10000).toFixed(0)}<span className="text-xs text-gray-400">万人</span></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 大項目 一覧比較表 */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">歳入・歳出 大項目 一覧比較</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {metric === "perCapita" ? "1人あたり（円/人）" : "総額（億円）"}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 text-xs text-gray-500 font-medium sticky left-0 bg-gray-50 min-w-[240px]">項目</th>
                  {sortedTohokuData.map((pref) => (
                    <th key={pref.code} className="text-right px-3 py-3 text-xs font-semibold whitespace-nowrap" style={{ color: PREFECTURE_COLORS[pref.name] }}>
                      {pref.name.replace(/[県府]$/, "")}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* 歳入 */}
                <tr className="bg-teal-50">
                  <td colSpan={7} className="px-4 py-2 text-xs font-semibold text-teal-700">歳入</td>
                </tr>
                {REVENUE_CATEGORIES.map((cat) => (
                  <tr key={cat} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-2 text-sm text-gray-700 font-medium sticky left-0 bg-white min-w-[240px]">
                      <div>{cat}</div>
                      {DESCRIPTIONS[cat] && (
                        <p className="text-xs text-gray-400 font-normal mt-0.5 leading-snug line-clamp-2">{DESCRIPTIONS[cat]}</p>
                      )}
                    </td>
                    {sortedTohokuData.map((pref) => {
                      const item = pref.revenue.find((i) => i.name === cat);
                      const amount = item?.amount ?? 0;
                      const value = metric === "perCapita"
                        ? Math.round(amount * 1_000_000 / pref.population).toLocaleString()
                        : Math.round(amount / 100).toLocaleString();
                      return (
                        <td key={pref.code} className="text-right px-3 py-2.5 tabular-nums text-sm text-gray-700 align-top">
                          {amount > 0 ? value : "—"}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                <tr className="border-t-2 border-teal-200">
                  <td className="px-4 py-2.5 text-sm font-bold text-teal-700 sticky left-0 bg-teal-50">合計</td>
                  {sortedTohokuData.map((pref) => {
                    const total = REVENUE_CATEGORIES.reduce((s, cat) => {
                      return s + (pref.revenue.find((i) => i.name === cat)?.amount ?? 0);
                    }, 0);
                    const value = metric === "perCapita"
                      ? Math.round(total * 1_000_000 / pref.population).toLocaleString()
                      : Math.round(total / 100).toLocaleString();
                    return (
                      <td key={pref.code} className="text-right px-3 py-2.5 tabular-nums text-sm font-bold text-teal-700 bg-teal-50">
                        {value}
                      </td>
                    );
                  })}
                </tr>
                {/* 歳出 */}
                <tr className="bg-indigo-50">
                  <td colSpan={7} className="px-4 py-2 text-xs font-semibold text-indigo-700">歳出</td>
                </tr>
                {EXPENDITURE_CATEGORIES.map((cat) => (
                  <tr key={cat} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-2 text-sm text-gray-700 font-medium sticky left-0 bg-white min-w-[240px]">
                      <div>{cat}</div>
                      {DESCRIPTIONS[cat] && (
                        <p className="text-xs text-gray-400 font-normal mt-0.5 leading-snug line-clamp-2">{DESCRIPTIONS[cat]}</p>
                      )}
                    </td>
                    {sortedTohokuData.map((pref) => {
                      const item = pref.expenditure.find((i) => i.name === cat);
                      const amount = item?.amount ?? 0;
                      const value = metric === "perCapita"
                        ? Math.round(amount * 1_000_000 / pref.population).toLocaleString()
                        : Math.round(amount / 100).toLocaleString();
                      return (
                        <td key={pref.code} className="text-right px-3 py-2.5 tabular-nums text-sm text-gray-700 align-top">
                          {amount > 0 ? value : "—"}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                <tr className="border-t-2 border-indigo-200">
                  <td className="px-4 py-2.5 text-sm font-bold text-indigo-700 sticky left-0 bg-indigo-50">合計</td>
                  {sortedTohokuData.map((pref) => {
                    const total = EXPENDITURE_CATEGORIES.reduce((s, cat) => {
                      return s + (pref.expenditure.find((i) => i.name === cat)?.amount ?? 0);
                    }, 0);
                    const value = metric === "perCapita"
                      ? Math.round(total * 1_000_000 / pref.population).toLocaleString()
                      : Math.round(total / 100).toLocaleString();
                    return (
                      <td key={pref.code} className="text-right px-3 py-2.5 tabular-nums text-sm font-bold text-indigo-700 bg-indigo-50">
                        {value}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </main>

      {/* フッター・出典 */}
      <footer className="border-t border-gray-200 mt-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <p className="text-xs font-semibold text-gray-500 mb-2">データ出典</p>
          <ul className="text-xs text-gray-400 space-y-1">
            <li>・ 総務省「地方財政状況調査（決算統計）」令和4年度（2022年度）</li>
            <li>・ 政府統計の総合窓口（e-Stat）/ 統計コード: 00200251</li>
            <li>・ 人口データ: 総務省統計局「令和2年国勢調査」</li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
