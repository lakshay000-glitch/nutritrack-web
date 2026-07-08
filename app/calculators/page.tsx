import Link from "next/link";
import { calculatorCategories, getAllCalculators } from "@/lib/calculators/calculator-definitions";

export default function CalculatorsPage() {
  const calculators = getAllCalculators();

  return (
    <main className="container-shell py-16">
      <section className="max-w-3xl space-y-4">
        <span className="pill">Calculators</span>
        <h1 className="text-4xl font-semibold sm:text-5xl">Health & Nutrition Calculators</h1>
        <p className="text-lg leading-8 text-slate-700">
          Use free tools to estimate calories, macros, BMI, protein, hydration, and weight-goal pacing from one public calculator hub.
        </p>
      </section>

      <section className="mt-10 space-y-8">
        {calculatorCategories.map((category) => {
          const items = calculators.filter((calculator) => calculator.category === category);
          if (items.length === 0) {
            return null;
          }

          return (
            <div key={category} className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">{category}</h2>
                <span className="text-sm text-slate-500">{items.length} tools</span>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {items.map((calculator) => (
                  <Link key={calculator.id} href={`/calculators/${calculator.slug}`} className="card p-5 hover:border-brand-300">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-semibold">{calculator.name}</h3>
                      {calculator.isPremium ? <span className="pill">Premium</span> : <span className="pill">Free</span>}
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{calculator.shortDescription}</p>
                    <p className="mt-5 text-sm font-semibold text-brand-700">Open Calculator</p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
