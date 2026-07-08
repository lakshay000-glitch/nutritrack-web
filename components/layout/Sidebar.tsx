import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/calculators", label: "Calculators" },
  { href: "/dashboard/calculators/history", label: "Calculator History" },
  { href: "/dashboard/add-food", label: "Add Food" },
  { href: "/dashboard/water", label: "Water" },
  { href: "/dashboard/weight", label: "Weight" },
  { href: "/dashboard/progress", label: "Progress" },
  { href: "/dashboard/settings", label: "Settings" }
];

export function Sidebar() {
  return (
    <aside className="card h-fit p-4">
      <p className="px-3 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">Dashboard</p>
      <nav className="mt-3 grid gap-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-2xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
