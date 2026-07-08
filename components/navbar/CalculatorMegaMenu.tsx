"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { getGroupedNavbarCalculators } from "@/lib/calculators/calculator-definitions";

export function CalculatorMegaMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const groupedCalculators = useMemo(() => getGroupedNavbarCalculators(), []);
  const normalizedQuery = query.trim().toLowerCase();
  const visibleGroups = groupedCalculators
    .map((group) => ({
      ...group,
      calculators: normalizedQuery
        ? group.calculators.filter(
            (calculator) =>
              calculator.name.toLowerCase().includes(normalizedQuery) ||
              calculator.shortDescription.toLowerCase().includes(normalizedQuery)
          )
        : group.calculators
    }))
    .filter((group) => group.calculators.length > 0);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => {
        setIsOpen(false);
        setQuery("");
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-brand-700"
        onClick={() => setIsOpen((current) => !current)}
      >
        Calculators
        <span aria-hidden="true">▾</span>
      </button>

      {isOpen ? (
        <div className="absolute left-1/2 top-full z-50 mt-4 w-[min(52rem,calc(100vw-2rem))] -translate-x-1/2 rounded-3xl border border-line bg-shell p-6 shadow-soft">
          <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Find a calculator</p>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search BMI, macros, water..."
                className="w-full rounded-2xl border border-line bg-white px-4 py-3 text-sm"
              />
              <p className="text-sm leading-6 text-slate-600">Phase 1 includes 8 public calculators built from the shared registry.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {visibleGroups.map((group) => (
                <div key={group.category}>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">{group.category}</h3>
                  <div className="mt-3 grid gap-2">
                    {group.calculators.map((calculator) => (
                      <Link
                        key={calculator.id}
                        href={`/calculators/${calculator.slug}`}
                        className="rounded-2xl px-3 py-3 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                        onClick={() => {
                          setIsOpen(false);
                          setQuery("");
                        }}
                      >
                        <span className="block font-semibold">{calculator.name}</span>
                        <span className="mt-1 block text-xs leading-5 text-slate-500">{calculator.shortDescription}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
