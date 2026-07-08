"use client";

import { Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { calculateCalorieGoal } from "@/lib/calculators/calorieGoal";
import { calculateMacroGoals } from "@/lib/calculators/macros";
import { mockProfile } from "@/lib/mock-data";
import { CalculatorCard } from "@/components/ui/CalculatorCard";
import { ResultStat } from "@/components/ui/ResultStat";

export function MacroCalculator() {
  const calorieGoal = calculateCalorieGoal(mockProfile);
  const macros = calculateMacroGoals(mockProfile.goalType, mockProfile.dietPreference, calorieGoal);
  const data = [
    { name: "Protein", value: macros.proteinGoalG * 4, fill: "#1e8f57" },
    { name: "Carbs", value: macros.carbsGoalG * 4, fill: "#2678d8" },
    { name: "Fat", value: macros.fatGoalG * 9, fill: "#f28b30" }
  ];

  return (
    <CalculatorCard
      title="Macro Split Calculator"
      description="Macro targets are derived from your calorie goal and current goal type. The chart shows calorie share by protein, carbs, and fat."
    >
      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-center">
        <div className="h-72 rounded-3xl border border-line bg-white p-4">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={4} />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <ResultStat label="Protein" value={macros.proteinGoalG} suffix={`g • ${Math.round(macros.proteinPercent * 100)}%`} />
          <ResultStat label="Carbs" value={macros.carbsGoalG} suffix={`g • ${Math.round(macros.carbsPercent * 100)}%`} />
          <ResultStat label="Fat" value={macros.fatGoalG} suffix={`g • ${Math.round(macros.fatPercent * 100)}%`} />
        </div>
      </div>
    </CalculatorCard>
  );
}
