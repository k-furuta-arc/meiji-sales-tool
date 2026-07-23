import type { Persona } from '../types'

export function Analysis({ persona, onNext }: { persona: Persona; onNext: () => void }) {
  return (
    <div className="stack-lg">
      <div className="section-title">
        <span className="eyebrow">📊 パーソナル分析</span>
      </div>

      <div className="persona">
        <div className="persona__emoji">{persona.emoji}</div>
        <div className="persona__eyebrow">お客様のプロフィール</div>
        <h2 className="persona__title">{persona.title}</h2>
        <p className="persona__summary">{persona.summary}</p>
      </div>

      <div className="analysis-grid">
        <div className="card needs">
          <h3>🎯 ニーズの傾向</h3>
          {persona.topConcerns.length === 0 && (
            <p className="muted" style={{ fontSize: 13 }}>
              特筆すべき偏りは見られませんでした。基本の栄養バランスを軸にご提案します。
            </p>
          )}
          {persona.topConcerns.map(({ concern, weight }) => (
            <div className="need-row" key={concern.id}>
              <div className="need-row__top">
                <span>{concern.icon}</span>
                <span>{concern.label}</span>
                <span className="pct">{Math.round(weight * 100)}%</span>
              </div>
              <div className="need-bar">
                <i
                  style={{
                    width: `${Math.max(8, Math.round(weight * 100))}%`,
                    background: concern.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="card notes">
          <h3>🔍 生活習慣からの気づき</h3>
          {persona.lifestyleNotes.length === 0 ? (
            <p className="muted" style={{ fontSize: 13 }}>
              生活習慣は安定している様子です。今の良い習慣を保つご提案をします。
            </p>
          ) : (
            persona.lifestyleNotes.map((note, i) => (
              <div className="note-item" key={i}>
                <span className="dot">●</span>
                <span>{note}</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="center" style={{ paddingTop: 6 }}>
        <button className="btn btn--primary btn--lg" onClick={onNext}>
          おすすめ商品を見る →
        </button>
      </div>
    </div>
  )
}
