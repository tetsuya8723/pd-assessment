// 単一値型（H&Y, FAC, mRS）と計測値型（TUG, 10mWT, 6MWT）と
// MDS-UPDRS（4パートのみ集計、項目詳細は別途）

// MDS-UPDRSは65項目超の大規模スケールのため、現バージョンでは
// パート別合計点のみ入力する簡易方式。問診型実装は別途要検討。

export const simpleScales = {
  hy: {
    id: "hy",
    title: "Hoehn & Yahr Stage",
    fullName: "Hoehn & Yahr Stages (modified)",
    description: "PDの病期分類（観察・問診で判定）",
    type: "select",
    options: [
      { value: "1", label: "Stage 1 - 片側のみの症状" },
      { value: "1.5", label: "Stage 1.5 - 片側 + 体幹症状" },
      { value: "2", label: "Stage 2 - 両側症状、姿勢反射障害なし" },
      { value: "2.5", label: "Stage 2.5 - 軽度の両側症状、後方押し戻りで回復" },
      { value: "3", label: "Stage 3 - 軽度〜中等度の両側、姿勢反射障害あり、自立可" },
      { value: "4", label: "Stage 4 - 重度の障害、介助なしで歩行・起立可" },
      { value: "5", label: "Stage 5 - 介助なしでは車椅子・臥床" },
    ],
    interpretation: [
      { threshold: 3, direction: "above", label: "姿勢反射障害ステージ", tone: "warn" },
    ],
  },
  fac: {
    id: "fac",
    title: "FAC",
    fullName: "Functional Ambulation Categories",
    description: "歩行の自立度を6段階で評価",
    type: "select",
    options: [
      { value: "0", label: "0 - 歩行不能、または2人以上の介助が必要" },
      { value: "1", label: "1 - 1人による継続的な体重支持と平衡保持の介助が必要" },
      { value: "2", label: "2 - 1人による平衡保持または協調動作の継続的または間欠的介助" },
      { value: "3", label: "3 - 接触なしの口頭監視" },
      { value: "4", label: "4 - 平地のみ自立、階段・坂は介助" },
      { value: "5", label: "5 - 階段・坂を含む全面的な自立歩行" },
    ],
  },
  mrs: {
    id: "mrs",
    title: "mRS",
    fullName: "modified Rankin Scale",
    description: "全般的な障害度を6段階で評価",
    type: "select",
    options: [
      { value: "0", label: "0 - 全く症候なし" },
      { value: "1", label: "1 - 症候はあるが明らかな障害なし" },
      { value: "2", label: "2 - 軽度の障害（自分のことは介助なしで可能）" },
      { value: "3", label: "3 - 中等度の障害（介助を要するが歩行は介助なし可）" },
      { value: "4", label: "4 - 中等度〜重度（介助なしで歩行・身辺動作不可）" },
      { value: "5", label: "5 - 重度の障害（寝たきり、失禁、常時介護）" },
      { value: "6", label: "6 - 死亡" },
    ],
  },
};

export const measureScales = {
  tug: {
    id: "tug",
    title: "TUG",
    fullName: "Timed Up and Go Test",
    description: "椅子から立ち上がり3m歩いて戻り着座するまでの時間",
    instruction: "椅子から立ち上がる→3m先まで歩く→Uターン→椅子に戻り座る、までの時間を測定",
    type: "stopwatch",
    unit: "秒",
    interpretation: [
      { threshold: 13.5, direction: "above", label: "高転倒リスク (≥13.5s)", tone: "danger" },
      { threshold: 11.5, direction: "above", label: "転倒リスク域 (≥11.5s)", tone: "warn", note: "PD転倒リスクカットオフ (Nocera 2013)" },
    ],
  },
  tenmwt_comf: {
    id: "tenmwt_comf",
    title: "10mWT 快適速度",
    fullName: "10 meter Walk Test (comfortable)",
    description: "快適な速度で10mを歩く時間（中央6mの加速・減速を除いた距離で計測することが多い）",
    instruction: "「いつもの普通の速さで歩いてください」",
    type: "stopwatch_distance",
    distance: 10,
    unit: "秒（→ m/s換算）",
    interpretation: [
      { threshold: 0.4, direction: "below", label: "屋内歩行レベル (<0.4 m/s)", tone: "danger" },
      { threshold: 1.0, direction: "below", label: "地域歩行困難域 (<1.0 m/s)", tone: "warn" },
    ],
  },
  tenmwt_max: {
    id: "tenmwt_max",
    title: "10mWT 最大速度",
    fullName: "10 meter Walk Test (maximum)",
    description: "最大速度で10mを歩く時間",
    instruction: "「できるだけ速く歩いてください、ただし安全に」",
    type: "stopwatch_distance",
    distance: 10,
    unit: "秒（→ m/s換算）",
  },
  sixmwt: {
    id: "sixmwt",
    title: "6MWT",
    fullName: "6 Minute Walk Test",
    description: "6分間で歩いた距離。心肺・耐久性の指標",
    instruction: "「6分間でできるだけ長い距離を歩いてください。途中で休憩してもよいです」",
    type: "manual",
    unit: "m",
    interpretation: [
      { note: "PD MCID:約82m (Steffen 2008)" },
    ],
  },
};

export const updrsScale = {
  id: "updrs",
  title: "MDS-UPDRS",
  fullName: "Movement Disorder Society - Unified Parkinson's Disease Rating Scale",
  description: "PDの包括的評価。Part I-IVの合計点で入力（簡易版）",
  description2: "※ 完全な問診型は項目数が多いため将来実装予定",
  type: "multi_number",
  parts: [
    { id: "p1", label: "Part I - 非運動症状の日常生活への影響", max: 52, hint: "13項目×0-4。Part Iは患者報告(1.1-1.7)と検者評価(1.8-1.13)" },
    { id: "p2", label: "Part II - 運動症状の日常生活への影響", max: 52, hint: "13項目×0-4。患者報告" },
    { id: "p3", label: "Part III - 運動症状検査", max: 132, hint: "33項目×0-4。検者評価。MCID:改善-3.25/悪化+4.63 (Horváth 2015)" },
    { id: "p4", label: "Part IV - 運動合併症", max: 24, hint: "6項目×0-4。ジスキネジア・ウェアリングオフ・ジストニア" },
  ],
};

export const gasScale = {
  id: "gas",
  title: "GAS",
  fullName: "Goal Attainment Scaling",
  description: "個別目標の達成度を5段階で評価。本人と協働で設定",
  type: "gas_form",
};
