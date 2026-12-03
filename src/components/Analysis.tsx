import type { HealthProfile, Persona } from '../types'
import { RadarChart } from './RadarChart'
import { useCountUp } from '../hooks/useCountUp'

interface Props {
  persona: Persona
  health: HealthProfile
  onNext: () => void
}

export function Analysis({ persona, health, onNext }: Props) {
  const overall = useCountUp(health.overall)

  return (
    <div className="stack">
      <div className="sec-head">
        <span className="eyebrow">パーソナル分析レポート</span>
      </div>

      {/* ペルソナ */}
      <div className="persona">
        <div className="persona__top">
          <div className="persona__badge">{persona.emoji}</div>
          <div>
            <div className="persona__eyebrow">お客様のプロフィール</div>
            <h2 className="persona__title">{persona.title}</h2>
          </div>
        </div>
        <p className="persona__summary">{persona.summary}</p>
        {persona.topConcerns.length > 0 && (
          <div className="persona__chips">
            {persona.topConcerns.slice(0, 4).map(({ concern }) => (
              <span className="persona__chip" key={concern.id}>
                {concern.icon} {concern.short}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* レーダー＋ニーズ */}
      <div className="diag">
        <div className="card radar-card">
          <div className="card__head">
            <h3>📈 生活習慣・健康傾向</h3>
            <span className="hint">6軸スコア</span>
          </div>
          <div className="radar-wrap">
            <div className="radar-score">
              <b className="tnum">{overall}</b>
              <span>
                / 100
                <br />
                総合バランス
              </span>
            </div>
            <RadarChart axes={health.axes} size={300} />
            <div className="radar-legend">
              {health.axes.map((a) => (
                <div className="radar-leg" key={a.id}>
                  <i style={{ background: a.color }} />
                  {a.label}
                  <b>{a.score}</b>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card needs">
          <div className="card__head" style={{ padding: '0 0 14px' }}>
            <h3>🎯 ニーズの傾向</h3>
          </div>
          {persona.topConcerns.length === 0 && (
            <p className="muted" style={{ fontSize: 13 }}>
              特筆すべき偏りは見られませんでした。基本の栄養バランスを軸にご提案します。
            </p>
          )}
          {persona.topConcerns.map(({ concern, weight }) => (
            <div className="need" key={concern.id}>
              <div className="need__top">
                <span>{concern.icon}</span>
                <span>{concern.label}</span>
                <span className="pct tnum">{Math.round(weight * 100)}%</span>
              </div>
              <div className="need__bar">
                <i style={{ width: `${Math.max(8, Math.round(weight * 100))}%`, background: concern.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 伸びしろ（フォーカス） */}
      <div className="focus-banner">
        <div className="focus-banner__ic">{iconForFocus(health.focus.id)}</div>
        <div>
          <b>
            今いちばんの伸びしろは「{health.focus.label}」（スコア {health.focus.score}）
          </b>
          <p>{health.focus.note}この領域をおすすめ商品で無理なくサポートします。</p>
        </div>
      </div>

      {/* 生活習慣の気づき */}
      <div className="card notes">
        <div className="card__head">
          <h3>🔍 生活習慣からの気づき</h3>
        </div>
        {persona.lifestyleNotes.length === 0 ? (
          <p className="muted" style={{ fontSize: 13, padding: '4px 0' }}>
            生活習慣は安定している様子です。今の良い習慣を保つご提案をします。
          </p>
        ) : (
          persona.lifestyleNotes.map((note, i) => (
            <div className="note" key={i}>
              <span className="dot">●</span>
              <span>{note}</span>
            </div>
          ))
        )}
      </div>

      <div className="center">
        <button className="btn btn--primary btn--lg" onClick={onNext}>
          おすすめ商品を見る →
        </button>
      </div>
    </div>
  )
}

function iconForFocus(id: string): string {
  const map: Record<string, string> = {
    immunity: '🛡️',
    gut: '🌱',
    nutrition: '🥛',
    protein: '💪',
    vitality: '⚡',
    sleep: '🌙',
  }
  return map[id] ?? '✨'
}
