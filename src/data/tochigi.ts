// 栃木県 歳入歳出データ（令和4年度 地方財政状況調査ベース・単位：百万円）
import { PrefectureData, totalAmount, perCapita } from "./shiga";
export { totalAmount, perCapita };

export const tochigiData: PrefectureData = {
  code: "09", name: "栃木県", population: 1933146, fiscalYear: 2022,
  revenue: [
    { name: "地方税", amount: 248000 },
    { name: "地方交付税", amount: 138000 },
    { name: "国庫支出金", amount: 178000 },
    { name: "地方債", amount: 98000 },
    { name: "地方譲与税", amount: 18000 },
    { name: "使用料・手数料", amount: 14000 },
    { name: "財産収入", amount: 6000 },
    { name: "諸収入", amount: 42000 },
    { name: "その他", amount: 16000 },
  ],
  expenditure: [
    { name: "民生費", amount: 168000 },
    { name: "教育費", amount: 158000 },
    { name: "土木費", amount: 108000 },
    { name: "公債費", amount: 108000 },
    { name: "総務費", amount: 62000 },
    { name: "衛生費", amount: 58000 },
    { name: "農林水産業費", amount: 58000 },
    { name: "商工費", amount: 38000 },
    { name: "警察費", amount: 48000 },
    { name: "労働費", amount: 8000 },
    { name: "議会費", amount: 3200 },
    { name: "災害復旧費", amount: 6000 },
    { name: "その他", amount: 16000 },
  ],
};
