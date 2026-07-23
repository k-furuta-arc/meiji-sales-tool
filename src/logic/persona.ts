import type { Answers, ConcernId, Persona, WeightedConcern } from '../types'
import { CONCERNS } from '../data/concerns'

/** answers から単一選択値を取り出すヘルパー */
const one = (answers: Answers, id: string): string | undefined => {
  const v = answers[id]
  return typeof v === 'string' ? v : undefined
}

/** answers から複数選択値を配列で取り出すヘルパー */
const many = (answers: Answers, id: string): string[] => {
  const v = answers[id]
  if (Array.isArray(v)) return v
  if (typeof v === 'string' && v) return [v]
  return []
}

/**
 * ヒアリング回答から「悩みカテゴリごとのニーズの強さ」を算出する。
 * - 明示的に選択された関心事を基点に、
 * - 年代・生活習慣・食習慣から推定される潜在ニーズを加点する。
 * 返り値は正規化前の生スコア（ConcernId -> number）。
 */
export function buildNeedWeights(answers: Answers): Record<ConcernId, number> {
  const w = {} as Record<ConcernId, number>
  const add = (id: ConcernId, v: number) => {
    w[id] = (w[id] ?? 0) + v
  }

  // 1) 明示的に選択された関心事（最優先）。選択順を軽く優先度に反映。
  const selected = many(answers, 'concerns') as ConcernId[]
  selected.forEach((id, i) => {
    add(id, 1.0 + Math.max(0, 0.3 - i * 0.1))
  })

  const age = one(answers, 'age')
  const gender = one(answers, 'gender')
  const household = many(answers, 'household')
  const exercise = one(answers, 'exercise')
  const sleep = one(answers, 'sleep')
  const meal = one(answers, 'meal')
  const alcohol = one(answers, 'alcohol')
  const dairy = one(answers, 'dairy')
  const breakfast = one(answers, 'breakfast')

  // 2) 年代からの推定ニーズ
  switch (age) {
    case 'child':
      add('kids', 0.7)
      add('calcium', 0.4)
      add('immunity', 0.2)
      break
    case 'teen':
      add('kids', 0.4)
      add('calcium', 0.4)
      add('protein', 0.3)
      break
    case '20s':
      add('beauty', 0.2)
      add('basic', 0.2)
      break
    case '30s':
      add('basic', 0.2)
      add('immunity', 0.15)
      break
    case '40s':
      add('immunity', 0.25)
      add('uric_acid', 0.15)
      add('diet', 0.15)
      break
    case '50s':
      add('immunity', 0.25)
      add('calcium', 0.2)
      add('uric_acid', 0.15)
      break
    case '60s':
      add('senior_nutrition', 0.4)
      add('calcium', 0.35)
      add('immunity', 0.25)
      break
    case '70plus':
      add('senior_nutrition', 0.6)
      add('calcium', 0.4)
      add('protein', 0.3)
      add('immunity', 0.2)
      break
  }

  // 3) 性別 × 年代
  if (gender === 'female' && ['20s', '30s', '40s', '50s'].includes(age ?? '')) {
    add('beauty', 0.25)
    add('calcium', 0.2)
  }

  // 4) 家族構成
  if (household.includes('kids_young') || household.includes('kids_school')) {
    add('kids', 0.45)
    add('calcium', 0.2)
  }
  if (household.includes('senior')) {
    add('senior_nutrition', 0.4)
  }

  // 5) 生活習慣
  if (exercise === 'regular') add('protein', 0.5)
  if (exercise === 'none') add('basic', 0.2)
  if (sleep === 'poor') {
    add('sleep', 0.5)
    add('immunity', 0.2)
  }
  if (meal === 'irregular') {
    add('basic', 0.4)
    add('gut', 0.2)
  }
  if (alcohol === 'daily') {
    add('uric_acid', 0.35)
    add('stomach', 0.25)
  } else if (alcohol === 'sometimes') {
    add('uric_acid', 0.1)
  }

  // 6) 食習慣
  if (dairy === 'rarely') {
    add('basic', 0.3)
    add('calcium', 0.3)
    add('gut', 0.2)
  }
  if (breakfast === 'rarely') {
    add('basic', 0.35)
    add('protein', 0.2)
  } else if (breakfast === 'sometimes') {
    add('basic', 0.15)
  }

  return w
}

