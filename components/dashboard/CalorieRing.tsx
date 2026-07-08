export function CalorieRing({
  consumed,
  remaining,
  goal
}: {
  consumed: number;
  remaining: number;
  goal: number;
}) {
  const percent = Math.min(100, Math.round((consumed / goal) * 100));

  return (
    <div className="card p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">Calories</p>
      <div className="mt-6 flex items-center gap-6">
        <div className="flex h-36 w-36 items-center justify-center rounded-full border-[14px] border-brand-500">
          <div className="text-center">
            <p className="text-3xl font-semibold">{percent}%</p>
            <p className="text-sm text-slate-600">of goal</p>
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-3xl font-semibold">{consumed} kcal</p>
          <p className="text-slate-700">Remaining: {remaining} kcal</p>
          <p className="text-slate-700">Daily goal: {goal} kcal</p>
        </div>
      </div>
    </div>
  );
}
