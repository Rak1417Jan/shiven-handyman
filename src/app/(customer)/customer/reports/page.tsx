const SUMMARY = {
  totalServices: 18,
  totalSpent: "₹12,750",
  averagePerService: "₹708",
  mostUsedService: "Plumbing (8 times)",
  favoriteHandyman: "Rajesh (6 jobs)"
};

const HANDYMEN = [
  { name: "Rajesh Kumar", jobs: 6, spent: "₹4,200", rating: "4.8" },
  { name: "Suresh Sharma", jobs: 4, spent: "₹3,200", rating: "4.7" },
  { name: "Prakash Mehta", jobs: 3, spent: "₹2,850", rating: "5.0" }
];

export default function CustomerReportsPage() {
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">My Reports &amp; Analytics</h1>
          <p className="text-xs text-muted-foreground">
            Get a snapshot of your handyman service usage and spending. Charts are static
            previews based on the blueprint.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <select className="rounded-full border bg-card px-3 py-1.5">
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>This year</option>
          </select>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Download as PDF
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Download as CSV
          </button>
        </div>
      </header>

      {/* Summary cards */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 text-xs">
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Total services</p>
          <p className="mt-1 text-lg font-semibold">{SUMMARY.totalServices}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Total spent</p>
          <p className="mt-1 text-lg font-semibold">{SUMMARY.totalSpent}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Average per service</p>
          <p className="mt-1 text-lg font-semibold">{SUMMARY.averagePerService}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Most used service</p>
          <p className="mt-1 text-sm font-semibold">{SUMMARY.mostUsedService}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Favourite handyman</p>
          <p className="mt-1 text-sm font-semibold">{SUMMARY.favoriteHandyman}</p>
        </div>
      </section>

      {/* Charts (static placeholders) */}
      <section className="grid gap-4 md:grid-cols-[1.4fr,0.9fr] text-xs">
        <div className="space-y-2 rounded-xl border bg-card p-4">
          <p className="text-sm font-semibold text-foreground">Spending over time</p>
          <p className="text-[11px] text-muted-foreground">
            Static chart placeholder – bars for Jan, Feb, Mar, etc. Actual chart can be wired
            later.
          </p>
          <div className="mt-2 h-32 rounded-lg bg-muted/60" />
        </div>
        <div className="space-y-2 rounded-xl border bg-card p-4">
          <p className="text-sm font-semibold text-foreground">Services by category</p>
          <p className="text-[11px] text-muted-foreground">
            Static pie chart placeholder: Plumbing (45%), Electrical (25%), Carpentry (15%),
            Cleaning (10%), Others (5%).
          </p>
          <div className="mt-2 h-32 rounded-lg bg-muted/60" />
        </div>
      </section>

      {/* Handyman performance */}
      <section className="space-y-2 rounded-xl border bg-card p-4 text-xs">
        <p className="text-sm font-semibold text-foreground">Handyman performance</p>
        <div className="grid grid-cols-[1.4fr,0.8fr,0.8fr,0.7fr] gap-2 border-b pb-2 text-[11px] text-muted-foreground">
          <span>Handyman</span>
          <span>Jobs done</span>
          <span>Total spent</span>
          <span>Your rating</span>
        </div>
        <div className="space-y-1">
          {HANDYMEN.map((h) => (
            <div
              key={h.name}
              className="grid grid-cols-[1.4fr,0.8fr,0.8fr,0.7fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{h.name}</span>
              <span>{h.jobs}</span>
              <span>{h.spent}</span>
              <span>{h.rating}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Export options */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3 text-xs">
        <p className="text-[11px] text-muted-foreground">
          You can export detailed reports or email them to yourself for record-keeping.
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Email report
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Schedule monthly report
          </button>
        </div>
      </section>
    </div>
  );
}

