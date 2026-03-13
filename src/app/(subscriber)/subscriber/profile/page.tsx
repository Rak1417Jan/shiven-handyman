export default function SubscriberBusinessProfilePage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">My Business Profile</h1>
          <p className="text-xs text-muted-foreground">
            Manage your handyman business details, contact info, and service areas. Static
            UI aligned with the blueprint.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Edit business profile
          </button>
          <button className="rounded-full bg-primary px-3 py-1.5 font-semibold text-primary-foreground">
            Save changes
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Preview public profile
          </button>
        </div>
      </header>

      {/* Photo & logo */}
      <section className="flex flex-wrap items-center gap-4 rounded-xl border bg-card px-4 py-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-muted text-base font-semibold">
            RK
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Rajesh Plumbing Services</p>
            <p className="text-[11px] text-muted-foreground">Master Plumber • Mumbai</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px]">
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Upload photo
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">
            Upload logo
          </button>
          <button className="rounded-full border px-3 py-1.5 font-semibold">Remove</button>
        </div>
      </section>

      {/* Business information */}
      <section className="grid gap-4 rounded-xl border bg-card p-4 text-xs md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Business information</p>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Business / Trade Name</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              defaultValue="Rajesh Plumbing Services"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Owner / Contact Person</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              defaultValue="Rajesh Kumar"
            />
          </div>
          <div className="grid gap-2 md:grid-cols-3">
            <div className="space-y-1">
              <label className="text-[11px] text-muted-foreground">GST Number (optional)</label>
              <input
                className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
                placeholder="27ABCDE1234F1Z5"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] text-muted-foreground">
                Business License Number
              </label>
              <input
                className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
                placeholder="PL-1234-2024"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] text-muted-foreground">
                Year of Establishment
              </label>
              <select className="w-full rounded-lg border bg-background px-3 py-2 text-xs">
                <option>2010</option>
                <option>2015</option>
                <option>2020</option>
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Contact &amp; service area</p>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Business Phone</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              defaultValue="+91 98765 43210"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Business Email</label>
            <input
              type="email"
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              defaultValue="rajesh.plumbing@example.com"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">
              Cities / Localities Served
            </label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="Andheri East, Bandra West, Goregaon..."
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">
              Maximum Travel Distance
            </label>
            <select className="w-full rounded-lg border bg-background px-3 py-2 text-xs">
              <option>10 km</option>
              <option>20 km</option>
              <option>50 km</option>
              <option>City-wide</option>
            </select>
          </div>
        </div>
      </section>

      {/* Registered office address */}
      <section className="space-y-3 rounded-xl border bg-card p-4 text-xs">
        <p className="text-sm font-semibold text-foreground">Registered office address</p>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Address Line 1</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="Flat/Shop no, building"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Address Line 2</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="Street, area"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Landmark</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="Near station, mall, etc."
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">City</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              defaultValue="Mumbai"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Pincode</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              defaultValue="400001"
            />
          </div>
        </div>
        <button className="mt-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold">
          Pin on map (UI only)
        </button>
      </section>

      {/* Work profile */}
      <section className="space-y-3 rounded-xl border bg-card p-4 text-xs">
        <p className="text-sm font-semibold text-foreground">Work profile &amp; services</p>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Primary category</label>
            <select className="w-full rounded-lg border bg-background px-3 py-2 text-xs">
              <option>Plumbing</option>
              <option>Electrical</option>
            </select>
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className="text-[11px] text-muted-foreground">Secondary categories</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="e.g., Electrical, Carpentry"
            />
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Years of experience</label>
            <select className="w-full rounded-lg border bg-background px-3 py-2 text-xs">
              <option>6–10 years</option>
              <option>3–5 years</option>
              <option>10+ years</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Total jobs completed</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              defaultValue="2,500+"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-muted-foreground">Specializations</label>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-xs outline-none"
              placeholder="Leakage expert, bathroom renovation..."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

