/**
 * モック（単体HTML）書き出しスクリプト
 *   npm run build:mock
 * vite build --mode mock の出力（dist-mock/）から、CSS・JS・画像・favicon を
 * すべて1つのHTMLに埋め込んだ dist-mock/meiji-recommend-navi.html を生成します。
 * 生成されたファイルはダブルクリックでブラウザ表示でき、オフラインでも動作します。
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist-mock')
const out = resolve(dist, 'meiji-recommend-navi.html')

let html = readFileSync(resolve(dist, 'index.html'), 'utf8')

// </script> や </style> がコード中に現れても壊れないようエスケープ
const safe = (s) => s.replace(/<\/(script|style)/gi, '<\\/$1')

// CSS をインライン化
html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, href) => {
  const css = readFileSync(resolve(dist, href), 'utf8')
  return `<style>\n${safe(css)}\n</style>`
})

// JS（モジュール）をインライン化
html = html.replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, src) => {
  const js = readFileSync(resolve(dist, src), 'utf8')
  return `<script type="module">\n${safe(js)}\n</script>`
})

// favicon をデータURIでインライン化
html = html.replace(/<link rel="icon"[^>]*href="([^"]+)"[^>]*>/, (tag, href) => {
  try {
    const svg = readFileSync(resolve(dist, href), 'utf8')
    return `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${encodeURIComponent(svg)}" />`
  } catch {
    return tag
  }
})

writeFileSync(out, html)
const kb = Math.round(Buffer.byteLength(html) / 1024)
console.log(`✓ モックを書き出しました: dist-mock/meiji-recommend-navi.html (${kb} KB)`)
