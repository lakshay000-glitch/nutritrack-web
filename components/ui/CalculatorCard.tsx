import { cn } from "@/lib/utils";

export function CalculatorCard({
  title,
  description,
  badge,
  children,
  className
}: {
  title: string;
  description?: string;
  badge?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("card p-6", className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">{title}</h2>
          {description ? <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{description}</p> : null}
        </div>
        {badge}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}
