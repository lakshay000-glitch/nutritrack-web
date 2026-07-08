export function MacroCard({
  label,
  current,
  target,
  unit
}: {
  label: string;
  current: number;
  target: number;
  unit: string;
}) {
  const progress = Math.min(100, Math.round((current / target) * 100));

  return (
    <div className="card p-5">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">{label}</p>
      <p className="mt-4 text-3xl font-semibold">
        {current}
        <span className="text-lg text-slate-500"> / {target} {unit}</span>
      </p>
      <div className="mt-4 h-3 rounded-full bg-slate-200">
        <div className="h-3 rounded-full bg-brand-500" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
