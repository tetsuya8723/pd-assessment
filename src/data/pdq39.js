// PDQ-39 (Parkinson's Disease Questionnaire - 39 items)
// Peto V, Jenkinson C, Fitzpatrick R, et al. 1995
// 各項目0-4点（never=0, occasionally=1, sometimes=2, often=3, always=4）
// 8ドメインに分かれ、ドメイン別スコア(0-100)とSummary Index(SI)を算出
// SI = (8ドメインスコアの合計) / 8
// ⚠️ TODO: 原著確認 - 項目文は要確認、特に翻訳のニュアンス

const standardOptions = [
  { value: 0, label: "全くない" },
  { value: 1, label: "たまに" },
  { value: 2, label: "ときどき" },
  { value: 3, label: "よくある" },
  { value: 4, label: "常にそうだ・全くできない" },
];

export const pdq39 = {
  id: "pdq39",
  title: "PDQ-39",
  fullName: "Parkinson's Disease Questionnaire (39 items)",
  description: "過去1ヶ月のパーキンソン病の影響に関する質問紙。8ドメインのQOL評価。",
  description2: "「過去1ヶ月で、パーキンソン病が原因で次のことがどのくらいありましたか？」",
  scoreRange: { min: 0, max: 100 }, // Summary Index
  scoringNote: "ドメイン別: (項目合計 / (項目数×4)) × 100、SI = 8ドメインの平均",
  interpretation: [
    { note: "PDQ-39 SI MCID:約-1.6点 (Horváth 2017)。低いほどQOL良好" },
  ],
  domains: [
    { name: "Mobility (移動)", items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    { name: "ADL (日常生活)", items: [11, 12, 13, 14, 15, 16] },
    { name: "Emotional Well-being (感情)", items: [17, 18, 19, 20, 21, 22] },
    { name: "Stigma (偏見)", items: [23, 24, 25, 26] },
    { name: "Social Support (社会的支援)", items: [27, 28, 29] },
    { name: "Cognition (認知)", items: [30, 31, 32, 33] },
    { name: "Communication (コミュニケーション)", items: [34, 35, 36] },
    { name: "Bodily Discomfort (身体的不快感)", items: [37, 38, 39] },
  ],
  items: [
    // Mobility (1-10)
    { no: 1, domain: "Mobility", question: "余暇活動を行うのが難しかった", options: standardOptions },
    { no: 2, domain: "Mobility", question: "家の周りの世話（家事や掃除など）が難しかった", options: standardOptions },
    { no: 3, domain: "Mobility", question: "買い物の荷物を運ぶのが難しかった", options: standardOptions },
    { no: 4, domain: "Mobility", question: "0.5マイル（約800m）歩くのが難しかった", options: standardOptions },
    { no: 5, domain: "Mobility", question: "100ヤード（約90m）歩くのが難しかった", options: standardOptions },
    { no: 6, domain: "Mobility", question: "好きなだけ家の中を動き回ることが難しかった", options: standardOptions },
    { no: 7, domain: "Mobility", question: "公共の場で歩き回ることが難しかった", options: standardOptions },
    { no: 8, domain: "Mobility", question: "外出時に他人の付き添いが必要だった", options: standardOptions },
    { no: 9, domain: "Mobility", question: "公の場で転倒することへの恐怖や心配を感じた", options: standardOptions },
    { no: 10, domain: "Mobility", question: "家に閉じこもらなければならなかった", options: standardOptions },
    // ADL (11-16)
    { no: 11, domain: "ADL", question: "自分で身を清潔に保つことが難しかった", options: standardOptions },
    { no: 12, domain: "ADL", question: "自分で服を着るのが難しかった", options: standardOptions },
    { no: 13, domain: "ADL", question: "ボタンや靴ひもを扱うのが難しかった", options: standardOptions },
    { no: 14, domain: "ADL", question: "字を読みやすく書くのが難しかった", options: standardOptions },
    { no: 15, domain: "ADL", question: "自分で食事を切るのが難しかった", options: standardOptions },
    { no: 16, domain: "ADL", question: "飲み物をこぼさず飲むことが難しかった", options: standardOptions },
    // Emotional (17-22)
    { no: 17, domain: "Emotional", question: "落ち込みを感じた", options: standardOptions },
    { no: 18, domain: "Emotional", question: "孤立や孤独を感じた", options: standardOptions },
    { no: 19, domain: "Emotional", question: "涙もろくなった、泣きそうになった", options: standardOptions },
    { no: 20, domain: "Emotional", question: "怒りや苦々しさを感じた", options: standardOptions },
    { no: 21, domain: "Emotional", question: "不安を感じた", options: standardOptions },
    { no: 22, domain: "Emotional", question: "将来について心配を感じた", options: standardOptions },
    // Stigma (23-26)
    { no: 23, domain: "Stigma", question: "パーキンソン病であることを他人に隠さなければと感じた", options: standardOptions },
    { no: 24, domain: "Stigma", question: "公の場で食べたり飲んだりするのを避けた", options: standardOptions },
    { no: 25, domain: "Stigma", question: "パーキンソン病があることで人前で恥ずかしく感じた", options: standardOptions },
    { no: 26, domain: "Stigma", question: "他人の自分への反応を心配した", options: standardOptions },
    // Social Support (27-29)
    { no: 27, domain: "Social", question: "親しい人間関係に問題があった", options: standardOptions },
    { no: 28, domain: "Social", question: "配偶者やパートナーから必要な支援が得られなかった", options: standardOptions },
    { no: 29, domain: "Social", question: "家族や親しい友人から必要な支援が得られなかった", options: standardOptions },
    // Cognition (30-33)
    { no: 30, domain: "Cognition", question: "予期せず居眠りしてしまった", options: standardOptions },
    { no: 31, domain: "Cognition", question: "集中力に問題があった、例えば読書時や TVを観ているとき", options: standardOptions },
    { no: 32, domain: "Cognition", question: "記憶力が悪くなったと感じた", options: standardOptions },
    { no: 33, domain: "Cognition", question: "悩むような夢や幻覚を見た", options: standardOptions },
    // Communication (34-36)
    { no: 34, domain: "Communication", question: "話すのが難しかった", options: standardOptions },
    { no: 35, domain: "Communication", question: "他人とうまくコミュニケーションが取れないと感じた", options: standardOptions },
    { no: 36, domain: "Communication", question: "他人から無視されていると感じた", options: standardOptions },
    // Bodily Discomfort (37-39)
    { no: 37, domain: "Bodily", question: "筋肉のけいれんやこわばりに困った", options: standardOptions },
    { no: 38, domain: "Bodily", question: "関節や体の痛みに困った", options: standardOptions },
    { no: 39, domain: "Bodily", question: "暑さや寒さで不快に感じた", options: standardOptions },
  ],
};
