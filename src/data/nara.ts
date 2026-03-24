import { PrefectureData } from "./shiga";

export const naraData: PrefectureData = {
  code: "29",
  name: "奈良県",
  population: 1310059,
  fiscalYear: 2022,
  revenue: [
    {
      name: "地方税", amount: 148600,
      children: [
        { name: "道府県民税", amount: 63600 },
        { name: "事業税", amount: 42600 },
        { name: "地方消費税", amount: 31500 },
        { name: "不動産取得税", amount: 5500 },
        { name: "その他", amount: 5400 },
      ],
    },
    {
      name: "地方交付税", amount: 88400,
      children: [
        { name: "普通交付税", amount: 80300 },
        { name: "特別交付税", amount: 8100 },
      ],
    },
    {
      name: "国庫支出金", amount: 98200,
      children: [
        { name: "国庫負担金", amount: 60200 },
        { name: "国庫補助金", amount: 32200 },
        { name: "国庫委託金", amount: 5800 },
      ],
    },
    {
      name: "地方債", amount: 68700,
      children: [
        { name: "普通債", amount: 49200 },
        { name: "特別債", amount: 19500 },
      ],
    },
    {
      name: "地方譲与税", amount: 12800,
      children: [
        { name: "地方揮発油譲与税", amount: 4200 },
        { name: "自動車重量譲与税", amount: 3100 },
        { name: "その他", amount: 5500 },
      ],
    },
    { name: "使用料・手数料", amount: 8900 },
    { name: "財産収入", amount: 4200 },
    { name: "諸収入", amount: 22600 },
    { name: "その他", amount: 10800 },
  ],
  expenditure: [
    {
      name: "民生費", amount: 108700,
      children: [
        { name: "社会福祉費", amount: 46400 },
        { name: "老人福祉費", amount: 31200 },
        { name: "児童福祉費", amount: 23700 },
        { name: "その他", amount: 7400 },
      ],
    },
    {
      name: "教育費", amount: 88200,
      children: [
        { name: "教育総務費", amount: 8300 },
        { name: "小学校費", amount: 18600 },
        { name: "中学校費", amount: 12400 },
        { name: "高等学校費", amount: 23000 },
        { name: "特別支援学校費", amount: 9700 },
        { name: "社会教育費", amount: 8000 },
        { name: "保健体育費", amount: 8200 },
      ],
    },
    {
      name: "土木費", amount: 68700,
      children: [
        { name: "道路橋りょう費", amount: 27100 },
        { name: "河川海岸費", amount: 13500 },
        { name: "都市計画費", amount: 20100 },
        { name: "その他", amount: 8000 },
      ],
    },
    { name: "公債費", amount: 78900 },
    {
      name: "総務費", amount: 42100,
      children: [
        { name: "一般管理費", amount: 18600 },
        { name: "企画費", amount: 9800 },
        { name: "徴税費", amount: 7200 },
        { name: "その他", amount: 6500 },
      ],
    },
    {
      name: "衛生費", amount: 38200,
      children: [
        { name: "保健衛生費", amount: 22400 },
        { name: "清掃費", amount: 8100 },
        { name: "その他", amount: 7700 },
      ],
    },
    { name: "警察費", amount: 32400 },
    { name: "農林水産業費", amount: 22600 },
    { name: "商工費", amount: 18800 },
    { name: "労働費", amount: 4300 },
    { name: "議会費", amount: 1800 },
    { name: "災害復旧費", amount: 3100 },
    { name: "その他", amount: 12600 },
  ],
};
