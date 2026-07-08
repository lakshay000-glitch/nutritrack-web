import { PricingCard } from "@/components/layout/PricingCard";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Daily logging and basic dashboard access.",
    features: ["Food search", "Manual logging", "Water tracking", "Weight tracking"]
  },
  {
    name: "Premium",
    price: "$12",
    description: "Scanner, recipes, and deeper progress insights.",
    features: ["Barcode scanner", "Recipe builder", "Advanced analytics", "Meal planner"]
  },
  {
    name: "Coach",
    price: "$29",
    description: "Client management and review workflows for professionals.",
    features: ["Client dashboard", "Meal assignments", "Progress comments", "Reports"]
  }
];

export default function PricingPage() {
  return (
    <main className="container-shell py-16">
      <div className="mb-10 max-w-2xl space-y-3">
        <span className="pill">Pricing</span>
        <h1 className="text-4xl font-semibold">Simple plans that match the product roadmap</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard key={plan.name} {...plan} />
        ))}
      </div>
    </main>
  );
}
