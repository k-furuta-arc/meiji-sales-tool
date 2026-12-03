import { useEffect, useState } from 'react'
import type { HealthAxis } from '../types'

/**
 * 生活習慣・健康傾向のレーダーチャート（パラメーターグラフ）。
 * 6軸・0〜100スコアをSVGで描画。マウント時にスケールアニメーションで表示。
 */
export function RadarChart({ axes, size = 300 }: { axes: HealthAxis[]; size?: number }) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 80)
    return () => clearTimeout(t)
  }, [])

  const C = 150 // center in a 300x300 viewBox
  const R = 102
  const n = axes.length
  const rings = [0.25, 0.5, 0.75, 1]

  const angle = (i: number) => (-90 + (360 / n) * i) * (Math.PI / 180)
  const pt = (i: number, r: number) => ({
    x: C + Math.cos(angle(i)) * r,
    y: C + Math.sin(angle(i)) * r,
  })

  const gridPoly = (ratio: number) =>
    axes.map((_, i) => `${pt(i, R * ratio).x},${pt(i, R * ratio).y}`).join(' ')

  const valuePoly = axes
    .map((a, i) => {
      const p = pt(i, R * (a.score / 100))
      return `${p.x},${p.y}`
    })
    .join(' ')

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 300 300"
      role="img"
      aria-label="生活習慣・健康傾向レーダーチャート"
      style={{ display: 'block', maxWidth: '100%' }}
    >
      <defs>
        <radialGradient id="radarFill" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e60027" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#e60027" stopOpacity="0.1" />
        </radialGradient>
      </defs>

      {/* grid rings */}
      {rings.map((ratio) => (
        <polygon
          key={ratio}
          points={gridPoly(ratio)}
          fill="none"
          stroke="#e2dad4"
          strokeWidth={ratio === 1 ? 1.4 : 1}
        />
      ))}

      {/* spokes + labels */}
      {axes.map((a, i) => {
        const edge = pt(i, R)
        const lab = pt(i, R + 22)
        const cos = Math.cos(angle(i))
        const anchor = cos > 0.25 ? 'start' : cos < -0.25 ? 'end' : 'middle'
        const sin = Math.sin(angle(i))
        const dy = sin > 0.5 ? 12 : sin < -0.5 ? -4 : 4
        return (
          <g key={a.id}>
            <line x1={C} y1={C} x2={edge.x} y2={edge.y} stroke="#eae2dc" strokeWidth="1" />
            <text
              x={lab.x}
              y={lab.y + dy}
              textAnchor={anchor}
              fontSize="11"
              fontWeight="800"
              fill="#5a5257"
            >
              {a.short}
            </text>
            <text
              x={lab.x}
              y={lab.y + dy + 13}
              textAnchor={anchor}
              fontSize="11"
              fontWeight="900"
              fill={a.color}
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {a.score}
            </text>
          </g>
        )
      })}

      {/* value polygon (animated) */}
      <g
        style={{
          transformOrigin: '150px 150px',
          transform: shown ? 'scale(1)' : 'scale(0.05)',
          opacity: shown ? 1 : 0,
          transition: 'transform 0.9s cubic-bezier(0.2,0.8,0.2,1), opacity 0.6s ease',
        }}
      >
        <polygon points={valuePoly} fill="url(#radarFill)" stroke="#e60027" strokeWidth="2.2" strokeLinejoin="round" />
        {axes.map((a, i) => {
          const p = pt(i, R * (a.score / 100))
          return <circle key={a.id} cx={p.x} cy={p.y} r="4" fill="#fff" stroke={a.color} strokeWidth="2.4" />
        })}
      </g>
    </svg>
  )
}
