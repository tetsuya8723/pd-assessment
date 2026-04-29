import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, Play, Square, RotateCcw, Save, Edit3 } from "lucide-react";
import { evaluateInterpretation } from "../store";

// ストップウォッチ型ランナー（TUG, 10mWT）
export function StopwatchRunner({ assessment, result, onSetValue, onBack, onComplete }) {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0); // ms
  const [savedValue, setSavedValue] = useState(result?.value ?? "");
  const [manualEdit, setManualEdit] = useState(false);
  const startRef = useRef(null);
  const rafRef = useRef(null);

  // タイマー
  useEffect(() => {
    if (running) {
      startRef.current = performance.now() - elapsed;
      const tick = () => {
        setElapsed(performance.now() - startRef.current);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } else if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    return () => rafRef.current && cancelAnimationFrame(rafRef.current);
  }, [running]);

  const seconds = (elapsed / 1000).toFixed(2);

  const isDistance = assessment.kind === "stopwatch_distance";
  const distance = assessment.distance || 10;
  const speed = elapsed > 0 ? (distance / (elapsed / 1000)).toFixed(2) : "0.00";

  const start = () => setRunning(true);
  const stop = () => {
    setRunning(false);
    setSavedValue(seconds);
  };
  const reset = () => {
    setRunning(false);
    setElapsed(0);
    setSavedValue("");
  };
  const save = () => {
    // TUGは秒、10mWTは速度(m/s)を保存
    if (isDistance) {
      const sec = parseFloat(savedValue || seconds);
      if (sec > 0) onSetValue((distance / sec).toFixed(3));
    } else {
      onSetValue(parseFloat(savedValue || seconds));
    }
    onComplete();
  };

  const flags = savedValue
    ? evaluateInterpretation(
        assessment,
        isDistance ? parseFloat(savedValue || seconds) : parseFloat(savedValue || seconds)
      )
    : [];

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <header className="sticky top-0 z-10 bg-white border-b border-stone-200">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <button onClick={onBack} className="flex items-center gap-1 text-sm text-stone-600 hover:text-stone-900 mb-2">
            <ChevronLeft size={16} /> 戻る
          </button>
          <h1 className="text-base font-semibold tracking-tight">{assessment.title}</h1>
          <p className="text-[11px] text-stone-500">{assessment.fullName}</p>
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        {assessment.instruction && (
          <div className="mb-4 px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-900">
            <div className="font-semibold text-xs uppercase tracking-wider text-amber-700 mb-1">指示</div>
            {assessment.instruction}
          </div>
        )}

        {/* Stopwatch */}
        <div className="bg-white rounded-2xl border border-stone-200 p-8 shadow-sm text-center">
          <div className="text-stone-400 text-xs uppercase tracking-wider mb-2">経過時間</div>
          <div className="text-7xl font-bold tabular-nums tracking-tight text-stone-900 mb-1">
            {seconds}
          </div>
          <div className="text-stone-500 text-sm mb-6">秒</div>

          {isDistance && elapsed > 0 && !running && (
            <div className="mb-6 px-4 py-3 bg-stone-100 rounded-lg inline-block">
              <span className="text-xs text-stone-600 mr-2">速度</span>
              <span className="text-2xl font-bold tabular-nums text-stone-900">{speed}</span>
              <span className="text-sm text-stone-500 ml-1">m/s</span>
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-center gap-3 flex-wrap">
            {!running ? (
              <button
                onClick={start}
                className="flex items-center gap-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-lg font-semibold shadow-lg"
              >
                <Play size={22} fill="white" /> 開始
              </button>
            ) : (
              <button
                onClick={stop}
                className="flex items-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-full text-lg font-semibold shadow-lg"
              >
                <Square size={22} fill="white" /> 停止
              </button>
            )}
            {elapsed > 0 && !running && (
              <button
                onClick={reset}
                className="flex items-center gap-2 px-5 py-4 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full text-sm font-medium"
              >
                <RotateCcw size={16} /> リセット
              </button>
            )}
          </div>
        </div>

        {/* Manual edit */}
        {!running && (
          <div className="mt-4 bg-white rounded-xl border border-stone-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-wider text-stone-500 font-semibold">手動入力（修正用）</span>
              <button onClick={() => setManualEdit((m) => !m)} className="text-stone-400 hover:text-stone-700 text-xs flex items-center gap-1">
                <Edit3 size={12} /> {manualEdit ? "閉じる" : "編集"}
              </button>
            </div>
            {manualEdit && (
              <input
                type="number"
                step="0.01"
                value={savedValue}
                onChange={(e) => setSavedValue(e.target.value)}
                placeholder="秒"
                className="w-full px-3 py-2 border border-stone-200 rounded-lg text-lg tabular-nums focus:border-stone-900 focus:outline-none"
              />
            )}
          </div>
        )}

        {/* Save preview */}
        {savedValue && !running && (
          <div className="mt-4 bg-stone-900 text-white rounded-xl p-4">
            <div className="text-xs uppercase tracking-wider text-stone-300 mb-2">保存される値</div>
            <div className="flex items-baseline gap-2">
              {isDistance ? (
                <>
                  <span className="text-3xl font-bold tabular-nums">
                    {(distance / parseFloat(savedValue)).toFixed(3)}
                  </span>
                  <span className="text-sm text-stone-300">m/s</span>
                  <span className="text-xs text-stone-500 ml-2">({savedValue}秒 / {distance}m)</span>
                </>
              ) : (
                <>
                  <span className="text-3xl font-bold tabular-nums">{savedValue}</span>
                  <span className="text-sm text-stone-300">秒</span>
                </>
              )}
            </div>
            {flags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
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
        <div className="max-w-2xl mx-auto">
          <button
            onClick={save}
            disabled={!savedValue}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-stone-900 text-white hover:bg-stone-800 disabled:opacity-30 disabled:cursor-not-allowed text-sm font-semibold"
          >
            <Save size={16} /> 保存して戻る
          </button>
        </div>
      </footer>
    </div>
  );
}
