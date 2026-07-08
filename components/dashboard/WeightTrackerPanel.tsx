export function WeightTrackerPanel() {
  const latest = 74.8;
  const target = 70;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-700">Weight</p>
        <h1 className="mt-2 text-4xl font-semibold">Weight tracking</h1>
      </div>
      <div className="card p-6">
        <p className="text-3xl font-semibold">{latest} kg</p>
        <p className="mt-2 text-slate-700">Target: {target} kg</p>
        <form className="mt-6 flex flex-wrap gap-3">
          <input className="rounded-2xl border border-line bg-white px-4 py-3" placeholder="Enter weight" />
          <button className="rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white">Save entry</button>
        </form>
      </div>
    </div>
  );
}
