export default function LeaveReviewPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header className="space-y-1">
        <p className="text-[11px] text-muted-foreground">
          Home &gt; Service History &gt; HM240310 &gt; Leave Review
        </p>
        <h1 className="font-heading text-lg font-semibold">Rate your service</h1>
        <p className="text-xs text-muted-foreground">
          Share your experience to help other customers and improve service quality. Static UI
          only.
        </p>
      </header>

      <section className="space-y-3 rounded-xl border bg-card p-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-foreground">
              Booking ID: HM240310 (sample)
            </p>
            <p className="text-[11px] text-muted-foreground">
              Service: Tap/Faucet Repair • Handyman: Rajesh Kumar • 15 March 2024, 4:00 PM •
              Amount: ₹500
            </p>
          </div>
          <span className="rounded-full bg-muted px-3 py-1 text-[11px] text-muted-foreground">
            Status: Completed
          </span>
        </div>
      </section>

      <section className="space-y-4 rounded-xl border bg-card p-4 text-xs">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground">Overall rating</p>
          <p className="text-[11px] text-muted-foreground">
            Static star rating placeholder – ⭐⭐⭐⭐⭐.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {["Quality of Work", "Punctuality", "Professionalism", "Value for Money", "Communication", "Cleanliness"].map(
            (aspect) => (
              <div key={aspect} className="space-y-1">
                <p className="text-[11px] text-muted-foreground">{aspect}</p>
                <p className="text-[11px]">⭐⭐⭐⭐⭐</p>
              </div>
            )
          )}
        </div>

        <div className="space-y-2">
          <label className="text-[11px] text-muted-foreground">Review title</label>
          <input
            className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
            placeholder="Great service, fixed the issue quickly"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[11px] text-muted-foreground">Detailed review</label>
          <textarea
            className="min-h-[100px] w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
            placeholder="Describe your experience in detail..."
          />
          <p className="text-[11px] text-muted-foreground">0 / 500 characters</p>
        </div>

        <div className="space-y-2">
          <label className="text-[11px] text-muted-foreground">Photos / video (optional)</label>
          <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
            <p className="text-muted-foreground">
              Upload up to 5 photos or 1 short video (30 seconds) of the completed work.
            </p>
            <button className="mt-1 rounded-full border px-3 py-1.5 text-[11px] font-semibold">
              Upload (UI only)
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
            <p className="font-medium text-foreground">Would you recommend this handyman?</p>
            <div className="mt-1 flex gap-2">
              <button className="rounded-full border px-3 py-1">Yes</button>
              <button className="rounded-full border px-3 py-1">No</button>
            </div>
          </div>
          <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
            <p className="font-medium text-foreground">Would you use this service again?</p>
            <div className="mt-1 flex gap-2">
              <button className="rounded-full border px-3 py-1">Yes</button>
              <button className="rounded-full border px-3 py-1">Maybe</button>
              <button className="rounded-full border px-3 py-1">No</button>
            </div>
          </div>
        </div>

        <div className="space-y-1 rounded-lg border bg-background px-3 py-2 text-[11px]">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            <span>Post review anonymously (your name will not be displayed).</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
          <button className="rounded-full bg-primary px-4 py-1.5 font-semibold text-primary-foreground">
            Submit review (static)
          </button>
          <button className="rounded-full border px-4 py-1.5 font-semibold">
            Skip for now
          </button>
          <button className="rounded-full border px-4 py-1.5 font-semibold">Cancel</button>
        </div>
      </section>
    </div>
  );
}

