const RATING_SUMMARY = {
  overall: "4.9",
  total: 245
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
  }
];

export default function SubscriberReviewsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Customer Reviews</h1>
          <p className="text-xs text-muted-foreground">
            See what customers say about your work and reply to their feedback. Static view.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-muted px-3 py-1 text-[11px] text-muted-foreground">
            Overall rating: {RATING_SUMMARY.overall} ({RATING_SUMMARY.total} reviews)
          </span>
        </div>
      </header>

      <section className="rounded-xl border bg-card p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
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
              {r.reply ? (
                <div className="mt-1 rounded-lg bg-muted/60 px-3 py-1.5">
                  <p className="text-[11px] font-medium text-foreground">Your reply</p>
                  <p className="text-[11px] text-muted-foreground">{r.reply}</p>
                </div>
              ) : (
                <button className="mt-1 rounded-full border px-3 py-1 text-[11px] font-semibold">
                  Reply
                </button>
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

