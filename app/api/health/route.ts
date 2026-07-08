import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isPersistenceAvailable } from "@/lib/server/calculator-persistence";

export async function GET() {
  if (!isPersistenceAvailable()) {
    return NextResponse.json({ status: "error", db: "not_configured" }, { status: 503 });
  }

  await prisma.$queryRaw`SELECT 1`;

  return NextResponse.json({ status: "ok", db: "connected" });
}
