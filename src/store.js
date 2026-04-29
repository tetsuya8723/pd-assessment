// 全評価結果のグローバル状態管理（メモリのみ、保存なし）
import { useState, useCallback } from "react";

export function useStore() {
  const [meta, setMeta] = useState({
    patientName: "",
    date: today(),
    evaluatorName: "",
    session: "",
    side: "",
  });
  const [results, setResults] = useState({});

  const updateResult = useCallback((assessmentId, partial) => {
    setResults((prev) => ({
      ...prev,
      [assessmentId]: { ...(prev[assessmentId] || {}), ...partial },
    }));
  }, []);

  const setItemValue = useCallback((assessmentId, itemNo, value) => {
    setResults((prev) => {
      const current = prev[assessmentId] || {};
      const items = { ...(current.items || {}), [itemNo]: value };
      return { ...prev, [assessmentId]: { ...current, items } };
    });
  }, []);

  const setFreqSev = useCallback((assessmentId, itemNo, freq, sev) => {
    setResults((prev) => {
      const current = prev[assessmentId] || {};
      const freqSev = { ...(current.freqSev || {}), [itemNo]: { freq, sev } };
      return { ...prev, [assessmentId]: { ...current, freqSev } };
    });
  }, []);

  const clearAssessment = useCallback((assessmentId) => {
    setResults((prev) => {
      const next = { ...prev };
      delete next[assessmentId];
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    setResults({});
    setMeta({
      patientName: "",
      date: today(),
      evaluatorName: "",
      session: "",
      side: "",
    });
  }, []);

  return {
    meta,
    setMeta,
    results,
    updateResult,
    setItemValue,
    setFreqSev,
    clearAssessment,
    resetAll,
    loaded: true,
  };
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

// 評価の完了状態とスコアを計算
export function computeAssessmentStatus(assessment, result) {
  if (!result) return { status: "not_started", score: null, total: null };

  if (assessment.kind === "questionnaire") {
    const items = result.items || {};
    const total = assessment.items.length;
    const answered = Object.keys(items).length;
    const score = Object.values(items).reduce((a, b) => a + Number(b || 0), 0);
    return {
      status: answered === 0 ? "not_started" : answered === total ? "complete" : "partial",
      score, answered, total,
    };
  }

  if (assessment.kind === "nmss") {
    const fs = result.freqSev || {};
    const total = assessment.items.length;
    const answered = Object.values(fs).filter((x) => x && x.freq != null && x.sev != null).length;
    const score = Object.values(fs).reduce(
      (a, b) => a + (b && b.freq != null && b.sev != null ? Number(b.freq) * Number(b.sev) : 0), 0
    );
    return {
      status: answered === 0 ? "not_started" : answered === total ? "complete" : "partial",
      score, answered, total,
    };
  }

  if (assessment.kind === "updrs") {
    const parts = result.parts || {};
    const filled = Object.values(parts).filter((v) => v !== "" && v != null).length;
    const score = Object.values(parts).reduce((a, b) => a + Number(b || 0), 0);
    return {
      status: filled === 0 ? "not_started" : filled === 4 ? "complete" : "partial",
      score, answered: filled, total: 4,
    };
  }

  if (assessment.kind === "simple" || assessment.kind === "stopwatch" ||
      assessment.kind === "stopwatch_distance" || assessment.kind === "manual") {
    const v = result.value;
    return {
      status: v === "" || v == null ? "not_started" : "complete",
      score: v, answered: v == null || v === "" ? 0 : 1, total: 1,
    };
  }

  if (assessment.kind === "gas") {
    return {
      status: result.value == null || result.value === "" ? "not_started" : "complete",
      score: result.value, note: result.note,
      answered: result.value == null || result.value === "" ? 0 : 1, total: 1,
    };
  }

  return { status: "not_started", score: null };
}

export function evaluateInterpretation(assessment, score) {
  if (!assessment.interpretation || score == null || score === "") return [];
  const flags = [];
  const v = Number(score);
  for (const rule of assessment.interpretation) {
    if (rule.threshold == null) {
      if (rule.note) flags.push({ tone: "info", text: rule.note });
      continue;
    }
    if (rule.direction === "above" && v >= rule.threshold) {
      flags.push({ tone: rule.tone || "warn", text: rule.label });
    } else if ((rule.direction === "below" || !rule.direction) && v < rule.threshold) {
      flags.push({ tone: rule.tone || "warn", text: rule.label });
    }
  }
  return flags;
}
