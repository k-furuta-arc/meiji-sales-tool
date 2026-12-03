import type { ComboSuggestion, Product, Recommendation } from '../types'
import type { Cart } from '../App'
import type { RecommendationResult } from '../logic/recommend'
import { getProduct } from '../data/products'
import { ProductImage } from './ProductImage'
import { useCountUp } from '../hooks/useCountUp'

interface Props {
  results: RecommendationResult
  cart: Cart
  cartCount: number
  cartTotal: number
  onTogglePick: (id: string) => void
  onAddCombo: (ids: string[]) => void
  onDetail: (p: Product) => void
  onProceed: () => void
  onBack: () => void
}

export function Recommendations({
  results,
  cart,
  cartCount,
  cartTotal,
  onTogglePick,
  onAddCombo,
  onDetail,
  onProceed,
  onBack,
}: Props) {
  const { recommendations, combos, health } = results
  const top = recommendations.slice(0, 6)

  return (
    <div className="stack">
      <div>
        <div className="sec-head">
          <span className="eyebrow">おすすめ商品</span>
          <h2>
            「{health.focus.label}」をはじめ、傾向に合わせた{top.length}商品
          </h2>
          <p>ヒアリング結果とのマッチ度順にご提案します。「詳しく見る」で特長をご確認いただけます。</p>
        </div>
        <div className="pgrid">
          {top.map((rec, i) => (
            <ProductCard
              key={rec.product.id}
              rec={rec}
              rank={i + 1}
              picked={Boolean(cart[rec.product.id])}
              onTogglePick={() => onTogglePick(rec.product.id)}
              onDetail={() => onDetail(rec.product)}
            />
          ))}
        </div>
      </div>

      {combos.length > 0 && (
        <div>
          <div className="sec-head">
            <span className="eyebrow">おすすめの組合せ</span>
            <h2>目的に合わせた続けやすいセット</h2>
            <p>まとめてカートに追加できます。</p>
          </div>
          <div style={{ display: 'grid', gap: 14 }}>
            {combos.map((combo) => (
              <ComboCard key={combo.id} combo={combo} onAdd={() => onAddCombo(combo.productIds)} />
            ))}
          </div>
        </div>
      )}

      <div className="nav">
        <button className="btn btn--ghost" onClick={onBack}>
          ← 分析にもどる
        </button>
      </div>

      <div className="cartbar">
        <div className="cartbar__info">
          <b className="tnum">{cartCount}点</b>
          <span>選択中 ・ 合計 ¥{cartTotal.toLocaleString()}（税込・参考）</span>
        </div>
        <span className="sp" />
        <button className="btn btn--primary" onClick={onProceed} disabled={cartCount === 0}>
          お申込みへ進む →
        </button>
      </div>
    </div>
  )
}

function ProductCard({
  rec,
  rank,
  picked,
  onTogglePick,
  onDetail,
}: {
  rec: Recommendation
  rank: number
  picked: boolean
  onTogglePick: () => void
  onDetail: () => void
}) {
  const { product, score, reasons } = rec
  return (
    <article className="pcard">
      <div className="pcard__media">
        {rank <= 3 && (
          <span className="rank">
            おすすめ <span className="tnum">#{rank}</span>
          </span>
        )}
        {product.badge && <span className="pbadge">{product.badge}</span>}
        <ProductImage product={product} size={148} />
      </div>
      <div className="pcard__body">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="pcard__cat">{product.category}</div>
            <div className="pcard__name">{product.name}</div>
          </div>
          <ScoreRing score={score} />
        </div>
        <div className="pcard__copy">{product.catchcopy}</div>
        <div className="chips">
          {reasons.slice(0, 2).map((r, i) => (
            <span className="chip chip--reason" key={i}>
              {r}
            </span>
          ))}
        </div>
        <div className="pcard__foot">
          <div className="price">
            <b>¥{product.price.toLocaleString()}</b>
            <br />
            {product.unit}・{product.volume}
          </div>
          <button className="linkbtn" onClick={onDetail}>
            詳しく見る
          </button>
          <button
            className={`pickbtn${picked ? ' is-on' : ''}`}
            onClick={onTogglePick}
            aria-pressed={picked}
          >
            {picked ? '✓ 選択中' : '＋ 選ぶ'}
          </button>
        </div>
      </div>
    </article>
  )
}

function ScoreRing({ score }: { score: number }) {
  const v = useCountUp(score, 900)
  const color = score >= 80 ? '#e60027' : score >= 60 ? '#d08a1a' : '#9a9299'
  return (
    <div
      className="ring"
      style={{ background: `conic-gradient(${color} ${v * 3.6}deg, #efe9e4 0)` }}
      title={`マッチ度 ${score}%`}
    >
      <div className="ring__in">
        <b className="tnum" style={{ color }}>
          {v}
        </b>
        <span>マッチ</span>
      </div>
    </div>
  )
}

function ComboCard({ combo, onAdd }: { combo: ComboSuggestion; onAdd: () => void }) {
  const products = combo.productIds.map(getProduct).filter((p): p is Product => Boolean(p))
  return (
    <div className="combo">
      <div className="combo__head">
        <span className="combo__theme">{combo.theme}</span>
        <h4>{combo.title}</h4>
      </div>
      <p className="combo__desc">{combo.description}</p>
      <div className="combo__items">
        {products.map((p) => (
          <div className="combo__item" key={p.id}>
            <div className="thumb">
              <ProductImage product={p} size={44} />
            </div>
            <div style={{ minWidth: 0 }}>
              <small>{p.category}</small>
              <b>{p.name}</b>
            </div>
          </div>
        ))}
      </div>
      <div className="combo__foot">
        <div className="combo__total">
          セット合計 <b>¥{combo.totalPrice.toLocaleString()}</b>
        </div>
        <span style={{ flex: 1 }} />
        <button className="btn btn--ghost" onClick={onAdd}>
          ＋ セットをカートに追加
        </button>
      </div>
    </div>
  )
}
