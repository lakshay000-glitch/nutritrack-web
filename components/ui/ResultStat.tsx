export function ResultStat({
  label,
  value,
  suffix,
  hint
}: {
  label: string;
  value: string | number;
  suffix?: string;
  hint?: string;
}) {
  return (
    <div className="rounded-3xl border border-line bg-white px-5 py-4 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-ink">
        {value}
        {suffix ? <span className="ml-1 text-base font-medium text-slate-500">{suffix}</span> : null}
      </p>
      {hint ? <p className="mt-2 text-sm text-slate-600">{hint}</p> : null}
    </div>
  );
}
