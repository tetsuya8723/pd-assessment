import React from "react";
import { Activity, Trash2, Printer, FileText, Play, Check, Circle, AlertCircle, AlertTriangle } from "lucide-react";
import { ASSESSMENT_CATEGORIES } from "../data";
import { computeAssessmentStatus } from "../store";

export function Home({ meta, setMeta, results, onStartAssessment, onShowSummary, onPrintReport, onResetAll }) {
  const totalAnswered = ASSESSMENT_CATEGORIES.flatMap((c) => c.assessments).filter(
    (a) => computeAssessmentStatus(a, results[a.id]).status !== "not_started"
  ).length;
  const totalAssessments = ASSESSMENT_CATEGORIES.flatMap((c) => c.assessments).length;

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-stone-200 print:hidden">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-stone-900 text-white flex items-center justify-center">
              <Activity size={18} strokeWidth={2.2} />
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-tight">PD Assessment</h1>
              <p className="text-[10px] text-stone-500">Parkinson's Disease Battery</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-500 tabular-nums">
              {totalAnswered}/{totalAssessments}
            </span>
            <button
              onClick={() => {
                if (window.confirm("全ての入力を消去します。よろしいですか？")) onResetAll();
              }}
              className="text-stone-400 hover:text-red-600 p-1.5 rounded hover:bg-stone-100"
              title="全消去"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pb-32 pt-4">
        {/* 重要: 保存なしの注意書き */}
        <div className="mb-4 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2 print:hidden">
          <AlertTriangle size={14} className="text-amber-700 mt-0.5 flex-shrink-0" />
          <p className="text-[11px] text-amber-900 leading-relaxed">
            このアプリはデータを保存しません。ブラウザを閉じる前に必ずPDFまたはテキストで出力してください。
          </p>
        </div>

        {/* セッション情報 */}
        <div className="bg-white border border-stone-200 rounded-xl p-4 mb-5">
          <h3 className="text-[11px] uppercase tracking-wider text-stone-500 font-bold mb-3">セッション情報</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-[10px] text-stone-500 uppercase tracking-wider font-semibold">患者氏名 <span className="text-red-500">*</span></span>
              <input
                type="text"
                value={meta.patientName}
                onChange={(e) => setMeta({ ...meta, patientName: e.target.value })}
                placeholder="例: 山田 太郎"
                className="w-full mt-0.5 text-sm bg-transparent border-0 border-b border-stone-200 focus:border-stone-900 focus:outline-none py-1"
              />
            </label>
            <label className="block">
              <span className="text-[10px] text-stone-500 uppercase tracking-wider font-semibold">評価者氏名</span>
              <input
                type="text"
                value={meta.evaluatorName}
                onChange={(e) => setMeta({ ...meta, evaluatorName: e.target.value })}
                placeholder="例: 白石 哲也"
                className="w-full mt-0.5 text-sm bg-transparent border-0 border-b border-stone-200 focus:border-stone-900 focus:outline-none py-1"
              />
            </label>
            <label className="block">
              <span className="text-[10px] text-stone-500 uppercase tracking-wider font-semibold">実施日</span>
              <input
                type="date"
                value={meta.date || ""}
                onChange={(e) => setMeta({ ...meta, date: e.target.value })}
                className="w-full mt-0.5 text-sm bg-transparent border-0 border-b border-stone-200 focus:border-stone-900 focus:outline-none py-1 tabular-nums"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-[10px] text-stone-500 uppercase tracking-wider font-semibold">セッション</span>
                <input
                  type="text"
                  placeholder="例: 初回 / 4週"
                  value={meta.session}
                  onChange={(e) => setMeta({ ...meta, session: e.target.value })}
                  className="w-full mt-0.5 text-sm bg-transparent border-0 border-b border-stone-200 focus:border-stone-900 focus:outline-none py-1"
                />
              </label>
              <label className="block">
                <span className="text-[10px] text-stone-500 uppercase tracking-wider font-semibold">On / Off</span>
                <select
                  value={meta.side}
                  onChange={(e) => setMeta({ ...meta, side: e.target.value })}
                  className="w-full mt-0.5 text-sm bg-transparent border-0 border-b border-stone-200 focus:border-stone-900 focus:outline-none py-1"
                >
                  <option value="">-</option>
                  <option value="ON">ON</option>
                  <option value="OFF">OFF</option>
                  <option value="不明">不明</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        {/* カテゴリ別評価 */}
        {ASSESSMENT_CATEGORIES.map((cat) => (
          <section key={cat.id} className="mb-5">
            <h2 className={`text-xs font-bold uppercase tracking-wider mb-2 ${cat.accentColor}`}>{cat.title}</h2>
            <div className="space-y-2">
              {cat.assessments.map((a) => {
                const status = computeAssessmentStatus(a, results[a.id]);
                return (
                  <AssessmentCard key={a.id} assessment={a} status={status} onStart={() => onStartAssessment(a)} />
                );
              })}
            </div>
          </section>
        ))}

        <p className="text-[10px] text-stone-400 leading-relaxed mt-6">
          ※ 項目文・カットオフ値は代表的な研究値の参考再構成です。臨床導入前に必ず原著で確認してください。
        </p>
      </main>

      {/* Sticky bottom: 出力ボタン */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-4 py-3 z-20 print:hidden">
        <div className="max-w-3xl mx-auto flex gap-2">
          <button
            onClick={onShowSummary}
            disabled={totalAnswered === 0}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border-2 border-stone-900 text-stone-900 hover:bg-stone-100 disabled:opacity-30 text-sm font-semibold"
          >
            <FileText size={16} /> テキスト
          </button>
          <button
            onClick={onPrintReport}
            disabled={totalAnswered === 0}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-stone-900 text-white hover:bg-stone-800 disabled:opacity-30 text-sm font-semibold"
          >
            <Printer size={16} /> 印刷 / PDF
          </button>
        </div>
      </div>
    </div>
  );
}

function AssessmentCard({ assessment, status, onStart }) {
  let icon, statusBadge;
  if (status.status === "complete") {
    icon = (
      <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
        <Check size={18} className="text-emerald-700" />
      </div>
    );
    statusBadge = <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">完了</span>;
  } else if (status.status === "partial") {
    icon = (
      <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
        <AlertCircle size={18} className="text-amber-700" />
      </div>
    );
    statusBadge = <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">{status.answered}/{status.total}</span>;
  } else {
    icon = (
      <div className="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0">
        <Circle size={18} className="text-stone-400" />
      </div>
    );
    statusBadge = null;
  }

  return (
    <button
      onClick={onStart}
      className="w-full bg-white border border-stone-200 hover:border-stone-400 rounded-lg p-3 flex items-center gap-3 transition-colors text-left"
    >
      {icon}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-semibold text-stone-900">{assessment.title}</span>
          {statusBadge}
          {status.status === "complete" && status.score != null && (
            <span className="text-xs text-stone-600 tabular-nums">
              {status.score}
              {assessment.scoreRange && <span className="text-stone-400">/{assessment.scoreRange.max}</span>}
            </span>
          )}
        </div>
        {assessment.fullName && (
          <div className="text-[11px] text-stone-500 truncate mt-0.5">{assessment.fullName}</div>
        )}
      </div>
      <div className="flex items-center gap-1 text-stone-400 text-xs flex-shrink-0">
        <Play size={14} />
        <span>{status.status === "not_started" ? "始める" : "再開"}</span>
      </div>
    </button>
  );
}
