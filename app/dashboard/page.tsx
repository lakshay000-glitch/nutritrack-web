import { DailyOverview } from "@/components/dashboard/DailyOverview";
import { MealSuggestionPanel } from "@/components/calculators/MealSuggestionPanel";
import { ProgressInsightCard } from "@/components/calculators/ProgressInsightCard";
import { getMockDashboard } from "@/lib/mock-data";

export default function DashboardPage() {
  const dashboard = getMockDashboard();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-700">Dashboard</p>
        <h1 className="mt-2 text-4xl font-semibold">Today&apos;s nutrition snapshot</h1>
      </div>
      <DailyOverview dashboard={dashboard} />
      <div className="grid gap-6 xl:grid-cols-2">
        <ProgressInsightCard />
        <MealSuggestionPanel />
      </div>
    </div>
  );
}
