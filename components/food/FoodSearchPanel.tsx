import { mockFoods } from "@/lib/mock-data";

export function FoodSearchPanel() {
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            className="flex-1 rounded-2xl border border-line bg-white px-4 py-3"
            placeholder="Search foods like roti, dal, paneer, rice"
          />
          <button className="rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white">Search</button>
        </div>
      </div>
      <div className="grid gap-4">
        {mockFoods.map((food) => (
          <article key={food.id} className="card flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-lg font-semibold">{food.name}</h3>
              <p className="text-sm text-slate-600">
                {food.servingSize} {food.servingUnit} • {food.calories} kcal
              </p>
            </div>
            <div className="flex gap-2 text-sm text-slate-700">
              <span>P {food.proteinG}g</span>
              <span>C {food.carbsG}g</span>
              <span>F {food.fatG}g</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
