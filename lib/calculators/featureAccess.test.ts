import { describe, expect, it } from "vitest";
import { getFeatureAccess } from "./featureAccess";

describe("getFeatureAccess", () => {
  it("allows free features on free tier", () => {
    expect(getFeatureAccess("free", "recipeBuilder")).toEqual({ allowed: true });
  });

  it("blocks premium features on free tier", () => {
    expect(getFeatureAccess("free", "barcodeScanner")).toEqual({
      allowed: false,
      upgradeRequired: "premium",
      reason: "This feature requires the premium plan."
    });
  });

  it("allows coach-only features on coach tier", () => {
    expect(getFeatureAccess("coach", "coachChat")).toEqual({ allowed: true });
  });
});
