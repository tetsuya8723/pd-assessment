// FIM (Functional Independence Measure)
// 18項目、各1-7点、合計18-126点
// 運動項目13項目(13-91点)、認知項目5項目(5-35点)
// ⚠️ TODO: 原著確認 - 評価基準の文言は要確認

const standardFimOptions = [
  { value: 7, label: "7 - 完全自立（時間内に安全に）" },
  { value: 6, label: "6 - 修正自立（補助具使用、時間延長など）" },
  { value: 5, label: "5 - 監視・準備（口頭指示、準備のみ）" },
  { value: 4, label: "4 - 最小介助（75%以上自分で）" },
  { value: 3, label: "3 - 中等度介助（50-74%自分で）" },
  { value: 2, label: "2 - 最大介助（25-49%自分で）" },
  { value: 1, label: "1 - 全介助（25%未満自分で）" },
];

export const fim = {
  id: "fim",
  title: "FIM",
  fullName: "Functional Independence Measure",
  description: "18項目で日常生活の自立度を評価。各項目1-7点。",
  scoreRange: { min: 18, max: 126 },
  scoringNote: "運動項目(13-91点) + 認知項目(5-35点)",
  sections: [
    { name: "セルフケア (運動)", items: [1, 2, 3, 4, 5, 6] },
    { name: "排泄コントロール (運動)", items: [7, 8] },
    { name: "移乗 (運動)", items: [9, 10, 11] },
    { name: "移動 (運動)", items: [12, 13] },
    { name: "コミュニケーション (認知)", items: [14, 15] },
    { name: "社会的認知 (認知)", items: [16, 17, 18] },
  ],
  items: [
    { no: 1, section: "セルフケア", question: "食事", instruction: "咀嚼・嚥下を含む摂食動作", options: standardFimOptions },
    { no: 2, section: "セルフケア", question: "整容", instruction: "口腔ケア・整髪・手洗い・洗顔・ひげそり/化粧", options: standardFimOptions },
    { no: 3, section: "セルフケア", question: "清拭（入浴）", instruction: "首から下を洗う動作", options: standardFimOptions },
    { no: 4, section: "セルフケア", question: "更衣（上半身）", instruction: "腰より上の衣服の着脱", options: standardFimOptions },
    { no: 5, section: "セルフケア", question: "更衣（下半身）", instruction: "腰より下の衣服・下着・靴下・靴の着脱", options: standardFimOptions },
    { no: 6, section: "セルフケア", question: "トイレ動作", instruction: "衣服の上げ下ろし、清拭、生理用品/ストーマの管理", options: standardFimOptions },
    { no: 7, section: "排泄", question: "排尿管理", instruction: "失禁の頻度・補助具の使用", options: standardFimOptions },
    { no: 8, section: "排泄", question: "排便管理", instruction: "失禁の頻度・補助具の使用", options: standardFimOptions },
    { no: 9, section: "移乗", question: "ベッド・椅子・車椅子間の移乗", instruction: "立ち上がり・回転・着座を含む", options: standardFimOptions },
    { no: 10, section: "移乗", question: "トイレ移乗", instruction: "便器への移乗", options: standardFimOptions },
    { no: 11, section: "移乗", question: "浴槽・シャワー移乗", instruction: "浴槽またはシャワーブースへの移乗", options: standardFimOptions },
    { no: 12, section: "移動", question: "歩行・車椅子", instruction: "屋内50m。歩行か車椅子か選択して評価", options: standardFimOptions },
    { no: 13, section: "移動", question: "階段", instruction: "12-14段の階段昇降", options: standardFimOptions },
    { no: 14, section: "コミュニケーション", question: "理解", instruction: "聴覚的または視覚的理解", options: standardFimOptions },
    { no: 15, section: "コミュニケーション", question: "表出", instruction: "音声的または非音声的表出", options: standardFimOptions },
    { no: 16, section: "社会的認知", question: "社会的交流", instruction: "他者と適切に関われるか", options: standardFimOptions },
    { no: 17, section: "社会的認知", question: "問題解決", instruction: "日常的な問題に対する判断・解決", options: standardFimOptions },
    { no: 18, section: "社会的認知", question: "記憶", instruction: "日常生活に必要な記憶（人・場所・予定）", options: standardFimOptions },
  ],
};
