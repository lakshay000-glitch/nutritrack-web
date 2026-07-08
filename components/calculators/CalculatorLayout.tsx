import Link from "next/link";
import { DynamicCalculatorForm } from "@/components/calculators/DynamicCalculatorForm";
import { getRelatedCalculators } from "@/lib/calculators/calculator-definitions";
import type { CalculatorDefinition } from "@/types/calculator";

export function CalculatorLayout({ calculator }: { calculator: CalculatorDefinition }) {
  const relatedCalculators = getRelatedCalculators(calculator.slug, calculator.category);

  return (
    <main className="container-shell py-16">
      <section className="max-w-3xl space-y-4">
        <span className="pill">{calculator.category}</span>
        <h1 className="text-4xl font-semibold sm:text-5xl">{calculator.name}</h1>
        <p className="text-lg leading-8 text-slate-700">{calculator.shortDescription}</p>
      </section>

      <section className="mt-10">
        <DynamicCalculatorForm calculator={calculator} />
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="card p-6">
          <h2 className="text-2xl font-semibold">About This Calculator</h2>
          <p className="mt-4 text-sm leading-7 text-slate-700">{calculator.longDescription ?? calculator.shortDescription}</p>
        </div>
        <div className="card p-6">
          <h2 className="text-2xl font-semibold">Disclaimer</h2>
          <p className="mt-4 text-sm leading-7 text-slate-700">
            These tools are for wellness and educational use only. They do not replace professional medical, nutrition, or coaching advice.
          </p>
        </div>
      </section>

      {relatedCalculators.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Related Calculators</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {relatedCalculators.map((relatedCalculator) => (
              <Link key={relatedCalculator.id} href={`/calculators/${relatedCalculator.slug}`} className="card p-5 hover:border-brand-300">
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-brand-700">{relatedCalculator.category}</p>
                <h3 className="mt-3 text-xl font-semibold">{relatedCalculator.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{relatedCalculator.shortDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
