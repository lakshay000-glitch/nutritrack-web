import { Sidebar } from "@/components/layout/Sidebar";

export function DashboardShell({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="container-shell py-10">
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Sidebar />
        <section className="min-w-0">{children}</section>
      </div>
    </main>
  );
}
