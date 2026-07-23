import type { Question } from '../types'
import { CONCERN_ORDER, CONCERNS } from './concerns'

/** ヒアリングのステップ見出し */
export const STEP_LABELS = ['基本情報', '生活習慣', '健康の悩み・関心', '食習慣・ご要望'] as const

/**
 * ヒアリング設問（選択式）。
 * データ駆動なので、設問・選択肢の追加や文言変更はこのファイルで完結します。
 * ただし id はレコメンドロジック（logic/persona.ts, logic/recommend.ts）から
 * 参照しているため、変更時は合わせて確認してください。
 */
export const QUESTIONS: Question[] = [
  // ---- Step 1: 基本情報 ----
  {
    id: 'age',
    step: 0,
    title: 'お客様の年代を教えてください',
    subtitle: '年代に合わせて、おすすめの内容を調整します。',
    type: 'single',
    options: [
      { value: 'child', label: '〜12歳', icon: '🧒' },
      { value: 'teen', label: '13〜19歳', icon: '🧑' },
      { value: '20s', label: '20代', icon: '🙂' },
      { value: '30s', label: '30代', icon: '🙂' },
      { value: '40s', label: '40代', icon: '🙂' },
      { value: '50s', label: '50代', icon: '🙂' },
      { value: '60s', label: '60代', icon: '👵' },
      { value: '70plus', label: '70代以上', icon: '👴' },
    ],
  },
  {
    id: 'gender',
    step: 0,
    title: '性別を教えてください',
    subtitle: '任意項目です。回答しない場合は「回答しない」を選択してください。',
    type: 'single',
    options: [
      { value: 'female', label: '女性', icon: '♀' },
      { value: 'male', label: '男性', icon: '♂' },
      { value: 'na', label: '回答しない', icon: '—' },
    ],
  },
  {
    id: 'household',
    step: 0,
    title: '同居のご家族について教えてください',
    subtitle: 'あてはまるものをすべて選択してください。',
    type: 'multi',
    min: 0,
    options: [
      { value: 'alone', label: '一人暮らし', icon: '🧍' },
      { value: 'spouse', label: '配偶者・パートナー', icon: '💑' },
      { value: 'kids_young', label: '未就学のお子さま', icon: '👶' },
      { value: 'kids_school', label: '小学生以上のお子さま', icon: '🎒' },
      { value: 'senior', label: 'ご高齢のご家族', icon: '👴' },
    ],
  },

  // ---- Step 2: 生活習慣 ----
  {
    id: 'exercise',
    step: 1,
    title: '運動の習慣はありますか？',
    type: 'single',
    options: [
      { value: 'none', label: 'ほとんどしない', icon: '🛋️' },
      { value: 'sometimes', label: '週1〜2回程度', icon: '🚶' },
      { value: 'regular', label: '週3回以上', icon: '🏃' },
    ],
  },
  {
    id: 'sleep',
    step: 1,
    title: '睡眠の状態はいかがですか？',
    type: 'single',
    options: [
      { value: 'good', label: 'よく眠れている', icon: '😴' },
      { value: 'normal', label: 'ふつう', icon: '🙂' },
      { value: 'poor', label: '不足・眠りが浅い', icon: '🥱' },
    ],
  },
  {
    id: 'meal',
    step: 1,
    title: '食事は規則正しく摂れていますか？',
    type: 'single',
    options: [
      { value: 'regular', label: '規則正しい', icon: '🍚' },
      { value: 'irregular', label: '不規則・外食が多い', icon: '🍔' },
    ],
  },
  {
    id: 'alcohol',
    step: 1,
    title: 'お酒を飲む頻度は？',
    type: 'single',
    options: [
      { value: 'none', label: '飲まない', icon: '🚫' },
      { value: 'sometimes', label: 'ときどき', icon: '🍺' },
      { value: 'daily', label: 'ほぼ毎日', icon: '🍶' },
    ],
  },

  // ---- Step 3: 健康の悩み・関心 ----
  {
    id: 'concerns',
    step: 2,
    title: '気になっていること・関心のあることは？',
    subtitle: '複数選択できます（1つ以上）。優先度の高い順にご提案します。',
    type: 'multi',
    min: 1,
    max: 6,
    options: CONCERN_ORDER.map((id) => ({
      value: id,
      label: CONCERNS[id].label,
      icon: CONCERNS[id].icon,
      hint: CONCERNS[id].description,
    })),
  },

  // ---- Step 4: 食習慣・ご要望 ----
  {
    id: 'dairy',
    step: 3,
    title: '牛乳・ヨーグルトなど乳製品を摂る頻度は？',
    type: 'single',
    options: [
      { value: 'daily', label: 'ほぼ毎日', icon: '🥛' },
      { value: 'sometimes', label: 'ときどき', icon: '🧀' },
      { value: 'rarely', label: 'あまり摂らない', icon: '🚫' },
    ],
  },
  {
    id: 'breakfast',
    step: 3,
    title: '朝食は召し上がりますか？',
    type: 'single',
    options: [
      { value: 'daily', label: '毎日食べる', icon: '🍳' },
      { value: 'sometimes', label: '抜くことがある', icon: '⏰' },
      { value: 'rarely', label: 'ほとんど食べない', icon: '🚫' },
    ],
  },
  {
    id: 'priority',
    step: 3,
    title: '商品選びで重視したいことは？',
    subtitle: 'ご提案の並びや組合せの参考にします。',
    type: 'single',
    options: [
      { value: 'value', label: 'コスパ・続けやすさ', icon: '💰' },
      { value: 'standard', label: 'バランス重視', icon: '⚖️' },
      { value: 'premium', label: '目的・効果を重視', icon: '🎯' },
    ],
  },
]

/** ステップ番号ごとに設問を取得 */
export const questionsByStep = (step: number): Question[] =>
  QUESTIONS.filter((q) => q.step === step)

export const TOTAL_STEPS = STEP_LABELS.length
