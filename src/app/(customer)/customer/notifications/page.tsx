const OPEN_NOTIFICATIONS = [
  {
    title: "Your booking #HM240315 is pending handyman confirmation",
    time: "5 min ago",
    status: "Unread"
  },
  {
    title: "Handyman assigned for your service",
    time: "2 hours ago",
    status: "Read"
  },
  {
    title: "Reminder: Service at 4:00 PM today",
    time: "3 hours ago",
    status: "Read"
  }
];

const SERVICE_UPDATES = [
  {
    title: "Rajesh is on his way! ETA: 15 minutes",
    time: "10 min ago"
  },
  {
    title: "Service completed successfully",
    time: "Yesterday"
  },
  {
    title: "Payment receipt generated",
    time: "Yesterday"
  }
];

const OFFERS = [
  {
    title: "Special offer: 20% off on plumbing this week",
    time: "1 day ago"
  },
  {
    title: "Refer a friend and earn ₹200 credit",
    time: "2 days ago"
  }
];

export default function CustomerNotificationsPage() {
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Notifications</h1>
          <p className="text-xs text-muted-foreground">
            View updates about your bookings, services, and offers. Static UI only.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Mark all as read
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Notification settings
          </button>
        </div>
      </header>

      <section className="rounded-xl border bg-card p-4 text-xs">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
          <button className="rounded-full bg-primary px-3 py-1.5 font-semibold text-primary-foreground">
            All
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Unread</button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Open / Pending
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Updates</button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Offers</button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 rounded-lg bg-muted/40 p-3">
            <p className="text-sm font-semibold text-foreground">Open / Pending services</p>
            {OPEN_NOTIFICATIONS.map((n) => (
              <div
                key={n.title}
                className="flex items-center justify-between rounded-lg bg-card px-3 py-2 text-[11px]"
              >
                <div>
                  <p className="font-medium text-foreground">{n.title}</p>
                  <p className="text-[11px] text-muted-foreground">{n.time}</p>
                </div>
                <button className="rounded-full border px-2 py-0.5 text-[11px]">
                  View
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-2 rounded-lg bg-muted/40 p-3">
            <p className="text-sm font-semibold text-foreground">Service updates</p>
            {SERVICE_UPDATES.map((n) => (
              <div
                key={n.title}
                className="flex items-center justify-between rounded-lg bg-card px-3 py-2 text-[11px]"
              >
                <div>
                  <p className="font-medium text-foreground">{n.title}</p>
                  <p className="text-[11px] text-muted-foreground">{n.time}</p>
                </div>
                <button className="rounded-full border px-2 py-0.5 text-[11px]">
                  View
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-lg bg-muted/40 p-3 text-xs">
          <p className="text-sm font-semibold text-foreground">Promotional offers</p>
          <div className="mt-2 space-y-2">
            {OFFERS.map((n) => (
              <div
                key={n.title}
                className="flex items-center justify-between rounded-lg bg-card px-3 py-2 text-[11px]"
              >
                <div>
                  <p className="font-medium text-foreground">{n.title}</p>
                  <p className="text-[11px] text-muted-foreground">{n.time}</p>
                </div>
                <button className="rounded-full border px-2 py-0.5 text-[11px]">
                  View offer
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

