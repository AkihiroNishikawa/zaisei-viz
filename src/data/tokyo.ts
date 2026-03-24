// 東京都 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const tokyoData: PrefectureData = {
  code: "13", name: "東京都", population: 13960472, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 3500000 },
    { name: "地方交付税", amount: 0 },
    { name: "国庫支出金", amount: 1480000 },
    { name: "地方債", amount: 780000 },
    { name: "地方譲与税", amount: 198000 },
    { name: "使用料・手数料", amount: 118000 },
    { name: "財産収入", amount: 52000 },
    { name: "諸収入", amount: 298000 },
    { name: "その他", amount: 148000 },
  ],
  expenditure: [
    { name: "民生費", amount: 1880000 },
    { name: "教育費", amount: 988000 },
    { name: "土木費", amount: 688000 },
    { name: "公債費", amount: 698000 },
    { name: "総務費", amount: 468000 },
    { name: "衛生費", amount: 428000 },
    { name: "農林水産業費", amount: 28000 },
    { name: "商工費", amount: 278000 },
    { name: "警察費", amount: 488000 },
    { name: "労働費", amount: 78000 },
    { name: "議会費", amount: 18000 },
    { name: "災害復旧費", amount: 18000 },
    { name: "その他", amount: 118000 },
  ],
};
