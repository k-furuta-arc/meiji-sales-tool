import { useMemo, useState } from 'react'
import type { Answers, Question } from '../types'
import {
  QUESTIONS,
  STEP_LABELS,
  TOTAL_STEPS,
  questionsByStep,
} from '../data/questions'

interface Props {
  initialAnswers: Answers
  onComplete: (answers: Answers) => void
  onCancel: () => void
}

export function Hearing({ initialAnswers, onComplete, onCancel }: Props) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>(initialAnswers)

  const stepQuestions = useMemo(() => questionsByStep(step), [step])

  const setSingle = (id: string, value: string) =>
    setAnswers((a) => ({ ...a, [id]: value }))

  const toggleMulti = (q: Question, value: string) =>
    setAnswers((a) => {
      const cur = Array.isArray(a[id(q)]) ? (a[id(q)] as string[]) : []
      if (cur.includes(value)) {
        return { ...a, [id(q)]: cur.filter((v) => v !== value) }
      }
      if (q.max && cur.length >= q.max) return a // 上限に達したら追加しない
      return { ...a, [id(q)]: [...cur, value] }
    })

  const canProceed = stepQuestions.every((q) => isAnswered(q, answers))

  const goNext = () => {
    if (!canProceed) return
    if (step >= TOTAL_STEPS - 1) {
      onComplete(answers)
    } else {
      setStep((s) => s + 1)
      scrollTop()
    }
  }
  const goBack = () => {
    if (step === 0) {
      onCancel()
    } else {
      setStep((s) => s - 1)
      scrollTop()
    }
  }

  return (
    <div>
      <Progress step={step} />

      <div className="section-title">
        <span className="eyebrow">STEP {step + 1} / {TOTAL_STEPS}</span>
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 800, margin: '6px 0 20px' }}>
        {STEP_LABELS[step]}
      </h2>

      {stepQuestions.map((q, qi) => (
        <div className="question" key={q.id}>
          <div className="question__head">
            <div className="question__index">
              Q{globalIndex(q)}
              {isRequired(q) ? '（必須）' : '（任意）'}
            </div>
            <h3>{q.title}</h3>
            {q.subtitle && <p className="question__sub">{q.subtitle}</p>}
          </div>

          {q.id === 'concerns' ? (
            <div className="options options--grid">
              {q.options.map((o) => {
                const selected = asArray(answers[q.id]).includes(o.value)
                const full = Boolean(q.max) && asArray(answers[q.id]).length >= q.max! && !selected
                return (
                  <button
                    key={o.value}
                    className={`option${selected ? ' is-selected' : ''}`}
                    onClick={() => toggleMulti(q, o.value)}
                    disabled={full}
                    style={full ? { opacity: 0.45 } : undefined}
                  >
                    {o.icon && <span className="option__icon">{o.icon}</span>}
                    <span className="option__body">
                      <span>{o.label}</span>
                      {o.hint && <span className="option__hint">{o.hint}</span>}
                    </span>
                    <span className="option__check">✓</span>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className={`options ${q.type === 'multi' ? 'options--tiles' : 'options--tiles'}`}>
              {q.options.map((o) => {
                const selected =
                  q.type === 'multi'
                    ? asArray(answers[q.id]).includes(o.value)
                    : answers[q.id] === o.value
                return (
                  <button
                    key={o.value}
                    className={`option option--tile${selected ? ' is-selected' : ''}`}
                    onClick={() =>
                      q.type === 'multi' ? toggleMulti(q, o.value) : setSingle(q.id, o.value)
                    }
                  >
                    {o.icon && <span className="option__icon">{o.icon}</span>}
                    <span>{o.label}</span>
                    <span className="option__check">✓</span>
                  </button>
                )
              })}
            </div>
          )}
          {qi < stepQuestions.length - 1 && <div style={{ height: 6 }} />}
        </div>
      ))}

      <div className="hearing__nav">
        <button className="btn btn--ghost" onClick={goBack}>
          {step === 0 ? '← もどる' : '← 前へ'}
        </button>
        <span className="spacer" />
        {!canProceed && <span className="hint-inline">必須項目にお答えください</span>}
        <button className="btn btn--primary" onClick={goNext} disabled={!canProceed}>
          {step >= TOTAL_STEPS - 1 ? '分析する →' : '次へ →'}
        </button>
      </div>
    </div>
  )
}

function Progress({ step }: { step: number }) {
  return (
    <div className="progress">
      {STEP_LABELS.map((label, i) => {
        const state = i < step ? 'is-done' : i === step ? 'is-active' : ''
        const fill = i < step ? 100 : i === step ? 50 : 0
        return (
          <div className={`progress__step ${state}`} key={label}>
            <div className="progress__bar">
              <i style={{ width: `${fill}%` }} />
            </div>
            <span className="progress__label">
              {i + 1}. {label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

// ---- helpers ----

const id = (q: Question) => q.id
const asArray = (v: unknown): string[] => (Array.isArray(v) ? (v as string[]) : [])

function isRequired(q: Question): boolean {
  if (q.type === 'multi') return (q.min ?? 0) >= 1
  return true
}

function isAnswered(q: Question, answers: Answers): boolean {
  if (q.type === 'multi') {
    const len = asArray(answers[q.id]).length
    return len >= (q.min ?? 0)
  }
  return typeof answers[q.id] === 'string' && (answers[q.id] as string).length > 0
}

function globalIndex(q: Question): number {
  return QUESTIONS.findIndex((x) => x.id === q.id) + 1
}

function scrollTop() {
  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
}
