import { FeatureAccessResult, FeatureKey, SubscriptionTier } from "@/types";

export const FEATURE_MATRIX: Record<FeatureKey, SubscriptionTier[]> = {
  barcodeScanner: ["premium", "coach"],
  aiPhotoLog: ["premium", "coach"],
  recipeBuilder: ["free", "premium", "coach"],
  mealSuggestions: ["free", "premium", "coach"],
  progressInsights: ["free", "premium", "coach"],
  coachChat: ["coach"],
  advancedReports: ["premium", "coach"]
};

export function getFeatureAccess(tier: SubscriptionTier, feature: FeatureKey): FeatureAccessResult {
  const allowedTiers = FEATURE_MATRIX[feature];

  if (allowedTiers.includes(tier)) {
    return { allowed: true };
  }

  const upgradeRequired = allowedTiers[0];
  return {
    allowed: false,
    upgradeRequired,
    reason: `This feature requires the ${upgradeRequired} plan.`
  };
}
