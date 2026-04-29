import React, { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Check, X } from "lucide-react";
import { evaluateInterpretation } from "../store";

// 問診型ランナー（FOGQ, BBS, Mini-BESTest, PDQ-39, FIM）
export function QuestionnaireRunner({ assessment, result, onSetItem, onBack, onComplete }) {
  const items = assessment.items;
  const answered = result?.items || {};
  // 最初の未回答に飛ぶ
  const firstUnansweredIdx = items.findIndex((it) => answered[it.no] == null);
  const [currentIdx, setCurrentIdx] = useState(firstUnansweredIdx === -1 ? 0 : firstUnansweredIdx);

  const item = items[currentIdx];
  const isFirst = currentIdx === 0;
  const isLast = currentIdx === items.length - 1;
  const totalAnswered = Object.keys(answered).length;
  const allAnswered = totalAnswered === items.length;

  const score = useMemo(
    () => Object.values(answered).reduce((a, b) => a + Number(b || 0), 0),
    [answered]
  );

  const handleSelect = (value) => {
    onSetItem(item.no, value);
    // 自動的に次の問題へ
    if (!isLast) {
      setTimeout(() => setCurrentIdx((i) => i + 1), 250);
    }
  };

  const goPrev = () => !isFirst && setCurrentIdx((i) => i - 1);
  const goNext = () => !isLast && setCurrentIdx((i) => i + 1);

  const flags = allAnswered ? evaluateInterpretation(assessment, score) : [];

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-stone-200">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={onBack}
              className="flex items-center gap-1 text-sm text-stone-600 hover:text-stone-900"
            >
              <ChevronLeft size={16} /> 戻る
            </button>
            <div className="text-xs text-stone-500 tabular-nums">
              {totalAnswered} / {items.length} 回答
            </div>
          </div>
          <h1 className="text-base font-semibold tracking-tight">{assessment.title}</h1>
          <p className="text-[11px] text-stone-500">{assessment.fullName}</p>
          {/* progress bar */}
          <div className="mt-2 h-1 bg-stone-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-stone-900 transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / items.length) * 100}%` }}
            />
          </div>
          {/* item nav dots */}
          <div className="mt-2 flex gap-1 flex-wrap">
            {items.map((it, i) => {
              const isAnswered = answered[it.no] != null;
              const isCurrent = i === currentIdx;
              return (
                <button
                  key={it.no}
                  onClick={() => setCurrentIdx(i)}
                  className={`w-6 h-6 text-[10px] rounded font-medium tabular-nums transition-colors ${
                    isCurrent
                      ? "bg-stone-900 text-white"
                      : isAnswered
                      ? "bg-stone-200 text-stone-700"
                      : "bg-stone-50 text-stone-400 border border-stone-200"
                  }`}
                  title={`Q${it.no}`}
                >
                  {it.no}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Question */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        <div className="bg-white rounded-xl border border-stone-200 p-5 shadow-sm">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-xs font-semibold text-stone-400 tabular-nums">
              Q{item.no}
            </span>
            {item.section && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-600">
                {item.section}
              </span>
            )}
            {item.domain && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-600">
                {item.domain}
              </span>
            )}
          </div>
          <h2 className="text-lg font-semibold text-stone-900 leading-snug mb-2">
            {item.question}
          </h2>
          {item.instruction && (
            <p className="text-sm text-stone-600 mb-4 px-3 py-2 bg-stone-50 rounded border border-stone-100">
              💡 {item.instruction}
            </p>
          )}

          {/* Options */}
          <div className="space-y-2 mt-5">
            {item.options.map((opt) => {
              const selected = answered[item.no] === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => handleSelect(opt.value)}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-all flex items-start gap-3 ${
                    selected
                      ? "bg-stone-900 text-white border-stone-900 shadow"
                      : "bg-white border-stone-200 hover:border-stone-400 text-stone-800"
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-semibold text-sm ${
                      selected ? "bg-white text-stone-900" : "bg-stone-100 text-stone-700"
                    }`}
                  >
                    {opt.value}
                  </div>
                  <div className="flex-1 text-sm leading-snug pt-0.5">{opt.label}</div>
                  {selected && <Check size={16} className="flex-shrink-0 mt-1" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Score preview if complete */}
        {allAnswered && (
          <div className="mt-4 bg-stone-900 text-white rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-stone-300">合計スコア</span>
              <span className="text-2xl font-bold tabular-nums">
                {score}
                <span className="text-sm text-stone-400 ml-1">
                  / {assessment.scoreRange?.max ?? "?"}
                </span>
              </span>
            </div>
            {flags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {flags.map((f, i) => (
                  <span
                    key={i}
                    className={`text-[10px] px-2 py-1 rounded ${
                      f.tone === "danger"
                        ? "bg-red-500 text-white"
                        : f.tone === "warn"
                        ? "bg-amber-500 text-white"
                        : "bg-stone-700 text-stone-200"
                    }`}
                  >
                    {f.text}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Bottom nav */}
      <footer className="sticky bottom-0 bg-white border-t border-stone-200 px-4 py-3">
        <div className="max-w-2xl mx-auto flex gap-2">
          <button
            onClick={goPrev}
            disabled={isFirst}
            className="flex-1 flex items-center justify-center gap-1 px-4 py-2.5 rounded-lg border border-stone-200 text-stone-700 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-stone-50 text-sm font-medium"
          >
            <ChevronLeft size={16} /> 前へ
          </button>
          {isLast ? (
            <button
              onClick={onComplete}
              className="flex-1 flex items-center justify-center gap-1 px-4 py-2.5 rounded-lg bg-stone-900 text-white hover:bg-stone-800 text-sm font-medium"
            >
              評価を終了 <Check size={16} />
            </button>
          ) : (
            <button
              onClick={goNext}
              className="flex-1 flex items-center justify-center gap-1 px-4 py-2.5 rounded-lg bg-stone-900 text-white hover:bg-stone-800 text-sm font-medium"
            >
              次へ <ChevronRight size={16} />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
