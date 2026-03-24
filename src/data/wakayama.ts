import { PrefectureData } from "./shiga";

export const wakayamaData: PrefectureData = {
  code: "30",
  name: "和歌山県",
  population: 908943,
  fiscalYear: 2022,
  revenue: [
    {
      name: "地方税", amount: 98600,
      children: [
        { name: "道府県民税", amount: 42200 },
        { name: "事業税", amount: 28300 },
        { name: "地方消費税", amount: 20900 },
        { name: "不動産取得税", amount: 3600 },
        { name: "その他", amount: 3600 },
      ],
    },
    {
      name: "地方交付税", amount: 118400,
      children: [
        { name: "普通交付税", amount: 107500 },
        { name: "特別交付税", amount: 10900 },
      ],
    },
    {
      name: "国庫支出金", amount: 88200,
      children: [
        { name: "国庫負担金", amount: 54100 },
        { name: "国庫補助金", amount: 28900 },
        { name: "国庫委託金", amount: 5200 },
      ],
    },
    {
      name: "地方債", amount: 58700,
      children: [
        { name: "普通債", amount: 42000 },
        { name: "特別債", amount: 16700 },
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
    { name: "使用料・手数料", amount: 7900 },
    { name: "財産収入", amount: 3200 },
    { name: "諸収入", amount: 18600 },
    { name: "その他", amount: 8800 },
  ],
  expenditure: [
    {
      name: "民生費", amount: 88700,
      children: [
        { name: "社会福祉費", amount: 37900 },
        { name: "老人福祉費", amount: 25500 },
        { name: "児童福祉費", amount: 19300 },
        { name: "その他", amount: 6000 },
      ],
    },
    {
      name: "教育費", amount: 72200,
      children: [
        { name: "教育総務費", amount: 6800 },
        { name: "小学校費", amount: 15200 },
        { name: "中学校費", amount: 10200 },
        { name: "高等学校費", amount: 18800 },
        { name: "特別支援学校費", amount: 7900 },
        { name: "社会教育費", amount: 6600 },
        { name: "保健体育費", amount: 6700 },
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
    { name: "公債費", amount: 68900 },
    {
      name: "総務費", amount: 38100,
      children: [
        { name: "一般管理費", amount: 16800 },
        { name: "企画費", amount: 8900 },
        { name: "徴税費", amount: 6500 },
        { name: "その他", amount: 5900 },
      ],
    },
    {
      name: "衛生費", amount: 32200,
      children: [
        { name: "保健衛生費", amount: 18900 },
        { name: "清掃費", amount: 6800 },
        { name: "その他", amount: 6500 },
      ],
    },
    { name: "警察費", amount: 28400 },
    { name: "農林水産業費", amount: 32600 },
    { name: "商工費", amount: 18800 },
    { name: "労働費", amount: 4200 },
    { name: "議会費", amount: 1800 },
    { name: "災害復旧費", amount: 4100 },
    { name: "その他", amount: 12600 },
  ],
};
