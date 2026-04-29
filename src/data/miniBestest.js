// Mini-BESTest - 14項目
// Franchignoni F, et al. 2010
// 各項目0-2点、合計0-28点
// ⚠️ TODO: 原著確認 - 評価基準の文言は要確認

export const miniBestest = {
  id: "miniBestest",
  title: "Mini-BESTest",
  fullName: "Mini Balance Evaluation Systems Test",
  description: "動的バランスを4セクションで評価。各項目0(重度障害)〜2(正常)。",
  scoreRange: { min: 0, max: 28 },
  interpretation: [
    { threshold: 20, direction: "below", label: "転倒リスク域 (≤20)", tone: "warn", note: "PD転倒予測カットオフ (Duncan 2013)" },
  ],
  sections: [
    { name: "Anticipatory (予期的姿勢制御)", items: [1, 2, 3] },
    { name: "Reactive Postural Control (反応的姿勢制御)", items: [4, 5, 6] },
    { name: "Sensory Orientation (感覚定位)", items: [7, 8, 9] },
    { name: "Dynamic Gait (動的歩行)", items: [10, 11, 12, 13, 14] },
  ],
  items: [
    {
      no: 1,
      section: "Anticipatory",
      question: "Sit to Stand（座位から立位）",
      instruction: "腕を組んで立ち上がる",
      options: [
        { value: 2, label: "正常: 手を使わず安定して立ち上がれる" },
        { value: 1, label: "中等度: 手を使う、または2回試行が必要" },
        { value: 0, label: "重度: 介助なしには立ち上がれない" },
      ],
    },
    {
      no: 2,
      section: "Anticipatory",
      question: "Rise to Toes（つま先立ち）",
      instruction: "両足のつま先で3秒間立つ",
      options: [
        { value: 2, label: "正常: 安定して3秒つま先立ち、最大の高さ" },
        { value: 1, label: "中等度: かかとが上がるが完全な高さでない、3秒未満" },
        { value: 0, label: "重度: 3秒つま先立ちできない" },
      ],
    },
    {
      no: 3,
      section: "Anticipatory",
      question: "Stand on One Leg（片脚立位）",
      instruction: "片足で立ち、左右で記録（短い方を採用）",
      options: [
        { value: 2, label: "正常: 20秒以上安定して保持" },
        { value: 1, label: "中等度: 10-19秒保持" },
        { value: 0, label: "重度: 10秒未満" },
      ],
    },
    {
      no: 4,
      section: "Reactive",
      question: "Compensatory Stepping - Forward（前方への代償ステップ）",
      instruction: "後ろから前方に押し出された時の反応",
      options: [
        { value: 2, label: "正常: 1歩で安定して回復" },
        { value: 1, label: "中等度: 複数歩で回復" },
        { value: 0, label: "重度: 介助が必要、転倒する" },
      ],
    },
    {
      no: 5,
      section: "Reactive",
      question: "Compensatory Stepping - Backward（後方への代償ステップ）",
      instruction: "前から後方に押された時の反応",
      options: [
        { value: 2, label: "正常: 1歩で安定して回復" },
        { value: 1, label: "中等度: 複数歩で回復" },
        { value: 0, label: "重度: 介助が必要、転倒する" },
      ],
    },
    {
      no: 6,
      section: "Reactive",
      question: "Compensatory Stepping - Lateral（側方への代償ステップ）",
      instruction: "側方に押された時の反応",
      options: [
        { value: 2, label: "正常: 交差ステップまたは側方ステップで回復" },
        { value: 1, label: "中等度: 複数歩で回復" },
        { value: 0, label: "重度: 介助または転倒" },
      ],
    },
    {
      no: 7,
      section: "Sensory",
      question: "Stance - Eyes Open, Firm Surface（開眼・硬い面）",
      instruction: "両足を揃えて30秒立位",
      options: [
        { value: 2, label: "正常: 30秒安定" },
        { value: 1, label: "中等度: 30秒立てるが動揺あり" },
        { value: 0, label: "重度: 30秒立てない" },
      ],
    },
    {
      no: 8,
      section: "Sensory",
      question: "Stance - Eyes Closed, Foam Surface（閉眼・フォーム）",
      instruction: "フォーム上で閉眼30秒立位",
      options: [
        { value: 2, label: "正常: 30秒安定" },
        { value: 1, label: "中等度: 30秒立てるが動揺あり" },
        { value: 0, label: "重度: 30秒立てない" },
      ],
    },
    {
      no: 9,
      section: "Sensory",
      question: "Incline - Eyes Closed（傾斜面・閉眼）",
      instruction: "傾斜板で閉眼30秒立位",
      options: [
        { value: 2, label: "正常: 30秒安定、垂直に立つ" },
        { value: 1, label: "中等度: 30秒立てるが傾く" },
        { value: 0, label: "重度: 30秒立てない" },
      ],
    },
    {
      no: 10,
      section: "Gait",
      question: "Change in Gait Speed（歩行速度の変化）",
      instruction: "通常→速い→通常の歩行",
      options: [
        { value: 2, label: "正常: 速度を有意に変えられバランス保持" },
        { value: 1, label: "中等度: 速度変化はわずか、バランス保持" },
        { value: 0, label: "重度: 速度を変えられない、または介助が必要" },
      ],
    },
    {
      no: 11,
      section: "Gait",
      question: "Walk with Head Turns - Horizontal（歩行中の水平頭部回転）",
      instruction: "歩行しながら頭を左右に回す",
      options: [
        { value: 2, label: "正常: バランスや速度を変えず頭部回転" },
        { value: 1, label: "中等度: 速度低下またはバランスやや崩れ" },
        { value: 0, label: "重度: 介助または頭部を回せない" },
      ],
    },
    {
      no: 12,
      section: "Gait",
      question: "Walk with Pivot Turns（ピボットターン）",
      instruction: "歩行中に180度方向転換",
      options: [
        { value: 2, label: "正常: 3歩以下で安定して回転" },
        { value: 1, label: "中等度: 4歩以上、または不安定" },
        { value: 0, label: "重度: 安全に回転できない、介助" },
      ],
    },
    {
      no: 13,
      section: "Gait",
      question: "Step Over Obstacles（障害物またぎ）",
      instruction: "歩行中に障害物（箱など）をまたぐ",
      options: [
        { value: 2, label: "正常: 速度を変えずまたげる" },
        { value: 1, label: "中等度: 速度低下、またはわずかに不安定" },
        { value: 0, label: "重度: またげない、介助が必要" },
      ],
    },
    {
      no: 14,
      section: "Gait",
      question: "Timed Up and Go with Dual Task（TUG dual task）",
      instruction: "TUGを実施しながら逆カウント（3刻みで引く）",
      options: [
        { value: 2, label: "正常: TUG時間が10%未満の延長" },
        { value: 1, label: "中等度: TUG時間が10%以上延長、または認知課題でエラー" },
        { value: 0, label: "重度: 認知課題が続けられない、または安全でない" },
      ],
    },
  ],
};
