const ADMIN_REQUESTS = [
  {
    id: "REQ001",
    customer: "Rajesh K.",
    handyman: "Rajesh",
    service: "Tap Repair",
    status: "In Progress",
    created: "15 Mar",
    updated: "16 Mar",
    priority: "Normal"
  },
  {
    id: "REQ002",
    customer: "Priya S.",
    handyman: "Unassigned",
    service: "Leakage",
    status: "Pending",
    created: "16 Mar",
    updated: "16 Mar",
    priority: "High"
  },
  {
    id: "REQ004",
    customer: "Sunita R.",
    handyman: "Rajesh",
    service: "Pipe Replaced",
    status: "Reopened",
    created: "05 Mar",
    updated: "15 Mar",
    priority: "Urgent"
  }
];

export default function AdminRequestsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="space-y-1">
        <h1 className="font-heading text-lg font-semibold">Service Request Management</h1>
        <p className="text-xs text-muted-foreground">
          Monitor and mediate between customers and handymen. Static management view.
        </p>
      </header>

      <section className="rounded-xl border bg-card p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
          <select className="rounded-full border bg-background px-3 py-1.5">
            <option>Status: All</option>
            <option>Status: Pending</option>
            <option>Status: In Progress</option>
            <option>Status: Reopened</option>
          </select>
          <select className="rounded-full border bg-background px-3 py-1.5">
            <option>Priority: All</option>
            <option>High / Urgent</option>
          </select>
        </div>

        <div className="grid grid-cols-[0.7fr,1fr,1fr,1.1fr,0.9fr,0.9fr,0.8fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
          <span>Req ID</span>
          <span>Customer</span>
          <span>Handyman</span>
          <span>Service</span>
          <span>Status</span>
          <span>Last update</span>
          <span>Priority</span>
        </div>
        <div className="space-y-1">
          {ADMIN_REQUESTS.map((r) => (
            <div
              key={r.id}
              className="grid grid-cols-[0.7fr,1fr,1fr,1.1fr,0.9fr,0.9fr,0.8fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{r.id}</span>
              <span>{r.customer}</span>
              <span>{r.handyman}</span>
              <span>{r.service}</span>
              <span>{r.status}</span>
              <span>{r.updated}</span>
              <span>{r.priority}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

