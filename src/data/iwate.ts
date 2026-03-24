// 岩手県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const iwateData: PrefectureData = {
  code: "03", name: "岩手県", population: 1210534, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 118000 },
    { name: "地方交付税", amount: 208000 },
    { name: "国庫支出金", amount: 198000 },
    { name: "地方債", amount: 108000 },
    { name: "地方譲与税", amount: 14000 },
    { name: "使用料・手数料", amount: 8800 },
    { name: "財産収入", amount: 3800 },
    { name: "諸収入", amount: 24000 },
    { name: "その他", amount: 16400 },
  ],
  expenditure: [
    { name: "民生費", amount: 148000 },
    { name: "教育費", amount: 128000 },
    { name: "土木費", amount: 112000 },
    { name: "公債費", amount: 102000 },
    { name: "総務費", amount: 52000 },
    { name: "衛生費", amount: 38000 },
    { name: "農林水産業費", amount: 38000 },
    { name: "商工費", amount: 24000 },
    { name: "警察費", amount: 28000 },
    { name: "労働費", amount: 5400 },
    { name: "議会費", amount: 2200 },
    { name: "災害復旧費", amount: 8000 },
    { name: "その他", amount: 12600 },
  ],
};
