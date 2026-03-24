// 宮崎県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const miyazakiData: PrefectureData = {
  code: "45", name: "宮崎県", population: 1069576, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 98000 },
    { name: "地方交付税", amount: 118000 },
    { name: "国庫支出金", amount: 102000 },
    { name: "地方債", amount: 54000 },
    { name: "地方譲与税", amount: 9500 },
    { name: "使用料・手数料", amount: 7800 },
    { name: "財産収入", amount: 3500 },
    { name: "諸収入", amount: 21000 },
    { name: "その他", amount: 8500 },
  ],
  expenditure: [
    { name: "民生費", amount: 88000 },
    { name: "教育費", amount: 88000 },
    { name: "土木費", amount: 66000 },
    { name: "公債費", amount: 66000 },
    { name: "総務費", amount: 36000 },
    { name: "衛生費", amount: 30000 },
    { name: "農林水産業費", amount: 32000 },
    { name: "商工費", amount: 20000 },
    { name: "警察費", amount: 26000 },
    { name: "労働費", amount: 4800 },
    { name: "議会費", amount: 1900 },
    { name: "災害復旧費", amount: 5000 },
    { name: "その他", amount: 7500 },
  ],
};
