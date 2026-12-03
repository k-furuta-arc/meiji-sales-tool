// =============================================================
//  ドメインモデル型定義
//  「明治の宅配」商品レコメンド営業支援ツール
// =============================================================

/** 健康の悩み・関心カテゴリ */
export type ConcernId =
  | 'immunity' // 免疫・体調管理
  | 'gut' // 腸内環境・お通じ
  | 'stomach' // 胃の健康
  | 'uric_acid' // 尿酸値・プリン体
  | 'calcium' // 骨・カルシウム
  | 'protein' // たんぱく質・筋力
  | 'senior_nutrition' // シニアの栄養補給
  | 'kids' // こどもの成長
  | 'beauty' // 美容・肌の調子
  | 'sleep' // 睡眠・ストレス
  | 'diet' // 体重・脂肪ケア
  | 'basic' // 基本の栄養バランス

/** 年代区分 */
export type AgeBand =
  | 'child' // 〜12歳
  | 'teen' // 13〜19歳
  | '20s'
  | '30s'
  | '40s'
  | '50s'
  | '60s'
  | '70plus'

/** 悩み・関心カテゴリのメタ情報 */
export interface Concern {
  id: ConcernId
  label: string
  short: string
  icon: string
  color: string
  description: string
}

// ---- ヒアリング（設問）----

export interface QuestionOption {
  value: string
  label: string
  icon?: string
  hint?: string
}

export interface Question {
  id: string
  step: number
  title: string
  subtitle?: string
  type: 'single' | 'multi'
  options: QuestionOption[]
  /** 複数選択時の最小選択数 */
  min?: number
  /** 複数選択時の最大選択数（未指定は無制限） */
  max?: number
}

/** ヒアリング回答（設問id -> 値） */
export type Answers = Record<string, string | string[]>

// ---- 商品 ----

export type PackageType =
  | 'drink_bottle' // 乳酸菌飲料などの小型ボトル
  | 'yogurt_cup' // カップヨーグルト
  | 'milk_carton' // 牛乳パック
  | 'pouch' // 栄養調整食品などのパウチ／紙容器
  | 'powder_can' // 粉ミルクなどの缶
  | 'protein_bottle' // たんぱく質系ドリンク

export interface NutritionHighlight {
  label: string
  value: string
}

export interface Product {
  id: string
  name: string
  /** ブランドライン（例：明治プロビオヨーグルト） */
  line?: string
  /** 商品カテゴリ（例：乳酸菌飲料 / ヨーグルト / 牛乳 / 栄養補助食品） */
  category: string
  packageType: PackageType
  /** イラスト・アクセントに使うブランドカラー */
  color: string
  volume: string
  /** 参考価格（円・税込）※サンプル値 */
  price: number
  unit: string
  catchcopy: string
  description: string
  features: string[]
  nutrition: NutritionHighlight[]
  /** 悩みカテゴリごとの関連度（0〜5） */
  concernScores: Partial<Record<ConcernId, number>>
  /** 相性の良い年代（空配列は全年代向け） */
  ageFit: AgeBand[]
  /** 表示区分（機能性表示食品 / 特定保健用食品 など）※要公式確認 */
  claimType?: string
  claimNote?: string
  badge?: string
  /**
   * 実商品画像のURL または ローカルパス（例: '/products/r1.png'）。
   * 指定すると <img> として表示され、未指定・読込失敗時はSVGイラストにフォールバック。
   * 一元管理する場合は src/data/productImages.ts を利用。
   */
  image?: string
}

// ---- 健康・生活習慣プロファイル（レーダーチャート用） ----

export type HealthAxisId =
  | 'immunity'
  | 'gut'
  | 'nutrition'
  | 'protein'
  | 'vitality'
  | 'sleep'

export interface HealthAxis {
  id: HealthAxisId
  label: string
  short: string
  /** 0〜100（高いほど良好・充実） */
  score: number
  color: string
  /** 所見の一言コメント */
  note: string
}

export interface HealthProfile {
  axes: HealthAxis[]
  /** 総合スコア（0〜100） */
  overall: number
  /** 最も伸びしろのある軸（サポート余地） */
  focus: HealthAxis
}

// ---- レコメンド結果 ----

export interface Recommendation {
  product: Product
  /** マッチ度（0〜100） */
  score: number
  matchedConcerns: ConcernId[]
  reasons: string[]
}

export interface ComboSuggestion {
  id: string
  title: string
  theme: string
  concern: ConcernId
  description: string
  productIds: string[]
  totalPrice: number
}

// ---- パーソナル分析 ----

export interface WeightedConcern {
  concern: Concern
  /** 0〜1 に正規化したニーズの強さ */
  weight: number
}

export interface Persona {
  title: string
  emoji: string
  summary: string
  topConcerns: WeightedConcern[]
  lifestyleNotes: string[]
}

// ---- お申込み ----

export interface OrderItem {
  productId: string
  quantity: number
}

export interface CustomerInfo {
  name: string
  kana: string
  postalCode: string
  address: string
  phone: string
  email: string
  deliveryDay: string
  startDate: string
  note: string
}
