import type { Answers, HealthAxis, HealthAxisId, HealthProfile } from '../types'

/**
 * ヒアリング回答から「生活習慣・健康傾向」を6軸スコア（0〜100）で算出する。
 * スコアが高い＝その領域が充実／良好、低い＝サポートの余地あり（＝おすすめで補う）。
 * レーダーチャート（パラメーターグラフ）で表示する。
 */

const one = (a: Answers, id: string): string | undefined =>
  typeof a[id] === 'string' ? (a[id] as string) : undefined
const many = (a: Answers, id: string): string[] =>
  Array.isArray(a[id]) ? (a[id] as string[]) : []

const clamp = (n: number, lo = 6, hi = 97) => Math.max(lo, Math.min(hi, Math.round(n)))

interface AxisDef {
  id: HealthAxisId
  label: string
  short: string
  color: string
  base: number
  compute: (ctx: Ctx) => number
}

interface Ctx {
  age?: string
  exercise?: string
  sleep?: string
  meal?: string
  alcohol?: string
  dairy?: string
  breakfast?: string
  concerns: string[]
}

const AXES: AxisDef[] = [
  {
    id: 'immunity',
    label: '免疫・体調',
    short: '免疫',
    color: '#e4572e',
    base: 62,
    compute: (c) => {
      let v = 0
      if (c.sleep === 'poor') v -= 16
      if (c.sleep === 'good') v += 8
      if (c.exercise === 'regular') v += 8
      if (c.exercise === 'none') v -= 6
      if (['60s', '70plus'].includes(c.age ?? '')) v -= 10
      if (c.concerns.includes('immunity')) v -= 14
      if (c.meal === 'irregular') v -= 6
      return v
    },
  },
  {
    id: 'gut',
    label: '腸内環境',
    short: '腸内',
    color: '#3a9d5d',
    base: 60,
    compute: (c) => {
      let v = 0
      if (c.dairy === 'daily') v += 14
      if (c.dairy === 'rarely') v -= 14
      if (c.meal === 'irregular') v -= 12
      if (c.concerns.includes('gut')) v -= 14
      if (c.alcohol === 'daily') v -= 6
      if (c.breakfast === 'daily') v += 5
      return v
    },
  },
  {
    id: 'nutrition',
    label: '栄養バランス',
    short: '栄養',
    color: '#2f6fb2',
    base: 58,
    compute: (c) => {
      let v = 0
      if (c.meal === 'regular') v += 14
      if (c.meal === 'irregular') v -= 16
      if (c.breakfast === 'daily') v += 12
      if (c.breakfast === 'sometimes') v -= 4
      if (c.breakfast === 'rarely') v -= 16
      if (c.dairy === 'daily') v += 8
      if (c.dairy === 'rarely') v -= 10
      return v
    },
  },
  {
    id: 'protein',
    label: 'たんぱく質',
    short: 'たんぱく',
    color: '#d1495b',
    base: 55,
    compute: (c) => {
      let v = 0
      if (c.exercise === 'regular') v += 22
      if (c.exercise === 'none') v -= 8
      if (c.breakfast === 'rarely') v -= 12
      if (c.dairy === 'rarely') v -= 8
      if (c.concerns.includes('protein')) v -= 12
      if (['70plus'].includes(c.age ?? '')) v -= 10
      return v
    },
  },
  {
    id: 'vitality',
    label: '活力・運動',
    short: '活力',
    color: '#c9962b',
    base: 54,
    compute: (c) => {
      let v = 0
      if (c.exercise === 'regular') v += 32
      if (c.exercise === 'sometimes') v += 10
      if (c.exercise === 'none') v -= 20
      if (c.sleep === 'poor') v -= 8
      if (['70plus'].includes(c.age ?? '')) v -= 6
      return v
    },
  },
  {
    id: 'sleep',
    label: '睡眠・回復',
    short: '睡眠',
    color: '#4a5b9e',
    base: 58,
    compute: (c) => {
      let v = 0
      if (c.sleep === 'good') v += 30
      if (c.sleep === 'normal') v += 4
      if (c.sleep === 'poor') v -= 28
      if (c.concerns.includes('sleep')) v -= 10
      if (c.alcohol === 'daily') v -= 6
      return v
    },
  },
]

function noteFor(score: number, short: string): string {
  if (score >= 75) return `${short}は良好です。今の習慣を維持しましょう。`
  if (score >= 55) return `${short}はおおむね良好。さらに底上げの余地があります。`
  if (score >= 38) return `${short}はやや気になる水準。習慣でサポートを。`
  return `${short}はサポートの余地が大きい領域です。`
}

export function computeHealthProfile(answers: Answers): HealthProfile {
  const ctx: Ctx = {
    age: one(answers, 'age'),
    exercise: one(answers, 'exercise'),
    sleep: one(answers, 'sleep'),
    meal: one(answers, 'meal'),
    alcohol: one(answers, 'alcohol'),
    dairy: one(answers, 'dairy'),
    breakfast: one(answers, 'breakfast'),
    concerns: many(answers, 'concerns'),
  }

  const axes: HealthAxis[] = AXES.map((def) => {
    const score = clamp(def.base + def.compute(ctx))
    return {
      id: def.id,
      label: def.label,
      short: def.short,
      score,
      color: def.color,
      note: noteFor(score, def.short),
    }
  })

  const overall = Math.round(axes.reduce((s, a) => s + a.score, 0) / axes.length)
  const focus = [...axes].sort((a, b) => a.score - b.score)[0]

  return { axes, overall, focus }
}
