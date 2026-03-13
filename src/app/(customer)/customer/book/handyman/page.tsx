const FILTERS = [
  "Rating 4.5+",
  "Experience 7+ years",
  "Within 5 km",
  "Available today",
  "24/7 emergency"
];

const HANDYMEN = [
  {
    name: "Rajesh Kumar",
    role: "Master Plumber",
    experience: "12 years",
    rating: "4.9",
    jobs: 245,
    distance: "2.5 km",
    availability: "Available Today",
    languages: "Hindi, English",
    completionRate: "98%",
    priceEstimate: "₹400 - ₹600",
    badges: ["Verified", "Emergency Available"]
  },
  {
    name: "Anand Sharma",
    role: "Plumber",
    experience: "8 years",
    rating: "4.7",
    jobs: 156,
    distance: "3.1 km",
    availability: "Available Tomorrow",
    languages: "Hindi, English, Marathi",
    completionRate: "96%",
    priceEstimate: "₹350 - ₹550",
    badges: ["Verified"]
  },
  {
    name: "Prakash Mehta",
    role: "Senior Plumber",
    experience: "15 years",
    rating: "4.8",
    jobs: 312,
    distance: "4.5 km",
    availability: "Available Today",
    languages: "Hindi, English, Gujarati",
    completionRate: "99%",
    priceEstimate: "₹450 - ₹650",
    badges: ["Verified", "Expert Craftsman"]
  }
];

export default function SelectHandymanPage() {
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-muted-foreground">Step 2 of 3</p>
          <h1 className="font-heading text-lg font-semibold">Select Handyman</h1>
          <p className="text-xs text-muted-foreground">
            You&apos;re booking: <span className="font-medium">Tap/Faucet Repair</span>
          </p>
        </div>
        <div className="rounded-full bg-muted px-3 py-1 text-xs">
          <span className="font-medium">Progress:</span> Service ✓ → Handyman → Details
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-[0.9fr,1.6fr]">
        <aside className="rounded-xl border bg-card p-4 text-xs">
          <h2 className="mb-2 text-sm font-semibold">Filter by</h2>
          <div className="mb-3 grid gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                className="flex items-center justify-between rounded-lg border bg-background px-3 py-2 text-[11px]"
              >
                <span>{filter}</span>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px]">Static</span>
              </button>
            ))}
          </div>
          <button className="w-full rounded-full border px-3 py-1.5 text-[11px] font-semibold">
            Clear all filters
          </button>
        </aside>

        <div className="space-y-3">
          {HANDYMEN.map((pro) => (
            <div
              key={pro.name}
              className="rounded-xl border bg-card p-3 text-xs md:p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-semibold">
                    {pro.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{pro.name}</p>
                    <p className="text-[11px] text-muted-foreground">{pro.role}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {pro.experience} • ⭐ {pro.rating} ({pro.jobs} jobs) • {pro.distance}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Languages: {pro.languages} • Completion rate: {pro.completionRate}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {pro.badges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-full bg-primary/5 px-2 py-0.5 text-[10px] font-medium text-primary"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-right text-[11px]">
                  <p className="font-medium text-foreground">Estimate</p>
                  <p className="text-sm font-semibold text-primary">{pro.priceEstimate}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {pro.availability}
                  </p>
                  <div className="mt-2 flex flex-col gap-1">
                    <button className="rounded-full border px-3 py-1.5 text-[11px] font-semibold">
                      View profile
                    </button>
                    <button className="rounded-full bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground">
                      Select (static)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3 text-xs">
        <div>
          <p className="text-[11px] text-muted-foreground">Selected handyman</p>
          <p className="text-sm font-medium text-foreground">
            Rajesh Kumar <span className="text-[11px] text-muted-foreground">(sample)</span>
          </p>
          <p className="text-[11px] text-muted-foreground">
            Tap/Faucet Repair • Estimate: ₹400 - ₹600
          </p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-full border px-3 py-1.5 text-[11px] font-semibold">
            Change service
          </button>
          <button className="rounded-full bg-secondary px-4 py-1.5 text-[11px] font-semibold text-secondary-foreground">
            Continue to booking details
          </button>
        </div>
      </section>
    </div>
  );
}

