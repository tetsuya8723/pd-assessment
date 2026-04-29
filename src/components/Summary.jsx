import React, { useMemo, useState } from "react";
import { ChevronLeft, Copy, Check } from "lucide-react";
import { ASSESSMENT_CATEGORIES } from "../data";
import { computeAssessmentStatus, evaluateInterpretation } from "../store";

export function Summary({ meta, results, onBack }) {
  const [copied, setCopied] = useState(false);

  const text = useMemo(() => buildText(meta, results), [meta, results]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      alert("コピーに失敗しました");
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <header className="sticky top-0 z-10 bg-white border-b border-stone-200">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-1 text-sm text-stone-600 hover:text-stone-900">
            <ChevronLeft size={16} /> 戻る
          </button>
          <h1 className="text-base font-semibold tracking-tight">テキスト出力</h1>
          <button
            onClick={copy}
            className="flex items-center gap-1 text-sm bg-stone-900 hover:bg-stone-800 text-white px-3 py-1.5 rounded-lg"
          >
            {copied ? <><Check size={14} />コピー済</> : <><Copy size={14} />コピー</>}
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-4">
        <p className="text-xs text-stone-500 mb-2">
          下のテキストをコピーしてカルテに貼り付けてください
        </p>
        <pre className="bg-white border border-stone-200 rounded-lg p-4 text-xs leading-relaxed font-mono whitespace-pre-wrap text-stone-800 select-all">
{text}
        </pre>
      </main>
    </div>
  );
}

export function buildText(meta, results) {
  const lines = [];
  lines.push(`【パーキンソン病評価サマリー】`);
  lines.push(`患者氏名: ${meta.patientName || "(未入力)"}`);
  lines.push(`実施日: ${meta.date || "-"}    評価者: ${meta.evaluatorName || "-"}`);
  lines.push(`セッション: ${meta.session || "-"}    On/Off: ${meta.side || "-"}`);
  lines.push("");

  for (const cat of ASSESSMENT_CATEGORIES) {
    const completedInCat = cat.assessments.filter((a) => {
      const s = computeAssessmentStatus(a, results[a.id]);
      return s.status !== "not_started";
    });
    if (completedInCat.length === 0) continue;
    lines.push(`■ ${cat.title}`);
    for (const a of completedInCat) {
      const r = results[a.id];
      const s = computeAssessmentStatus(a, r);
      const partialMark = s.status === "partial" ? " (一部のみ)" : "";

      if (a.kind === "questionnaire") {
        const flags = evaluateInterpretation(a, s.score);
        const flagText = flags.length ? `  [${flags.map((f) => f.text).join(" / ")}]` : "";
        lines.push(`  ・${a.title}: ${s.score}/${a.scoreRange?.max ?? "?"}${partialMark}${flagText}`);
        if (a.domains && s.status === "complete") {
          for (const d of a.domains) {
            const itemsInDomain = a.items.filter((i) => d.items.includes(i.no));
            const sumD = itemsInDomain.reduce((acc, i) => acc + Number(r.items[i.no] || 0), 0);
            const maxD = itemsInDomain.length * 4;
            const pct = ((sumD / maxD) * 100).toFixed(1);
            lines.push(`    - ${d.name}: ${sumD}/${maxD} (${pct})`);
          }
          if (a.id === "pdq39") {
            const sis = a.domains.map((d) => {
              const items = a.items.filter((i) => d.items.includes(i.no));
              const sumD = items.reduce((acc, i) => acc + Number(r.items[i.no] || 0), 0);
              return (sumD / (items.length * 4)) * 100;
            });
            const si = (sis.reduce((a, b) => a + b, 0) / sis.length).toFixed(1);
            lines.push(`    - SI (Summary Index): ${si}`);
          }
        }
      } else if (a.kind === "nmss") {
        const flags = evaluateInterpretation(a, s.score);
        const flagText = flags.length ? `  [${flags.map((f) => f.text).join(" / ")}]` : "";
        lines.push(`  ・${a.title}: ${s.score}/${a.scoreRange.max}${partialMark}${flagText}`);
      } else if (a.kind === "updrs") {
        const parts = r.parts || {};
        const partsStr = a.parts.map((p) => `${p.id.toUpperCase()}=${parts[p.id] ?? "-"}`).join(", ");
        lines.push(`  ・${a.title}: 合計 ${s.score} (${partsStr})${partialMark}`);
      } else if (a.kind === "stopwatch") {
        const flags = evaluateInterpretation(a, r.value);
        const flagText = flags.length ? `  [${flags.map((f) => f.text).join(" / ")}]` : "";
        lines.push(`  ・${a.title}: ${r.value} 秒${flagText}`);
      } else if (a.kind === "stopwatch_distance") {
        const flags = evaluateInterpretation(a, r.value);
        const flagText = flags.length ? `  [${flags.map((f) => f.text).join(" / ")}]` : "";
        lines.push(`  ・${a.title}: ${r.value} m/s${flagText}`);
      } else if (a.kind === "manual") {
        const flags = evaluateInterpretation(a, r.value);
        const flagText = flags.length ? `  [${flags.map((f) => f.text).join(" / ")}]` : "";
        lines.push(`  ・${a.title}: ${r.value} ${a.unit}${flagText}`);
      } else if (a.kind === "simple") {
        const opt = a.options.find((o) => String(o.value) === String(r.value));
        const flags = evaluateInterpretation(a, r.value);
        const flagText = flags.length ? `  [${flags.map((f) => f.text).join(" / ")}]` : "";
        lines.push(`  ・${a.title}: ${r.value}${opt ? " - " + opt.label.replace(/^\d+\s*-\s*/, "") : ""}${flagText}`);
      } else if (a.kind === "gas") {
        lines.push(`  ・${a.title}: T=${r.value}`);
        if (r.note) lines.push(`    目標: ${r.note}`);
      }
    }
    lines.push("");
  }

  return lines.join("\n").trim();
}
