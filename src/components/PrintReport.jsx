import React, { useEffect } from "react";
import { ChevronLeft, Printer } from "lucide-react";
import { ASSESSMENT_CATEGORIES } from "../data";
import { computeAssessmentStatus, evaluateInterpretation } from "../store";

// 印刷・PDF出力用のレポート画面
export function PrintReport({ meta, results, onBack }) {
  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-stone-100 print:bg-white">
      {/* 操作ヘッダー（印刷時には非表示） */}
      <header className="sticky top-0 z-10 bg-white border-b border-stone-200 print:hidden">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-1 text-sm text-stone-600 hover:text-stone-900">
            <ChevronLeft size={16} /> 戻る
          </button>
          <h1 className="text-base font-semibold tracking-tight">印刷プレビュー</h1>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1 text-sm bg-stone-900 hover:bg-stone-800 text-white px-3 py-1.5 rounded-lg"
          >
            <Printer size={14} /> 印刷 / PDF保存
          </button>
        </div>
      </header>

      <div className="px-4 py-4 print:p-0 print:py-0">
        <div className="text-xs text-stone-500 max-w-3xl mx-auto mb-3 print:hidden">
          印刷ダイアログで「PDFとして保存」を選ぶとPDFになります
        </div>

        {/* レポート本体（A4を想定） */}
        <article className="max-w-3xl mx-auto bg-white border border-stone-200 rounded-lg p-8 print:border-0 print:rounded-none print:p-6 print:max-w-none print:shadow-none">
          {/* タイトル */}
          <header className="border-b-2 border-stone-900 pb-3 mb-5">
            <h1 className="text-xl font-bold text-stone-900">パーキンソン病 評価レポート</h1>
            <p className="text-xs text-stone-500 mt-0.5">Parkinson's Disease Assessment Report</p>
          </header>

          {/* メタ情報 */}
          <section className="mb-6">
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-stone-200">
                  <th className="text-left py-2 pr-4 w-32 font-semibold text-stone-700 align-top">患者氏名</th>
                  <td className="py-2 text-stone-900 font-medium">{meta.patientName || "(未記入)"}</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <th className="text-left py-2 pr-4 font-semibold text-stone-700 align-top">実施日</th>
                  <td className="py-2 text-stone-900 tabular-nums">{meta.date || "-"}</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <th className="text-left py-2 pr-4 font-semibold text-stone-700 align-top">評価者</th>
                  <td className="py-2 text-stone-900">{meta.evaluatorName || "-"}</td>
                </tr>
                {(meta.session || meta.side) && (
                  <tr className="border-b border-stone-200">
                    <th className="text-left py-2 pr-4 font-semibold text-stone-700 align-top">条件</th>
                    <td className="py-2 text-stone-900">
                      {meta.session && <span className="mr-3">セッション: {meta.session}</span>}
                      {meta.side && <span>状態: {meta.side}</span>}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>

          {/* 評価結果 */}
          {ASSESSMENT_CATEGORIES.map((cat) => {
            const completed = cat.assessments.filter((a) => {
              const s = computeAssessmentStatus(a, results[a.id]);
              return s.status !== "not_started";
            });
            if (completed.length === 0) return null;

            return (
              <section key={cat.id} className="mb-5 print:break-inside-avoid">
                <h2 className="text-sm font-bold text-stone-900 border-l-4 border-stone-900 pl-2 mb-2">
                  {cat.title}
                </h2>
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-stone-300 bg-stone-50">
                      <th className="text-left py-1.5 px-2 text-xs font-semibold text-stone-600">評価</th>
                      <th className="text-right py-1.5 px-2 text-xs font-semibold text-stone-600 w-24">スコア</th>
                      <th className="text-left py-1.5 px-2 text-xs font-semibold text-stone-600 w-32">備考</th>
                    </tr>
                  </thead>
                  <tbody>
                    {completed.map((a) => (
                      <ResultRow key={a.id} assessment={a} result={results[a.id]} />
                    ))}
                  </tbody>
                </table>

                {/* PDQ-39 ドメイン別 */}
                {completed
                  .filter((a) => a.id === "pdq39" && computeAssessmentStatus(a, results[a.id]).status === "complete")
                  .map((a) => {
                    const r = results[a.id];
                    const sis = a.domains.map((d) => {
                      const items = a.items.filter((i) => d.items.includes(i.no));
                      const sumD = items.reduce((acc, i) => acc + Number(r.items[i.no] || 0), 0);
                      return { name: d.name, sum: sumD, max: items.length * 4, pct: (sumD / (items.length * 4)) * 100 };
                    });
                    const si = (sis.reduce((acc, x) => acc + x.pct, 0) / sis.length).toFixed(1);
                    return (
                      <div key={a.id + "-domains"} className="mt-2 ml-3 text-xs">
                        <p className="font-semibold text-stone-700 mb-1">PDQ-39 ドメイン別 (Summary Index = {si})</p>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                          {sis.map((x) => (
                            <div key={x.name} className="flex justify-between">
                              <span className="text-stone-600">{x.name}</span>
                              <span className="tabular-nums text-stone-800">{x.pct.toFixed(1)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
              </section>
            );
          })}

          {/* 何も入力されていない場合 */}
          {ASSESSMENT_CATEGORIES.flatMap((c) => c.assessments).filter(
            (a) => computeAssessmentStatus(a, results[a.id]).status !== "not_started"
          ).length === 0 && (
            <p className="text-sm text-stone-500 italic py-8 text-center">入力された評価がありません</p>
          )}

          {/* フッター */}
          <footer className="mt-8 pt-3 border-t border-stone-200 text-[10px] text-stone-500 leading-relaxed">
            <p>※ 各評価のカットオフ値・MCID値は代表的な研究値の参考表示です。臨床判断は対象者の個別性・併存疾患を考慮してください。</p>
            <p className="mt-1">出力日時: {new Date().toLocaleString("ja-JP")}</p>
          </footer>
        </article>
      </div>

      {/* 印刷用CSS */}
      <style>{`
        @media print {
          @page { size: A4; margin: 12mm; }
          body { background: white !important; }
        }
      `}</style>
    </div>
  );
}

function ResultRow({ assessment: a, result: r }) {
  const s = computeAssessmentStatus(a, r);
  const partialMark = s.status === "partial" ? " (一部のみ)" : "";
  let scoreCell = "-";
  let flagsToShow = [];

  if (a.kind === "questionnaire" || a.kind === "nmss") {
    scoreCell = (
      <>
        <span className="font-semibold tabular-nums">{s.score}</span>
        {a.scoreRange && <span className="text-stone-400 text-xs"> / {a.scoreRange.max}</span>}
        {partialMark && <span className="text-amber-600 text-xs"> {partialMark}</span>}
      </>
    );
    flagsToShow = evaluateInterpretation(a, s.score);
  } else if (a.kind === "updrs") {
    const parts = r.parts || {};
    scoreCell = (
      <>
        <span className="font-semibold tabular-nums">{s.score}</span>
        <span className="text-stone-400 text-[10px] ml-1">
          (I:{parts.p1 ?? "-"}/II:{parts.p2 ?? "-"}/III:{parts.p3 ?? "-"}/IV:{parts.p4 ?? "-"})
        </span>
      </>
    );
  } else if (a.kind === "stopwatch") {
    scoreCell = <><span className="font-semibold tabular-nums">{r.value}</span> <span className="text-stone-400 text-xs">秒</span></>;
    flagsToShow = evaluateInterpretation(a, r.value);
  } else if (a.kind === "stopwatch_distance") {
    scoreCell = <><span className="font-semibold tabular-nums">{r.value}</span> <span className="text-stone-400 text-xs">m/s</span></>;
    flagsToShow = evaluateInterpretation(a, r.value);
  } else if (a.kind === "manual") {
    scoreCell = <><span className="font-semibold tabular-nums">{r.value}</span> <span className="text-stone-400 text-xs">{a.unit}</span></>;
    flagsToShow = evaluateInterpretation(a, r.value);
  } else if (a.kind === "simple") {
    const opt = a.options.find((o) => String(o.value) === String(r.value));
    scoreCell = (
      <>
        <span className="font-semibold tabular-nums">{r.value}</span>
        {opt && <span className="text-stone-500 text-xs ml-1">{opt.label.replace(/^\d+(\.\d+)?\s*-\s*/, "")}</span>}
      </>
    );
    flagsToShow = evaluateInterpretation(a, r.value);
  } else if (a.kind === "gas") {
    scoreCell = <><span className="text-stone-400 text-xs">T-score</span> <span className="font-semibold tabular-nums">{r.value}</span></>;
  }

  return (
    <>
      <tr className="border-b border-stone-100">
        <td className="py-1.5 px-2 align-top">
          <div className="font-medium text-stone-900">{a.title}</div>
          <div className="text-[10px] text-stone-500">{a.fullName}</div>
        </td>
        <td className="py-1.5 px-2 text-right align-top">{scoreCell}</td>
        <td className="py-1.5 px-2 align-top">
          <div className="flex flex-wrap gap-1">
            {flagsToShow.map((f, i) => (
              <span
                key={i}
                className={`text-[9px] px-1.5 py-0.5 rounded ${
                  f.tone === "danger"
                    ? "bg-red-100 text-red-800 print:bg-red-50"
                    : "bg-amber-100 text-amber-800 print:bg-amber-50"
                }`}
              >
                {f.text}
              </span>
            ))}
          </div>
        </td>
      </tr>
      {a.kind === "gas" && r.note && (
        <tr className="border-b border-stone-100">
          <td colSpan={3} className="py-1 px-2 text-xs text-stone-600 italic">
            目標: {r.note}
          </td>
        </tr>
      )}
    </>
  );
}
