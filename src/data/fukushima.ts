// 福島県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const fukushimaData: PrefectureData = {
  code: "07", name: "福島県", population: 1833152, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 158000 },
    { name: "地方交付税", amount: 248000 },
    { name: "国庫支出金", amount: 398000 },
    { name: "地方債", amount: 168000 },
    { name: "地方譲与税", amount: 18000 },
    { name: "使用料・手数料", amount: 12200 },
    { name: "財産収入", amount: 5800 },
    { name: "諸収入", amount: 38600 },
    { name: "その他", amount: 22400 },
  ],
  expenditure: [
    { name: "民生費", amount: 198000 },
    { name: "教育費", amount: 168000 },
    { name: "土木費", amount: 188000 },
    { name: "公債費", amount: 152000 },
    { name: "総務費", amount: 78000 },
    { name: "衛生費", amount: 68000 },
    { name: "農林水産業費", amount: 58000 },
    { name: "商工費", amount: 48000 },
    { name: "警察費", amount: 42000 },
    { name: "労働費", amount: 8200 },
    { name: "議会費", amount: 3400 },
    { name: "災害復旧費", amount: 22000 },
    { name: "その他", amount: 18400 },
  ],
};
