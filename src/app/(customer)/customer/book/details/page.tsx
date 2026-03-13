const TIME_SLOTS = [
  "9:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "2:00 PM - 3:00 PM",
  "3:00 PM - 4:00 PM",
  "4:00 PM - 5:00 PM",
  "6:00 PM - 7:00 PM",
  "7:00 PM - 8:00 PM"
];

const PRICE_SUMMARY = {
  service: "₹400 - ₹600",
  material: "₹200 - ₹500",
  travel: "Free (within 5 km)",
  total: "₹600 - ₹1,100",
  gstNote: "18% GST on service charge (estimate)"
};

export default function BookingDetailsPage() {
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-muted-foreground">Step 3 of 3</p>
          <h1 className="font-heading text-lg font-semibold">Booking Details</h1>
          <p className="text-xs text-muted-foreground">
            Confirm your time, address, and issue details before booking.
          </p>
        </div>
        <div className="rounded-full bg-muted px-3 py-1 text-xs">
          <span className="font-medium">Progress:</span> Service ✓ → Handyman ✓ → Details
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-[1.4fr,0.9fr]">
        <div className="space-y-4 rounded-xl border bg-card p-4 text-xs">
          <div className="rounded-lg bg-muted/60 px-3 py-2">
            <p className="text-[11px] text-muted-foreground">Summary</p>
            <p className="text-sm font-semibold text-foreground">
              Tap/Faucet Repair with Rajesh Kumar
            </p>
            <p className="text-[11px] text-muted-foreground">
              Master Plumber • ⭐ 4.9 (245 jobs) • Estimate: ₹400 - ₹600
            </p>
            <div className="mt-2 flex gap-2 text-[11px]">
              <button className="rounded-full border px-2 py-0.5">Change service</button>
              <button className="rounded-full border px-2 py-0.5">
                Change handyman
              </button>
            </div>
          </div>

          {/* Date & time (static) */}
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">Date &amp; Time</p>
            <div className="grid gap-2 md:grid-cols-[0.9fr,1.1fr]">
              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">Select date</label>
                <div className="flex items-center justify-between rounded-lg border bg-background px-3 py-2 text-[11px]">
                  <span>18 March 2024 (sample)</span>
                  <span className="rounded-full bg-muted px-2 py-0.5">Date picker (UI only)</span>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">
                  Available time slots
                </label>
                <div className="grid grid-cols-2 gap-1">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      className="rounded-lg border bg-background px-2 py-1 text-[11px]"
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">Address</p>
            <div className="space-y-2 rounded-lg border bg-background px-3 py-2">
              <label className="flex items-center gap-2 text-[11px]">
                <input type="radio" name="address" defaultChecked />
                <span>
                  <span className="font-medium">Home:</span> 123, Green Park, Andheri East,
                  Mumbai
                </span>
              </label>
              <label className="flex items-center gap-2 text-[11px]">
                <input type="radio" name="address" />
                <span>
                  <span className="font-medium">Workplace:</span> 456, Business Hub, Bandra
                  West, Mumbai
                </span>
              </label>
              <label className="flex items-center gap-2 text-[11px]">
                <input type="radio" name="address" />
                <span>
                  <span className="font-medium">Other:</span> Enter new address (UI only)
                </span>
              </label>
              <button className="mt-1 text-[11px] font-semibold text-primary">
                + Add new address
              </button>
            </div>
          </div>

          {/* Issue details */}
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">
                Describe the problem
              </label>
              <textarea
                className="min-h-[90px] w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
                placeholder="Kitchen tap is leaking from base. Need replacement if required."
              />
              <p className="text-[11px] text-muted-foreground">0 / 500 characters</p>
              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">
                  Any special instructions?
                </label>
                <textarea
                  className="min-h-[70px] w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
                  placeholder="Gate code, parking instructions, call before coming, etc."
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">
                Photos of the issue (optional)
              </label>
              <div className="flex flex-col gap-2 rounded-lg border bg-background px-3 py-2 text-[11px]">
                <p className="text-muted-foreground">
                  Upload up to 5 photos to help the handyman understand the problem better.
                </p>
                <button className="w-fit rounded-full border px-3 py-1.5 text-[11px] font-semibold">
                  Upload images (UI only)
                </button>
                <p className="text-muted-foreground">No files selected.</p>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-foreground">
                  Material requirements
                </label>
                <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="materials" defaultChecked />
                    <span>
                      Handyman will bring materials{" "}
                      <span className="text-muted-foreground">(cost added to bill)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="materials" />
                    <span>I will arrange materials</span>
                  </label>
                  <p className="mt-1 text-muted-foreground">
                    Material estimate: ₹200 - ₹500 (final amount may vary).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment & terms (UI only) */}
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-foreground">Payment method</p>
              <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
                <label className="flex items-center gap-2">
                  <input type="radio" name="payment" defaultChecked />
                  <span>Digital Wallet (Balance: ₹1,200)</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="payment" />
                  <span>UPI / Cards / Net Banking</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="payment" />
                  <span>Cash on Service</span>
                </label>
              </div>
              <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
                <p className="font-medium text-foreground">Pay now or later</p>
                <label className="flex items-center gap-2">
                  <input type="radio" name="paytime" defaultChecked />
                  <span>Pay after service completion</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="paytime" />
                  <span>Pay partial amount now (₹200 booking fee)</span>
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-foreground">Terms</p>
              <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
                <label className="flex items-start gap-2">
                  <input type="checkbox" className="mt-0.5" />
                  <span>
                    I agree to the <span className="font-medium">Terms of Service</span> and{" "}
                    <span className="font-medium">Cancellation Policy</span>.
                  </span>
                </label>
                <label className="flex items-start gap-2">
                  <input type="checkbox" className="mt-0.5" />
                  <span>I confirm that the details provided are accurate.</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Price summary */}
        <aside className="space-y-3 rounded-xl border bg-card p-4 text-xs">
          <h2 className="text-sm font-semibold text-foreground">Price Summary</h2>
          <div className="space-y-1 rounded-lg bg-muted/60 px-3 py-2">
            <div className="flex justify-between">
              <span>Service charge</span>
              <span className="font-medium">{PRICE_SUMMARY.service}</span>
            </div>
            <div className="flex justify-between">
              <span>Material estimate</span>
              <span className="font-medium">{PRICE_SUMMARY.material}</span>
            </div>
            <div className="flex justify-between">
              <span>Travel charge</span>
              <span className="font-medium">{PRICE_SUMMARY.travel}</span>
            </div>
          </div>
          <div className="space-y-1 rounded-lg bg-muted/40 px-3 py-2">
            <div className="flex justify-between">
              <span>Estimated total</span>
              <span className="font-semibold">{PRICE_SUMMARY.total}</span>
            </div>
            <p className="text-[11px] text-muted-foreground">{PRICE_SUMMARY.gstNote}</p>
            <p className="text-[11px] text-muted-foreground">
              Final price may vary based on actual work and materials used. Handyman will
              confirm on site.
            </p>
          </div>
          <button className="mt-2 w-full rounded-full bg-secondary px-4 py-1.5 text-[11px] font-semibold text-secondary-foreground">
            Confirm booking (static)
          </button>
          <button className="w-full rounded-full border px-4 py-1.5 text-[11px] font-semibold">
            Save as draft (static)
          </button>
        </aside>
      </section>
    </div>
  );
}

