import { NextResponse } from "next/server";
import { getCalculatorBySlug } from "@/lib/calculators/calculator-definitions";
import { prisma } from "@/lib/prisma";
import { applyCalculatorTarget, isPersistenceAvailable, requireCurrentUser } from "@/lib/server/calculator-persistence";
import type { CalculatorResult } from "@/types/calculator";

const APPLY_TARGET_TYPES: Record<string, string> = {
  "daily-calorie-calculator": "daily_calorie_goal",
  "macro-calculator": "macro_targets",
  "protein-calculator": "protein_goal",
  "water-intake-calculator": "water_goal",
  "weight-loss-goal-calculator": "weight_loss_goal"
};

export async function POST(request: Request) {
  if (!isPersistenceAvailable()) {
    return NextResponse.json({ error: "Calculator persistence is not configured yet. Add DATABASE_URL first." }, { status: 503 });
  }

  const user = await requireCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Login required to apply calculator results." }, { status: 401 });
  }

  const body = (await request.json()) as { calculatorSlug?: string; result?: CalculatorResult };

  if (!body.calculatorSlug || !body.result) {
    return NextResponse.json({ error: "calculatorSlug and result are required." }, { status: 400 });
  }

  const calculator = getCalculatorBySlug(body.calculatorSlug);

  if (!calculator) {
    return NextResponse.json({ error: "Calculator not found." }, { status: 404 });
  }

  if (!calculator.canApplyToProfile) {
    return NextResponse.json({ error: "This calculator result cannot be applied to a profile." }, { status: 400 });
  }

  await applyCalculatorTarget(user.id, calculator.slug, body.result);

  await prisma.savedCalculatorTarget.create({
    data: {
      userId: user.id,
      targetType: APPLY_TARGET_TYPES[calculator.slug] ?? "calculator_target",
      valueJson: body.result,
      sourceCalculator: calculator.slug
    }
  });

  return NextResponse.json({
    success: true,
    message: "Calculator result applied to your profile."
  });
}
