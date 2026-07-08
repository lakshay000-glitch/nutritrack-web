export function FeaturePage({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  const items = [
    "Daily calorie dashboard",
    "Macro tracking",
    "Water tracking",
    "Weight trend analysis",
    "Food database search",
    "Saved meals and recipes",
    "Barcode scanning",
    "Coach workflows"
  ];

  return (
    <main className="container-shell py-16">
      <div className="max-w-3xl space-y-4">
        <span className="pill">Features</span>
        <h1 className="text-4xl font-semibold">{title}</h1>
        <p className="text-lg text-slate-700">{description}</p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item} className="card px-5 py-4 text-base font-medium">
            {item}
          </div>
        ))}
      </div>
    </main>
  );
}
