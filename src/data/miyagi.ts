// 宮城県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const miyagiData: PrefectureData = {
  code: "04", name: "宮城県", population: 2301996, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 258000 },
    { name: "地方交付税", amount: 218000 },
    { name: "国庫支出金", amount: 328000 },
    { name: "地方債", amount: 168000 },
    { name: "地方譲与税", amount: 22000 },
    { name: "使用料・手数料", amount: 15200 },
    { name: "財産収入", amount: 6800 },
    { name: "諸収入", amount: 42600 },
    { name: "その他", amount: 19400 },
  ],
  expenditure: [
    { name: "民生費", amount: 268000 },
    { name: "教育費", amount: 218000 },
    { name: "土木費", amount: 168000 },
    { name: "公債費", amount: 168000 },
    { name: "総務費", amount: 98000 },
    { name: "衛生費", amount: 68000 },
    { name: "農林水産業費", amount: 48000 },
    { name: "商工費", amount: 42000 },
    { name: "警察費", amount: 58000 },
    { name: "労働費", amount: 9800 },
    { name: "議会費", amount: 3800 },
    { name: "災害復旧費", amount: 12000 },
    { name: "その他", amount: 22400 },
  ],
};
