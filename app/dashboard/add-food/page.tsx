import { FoodSearchPanel } from "@/components/food/FoodSearchPanel";

export default function AddFoodPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-700">Food Search</p>
        <h1 className="mt-2 text-4xl font-semibold">Add meals quickly</h1>
      </div>
      <FoodSearchPanel />
    </div>
  );
}
