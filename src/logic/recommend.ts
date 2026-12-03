import type {
  Answers,
  AgeBand,
  ComboSuggestion,
  Concern,
  ConcernId,
  HealthProfile,
  Persona,
  Product,
  Recommendation,
} from '../types'
import { PRODUCTS, getProduct } from '../data/products'
import { CONCERNS } from '../data/concerns'
import { analyze, buildNeedWeights, rankConcerns } from './persona'
import { computeHealthProfile } from './health'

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

const str = (answers: Answers, id: string): string | undefined =>
  typeof answers[id] === 'string' ? (answers[id] as string) : undefined

const arr = (answers: Answers, id: string): string[] =>
  Array.isArray(answers[id]) ? (answers[id] as string[]) : []

function buildReasons(product: Product, matched: ConcernId[], age?: string): string[] {
  const reasons: string[] = []
  matched.slice(0, 2).forEach((cid) => {
    reasons.push(`${CONCERNS[cid].short}を意識するお客様にフィット`)
  })
  if (age && product.ageFit.includes(age as AgeBand)) {
    reasons.push(`${AGE_LABEL[age] ?? ''}のお客様に選ばれています`)
  }
  if (reasons.length === 0) reasons.push(product.catchcopy)
  return reasons.slice(0, 3)
}

/**
 * 各商品を、お客様のニーズ充足度（カバレッジ）でスコアリングする。
 * score = (Σ ニーズ重み × 商品関連度) / お客様の総ニーズ量 × 100
 * さらに年代フィット・重視ポイントで微調整し、0〜99 に正規化する。
 */
export function scoreProducts(answers: Answers): Recommendation[] {
  const raw = buildNeedWeights(answers)
  const ranked = rankConcerns(raw)
  const norm = {} as Record<ConcernId, number>
  ranked.forEach(({ concern, weight }) => {
    norm[concern.id] = weight
  })
  const totalNeed = ranked.reduce((s, r) => s + r.weight, 0) || 1
  const age = str(answers, 'age')
  const priority = str(answers, 'priority') ?? 'standard'

  const recs: Recommendation[] = PRODUCTS.map((p) => {
    let coverage = 0
    const matched: ConcernId[] = []
    ;(Object.entries(norm) as [ConcernId, number][]).forEach(([cid, w]) => {
      const ps = p.concernScores[cid] ?? 0
      if (ps > 0) {
        coverage += w * (ps / 5)
        if (w >= 0.25 && ps >= 3) matched.push(cid)
      }
    })

    let score = (coverage / totalNeed) * 100

    // 年代フィット
    if (p.ageFit.length > 0) {
      if (age && p.ageFit.includes(age as AgeBand)) score *= 1.08
      else score *= 0.9
    }
    // 重視ポイント
    if (priority === 'value') {
      if (p.price <= 160) score *= 1.05
      else if (p.price >= 400) score *= 0.95
    } else if (priority === 'premium') {
      const maxPs = Math.max(0, ...Object.values(p.concernScores))
      if (maxPs >= 5) score *= 1.05
    }

    score = Math.max(0, Math.min(99, Math.round(score)))
    matched.sort((a, b) => (norm[b] ?? 0) - (norm[a] ?? 0))
    return { product: p, score, matchedConcerns: matched, reasons: buildReasons(p, matched, age) }
  })

  return recs
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || b.matchedConcerns.length - a.matchedConcerns.length)
}

// ---- 組合せ提案 ----

function comboSignature(ids: string[]): string {
  return [...ids].sort().join('|')
}

/**
 * ニーズ上位テーマを軸に、複数商品の組合せ（セット）を提案する。
 */
