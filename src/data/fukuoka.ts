// 福岡県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const fukuokaData: PrefectureData = {
  code: "40", name: "福岡県", population: 5135214, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 688000 },
    { name: "地方交付税", amount: 248000 },
    { name: "国庫支出金", amount: 488000 },
    { name: "地方債", amount: 268000 },
    { name: "地方譲与税", amount: 44000 },
    { name: "使用料・手数料", amount: 34000 },
    { name: "財産収入", amount: 14000 },
    { name: "諸収入", amount: 98000 },
    { name: "その他", amount: 38000 },
  ],
  expenditure: [
    { name: "民生費", amount: 548000 },
    { name: "教育費", amount: 388000 },
    { name: "土木費", amount: 248000 },
    { name: "公債費", amount: 298000 },
    { name: "総務費", amount: 148000 },
    { name: "衛生費", amount: 128000 },
    { name: "農林水産業費", amount: 58000 },
    { name: "商工費", amount: 88000 },
    { name: "警察費", amount: 128000 },
    { name: "労働費", amount: 20000 },
    { name: "議会費", amount: 8000 },
    { name: "災害復旧費", amount: 12000 },
    { name: "その他", amount: 38000 },
  ],
};
