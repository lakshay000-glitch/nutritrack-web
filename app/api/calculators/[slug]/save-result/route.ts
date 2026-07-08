import { NextRequest, NextResponse } from "next/server";
import { getCalculatorBySlug } from "@/lib/calculators/calculator-definitions";
import { prisma } from "@/lib/prisma";
import { isPersistenceAvailable, requireCurrentUser } from "@/lib/server/calculator-persistence";

export async function POST(request: NextRequest, context: { params: Promise<unknown> }) {
  if (!isPersistenceAvailable()) {
    return NextResponse.json({ error: "Calculator persistence is not configured yet. Add DATABASE_URL first." }, { status: 503 });
  }

  const user = await requireCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Login required to save calculator results." }, { status: 401 });
  }

  const params = (await context.params) as { slug?: string };
  const slug = params.slug;

  if (!slug) {
    return NextResponse.json({ error: "Calculator slug is required." }, { status: 400 });
  }

  const calculator = getCalculatorBySlug(slug);

  if (!calculator) {
    return NextResponse.json({ error: "Calculator not found." }, { status: 404 });
  }

  const body = (await request.json()) as { inputJson?: unknown; resultJson?: unknown };

  if (!body.inputJson || !body.resultJson) {
    return NextResponse.json({ error: "inputJson and resultJson are required." }, { status: 400 });
  }

  await prisma.calculatorResult.create({
    data: {
      userId: user.id,
      calculatorId: calculator.id,
      calculatorSlug: calculator.slug,
      inputJson: body.inputJson,
      resultJson: body.resultJson
    }
  });

  return NextResponse.json({
    success: true,
    message: "Calculator result saved successfully."
  });
}