export function buildCombos(answers: Answers, recs: Recommendation[]): ComboSuggestion[] {
  const ranked = rankConcerns(buildNeedWeights(answers)).filter((r) => r.weight >= 0.25)
  const household = arr(answers, 'household')
  const breakfast = str(answers, 'breakfast')

  const combos: ComboSuggestion[] = []
  const signatures = new Set<string>()

  /** cid を強く満たす商品を、スコア順（recs 順）で1つ選ぶ */
  const bestFor = (cid: ConcernId, exclude: Set<string>): Product | undefined =>
    recs.find((r) => (r.product.concernScores[cid] ?? 0) >= 3 && !exclude.has(r.product.id))
      ?.product

  const foundational = (exclude: Set<string>): Product | undefined => {
    for (const id of ['oishii_milk', 'bulgaria_lb81', 'nomu_yogurt']) {
      if (!exclude.has(id)) {
        const p = getProduct(id)
        if (p) return p
      }
    }
    return undefined
  }

  const push = (
    idBase: string,
    title: string,
    concern: Concern,
    description: string,
    products: (Product | undefined)[],
  ) => {
    const list = products.filter((p): p is Product => Boolean(p))
    // 重複商品を除去
    const uniq: Product[] = []
    const seen = new Set<string>()
    for (const p of list) {
      if (!seen.has(p.id)) {
        seen.add(p.id)
        uniq.push(p)
      }
    }
    if (uniq.length < 2) return
    const sig = comboSignature(uniq.map((p) => p.id))
    if (signatures.has(sig)) return
    signatures.add(sig)
    combos.push({
      id: `${idBase}_${combos.length}`,
      title,
      theme: concern.short,
      concern: concern.id,
      description,
      productIds: uniq.map((p) => p.id),
      totalPrice: uniq.reduce((s, p) => s + p.price, 0),
    })
  }

  const primary = ranked[0]?.concern
  const secondary = ranked[1]?.concern

  // 1) 最優先テーマの集中ケアセット
  if (primary) {
    const ex = new Set<string>()
    const a = bestFor(primary.id, ex)
    if (a) {
      ex.add(a.id)
      const b =
        (secondary && bestFor(secondary.id, ex)) ?? bestFor('gut', ex) ?? foundational(ex)
      push(
        'focus',
        `${primary.short}集中ケアセット`,
        primary,
        secondary
          ? `最も関心の高い「${primary.label}」を軸に、「${secondary.label}」もあわせてカバーする組合せです。`
          : `最も関心の高い「${primary.label}」をしっかりケアする組合せです。`,
        [a, b],
      )
    }
  }

  // 2) 毎日の健康土台セット（基本の栄養 × 最優先テーマ）
  if (primary) {
    const ex = new Set<string>()
    const base = foundational(ex)
    if (base) {
      ex.add(base.id)
      const a = bestFor(primary.id, ex)
      push(
        'base',
        '毎日の健康土台セット',
        CONCERNS.basic,
        `毎日の基本栄養をおいしく補いながら、「${primary.label}」の習慣を無理なく続けられる組合せです。`,
        [base, a],
      )
    }
  }

  // 3) 家族構成・生活習慣に応じた追加提案
  const hasKids = household.includes('kids_young') || household.includes('kids_school')
  if (hasKids) {
    push(
      'family',
      '家族で続ける習慣セット',
      CONCERNS.kids,
      'お子さまから大人まで、家族みんなで毎日続けやすい定番の組合せです。',
      [getProduct('nomu_yogurt'), getProduct('oishii_milk')],
    )
  } else if (breakfast === 'rarely' || breakfast === 'sometimes') {
    const ex = new Set<string>()
    const a = bestFor(primary?.id ?? 'basic', ex)
    if (a) ex.add(a.id)
    push(
      'morning',
      '朝の習慣チャージセット',
      primary ?? CONCERNS.basic,
      '朝食代わりや朝の一杯に。手軽に栄養と体調管理を両立できる組合せです。',
      [a, getProduct('tanpact_milk')],
    )
  }

  return combos.slice(0, 3)
}

// ---- まとめ ----

export interface RecommendationResult {
  persona: Persona
  health: HealthProfile
  recommendations: Recommendation[]
  combos: ComboSuggestion[]
}

/** ヒアリング回答から、分析・健康傾向・レコメンド・組合せをまとめて算出 */
export function getResults(answers: Answers): RecommendationResult {
  const recommendations = scoreProducts(answers)
  return {
    persona: analyze(answers),
    health: computeHealthProfile(answers),
    recommendations,
    combos: buildCombos(answers, recommendations),
  }
}
