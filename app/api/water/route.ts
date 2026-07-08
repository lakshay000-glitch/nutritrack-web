// TODO: wire to Prisma (see docs/db-migration-plan.md)
import { NextResponse } from "next/server";
import { waterLogSchema } from "@/lib/validations";
import { mockWaterLogs } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ logs: mockWaterLogs });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = waterLogSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid water log payload", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  return NextResponse.json({ success: true, log: parsed.data });
}

