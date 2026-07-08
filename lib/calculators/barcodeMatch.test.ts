import { describe, expect, it } from "vitest";
import { getBarcodeMatchConfidence, lookupBarcode } from "./barcodeMatch";

const provider = {
  async lookup(barcode: string) {
    if (barcode === "890100000001") {
      return {
        id: "food-roti",
        name: "Roti",
        barcode,
        servingSize: 1,
        servingUnit: "piece",
        calories: 120,
        proteinG: 3,
        carbsG: 18,
        fatG: 4,
        source: "LOCAL"
      };
    }

    return null;
  }
};

describe("barcode matching", () => {
  it("returns 100 confidence for exact barcode matches", async () => {
    const result = await lookupBarcode("890100000001", provider);
    expect(result.confidence).toBe(100);
    expect(result.exactMatch).toBe(true);
  });

  it("returns zero confidence when nothing matches", async () => {
    const result = await lookupBarcode("00000000", provider);
    expect(result.food).toBeNull();
    expect(result.confidence).toBe(0);
  });

  it("falls back to lower confidence for non-exact matches", () => {
    expect(
      getBarcodeMatchConfidence("890100000999", {
        id: "food-roti",
        name: "Roti",
        barcode: "890100000001",
        servingSize: 1,
        servingUnit: "piece",
        calories: 120,
        proteinG: 3,
        carbsG: 18,
        fatG: 4,
        source: "LOCAL"
      })
    ).toBe(65);
  });
});
