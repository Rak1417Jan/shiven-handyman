const RATING_SUMMARY = {
  overall: "4.9",
  total: 245,
  breakdown: [
    { stars: 5, count: 220, percentage: "90%" },
    { stars: 4, count: 20, percentage: "8%" },
    { stars: 3, count: 5, percentage: "2%" },
    { stars: 2, count: 0, percentage: "0%" },
    { stars: 1, count: 0, percentage: "0%" }
  ],
  aspects: [
    { label: "Quality of Work", rating: "4.9" },
    { label: "Punctuality", rating: "4.8" },
    { label: "Professionalism", rating: "4.9" },
    { label: "Value for Money", rating: "4.7" },
    { label: "Communication", rating: "4.9" },
    { label: "Cleanliness", rating: "4.8" }
  ]
};

const REVIEWS = [
  {
    customer: "Amit P.",
    date: "15 Mar 2024",
    service: "Tap Repair",
    rating: "5.0",
    text:
      "Excellent work. Came on time, fixed the issue quickly. Very professional and clean work. Highly recommended.",
    reply: "Thank you Amit! Happy to help.",
    helpful: 12
  },
  {
    customer: "Priya S.",
    date: "12 Mar 2024",
    service: "Leakage Detection",
    rating: "5.0",
    text: "Found the hidden leakage that 3 plumbers couldn't. Reasonable price and great work.",
    reply: "",
    helpful: 8
  },
  {
    customer: "Vikram R.",
    date: "08 Mar 2024",
    service: "Geyser Installation",
    rating: "4.0",
    text: "Good work but was slightly late. Installation was perfect though.",
    reply: "Apologies for the delay. Glad the installation worked well.",
    helpful: 5
  }
];

export default function HandymanReviewsPage() {
  return (
    <div className="space-y-5">
      <header className="space-y-1">
        <p className="text-[11px] text-muted-foreground">
          Home &gt; Handymen &gt; Rajesh Kumar &gt; Reviews
        </p>
        <h1 className="font-heading text-lg font-semibold">
          Reviews for Rajesh Kumar (sample)
        </h1>
        <p className="text-xs text-muted-foreground">
          See what other customers are saying about this handyman.
        </p>
      </header>

      <section className="grid gap-4 rounded-xl border bg-card p-4 text-xs md:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Rating summary</p>
          <div className="flex items-center gap-4">
            <div>
              <p className="text-3xl font-semibold">{RATING_SUMMARY.overall}</p>
              <p className="text-[11px] text-muted-foreground">
                out of 5 • {RATING_SUMMARY.total} reviews
              </p>
            </div>
            <div className="flex-1 space-y-1">
              {RATING_SUMMARY.breakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-2 text-[11px]">
                  <span>{row.stars}★</span>
                  <div className="h-2 flex-1 rounded-full bg-muted">
                    <div className="h-2 rounded-full bg-primary" />
                  </div>
                  <span>{row.count}</span>
                  <span className="text-muted-foreground">{row.percentage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Category breakdown</p>
          <div className="grid gap-1 sm:grid-cols-2">
            {RATING_SUMMARY.aspects.map((a) => (
              <div
                key={a.label}
                className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-1.5 text-[11px]"
              >
                <span>{a.label}</span>
                <span>{a.rating}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-3 rounded-xl border bg-card p-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap gap-2">
            <select className="rounded-full border bg-background px-3 py-1.5">
              <option>Most recent</option>
              <option>Highest rating</option>
              <option>Lowest rating</option>
              <option>Most helpful</option>
            </select>
            <select className="rounded-full border bg-background px-3 py-1.5">
              <option>All ratings</option>
              <option>5★ only</option>
              <option>4★ only</option>
              <option>3★ and below</option>
            </select>
          </div>
          <input
            className="w-40 rounded-full border bg-background px-3 py-1.5 text-[11px] outline-none"
            placeholder="Search in reviews..."
          />
        </div>

        <div className="space-y-2">
          {REVIEWS.map((r) => (
            <div
              key={r.customer + r.date}
              className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-foreground">{r.customer}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {r.service} • {r.date}
                  </p>
                </div>
                <p className="text-sm font-semibold">⭐ {r.rating}</p>
              </div>
              <p className="text-[11px] text-muted-foreground">“{r.text}”</p>
              {r.reply && (
                <div className="mt-1 rounded-lg bg-muted/60 px-3 py-1.5">
                  <p className="text-[11px] font-medium text-foreground">
                    Handyman reply:
                  </p>
                  <p className="text-[11px] text-muted-foreground">{r.reply}</p>
                </div>
              )}
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <p className="text-[11px] text-muted-foreground">
                  {r.helpful} people found this helpful
                </p>
                <button className="rounded-full border px-3 py-1 text-[11px] font-semibold">
                  Mark as helpful
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

