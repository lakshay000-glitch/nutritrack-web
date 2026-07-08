"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { getGroupedNavbarCalculators } from "@/lib/calculators/calculator-definitions";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCalculators, setShowCalculators] = useState(false);
  const groupedCalculators = useMemo(() => getGroupedNavbarCalculators(), []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-panel"
        onClick={() => setIsOpen((current) => !current)}
        className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-slate-700"
      >
        Menu
      </button>

      {isOpen ? (
        <div id="mobile-nav-panel" className="absolute inset-x-4 top-20 z-50 rounded-3xl border border-line bg-shell p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">Navigation</p>
            <button type="button" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-slate-600">
              Close
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-5 grid gap-2">
            <Link href="/" onClick={() => setIsOpen(false)} className="rounded-2xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-brand-50">
              Home
            </Link>

            <button
              type="button"
              onClick={() => setShowCalculators((current) => !current)}
              className="rounded-2xl px-3 py-3 text-left text-sm font-medium text-slate-700 hover:bg-brand-50"
            >
              Calculators
            </button>

            {showCalculators ? (
              <div className="grid gap-3 rounded-2xl border border-line bg-white/70 p-3">
                {groupedCalculators.map((group) => (
                  <div key={group.category}>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{group.category}</p>
                    <div className="mt-2 grid gap-1">
                      {group.calculators.map((calculator) => (
                        <Link
                          key={calculator.id}
                          href={`/calculators/${calculator.slug}`}
                          onClick={() => setIsOpen(false)}
                          className="rounded-2xl px-3 py-2 text-sm text-slate-700 hover:bg-brand-50"
                        >
                          {calculator.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="rounded-2xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-brand-50"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
