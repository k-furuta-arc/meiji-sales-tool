import { useMemo, useState } from 'react'
import type { Answers, Question } from '../types'
import { QUESTIONS, STEP_LABELS, TOTAL_STEPS, questionsByStep } from '../data/questions'

interface Props {
  initialAnswers: Answers
  onComplete: (answers: Answers) => void
  onCancel: () => void
}

export function Hearing({ initialAnswers, onComplete, onCancel }: Props) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>(initialAnswers)

  const stepQuestions = useMemo(() => questionsByStep(step), [step])

  const setSingle = (qid: string, value: string) =>
    setAnswers((a) => ({ ...a, [qid]: value }))

  const toggleMulti = (q: Question, value: string) =>
    setAnswers((a) => {
      const cur = Array.isArray(a[q.id]) ? (a[q.id] as string[]) : []
      if (cur.includes(value)) return { ...a, [q.id]: cur.filter((v) => v !== value) }
      if (q.max && cur.length >= q.max) return a
      return { ...a, [q.id]: [...cur, value] }
    })

  const canProceed = stepQuestions.every((q) => isAnswered(q, answers))

  const goNext = () => {
    if (!canProceed) return
    if (step >= TOTAL_STEPS - 1) onComplete(answers)
    else {
      setStep((s) => s + 1)
      scrollTop()
    }
  }
  const goBack = () => {
    if (step === 0) onCancel()
    else {
      setStep((s) => s - 1)
      scrollTop()
    }
  }

  return (
    <div>
      <div className="stepper">
        {STEP_LABELS.map((label, i) => {
          const state = i < step ? 'is-done' : i === step ? 'is-active' : ''
          const fill = i < step ? 100 : i === step ? 55 : 0
          return (
            <div className={`stepper__item ${state}`} key={label}>
              <div className="stepper__track">
                <i style={{ width: `${fill}%` }} />
              </div>
              <span className="stepper__label">
                <span className="stepper__dot">{i < step ? '✓' : i + 1}</span>
                {label}
              </span>
            </div>
          )
        })}
      </div>

      <div className="sec-head">
        <span className="eyebrow tnum">STEP {step + 1} / {TOTAL_STEPS}</span>
        <h2>{STEP_LABELS[step]}</h2>
      </div>

      {stepQuestions.map((q) => (
        <div className="q" key={q.id}>
          <div className="q__head">
            <div className="q__tag">
              Q{globalIndex(q)}
              {isRequired(q) ? '・必須' : '・任意'}
            </div>
            <h3>{q.title}</h3>
            {q.subtitle && <p className="q__sub">{q.subtitle}</p>}
          </div>

          {q.id === 'concerns' ? (
            <div className="opts opts--rows">
              {q.options.map((o) => {
                const selected = asArray(answers[q.id]).includes(o.value)
                const full = Boolean(q.max) && asArray(answers[q.id]).length >= q.max! && !selected
                return (
                  <button
                    key={o.value}
                    className={`opt${selected ? ' is-on' : ''}`}
                    onClick={() => toggleMulti(q, o.value)}
                    disabled={full}
                    style={full ? { opacity: 0.4 } : undefined}
                  >
                    {o.icon && <span className="opt__ic">{o.icon}</span>}
                    <span className="opt__body">
                      <span>{o.label}</span>
                      {o.hint && <span className="opt__hint">{o.hint}</span>}
                    </span>
                    <span className="opt__chk">✓</span>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="opts opts--tiles">
              {q.options.map((o) => {
                const selected =
                  q.type === 'multi'
                    ? asArray(answers[q.id]).includes(o.value)
                    : answers[q.id] === o.value
                return (
                  <button
                    key={o.value}
                    className={`opt opt--tile${selected ? ' is-on' : ''}`}
                    onClick={() =>
                      q.type === 'multi' ? toggleMulti(q, o.value) : setSingle(q.id, o.value)
                    }
                  >
                    {o.icon && <span className="opt__ic">{o.icon}</span>}
                    <span>{o.label}</span>
                    <span className="opt__chk">✓</span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      ))}

      <div className="nav">
        <button className="btn btn--ghost" onClick={goBack}>
          {step === 0 ? '← もどる' : '← 前へ'}
        </button>
        <span className="sp" />
        {!canProceed && <span className="nav__hint">必須項目にお答えください</span>}
        <button className="btn btn--primary" onClick={goNext} disabled={!canProceed}>
          {step >= TOTAL_STEPS - 1 ? '分析する →' : '次へ →'}
        </button>
      </div>
    </div>
  )
}

const asArray = (v: unknown): string[] => (Array.isArray(v) ? (v as string[]) : [])

function isRequired(q: Question): boolean {
  if (q.type === 'multi') return (q.min ?? 0) >= 1
  return true
}
function isAnswered(q: Question, answers: Answers): boolean {
  if (q.type === 'multi') return asArray(answers[q.id]).length >= (q.min ?? 0)
  return typeof answers[q.id] === 'string' && (answers[q.id] as string).length > 0
}
function globalIndex(q: Question): number {
  return QUESTIONS.findIndex((x) => x.id === q.id) + 1
}
function scrollTop() {
  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
}
