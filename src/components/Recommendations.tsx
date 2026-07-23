import type { ComboSuggestion, Product, Recommendation } from '../types'
import type { Cart } from '../App'
import type { RecommendationResult } from '../logic/recommend'
import { getProduct } from '../data/products'
import { ProductImage } from './ProductImage'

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
  const { recommendations, combos } = results
  const top = recommendations.slice(0, 6)

  return (
    <div className="stack-lg">
      <div>
        <div className="section-title">
          <span className="eyebrow">🎁 おすすめ商品</span>
        </div>
        <p className="section-sub">
          ヒアリング結果との<strong>マッチ度順</strong>にご提案します。気になる商品は「詳しく見る」で特長をご確認いただけます。
        </p>
        <div className="product-grid">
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
        <div className="reco-block">
          <div className="section-title">
            <span className="eyebrow">✨ おすすめの組合せ</span>
          </div>
          <p className="section-sub">
            目的に合わせた続けやすいセットです。まとめてカートに追加できます。
          </p>
          <div style={{ display: 'grid', gap: 14 }}>
            {combos.map((combo) => (
              <ComboCard key={combo.id} combo={combo} onAdd={() => onAddCombo(combo.productIds)} />
            ))}
          </div>
        </div>
      )}

      <div className="hearing__nav">
        <button className="btn btn--ghost" onClick={onBack}>
          ← 分析にもどる
        </button>
      </div>

      <div className="cartbar">
        <div className="cartbar__info">
          <b>{cartCount}点</b>
          <span>選択中 ・ 合計 ¥{cartTotal.toLocaleString()}（税込・参考）</span>
        </div>
        <span className="spacer" />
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
        {rank <= 3 && <span className="pcard__rank">おすすめ #{rank}</span>}
        {product.badge && <span className="pcard__badge">{product.badge}</span>}
        <ProductImage product={product} size={118} />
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
          <div className="pcard__price">
            <b>¥{product.price.toLocaleString()}</b>
            <br />
            {product.unit}・{product.volume}
          </div>
          <button className="pcard__detail-btn" onClick={onDetail}>
            詳しく見る
          </button>
          <button
            className={`pick-btn${picked ? ' is-picked' : ''}`}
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
  const color = score >= 80 ? '#e60027' : score >= 60 ? '#e08a00' : '#8b93a1'
  return (
    <div
      className="score"
      style={{ background: `conic-gradient(${color} ${score * 3.6}deg, #eceef2 0)` }}
      title={`マッチ度 ${score}%`}
    >
      <div className="score__inner">
        <b>{score}</b>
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
            <ProductImage product={p} size={40} />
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
