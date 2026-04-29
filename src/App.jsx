import React, { useState } from "react";
import { useStore } from "./store";
import { Home } from "./components/Home";
import { Summary } from "./components/Summary";
import { PrintReport } from "./components/PrintReport";
import { QuestionnaireRunner } from "./components/QuestionnaireRunner";
import { NmssRunner } from "./components/NmssRunner";
import { StopwatchRunner } from "./components/StopwatchRunner";
import { SimpleSelectRunner, ManualInputRunner, UpdrsRunner, GasRunner } from "./components/SimpleRunners";

export default function App() {
  const [view, setView] = useState("home");
  const store = useStore();

  if (view === "home") {
    return (
      <Home
        meta={store.meta}
        setMeta={store.setMeta}
        results={store.results}
        onStartAssessment={(a) => setView({ type: "assessment", assessment: a })}
        onShowSummary={() => setView("summary")}
        onPrintReport={() => setView("print")}
        onResetAll={store.resetAll}
      />
    );
  }

  if (view === "summary") {
    return <Summary meta={store.meta} results={store.results} onBack={() => setView("home")} />;
  }

  if (view === "print") {
    return <PrintReport meta={store.meta} results={store.results} onBack={() => setView("home")} />;
  }

  if (view.type === "assessment") {
    const a = view.assessment;
    const result = store.results[a.id];
    const onBack = () => setView("home");
    const onComplete = () => setView("home");

    if (a.kind === "questionnaire") {
      return (
        <QuestionnaireRunner
          assessment={a} result={result}
          onSetItem={(itemNo, value) => store.setItemValue(a.id, itemNo, value)}
          onBack={onBack} onComplete={onComplete}
        />
      );
    }
    if (a.kind === "nmss") {
      return (
        <NmssRunner
          assessment={a} result={result}
          onSetFreqSev={(itemNo, freq, sev) => store.setFreqSev(a.id, itemNo, freq, sev)}
          onBack={onBack} onComplete={onComplete}
        />
      );
    }
    if (a.kind === "stopwatch" || a.kind === "stopwatch_distance") {
      return (
        <StopwatchRunner
          assessment={a} result={result}
          onSetValue={(v) => store.updateResult(a.id, { value: v })}
          onBack={onBack} onComplete={onComplete}
        />
      );
    }
    if (a.kind === "manual") {
      return (
        <ManualInputRunner
          assessment={a} result={result}
          onSetValue={(v) => store.updateResult(a.id, { value: v })}
          onBack={onBack} onComplete={onComplete}
        />
      );
    }
    if (a.kind === "simple") {
      return (
        <SimpleSelectRunner
          assessment={a} result={result}
          onSetValue={(v) => store.updateResult(a.id, { value: v })}
          onBack={onBack} onComplete={onComplete}
        />
      );
    }
    if (a.kind === "updrs") {
      return (
        <UpdrsRunner
          assessment={a} result={result}
          onUpdate={(partial) => store.updateResult(a.id, partial)}
          onBack={onBack} onComplete={onComplete}
        />
      );
    }
    if (a.kind === "gas") {
      return (
        <GasRunner
          assessment={a} result={result}
          onUpdate={(partial) => store.updateResult(a.id, partial)}
          onBack={onBack} onComplete={onComplete}
        />
      );
    }
  }

  return <div>Unknown view</div>;
}
