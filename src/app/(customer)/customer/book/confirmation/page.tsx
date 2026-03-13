export default function BookingConfirmationPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-xl border bg-card px-4 py-5 text-xs md:px-6 md:py-6">
        <p className="text-2xl">✅</p>
        <h1 className="mt-2 font-heading text-lg font-semibold">
          Booking Confirmed! (static preview)
        </h1>
        <p className="mt-1 text-xs text-muted-foreground">
          This page mirrors the confirmation layout from the blueprint and is ready for real
          booking data later.
        </p>
        <div className="mt-3 grid gap-3 text-xs md:grid-cols-2">
          <div className="space-y-1 rounded-lg bg-muted/60 px-3 py-2">
            <div className="flex justify-between">
              <span className="text-[11px] text-muted-foreground">Booking ID</span>
              <span className="font-medium">HM24031501</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[11px] text-muted-foreground">Date</span>
              <span className="font-medium">18 March 2024</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[11px] text-muted-foreground">Time</span>
              <span className="font-medium">4:00 PM</span>
            </div>
          </div>
          <div className="space-y-1 rounded-lg bg-muted/60 px-3 py-2">
            <div className="flex justify-between">
              <span className="text-[11px] text-muted-foreground">Status</span>
              <span className="font-medium">Awaiting handyman confirmation</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[11px] text-muted-foreground">Payment method</span>
              <span className="font-medium">Digital wallet (pay after service)</span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.4fr,0.9fr]">
        <div className="space-y-3 rounded-xl border bg-card p-4 text-xs">
          <h2 className="text-sm font-semibold text-foreground">Booking details</h2>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="space-y-1 rounded-lg bg-muted/60 px-3 py-2">
              <p className="text-[11px] text-muted-foreground">Service</p>
              <p className="text-sm font-medium text-foreground">Tap/Faucet Repair</p>
              <p className="text-[11px] text-muted-foreground">
                Estimated time: 30–60 minutes
              </p>
            </div>
            <div className="space-y-1 rounded-lg bg-muted/60 px-3 py-2">
              <p className="text-[11px] text-muted-foreground">Handyman</p>
              <p className="text-sm font-medium text-foreground">Rajesh Kumar</p>
              <p className="text-[11px] text-muted-foreground">
                Master Plumber • ⭐ 4.9 (245 jobs)
              </p>
            </div>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="space-y-1 rounded-lg bg-muted/60 px-3 py-2">
              <p className="text-[11px] text-muted-foreground">Location</p>
              <p className="text-sm font-medium text-foreground">
                123, Green Park, Andheri East, Mumbai
              </p>
            </div>
            <div className="space-y-1 rounded-lg bg-muted/60 px-3 py-2">
              <p className="text-[11px] text-muted-foreground">Estimated cost</p>
              <p className="text-sm font-medium text-foreground">₹600 - ₹1,100</p>
              <p className="text-[11px] text-muted-foreground">
                Final amount depends on actual work and materials.
              </p>
            </div>
          </div>
        </div>

        <aside className="space-y-3 rounded-xl border bg-card p-4 text-xs">
          <h2 className="text-sm font-semibold text-foreground">Next steps</h2>
          <ol className="space-y-1 text-[11px] text-muted-foreground">
            <li>1. Handyman will confirm within 30 minutes.</li>
            <li>2. You&apos;ll get a reminder 2 hours before service.</li>
            <li>3. Track handyman location on service day.</li>
            <li>4. Pay securely after completion.</li>
          </ol>
          <div className="space-y-2 pt-2">
            <button className="w-full rounded-full bg-secondary px-4 py-1.5 text-[11px] font-semibold text-secondary-foreground">
              Track booking (UI only)
            </button>
            <button className="w-full rounded-full border px-4 py-1.5 text-[11px] font-semibold">
              View booking details
            </button>
            <button className="w-full rounded-full border px-4 py-1.5 text-[11px] font-semibold">
              Add to calendar
            </button>
            <button className="w-full rounded-full border px-4 py-1.5 text-[11px] font-semibold">
              Message handyman
            </button>
          </div>
        </aside>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.4fr,0.9fr]">
        <div className="space-y-2 rounded-xl border bg-card p-4 text-xs">
          <h2 className="text-sm font-semibold text-foreground">Share &amp; refer</h2>
          <p className="text-[11px] text-muted-foreground">
            Share this booking or invite friends and family to the platform.
          </p>
          <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
            <button className="rounded-full border px-3 py-1.5">Share on WhatsApp</button>
            <button className="rounded-full border px-3 py-1.5">Share on Facebook</button>
            <button className="rounded-full border px-3 py-1.5">Copy link</button>
          </div>
        </div>
        <div className="space-y-2 rounded-xl border bg-card p-4 text-xs">
          <h2 className="text-sm font-semibold text-foreground">Go back to home</h2>
          <p className="text-[11px] text-muted-foreground">
            Explore more services, view open requests, or manage your profile.
          </p>
          <button className="mt-2 w-full rounded-full border px-4 py-1.5 text-[11px] font-semibold">
            Back to customer home
          </button>
        </div>
      </section>
    </div>
  );
}

