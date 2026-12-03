export function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <div className="hero">
      <span className="hero__glow" />
      <span className="eyebrow">明治の宅配 顧客開拓サポート</span>
      <h1>
        30秒のヒアリングで、
        <br />
        お客様に<em>ぴったりの一本</em>を。
      </h1>
      <p className="hero__lead">
        年代や生活習慣をうかがい、健康傾向をパラメーターで客観的に可視化。明治の宅配ラインナップから、
        おすすめ商品と続けやすい組合せをご提案し、そのままお申込みまでご案内します。
      </p>

      <div className="flow">
        <div className="flow__item">
          <span className="flow__n tnum">01</span>
          <b>ヒアリング</b>
          <span>選択式でかんたん</span>
        </div>
        <div className="flow__item">
          <span className="flow__n tnum">02</span>
          <b>健康傾向を分析</b>
          <span>レーダーで見える化</span>
        </div>
        <div className="flow__item">
          <span className="flow__n tnum">03</span>
          <b>おすすめ提案</b>
          <span>商品＋組合せ</span>
        </div>
        <div className="flow__item">
          <span className="flow__n tnum">04</span>
          <b>お申込み</b>
          <span>その場で受付</span>
        </div>
      </div>

      <div className="hero__cta">
        <button className="btn btn--primary btn--lg" onClick={onStart}>
          ヒアリングを始める →
        </button>
        <span className="hero__note">所要約30秒・全4ステップ</span>
      </div>
    </div>
  )
}
