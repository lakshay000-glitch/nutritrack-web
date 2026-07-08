export function WaterTrackerPanel() {
  const entries = [500, 300, 800, 500];
  const total = entries.reduce((sum, value) => sum + value, 0);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-700">Water</p>
        <h1 className="mt-2 text-4xl font-semibold">Hydration tracker</h1>
      </div>
      <div className="card p-6">
        <p className="text-3xl font-semibold">{total} ml</p>
        <p className="mt-2 text-slate-700">Goal: 3000 ml</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {[250, 500, 750].map((value) => (
            <button key={value} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold">
              + {value} ml
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
