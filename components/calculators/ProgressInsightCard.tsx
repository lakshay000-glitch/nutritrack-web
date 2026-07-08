"use client";

import { useEffect, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts";
import { CalculatorCard } from "@/components/ui/CalculatorCard";
import { ResultStat } from "@/components/ui/ResultStat";
import { ProgressInsight, WeightLog } from "@/types";

export function ProgressInsightCard() {
  const [state, setState] = useState<{ loading: boolean; insight?: ProgressInsight; weightLogs?: WeightLog[]; error?: string }>({ loading: true });

  useEffect(() => {
    let active = true;
    fetch("/api/insights/progress")
      .then((response) => response.json())
      .then((data) => {
        if (active) {
          setState({ loading: false, insight: data.insight, weightLogs: data.weightLogs });
        }
      })
      .catch(() => {
        if (active) {
          setState({ loading: false, error: "Progress insights are unavailable right now." });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <CalculatorCard title="Progress Insight" description="Trend, adherence, and streak are generated from your recent logs without any AI step.">
      {state.loading ? (
        <div className="grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((value) => (
            <div key={value} className="h-28 animate-pulse rounded-3xl bg-white/70" />
          ))}
        </div>
      ) : state.error ? (
        <p className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{state.error}</p>
      ) : state.insight ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_260px] lg:items-center">
          <div className="grid gap-4 sm:grid-cols-3">
            <ResultStat
              label="Trend"
              value={state.insight.weightTrend === "losing" ? "↓" : state.insight.weightTrend === "gaining" ? "↑" : "→"}
              hint={state.insight.weightTrend}
            />
            <ResultStat label="Streak" value={state.insight.streakDays} suffix="days" />
            <ResultStat label="Adherence" value={state.insight.calorieGoalAdherencePct} suffix="%" />
          </div>
          <div className="rounded-3xl border border-line bg-white p-4">
            <div className="h-28">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={(state.weightLogs ?? []).map((log) => ({ date: log.date.slice(5), weight: log.weightKg }))}>
                  <Tooltip />
                  <Line type="monotone" dataKey="weight" stroke="#1e8f57" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="lg:col-span-2 rounded-3xl border border-line bg-white p-5 text-sm text-slate-700">
            <p>{state.insight.insightMessages[0]}</p>
            {state.insight.insightMessages[1] ? <p className="mt-2">{state.insight.insightMessages[1]}</p> : null}
          </div>
        </div>
      ) : null}
    </CalculatorCard>
  );
}
