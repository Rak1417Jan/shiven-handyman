const SUPER_SUMMARY = [
  { label: "Platforms managed", value: "1" },
  { label: "Total users", value: "15,750" },
  { label: "Total handymen", value: "1,250" },
  { label: "Total customers", value: "14,500" },
  { label: "System health", value: "✅ All systems operational" }
];

export default function SuperAdminDashboardPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="space-y-1">
        <h1 className="font-heading text-lg font-semibold">Super Admin Dashboard</h1>
        <p className="text-xs text-muted-foreground">
          Organization-level overview, predictive analytics, and system health. Static only.
        </p>
      </header>

      <section className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {SUPER_SUMMARY.map((item) => (
          <div key={item.label} className="rounded-xl border bg-card px-3 py-3">
            <p className="text-[11px] text-muted-foreground">{item.label}</p>
            <p className="mt-1 text-sm font-semibold">{item.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 rounded-xl border bg-card p-4 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Revenue trend</p>
          <div className="mt-2 h-32 rounded-lg bg-muted/60" />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">User growth & churn</p>
          <div className="mt-2 h-32 rounded-lg bg-muted/60" />
        </div>
      </section>
    </div>
  );
}

