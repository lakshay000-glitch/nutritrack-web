import { ProgressChart } from "@/components/dashboard/ProgressChart";
import { mockProgressData } from "@/lib/mock-data";

export function ProgressPanel() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-700">Progress</p>
        <h1 className="mt-2 text-4xl font-semibold">Weekly trends</h1>
      </div>
      <ProgressChart data={mockProgressData} />
    </div>
  );
}
