export type Glyph =
  | 'front'
  | 'back'
  | 'corner'
  | 'light'
  | 'backlight'
  | 'macro'

export interface ShotStep {
  id: string
  title: string
  hint: string
  glyph: Glyph
}

export const SHOT_STEPS: ShotStep[] = [
  {
    id: 'front',
    title: '正面整体',
    hint: '卡牌正面朝上，单张置于深色纯色背景，卡面约占画面 80%。',
    glyph: 'front',
  },
  {
    id: 'back',
    title: '背面整体',
    hint: '翻转卡牌拍摄背面，保持相同的背景与拍摄距离。',
    glyph: 'back',
  },
  {
    id: 'corner',
    title: '四角特写',
    hint: '将左上角对准取景框焦点，边缘约占画面 1/3，逐角拍摄。',
    glyph: 'corner',
  },
  {
    id: 'light',
    title: '侧光纹理',
    hint: '用手电筒以 45° 侧光照射卡面，凸显表面划痕与压痕。',
    glyph: 'light',
  },
  {
    id: 'backlight',
    title: '对光透视',
    hint: '将卡牌对向柔和光源背光拍摄，检测厚度异常与内层损伤。',
    glyph: 'backlight',
  },
  {
    id: 'macro',
    title: '边缘微距',
    hint: '贴近拍摄任意一条长边，用于白边、泛白与缺角分析。',
    glyph: 'macro',
  },
]

export type Advice = 'fix' | 'watch' | 'avoid'

export interface RepairPlan {
  title: string
  duration: string
  tools: string[]
  steps: string[]
  risk: string
}

export interface Damage {
  id: string
  name: string
  area: string
  severity: 1 | 2 | 3
  severityLabel: string
  confidence: number
  advice: Advice
  chip: string
  repairability: number
  detail: string
  impact: string
  plan?: RepairPlan
}

export const REPORT_META = {
  id: 'CR-20261207-0842',
  time: '2026-12-07 22:47',
  model: 'DETECT v0.3',
  cardName: '喷火龙 Charizard',
  setInfo: 'Base Set · 4/102',
  rarity: 'HOLO',
  ocrConfidence: 96,
}

export const SCORE = {
  range: '6.5–7.5',
  stats: [
    { label: '表面 SURFACE', value: '7.0' },
    { label: '边角 EDGES', value: '6.0' },
    { label: '中心 CENTERING', value: '8.5' },
  ],
}

