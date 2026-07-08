import Link from "next/link";
import { getCalculatorBySlug } from "@/lib/calculators/calculator-definitions";
import { formatCalculatorResult } from "@/lib/calculators/result-formatters";
import { prisma } from "@/lib/prisma";
import { isPersistenceAvailable, requireCurrentUser } from "@/lib/server/calculator-persistence";
import type { CalculatorResult as CalculatorResultValues } from "@/types/calculator";

export const dynamic = "force-dynamic";

export default async function CalculatorHistoryPage() {
  if (!isPersistenceAvailable()) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-700">Calculators</p>
          <h1 className="mt-2 text-4xl font-semibold">Calculator history</h1>
          <p className="mt-3 max-w-3xl text-slate-700">History is wired, but local database persistence is not configured on this machine yet.</p>
        </div>
        <div className="card p-6">
          <h2 className="text-xl font-semibold">Database setup required</h2>
          <p className="mt-3 text-slate-700">Add `DATABASE_URL` in `.env` or `.env.local`, run the Prisma migration, and reload this page.</p>
        </div>
      </div>
    );
  }

  const user = await requireCurrentUser();

  if (!user) {
    return (
      <div className="card p-6">
        <h1 className="text-2xl font-semibold">Calculator History</h1>
        <p className="mt-3 text-slate-700">Login to view your saved calculator results.</p>
      </div>
    );
  }

  const results = await prisma.calculatorResult.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 50
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-700">Calculators</p>
        <h1 className="mt-2 text-4xl font-semibold">Calculator history</h1>
        <p className="mt-3 max-w-3xl text-slate-700">Review saved planning results and jump back into any calculator to recalculate or apply a fresh target.</p>
      </div>

      {results.length === 0 ? (
        <div className="card p-6">
          <p className="text-slate-700">No saved calculator results yet. Open a calculator and save your first result.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {results.map((entry) => {
            const calculator = getCalculatorBySlug(entry.calculatorSlug);
            const href = calculator ? `/calculators/${calculator.slug}` : "/calculators";

            return (
              <article key={entry.id} className="card p-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.18em] text-brand-700">
                      {calculator?.category ?? "Calculator"}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold">{calculator?.name ?? entry.calculatorSlug}</h2>
                    <p className="mt-2 text-sm text-slate-700">
                      {formatCalculatorResult(entry.calculatorSlug, entry.resultJson as unknown as CalculatorResultValues)}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      Saved on {entry.createdAt.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link href={href} className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-slate-700">
                      Recalculate
                    </Link>
                    {calculator?.canApplyToProfile ? (
                      <Link href={href} className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
                        Apply Again
                      </Link>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
