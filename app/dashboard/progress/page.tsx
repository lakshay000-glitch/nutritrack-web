import { ProgressInsightCard } from "@/components/calculators/ProgressInsightCard";
import { ProgressPanel } from "@/components/dashboard/ProgressPanel";

export default function ProgressPage() {
  return (
    <div className="space-y-6">
      <ProgressInsightCard />
      <ProgressPanel />
    </div>
  );
}
