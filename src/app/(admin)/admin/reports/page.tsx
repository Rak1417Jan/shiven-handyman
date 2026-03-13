const HANDYMEN = [
  { name: "Rajesh Kumar", jobs: 245, rating: "4.9", revenue: "₹1.85L", completion: "98%" },
  { name: "Suresh Sharma", jobs: 187, rating: "4.8", revenue: "₹1.42L", completion: "97%" },
  { name: "Prakash Mehta", jobs: 312, rating: "4.9", revenue: "₹2.34L", completion: "99%" }
];

export default function AdminReportsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Platform Reports</h1>
          <p className="text-xs text-muted-foreground">
            Detailed tables for users, handymen, jobs, and revenue. Static shell for future
            reporting.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Export full report
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Schedule automatic reports
          </button>
        </div>
      </header>

      <section className="space-y-2 rounded-xl border bg-card p-4">
        <p className="text-sm font-semibold text-foreground">Handyman performance</p>
        <div className="grid grid-cols-[1.4fr,0.7fr,0.7fr,0.8fr,0.8fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
          <span>Handyman</span>
          <span>Jobs</span>
          <span>Rating</span>
          <span>Revenue</span>
          <span>Completion rate</span>
        </div>
        <div className="space-y-1">
          {HANDYMEN.map((h) => (
            <div
              key={h.name}
              className="grid grid-cols-[1.4fr,0.7fr,0.7fr,0.8fr,0.8fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{h.name}</span>
              <span>{h.jobs}</span>
              <span>{h.rating}</span>
              <span>{h.revenue}</span>
              <span>{h.completion}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

