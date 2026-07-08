import Link from "next/link";
import { getAllCalculators } from "@/lib/calculators/calculator-definitions";

export default function CalculatorHubPage() {
  const calculators = getAllCalculators();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-700">Calculators</p>
        <h1 className="mt-2 text-4xl font-semibold">Calculator workspace</h1>
        <p className="mt-3 max-w-3xl text-slate-700">
          The public calculator hub now drives the core planning tools. Use this dashboard page as a shortcut into the live calculator routes.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {calculators.map((calculator) => (
          <Link key={calculator.id} href={`/calculators/${calculator.slug}`} className="card p-5 hover:border-brand-300">
            <div className="flex items-start justify-between gap-3">
              <span className="pill">{calculator.category}</span>
              {calculator.isPremium ? <span className="pill">Premium</span> : null}
            </div>
            <h2 className="mt-5 text-xl font-semibold">{calculator.name}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{calculator.shortDescription}</p>
            <p className="mt-5 text-sm font-semibold text-brand-700">Open Calculator</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
