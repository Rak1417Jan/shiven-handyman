const AUDIT_ENTRIES = [
  {
    time: "2024-03-15 10:32",
    actor: "admin@handyman.com",
    action: "Updated commission rate",
    scope: "Platform settings"
  },
  {
    time: "2024-03-14 18:10",
    actor: "support@handyman.com",
    action: "Issued partial refund",
    scope: "Booking HM24031002"
  }
];

export default function SuperAdminAuditLogPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="space-y-1">
        <h1 className="font-heading text-lg font-semibold">Audit Log</h1>
        <p className="text-xs text-muted-foreground">
          View system, admin, and user actions for compliance. Static log view.
        </p>
      </header>

      <section className="rounded-xl border bg-card p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
          <input
            className="w-56 rounded-full border bg-background px-3 py-1.5 text-[11px] outline-none"
            placeholder="Search by actor, action..."
          />
          <select className="rounded-full border bg-background px-3 py-1.5">
            <option>All scopes</option>
            <option>Platform settings</option>
            <option>Bookings</option>
          </select>
        </div>

        <div className="grid grid-cols-[1.2fr,1.1fr,1.4fr,1.3fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
          <span>Time</span>
          <span>Actor</span>
          <span>Action</span>
          <span>Scope</span>
        </div>
        <div className="space-y-1">
          {AUDIT_ENTRIES.map((e) => (
            <div
              key={e.time + e.actor}
              className="grid grid-cols-[1.2fr,1.1fr,1.4fr,1.3fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span>{e.time}</span>
              <span>{e.actor}</span>
              <span className="font-medium text-foreground">{e.action}</span>
              <span>{e.scope}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

