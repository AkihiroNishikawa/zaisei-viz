// 青森県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const aomoriData: PrefectureData = {
  code: "02", name: "青森県", population: 1237984, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 112000 },
    { name: "地方交付税", amount: 198000 },
    { name: "国庫支出金", amount: 188000 },
    { name: "地方債", amount: 98000 },
    { name: "地方譲与税", amount: 14000 },
    { name: "使用料・手数料", amount: 8200 },
    { name: "財産収入", amount: 3200 },
    { name: "諸収入", amount: 22600 },
    { name: "その他", amount: 15000 },
  ],
  expenditure: [
    { name: "民生費", amount: 148000 },
    { name: "教育費", amount: 128000 },
    { name: "土木費", amount: 98000 },
    { name: "公債費", amount: 92000 },
    { name: "総務費", amount: 58000 },
    { name: "衛生費", amount: 38000 },
    { name: "農林水産業費", amount: 32000 },
    { name: "商工費", amount: 22000 },
    { name: "警察費", amount: 28000 },
    { name: "労働費", amount: 5800 },
    { name: "議会費", amount: 2200 },
    { name: "災害復旧費", amount: 2200 },
    { name: "その他", amount: 12800 },
  ],
};
