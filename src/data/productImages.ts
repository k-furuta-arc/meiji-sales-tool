/**
 * =====================================================================
 *  実商品画像の一元管理
 * ---------------------------------------------------------------------
 *  ■ 方法1（推奨）: 画像ファイルを置くだけ
 *     src/assets/products/<商品ID>.<png|jpg|jpeg|webp>
 *     例) src/assets/products/r1_drink.png
 *     → 自動で読み込まれ、アプリに表示されます。ビルド時にバンドルされ、
 *       モック（単体HTML / npm run build:mock）ではファイル内に埋め込まれるため、
 *       オフラインの先方環境でも確実に表示されます。
 *
 *  ■ 方法2: 画像URLを指定（下の PRODUCT_IMAGE_URLS）
 *     外部URLを参照します。閲覧環境がオフラインの場合は表示されません。
 *
 *  未指定・読み込み失敗時は、容器タイプ別のSVGイラストに自動フォールバックします。
 *  ※ 商品画像の著作権は株式会社明治等に帰属します。利用許諾の範囲内でご利用ください。
 * =====================================================================
 */

const files = import.meta.glob<string>('../assets/products/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

/** ファイル名（拡張子なし）= 商品ID として登録 */
const FROM_FILES: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [
    path.split('/').pop()!.replace(/\.[^.]+$/, ''),
    url,
  ]),
)

export const PRODUCT_IMAGE_URLS: Record<string, string> = {
  // 例: r1_drink: 'https://www.meiji.co.jp/.../r1.png',
}

/** 商品の表示画像ソースを取得（ファイル → URL指定 → product.image の順） */
export function productImageSrc(id: string, fallback?: string): string | undefined {
  return FROM_FILES[id] || PRODUCT_IMAGE_URLS[id] || fallback || undefined
}
