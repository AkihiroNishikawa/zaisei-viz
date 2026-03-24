// 富山県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const toyamaData: PrefectureData = {
  code: "16", name: "富山県", population: 1034814, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 118000 },
    { name: "地方交付税", amount: 88000 },
    { name: "国庫支出金", amount: 98000 },
    { name: "地方債", amount: 58000 },
    { name: "地方譲与税", amount: 10000 },
    { name: "使用料・手数料", amount: 8000 },
    { name: "財産収入", amount: 4000 },
    { name: "諸収入", amount: 22000 },
    { name: "その他", amount: 8000 },
  ],
  expenditure: [
    { name: "民生費", amount: 88000 },
    { name: "教育費", amount: 88000 },
    { name: "土木費", amount: 68000 },
    { name: "公債費", amount: 68000 },
    { name: "総務費", amount: 38000 },
    { name: "衛生費", amount: 32000 },
    { name: "農林水産業費", amount: 32000 },
    { name: "商工費", amount: 22000 },
    { name: "警察費", amount: 28000 },
    { name: "労働費", amount: 5000 },
    { name: "議会費", amount: 2000 },
    { name: "災害復旧費", amount: 5000 },
    { name: "その他", amount: 8000 },
  ],
};
