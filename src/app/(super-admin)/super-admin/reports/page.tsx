export default function SuperAdminReportsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="space-y-1">
        <h1 className="font-heading text-lg font-semibold">Global Reports</h1>
        <p className="text-xs text-muted-foreground">
          Deep-dive analytics across revenue, profit, marketing ROI, and tiers. Static shell
          for future data wiring.
        </p>
      </header>

      <section className="grid gap-3 rounded-xl border bg-card p-4 md:grid-cols-3">
        <div>
          <p className="text-[11px] text-muted-foreground">Gross platform revenue</p>
          <p className="mt-1 text-lg font-semibold">₹42.5L</p>
        </div>
        <div>
          <p className="text-[11px] text-muted-foreground">Net profit</p>
          <p className="mt-1 text-lg font-semibold">₹18.2L</p>
        </div>
        <div>
          <p className="text-[11px] text-muted-foreground">Profit margin</p>
          <p className="mt-1 text-lg font-semibold">42.8%</p>
        </div>
      </section>

      <section className="space-y-2 rounded-xl border bg-card p-4">
        <p className="text-sm font-semibold text-foreground">Financial summary</p>
        <div className="grid grid-cols-[1.3fr,0.9fr,0.7fr] gap-2 border-b pb-1 text-[11px] text-muted-foreground">
          <span>Revenue source</span>
          <span>Amount</span>
          <span>% of total</span>
        </div>
        <div className="space-y-1">
          <div className="grid grid-cols-[1.3fr,0.9fr,0.7fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]">
            <span className="font-medium text-foreground">Platform commission</span>
            <span>₹8.5L</span>
            <span>20%</span>
          </div>
          <div className="grid grid-cols-[1.3fr,0.9fr,0.7fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]">
            <span className="font-medium text-foreground">Subscription fees</span>
            <span>₹12L</span>
            <span>28%</span>
          </div>
        </div>
      </section>
    </div>
  );
}

