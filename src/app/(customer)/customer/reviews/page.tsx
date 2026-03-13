const REVIEWS = [
  {
    handyman: "Rajesh Kumar (Plumber)",
    service: "Tap/Faucet Repair",
    date: "15 Mar 2024",
    rating: "4.5",
    text: "Good work, fixed the tap quickly. Slightly expensive.",
    status: "Published"
  },
  {
    handyman: "Suresh Sharma (Electrician)",
    service: "Fan Installation",
    date: "10 Mar 2024",
    rating: "5.0",
    text: "Excellent work, very professional, on time.",
    status: "Published"
  },
  {
    handyman: "Prakash Mehta (Carpenter)",
    service: "Door Repair",
    date: "Pending",
    rating: "—",
    text: "",
    status: "Pending"
  }
];

export default function CustomerReviewsPage() {
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">My Reviews</h1>
          <p className="text-xs text-muted-foreground">
            See reviews you&apos;ve written and pending feedback for recent services.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <button className="rounded-full bg-primary px-3 py-1.5 font-semibold text-primary-foreground">
            Pending reviews
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Draft reviews
          </button>
        </div>
      </header>

      <section className="rounded-xl border bg-card p-4 text-xs">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
          <button className="rounded-full bg-primary px-3 py-1.5 font-semibold text-primary-foreground">
            All reviews
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Pending
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Drafts
          </button>
        </div>

        <div className="space-y-2">
          {REVIEWS.map((r) => (
            <div
              key={r.handyman + r.service}
              className="rounded-lg border bg-background px-3 py-2 text-[11px]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-foreground">{r.handyman}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {r.service} • {r.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">
                    {r.rating === "—" ? "Not rated" : `⭐ ${r.rating}`}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{r.status}</p>
                </div>
              </div>
              {r.text && (
                <p className="mt-1 text-[11px] text-muted-foreground">“{r.text}”</p>
              )}
              <div className="mt-2 flex flex-wrap gap-2">
                {r.status === "Pending" ? (
                  <>
                    <button className="rounded-full border px-3 py-1 text-[11px] font-semibold">
                      Write review
                    </button>
                    <button className="rounded-full border px-3 py-1 text-[11px] font-semibold">
                      Remind me later
                    </button>
                  </>
                ) : (
                  <>
                    <button className="rounded-full border px-3 py-1 text-[11px] font-semibold">
                      Edit
                    </button>
                    <button className="rounded-full border px-3 py-1 text-[11px] font-semibold">
                      Delete
                    </button>
                    <button className="rounded-full border px-3 py-1 text-[11px] font-semibold">
                      Share
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-lg bg-muted/40 px-3 py-2 text-[11px]">
          <p className="font-medium text-foreground">Stats</p>
          <p className="text-muted-foreground">
            Total reviews written: 12 • Average rating given: 4.7 • Helpful votes: 28
          </p>
        </div>
      </section>
    </div>
  );
}

