export default function CustomerProfilePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">My Personal Profile</h1>
          <p className="text-xs text-muted-foreground">
            Manage your basic details, contact information, and saved addresses. This UI is
            static and ready for real data later.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <button className="rounded-full border px-3 py-1.5 font-semibold">Edit profile</button>
          <button className="rounded-full bg-primary px-3 py-1.5 font-semibold text-primary-foreground">
            Save changes
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Cancel</button>
        </div>
      </header>

      {/* Profile photo */}
      <section className="flex flex-wrap items-center gap-4 rounded-xl border bg-card px-4 py-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-muted text-base font-semibold">
            AK
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Ankit Kumar</p>
            <p className="text-[11px] text-muted-foreground">Customer account</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px]">
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Change photo
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Remove</button>
        </div>
      </section>

      {/* Personal info */}
      <section className="grid gap-4 rounded-xl border bg-card p-4 text-xs md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Personal information</p>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Full Name</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              defaultValue="Ankit Kumar"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Primary Mobile Number</label>
            <div className="flex gap-2">
              <span className="flex items-center rounded-lg border bg-muted px-2 text-[11px]">
                +91
              </span>
              <input
                className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
                defaultValue="98765 43210"
              />
            </div>
            <p className="text-[11px] text-success">Verified ✓</p>
            <div className="flex gap-2">
              <button className="rounded-full border px-2 py-1 text-[11px]">Change</button>
              <button className="rounded-full border px-2 py-1 text-[11px]">
                Verify again
              </button>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">
              Alternate Mobile Number (optional)
            </label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="Add alternate contact"
            />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Contact &amp; settings</p>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Email Address</label>
            <input
              type="email"
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              defaultValue="ankit@example.com"
            />
            <p className="text-[11px] text-success">Verified ✓</p>
            <div className="flex gap-2">
              <button className="rounded-full border px-2 py-1 text-[11px]">Change</button>
              <button className="rounded-full border px-2 py-1 text-[11px]">
                Verify again
              </button>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Language preference</label>
            <select className="w-full rounded-lg border bg-background px-3 py-2 text-xs">
              <option>English</option>
              <option>Hindi</option>
              <option>Marathi</option>
            </select>
          </div>
          <div className="space-y-1">
            <p className="text-[11px] text-muted-foreground">Account settings</p>
            <div className="flex flex-wrap gap-2">
              <button className="rounded-full border px-3 py-1.5 text-[11px]">
                Notification settings
              </button>
              <button className="rounded-full border px-3 py-1.5 text-[11px]">
                Privacy settings
              </button>
              <button className="rounded-full border border-destructive px-3 py-1.5 text-[11px] text-destructive">
                Delete account
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Saved addresses */}
      <section className="space-y-3 rounded-xl border bg-card p-4 text-xs">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-foreground">Saved addresses</p>
          <button className="rounded-full border px-3 py-1.5 text-[11px] font-semibold">
            + Add new address
          </button>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2 rounded-lg border bg-background px-3 py-3">
            <p className="text-[11px] font-semibold">
              🏠 Home <span className="ml-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">Default</span>
            </p>
            <p className="text-[11px] text-muted-foreground">
              123, Green Park
              <br />
              Andheri East
              <br />
              Landmark: Near City Mall
              <br />
              Mumbai – 400001
            </p>
            <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
              <button className="rounded-full border px-2 py-1">Edit</button>
              <button className="rounded-full border px-2 py-1">
                Set as default
              </button>
              <button className="rounded-full border px-2 py-1">Delete</button>
            </div>
          </div>
          <div className="space-y-2 rounded-lg border bg-background px-3 py-3">
            <p className="text-[11px] font-semibold">💼 Workplace</p>
            <p className="text-[11px] text-muted-foreground">
              456, Business Hub
              <br />
              Bandra West
              <br />
              Landmark: Opp. Station
              <br />
              Mumbai – 400050
            </p>
            <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
              <button className="rounded-full border px-2 py-1">Edit</button>
              <button className="rounded-full border px-2 py-1">Delete</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

