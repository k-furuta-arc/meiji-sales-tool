import { useState } from 'react'
import type { ConcernId, Product } from '../types'
import { CONCERNS } from '../data/concerns'
import { productImageSrc } from '../data/productImages'

/**
 * 商品ビジュアル。
 * 実画像（productImages.ts または product.image）が指定されていれば <img> で表示し、
 * 未指定・読み込み失敗時は容器タイプ別のSVGイラストに自動フォールバックする。
 */
export function ProductImage({ product, size = 130 }: { product: Product; size?: number }) {
  const [failed, setFailed] = useState(false)
  const src = productImageSrc(product.id, product.image)

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={product.name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="pimg"
        style={{ maxWidth: '100%', maxHeight: size, objectFit: 'contain', display: 'block' }}
      />
    )
  }
  return <ProductIllustration product={product} size={size} />
}

/** 容器タイプ別のオリジナルSVGイラスト（フォールバック / 既定ビジュアル） */
function ProductIllustration({ product, size }: { product: Product; size: number }) {
  const c = product.color
  const icon = dominantIcon(product)
  const h = size * 1.16

  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 130 150"
      role="img"
      aria-label={`${product.name} のイメージ`}
      style={{ display: 'block', maxWidth: '100%' }}
    >
      <defs>
        <linearGradient id={`g-${product.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c} />
          <stop offset="1" stopColor={shade(c, -16)} />
        </linearGradient>
        <filter id={`s-${product.id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3.2" floodColor="#1a1f2b" floodOpacity="0.13" />
        </filter>
      </defs>
      <ellipse cx="65" cy="140" rx="33" ry="6" fill="#000" opacity="0.07" />
      <g filter={`url(#s-${product.id})`}>{shape(product, c)}</g>
      <g>
        <circle cx="96" cy="34" r="15" fill="#fff" stroke={c} strokeWidth="2" />
        <text x="96" y="34" textAnchor="middle" dominantBaseline="central" fontSize="15">
          {icon}
        </text>
      </g>
      {/* 実写ではないことを明示（小さいサムネイルでは省略） */}
      {size >= 100 && (
        <text x="65" y="148" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#9a9299">
          ※イメージ
        </text>
      )}
    </svg>
  )
}

function dominantIcon(product: Product): string {
  const entries = Object.entries(product.concernScores) as [ConcernId, number][]
  if (entries.length === 0) return '🥛'
  const top = entries.sort((a, b) => b[1] - a[1])[0][0]
  return CONCERNS[top].icon
}

function brandLabel(fill: string) {
  return (
    <text x="65" y="88" textAnchor="middle" fontSize="10" fontWeight="800" fill={fill} letterSpacing="0.5">
      meiji
    </text>
  )
}

function shape(p: Product, c: string) {
  const g = `url(#g-${p.id})`
  switch (p.packageType) {
    case 'drink_bottle':
      return (
        <g>
          <rect x="46" y="30" width="38" height="14" rx="4" fill={shade(c, -22)} />
          <path
            d="M44 44 Q44 40 48 40 L82 40 Q86 40 86 44 L86 120 Q86 128 78 128 L52 128 Q44 128 44 120 Z"
            fill="#fff"
            stroke="#e7e9ee"
            strokeWidth="1.5"
          />
          <rect x="44" y="60" width="42" height="40" fill={g} />
          <rect x="44" y="60" width="42" height="7" fill={shade(c, -12)} />
          {brandLabel('#fff')}
        </g>
      )
    case 'protein_bottle':
      return (
        <g>
          <rect x="52" y="24" width="26" height="12" rx="3" fill={shade(c, -22)} />
          <path
            d="M46 40 Q46 36 50 36 L80 36 Q84 36 84 40 L84 122 Q84 130 76 130 L54 130 Q46 130 46 122 Z"
            fill="#fff"
            stroke="#e7e9ee"
            strokeWidth="1.5"
          />
          <rect x="46" y="70" width="38" height="44" fill={g} />
          {brandLabel('#fff')}
        </g>
      )
    case 'yogurt_cup':
      return (
        <g>
          <path d="M40 46 L90 46 L84 128 L46 128 Z" fill="#fff" stroke="#e7e9ee" strokeWidth="1.5" />
          <path d="M40 46 L90 46 L88 62 L42 62 Z" fill={g} />
          <ellipse cx="65" cy="46" rx="25" ry="5.5" fill={shade(c, 12)} />
          <ellipse cx="65" cy="45" rx="25" ry="5" fill="#f3f4f7" stroke="#e7e9ee" />
          {brandLabel(c)}
        </g>
      )
    case 'milk_carton':
      return (
        <g>
          <path d="M44 46 L65 34 L86 46 L86 130 L44 130 Z" fill="#fff" stroke="#e7e9ee" strokeWidth="1.5" />
          <path d="M44 46 L65 34 L86 46 L65 54 Z" fill={shade(c, 8)} />
          <rect x="44" y="70" width="42" height="34" fill={g} />
          <circle cx="65" cy="92" r="10" fill="#fff" opacity="0.92" />
          <text x="65" y="92" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="800" fill={c}>
            milk
          </text>
        </g>
      )
    case 'pouch':
      return (
        <g>
          <rect x="46" y="34" width="38" height="96" rx="8" fill="#fff" stroke="#e7e9ee" strokeWidth="1.5" />
          <rect x="46" y="60" width="38" height="46" rx="2" fill={g} />
          <rect x="61" y="20" width="4" height="18" rx="2" fill={shade(c, -20)} />
          {brandLabel('#fff')}
        </g>
      )
    case 'powder_can':
      return (
        <g>
          <ellipse cx="65" cy="42" rx="26" ry="7" fill={shade(c, -18)} />
          <rect x="39" y="42" width="52" height="86" fill="#fff" stroke="#e7e9ee" strokeWidth="1.5" />
          <ellipse cx="65" cy="128" rx="26" ry="7" fill="#f0f1f4" stroke="#e7e9ee" />
          <rect x="39" y="66" width="52" height="40" fill={g} />
          <ellipse cx="65" cy="42" rx="26" ry="7" fill={shade(c, -6)} />
          {brandLabel('#fff')}
        </g>
      )
    default:
      return <rect x="44" y="40" width="42" height="88" rx="8" fill={g} />
  }
}

/** hex色を percent 分だけ明暗調整 */
function shade(hex: string, percent: number): string {
  const h = hex.replace('#', '')
  const num = parseInt(h.length === 3 ? h.replace(/(.)/g, '$1$1') : h, 16)
  let r = (num >> 16) & 0xff
  let g = (num >> 8) & 0xff
  let b = num & 0xff
  const t = percent < 0 ? 0 : 255
  const p = Math.abs(percent) / 100
  r = Math.round((t - r) * p) + r
  g = Math.round((t - g) * p) + g
  b = Math.round((t - b) * p) + b
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
}
