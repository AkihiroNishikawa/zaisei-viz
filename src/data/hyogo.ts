import { PrefectureData } from "./shiga";

export const hyogoData: PrefectureData = {
  code: "28",
  name: "兵庫県",
  population: 5392522,
  fiscalYear: 2022,
  revenue: [
    {
      name: "地方税", amount: 728600,
      children: [
        { name: "道府県民税", amount: 311800 },
        { name: "事業税", amount: 209100 },
        { name: "地方消費税", amount: 154500 },
        { name: "不動産取得税", amount: 26900 },
        { name: "その他", amount: 26300 },
      ],
    },
    {
      name: "地方交付税", amount: 218400,
      children: [
        { name: "普通交付税", amount: 198300 },
        { name: "特別交付税", amount: 20100 },
      ],
    },
    {
      name: "国庫支出金", amount: 498200,
      children: [
        { name: "国庫負担金", amount: 305400 },
        { name: "国庫補助金", amount: 163400 },
        { name: "国庫委託金", amount: 29400 },
      ],
    },
    {
      name: "地方債", amount: 268700,
      children: [
        { name: "普通債", amount: 192400 },
        { name: "特別債", amount: 76300 },
      ],
    },
    {
      name: "地方譲与税", amount: 42800,
      children: [
        { name: "地方揮発油譲与税", amount: 14000 },
        { name: "自動車重量譲与税", amount: 10400 },
        { name: "その他", amount: 18400 },
      ],
    },
    { name: "使用料・手数料", amount: 28900 },
    { name: "財産収入", amount: 12100 },
    { name: "諸収入", amount: 68600 },
    { name: "その他", amount: 28800 },
  ],
  expenditure: [
    {
      name: "民生費", amount: 498700,
      children: [
        { name: "社会福祉費", amount: 213000 },
        { name: "老人福祉費", amount: 143100 },
        { name: "児童福祉費", amount: 108700 },
        { name: "その他", amount: 33900 },
      ],
    },
    {
      name: "教育費", amount: 268200,
      children: [
        { name: "教育総務費", amount: 25200 },
        { name: "小学校費", amount: 56600 },
        { name: "中学校費", amount: 37800 },
        { name: "高等学校費", amount: 70000 },
        { name: "特別支援学校費", amount: 29500 },
        { name: "社会教育費", amount: 24400 },
        { name: "保健体育費", amount: 24700 },
      ],
    },
    {
      name: "土木費", amount: 158700,
      children: [
        { name: "道路橋りょう費", amount: 62500 },
        { name: "河川海岸費", amount: 31300 },
        { name: "都市計画費", amount: 46300 },
        { name: "その他", amount: 18600 },
      ],
    },
    { name: "公債費", amount: 228900 },
    {
      name: "総務費", amount: 128100,
      children: [
        { name: "一般管理費", amount: 56600 },
        { name: "企画費", amount: 29900 },
        { name: "徴税費", amount: 21900 },
        { name: "その他", amount: 19700 },
      ],
    },
    {
      name: "衛生費", amount: 108200,
      children: [
        { name: "保健衛生費", amount: 63400 },
        { name: "清掃費", amount: 22900 },
        { name: "その他", amount: 21900 },
      ],
    },
    { name: "警察費", amount: 118400 },
    { name: "農林水産業費", amount: 42600 },
    { name: "商工費", amount: 58800 },
    { name: "労働費", amount: 12200 },
    { name: "議会費", amount: 4100 },
    { name: "災害復旧費", amount: 8100 },
    { name: "その他", amount: 32600 },
  ],
};
