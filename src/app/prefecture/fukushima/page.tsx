import Link from "next/link";
import { fukushimaData } from "@/data/fukushima";
import { totalAmount } from "@/data/shiga";
import { BalanceSheetChart } from "@/components/charts/BalanceSheetChart";
import { DESCRIPTIONS } from "@/lib/fiscalDescriptions";
import { formatJPYShort } from "@/lib/format";

export default function FukushimaPage() {
  const { name, population, fiscalYear, revenue, expenditure } = fukushimaData;

  const revenueTotal = totalAmount(revenue);
  const expenditureTotal = totalAmount(expenditure);

  const revenuePerPerson = Math.round((revenueTotal * 1_000_000) / population / 10000);
  const expenditurePerPerson = Math.round((expenditureTotal * 1_000_000) / population / 10000);
  const populationMan = (population / 10000).toFixed(1);

  const allItems = [...revenue, ...expenditure];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <nav className="text-sm text-gray-400 mb-1">
            <Link href="/" className="hover:text-teal-600">ホーム</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-700">{name}</span>
          </nav>
          <div className="flex flex-wrap items-end gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{name} の財政状況</h1>
              <p className="text-sm text-gray-400 mt-0.5">
                令和{fiscalYear - 2018}年度（{fiscalYear}年度）決算
              </p>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 mb-1">
              <span className="text-gray-400 text-sm">人口</span>
              <span className="font-bold text-gray-900 text-lg">
                {populationMan}<span className="text-xs font-normal text-gray-400 ml-0.5">万人</span>
              </span>
              <span className="text-gray-300 text-xs">|</span>
              <span className="text-gray-400 text-xs">{population.toLocaleString()} 人（令和2年国勢調査）</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">

        {/* 1人あたり：歳入・歳出を横並び */}
        <div className="grid grid-cols-2 gap-4">
          {/* 歳入 */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs font-semibold text-teal-600 uppercase tracking-wide">歳入 総額</p>
              <span className="text-xl">📥</span>
            </div>
            <p className="text-4xl font-bold text-gray-900 tabular-nums">
              {formatJPYShort(revenueTotal)}
            </p>
            <div className="mt-3 pt-3 border-t border-gray-100 text-sm text-gray-500">
              <span className="text-xs text-gray-400">1人あたり</span>
              <span className="ml-2 font-semibold text-gray-800 tabular-nums">
                {(revenueTotal * 1_000_000 / population / 10_000).toFixed(1)} 万円/年
              </span>
            </div>
          </div>

          {/* 歳出 */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">歳出 総額</p>
              <span className="text-xl">📤</span>
            </div>
            <p className="text-4xl font-bold text-gray-900 tabular-nums">
              {formatJPYShort(expenditureTotal)}
            </p>
            <div className="mt-3 pt-3 border-t border-gray-100 text-sm text-gray-500">
              <span className="text-xs text-gray-400">1人あたり</span>
              <span className="ml-2 font-semibold text-gray-800 tabular-nums">
                {(expenditureTotal * 1_000_000 / population / 10_000).toFixed(1)} 万円/年
              </span>
            </div>
          </div>
        </div>

        {/* 財務諸表グラフ */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">歳入・歳出の構成</h2>
          <BalanceSheetChart
            revenue={revenue}
            expenditure={expenditure}
            population={population}
          />
        </div>

        {/* 項目説明テーブル（左右2分割） */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">各項目の説明</h2>
            <p className="text-xs text-gray-400 mt-0.5">主要項目の意味と役割</p>
          </div>
          <div className="grid grid-cols-2 divide-x divide-gray-100">
            {/* 歳入（左） */}
            <div>
              <div className="px-4 py-3 bg-teal-50 border-b border-gray-100">
                <p className="text-xs font-semibold text-teal-600 uppercase tracking-wide">歳入項目</p>
              </div>
              <div className="divide-y divide-gray-50">
                {[...revenue]
                  .sort((a, b) => b.amount - a.amount)
                  .filter((item) => DESCRIPTIONS[item.name])
                  .map((item) => {
                    const pct = ((item.amount / revenueTotal) * 100).toFixed(1);
                    return (
                      <div key={item.name} className="px-4 py-3">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 rounded-sm bg-teal-400 shrink-0" />
                          <span className="text-sm font-medium text-gray-800 flex-1 min-w-0 truncate">{item.name}</span>
                          <span className="text-xs font-semibold text-gray-700 tabular-nums shrink-0">
                            {Math.round(item.amount / 100).toLocaleString()}<span className="text-gray-400 font-normal ml-0.5">億円</span>
                          </span>
                          <span className="text-xs text-gray-400 w-8 text-right shrink-0">{pct}%</span>
                        </div>
                        <p className="text-xs text-gray-500 ml-4 leading-relaxed">{DESCRIPTIONS[item.name]}</p>
                      </div>
                    );
                  })}
              </div>
            </div>
            {/* 歳出（右） */}
            <div>
              <div className="px-4 py-3 bg-indigo-50 border-b border-gray-100">
                <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">歳出項目</p>
              </div>
              <div className="divide-y divide-gray-50">
                {[...expenditure]
                  .sort((a, b) => b.amount - a.amount)
                  .filter((item) => DESCRIPTIONS[item.name])
                  .map((item) => {
                    const pct = ((item.amount / expenditureTotal) * 100).toFixed(1);
                    return (
                      <div key={item.name} className="px-4 py-3">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 rounded-sm bg-indigo-400 shrink-0" />
                          <span className="text-sm font-medium text-gray-800 flex-1 min-w-0 truncate">{item.name}</span>
                          <span className="text-xs font-semibold text-gray-700 tabular-nums shrink-0">
                            {Math.round(item.amount / 100).toLocaleString()}<span className="text-gray-400 font-normal ml-0.5">億円</span>
                          </span>
                          <span className="text-xs text-gray-400 w-8 text-right shrink-0">{pct}%</span>
                        </div>
                        <p className="text-xs text-gray-500 ml-4 leading-relaxed">{DESCRIPTIONS[item.name]}</p>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>

        {/* 東北地方比較リンク */}
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="font-semibold text-teal-900">東北地方の他県と比較してみる</p>
            <p className="text-sm text-teal-600 mt-0.5">青森・岩手・宮城・秋田・山形・福島との比較</p>
          </div>
          <Link
            href="/region/tohoku"
            className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-700 transition"
          >
            比較する →
          </Link>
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
