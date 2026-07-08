// TODO: wire to Prisma (see docs/db-migration-plan.md)
import { NextResponse } from "next/server";
import { lookupBarcode } from "@/lib/calculators/barcodeMatch";
import { MockBarcodeProvider } from "@/lib/mock-data";
import { barcodeLookupSchema } from "@/lib/validations";

const provider = new MockBarcodeProvider();

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = barcodeLookupSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid barcode payload", issues: parsed.error.flatten() }, { status: 400 });
  }

  const result = await lookupBarcode(parsed.data.barcode, provider);
  return NextResponse.json({ result });
}

