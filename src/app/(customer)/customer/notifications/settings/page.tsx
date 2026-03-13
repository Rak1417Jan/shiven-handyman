export default function CustomerNotificationSettingsPage() {
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Notification Settings</h1>
          <p className="text-xs text-muted-foreground">
            Control which notifications you want to receive on push, email, and SMS. Static UI
            only.
          </p>
        </div>
      </header>

      <section className="grid gap-4 rounded-xl border bg-card p-4 text-xs md:grid-cols-3">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Push notifications</p>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Booking confirmations</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Handyman assignment updates</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Reminders (before service)</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Real-time tracking updates</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Payment receipts</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Promotional offers</span>
            <input type="checkbox" />
          </label>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Email notifications</p>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Booking confirmations</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Invoices &amp; receipts</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Weekly summary</span>
            <input type="checkbox" />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Promotional emails</span>
            <input type="checkbox" />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Newsletter</span>
            <input type="checkbox" />
          </label>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">SMS notifications</p>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Booking confirmations</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Handyman arrival alerts</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Emergency updates</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
            <span className="text-[11px]">Promotional SMS</span>
            <input type="checkbox" />
          </label>
        </div>
      </section>

      <section className="rounded-xl border bg-card px-4 py-3 text-xs">
        <p className="text-[11px] text-muted-foreground">
          For handymen, there will be additional notification preferences under their dashboard
          (new booking requests, customer messages, cancellations, payments, reviews, etc.).
        </p>
      </section>
    </div>
  );
}

