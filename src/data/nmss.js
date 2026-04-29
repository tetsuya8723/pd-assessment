// NMSS (Non-Motor Symptoms Scale)
// Chaudhuri KR, et al. 2007
// 30項目を9ドメインに分類
// 各項目: 頻度(0-4) × 重症度(0-3) = 0-12点
// 合計0-360点
// ⚠️ TODO: 原著確認 - 項目文・ドメイン分類は要確認

const frequencyOptions = [
  { value: 0, label: "なし" },
  { value: 1, label: "まれに（週1回未満）" },
  { value: 2, label: "ときどき（週1-3回）" },
  { value: 3, label: "頻繁に（週4回以上、毎日ではない）" },
  { value: 4, label: "とても頻繁・常に（毎日）" },
];

const severityOptions = [
  { value: 0, label: "なし" },
  { value: 1, label: "軽度（症状はあるが日常生活に影響少）" },
  { value: 2, label: "中等度（日常生活に影響あり）" },
  { value: 3, label: "重度（日常生活に著明な影響）" },
];

export const nmss = {
  id: "nmss",
  title: "NMSS",
  fullName: "Non-Motor Symptoms Scale",
  description: "PDの非運動症状を9ドメイン30項目で評価。各項目で頻度×重症度を回答。",
  scoreRange: { min: 0, max: 360 },
  scoringNote: "各項目: 頻度(0-4) × 重症度(0-3) = 0-12点、合計最大360点",
  questionType: "frequency_severity", // 特殊型: 各項目で2つの選択肢を出す
  frequencyOptions,
  severityOptions,
  interpretation: [
    { threshold: 40, direction: "above", label: "中等度以上の負荷 (≥40)", tone: "warn" },
  ],
  domains: [
    { name: "1. 心血管系", items: [1, 2] },
    { name: "2. 睡眠/疲労", items: [3, 4, 5, 6, 7] },
    { name: "3. 気分/認知", items: [8, 9, 10, 11, 12, 13] },
    { name: "4. 知覚問題/幻覚", items: [14, 15, 16] },
    { name: "5. 注意/記憶", items: [17, 18, 19] },
    { name: "6. 消化器症状", items: [20, 21, 22] },
    { name: "7. 排尿症状", items: [23, 24, 25] },
    { name: "8. 性機能", items: [26, 27] },
    { name: "9. その他", items: [28, 29, 30] },
  ],
  items: [
    { no: 1, domain: "心血管系", question: "立ち上がった時にめまい、ふらつき、または失神感を感じる" },
    { no: 2, domain: "心血管系", question: "立ち上がった時、長く立っている時、座位でも転倒する" },
    { no: 3, domain: "睡眠/疲労", question: "日中、活動中に居眠りしてしまう（例：会話中、食事中、TV視聴中）" },
    { no: 4, domain: "睡眠/疲労", question: "日中の疲労（疲れやすさ）またはエネルギー不足" },
    { no: 5, domain: "睡眠/疲労", question: "夜間の入眠困難または再入眠困難" },
    { no: 6, domain: "睡眠/疲労", question: "夜間の落ち着きのなさ、脚の動き、けいれん" },
    { no: 7, domain: "睡眠/疲労", question: "夢の中で殴る・蹴るなど激しく動く（REM睡眠行動障害）" },
    { no: 8, domain: "気分/認知", question: "興味の喪失（活動・人・趣味）" },
    { no: 9, domain: "気分/認知", question: "新しいことをする意欲・関心の喪失" },
    { no: 10, domain: "気分/認知", question: "悲しい・憂うつ" },
    { no: 11, domain: "気分/認知", question: "不安・緊張・パニック" },
    { no: 12, domain: "気分/認知", question: "感情が平坦・鈍くなった（喜怒哀楽が減った）" },
    { no: 13, domain: "気分/認知", question: "性欲の変化（増加または減少）" },
    { no: 14, domain: "知覚/幻覚", question: "実際にはないものが見える（幻視）" },
    { no: 15, domain: "知覚/幻覚", question: "実際にはない声や音が聞こえる（幻聴）" },
    { no: 16, domain: "知覚/幻覚", question: "妄想（実際でないことを信じる）" },
    { no: 17, domain: "注意/記憶", question: "集中力の低下" },
    { no: 18, domain: "注意/記憶", question: "最近のことを忘れる、または重要な約束を忘れる" },
    { no: 19, domain: "注意/記憶", question: "物事の決定が難しい、または計画立案が難しい" },
    { no: 20, domain: "消化器", question: "唾液が口の外にこぼれる（よだれ）" },
    { no: 21, domain: "消化器", question: "食物の飲み込みにくさ、または窒息感" },
    { no: 22, domain: "消化器", question: "便秘（週3回未満の排便、または排便困難）" },
    { no: 23, domain: "排尿", question: "尿の頻回（普通より頻繁）" },
    { no: 24, domain: "排尿", question: "尿意切迫感（我慢できずトイレに急ぐ）" },
    { no: 25, domain: "排尿", question: "夜間頻尿（睡眠中に尿のために起きる）" },
    { no: 26, domain: "性機能", question: "性的活動への興味の変化" },
    { no: 27, domain: "性機能", question: "勃起・性的反応の問題" },
    { no: 28, domain: "その他", question: "原因不明の体重変化（増減）" },
    { no: 29, domain: "その他", question: "発汗の異常（過度の発汗、または発汗低下）" },
    { no: 30, domain: "その他", question: "原因不明の疼痛" },
  ],
};
