import { DashboardSummary } from "@/types";
import { CalorieRing } from "@/components/dashboard/CalorieRing";
import { MacroCard } from "@/components/dashboard/MacroCard";
import { MealSection } from "@/components/dashboard/MealSection";

export function DailyOverview({ dashboard }: { dashboard: DashboardSummary }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <CalorieRing
          consumed={dashboard.consumedCalories}
          remaining={dashboard.remainingCalories}
          goal={dashboard.goal.calorieGoal}
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MacroCard label="Protein" current={dashboard.protein} target={dashboard.goal.proteinGoalG} unit="g" />
          <MacroCard label="Carbs" current={dashboard.carbs} target={dashboard.goal.carbsGoalG} unit="g" />
          <MacroCard label="Fat" current={dashboard.fat} target={dashboard.goal.fatGoalG} unit="g" />
          <MacroCard label="Water" current={dashboard.water} target={dashboard.goal.waterGoalMl} unit="ml" />
        </div>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {dashboard.mealBreakdown.map((meal) => (
          <MealSection key={meal.mealType} meal={meal} />
        ))}
      </div>
    </div>
  );
}
