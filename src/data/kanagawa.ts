// 神奈川県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const kanagawaData: PrefectureData = {
  code: "14", name: "神奈川県", population: 9237337, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 1588000 },
    { name: "地方交付税", amount: 58000 },
    { name: "国庫支出金", amount: 848000 },
    { name: "地方債", amount: 418000 },
    { name: "地方譲与税", amount: 78000 },
    { name: "使用料・手数料", amount: 58000 },
    { name: "財産収入", amount: 22000 },
    { name: "諸収入", amount: 168000 },
    { name: "その他", amount: 72000 },
  ],
  expenditure: [
    { name: "民生費", amount: 1088000 },
    { name: "教育費", amount: 648000 },
    { name: "土木費", amount: 398000 },
    { name: "公債費", amount: 468000 },
    { name: "総務費", amount: 248000 },
    { name: "衛生費", amount: 228000 },
    { name: "農林水産業費", amount: 18000 },
    { name: "商工費", amount: 128000 },
    { name: "警察費", amount: 248000 },
    { name: "労働費", amount: 38000 },
    { name: "議会費", amount: 8800 },
    { name: "災害復旧費", amount: 9000 },
    { name: "その他", amount: 68000 },
  ],
};
