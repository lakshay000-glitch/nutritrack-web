import { FoodLog, ProgressInsight, WeightLog } from "@/types";

function toDate(value: string) {
  return new Date(`${value}T00:00:00Z`);
}

function uniqueLogDays(foodLogs: FoodLog[]) {
  return [...new Set(foodLogs.map((log) => log.logDate))].sort();
}

function calculateStreakDays(foodLogs: FoodLog[]) {
  const sortedDays = uniqueLogDays(foodLogs);
  if (sortedDays.length === 0) {
    return 0;
  }

  let streak = 1;
  for (let index = sortedDays.length - 1; index > 0; index -= 1) {
    const current = toDate(sortedDays[index]);
    const previous = toDate(sortedDays[index - 1]);
    const diffDays = (current.getTime() - previous.getTime()) / 86400000;

    if (diffDays === 1) {
      streak += 1;
    } else {
      break;
    }
  }

  return streak;
}

function buildInsightMessages(insight: Omit<ProgressInsight, "insightMessages">) {
  const messages: string[] = [];

  if (insight.weightTrend === "losing") {
    messages.push(`Weight is trending down by ${Math.abs(insight.avgWeeklyWeightChange).toFixed(2)} kg per week.`);
  } else if (insight.weightTrend === "gaining") {
    messages.push(`Weight is trending up by ${insight.avgWeeklyWeightChange.toFixed(2)} kg per week.`);
  } else {
    messages.push("Weight has been broadly stable across the selected range.");
  }

  if (insight.calorieGoalAdherencePct >= 85) {
    messages.push("Calorie adherence is strong. Keep the logging streak consistent.");
  } else if (insight.calorieGoalAdherencePct >= 65) {
    messages.push("Adherence is moderate. Tightening consistency should improve trend quality.");
  } else {
    messages.push("Logging or calorie consistency is low. Improve daily logging before adjusting the plan.");
  }

  return messages;
}

export function calculateProgressInsight(
  weightLogs: WeightLog[],
  foodLogs: FoodLog[],
  options: { dailyCalorieGoal?: number } = {}
): ProgressInsight {
  const goal = options.dailyCalorieGoal ?? 2000;
  const sortedWeights = [...weightLogs].sort((a, b) => toDate(a.date).getTime() - toDate(b.date).getTime());
  const firstWeight = sortedWeights[0]?.weightKg ?? 0;
  const lastWeight = sortedWeights.at(-1)?.weightKg ?? 0;
  const daySpan = Math.max(
    1,
    sortedWeights.length > 1
      ? (toDate(sortedWeights.at(-1)!.date).getTime() - toDate(sortedWeights[0].date).getTime()) / 86400000
      : 7
  );
  const avgWeeklyWeightChange = Number((((lastWeight - firstWeight) / daySpan) * 7).toFixed(2));

  let weightTrend: ProgressInsight["weightTrend"] = "stable";
  if (avgWeeklyWeightChange <= -0.2) {
    weightTrend = "losing";
  } else if (avgWeeklyWeightChange >= 0.2) {
    weightTrend = "gaining";
  }

  const logDays = uniqueLogDays(foodLogs);
  const dailyCalories = logDays.map((day) =>
    foodLogs.filter((log) => log.logDate === day).reduce((sum, log) => sum + log.calories, 0)
  );
  const avgDailyCalorieIntake = dailyCalories.length === 0 ? 0 : Math.round(dailyCalories.reduce((sum, value) => sum + value, 0) / dailyCalories.length);
  const withinGoalDays = dailyCalories.filter((calories) => Math.abs(calories - goal) <= goal * 0.1).length;
  const calorieGoalAdherencePct = dailyCalories.length === 0 ? 0 : Math.round((withinGoalDays / dailyCalories.length) * 100);
  const streakDays = calculateStreakDays(foodLogs);

  const baseInsight = {
    weightTrend,
    avgWeeklyWeightChange,
    avgDailyCalorieIntake,
    calorieGoalAdherencePct,
    streakDays
  };

  return {
    ...baseInsight,
    insightMessages: buildInsightMessages(baseInsight)
  };
}
