// 全評価バッテリーの一覧（ホーム画面表示用）
import { fogq } from "./fogq";
import { bbs } from "./bbs";
import { miniBestest } from "./miniBestest";
import { pdq39 } from "./pdq39";
import { nmss } from "./nmss";
import { fim } from "./fim";
import { simpleScales, measureScales, updrsScale, gasScale } from "./simple";

// 評価カテゴリと所属評価の定義
export const ASSESSMENT_CATEGORIES = [
  {
    id: "disease",
    title: "疾患特異的尺度",
    color: "bg-rose-50 border-rose-200",
    accentColor: "text-rose-700",
    assessments: [
      { ...simpleScales.hy, kind: "simple" },
      { ...updrsScale, kind: "updrs" },
      { ...fogq, kind: "questionnaire" },
      { ...nmss, kind: "nmss" },
      { ...pdq39, kind: "questionnaire" },
    ],
  },
  {
    id: "balance",
    title: "バランス",
    color: "bg-amber-50 border-amber-200",
    accentColor: "text-amber-700",
    assessments: [
      { ...bbs, kind: "questionnaire" },
      { ...miniBestest, kind: "questionnaire" },
    ],
  },
  {
    id: "gait",
    title: "歩行",
    color: "bg-emerald-50 border-emerald-200",
    accentColor: "text-emerald-700",
    assessments: [
      { ...measureScales.tug, kind: "stopwatch" },
      { ...measureScales.tenmwt_comf, kind: "stopwatch_distance" },
      { ...measureScales.tenmwt_max, kind: "stopwatch_distance" },
      { ...measureScales.sixmwt, kind: "manual" },
      { ...simpleScales.fac, kind: "simple" },
    ],
  },
  {
    id: "adl",
    title: "ADL・全般・目標",
    color: "bg-sky-50 border-sky-200",
    accentColor: "text-sky-700",
    assessments: [
      { ...fim, kind: "questionnaire" },
      { ...simpleScales.mrs, kind: "simple" },
      { ...gasScale, kind: "gas" },
    ],
  },
];

// 全評価をフラットに取得（ID検索用）
export function getAllAssessments() {
  return ASSESSMENT_CATEGORIES.flatMap((c) => c.assessments);
}

export function getAssessmentById(id) {
  return getAllAssessments().find((a) => a.id === id);
}
