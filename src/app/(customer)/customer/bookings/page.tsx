const BOOKINGS = [
  {
    id: "HM24031501",
    date: "18 Mar 2024",
    service: "Tap/Faucet Repair",
    handyman: "Rajesh Kumar",
    amount: "₹600 - ₹1,100",
    status: "Awaiting handyman confirmation"
  },
  {
    id: "HM24031002",
    date: "15 Mar 2024",
    service: "Fan Installation",
    handyman: "Suresh Sharma",
    amount: "₹800",
    status: "Completed"
  }
];

export default function CustomerBookingsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">My Bookings</h1>
          <p className="text-xs text-muted-foreground">
            View and manage all your upcoming and past handyman bookings.
          </p>
        </div>
      </header>

      <section className="rounded-xl border bg-card p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
          <button className="rounded-full bg-primary px-3 py-1.5 font-semibold text-primary-foreground">
            All
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Upcoming
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Completed
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Cancelled
          </button>
        </div>

        <div className="grid grid-cols-[1.2fr,1.1fr,1.6fr,1.2fr,1.1fr,1fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
          <span>Booking ID</span>
          <span>Date</span>
          <span>Service</span>
          <span>Handyman</span>
          <span>Amount</span>
          <span>Status</span>
        </div>
        <div className="space-y-1">
          {BOOKINGS.map((b) => (
            <div
              key={b.id}
              className="grid grid-cols-[1.2fr,1.1fr,1.6fr,1.2fr,1.1fr,1fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{b.id}</span>
              <span>{b.date}</span>
              <span>{b.service}</span>
              <span>{b.handyman}</span>
              <span>{b.amount}</span>
              <span>{b.status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

