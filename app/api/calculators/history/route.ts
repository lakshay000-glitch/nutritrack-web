import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isPersistenceAvailable, requireCurrentUser } from "@/lib/server/calculator-persistence";

export async function GET(request: NextRequest) {
  if (!isPersistenceAvailable()) {
    return NextResponse.json({ error: "Calculator persistence is not configured yet. Add DATABASE_URL first." }, { status: 503 });
  }

  const user = await requireCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Login required to view calculator history." }, { status: 401 });
  }

  const calculatorSlug = request.nextUrl.searchParams.get("calculator");
  const limitParam = Number(request.nextUrl.searchParams.get("limit") ?? "50");
  const limit = Number.isFinite(limitParam) && limitParam > 0 ? Math.min(limitParam, 100) : 50;

  const results = await prisma.calculatorResult.findMany({
    where: {
      userId: user.id,
      ...(calculatorSlug ? { calculatorSlug } : {})
    },
    orderBy: {
      createdAt: "desc"
    },
    take: limit
  });

  return NextResponse.json({ results });
}
