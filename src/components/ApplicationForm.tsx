import { useState, type ReactNode } from 'react'
import type { CustomerInfo, Product } from '../types'
import type { Cart } from '../App'
import { getProduct } from '../data/products'
import { ProductImage } from './ProductImage'

interface Props {
  cart: Cart
  customer: CustomerInfo
  total: number
  onCustomerChange: (c: CustomerInfo) => void
  onQty: (id: string, qty: number) => void
  onRemove: (id: string) => void
  onBack: () => void
  onSubmit: () => void
}

const DELIVERY_DAYS = ['月曜', '火曜', '水曜', '木曜', '金曜', '曜日は応相談']

export function ApplicationForm({
  cart,
  customer,
  total,
  onCustomerChange,
  onQty,
  onRemove,
  onBack,
  onSubmit,
}: Props) {
  const [showErrors, setShowErrors] = useState(false)

  const items = Object.entries(cart)
    .map(([id, qty]) => ({ product: getProduct(id), qty }))
    .filter((x): x is { product: Product; qty: number } => Boolean(x.product))

  const errors = validate(customer, items.length)
  const set = (patch: Partial<CustomerInfo>) => onCustomerChange({ ...customer, ...patch })

  const handleSubmit = () => {
    if (Object.keys(errors).length > 0) {
      setShowErrors(true)
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    onSubmit()
  }

  return (
    <div className="stack-lg">
      <div className="section-title">
        <span className="eyebrow">📝 お申込み</span>
      </div>

      {/* 申込商品 */}
      <div className="card order-summary">
        <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>ご希望の商品</h3>
        {items.length === 0 && (
          <p className="muted" style={{ fontSize: 13 }}>
            商品が選択されていません。おすすめ画面で商品をお選びください。
          </p>
        )}
        {items.map(({ product, qty }) => (
          <div className="order-line" key={product.id}>
            <div style={{ width: 44, flexShrink: 0 }}>
              <ProductImage product={product} size={44} />
            </div>
            <div className="order-line__name">
              <b>{product.name}</b>
              <small>
                {product.volume}・¥{product.price.toLocaleString()} / {product.unit}
              </small>
            </div>
            <div className="qty">
              <button onClick={() => onQty(product.id, qty - 1)} disabled={qty <= 1} aria-label="減らす">
                −
              </button>
              <span>{qty}</span>
              <button onClick={() => onQty(product.id, qty + 1)} aria-label="増やす">
                ＋
              </button>
            </div>
            <div style={{ width: 74, textAlign: 'right', fontWeight: 800, fontSize: 13.5 }}>
              ¥{(product.price * qty).toLocaleString()}
            </div>
            <button className="order-remove" onClick={() => onRemove(product.id)}>
              削除
            </button>
          </div>
        ))}
        {items.length > 0 && (
          <div className="order-total">
            <span>合計（税込・参考）</span>
            <span className="spacer" />
            <b>¥{total.toLocaleString()}</b>
          </div>
        )}
      </div>

      {/* お客様情報 */}
      <div className="card" style={{ padding: 22 }}>
        <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 16 }}>お客様情報</h3>
        <div className="form-grid">
          <Field label="お名前" required error={showErrors ? errors.name : undefined}>
            <input
              value={customer.name}
              onChange={(e) => set({ name: e.target.value })}
              placeholder="明治 花子"
              className={showErrors && errors.name ? 'is-invalid' : ''}
            />
          </Field>
          <Field label="フリガナ">
            <input
              value={customer.kana}
              onChange={(e) => set({ kana: e.target.value })}
              placeholder="メイジ ハナコ"
            />
          </Field>
          <Field label="郵便番号">
            <input
              value={customer.postalCode}
              onChange={(e) => set({ postalCode: e.target.value })}
              placeholder="100-0005"
              inputMode="numeric"
            />
          </Field>
          <Field label="電話番号" required error={showErrors ? errors.phone : undefined}>
            <input
              value={customer.phone}
              onChange={(e) => set({ phone: e.target.value })}
              placeholder="090-1234-5678"
              inputMode="tel"
              className={showErrors && errors.phone ? 'is-invalid' : ''}
            />
          </Field>
          <Field label="ご住所" required full error={showErrors ? errors.address : undefined}>
            <input
              value={customer.address}
              onChange={(e) => set({ address: e.target.value })}
              placeholder="東京都千代田区丸の内2-1-1"
              className={showErrors && errors.address ? 'is-invalid' : ''}
            />
          </Field>
          <Field label="メールアドレス" error={showErrors ? errors.email : undefined}>
            <input
              value={customer.email}
              onChange={(e) => set({ email: e.target.value })}
              placeholder="example@example.com"
              inputMode="email"
              className={showErrors && errors.email ? 'is-invalid' : ''}
            />
          </Field>
          <Field label="ご希望のお届け曜日">
            <select
              value={customer.deliveryDay}
              onChange={(e) => set({ deliveryDay: e.target.value })}
            >
              <option value="">選択してください</option>
              {DELIVERY_DAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </Field>
          <Field label="開始希望日">
            <input
              type="date"
              value={customer.startDate}
              onChange={(e) => set({ startDate: e.target.value })}
            />
          </Field>
          <Field label="ご要望・ご連絡事項" full>
            <textarea
              rows={3}
              value={customer.note}
              onChange={(e) => set({ note: e.target.value })}
              placeholder="置き配のご希望、不在時間帯など"
            />
          </Field>
        </div>
      </div>

      <p className="muted center" style={{ fontSize: 11.5 }}>
        「上記内容で申し込む」を押すと、お申込み内容が確定します（本デモでは実際の送信は行われません）。
      </p>

      <div className="hearing__nav">
        <button className="btn btn--ghost" onClick={onBack}>
          ← 商品を見直す
        </button>
        <span className="spacer" />
        <button className="btn btn--primary btn--lg" onClick={handleSubmit}>
          上記内容で申し込む →
        </button>
      </div>
    </div>
  )
}

function Field({
  label,
  required,
  full,
  error,
  children,
}: {
  label: string
  required?: boolean
  full?: boolean
  error?: string
  children: ReactNode
}) {
  return (
    <div className={`field${full ? ' field--full' : ''}`}>
      <label>
        {label}
        {required && <span className="req">必須</span>}
      </label>
      {children}
      {error && <span className="err">{error}</span>}
    </div>
  )
}

function validate(c: CustomerInfo, itemCount: number): Record<string, string> {
  const e: Record<string, string> = {}
  if (!c.name.trim()) e.name = 'お名前を入力してください'
  if (!c.phone.trim()) e.phone = '電話番号を入力してください'
  else if (!/^[0-9()+\- ]{9,}$/.test(c.phone.trim())) e.phone = '電話番号の形式をご確認ください'
  if (!c.address.trim()) e.address = 'ご住所を入力してください'
  if (c.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim()))
    e.email = 'メールアドレスの形式をご確認ください'
  if (itemCount === 0) e.items = '商品が選択されていません'
  return e
}
