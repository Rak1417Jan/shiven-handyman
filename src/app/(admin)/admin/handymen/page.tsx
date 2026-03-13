const HANDYMEN = [
  { name: "Rajesh Kumar", jobs: 245, rating: "4.9", city: "Mumbai", status: "Active" },
  { name: "Suresh Sharma", jobs: 187, rating: "4.8", city: "Mumbai", status: "Active" },
  { name: "Prakash Mehta", jobs: 312, rating: "4.9", city: "Mumbai", status: "Active" }
];

export default function AdminHandymenPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="space-y-1">
        <h1 className="font-heading text-lg font-semibold">Handymen Directory</h1>
        <p className="text-xs text-muted-foreground">
          View and filter handyman accounts with performance snapshot. Static admin view.
        </p>
      </header>

      <section className="rounded-xl border bg-card p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
          <input
            className="w-56 rounded-full border bg-background px-3 py-1.5 text-[11px] outline-none"
            placeholder="Search by name, city..."
          />
          <select className="rounded-full border bg-background px-3 py-1.5">
            <option>All cities</option>
            <option>Mumbai</option>
          </select>
          <select className="rounded-full border bg-background px-3 py-1.5">
            <option>All statuses</option>
            <option>Active</option>
            <option>Suspended</option>
          </select>
        </div>

        <div className="grid grid-cols-[1.4fr,0.7fr,0.7fr,0.8fr,0.8fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
          <span>Handyman</span>
          <span>Jobs</span>
          <span>Rating</span>
          <span>City</span>
          <span>Status</span>
        </div>
        <div className="space-y-1">
          {HANDYMEN.map((h) => (
            <div
              key={h.name}
              className="grid grid-cols-[1.4fr,0.7fr,0.7fr,0.8fr,0.8fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{h.name}</span>
              <span>{h.jobs}</span>
              <span>{h.rating}</span>
              <span>{h.city}</span>
              <span>{h.status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

