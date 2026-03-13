const SERVICES = [
  {
    icon: "🔧",
    name: "Tap/Faucet Repair",
    description: "Fix leaking taps, replace washers, faucet installation",
    popularWith: "2,500+ jobs done",
    time: "30–60 min",
    price: "₹300 - ₹500",
    rating: "4.9"
  },
  {
    icon: "🔧",
    name: "Leakage Detection & Repair",
    description: "Find hidden water leaks, pipe leakage repair",
    popularWith: "1,800+ jobs done",
    time: "1–2 hours",
    price: "₹600 - ₹1,000",
    rating: "4.8"
  },
  {
    icon: "🔧",
    name: "Pipe Replacement",
    description: "Replace old/damaged pipes, new pipe fitting",
    popularWith: "1,200+ jobs done",
    time: "2–4 hours",
    price: "₹1,500 - ₹3,000",
    rating: "4.7"
  },
  {
    icon: "🔧",
    name: "Bathroom Plumbing",
    description: "Complete bathroom plumbing, renovation",
    popularWith: "950+ jobs done",
    time: "4–8 hours",
    price: "₹3,000 - ₹6,000",
    rating: "4.9"
  }
];

export default function BookServicePage() {
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-muted-foreground">Step 1 of 3</p>
          <h1 className="font-heading text-lg font-semibold">Book a Service</h1>
          <p className="text-xs text-muted-foreground">
            Choose what you need help with. This flow is fully static and ready for future
            integration.
          </p>
        </div>
        <div className="rounded-full bg-muted px-3 py-1 text-xs">
          <span className="font-medium">Progress:</span> Select Service → Handyman → Details
        </div>
      </header>

      <section className="rounded-xl border bg-card p-4 text-xs">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button className="rounded-full border bg-muted px-3 py-1.5 text-xs font-semibold">
              All Services
            </button>
            <button className="rounded-full border px-3 py-1.5 text-xs">Plumbing</button>
            <button className="rounded-full border px-3 py-1.5 text-xs">Electrical</button>
            <button className="rounded-full border px-3 py-1.5 text-xs">Cleaning</button>
          </div>
          <div className="flex flex-1 items-center justify-end gap-2">
            <div className="hidden items-center gap-2 rounded-full border bg-background px-3 py-1.5 sm:flex">
              <span className="text-[11px] text-muted-foreground">Search services...</span>
            </div>
            <select className="rounded-full border bg-background px-2 py-1 text-[11px]">
              <option>Sort by: Popularity</option>
              <option>Sort by: Price (low to high)</option>
              <option>Sort by: Rating</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {SERVICES.map((service) => (
            <div
              key={service.name}
              className="flex flex-col justify-between rounded-xl border bg-background px-3 py-3"
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 text-lg">{service.icon}</div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{service.name}</p>
                  <p className="text-[11px] text-muted-foreground">{service.description}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {service.popularWith}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Time: {service.time} • Price: {service.price}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    ⭐ {service.rating} rating
                  </p>
                </div>
              </div>
              <div className="mt-3 flex justify-end">
                <button className="rounded-full bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground">
                  Select (static)
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3 text-xs">
        <div>
          <p className="text-[11px] text-muted-foreground">Selected service</p>
          <p className="text-sm font-medium text-foreground">
            Tap/Faucet Repair <span className="text-[11px] text-muted-foreground">(sample)</span>
          </p>
        </div>
        <button className="rounded-full bg-secondary px-4 py-1.5 text-[11px] font-semibold text-secondary-foreground">
          Continue to select handyman
        </button>
      </section>
    </div>
  );
}

