import { PrefectureData } from "./shiga";

export const kyotoData: PrefectureData = {
  code: "26",
  name: "京都府",
  population: 2534756,
  fiscalYear: 2022,
  revenue: [
    {
      name: "地方税", amount: 328600,
      children: [
        { name: "道府県民税", amount: 140600 },
        { name: "事業税", amount: 94300 },
        { name: "地方消費税", amount: 69700 },
        { name: "不動産取得税", amount: 12100 },
        { name: "その他", amount: 11900 },
      ],
    },
    {
      name: "地方交付税", amount: 102300,
      children: [
        { name: "普通交付税", amount: 92900 },
        { name: "特別交付税", amount: 9400 },
      ],
    },
    {
      name: "国庫支出金", amount: 198400,
      children: [
        { name: "国庫負担金", amount: 121600 },
        { name: "国庫補助金", amount: 65100 },
        { name: "国庫委託金", amount: 11700 },
      ],
    },
    {
      name: "地方債", amount: 128700,
      children: [
        { name: "普通債", amount: 92100 },
        { name: "特別債", amount: 36600 },
      ],
    },
    {
      name: "地方譲与税", amount: 22800,
      children: [
        { name: "地方揮発油譲与税", amount: 7500 },
        { name: "自動車重量譲与税", amount: 5500 },
        { name: "その他", amount: 9800 },
      ],
    },
    { name: "使用料・手数料", amount: 16200 },
    { name: "財産収入", amount: 7100 },
    { name: "諸収入", amount: 38600 },
    { name: "その他", amount: 14200 },
  ],
  expenditure: [
    {
      name: "民生費", amount: 198400,
      children: [
        { name: "社会福祉費", amount: 84700 },
        { name: "老人福祉費", amount: 56900 },
        { name: "児童福祉費", amount: 43200 },
        { name: "その他", amount: 13600 },
      ],
    },
    {
      name: "教育費", amount: 148200,
      children: [
        { name: "教育総務費", amount: 13900 },
        { name: "小学校費", amount: 31300 },
        { name: "中学校費", amount: 20900 },
        { name: "高等学校費", amount: 38700 },
        { name: "特別支援学校費", amount: 16300 },
        { name: "社会教育費", amount: 13500 },
        { name: "保健体育費", amount: 13600 },
      ],
    },
    {
      name: "土木費", amount: 98700,
      children: [
        { name: "道路橋りょう費", amount: 38900 },
        { name: "河川海岸費", amount: 19400 },
        { name: "都市計画費", amount: 28800 },
        { name: "その他", amount: 11600 },
      ],
    },
    { name: "公債費", amount: 118600 },
    {
      name: "総務費", amount: 72100,
      children: [
        { name: "一般管理費", amount: 31900 },
        { name: "企画費", amount: 16800 },
        { name: "徴税費", amount: 12300 },
        { name: "その他", amount: 11100 },
      ],
    },
    {
      name: "衛生費", amount: 68200,
      children: [
        { name: "保健衛生費", amount: 40000 },
        { name: "清掃費", amount: 14500 },
        { name: "その他", amount: 13700 },
      ],
    },
    { name: "警察費", amount: 62400 },
    { name: "農林水産業費", amount: 22100 },
    { name: "商工費", amount: 28600 },
    { name: "労働費", amount: 8200 },
    { name: "議会費", amount: 3100 },
    { name: "災害復旧費", amount: 3800 },
    { name: "その他", amount: 18200 },
  ],
};
