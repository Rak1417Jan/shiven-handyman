export default function SubscriberPayoutSettingsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Payout Settings</h1>
          <p className="text-xs text-muted-foreground">
            Configure how and when you receive your earnings. Static UI only.
          </p>
        </div>
      </header>

      <section className="grid gap-4 rounded-xl border bg-card p-4 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Bank details</p>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Account holder name</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="Rajesh Kumar"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Bank name</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="e.g., HDFC Bank"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Account number</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="XXXXXXXXXXXX"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">IFSC code</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="HDFC0001234"
            />
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Payout preferences</p>
          <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
            <label className="flex items-center gap-2">
              <input type="radio" name="payout" defaultChecked />
              <span>Weekly payouts</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="payout" />
              <span>Monthly payouts</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="payout" />
              <span>Manual payouts</span>
            </label>
          </div>
          <p className="text-[11px] text-muted-foreground">
            Payment gateway fees and minimum payout thresholds can be configured later when
            backend integration is added.
          </p>
        </div>
      </section>
    </div>
  );
}

