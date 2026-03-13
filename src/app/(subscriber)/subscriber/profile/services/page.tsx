const SERVICES = [
  {
    name: "Tap/Faucet Repair",
    description: "Fix leaking taps, replace washers",
    duration: "30–60 min",
    price: "₹300 - ₹500",
    unit: "Per job"
  },
  {
    name: "Leakage Detection",
    description: "Find hidden water leaks",
    duration: "1–2 hours",
    price: "₹600 - ₹1,000",
    unit: "Per job"
  },
  {
    name: "Pipe Replacement",
    description: "Replace damaged pipes",
    duration: "2–4 hours",
    price: "₹1,500 - ₹3,000",
    unit: "Per job"
  },
  {
    name: "Bathroom Plumbing",
    description: "Full bathroom plumbing work",
    duration: "4–8 hours",
    price: "₹3,000 - ₹6,000",
    unit: "Per job"
  },
  {
    name: "Water Heater Install",
    description: "Geyser/water heater installation",
    duration: "2–3 hours",
    price: "₹800 - ₹1,500",
    unit: "Per job"
  }
];

export default function SubscriberServicesPricingPage() {
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Services &amp; Pricing</h1>
          <p className="text-xs text-muted-foreground">
            Define the services you offer, estimated duration, and pricing. This table is
            static and based on the blueprint.
          </p>
        </div>
        <button className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground">
          + Add new service
        </button>
      </header>

      <section className="space-y-3 rounded-xl border bg-card p-4 text-xs">
        <div className="grid grid-cols-[1.4fr,1.4fr,0.9fr,0.9fr,0.6fr,0.8fr] gap-2 border-b pb-2 text-[11px] text-muted-foreground">
          <span>Service name</span>
          <span>Description</span>
          <span>Duration</span>
          <span>Price range</span>
          <span>Unit</span>
          <span>Actions</span>
        </div>
        <div className="space-y-1">
          {SERVICES.map((svc) => (
            <div
              key={svc.name}
              className="grid grid-cols-[1.4fr,1.4fr,0.9fr,0.9fr,0.6fr,0.8fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{svc.name}</span>
              <span>{svc.description}</span>
              <span>{svc.duration}</span>
              <span>{svc.price}</span>
              <span>{svc.unit}</span>
              <span className="flex gap-1">
                <button className="rounded-full border px-2 py-0.5">Edit</button>
                <button className="rounded-full border px-2 py-0.5">Delete</button>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3 rounded-xl border bg-card p-4 text-xs">
        <p className="text-sm font-semibold text-foreground">Add new service (UI only)</p>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Service name</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="e.g., Bathroom Caulking"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Category</label>
            <select className="w-full rounded-lg border bg-background px-3 py-2 text-xs">
              <option>Plumbing</option>
              <option>Electrical</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Pricing model</label>
            <select className="w-full rounded-lg border bg-background px-3 py-2 text-xs">
              <option>Fixed</option>
              <option>Hourly</option>
              <option>Range</option>
              <option>Quote based</option>
            </select>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Price / Min price</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="₹"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Max price (if range)</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="₹"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Unit</label>
            <select className="w-full rounded-lg border bg-background px-3 py-2 text-xs">
              <option>Per job</option>
              <option>Per hour</option>
              <option>Per visit</option>
              <option>Per sq.ft</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Estimated duration</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="e.g., 2–3 hours"
            />
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">
              Available options
            </label>
            <div className="space-y-1 rounded-lg border bg-background px-3 py-2">
              <label className="flex items-center gap-2 text-[11px]">
                <input type="checkbox" />
                <span>Available for emergency service</span>
              </label>
              <label className="flex items-center gap-2 text-[11px]">
                <input type="checkbox" />
                <span>Available for site visit</span>
              </label>
              <label className="flex items-center gap-2 text-[11px]">
                <input type="checkbox" />
                <span>Available on weekends</span>
              </label>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Materials &amp; warranty</label>
            <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>I provide materials (cost extra)</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Customer arranges materials</span>
              </label>
              <input
                className="mt-1 w-full rounded-lg border bg-background px-2 py-1 text-[11px] outline-none"
                placeholder="Material cost estimate (optional)"
              />
              <input
                className="mt-1 w-full rounded-lg border bg-background px-2 py-1 text-[11px] outline-none"
                placeholder="Warranty description (e.g., 30 days on repairs)"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
          <button className="rounded-full bg-secondary px-4 py-1.5 font-semibold text-secondary-foreground">
            Save service (static)
          </button>
          <button className="rounded-full border px-4 py-1.5 font-semibold">
            Save &amp; add another
          </button>
        </div>
      </section>
    </div>
  );
}

