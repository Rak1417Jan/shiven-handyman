const NEW_REQUESTS = [
  {
    id: "REQ001",
    customer: "Rajesh K.",
    service: "Tap Repair",
    datetime: "Today, 4 PM",
    location: "Andheri East",
    estimate: "₹400-600"
  },
  {
    id: "REQ002",
    customer: "Priya S.",
    service: "Leakage Check",
    datetime: "Tomorrow, 10 AM",
    location: "Bandra",
    estimate: "₹600-900"
  }
];

const OPEN_REQUESTS = [
  {
    id: "REQ003",
    customer: "Amit P.",
    service: "Pipe Replacement",
    status: "In Progress",
    scheduled: "Today, 2 PM"
  },
  {
    id: "REQ004",
    customer: "Sunita R.",
    service: "Fan Installation",
    status: "On Way",
    scheduled: "Today, 5 PM"
  }
];

const CLOSED_REQUESTS = [
  {
    id: "REQ005",
    customer: "Vikram M.",
    service: "Tap Repair",
    closed: "15 Mar",
    payment: "₹500"
  },
  {
    id: "REQ006",
    customer: "Neha K.",
    service: "Geyser Install",
    closed: "12 Mar",
    payment: "₹1,200"
  }
];

export default function SubscriberRequestsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Service Requests</h1>
          <p className="text-xs text-muted-foreground">
            View and manage new, open, closed, and reopened requests. Static dashboard.
          </p>
        </div>
      </header>

      <section className="rounded-xl border bg-card p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
          <button className="rounded-full bg-primary px-3 py-1.5 font-semibold text-primary-foreground">
            New requests
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Open</button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            In progress
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Closed</button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Reopened
          </button>
        </div>

        {/* New requests */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">New requests (pending acceptance)</p>
          <div className="grid grid-cols-[0.6fr,1fr,1.2fr,1.1fr,1.1fr,1fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
            <span>Req ID</span>
            <span>Customer</span>
            <span>Service</span>
            <span>Date / Time</span>
            <span>Location</span>
            <span>Actions</span>
          </div>
          {NEW_REQUESTS.map((r) => (
            <div
              key={r.id}
              className="grid grid-cols-[0.6fr,1fr,1.2fr,1.1fr,1.1fr,1fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{r.id}</span>
              <span>{r.customer}</span>
              <span>{r.service}</span>
              <span>{r.datetime}</span>
              <span>{r.location}</span>
              <span className="flex flex-wrap gap-1">
                <button className="rounded-full border px-2 py-0.5">Accept</button>
                <button className="rounded-full border px-2 py-0.5">Decline</button>
                <button className="rounded-full border px-2 py-0.5">
                  Counter offer
                </button>
              </span>
            </div>
          ))}
        </div>

        {/* Open / in progress */}
        <div className="mt-4 space-y-2">
          <p className="text-sm font-semibold text-foreground">Open / in progress</p>
          <div className="grid grid-cols-[0.6fr,1.1fr,1.2fr,1.1fr,1fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
            <span>Req ID</span>
            <span>Customer</span>
            <span>Service</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          {OPEN_REQUESTS.map((r) => (
            <div
              key={r.id}
              className="grid grid-cols-[0.6fr,1.1fr,1.2fr,1.1fr,1fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{r.id}</span>
              <span>{r.customer}</span>
              <span>{r.service}</span>
              <span>
                {r.status} • {r.scheduled}
              </span>
              <span className="flex flex-wrap gap-1">
                <button className="rounded-full border px-2 py-0.5">
                  Update status
                </button>
                <button className="rounded-full border px-2 py-0.5">Contact</button>
                <button className="rounded-full border px-2 py-0.5">
                  Mark complete
                </button>
              </span>
            </div>
          ))}
        </div>

        {/* Closed */}
        <div className="mt-4 space-y-2">
          <p className="text-sm font-semibold text-foreground">Closed requests</p>
          <div className="grid grid-cols-[0.6fr,1.1fr,1.2fr,1.1fr,1fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
            <span>Req ID</span>
            <span>Customer</span>
            <span>Service</span>
            <span>Payment</span>
            <span>Actions</span>
          </div>
          {CLOSED_REQUESTS.map((r) => (
            <div
              key={r.id}
              className="grid grid-cols-[0.6fr,1.1fr,1.2fr,1.1fr,1fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{r.id}</span>
              <span>{r.customer}</span>
              <span>{r.service}</span>
              <span>{r.payment}</span>
              <span className="flex flex-wrap gap-1">
                <button className="rounded-full border px-2 py-0.5">View details</button>
                <button className="rounded-full border px-2 py-0.5">
                  Reopen if warranty
                </button>
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

