"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { calculateBmr } from "@/lib/calculators/bmr";
import { calculateTdee } from "@/lib/calculators/tdee";
import { calculateCalorieGoal } from "@/lib/calculators/calorieGoal";
import { mockProfile } from "@/lib/mock-data";
import { CalculatorProfileInput } from "@/types";
import { CalculatorCard } from "@/components/ui/CalculatorCard";
import { ResultStat } from "@/components/ui/ResultStat";

function hasValidProfile(profile: Partial<CalculatorProfileInput>) {
  return Boolean(profile.age && profile.heightCm && profile.currentWeightKg && profile.activityLevel && profile.goalType && profile.dietPreference);
}

export function BmrTdeeCalculator({ initialProfile = mockProfile }: { initialProfile?: Partial<CalculatorProfileInput> }) {
  const [form, setForm] = useState<Partial<CalculatorProfileInput>>(initialProfile);
  const [debouncedForm, setDebouncedForm] = useState(form);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedForm(form), 150);
    return () => clearTimeout(timer);
  }, [form]);

  const isComplete = hasValidProfile(debouncedForm);
  const result = useMemo(() => {
    if (!isComplete) {
      return null;
    }

    const profile = debouncedForm as CalculatorProfileInput;
    return {
      bmr: Math.round(calculateBmr(profile)),
      tdee: Math.round(calculateTdee(profile)),
      calorieGoal: calculateCalorieGoal(profile)
    };
  }, [debouncedForm, isComplete]);

  return (
    <CalculatorCard
      title="BMR, TDEE, and Calorie Goal"
      description="Adjust your body stats and activity level to see your maintenance estimate and target calories update in real time."
    >
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium">
            Weight (kg)
            <input
              type="number"
              value={form.currentWeightKg ?? ""}
              onChange={(event) => setForm((current) => ({ ...current, currentWeightKg: Number(event.target.value) }))}
              className="rounded-2xl border border-line bg-white px-4 py-3"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Height (cm)
            <input
              type="number"
              value={form.heightCm ?? ""}
              onChange={(event) => setForm((current) => ({ ...current, heightCm: Number(event.target.value) }))}
              className="rounded-2xl border border-line bg-white px-4 py-3"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Age
            <input
              type="number"
              value={form.age ?? ""}
              onChange={(event) => setForm((current) => ({ ...current, age: Number(event.target.value) }))}
              className="rounded-2xl border border-line bg-white px-4 py-3"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Gender
            <select
              value={form.gender ?? "other"}
              onChange={(event) => setForm((current) => ({ ...current, gender: event.target.value as CalculatorProfileInput["gender"] }))}
              className="rounded-2xl border border-line bg-white px-4 py-3"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Activity level
            <select
              value={form.activityLevel ?? "moderate"}
              onChange={(event) => setForm((current) => ({ ...current, activityLevel: event.target.value as CalculatorProfileInput["activityLevel"] }))}
              className="rounded-2xl border border-line bg-white px-4 py-3"
            >
              <option value="sedentary">Sedentary</option>
              <option value="light">Lightly active</option>
              <option value="moderate">Moderately active</option>
              <option value="active">Very active</option>
              <option value="athlete">Athlete</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Goal type
            <select
              value={form.goalType ?? "weight_loss"}
              onChange={(event) => setForm((current) => ({ ...current, goalType: event.target.value as CalculatorProfileInput["goalType"] }))}
              className="rounded-2xl border border-line bg-white px-4 py-3"
            >
              <option value="weight_loss">Weight loss</option>
              <option value="maintenance">Maintenance</option>
              <option value="weight_gain">Weight gain</option>
              <option value="muscle_gain">Muscle gain</option>
              <option value="healthy_lifestyle">Healthy lifestyle</option>
            </select>
          </label>
        </div>
        {!isComplete ? (
          <div className="rounded-3xl border border-dashed border-line bg-white/70 p-6 text-sm text-slate-600">
            Add your profile information to unlock the calculator results.
            <div className="mt-4">
              <Link href="/profile" className="font-semibold text-brand-700">
                Complete profile setup
              </Link>
            </div>
          </div>
        ) : result ? (
          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-1">
            <ResultStat label="BMR" value={result.bmr} suffix="kcal" hint="Resting energy use per day" />
            <ResultStat label="TDEE" value={result.tdee} suffix="kcal" hint="Estimated maintenance calories" />
            <ResultStat label="Goal" value={result.calorieGoal} suffix="kcal" hint="Your current target" />
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-1">
            {[0, 1, 2].map((value) => (
              <div key={value} className="h-28 animate-pulse rounded-3xl bg-white/70" />
            ))}
          </div>
        )}
      </div>
    </CalculatorCard>
  );
}
