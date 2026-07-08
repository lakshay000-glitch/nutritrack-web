import Link from "next/link";
import { CalculatorMegaMenu } from "@/components/navbar/CalculatorMegaMenu";
import { MobileMenu } from "@/components/navbar/MobileMenu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-bg/85 backdrop-blur">
      <div className="container-shell flex h-18 items-center justify-between gap-4">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          MacroMind <span className="text-brand-600">Calorie</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm font-medium text-slate-700 hover:text-brand-700">
            Home
          </Link>
          <CalculatorMegaMenu />
          <Link href="/dashboard" className="text-sm font-medium text-slate-700 hover:text-brand-700">
            Dashboard
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 md:flex">
            <Link href="/login" className="text-sm font-semibold text-slate-700 hover:text-brand-700">
              Login
            </Link>
            <Link href="/dashboard" className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
              Open Dashboard
            </Link>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
