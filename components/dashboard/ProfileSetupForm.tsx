"use client";

import { useState } from "react";
import { profileSetupDefaults } from "@/lib/mock-data";

export function ProfileSetupForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="card grid gap-4 p-8 md:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      {[
        ["name", "Name"],
        ["age", "Age"],
        ["gender", "Gender"],
        ["heightCm", "Height (cm)"],
        ["currentWeightKg", "Current weight (kg)"],
        ["targetWeightKg", "Target weight (kg)"],
        ["activityLevel", "Activity level"],
        ["goalType", "Goal type"],
        ["dietPreference", "Diet preference"],
        ["workoutFrequency", "Workout frequency"]
      ].map(([key, label]) => (
        <label key={key} className="grid gap-2 text-sm font-medium">
          {label}
          <input
            defaultValue={String(profileSetupDefaults[key as keyof typeof profileSetupDefaults] ?? "")}
            className="rounded-2xl border border-line bg-white px-4 py-3 font-normal"
          />
        </label>
      ))}
      <label className="grid gap-2 text-sm font-medium md:col-span-2">
        Allergies
        <input defaultValue="None" className="rounded-2xl border border-line bg-white px-4 py-3 font-normal" />
      </label>
      <label className="grid gap-2 text-sm font-medium md:col-span-2">
        Medical notes
        <textarea className="min-h-28 rounded-2xl border border-line bg-white px-4 py-3 font-normal" />
      </label>
      <div className="md:col-span-2 flex items-center gap-4">
        <button className="rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white">Save profile</button>
        {submitted ? <p className="text-sm text-brand-700">Form submitted. Wire this to `/api/profile/setup` next.</p> : null}
      </div>
    </form>
  );
}
