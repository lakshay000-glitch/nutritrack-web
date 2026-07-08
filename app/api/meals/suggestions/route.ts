// TODO: wire to Prisma (see docs/db-migration-plan.md)
import { NextRequest, NextResponse } from "next/server";
import { rankMealSuggestions } from "@/lib/calculators/mealSuggestion";
import { getRemainingTargets, mockFoods } from "@/lib/mock-data";
import { mealSuggestionSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  const queryValues = {
    calories: request.nextUrl.searchParams.get("calories"),
    proteinG: request.nextUrl.searchParams.get("proteinG"),
    carbsG: request.nextUrl.searchParams.get("carbsG"),
    fatG: request.nextUrl.searchParams.get("fatG")
  };

  const hasCustomQuery = Object.values(queryValues).some(Boolean);
  const remaining = hasCustomQuery
    ? mealSuggestionSchema.safeParse({
        calories: Number(queryValues.calories),
        proteinG: Number(queryValues.proteinG),
        carbsG: Number(queryValues.carbsG),
        fatG: Number(queryValues.fatG)
      })
    : null;

  if (remaining && !remaining.success) {
    return NextResponse.json({ error: "Invalid suggestion query", issues: remaining.error.flatten() }, { status: 400 });
  }

  const targets = hasCustomQuery
    ? { ...remaining!.data, fiberG: 0, sugarG: 0 }
    : getRemainingTargets();

  const suggestions = rankMealSuggestions(targets, mockFoods).slice(0, 5);
  return NextResponse.json({ remaining: targets, suggestions });
}

