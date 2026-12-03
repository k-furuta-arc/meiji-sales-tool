/**
 * =====================================================================
 *  実商品画像の一元管理
 * ---------------------------------------------------------------------
 *  商品ID -> 画像URL（またはローカルパス）のマッピング。
 *  ここに指定すると、アプリ内で自動的に <img> として表示されます。
 *  未指定、または画像の読み込みに失敗した場合は、容器タイプ別の
 *  SVGイラストに自動フォールバックするため、常に見た目が崩れません。
 *
 *  ■ 実際の明治商品画像を使う方法（いずれか）
 *   1) 公式サイト等の画像URLを直接指定（例）:
 *        r1_drink: 'https://www.meiji.co.jp/takuhaimeiji/commodity/r1/img/xxxx.png',
 *   2) 画像ファイルを public/products/ に配置してパス指定（推奨・確実）:
 *        r1_drink: '/products/r1.png',
 *
 *  ※ 商品画像の著作権は株式会社明治等に帰属します。利用許諾の範囲内で
 *     ご利用ください。商品ページの参考URLは README / products.ts を参照。
 * =====================================================================
 */
export const PRODUCT_IMAGES: Record<string, string> = {
  // 例: 画像URL または /products/xxx.png を各商品IDに設定してください。
  // r1_drink: '/products/r1.png',
  // lg21_drink: '/products/lg21.png',
  // pa3_drink: '/products/pa3.png',
  // bulgaria_lb81: '/products/bulgaria.png',
  // oishii_milk: '/products/oishii-milk.png',
  // tanpact_milk: '/products/tanpact.png',
  // greek: '/products/greek.png',
  // meibalance: '/products/meibalance.png',
  // nomu_yogurt: '/products/nomu-yogurt.png',
  // lactoferrin: '/products/lactoferrin.png',
  // r1_light: '/products/r1-light.png',
  // amino_collagen: '/products/amino-collagen.png',
}

/** 商品の表示画像ソースを取得（マップ優先 → product.image） */
export function productImageSrc(id: string, fallback?: string): string | undefined {
  return PRODUCT_IMAGES[id] || fallback || undefined
}
