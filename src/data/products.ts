import type { Product } from '../types'

/**
 * =====================================================================
 *  商品マスタ（サンプルデータ）
 * ---------------------------------------------------------------------
 *  ⚠️ 注意:
 *  ここに含まれる商品名は「明治の宅配」で広く知られている代表的な
 *  ラインナップを参考にした *サンプル* です。価格・容量・栄養成分・
 *  機能性表示（claimType / claimNote）は説明用のダミー値であり、
 *  実運用前に必ず公式の最新情報へ差し替えてください。
 *  concernScores は各悩みカテゴリとの関連度（0〜5）で、レコメンドの
 *  スコアリングに使用します。
 * =====================================================================
 */
export const PRODUCTS: Product[] = [
  {
    id: 'r1_drink',
    name: '明治プロビオヨーグルトR-1 ドリンクタイプEX（宅配専用）',
    line: '明治プロビオヨーグルト',
    category: '乳酸菌飲料',
    packageType: 'drink_bottle',
    color: '#e60027',
    volume: '112g',
    price: 143,
    unit: '1本',
    catchcopy: '毎日の体調管理に、続けやすい一本。',
    description:
      '明治独自の「1073R-1乳酸菌」を使用したドリンクタイプのヨーグルト。忙しい朝でも手軽に続けられ、日々のコンディション管理を意識する方の定番です。',
    features: [
      '1073R-1乳酸菌を使用',
      '飲みきりサイズで毎日続けやすい',
      '朝食やあと一品の習慣づくりに',
    ],
    nutrition: [
      { label: 'エネルギー', value: '76kcal' },
      { label: 'たんぱく質', value: '3.9g' },
    ],
    concernScores: { immunity: 5, basic: 2, gut: 2 },
    ageFit: [],
    claimType: '機能性表示食品',
    claimNote: '※表示区分・届出内容は公式情報をご確認ください。',
    badge: '定番人気',
  },
  {
    id: 'r1_light',
    name: '明治プロビオヨーグルトR-1 ドリンクタイプ 低糖・低カロリー',
    line: '明治プロビオヨーグルト',
    category: '乳酸菌飲料',
    packageType: 'drink_bottle',
    color: '#b3001b',
    volume: '112g',
    price: 143,
    unit: '1本',
    catchcopy: '体調管理も、甘さ・カロリーも気になる方へ。',
    description:
      'R-1乳酸菌はそのままに、糖分とカロリーを抑えたタイプ。体重や糖分が気になる方でも、体調管理の習慣を無理なく続けられます。',
    features: [
      '1073R-1乳酸菌を使用',
      '低糖・低カロリー',
      '甘さや糖分が気になる方の毎日ケアに',
    ],
    nutrition: [
      { label: 'エネルギー', value: '48kcal' },
      { label: 'たんぱく質', value: '4.0g' },
    ],
    concernScores: { immunity: 5, diet: 3, basic: 2 },
    ageFit: ['40s', '50s', '60s', '70plus'],
    claimType: '機能性表示食品',
    claimNote: '※表示区分・届出内容は公式情報をご確認ください。',
  },
  {
    id: 'lg21_drink',
    name: '明治プロビオヨーグルトLG21 ドリンクタイプEX（宅配専用）',
    line: '明治プロビオヨーグルト',
    category: '乳酸菌飲料',
    packageType: 'drink_bottle',
    color: '#2f8fbf',
    volume: '112g',
    price: 143,
    unit: '1本',
    catchcopy: '胃の健康を意識する方の、毎日の習慣に。',
    description:
      '「LG21乳酸菌」を使用したドリンクタイプ。胃の調子や不快感が気になる方が、日々のケア習慣として選ばれています。',
    features: [
      'LG21乳酸菌を使用',
      '胃の健康を意識した毎日の一本',
      'まろやかで飲みやすい味わい',
    ],
    nutrition: [
      { label: 'エネルギー', value: '79kcal' },
      { label: 'たんぱく質', value: '3.6g' },
    ],
    concernScores: { stomach: 5, gut: 2, basic: 1 },
    ageFit: ['40s', '50s', '60s', '70plus'],
    badge: '胃ケアの定番',
  },
  {
    id: 'pa3_drink',
    name: '明治プロビオヨーグルトPA-3 ドリンクタイプ',
    line: '明治プロビオヨーグルト',
    category: '乳酸菌飲料',
    packageType: 'drink_bottle',
    color: '#6a4fb3',
    volume: '112g',
    price: 143,
    unit: '1本',
    catchcopy: 'プリン体・尿酸値が気になる方の新習慣。',
    description:
      '「PA-3乳酸菌」を使用したドリンクタイプ。健康診断の数値やプリン体を含む食生活が気になる方の毎日のケアに。',
    features: [
      'PA-3乳酸菌を使用',
      'プリン体・尿酸値を意識する方に',
      '食生活のバランスづくりの一助に',
    ],
    nutrition: [
      { label: 'エネルギー', value: '84kcal' },
      { label: 'たんぱく質', value: '3.7g' },
    ],
    concernScores: { uric_acid: 5, basic: 1 },
    ageFit: ['40s', '50s', '60s', '70plus'],
  },
  {
    id: 'bulgaria_lb81',
    name: '明治ブルガリアヨーグルトLB81 プレーン',
    line: '明治ブルガリアヨーグルト',
    category: 'ヨーグルト',
    packageType: 'yogurt_cup',
    color: '#0b5aa2',
    volume: '400g',
    price: 268,
    unit: '1個',
    catchcopy: '毎日の腸活に、ロングセラーのおいしさ。',
    description:
      '「LB81乳酸菌」を使用した、まろやかな酸味のプレーンヨーグルト。腸内環境を意識する毎日の食習慣づくりに、家族みんなで続けやすい大容量タイプ。',
    features: [
      'LB81乳酸菌を使用',
      '腸内環境を意識した毎日の腸活に',
      '家族で使いやすい400gタイプ',
    ],
    nutrition: [
      { label: 'カルシウム', value: '109mg / 100g' },
      { label: 'たんぱく質', value: '3.4g / 100g' },
    ],
    concernScores: { gut: 5, basic: 3, calcium: 2, protein: 1 },
    ageFit: [],
    claimType: '特定保健用食品（トクホ）',
    claimNote: '※表示区分は公式情報をご確認ください。',
    badge: 'ロングセラー',
  },
  {
    id: 'lactoferrin',
    name: '明治ラクトフェリンヨーグルト',
    line: '明治ラクトフェリン',
    category: 'ヨーグルト',
    packageType: 'yogurt_cup',
    color: '#d0576b',
    volume: '112g',
    price: 210,
    unit: '1個',
    catchcopy: '宅配限定。ラクトフェリン習慣を毎日に。',
    description:
      '母乳などにも含まれる成分「ラクトフェリン」を配合した宅配限定のヨーグルト。日々の体調管理や腸内環境、コンディションづくりを意識する方に選ばれています。',
    features: [
      'ラクトフェリンを配合',
      '宅配チャネル限定商品',
      '体調・腸内環境・コンディション習慣に',
    ],
    nutrition: [
      { label: 'エネルギー', value: '82kcal' },
      { label: 'たんぱく質', value: '4.1g' },
    ],
    concernScores: { immunity: 4, gut: 4, beauty: 3, basic: 1 },
    ageFit: [],
    badge: '宅配限定',
  },
  {
    id: 'oishii_milk',
    name: '明治おいしい牛乳',
    category: '牛乳',
    packageType: 'milk_carton',
    color: '#e60027',
    volume: '900ml',
    price: 331,
    unit: '1本',
    catchcopy: '毎日の食卓に、飲みやすいおいしさを。',
    description:
      '素材本来のおいしさにこだわった牛乳。カルシウムやたんぱく質など、毎日の食事に不足しがちな基本の栄養を、家族みんなでおいしく補えます。',
    features: [
      'カルシウム・たんぱく質を手軽に補給',
      'クセが少なく飲みやすい味わい',
      '料理・コーヒー・そのままでも',
    ],
    nutrition: [
      { label: 'カルシウム', value: '227mg / 200ml' },
      { label: 'たんぱく質', value: '6.8g / 200ml' },
    ],
    concernScores: { basic: 5, calcium: 5, protein: 3, kids: 3, sleep: 2 },
    ageFit: [],
    badge: '家族の定番',
  },
  {
    id: 'tanpact_milk',
    name: '明治TANPACT ミルクテイスト',
    line: '明治TANPACT',
    category: '栄養補助飲料',
    packageType: 'protein_bottle',
    color: '#1f6fb2',
    volume: '200ml',
    price: 160,
    unit: '1本',
    catchcopy: '不足しがちなたんぱく質を、手軽にプラス。',
    description:
      '乳たんぱくを手軽に補給できるドリンク。運動習慣のある方や、朝食・間食でたんぱく質を意識したい方の毎日をサポートします。',
    features: [
      '乳たんぱくを手軽に補給',
      'すっきり飲みやすいミルクテイスト',
      '運動後や朝のたんぱく質チャージに',
    ],
    nutrition: [
      { label: 'たんぱく質', value: '10.0g' },
      { label: 'カルシウム', value: '225mg' },
    ],
    concernScores: { protein: 5, basic: 3, calcium: 2 },
    ageFit: ['20s', '30s', '40s', '50s'],
  },
  {
    id: 'greek',
    name: '明治 THE GREEK YOGURT プレーン',
    line: '明治 THE GREEK YOGURT',
    category: 'ヨーグルト',
    packageType: 'yogurt_cup',
    color: '#2b6cb0',
    volume: '100g',
    price: 149,
    unit: '1個',
    catchcopy: '高たんぱく・水切り製法の濃密ギリシャヨーグルト。',
    description:
      '水切り製法で濃厚な口あたりに仕上げた高たんぱく・脂肪0（ゼロ）のギリシャヨーグルト。たんぱく質を摂りたい方や、脂肪・カロリーが気になる方に。',
    features: [
      '高たんぱく・脂肪0（ゼロ）',
      '濃密でしっかり満足感',
      'たんぱく質補給・脂肪ケアの両立に',
    ],
    nutrition: [
      { label: 'たんぱく質', value: '9.9g' },
      { label: '脂質', value: '0g' },
    ],
    concernScores: { protein: 5, diet: 4, beauty: 2, gut: 2, basic: 1 },
    ageFit: ['20s', '30s', '40s', '50s'],
  },
  {
    id: 'meibalance',
    name: '明治メイバランス Mini カップ',
    line: '明治メイバランス',
    category: '栄養補助食品',
    packageType: 'pouch',
    color: '#9c6b3f',
    volume: '125ml',
    price: 226,
    unit: '1本',
    catchcopy: '少量でしっかり、バランス栄養を手軽に。',
    description:
      '少量で効率よくエネルギーとたんぱく質、ビタミン・ミネラルなどをバランス良く補える栄養調整食品。食が細くなった方や、シニア世代の栄養補給に。',
    features: [
      '少量200kcalでバランス栄養',
      'たんぱく質・ビタミン・ミネラルを配合',
      '豊富なフレーバーで飽きずに続けやすい',
    ],
    nutrition: [
      { label: 'エネルギー', value: '200kcal' },
      { label: 'たんぱく質', value: '7.5g' },
    ],
    concernScores: { senior_nutrition: 5, basic: 4, protein: 3, calcium: 2, sleep: 1 },
    ageFit: ['60s', '70plus'],
    badge: 'シニアに人気',
  },
  {
    id: 'nomu_yogurt',
    name: '明治ブルガリアのむヨーグルトLB81',
    line: '明治ブルガリアヨーグルト',
    category: '乳酸菌飲料',
    packageType: 'drink_bottle',
    color: '#0b5aa2',
    volume: '120g',
    price: 130,
    unit: '1本',
    catchcopy: '子どもから大人まで、家族の腸活習慣に。',
    description:
      'まろやかで飲みやすいのむヨーグルト。お子さまから大人まで、毎日の腸活やカルシウム補給の習慣づくりに家族で楽しめます。',
    features: [
      'まろやかで飲みやすい味わい',
      'お子さまの毎日の習慣づくりに',
      '腸活・カルシウム補給を家族で',
    ],
    nutrition: [
      { label: 'カルシウム', value: '140mg' },
      { label: 'たんぱく質', value: '3.4g' },
    ],
    concernScores: { kids: 4, gut: 4, calcium: 3, basic: 2 },
    ageFit: ['child', 'teen'],
  },
  {
    id: 'amino_collagen',
    name: '明治アミノコラーゲン パウダー',
    line: '明治アミノコラーゲン',
    category: '美容サポート食品',
    packageType: 'powder_can',
    color: '#e08aad',
    volume: '約28日分',
    price: 1620,
    unit: '1個',
    catchcopy: '内側からの美容習慣を、毎日の一杯に。',
    description:
      'コラーゲンを手軽に摂れる溶かして飲む粉末タイプ。飲み物やヨーグルトに混ぜて、内側からのコンディションづくりを続けたい方に。',
    features: [
      'コラーゲンを手軽に補給',
      '飲み物・料理に混ぜやすい粉末タイプ',
      '毎日の美容・コンディション習慣に',
    ],
    nutrition: [
      { label: '1日目安', value: 'スプーン約7g' },
      { label: 'コラーゲン', value: '配合' },
    ],
    concernScores: { beauty: 5, basic: 1 },
    ageFit: ['20s', '30s', '40s', '50s'],
  },
]

/** id -> Product の索引 */
export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p]),
)

export const getProduct = (id: string): Product | undefined => PRODUCT_MAP[id]
