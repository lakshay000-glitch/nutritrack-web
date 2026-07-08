import Link from "next/link";
import { ArrowRight, Camera, LineChart, ScanLine, UtensilsCrossed } from "lucide-react";
import { CardGrid } from "@/components/layout/CardGrid";

const features = [
  {
    title: "Calorie Tracking",
    description: "Log meals by search, recent foods, and quick-add flows built for repeat use.",
    icon: UtensilsCrossed
  },
  {
    title: "Barcode Scanner",
    description: "Premium-ready scanner flow with browser camera fallback support.",
    icon: ScanLine
  },
  {
    title: "AI Food Upload",
    description: "Photo-assisted logging flow that requires user confirmation before save.",
    icon: Camera
  },
  {
    title: "Progress Reports",
    description: "Weight, calories, protein, and hydration trends in a single dashboard.",
    icon: LineChart
  }
];

export default function HomePage() {
  return (
    <main>
      <section className="container-shell py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <span className="pill">Track calories. Build better habits. Eat smarter.</span>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
                Track Your Calories Smarter
              </h1>
              <p className="max-w-2xl text-lg text-slate-700">
                Log meals, scan packaged foods, monitor macros, and stay aligned with your weight goal from one practical dashboard.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/register"
                className="inline-flex items-center rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Start Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-brand-500"
              >
                View Features
              </Link>
            </div>
          </div>

          <div className="card overflow-hidden p-6">
            <div className="rounded-[2rem] bg-slate-950 p-5 text-white">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-300">Today&apos;s goal</p>
                  <p className="text-3xl font-semibold">2200 kcal</p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm text-emerald-300">
                  On track
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/10 p-4">
                  <p className="text-sm text-slate-300">Consumed</p>
                  <p className="mt-2 text-2xl font-semibold">1480</p>
                  <p className="mt-1 text-sm text-slate-400">Remaining 720</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-4">
                  <p className="text-sm text-slate-300">Water</p>
                  <p className="mt-2 text-2xl font-semibold">2100 ml</p>
                  <p className="mt-1 text-sm text-slate-400">Goal 3000 ml</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-4">
                  <p className="text-sm text-slate-300">Protein</p>
                  <p className="mt-2 text-2xl font-semibold">86 / 130 g</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-4">
                  <p className="text-sm text-slate-300">Weight trend</p>
                  <p className="mt-2 text-2xl font-semibold">-1.8 kg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell pb-20">
        <CardGrid
          eyebrow="Core Features"
          title="Built for logging speed, consistency, and practical nutrition feedback."
          items={features}
        />
      </section>
    </main>
  );
}
