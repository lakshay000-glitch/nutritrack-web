import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isPersistenceAvailable } from "@/lib/server/calculator-persistence";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";

  if (!isPersistenceAvailable()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured. Set Neon credentials in .env or .env.local." },
      { status: 503 }
    );
  }

  const results = await prisma.food.findMany({
    where: query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { brand: { contains: query, mode: "insensitive" } },
            { category: { contains: query, mode: "insensitive" } }
          ]
        }
      : undefined,
    orderBy: [{ name: "asc" }],
    take: 20
  });

  return NextResponse.json({
    query,
    results: results.map((food) => ({
      ...food,
      servingSize: Number(food.servingSize),
      calories: Number(food.calories),
      proteinG: Number(food.proteinG),
      carbsG: Number(food.carbsG),
      fatG: Number(food.fatG),
      fiberG: food.fiberG === null ? null : Number(food.fiberG),
      sugarG: food.sugarG === null ? null : Number(food.sugarG),
      sodiumMg: food.sodiumMg === null ? null : Number(food.sodiumMg)
    }))
  });
}
