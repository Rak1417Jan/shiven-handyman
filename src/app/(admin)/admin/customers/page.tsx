const CUSTOMERS = [
  { name: "Ankit Kumar", jobs: 6, spent: "₹4,200", lastActive: "Today" },
  { name: "Priya S.", jobs: 4, spent: "₹3,200", lastActive: "Yesterday" },
  { name: "Vikram R.", jobs: 3, spent: "₹2,850", lastActive: "Last week" }
];

export default function AdminCustomersPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="space-y-1">
        <h1 className="font-heading text-lg font-semibold">Customer Insights</h1>
        <p className="text-xs text-muted-foreground">
          View key data about active customers, their spend, and engagement. Static only.
        </p>
      </header>

      <section className="rounded-xl border bg-card p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
          <input
            className="w-56 rounded-full border bg-background px-3 py-1.5 text-[11px] outline-none"
            placeholder="Search customers..."
          />
          <select className="rounded-full border bg-background px-3 py-1.5">
            <option>All</option>
            <option>High value</option>
            <option>At risk</option>
          </select>
        </div>

        <div className="grid grid-cols-[1.4fr,0.7fr,0.9fr,0.9fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
          <span>Customer</span>
          <span>Jobs done</span>
          <span>Total spent</span>
          <span>Last active</span>
        </div>
        <div className="space-y-1">
          {CUSTOMERS.map((c) => (
            <div
              key={c.name}
              className="grid grid-cols-[1.4fr,0.7fr,0.9fr,0.9fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{c.name}</span>
              <span>{c.jobs}</span>
              <span>{c.spent}</span>
              <span>{c.lastActive}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