/** 生スコアを 0〜1 に正規化して降順に並べた WeightedConcern[] を返す */
export function rankConcerns(weights: Record<ConcernId, number>): WeightedConcern[] {
  const entries = Object.entries(weights) as [ConcernId, number][]
  if (entries.length === 0) return []
  const max = Math.max(...entries.map(([, v]) => v))
  return entries
    .map(([id, v]) => ({ concern: CONCERNS[id], weight: max > 0 ? v / max : 0 }))
    .sort((a, b) => b.weight - a.weight)
}

// ---- パーソナ文言の組み立て ----

const NEED_PHRASE: Record<ConcernId, string> = {
  immunity: '免疫・体調管理を意識する',
  gut: '腸内環境を整えたい',
  stomach: '胃をいたわりたい',
  uric_acid: '尿酸値・プリン体が気になる',
  calcium: '骨の健康を守りたい',
  protein: 'からだづくりに取り組む',
  senior_nutrition: 'しっかり栄養を摂りたい',
  kids: 'すこやかな成長を応援したい',
  beauty: '美容を意識する',
  sleep: '睡眠・ストレスをケアしたい',
  diet: '体重・脂肪ケアに取り組む',
  basic: '基本の栄養を整えたい',
}

function lifeStage(answers: Answers): string {
  const age = one(answers, 'age')
  const household = many(answers, 'household')
  const hasKids = household.includes('kids_young') || household.includes('kids_school')
  switch (age) {
    case 'child':
      return 'お子さま'
    case 'teen':
      return '成長期の世代'
    case '20s':
      return hasKids ? '子育て世代' : 'アクティブな20代'
    case '30s':
      return hasKids ? '子育て世代' : '働き盛りの30代'
    case '40s':
      return '働き盛り世代'
    case '50s':
      return '健康を意識する50代'
    case '60s':
      return 'アクティブシニア世代'
    case '70plus':
      return '元気に過ごしたいシニア世代'
    default:
      return 'お客様'
  }
}

function lifestyleNotes(answers: Answers): string[] {
  const notes: string[] = []
  if (one(answers, 'exercise') === 'none')
    notes.push('運動習慣は少なめ。基礎的な栄養補給を意識したい。')
  if (one(answers, 'exercise') === 'regular')
    notes.push('運動習慣あり。たんぱく質補給がからだづくりの鍵に。')
  if (one(answers, 'sleep') === 'poor')
    notes.push('睡眠に不足感。体調管理・リラックス習慣が有効。')
  if (one(answers, 'meal') === 'irregular')
    notes.push('食事が不規則になりがち。手軽に栄養を補える習慣を。')
  if (one(answers, 'alcohol') === 'daily')
    notes.push('飲酒頻度が高め。尿酸値や胃のケアも視野に。')
  if (one(answers, 'dairy') === 'rarely')
    notes.push('乳製品が不足しがち。カルシウム・たんぱく質を補いたい。')
  if (one(answers, 'breakfast') === 'rarely' || one(answers, 'breakfast') === 'sometimes')
    notes.push('朝食を抜きがち。朝の一品で栄養チャージを。')
  return notes
}

const AGE_LABEL: Record<string, string> = {
  child: '12歳以下',
  teen: '10代',
  '20s': '20代',
  '30s': '30代',
  '40s': '40代',
  '50s': '50代',
  '60s': '60代',
  '70plus': '70代以上',
}

/** ヒアリング回答からパーソナ（人物像＋客観分析）を生成する */
export function analyze(answers: Answers): Persona {
  const weights = buildNeedWeights(answers)
  const ranked = rankConcerns(weights).filter((c) => c.weight >= 0.25)
  const top = ranked.slice(0, 5)
  const primary = top[0]?.concern.id ?? 'basic'
  const secondary = top[1]?.concern.id

  const stage = lifeStage(answers)
  const title = `${NEED_PHRASE[primary]}${stage}`
  const emoji = CONCERNS[primary].icon

  const ageLabel = AGE_LABEL[one(answers, 'age') ?? ''] ?? ''
  const notes = lifestyleNotes(answers)

  const needPart = secondary
    ? `「${CONCERNS[primary].short}」と「${CONCERNS[secondary].short}」への関心が高い`
    : `「${CONCERNS[primary].short}」への関心が高い`

  const summary =
    `${ageLabel ? ageLabel + 'の' : ''}お客様のヒアリング結果を分析すると、${needPart}プロフィールです。` +
    (notes.length
      ? `生活習慣からは「${notes[0].replace(/。$/, '')}」といった傾向が読み取れ、`
      : '') +
    `無理なく毎日続けられる習慣づくりが、ご提案のポイントになります。`

  return {
    title,
    emoji,
    summary,
    topConcerns: top,
    lifestyleNotes: notes,
  }
}
