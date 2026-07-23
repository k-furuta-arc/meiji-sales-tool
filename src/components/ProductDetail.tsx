import { useEffect } from 'react'
import type { Product } from '../types'
import { ProductImage } from './ProductImage'

interface Props {
  product: Product
  picked: boolean
  onTogglePick: () => void
  onClose: () => void
}

export function ProductDetail({ product, picked, onTogglePick, onClose }: Props) {
  // ESCキーで閉じる
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal__hero" style={{ background: `linear-gradient(180deg,#fff,${product.color}14)` }}>
          <button className="modal__close" onClick={onClose} aria-label="閉じる">
            ✕
          </button>
          <ProductImage product={product} size={180} />
        </div>

        <div className="modal__body">
          <div className="modal__cat">
            {product.line ? `${product.line}｜` : ''}
            {product.category}
          </div>
          <h3 className="modal__name">{product.name}</h3>
          <p className="modal__copy">{product.catchcopy}</p>
          <p className="modal__desc">{product.description}</p>

          <ul className="feature-list">
            {product.features.map((f, i) => (
              <li key={i}>
                <span className="tick">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>

          {product.nutrition.length > 0 && (
            <div className="nutri">
              {product.nutrition.map((n, i) => (
                <div className="nutri__cell" key={i}>
                  <small>{n.label}</small>
                  <b>{n.value}</b>
                </div>
              ))}
            </div>
          )}

          <div className="modal__meta">
            <div>
              内容量 <b>{product.volume}</b>
            </div>
            <div>
              参考価格 <b>¥{product.price.toLocaleString()}</b>（{product.unit}）
            </div>
            {product.claimType && (
              <div>
                区分 <b>{product.claimType}</b>
              </div>
            )}
          </div>

          {product.claimNote && <div className="claim-note">{product.claimNote}</div>}

          <div className="modal__cta">
            <button
              className={`btn ${picked ? 'btn--ghost' : 'btn--primary'} btn--block`}
              onClick={onTogglePick}
            >
              {picked ? '✓ 選択中（タップで解除）' : '＋ この商品を選ぶ'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
