import { Lock } from "lucide-react";

export function UpgradeBadge({ label = "Premium" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">
      <Lock className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}
