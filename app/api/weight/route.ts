// TODO: wire to Prisma (see docs/db-migration-plan.md)
import { NextResponse } from "next/server";
import { weightLogSchema } from "@/lib/validations";
import { mockWeightLogs } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ logs: mockWeightLogs });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = weightLogSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid weight log payload", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  return NextResponse.json({ success: true, log: parsed.data });
}

