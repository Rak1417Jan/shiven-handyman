const WEEKLY_SLOTS = [
  { day: "Monday", morning: "9AM-12PM", afternoon: "2PM-5PM", evening: "6PM-9PM", status: "Available" },
  { day: "Tuesday", morning: "9AM-12PM", afternoon: "2PM-5PM", evening: "6PM-9PM", status: "Available" },
  { day: "Wednesday", morning: "9AM-12PM", afternoon: "2PM-5PM", evening: "6PM-9PM", status: "Available" },
  { day: "Thursday", morning: "9AM-12PM", afternoon: "2PM-5PM", evening: "6PM-9PM", status: "Available" },
  { day: "Friday", morning: "9AM-12PM", afternoon: "2PM-5PM", evening: "6PM-9PM", status: "Available" },
  { day: "Saturday", morning: "10AM-2PM", afternoon: "3PM-7PM", evening: "—", status: "Available" },
  { day: "Sunday", morning: "—", afternoon: "—", evening: "—", status: "Unavailable" }
];

export default function SubscriberAvailabilityPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Availability Settings</h1>
          <p className="text-xs text-muted-foreground">
            Control your weekly schedule, emergency availability, and special dates. Static UI
            based on blueprint.
          </p>
        </div>
        <button className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground">
          Save availability
        </button>
      </header>

      <section className="space-y-3 rounded-xl border bg-card p-4">
        <p className="text-sm font-semibold text-foreground">Weekly schedule</p>
        <div className="grid grid-cols-[1fr,1fr,1fr,1fr,0.9fr] gap-2 border-b pb-2 text-[11px] text-muted-foreground">
          <span>Day</span>
          <span>Morning</span>
          <span>Afternoon</span>
          <span>Evening</span>
          <span>Status</span>
        </div>
        <div className="space-y-1">
          {WEEKLY_SLOTS.map((slot) => (
            <div
              key={slot.day}
              className="grid grid-cols-[1fr,1fr,1fr,1fr,0.9fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{slot.day}</span>
              <span>{slot.morning}</span>
              <span>{slot.afternoon}</span>
              <span>{slot.evening}</span>
              <span>{slot.status}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 rounded-xl border bg-card p-4 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Emergency service availability</p>
          <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
            <label className="flex items-center gap-2">
              <input type="radio" name="emergency" defaultChecked />
              <span>24/7</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="emergency" />
              <span>Limited hours</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="emergency" />
              <span>Not available</span>
            </label>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Special availability</p>
          <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
            <button className="rounded-full border px-3 py-1.5 font-semibold">
              Set holidays / block dates
            </button>
            <button className="mt-1 rounded-full border px-3 py-1.5 font-semibold">
              Set temporary unavailability
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

