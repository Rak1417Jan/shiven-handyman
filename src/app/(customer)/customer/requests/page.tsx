const OPEN_REQUESTS = [
  {
    id: "REQ001",
    service: "Tap Repair",
    handyman: "Rajesh Kumar",
    status: "Open - Assigned",
    created: "15 Mar",
    updated: "15 Mar, 4 PM"
  },
  {
    id: "REQ002",
    service: "Fan Installation",
    handyman: "Awaiting",
    status: "Open - Pending",
    created: "16 Mar",
    updated: "16 Mar, 10 AM"
  }
];

const PENDING_REQUESTS = [
  {
    id: "REQ003",
    service: "Leakage Check",
    reason: "Waiting for parts",
    created: "14 Mar"
  }
];

const CLOSED_REQUESTS = [
  {
    id: "REQ004",
    service: "Pipe Replacement",
    handyman: "Rajesh Kumar",
    closed: "10 Mar",
    rating: "5★"
  },
  {
    id: "REQ005",
    service: "Fan Installation",
    handyman: "Suresh Sharma",
    closed: "05 Mar",
    rating: "4★"
  }
];

export default function CustomerRequestsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">My Service Requests</h1>
          <p className="text-xs text-muted-foreground">
            Track all your open, pending, closed, and reopened service requests. Static UI
            only.
          </p>
        </div>
      </header>

      <section className="rounded-xl border bg-card p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
          <button className="rounded-full bg-primary px-3 py-1.5 font-semibold text-primary-foreground">
            All
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Open</button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Pending</button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Closed</button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Reopened</button>
        </div>

        {/* Open requests */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Open requests</p>
          <div className="grid grid-cols-[0.5fr,1.2fr,1.1fr,1.2fr,0.8fr,0.9fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
            <span>Req ID</span>
            <span>Service</span>
            <span>Handyman</span>
            <span>Status</span>
            <span>Created</span>
            <span>Actions</span>
          </div>
          {OPEN_REQUESTS.map((r) => (
            <div
              key={r.id}
              className="grid grid-cols-[0.5fr,1.2fr,1.1fr,1.2fr,0.8fr,0.9fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{r.id}</span>
              <span>{r.service}</span>
              <span>{r.handyman}</span>
              <span>{r.status}</span>
              <span>{r.created}</span>
              <span className="flex gap-1">
                <button className="rounded-full border px-2 py-0.5">View</button>
                <button className="rounded-full border px-2 py-0.5">Message</button>
                <button className="rounded-full border px-2 py-0.5">Close</button>
              </span>
            </div>
          ))}
        </div>

        {/* Pending requests */}
        <div className="mt-4 space-y-2">
          <p className="text-sm font-semibold text-foreground">Pending requests</p>
          <div className="grid grid-cols-[0.6fr,1.4fr,1.4fr,0.9fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
            <span>Req ID</span>
            <span>Service</span>
            <span>Reason</span>
            <span>Actions</span>
          </div>
          {PENDING_REQUESTS.map((r) => (
            <div
              key={r.id}
              className="grid grid-cols-[0.6fr,1.4fr,1.4fr,0.9fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{r.id}</span>
              <span>{r.service}</span>
              <span>{r.reason}</span>
              <span className="flex gap-1">
                <button className="rounded-full border px-2 py-0.5">View</button>
                <button className="rounded-full border px-2 py-0.5">
                  Message handyman
                </button>
              </span>
            </div>
          ))}
        </div>

        {/* Closed requests */}
        <div className="mt-4 space-y-2">
          <p className="text-sm font-semibold text-foreground">Closed requests</p>
          <div className="grid grid-cols-[0.6fr,1.3fr,1.3fr,0.9fr,1fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
            <span>Req ID</span>
            <span>Service</span>
            <span>Handyman</span>
            <span>Closed</span>
            <span>Actions</span>
          </div>
          {CLOSED_REQUESTS.map((r) => (
            <div
              key={r.id}
              className="grid grid-cols-[0.6fr,1.3fr,1.3fr,0.9fr,1fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{r.id}</span>
              <span>{r.service}</span>
              <span>{r.handyman}</span>
              <span>{r.closed}</span>
              <span className="flex flex-wrap gap-1">
                <button className="rounded-full border px-2 py-0.5">Reopen</button>
                <button className="rounded-full border px-2 py-0.5">Book again</button>
                <button className="rounded-full border px-2 py-0.5">View details</button>
              </span>
            </div>
          ))}
        </div>

        {/* Reopen request form (static) */}
        <div className="mt-4 space-y-2 rounded-lg border bg-background px-3 py-3 text-[11px]">
          <p className="text-sm font-semibold text-foreground">Reopen request</p>
          <p className="text-muted-foreground">
            If an issue recurs within warranty, you can request to reopen a closed service.
          </p>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="space-y-1">
              <label className="text-[11px] text-muted-foreground">
                Original Request ID
              </label>
              <input
                className="w-full rounded-lg border bg-background px-3 py-2 text-[11px] outline-none"
                placeholder="e.g., REQ004"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] text-muted-foreground">
                Reason for reopening
              </label>
              <textarea
                className="min-h-[60px] w-full rounded-lg border bg-background px-3 py-2 text-[11px] outline-none"
                placeholder="Issue recurred within warranty period..."
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Attach photos (optional)</label>
            <button className="rounded-full border px-3 py-1.5 text-[11px] font-semibold">
              Upload (UI only)
            </button>
          </div>
          <button className="mt-1 rounded-full bg-primary px-4 py-1.5 text-[11px] font-semibold text-primary-foreground">
            Submit reopen request (static)
          </button>
        </div>
      </section>
    </div>
  );
}

