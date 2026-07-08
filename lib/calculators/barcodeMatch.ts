import { BarcodeLookupProvider, BarcodeMatchResult, Food } from "@/types";

export function getBarcodeMatchConfidence(barcode: string, food: Food | null) {
  if (!food) {
    return 0;
  }

  if (food.barcode === barcode) {
    return 100;
  }

  return 65;
}

export async function lookupBarcode(barcode: string, provider: BarcodeLookupProvider): Promise<BarcodeMatchResult> {
  const food = await provider.lookup(barcode);
  const confidence = getBarcodeMatchConfidence(barcode, food);

  return {
    barcode,
    food,
    confidence,
    exactMatch: food?.barcode === barcode,
    source: food ? "provider" : "none"
  };
}
