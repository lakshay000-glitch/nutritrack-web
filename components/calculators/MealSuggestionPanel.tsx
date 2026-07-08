"use client";

import { useEffect, useState } from "react";
import { CalculatorCard } from "@/components/ui/CalculatorCard";
import { RankedSuggestion } from "@/types";

export function MealSuggestionPanel() {
  const [state, setState] = useState<{ loading: boolean; suggestions: RankedSuggestion[]; remaining?: { calories: number; proteinG: number }; error?: string }>({
    loading: true,
    suggestions: []
  });

  useEffect(() => {
    let active = true;
    fetch("/api/meals/suggestions")
      .then((response) => response.json())
      .then((data) => {
        if (!active) {
          return;
        }

        setState({
          loading: false,
          suggestions: data.suggestions,
          remaining: { calories: data.remaining.calories, proteinG: data.remaining.proteinG }
        });
      })
      .catch(() => {
        if (active) {
          setState({ loading: false, suggestions: [], error: "Could not load meal suggestions right now." });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <CalculatorCard
      title="Meal Suggestions"
      description="Suggestions are ranked against your remaining calorie and macro budget using a deterministic score."
    >
      {state.loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((value) => (
            <div key={value} className="h-32 animate-pulse rounded-3xl bg-white/70" />
          ))}
        </div>
      ) : state.error ? (
        <p className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{state.error}</p>
      ) : state.suggestions.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-line bg-white/60 p-4 text-sm text-slate-600">No suggestions are available until you log enough food for the day.</p>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            You have {state.remaining?.calories ?? 0} kcal and {state.remaining?.proteinG ?? 0} g protein left today.
          </p>
          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {state.suggestions.map((suggestion) => (
              <article key={suggestion.food.id} className="rounded-3xl border border-line bg-white p-5 shadow-soft">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">{suggestion.food.name}</h3>
                    <p className="text-sm text-slate-500">Score {suggestion.score}</p>
                  </div>
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                    {suggestion.food.calories} kcal
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-700">{suggestion.reasons[0]}</p>
                <div className="mt-4 flex gap-3 text-xs text-slate-500">
                  <span>P {suggestion.food.proteinG}g</span>
                  <span>C {suggestion.food.carbsG}g</span>
                  <span>F {suggestion.food.fatG}g</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </CalculatorCard>
  );
}
