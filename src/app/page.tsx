import Link from "next/link";

const regions = [
  { name: "北海道", path: "/region/hokkaido", desc: "北海道" },
  { name: "東北地方", path: "/region/tohoku", desc: "青森・岩手・宮城・秋田・山形・福島" },
  { name: "関東地方", path: "/region/kanto", desc: "茨城・栃木・群馬・埼玉・千葉・東京・神奈川" },
  { name: "中部地方", path: "/region/chubu", desc: "新潟・富山・石川・福井・山梨・長野・岐阜・静岡・愛知・三重" },
  { name: "近畿地方", path: "/region/kinki", desc: "滋賀・京都・大阪・兵庫・奈良・和歌山" },
  { name: "中国地方", path: "/region/chugoku", desc: "鳥取・島根・岡山・広島・山口" },
  { name: "四国地方", path: "/region/shikoku", desc: "徳島・香川・愛媛・高知" },
  { name: "九州・沖縄地方", path: "/region/kyushu", desc: "福岡・佐賀・長崎・熊本・大分・宮崎・鹿児島・沖縄" },
];

const prefecturesByRegion = [
  {
    region: "北海道",
    prefs: [
      { name: "北海道", path: "/prefecture/hokkaido" },
    ],
  },
  {
    region: "東北",
    prefs: [
      { name: "青森県", path: "/prefecture/aomori" },
      { name: "岩手県", path: "/prefecture/iwate" },
      { name: "宮城県", path: "/prefecture/miyagi" },
      { name: "秋田県", path: "/prefecture/akita" },
      { name: "山形県", path: "/prefecture/yamagata" },
      { name: "福島県", path: "/prefecture/fukushima" },
    ],
  },
  {
    region: "関東",
    prefs: [
      { name: "茨城県", path: "/prefecture/ibaraki" },
      { name: "栃木県", path: "/prefecture/tochigi" },
      { name: "群馬県", path: "/prefecture/gunma" },
      { name: "埼玉県", path: "/prefecture/saitama" },
      { name: "千葉県", path: "/prefecture/chiba" },
      { name: "東京都", path: "/prefecture/tokyo" },
      { name: "神奈川県", path: "/prefecture/kanagawa" },
    ],
  },
  {
    region: "中部",
    prefs: [
      { name: "新潟県", path: "/prefecture/niigata" },
      { name: "富山県", path: "/prefecture/toyama" },
      { name: "石川県", path: "/prefecture/ishikawa" },
      { name: "福井県", path: "/prefecture/fukui" },
      { name: "山梨県", path: "/prefecture/yamanashi" },
      { name: "長野県", path: "/prefecture/nagano" },
      { name: "岐阜県", path: "/prefecture/gifu" },
      { name: "静岡県", path: "/prefecture/shizuoka" },
      { name: "愛知県", path: "/prefecture/aichi" },
      { name: "三重県", path: "/prefecture/mie" },
    ],
  },
  {
    region: "近畿",
    prefs: [
      { name: "滋賀県", path: "/prefecture/shiga" },
      { name: "京都府", path: "/prefecture/kyoto" },
      { name: "大阪府", path: "/prefecture/osaka" },
      { name: "兵庫県", path: "/prefecture/hyogo" },
      { name: "奈良県", path: "/prefecture/nara" },
      { name: "和歌山県", path: "/prefecture/wakayama" },
    ],
  },
  {
    region: "中国",
    prefs: [
      { name: "鳥取県", path: "/prefecture/tottori" },
      { name: "島根県", path: "/prefecture/shimane" },
      { name: "岡山県", path: "/prefecture/okayama" },
      { name: "広島県", path: "/prefecture/hiroshima" },
      { name: "山口県", path: "/prefecture/yamaguchi" },
    ],
  },
  {
    region: "四国",
    prefs: [
      { name: "徳島県", path: "/prefecture/tokushima" },
      { name: "香川県", path: "/prefecture/kagawa" },
      { name: "愛媛県", path: "/prefecture/ehime" },
      { name: "高知県", path: "/prefecture/kochi" },
    ],
  },
  {
    region: "九州・沖縄",
    prefs: [
      { name: "福岡県", path: "/prefecture/fukuoka" },
      { name: "佐賀県", path: "/prefecture/saga" },
      { name: "長崎県", path: "/prefecture/nagasaki" },
      { name: "熊本県", path: "/prefecture/kumamoto" },
      { name: "大分県", path: "/prefecture/oita" },
      { name: "宮崎県", path: "/prefecture/miyazaki" },
      { name: "鹿児島県", path: "/prefecture/kagoshima" },
      { name: "沖縄県", path: "/prefecture/okinawa" },
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-5">
          <h1 className="text-2xl font-bold text-gray-900">
            都道府県財政ビジュアライザー
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            総務省「地方財政状況調査」をもとに、各都道府県の歳入・歳出をわかりやすく可視化します
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-10 space-y-12">
        {/* Hero */}
        <section className="rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 p-8 text-white">
          <h2 className="text-3xl font-bold mb-2">あなたの県の財政を見てみよう</h2>
          <p className="text-teal-100 mb-6">
            歳入・歳出を大項目から小項目まで階層的に探索。1人あたり換算や地域比較も。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/region/all"
              className="bg-white text-teal-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-teal-50 transition"
            >
              全国47都道府県を比較する →
            </Link>
            <Link
              href="/prefecture/tokyo"
              className="bg-teal-400 bg-opacity-40 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-opacity-60 transition border border-white border-opacity-30"
            >
              東京都の財政を見る →
            </Link>
          </div>
        </section>

        {/* Features */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">できること</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: "🗺️", title: "都道府県別の財政分析", desc: "歳入・歳出を大項目〜小項目まで掘り下げて確認" },
              { icon: "👥", title: "1人あたり換算", desc: "人口で割って実質的な住民一人への投資額を比較" },
              { icon: "📊", title: "地域ブロック比較", desc: "北海道・東北・関東など8地方での相対的な位置を把握" },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="text-2xl mb-2">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* All Japan comparison */}
        <section>
          <Link
            href="/region/all"
            className="block bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-2xl p-6 hover:opacity-90 transition"
          >
            <h2 className="text-xl font-bold mb-1">47都道府県 全国比較</h2>
            <p className="text-teal-100 text-sm">全都道府県の歳入・歳出を一覧で比較・ランキング →</p>
          </Link>
        </section>

        {/* Regions */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">地方ブロックで比較する</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {regions.map((a) => (
              <Link
                key={a.name}
                href={a.path}
                className="bg-white border border-gray-200 rounded-xl p-4 hover:border-teal-400 hover:shadow-md transition"
              >
                <h3 className="font-semibold text-gray-900 text-sm">{a.name}</h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{a.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Prefectures by region */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">都道府県から見る</h2>
          <div className="space-y-6">
            {prefecturesByRegion.map((group) => (
              <div key={group.region}>
                <h3 className="text-sm font-semibold text-gray-500 mb-2">{group.region}</h3>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {group.prefs.map((p) => (
                    <Link
                      key={p.path}
                      href={p.path}
                      className="bg-white border border-gray-200 rounded-xl p-3 hover:border-teal-400 hover:shadow-md transition text-center"
                    >
                      <span className="text-sm font-medium text-gray-800">{p.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 mt-16">
        <div className="max-w-5xl mx-auto px-4 py-6 text-xs text-gray-400">
          データ出典: 総務省「地方財政状況調査」令和4年度（2022年度） / e-Stat / 総務省統計局「令和2年国勢調査」
        </div>
      </footer>
    </div>
  );
}
