const SUMMARY = {
  jobs: 32,
  earnings: "₹24,500",
  averagePerJob: "₹766",
  completionRate: "97%",
  avgRating: "4.9",
  newCustomers: 18,
  repeatCustomers: 14
};

const CATEGORY_JOBS = [
  { type: "Plumbing repairs", jobs: 15, earnings: "₹9,750", share: "40%" },
  { type: "Installations", jobs: 8, earnings: "₹8,000", share: "33%" },
  { type: "Emergency services", jobs: 5, earnings: "₹4,500", share: "18%" },
  { type: "Others", jobs: 4, earnings: "₹2,250", share: "9%" }
];

export default function SubscriberEarningsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">My Performance &amp; Earnings</h1>
          <p className="text-xs text-muted-foreground">
            Overview of your jobs, earnings, and customer mix. Static analytics view.
          </p>
        </div>
        <button className="rounded-full border px-4 py-1.5 text-xs font-semibold">
          Go to payout settings
        </button>
      </header>

      {/* Summary cards */}
      <section className="grid gap-3 sm:grid-cols-3 lg:grid-cols-7">
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Total jobs</p>
          <p className="mt-1 text-lg font-semibold">{SUMMARY.jobs}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Total earnings</p>
          <p className="mt-1 text-lg font-semibold">{SUMMARY.earnings}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Average per job</p>
          <p className="mt-1 text-lg font-semibold">{SUMMARY.averagePerJob}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Completion rate</p>
          <p className="mt-1 text-lg font-semibold">{SUMMARY.completionRate}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Avg rating</p>
          <p className="mt-1 text-lg font-semibold">{SUMMARY.avgRating}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">New customers</p>
          <p className="mt-1 text-lg font-semibold">{SUMMARY.newCustomers}</p>
        </div>
        <div className="rounded-xl border bg-card px-3 py-3">
          <p className="text-[11px] text-muted-foreground">Repeat customers</p>
          <p className="mt-1 text-lg font-semibold">{SUMMARY.repeatCustomers}</p>
        </div>
      </section>

      {/* Earnings chart placeholder */}
      <section className="space-y-3 rounded-xl border bg-card p-4">
        <p className="text-sm font-semibold text-foreground">Earnings over time</p>
        <p className="text-[11px] text-muted-foreground">
          Static line/bar chart placeholder for earnings by date/week/month.
        </p>
        <div className="mt-2 h-32 rounded-lg bg-muted/60" />
      </section>

      {/* Jobs by category */}
      <section className="space-y-3 rounded-xl border bg-card p-4">
        <p className="text-sm font-semibold text-foreground">Jobs by category</p>
        <div className="grid grid-cols-[1.4fr,0.7fr,0.9fr,0.7fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
          <span>Service type</span>
          <span>Jobs</span>
          <span>Earnings</span>
          <span>% of total</span>
        </div>
        <div className="space-y-1">
          {CATEGORY_JOBS.map((c) => (
            <div
              key={c.type}
              className="grid grid-cols-[1.4fr,0.7fr,0.9fr,0.7fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{c.type}</span>
              <span>{c.jobs}</span>
              <span>{c.earnings}</span>
              <span>{c.share}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

