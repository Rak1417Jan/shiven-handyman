export default function AdminSettingsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="space-y-1">
        <h1 className="font-heading text-lg font-semibold">Platform Settings</h1>
        <p className="text-xs text-muted-foreground">
          High-level configuration knobs for the handyman platform. Static shell only.
        </p>
      </header>

      <section className="grid gap-4 rounded-xl border bg-card p-4 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">General</p>
          <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
            <label className="flex items-center justify-between">
              <span>Maintenance mode</span>
              <input type="checkbox" />
            </label>
            <label className="flex items-center justify-between">
              <span>Allow new handyman signups</span>
              <input type="checkbox" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span>Allow new customer signups</span>
              <input type="checkbox" defaultChecked />
            </label>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Commission &amp; fees</p>
          <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
            <label className="flex items-center justify-between">
              <span>Platform commission %</span>
              <input
                className="w-16 rounded border bg-card px-2 py-1 text-[11px] outline-none"
                defaultValue="20"
              />
            </label>
            <label className="flex items-center justify-between">
              <span>Subscription enabled</span>
              <input type="checkbox" defaultChecked />
            </label>
          </div>
        </div>
      </section>
    </div>
  );
}

