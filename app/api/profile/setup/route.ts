import { NextResponse } from "next/server";
import { profileSetupSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = profileSetupSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid profile payload", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  return NextResponse.json({
    success: true,
    profile: parsed.data
  });
}
