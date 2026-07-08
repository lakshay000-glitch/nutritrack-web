// TODO: wire to Prisma (see docs/db-migration-plan.md)
import { NextResponse } from "next/server";
import { mockProfile } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ profile: mockProfile });
}