export const DAMAGES: Damage[] = [
  {
    id: 'stain',
    name: '表面污渍 / 指纹',
    area: '正面 · 右上区域',
    severity: 1,
    severityLabel: '轻度',
    confidence: 92,
    advice: 'fix',
    chip: '建议处理',
    repairability: 5,
    detail:
      '反光区域检测发现 2 处指纹状油渍，位于全息层表面，未渗透印刷层。属于最理想的可修复类型。',
    impact: '当前状态预计拉低表面分 0.5–1 分；温和清洁后通常可完全消除。',
    plan: {
      title: '温和清洁（无纺布 + 蒸馏水法）',
      duration: '约 10 分钟',
      tools: ['无纺布', '蒸馏水', '卡膜', '桌面垫板'],
      steps: [
        '洗净双手并戴上棉质手套，将卡牌平放于垫板',
        '无纺布蘸取微量蒸馏水，拧至不滴水',
        '沿单一方向轻拭污渍区域，禁止来回摩擦',
        '静置 3 分钟确认无水痕后装入卡膜',
        '拍摄「修复后」对比照，存入档案',
      ],
      risk:
        '本操作不改变卡牌材质，属于社区公认的安全养护；但力度过大仍可能产生擦拭痕，请先在普通卡上练习。',
    },
  },
  {
    id: 'scratch',
    name: '表面划痕',
    area: '正面 · 全息层',
    severity: 2,
    severityLabel: '中度',
    confidence: 78,
    advice: 'watch',
    chip: '观察',
    repairability: 2,
    detail:
      '侧光纹理分析发现 1 条长约 8mm 的浅表划痕，位于全息反光层，未伤及印刷层。',
    impact:
      '中度划痕通常将评级上限压至 7 分左右；自行打磨或抛光会造成二次损伤，不建议处理。',
  },
  {
    id: 'crease',
    name: '压痕',
    area: '背面 · 中部偏左',
    severity: 2,
    severityLabel: '中度',
    confidence: 84,
    advice: 'watch',
    chip: '观察',
    repairability: 3,
    detail:
      '形变检测发现一条未穿透的压痕，卡背纤维结构完整。深度介于「可松弛」与「不可逆」之间。',
    impact:
      '中度压痕通常将评级上限压至 6 分左右；蒸汽间接松弛可能改善观感，但存在水渍风险，建议先观望或咨询专业人士。',
  },
  {
    id: 'edge',
    name: '边缘白点 ×3',
    area: '右缘 · 上段',
    severity: 1,
    severityLabel: '轻度',
    confidence: 89,
    advice: 'avoid',
    chip: '不建议处理',
    repairability: 1,
    detail:
      '边缘像素分析发现 3 个直径 <1mm 的出厂级白点，属正常磨损/切割痕迹。',
    impact:
      '对评级影响有限（边角分 -0.5 左右）；任何补色、打磨都会被判定为改造（Altered），务必保持原样。',
  },
  {
    id: 'curl',
    name: '卷曲 / 翘边',
    area: '整体 · 纵向微卷',
    severity: 2,
    severityLabel: '中度',
    confidence: 95,
    advice: 'fix',
    chip: '建议处理',
    repairability: 4,
    detail:
      '平面度分析显示卡牌纵向卷曲约 2.1mm，全息卡典型的受潮-干燥循环形变，纤维未受损。',
    impact: '整平后品相观感显著提升；部分评级机构对轻微整平痕迹容忍度较高。',
    plan: {
      title: '湿控整平（湿度盒 + 压卡器法）',
      duration: '约 48 小时（含静置）',
      tools: ['密封盒', '湿度包（55% RH）', '压卡器 / 厚书', '无尘纸'],
      steps: [
        '将卡牌装入无尘纸封套，放入含 55% 湿度包的密封盒',
        '静置 24 小时，让纤维缓慢回潮松弛',
        '取出后放入压卡器（或两本厚书之间）均匀加压',
        '继续静置 24 小时后取出检查平面度',
        '拍摄「修复后」对比照，存入档案',
      ],
      risk:
        '湿度超过 60% 或直接接触水分会产生水渍；严禁熨斗直烫、吹风机加热，两者均可能造成不可逆变形或被判改造。',
    },
  },
  {
    id: 'water',
    name: '轻微水渍',
    area: '背面 · 下缘',
    severity: 1,
    severityLabel: '轻度',
    confidence: 71,
    advice: 'watch',
    chip: '观察',
    repairability: 2,
    detail:
      '色块异常检测发现背缘一处淡色水渍痕迹，面积约占卡面 1.2%，未发霉。',
    impact: '轻度水渍对评级影响约 -0.5 分；自行漂洗风险极高，建议仅做防潮保存并观察。',
  },
  {
    id: 'centering',
    name: '中心偏移 68/32',
    area: '正面 · 边框比例',
    severity: 2,
    severityLabel: '中度',
    confidence: 99,
    advice: 'avoid',
    chip: '不可修 · 仅影响评级',
    repairability: 0,
    detail:
      '几何测量：左右边框比例 68:32（标准容差 55:45），属出厂印刷偏移，并非后天损伤。',
    impact: '中心分上限约 8.5；这是印刷特征，任何「修正」尝试都是欺诈性改造，保持原样即可。',
  },
  {
    id: 'chip',
    name: '微缺角',
    area: '左下角',
    severity: 1,
    severityLabel: '轻度',
    confidence: 88,
    advice: 'avoid',
    chip: '不可修',
    repairability: 0,
    detail: '轮廓分析发现左下角约 0.8mm 的纤维缺损，属于不可逆物理损伤。',
    impact: '轻度缺角约拉低边角分 1 分；修剪、补角均为改造行为，保持原样。',
  },
]

export const ADVICE_STYLE: Record<Advice, { text: string; cls: string }> = {
  fix: {
    text: '建议处理',
    cls: 'border-[#F7A026] text-[#F7A026]',
  },
  watch: {
    text: '观察',
    cls: 'border-[#8b96b8] text-[#8b96b8]',
  },
  avoid: {
    text: '不建议处理',
    cls: 'border-[#d63c2a] text-[#d63c2a]',
  },
}

export const SEVERITY_COLOR: Record<1 | 2 | 3, string> = {
  1: '#46c98e',
  2: '#F7A026',
  3: '#d63c2a',
}
