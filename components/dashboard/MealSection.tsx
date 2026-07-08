import { MealBreakdown } from "@/types";

export function MealSection({ meal }: { meal: MealBreakdown }) {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold capitalize">{meal.mealType}</h3>
        <span className="text-sm text-slate-600">{meal.totalCalories} kcal</span>
      </div>
      <div className="mt-5 space-y-3">
        {meal.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
            <div>
              <p className="font-medium">{item.foodName}</p>
              <p className="text-sm text-slate-600">
                {item.quantity} {item.unit}
              </p>
            </div>
            <p className="font-semibold">{item.calories} kcal</p>
          </div>
        ))}
      </div>
    </div>
  );
}
