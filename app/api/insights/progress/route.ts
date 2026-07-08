// TODO: wire to Prisma (see docs/db-migration-plan.md)
import { NextRequest, NextResponse } from "next/server";
import { calculateProgressInsight } from "@/lib/calculators/progressInsight";
import { getMockDashboard, mockFoodLogs, mockWeightLogs } from "@/lib/mock-data";
import { progressInsightQuerySchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  const parsed = progressInsightQuerySchema.safeParse({
    dailyCalorieGoal: request.nextUrl.searchParams.get("dailyCalorieGoal") ?? undefined
  });

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid progress insight query", issues: parsed.error.flatten() }, { status: 400 });
  }

  const insight = calculateProgressInsight(mockWeightLogs, mockFoodLogs, {
    dailyCalorieGoal: parsed.data.dailyCalorieGoal ?? getMockDashboard().goal.calorieGoal
  });

  return NextResponse.json({ insight, weightLogs: mockWeightLogs });
}

