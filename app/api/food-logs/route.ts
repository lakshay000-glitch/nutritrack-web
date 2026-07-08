// TODO: wire to Prisma (see docs/db-migration-plan.md)
import { NextResponse } from "next/server";
import { addFoodLogSchema } from "@/lib/validations";
import { calculateFoodLogNutrition, getFoodById, mockFoodLogs } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ logs: mockFoodLogs });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = addFoodLogSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid food log payload", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const food = getFoodById(parsed.data.foodId);
  if (!food) {
    return NextResponse.json({ error: "Food not found" }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    log: calculateFoodLogNutrition(parsed.data, food)
  });
}

