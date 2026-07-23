export function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <div className="welcome">
      <div className="welcome__hero">
        <span className="eyebrow">🥛 明治の宅配 顧客開拓サポート</span>
        <h1>
          かんたんヒアリングで、
          <br />
          お客様に<span>ぴったりの商品</span>をご提案。
        </h1>
        <p className="welcome__lead">
          年代や生活習慣をうかがい、お客様のニーズを客観的に分析。明治の宅配ラインナップから、
          おすすめ商品と続けやすい組合せをご提案し、そのままお申込みまでご案内します。
        </p>

        <div className="welcome__steps">
          <div className="wstep">
            <div className="wstep__num">1</div>
            <b>ヒアリング</b>
            <span>選択式でかんたん</span>
          </div>
          <div className="wstep">
            <div className="wstep__num">2</div>
            <b>パーソナル分析</b>
            <span>ニーズを見える化</span>
          </div>
          <div className="wstep">
            <div className="wstep__num">3</div>
            <b>おすすめ提案</b>
            <span>商品＋組合せ</span>
          </div>
          <div className="wstep">
            <div className="wstep__num">4</div>
            <b>お申込み</b>
            <span>その場で受付</span>
          </div>
        </div>

        <button className="btn btn--primary btn--lg" onClick={onStart}>
          ヒアリングを始める →
        </button>
      </div>
    </div>
  )
}
