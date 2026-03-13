const PORTFOLIO_ITEMS = [
  {
    service: "Bathroom Renovation",
    date: "15 Mar 2024",
    description: "Complete bathroom plumbing and fixtures replacement."
  },
  {
    service: "Pipe Replacement",
    date: "10 Mar 2024",
    description: "Old pipe replacement project in residential building."
  },
  {
    service: "Geyser Installation",
    date: "05 Mar 2024",
    description: "New water heater install with proper safety checks."
  }
];

export default function SubscriberPortfolioPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Completed Works Gallery</h1>
          <p className="text-xs text-muted-foreground">
            Showcase your best jobs with before/after photos. Static portfolio UI.
          </p>
        </div>
        <button className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground">
          + Add photos
        </button>
      </header>

      <section className="space-y-3 rounded-xl border bg-card p-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {PORTFOLIO_ITEMS.map((item) => (
            <div
              key={item.service + item.date}
              className="space-y-1 rounded-lg border bg-background p-2"
            >
              <div className="flex aspect-video items-center justify-center rounded-md bg-muted text-[11px] text-muted-foreground">
                Photo placeholder
              </div>
              <p className="text-sm font-medium text-foreground">{item.service}</p>
              <p className="text-[11px] text-muted-foreground">{item.date}</p>
              <p className="text-[11px] text-muted-foreground">{item.description}</p>
              <div className="mt-1 flex gap-1 text-[11px]">
                <button className="rounded-full border px-2 py-0.5">Edit</button>
                <button className="rounded-full border px-2 py-0.5">Delete</button>
                <button className="rounded-full border px-2 py-0.5">View details</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

