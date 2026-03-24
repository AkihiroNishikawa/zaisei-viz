// 滋賀県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
// 出典: 総務省 地方財政状況調査

export type FiscalItem = {
  name: string;
  amount: number; // 百万円
  children?: FiscalItem[];
};

export type PrefectureData = {
  code: string;
  name: string;
  population: number; // 人
  fiscalYear: number;
  revenue: FiscalItem[];
  expenditure: FiscalItem[];
};

export const shigaData: PrefectureData = {
  code: "25",
  name: "滋賀県",
  population: 1413610,
  fiscalYear: 2022,
  revenue: [
    {
      name: "地方税",
      amount: 182500,
      children: [
        { name: "道府県民税", amount: 78200 },
        { name: "事業税", amount: 52300 },
        { name: "地方消費税", amount: 38700 },
        { name: "不動産取得税", amount: 6800 },
        { name: "その他", amount: 6500 },
      ],
    },
    {
      name: "地方交付税",
      amount: 68400,
      children: [
        { name: "普通交付税", amount: 62100 },
        { name: "特別交付税", amount: 6300 },
      ],
    },
    {
      name: "国庫支出金",
      amount: 95200,
      children: [
        { name: "国庫負担金", amount: 58400 },
        { name: "国庫補助金", amount: 31200 },
        { name: "国庫委託金", amount: 5600 },
      ],
    },
    {
      name: "地方債",
      amount: 54300,
      children: [
        { name: "普通債", amount: 38900 },
        { name: "特別債", amount: 15400 },
      ],
    },
    {
      name: "地方譲与税",
      amount: 12800,
      children: [
        { name: "地方揮発油譲与税", amount: 4200 },
        { name: "自動車重量譲与税", amount: 3100 },
        { name: "その他", amount: 5500 },
      ],
    },
    {
      name: "使用料・手数料",
      amount: 8900,
    },
    {
      name: "財産収入",
      amount: 3200,
    },
    {
      name: "諸収入",
      amount: 18600,
    },
    {
      name: "その他",
      amount: 7800,
    },
  ],
  expenditure: [
    {
      name: "民生費",
      amount: 98700,
      children: [
        { name: "社会福祉費", amount: 42100 },
        { name: "老人福祉費", amount: 28300 },
        { name: "児童福祉費", amount: 21500 },
        { name: "その他", amount: 6800 },
      ],
    },
    {
      name: "教育費",
      amount: 87300,
      children: [
        { name: "教育総務費", amount: 8200 },
        { name: "小学校費", amount: 18400 },
        { name: "中学校費", amount: 12300 },
        { name: "高等学校費", amount: 22800 },
        { name: "特別支援学校費", amount: 9600 },
        { name: "社会教育費", amount: 7900 },
        { name: "保健体育費", amount: 8100 },
      ],
    },
    {
      name: "土木費",
      amount: 62400,
      children: [
        { name: "道路橋りょう費", amount: 24600 },
        { name: "河川海岸費", amount: 12300 },
        { name: "都市計画費", amount: 18200 },
        { name: "その他", amount: 7300 },
      ],
    },
    {
      name: "公債費",
      amount: 58900,
    },
    {
      name: "総務費",
      amount: 42100,
      children: [
        { name: "一般管理費", amount: 18600 },
        { name: "企画費", amount: 9800 },
        { name: "徴税費", amount: 7200 },
        { name: "その他", amount: 6500 },
      ],
    },
    {
      name: "衛生費",
      amount: 38200,
      children: [
        { name: "保健衛生費", amount: 22400 },
        { name: "清掃費", amount: 8100 },
        { name: "その他", amount: 7700 },
      ],
    },
    {
      name: "農林水産業費",
      amount: 18600,
    },
    {
      name: "商工費",
      amount: 16800,
    },
    {
      name: "警察費",
      amount: 35200,
    },
    {
      name: "労働費",
      amount: 4300,
    },
    {
      name: "議会費",
      amount: 1800,
    },
    {
      name: "災害復旧費",
      amount: 2100,
    },
    {
      name: "その他",
      amount: 8600,
    },
  ],
};

// 近畿地方の都道府県一覧
export const kinki = ["大阪府", "京都府", "兵庫県", "奈良県", "和歌山県", "滋賀県"];

// 総歳入・総歳出を計算するユーティリティ
export function totalAmount(items: FiscalItem[]): number {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

// 1人あたり金額を計算（千円単位）
export function perCapita(amount: number, population: number): number {
  return Math.round((amount * 1_000_000) / population / 1000);
}
