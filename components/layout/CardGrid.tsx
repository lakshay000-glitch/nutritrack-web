import { LucideIcon } from "lucide-react";

type CardGridProps = {
  eyebrow: string;
  title: string;
  items: {
    title: string;
    description: string;
    icon: LucideIcon;
  }[];
};

export function CardGrid({ eyebrow, title, items }: CardGridProps) {
  return (
    <div className="space-y-8">
      <div className="max-w-3xl space-y-3">
        <span className="pill">{eyebrow}</span>
        <h2 className="text-4xl font-semibold">{title}</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="card p-6">
              <div className="mb-4 inline-flex rounded-2xl bg-brand-50 p-3 text-brand-700">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-700">{item.description}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
