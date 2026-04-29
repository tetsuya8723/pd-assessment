import React, { useState } from "react";
import { ChevronLeft, Save, Check } from "lucide-react";
import { evaluateInterpretation } from "../store";

// 単一選択型（H&Y, FAC, mRS）
export function SimpleSelectRunner({ assessment, result, onSetValue, onBack, onComplete }) {
  const value = result?.value ?? "";
  const flags = value !== "" ? evaluateInterpretation(assessment, value) : [];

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
        {assessment.description && (
          <p className="text-sm text-stone-600 mb-4">{assessment.description}</p>
        )}

        <div className="space-y-2">
          {assessment.options.map((opt) => {
            const selected = String(value) === String(opt.value);
            return (
              <button
                key={opt.value}
                onClick={() => {
                  onSetValue(opt.value);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-all flex items-start gap-3 ${
                  selected ? "bg-stone-900 text-white border-stone-900 shadow" : "bg-white border-stone-200 hover:border-stone-400 text-stone-800"
                }`}
              >
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  selected ? "bg-white text-stone-900" : "bg-stone-100 text-stone-700"
                }`}>{opt.value}</div>
                <div className="flex-1 text-sm leading-snug pt-2">{opt.label}</div>
                {selected && <Check size={18} className="flex-shrink-0 mt-3" />}
              </button>
            );
          })}
        </div>

        {flags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1">
            {flags.map((f, i) => (
              <span key={i} className={`text-[11px] px-2 py-1 rounded ${f.tone === "danger" ? "bg-red-500 text-white" : "bg-amber-500 text-white"}`}>
                {f.text}
              </span>
            ))}
          </div>
        )}
      </main>

      <footer className="sticky bottom-0 bg-white border-t border-stone-200 px-4 py-3">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={onComplete}
            disabled={value === ""}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-stone-900 text-white hover:bg-stone-800 disabled:opacity-30 text-sm font-semibold"
          >
            <Save size={16} /> 保存して戻る
          </button>
        </div>
      </footer>
    </div>
  );
}

// 手動入力型（6MWT等）
export function ManualInputRunner({ assessment, result, onSetValue, onBack, onComplete }) {
  const [value, setValue] = useState(result?.value ?? "");
  const flags = value !== "" ? evaluateInterpretation(assessment, value) : [];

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

        <div className="bg-white rounded-xl border border-stone-200 p-6">
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-stone-500 font-semibold">計測値 ({assessment.unit})</span>
            <input
              type="number"
              step="0.01"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={`例: 350`}
              autoFocus
              className="mt-2 w-full text-4xl font-bold tabular-nums px-4 py-4 border-2 border-stone-200 rounded-lg focus:border-stone-900 focus:outline-none text-center"
            />
          </label>
          {assessment.interpretation && (
            <div className="mt-3 text-xs text-stone-500 space-y-1">
              {assessment.interpretation.map((r, i) => (<p key={i}>※ {r.note || r.label}</p>))}
            </div>
          )}
        </div>

        {flags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {flags.map((f, i) => (
              <span key={i} className={`text-[11px] px-2 py-1 rounded ${f.tone === "danger" ? "bg-red-500 text-white" : "bg-amber-500 text-white"}`}>{f.text}</span>
            ))}
          </div>
        )}
      </main>

      <footer className="sticky bottom-0 bg-white border-t border-stone-200 px-4 py-3">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => { onSetValue(value); onComplete(); }}
            disabled={value === ""}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-stone-900 text-white hover:bg-stone-800 disabled:opacity-30 text-sm font-semibold"
          >
            <Save size={16} /> 保存して戻る
          </button>
        </div>
      </footer>
    </div>
  );
}

// MDS-UPDRS 4パート入力
export function UpdrsRunner({ assessment, result, onUpdate, onBack, onComplete }) {
  const parts = result?.parts || {};
  const setPart = (id, v) => onUpdate({ parts: { ...parts, [id]: v } });
  const sum = Object.values(parts).reduce((a, b) => a + Number(b || 0), 0);
  const filled = Object.values(parts).filter((v) => v !== "" && v != null).length;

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
        <p className="text-sm text-stone-600 mb-2">{assessment.description}</p>
        <p className="text-xs text-amber-700 bg-amber-50 px-3 py-2 rounded mb-4">{assessment.description2}</p>

        <div className="space-y-3">
          {assessment.parts.map((p) => (
            <div key={p.id} className="bg-white border border-stone-200 rounded-lg p-4">
              <label className="block">
                <span className="block text-sm font-semibold text-stone-800">{p.label}</span>
                <span className="block text-[11px] text-stone-500 mt-0.5 leading-snug">{p.hint}</span>
                <input
                  type="number"
                  min={0}
                  max={p.max}
                  value={parts[p.id] ?? ""}
                  onChange={(e) => setPart(p.id, e.target.value)}
                  placeholder={`0 - ${p.max}`}
                  className="mt-2 w-full text-2xl font-bold tabular-nums px-3 py-2 border-2 border-stone-200 rounded focus:border-stone-900 focus:outline-none text-right"
                />
              </label>
            </div>
          ))}
        </div>

        {filled > 0 && (
          <div className="mt-4 bg-stone-900 text-white rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-stone-300">合計 (Part I-IV)</span>
              <span className="text-2xl font-bold tabular-nums">{sum}{filled < 4 && <span className="text-xs text-stone-400 ml-1">(一部のみ)</span>}</span>
            </div>
          </div>
        )}
      </main>

      <footer className="sticky bottom-0 bg-white border-t border-stone-200 px-4 py-3">
        <div className="max-w-2xl mx-auto">
          <button onClick={onComplete} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-stone-900 text-white hover:bg-stone-800 text-sm font-semibold">
            <Save size={16} /> 保存して戻る
          </button>
        </div>
      </footer>
    </div>
  );
}

// GAS 入力
export function GasRunner({ assessment, result, onUpdate, onBack, onComplete }) {
  const [tScore, setTScore] = useState(result?.value ?? "");
  const [note, setNote] = useState(result?.note ?? "");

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

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6 space-y-4">
        <p className="text-sm text-stone-600">{assessment.description}</p>

        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <label className="block">
            <span className="block text-sm font-semibold text-stone-800">目標内容（SMART原則で）</span>
            <span className="block text-[11px] text-stone-500 mt-0.5">例: 4週後に屋外10mを独歩で歩行できる</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="mt-2 w-full text-sm px-3 py-2 border border-stone-200 rounded focus:border-stone-900 focus:outline-none resize-none"
            />
          </label>
        </div>

        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <label className="block">
            <span className="block text-sm font-semibold text-stone-800">T-score</span>
            <span className="block text-[11px] text-stone-500 mt-0.5">50:目標達成 / &gt;50:期待以上 / &lt;50:未達</span>
            <input
              type="number"
              step="0.1"
              value={tScore}
              onChange={(e) => setTScore(e.target.value)}
              placeholder="例: 50"
              className="mt-2 w-full text-2xl font-bold tabular-nums px-3 py-2 border-2 border-stone-200 rounded focus:border-stone-900 focus:outline-none text-right"
            />
          </label>
        </div>
      </main>

      <footer className="sticky bottom-0 bg-white border-t border-stone-200 px-4 py-3">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => { onUpdate({ value: tScore, note }); onComplete(); }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-stone-900 text-white hover:bg-stone-800 text-sm font-semibold"
          >
            <Save size={16} /> 保存して戻る
          </button>
        </div>
      </footer>
    </div>
  );
}
