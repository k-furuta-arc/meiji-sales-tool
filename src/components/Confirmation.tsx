import type { CustomerInfo } from '../types'
import type { Cart } from '../App'
import { getProduct } from '../data/products'

interface Props {
  orderNo: string
  customer: CustomerInfo
  cart: Cart
  onRestart: () => void
}

export function Confirmation({ orderNo, customer, cart, onRestart }: Props) {
  const items = Object.entries(cart)
    .map(([id, qty]) => ({ product: getProduct(id), qty }))
    .filter((x) => x.product)
  const total = items.reduce((s, x) => s + (x.product ? x.product.price * x.qty : 0), 0)

  return (
    <div className="done">
      <div className="done__check">✓</div>
      <h2>お申込みを受け付けました</h2>
      <p>
        ありがとうございます。お申込み内容を確定しました。担当者より、お届け開始日について改めてご連絡いたします。
      </p>

      <div className="card receipt">
        <h4>お申込み内容</h4>
        <dl>
          <dt>受付番号</dt>
          <dd className="tnum">{orderNo}</dd>
          <dt>お名前</dt>
          <dd>{customer.name || '—'} 様</dd>
          <dt>お届け先</dt>
          <dd>
            {customer.postalCode && `〒${customer.postalCode} `}
            {customer.address || '—'}
          </dd>
          <dt>お電話</dt>
          <dd className="tnum">{customer.phone || '—'}</dd>
          {customer.deliveryDay && (
            <>
              <dt>お届け曜日</dt>
              <dd>{customer.deliveryDay}</dd>
            </>
          )}
          {customer.startDate && (
            <>
              <dt>開始希望日</dt>
              <dd>{customer.startDate}</dd>
            </>
          )}
          <dt>ご希望商品</dt>
          <dd>
            {items.map((x) => (
              <div key={x.product!.id}>
                {x.product!.name} × {x.qty}
              </div>
            ))}
            <div style={{ marginTop: 6, fontWeight: 900 }}>
              合計 ¥{total.toLocaleString()}（税込・参考）
            </div>
          </dd>
        </dl>
      </div>

      <button className="btn btn--primary btn--lg" onClick={onRestart}>
        次のお客様へ（最初から）
      </button>
    </div>
  )
}
