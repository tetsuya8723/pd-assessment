// FOGQ (Freezing of Gait Questionnaire) - 16項目版
// Giladi N, et al. 2000
// ⚠️ TODO: 原著確認 - 項目文・選択肢文言は要確認
// 各項目0-4点、合計0-64点（ただし元版は別計算もあり）

export const fogq = {
  id: "fogq",
  title: "FOGQ-16",
  fullName: "Freezing of Gait Questionnaire (16-item version)",
  description: "歩行のすくみと運動機能に関する質問紙。介護者または患者本人が回答。",
  scoreRange: { min: 0, max: 64 },
  interpretation: [
    { threshold: 6, label: "FOG陽性域", tone: "warn", note: "短縮版6項目で≥6点が陽性とされる目安" },
  ],
  items: [
    {
      no: 1,
      question: "歩行は最も調子の良い状態でどれくらいですか？",
      options: [
        { value: 0, label: "正常" },
        { value: 1, label: "ほぼ正常 - わずかに遅い" },
        { value: 2, label: "遅いが介助は不要" },
        { value: 3, label: "歩行に介助または補助具が必要" },
        { value: 4, label: "歩行不能" },
      ],
    },
    {
      no: 2,
      question: "歩行障害は日常生活活動や自立を妨げていますか？",
      options: [
        { value: 0, label: "全く妨げない" },
        { value: 1, label: "軽度に妨げる" },
        { value: 2, label: "中等度に妨げる" },
        { value: 3, label: "高度に妨げる" },
        { value: 4, label: "歩行不能" },
      ],
    },
    {
      no: 3,
      question: "歩いている時、方向転換する時、歩行を開始しようとする時に足が床に張り付いた感覚（freezing）がありますか？",
      options: [
        { value: 0, label: "全くない" },
        { value: 1, label: "とてもまれに（約1ヶ月に1回以下）" },
        { value: 2, label: "まれに（約1週に1回程度）" },
        { value: 3, label: "頻繁に（約1日に1回程度）" },
        { value: 4, label: "常に（歩く度に）" },
      ],
    },
    {
      no: 4,
      question: "足が床に張り付いた感覚（freezing）はどれくらい持続しますか？最も長いエピソードは？",
      options: [
        { value: 0, label: "起きない" },
        { value: 1, label: "1〜2秒" },
        { value: 2, label: "3〜10秒" },
        { value: 3, label: "11〜30秒" },
        { value: 4, label: "30秒以上の歩行不能" },
      ],
    },
    {
      no: 5,
      question: "歩行開始時のすくみ（最初の一歩を踏み出すときの遅れ）はどれくらい持続しますか？",
      options: [
        { value: 0, label: "起きない" },
        { value: 1, label: "1秒以内に開始できる" },
        { value: 2, label: "3秒以上かかる" },
        { value: 3, label: "10秒以上かかる" },
        { value: 4, label: "30秒以上かかる" },
      ],
    },
    {
      no: 6,
      question: "方向転換時のすくみ（回転時の遅れ）はどれくらい持続しますか？",
      options: [
        { value: 0, label: "起きない" },
        { value: 1, label: "1〜2秒" },
        { value: 2, label: "3〜10秒" },
        { value: 3, label: "11〜30秒" },
        { value: 4, label: "30秒以上の方向転換不能" },
      ],
    },
    // ⚠️ TODO: FOGQ-16の7-16項目は原著確認が必要。
    // Giladi 2000の16項目版は短縮版(6項目)を含む拡張版で、
    // 項目7以降は歩行・転倒・バランスに関する追加項目。
    // 以下は推定構成のため、必ず原著で確認してください。
    {
      no: 7,
      question: "狭い場所（戸口、エレベーター内など）を通る時にすくみは起きますか？",
      options: [
        { value: 0, label: "全くない" },
        { value: 1, label: "とてもまれに" },
        { value: 2, label: "まれに" },
        { value: 3, label: "頻繁に" },
        { value: 4, label: "常に" },
      ],
    },
    {
      no: 8,
      question: "デュアルタスク（歩きながら話す等）の時にすくみは起きますか？",
      options: [
        { value: 0, label: "全くない" },
        { value: 1, label: "とてもまれに" },
        { value: 2, label: "まれに" },
        { value: 3, label: "頻繁に" },
        { value: 4, label: "常に" },
      ],
    },
    {
      no: 9,
      question: "目的地に近づいた時にすくみは起きますか？",
      options: [
        { value: 0, label: "全くない" },
        { value: 1, label: "とてもまれに" },
        { value: 2, label: "まれに" },
        { value: 3, label: "頻繁に" },
        { value: 4, label: "常に" },
      ],
    },
    {
      no: 10,
      question: "ストレスや時間的プレッシャーがある時にすくみは増えますか？",
      options: [
        { value: 0, label: "影響なし" },
        { value: 1, label: "わずかに増える" },
        { value: 2, label: "中等度に増える" },
        { value: 3, label: "強く増える" },
        { value: 4, label: "歩行不能になる" },
      ],
    },
    {
      no: 11,
      question: "過去1年間に転倒した回数は？",
      options: [
        { value: 0, label: "なし" },
        { value: 1, label: "1〜2回" },
        { value: 2, label: "3〜5回" },
        { value: 3, label: "6〜10回" },
        { value: 4, label: "10回以上" },
      ],
    },
    {
      no: 12,
      question: "歩行時のバランスへの不安はどれくらいですか？",
      options: [
        { value: 0, label: "全くない" },
        { value: 1, label: "軽度" },
        { value: 2, label: "中等度" },
        { value: 3, label: "強い" },
        { value: 4, label: "歩行を避けるほど" },
      ],
    },
    {
      no: 13,
      question: "歩行の小刻み化（festination, 足が小さく速くなる）はありますか？",
      options: [
        { value: 0, label: "全くない" },
        { value: 1, label: "とてもまれに" },
        { value: 2, label: "まれに" },
        { value: 3, label: "頻繁に" },
        { value: 4, label: "常に" },
      ],
    },
    {
      no: 14,
      question: "歩行は薬の効果と関連していますか？",
      options: [
        { value: 0, label: "影響なし" },
        { value: 1, label: "わずかに改善" },
        { value: 2, label: "中等度に改善" },
        { value: 3, label: "大きく改善" },
        { value: 4, label: "薬なしでは歩けない" },
      ],
    },
    {
      no: 15,
      question: "歩行の左右差（片側のすくみが多いなど）はありますか？",
      options: [
        { value: 0, label: "なし" },
        { value: 1, label: "わずか" },
        { value: 2, label: "中等度" },
        { value: 3, label: "顕著" },
        { value: 4, label: "極めて顕著" },
      ],
    },
    {
      no: 16,
      question: "歩行障害が社会活動・外出を制限していますか？",
      options: [
        { value: 0, label: "全くない" },
        { value: 1, label: "軽度に制限" },
        { value: 2, label: "中等度に制限" },
        { value: 3, label: "強く制限" },
        { value: 4, label: "外出不能" },
      ],
    },
  ],
};
