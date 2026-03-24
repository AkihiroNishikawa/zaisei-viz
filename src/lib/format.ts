// 日本語金額フォーマッター（値の単位: 百万円）

/**
 * 兆・億・百万の単位で日本語表示
 * 例: 3365900 → "3兆3,659億円"
 */
export function formatJPY(v: number): string {
  const cho = Math.floor(v / 1_000_000);
  const oku = Math.floor((v % 1_000_000) / 100);
  const man = v % 100; // 残りの百万円未満（今回は百万円単位なので端数なし）

  const parts: string[] = [];
  if (cho > 0) parts.push(`${cho}兆`);
  if (oku > 0) parts.push(`${oku.toLocaleString()}億`);
  if (parts.length === 0) parts.push(`${v.toLocaleString()}百万`);

  return parts.join("") + "円";
}

/**
 * 短い表記（グラフヘッダー用）
 * 例: 3365900 → "3.4兆円" / 451700 → "4,517億円"
 */
export function formatJPYShort(v: number): string {
  return `${Math.round(v / 100).toLocaleString()}億円`;
}

/**
 * グラフY軸ラベル用（より短く）
 * 例: 3000000 → "3兆" / 500000 → "5千億" / 100000 → "1千億"
 */
export function formatAxisJPY(v: number): string {
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}兆`;
  if (v >= 100_000)   return `${Math.round(v / 100_000)}千億`;
  if (v >= 10_000)    return `${(v / 10_000).toFixed(1)}千億`;
  if (v >= 100)       return `${Math.round(v / 100)}億`;
  return `${v}百万`;
}

/**
 * 1人あたり（万円/人）表示
 * amount: 百万円, population: 人
 */
export function formatPerCapitaMan(amount: number, population: number): string {
  const man = Math.round((amount * 1_000_000) / population / 10_000);
  return `${man.toLocaleString()}万円`;
}

/**
 * 1人あたり（千円/人）表示
 */
export function formatPerCapitaKen(amount: number, population: number): string {
  const ken = Math.round((amount * 1_000_000) / population / 1_000);
  return `${ken.toLocaleString()}千円`;
}
