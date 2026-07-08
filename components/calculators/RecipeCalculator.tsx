"use client";

import { useMemo, useState } from "react";
import { calculateRecipeNutrition } from "@/lib/calculators/recipe";
import { mockFoods } from "@/lib/mock-data";
import { CalculatorCard } from "@/components/ui/CalculatorCard";
import { ResultStat } from "@/components/ui/ResultStat";

export function RecipeCalculator() {
  const [servings, setServings] = useState(2);
  const [rows, setRows] = useState([{ foodId: mockFoods[0].id, quantity: 1, unit: mockFoods[0].servingUnit }]);

  const recipeResult = useMemo(() => {
    try {
      return calculateRecipeNutrition({
        name: "Custom Recipe",
        servings,
        ingredients: rows
          .map((row) => {
            const food = mockFoods.find((item) => item.id === row.foodId);
            return food ? { food, quantity: row.quantity, unit: row.unit } : null;
          })
          .filter(Boolean) as { food: (typeof mockFoods)[number]; quantity: number; unit: string }[]
      });
    } catch {
      return null;
    }
  }, [rows, servings]);

  return (
    <CalculatorCard
      title="Recipe Nutrition Calculator"
      description="Build a meal from ingredients, keep units aligned with each food serving, and see total and per-serving nutrition update instantly."
    >
      <div className="space-y-4">
        <div className="grid gap-3">
          {rows.map((row, index) => {
            const food = mockFoods.find((item) => item.id === row.foodId) ?? mockFoods[0];
            return (
              <div key={`${row.foodId}-${index}`} className="grid gap-3 rounded-3xl border border-line bg-white p-4 md:grid-cols-[minmax(0,1.2fr)_140px_140px_90px] md:items-end">
                <label className="grid gap-2 text-sm font-medium">
                  Food
                  <select
                    value={row.foodId}
                    onChange={(event) =>
                      setRows((current) =>
                        current.map((item, itemIndex) =>
                          itemIndex === index
                            ? {
                                ...item,
                                foodId: event.target.value,
                                unit: mockFoods.find((foodOption) => foodOption.id === event.target.value)?.servingUnit ?? item.unit
                              }
                            : item
                        )
                      )
                    }
                    className="rounded-2xl border border-line bg-white px-4 py-3"
                  >
                    {mockFoods.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Quantity
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={row.quantity}
                    onChange={(event) =>
                      setRows((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, quantity: Number(event.target.value) } : item)))
                    }
                    className="rounded-2xl border border-line bg-white px-4 py-3"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Unit
                  <input
                    value={row.unit}
                    onChange={(event) =>
                      setRows((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, unit: event.target.value } : item)))
                    }
                    className="rounded-2xl border border-line bg-white px-4 py-3"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => setRows((current) => (current.length > 1 ? current.filter((_, itemIndex) => itemIndex !== index) : current))}
                  className="rounded-full border border-line px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  Remove
                </button>
                <p className="md:col-span-4 text-xs text-slate-500">Serving reference: {food.servingSize} {food.servingUnit}</p>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setRows((current) => [...current, { foodId: mockFoods[0].id, quantity: 1, unit: mockFoods[0].servingUnit }])}
            className="rounded-full bg-brand-600 px-4 py-3 text-sm font-semibold text-white"
          >
            Add ingredient
          </button>
          <label className="flex items-center gap-3 text-sm font-medium">
            Servings
            <input
              type="number"
              min="1"
              step="1"
              value={servings}
              onChange={(event) => setServings(Number(event.target.value) || 1)}
              className="w-24 rounded-2xl border border-line bg-white px-4 py-3"
            />
          </label>
        </div>
        {!recipeResult ? (
          <div className="rounded-3xl border border-dashed border-amber-300 bg-amber-50 p-5 text-sm text-amber-800">
            Recipe units need to match each ingredient&apos;s serving unit in this MVP. Change mismatched rows before calculation.
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <ResultStat label="Total Calories" value={recipeResult.totalNutrition.calories} suffix="kcal" />
              <ResultStat label="Per Serving" value={recipeResult.perServingNutrition.calories} suffix="kcal" />
              <ResultStat label="Protein" value={recipeResult.perServingNutrition.proteinG} suffix="g / serving" />
              <ResultStat label="Carbs" value={recipeResult.perServingNutrition.carbsG} suffix="g / serving" />
            </div>
            <div className="rounded-3xl border border-line bg-white p-5">
              <h3 className="text-lg font-semibold">Ingredient summary</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-700">
                {recipeResult.ingredients.map((ingredient) => (
                  <div key={`${ingredient.food.id}-${ingredient.quantity}`} className="flex items-center justify-between">
                    <span>
                      {ingredient.food.name} • {ingredient.quantity} {ingredient.unit}
                    </span>
                    <span>{ingredient.nutrition.calories} kcal</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </CalculatorCard>
  );
}
