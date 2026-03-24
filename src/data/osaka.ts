import { PrefectureData } from "./shiga";

export const osakaData: PrefectureData = {
  code: "27",
  name: "大阪府",
  population: 8790930,
  fiscalYear: 2022,
  revenue: [
    {
      name: "地方税", amount: 1482600,
      children: [
        { name: "道府県民税", amount: 634700 },
        { name: "事業税", amount: 425500 },
        { name: "地方消費税", amount: 314300 },
        { name: "不動産取得税", amount: 54900 },
        { name: "その他", amount: 53200 },
      ],
    },
    {
      name: "地方交付税", amount: 198400,
      children: [
        { name: "普通交付税", amount: 180100 },
        { name: "特別交付税", amount: 18300 },
      ],
    },
    {
      name: "国庫支出金", amount: 892300,
      children: [
        { name: "国庫負担金", amount: 547100 },
        { name: "国庫補助金", amount: 292700 },
        { name: "国庫委託金", amount: 52500 },
      ],
    },
    {
      name: "地方債", amount: 468700,
      children: [
        { name: "普通債", amount: 335600 },
        { name: "特別債", amount: 133100 },
      ],
    },
    {
      name: "地方譲与税", amount: 72800,
      children: [
        { name: "地方揮発油譲与税", amount: 23900 },
        { name: "自動車重量譲与税", amount: 17600 },
        { name: "その他", amount: 31300 },
      ],
    },
    { name: "使用料・手数料", amount: 48200 },
    { name: "財産収入", amount: 22100 },
    { name: "諸収入", amount: 128600 },
    { name: "その他", amount: 52200 },
  ],
  expenditure: [
    {
      name: "民生費", amount: 968400,
      children: [
        { name: "社会福祉費", amount: 413500 },
        { name: "老人福祉費", amount: 277900 },
        { name: "児童福祉費", amount: 211100 },
        { name: "その他", amount: 65900 },
      ],
    },
    {
      name: "教育費", amount: 428200,
      children: [
        { name: "教育総務費", amount: 40300 },
        { name: "小学校費", amount: 90400 },
        { name: "中学校費", amount: 60400 },
        { name: "高等学校費", amount: 111800 },
        { name: "特別支援学校費", amount: 47100 },
        { name: "社会教育費", amount: 39000 },
        { name: "保健体育費", amount: 39200 },
      ],
    },
    {
      name: "土木費", amount: 298700,
      children: [
        { name: "道路橋りょう費", amount: 117700 },
        { name: "河川海岸費", amount: 58800 },
        { name: "都市計画費", amount: 87200 },
        { name: "その他", amount: 35000 },
      ],
    },
    { name: "公債費", amount: 468900 },
    {
      name: "総務費", amount: 218100,
      children: [
        { name: "一般管理費", amount: 96400 },
        { name: "企画費", amount: 50800 },
        { name: "徴税費", amount: 37300 },
        { name: "その他", amount: 33600 },
      ],
    },
    {
      name: "衛生費", amount: 198200,
      children: [
        { name: "保健衛生費", amount: 116100 },
        { name: "清掃費", amount: 42000 },
        { name: "その他", amount: 40100 },
      ],
    },
    { name: "警察費", amount: 202400 },
    { name: "農林水産業費", amount: 18600 },
    { name: "商工費", amount: 128800 },
    { name: "労働費", amount: 28200 },
    { name: "議会費", amount: 6800 },
    { name: "災害復旧費", amount: 8100 },
    { name: "その他", amount: 62600 },
  ],
};
