import React, { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { evaluateInterpretation } from "../store";

// NMSS用: 各項目で頻度と重症度の2軸を入力
export function NmssRunner({ assessment, result, onSetFreqSev, onBack, onComplete }) {
  const items = assessment.items;
  const answered = result?.freqSev || {};
  const firstUnansweredIdx = items.findIndex((it) => {
    const a = answered[it.no];
    return !a || a.freq == null || a.sev == null;
  });
  const [currentIdx, setCurrentIdx] = useState(firstUnansweredIdx === -1 ? 0 : firstUnansweredIdx);

  const item = items[currentIdx];
  const isFirst = currentIdx === 0;
  const isLast = currentIdx === items.length - 1;
  const current = answered[item.no] || { freq: null, sev: null };

  const totalAnswered = Object.values(answered).filter(
    (a) => a && a.freq != null && a.sev != null
  ).length;
  const allAnswered = totalAnswered === items.length;

  const score = useMemo(
    () =>
      Object.values(answered).reduce(
        (a, b) => a + (b && b.freq != null && b.sev != null ? Number(b.freq) * Number(b.sev) : 0),
        0
      ),
    [answered]
  );

  const setFreq = (freq) => {
    onSetFreqSev(item.no, freq, current.sev);
    // 頻度0なら重症度も0に自動設定して次へ
    if (Number(freq) === 0) {
      setTimeout(() => {
        onSetFreqSev(item.no, 0, 0);
        if (!isLast) setCurrentIdx((i) => i + 1);
      }, 250);
    }
  };
  const setSev = (sev) => {
    onSetFreqSev(item.no, current.freq, sev);
    if (!isLast && current.freq != null) {
      setTimeout(() => setCurrentIdx((i) => i + 1), 250);
    }
  };

  const goPrev = () => !isFirst && setCurrentIdx((i) => i - 1);
  const goNext = () => !isLast && setCurrentIdx((i) => i + 1);
  const flags = allAnswered ? evaluateInterpretation(assessment, score) : [];

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <header className="sticky top-0 z-10 bg-white border-b border-stone-200">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <button onClick={onBack} className="flex items-center gap-1 text-sm text-stone-600 hover:text-stone-900">
              <ChevronLeft size={16} /> 戻る
            </button>
            <div className="text-xs text-stone-500 tabular-nums">
              {totalAnswered} / {items.length}
            </div>
          </div>
          <h1 className="text-base font-semibold tracking-tight">{assessment.title}</h1>
          <p className="text-[11px] text-stone-500">{assessment.fullName}</p>
          <div className="mt-2 h-1 bg-stone-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-stone-900 transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / items.length) * 100}%` }}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        <div className="bg-white rounded-xl border border-stone-200 p-5 shadow-sm">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-xs font-semibold text-stone-400 tabular-nums">Q{item.no}</span>
            {item.domain && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-600">{item.domain}</span>
            )}
          </div>
          <h2 className="text-lg font-semibold text-stone-900 leading-snug mb-4">{item.question}</h2>

          {/* Frequency */}
          <div className="mb-5">
            <h3 className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold mb-2">頻度</h3>
            <div className="space-y-1.5">
              {assessment.frequencyOptions.map((opt) => {
                const selected = current.freq === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setFreq(opt.value)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-sm flex items-center gap-2 transition-all ${
                      selected ? "bg-stone-900 text-white border-stone-900" : "bg-white border-stone-200 hover:border-stone-400 text-stone-800"
                    }`}
                  >
                    <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                      selected ? "bg-white text-stone-900" : "bg-stone-100 text-stone-700"
                    }`}>{opt.value}</div>
                    <span className="leading-snug">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Severity (頻度0なら不要) */}
          {current.freq != null && current.freq > 0 && (
            <div>
              <h3 className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold mb-2">重症度</h3>
              <div className="space-y-1.5">
                {assessment.severityOptions.map((opt) => {
                  const selected = current.sev === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => setSev(opt.value)}
                      className={`w-full text-left px-3 py-2 rounded-lg border text-sm flex items-center gap-2 transition-all ${
                        selected ? "bg-stone-900 text-white border-stone-900" : "bg-white border-stone-200 hover:border-stone-400 text-stone-800"
                      }`}
                    >
                      <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                        selected ? "bg-white text-stone-900" : "bg-stone-100 text-stone-700"
                      }`}>{opt.value}</div>
                      <span className="leading-snug">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {current.freq != null && current.sev != null && (
            <div className="mt-4 px-3 py-2 bg-stone-100 rounded-lg flex items-center justify-between">
              <span className="text-xs text-stone-600">この項目のスコア</span>
              <span className="text-lg font-bold tabular-nums text-stone-900">
                {Number(current.freq) * Number(current.sev)}
                <span className="text-xs text-stone-400 ml-1">/ 12</span>
              </span>
            </div>
          )}
        </div>

        {allAnswered && (
          <div className="mt-4 bg-stone-900 text-white rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-stone-300">合計スコア</span>
              <span className="text-2xl font-bold tabular-nums">{score}<span className="text-sm text-stone-400 ml-1">/ {assessment.scoreRange.max}</span></span>
            </div>
            {flags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {flags.map((f, i) => (
                  <span key={i} className={`text-[10px] px-2 py-1 rounded ${f.tone === "danger" ? "bg-red-500 text-white" : "bg-amber-500 text-white"}`}>
                    {f.text}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="sticky bottom-0 bg-white border-t border-stone-200 px-4 py-3">
        <div className="max-w-2xl mx-auto flex gap-2">
          <button onClick={goPrev} disabled={isFirst} className="flex-1 flex items-center justify-center gap-1 px-4 py-2.5 rounded-lg border border-stone-200 text-stone-700 disabled:opacity-30 hover:bg-stone-50 text-sm font-medium">
            <ChevronLeft size={16} /> 前へ
          </button>
          {isLast ? (
            <button onClick={onComplete} className="flex-1 flex items-center justify-center gap-1 px-4 py-2.5 rounded-lg bg-stone-900 text-white hover:bg-stone-800 text-sm font-medium">
              評価を終了 <Check size={16} />
            </button>
          ) : (
            <button onClick={goNext} className="flex-1 flex items-center justify-center gap-1 px-4 py-2.5 rounded-lg bg-stone-900 text-white hover:bg-stone-800 text-sm font-medium">
              次へ <ChevronRight size={16} />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
