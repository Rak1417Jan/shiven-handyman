const SERVICE_CATEGORIES = [
  {
    name: "Plumbing",
    icon: "🔧",
    items: [
      "Tap/Faucet Repair (₹300-500)",
      "Leakage Detection (₹600-1000)",
      "Pipe Replacement (₹1500-3000)",
      "Bathroom Plumbing (₹3000-6000)",
      "Water Heater Installation (₹800-1500)",
      "Drain Cleaning (₹500-900)"
    ]
  },
  {
    name: "Electrical",
    icon: "⚡",
    items: [
      "Fan Installation/Repair (₹400-800)",
      "Light Fitting (₹300-600)",
      "Switch/Socket Repair (₹300-500)",
      "Wiring (₹1000-3000)",
      "MCB/DB Work (₹800-2000)",
      "Inverter/UPS Service (₹500-1500)"
    ]
  },
  {
    name: "Carpentry",
    icon: "🪚",
    items: [
      "Door Repair (₹500-1000)",
      "Furniture Repair (₹600-1500)",
      "Cabinet Making (₹2000-5000)",
      "Wood Polishing (₹800-2000)",
      "Custom Furniture (Quote based)"
    ]
  },
  {
    name: "Painting",
    icon: "🎨",
    items: [
      "Wall Painting (₹10-20/sq.ft)",
      "Texture Painting (₹25-40/sq.ft)",
      "Waterproofing (₹30-50/sq.ft)",
      "Furniture Polish (₹500-2000)"
    ]
  },
  {
    name: "Appliance Repair",
    icon: "🔌",
    items: [
      "AC Service/Repair (₹500-1500)",
      "Refrigerator Repair (₹400-1200)",
      "Washing Machine Repair (₹400-1200)",
      "Microwave Repair (₹400-1000)",
      "Geyser Repair (₹400-1000)"
    ]
  },
  {
    name: "Home Cleaning",
    icon: "🧹",
    items: [
      "Deep Cleaning (₹1500-3000)",
      "Bathroom Cleaning (₹500-1000)",
      "Kitchen Cleaning (₹600-1200)",
      "Sofa Cleaning (₹800-2000)",
      "Carpet Cleaning (₹500-1500)"
    ]
  },
  {
    name: "Moving & Shifting",
    icon: "📦",
    items: [
      "Local Shifting (₹3000-8000)",
      "Packing Services (₹2000-5000)",
      "Loading/Unloading (₹1500-4000)",
      "Vehicle Rental (Quote based)"
    ]
  },
  {
    name: "Pest Control",
    icon: "🐜",
    items: [
      "Cockroach Treatment (₹800-1500)",
      "Termite Treatment (₹1500-4000)",
      "Mosquito Control (₹800-1500)",
      "Rat Control (₹1000-2500)"
    ]
  },
  {
    name: "Gardening",
    icon: "🌿",
    items: [
      "Lawn Mowing (₹500-1500)",
      "Garden Maintenance (₹1000-3000/month)",
      "Tree Trimming (₹800-2500)",
      "Plantation Services (₹500-2000)"
    ]
  },
  {
    name: "Home Inspection",
    icon: "🔍",
    items: [
      "Pre-Purchase Inspection (₹2000-5000)",
      "Safety Audit (₹1500-3000)",
      "Termite Inspection (₹1000-2000)",
      "Structural Inspection (₹2500-6000)"
    ]
  }
];

export default function CustomerServicesPage() {
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">All Services</h1>
          <p className="text-xs text-muted-foreground">
            Browse handyman services by category. This list is static and based on the
            blueprint.
          </p>
        </div>
        <button className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground">
          Start booking
        </button>
      </header>

      <section className="rounded-xl border bg-card p-4 text-xs">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <input
              className="w-56 rounded-full border bg-background px-3 py-1.5 text-[11px] outline-none"
              placeholder="Search services..."
            />
          </div>
          <select className="rounded-full border bg-background px-2 py-1 text-[11px]">
            <option>Sort by: Category</option>
            <option>Sort by: Price</option>
            <option>Sort by: Popularity</option>
          </select>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {SERVICE_CATEGORIES.map((cat) => (
            <div key={cat.name} className="rounded-xl border bg-background px-3 py-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{cat.icon}</span>
                  <p className="text-sm font-semibold text-foreground">{cat.name}</p>
                </div>
                <button className="rounded-full border px-2 py-1 text-[11px]">
                  View details
                </button>
              </div>
              <ul className="space-y-1 text-[11px] text-muted-foreground">
                {cat.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

