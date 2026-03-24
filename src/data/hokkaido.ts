// 北海道 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const hokkaidoData: PrefectureData = {
  code: "01", name: "北海道", population: 5224614, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 740000 },
    { name: "地方交付税", amount: 820000 },
    { name: "国庫支出金", amount: 620000 },
    { name: "地方債", amount: 380000 },
    { name: "地方譲与税", amount: 62000 },
    { name: "使用料・手数料", amount: 32000 },
    { name: "財産収入", amount: 14000 },
    { name: "諸収入", amount: 98000 },
    { name: "その他", amount: 44000 },
  ],
  expenditure: [
    { name: "民生費", amount: 680000 },
    { name: "教育費", amount: 498000 },
    { name: "土木費", amount: 398000 },
    { name: "公債費", amount: 428000 },
    { name: "総務費", amount: 188000 },
    { name: "衛生費", amount: 148000 },
    { name: "農林水産業費", amount: 148000 },
    { name: "商工費", amount: 88000 },
    { name: "警察費", amount: 148000 },
    { name: "労働費", amount: 22000 },
    { name: "議会費", amount: 8000 },
    { name: "災害復旧費", amount: 18000 },
    { name: "その他", amount: 38000 },
  ],
};
