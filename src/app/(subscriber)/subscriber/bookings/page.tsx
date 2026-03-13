const BOOKINGS = [
  {
    id: "HM24031501",
    customer: "Ankit Kumar",
    service: "Tap/Faucet Repair",
    time: "18 Mar, 4:00 PM",
    status: "Awaiting confirmation",
    amount: "₹600 - ₹1,100"
  },
  {
    id: "HM24031002",
    customer: "Priya S.",
    service: "Leakage Detection",
    time: "12 Mar, 11:00 AM",
    status: "Completed",
    amount: "₹900"
  }
];

export default function SubscriberBookingsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Bookings</h1>
          <p className="text-xs text-muted-foreground">
            View upcoming and past bookings assigned to you. Static list based on blueprint.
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

        <div className="grid grid-cols-[1.1fr,1.2fr,1.4fr,1.1fr,1fr,1.1fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
          <span>Booking ID</span>
          <span>Customer</span>
          <span>Service</span>
          <span>Date / Time</span>
          <span>Status</span>
          <span>Amount</span>
        </div>
        <div className="space-y-1">
          {BOOKINGS.map((b) => (
            <div
              key={b.id}
              className="grid grid-cols-[1.1fr,1.2fr,1.4fr,1.1fr,1fr,1.1fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{b.id}</span>
              <span>{b.customer}</span>
              <span>{b.service}</span>
              <span>{b.time}</span>
              <span>{b.status}</span>
              <span>{b.amount}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

