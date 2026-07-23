import type { Concern, ConcernId } from '../types'

/**
 * 健康の悩み・関心カテゴリのマスタ。
 * ヒアリング・分析・レコメンドの各画面で共通利用する。
 */
export const CONCERNS: Record<ConcernId, Concern> = {
  immunity: {
    id: 'immunity',
    label: '免疫・体調管理',
    short: '免疫ケア',
    icon: '🛡️',
    color: '#e4572e',
    description: '季節の変わり目や日々の体調をサポートし、コンディションを整えたい方に。',
  },
  gut: {
    id: 'gut',
    label: '腸内環境・お通じ',
    short: '腸活',
    icon: '🌱',
    color: '#3a9d5d',
    description: '毎日のスッキリや腸内環境のバランスを意識したい方に。',
  },
  stomach: {
    id: 'stomach',
    label: '胃の健康',
    short: '胃ケア',
    icon: '🫧',
    color: '#2f8fbf',
    description: '胃の調子や不快感が気になる方、胃をいたわりたい方に。',
  },
  uric_acid: {
    id: 'uric_acid',
    label: '尿酸値・プリン体',
    short: '尿酸ケア',
    icon: '🧪',
    color: '#7a5cc0',
    description: '健康診断の数値や食生活でプリン体が気になる方に。',
  },
  calcium: {
    id: 'calcium',
    label: '骨・カルシウム',
    short: '骨ケア',
    icon: '🦴',
    color: '#c9962b',
    description: '骨の健康やカルシウム不足が気になる方、成長期・シニア世代に。',
  },
  protein: {
    id: 'protein',
    label: 'たんぱく質・筋力',
    short: 'たんぱく質',
    icon: '💪',
    color: '#d1495b',
    description: '運動習慣やからだづくり、日々のたんぱく質補給を意識する方に。',
  },
  senior_nutrition: {
    id: 'senior_nutrition',
    label: 'シニアの栄養補給',
    short: 'シニア栄養',
    icon: '🍵',
    color: '#b3702a',
    description: '食が細くなった方や、手軽にバランス良く栄養を摂りたいシニア世代に。',
  },
  kids: {
    id: 'kids',
    label: 'こどもの成長',
    short: 'こども',
    icon: '🧒',
    color: '#f0a202',
    description: '成長期のお子さまの栄養サポートや、毎日の習慣づくりに。',
  },
  beauty: {
    id: 'beauty',
    label: '美容・肌の調子',
    short: '美容',
    icon: '✨',
    color: '#d16ba5',
    description: '内側からのコンディションづくりや、毎日の習慣で美容を意識する方に。',
  },
  sleep: {
    id: 'sleep',
    label: '睡眠・ストレス',
    short: '睡眠',
    icon: '🌙',
    color: '#4a5b9e',
    description: '睡眠の質や日々の緊張・ストレスが気になる方に。',
  },
  diet: {
    id: 'diet',
    label: '体重・脂肪ケア',
    short: '脂肪ケア',
    icon: '⚖️',
    color: '#26a69a',
    description: '体重や脂肪、糖の吸収が気になる方、すっきりを目指したい方に。',
  },
  basic: {
    id: 'basic',
    label: '基本の栄養バランス',
    short: '基本栄養',
    icon: '🥛',
    color: '#5b7db1',
    description: '毎日の食事に不足しがちな栄養を、おいしく手軽に補いたい方に。',
  },
}

/** 表示順（ヒアリングのチェックリスト等で使用） */
export const CONCERN_ORDER: ConcernId[] = [
  'immunity',
  'gut',
  'stomach',
  'uric_acid',
  'calcium',
  'protein',
  'senior_nutrition',
  'kids',
  'beauty',
  'sleep',
  'diet',
  'basic',
]

export const concernList = (): Concern[] => CONCERN_ORDER.map((id) => CONCERNS[id])
