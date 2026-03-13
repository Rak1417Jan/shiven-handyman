const ADMIN_SUMMARY = [
  { label: "Total users", value: "15,750", change: "+12%" },
  { label: "Total handymen", value: "1,250", change: "+8%" },
  { label: "Total jobs", value: "8,450", change: "+15%" },
  { label: "Platform revenue", value: "₹42.5L", change: "+18%" },
  { label: "Avg. job value", value: "₹850", change: "+5%" },
  { label: "Customer satisfaction", value: "4.7", change: "+0.2" }
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Platform Analytics</h1>
          <p className="text-xs text-muted-foreground">
            High-level snapshot of users, jobs, revenue, and satisfaction. Static admin
            dashboard.
          </p>
        </div>
        <select className="rounded-full border bg-card px-3 py-1.5">
          <option>This month</option>
          <option>Last quarter</option>
          <option>This year</option>
        </select>
      </header>

      <section className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {ADMIN_SUMMARY.map((item) => (
          <div key={item.label} className="rounded-xl border bg-card px-3 py-3">
            <p className="text-[11px] text-muted-foreground">{item.label}</p>
            <p className="mt-1 text-lg font-semibold">{item.value}</p>
            <p className="mt-1 text-[11px] text-green-600">{item.change}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 rounded-xl border bg-card p-4 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">User growth</p>
          <div className="mt-2 h-32 rounded-lg bg-muted/60" />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Job volume</p>
          <div className="mt-2 h-32 rounded-lg bg-muted/60" />
        </div>
      </section>
    </div>
  );
}

