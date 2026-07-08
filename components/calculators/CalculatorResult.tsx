"use client";

import { useState } from "react";
import type { CalculatorDefinition, CalculatorResult as CalculatorResultValues } from "@/types/calculator";

type ActionState = {
  saveMessage: string | null;
  applyMessage: string | null;
  saving: boolean;
  applying: boolean;
};

function formatLabel(label: string) {
  return label
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function CalculatorResult({
  result,
  calculator,
  inputData
}: {
  result: CalculatorResultValues;
  calculator: CalculatorDefinition;
  inputData: Record<string, string | number>;
}) {
  const [actionState, setActionState] = useState<ActionState>({
    saveMessage: null,
    applyMessage: null,
    saving: false,
    applying: false
  });

  async function saveResult() {
    setActionState((current) => ({ ...current, saving: true, saveMessage: null }));

    try {
      const response = await fetch(`/api/calculators/${calculator.slug}/save-result`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputJson: inputData, resultJson: result })
      });

      const data = (await response.json()) as { message?: string; error?: string };

      setActionState((current) => ({
        ...current,
        saving: false,
        saveMessage: response.ok ? data.message ?? "Result saved." : data.error ?? "Could not save result."
      }));
    } catch {
      setActionState((current) => ({ ...current, saving: false, saveMessage: "Could not save result." }));
    }
  }

  async function applyResult() {
    setActionState((current) => ({ ...current, applying: true, applyMessage: null }));

    try {
      const response = await fetch("/api/calculators/apply-target", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ calculatorSlug: calculator.slug, result })
      });

      const data = (await response.json()) as { message?: string; error?: string };

      setActionState((current) => ({
        ...current,
        applying: false,
        applyMessage: response.ok ? data.message ?? "Result applied." : data.error ?? "Could not apply result."
      }));
    } catch {
      setActionState((current) => ({ ...current, applying: false, applyMessage: "Could not apply result." }));
    }
  }

  return (
    <div className="rounded-3xl border border-brand-100 bg-brand-50/60 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Your Result</h2>
          <p className="mt-2 text-sm text-slate-700">{calculator.name} output is calculated locally from the values you entered.</p>
        </div>
        {calculator.isPremium ? <span className="pill">Premium</span> : <span className="pill">Free</span>}
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {Object.entries(result).map(([key, value]) => (
          <div key={key} className="rounded-2xl border border-white/80 bg-white/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{formatLabel(key)}</p>
            <p className="mt-2 text-lg font-semibold text-ink">{String(value)}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={saveResult}
          disabled={actionState.saving}
          className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-wait disabled:text-slate-400"
        >
          {actionState.saving ? "Saving..." : "Save Result"}
        </button>
        {calculator.canApplyToProfile ? (
          <button
            type="button"
            onClick={applyResult}
            disabled={actionState.applying}
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-wait disabled:bg-brand-300"
          >
            {actionState.applying ? "Applying..." : "Apply to My Profile"}
          </button>
        ) : null}
      </div>
      {actionState.saveMessage ? <p className="mt-4 text-sm text-slate-700">{actionState.saveMessage}</p> : null}
      {actionState.applyMessage ? <p className="mt-2 text-sm text-slate-700">{actionState.applyMessage}</p> : null}
    </div>
  );
}
