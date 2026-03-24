// 静岡県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const shizuokaData: PrefectureData = {
  code: "22", name: "静岡県", population: 3633202, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 498000 },
    { name: "地方交付税", amount: 168000 },
    { name: "国庫支出金", amount: 328000 },
    { name: "地方債", amount: 178000 },
    { name: "地方譲与税", amount: 30000 },
    { name: "使用料・手数料", amount: 24000 },
    { name: "財産収入", amount: 10000 },
    { name: "諸収入", amount: 72000 },
    { name: "その他", amount: 28000 },
  ],
  expenditure: [
    { name: "民生費", amount: 308000 },
    { name: "教育費", amount: 258000 },
    { name: "土木費", amount: 178000 },
    { name: "公債費", amount: 198000 },
    { name: "総務費", amount: 108000 },
    { name: "衛生費", amount: 98000 },
    { name: "農林水産業費", amount: 58000 },
    { name: "商工費", amount: 68000 },
    { name: "警察費", amount: 88000 },
    { name: "労働費", amount: 14000 },
    { name: "議会費", amount: 5500 },
    { name: "災害復旧費", amount: 12000 },
    { name: "その他", amount: 24000 },
  ],
};
