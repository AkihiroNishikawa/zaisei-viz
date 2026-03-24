// 愛知県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const aichiData: PrefectureData = {
  code: "23", name: "愛知県", population: 7542415, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 1488000 },
    { name: "地方交付税", amount: 48000 },
    { name: "国庫支出金", amount: 698000 },
    { name: "地方債", amount: 368000 },
    { name: "地方譲与税", amount: 64000 },
    { name: "使用料・手数料", amount: 52000 },
    { name: "財産収入", amount: 20000 },
    { name: "諸収入", amount: 148000 },
    { name: "その他", amount: 62000 },
  ],
  expenditure: [
    { name: "民生費", amount: 768000 },
    { name: "教育費", amount: 528000 },
    { name: "土木費", amount: 348000 },
    { name: "公債費", amount: 368000 },
    { name: "総務費", amount: 198000 },
    { name: "衛生費", amount: 178000 },
    { name: "農林水産業費", amount: 58000 },
    { name: "商工費", amount: 118000 },
    { name: "警察費", amount: 198000 },
    { name: "労働費", amount: 28000 },
    { name: "議会費", amount: 8000 },
    { name: "災害復旧費", amount: 10000 },
    { name: "その他", amount: 52000 },
  ],
};
