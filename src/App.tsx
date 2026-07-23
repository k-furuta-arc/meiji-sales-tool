import { useMemo, useState } from 'react'
import type { Answers, CustomerInfo, Product } from './types'
import { getProduct } from './data/products'
import { getResults, type RecommendationResult } from './logic/recommend'
import { Welcome } from './components/Welcome'
import { Hearing } from './components/Hearing'
import { Analysis } from './components/Analysis'
import { Recommendations } from './components/Recommendations'
import { ProductDetail } from './components/ProductDetail'
import { ApplicationForm } from './components/ApplicationForm'
import { Confirmation } from './components/Confirmation'

type Screen = 'welcome' | 'hearing' | 'analysis' | 'reco' | 'form' | 'done'

/** 数量付きカート（productId -> 数量） */
export type Cart = Record<string, number>

const EMPTY_CUSTOMER: CustomerInfo = {
  name: '',
  kana: '',
  postalCode: '',
  address: '',
  phone: '',
  email: '',
  deliveryDay: '',
  startDate: '',
  note: '',
}

export function App() {
  const [screen, setScreen] = useState<Screen>('welcome')
  const [answers, setAnswers] = useState<Answers>({})
  const [results, setResults] = useState<RecommendationResult | null>(null)
  const [cart, setCart] = useState<Cart>({})
  const [detail, setDetail] = useState<Product | null>(null)
  const [customer, setCustomer] = useState<CustomerInfo>(EMPTY_CUSTOMER)
  const [orderNo, setOrderNo] = useState<string>('')

  const restart = () => {
    setScreen('welcome')
    setAnswers({})
    setResults(null)
    setCart({})
    setDetail(null)
    setCustomer(EMPTY_CUSTOMER)
    setOrderNo('')
  }

  const startHearing = () => {
    setAnswers({})
    setScreen('hearing')
  }

  const completeHearing = (finalAnswers: Answers) => {
    setAnswers(finalAnswers)
    setResults(getResults(finalAnswers))
    setScreen('analysis')
  }

  // カート操作
  const addToCart = (id: string, qty = 1) =>
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + qty }))
  const togglePick = (id: string) =>
    setCart((c) => {
      if (c[id]) {
        const next = { ...c }
        delete next[id]
        return next
      }
      return { ...c, [id]: 1 }
    })
  const setQty = (id: string, qty: number) =>
    setCart((c) => (qty <= 0 ? removeKey(c, id) : { ...c, [id]: qty }))
  const removeFromCart = (id: string) => setCart((c) => removeKey(c, id))

  const cartCount = useMemo(
    () => Object.values(cart).reduce((a, b) => a + b, 0),
    [cart],
  )
  const cartTotal = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [id, q]) => {
        const p = getProduct(id)
        return sum + (p ? p.price * q : 0)
      }, 0),
    [cart],
  )

  const submitOrder = () => {
    // 実運用ではここで申込APIやフォーム送信に接続する。
    // 現時点では申込内容を確定し、確認画面を表示する。
    const payload = { customer, items: cart, answers }
    // eslint-disable-next-line no-console
    console.info('[申込データ] 送信先を接続してください:', payload)
    setOrderNo(makeOrderNo())
    setScreen('done')
  }

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__header-inner">
          <span className="logo">
            <span className="logo__mark">明</span>
            <span className="logo__text">
              <b>明治の宅配 レコメンドナビ</b>
              <span>おすすめ商品ご提案ツール</span>
            </span>
          </span>
          <span className="app__header-spacer" />
          {screen !== 'welcome' && (
            <button className="header-restart" onClick={restart}>
              最初から
            </button>
          )}
        </div>
      </header>

      <main className="app__main">
        {screen === 'welcome' && <Welcome onStart={startHearing} />}

        {screen === 'hearing' && (
          <Hearing
            initialAnswers={answers}
            onComplete={completeHearing}
            onCancel={() => setScreen('welcome')}
          />
        )}

        {screen === 'analysis' && results && (
          <Analysis persona={results.persona} onNext={() => setScreen('reco')} />
        )}

        {screen === 'reco' && results && (
          <Recommendations
            results={results}
            cart={cart}
            cartCount={cartCount}
            cartTotal={cartTotal}
            onTogglePick={togglePick}
            onAddCombo={(ids) => ids.forEach((id) => addToCart(id, 1))}
            onDetail={setDetail}
            onProceed={() => setScreen('form')}
            onBack={() => setScreen('analysis')}
          />
        )}

        {screen === 'form' && (
          <ApplicationForm
            cart={cart}
            customer={customer}
            onCustomerChange={setCustomer}
            onQty={setQty}
            onRemove={removeFromCart}
            onBack={() => setScreen('reco')}
            onSubmit={submitOrder}
            total={cartTotal}
          />
        )}

        {screen === 'done' && (
          <Confirmation orderNo={orderNo} customer={customer} cart={cart} onRestart={restart} />
        )}
      </main>

      {detail && (
        <ProductDetail
          product={detail}
          picked={Boolean(cart[detail.id])}
          onTogglePick={() => togglePick(detail.id)}
          onClose={() => setDetail(null)}
        />
      )}

      <footer className="app__footer">
        <div className="app__footer-inner">
          ※本ツールはヒアリング内容に基づくご提案の補助を目的としたデモです。掲載の商品名・価格・容量・栄養成分・機能性表示等はサンプルであり、
          実際の内容とは異なる場合があります。ご提案・お申込みの際は必ず最新の公式情報をご確認ください。
        </div>
      </footer>
    </div>
  )
}

function removeKey(cart: Cart, id: string): Cart {
  const next = { ...cart }
  delete next[id]
  return next
}

function makeOrderNo(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  const rand = Math.floor(Math.random() * 900 + 100)
  return `M${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${rand}`
}
