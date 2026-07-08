// TODO: wire to Prisma (see docs/db-migration-plan.md)
import { NextResponse } from "next/server";
import { getMockDashboard } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(getMockDashboard());
}

