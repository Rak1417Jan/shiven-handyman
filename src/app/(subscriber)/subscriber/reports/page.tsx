const PLATFORM_SUMMARY = {
  totalJobs: 32,
  totalEarnings: "₹24,500",
  completionRate: "97%",
  avgRating: "4.9"
};

export default function SubscriberReportsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">My Performance Reports</h1>
          <p className="text-xs text-muted-foreground">
            Detailed view of your earnings, jobs, and customer feedback. Static analytics
            shell.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select className="rounded-full border bg-card px-3 py-1.5">
            <option>This month</option>
            <option>Last month</option>
            <option>This year</option>
          </select>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Export PDF
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Export CSV
          </button>
        </div>
      </header>

      {/* Summary */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Total jobs</p>
          <p className="mt-1 text-lg font-semibold">{PLATFORM_SUMMARY.totalJobs}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Total earnings</p>
          <p className="mt-1 text-lg font-semibold">{PLATFORM_SUMMARY.totalEarnings}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Completion rate</p>
          <p className="mt-1 text-lg font-semibold">{PLATFORM_SUMMARY.completionRate}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Average rating</p>
          <p className="mt-1 text-lg font-semibold">{PLATFORM_SUMMARY.avgRating}</p>
        </div>
      </section>

      {/* Charts placeholders */}
      <section className="grid gap-4 rounded-xl border bg-card p-4 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Earnings over time</p>
          <div className="mt-2 h-32 rounded-lg bg-muted/60" />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Jobs by category</p>
          <div className="mt-2 h-32 rounded-lg bg-muted/60" />
        </div>
      </section>
    </div>
  );
}

