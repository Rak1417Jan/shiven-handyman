import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/layout/SectionHeader";

const QUICK_CATEGORIES = [
  { icon: "🔧", label: "Plumbing" },
  { icon: "⚡", label: "Electrical" },
  { icon: "🪚", label: "Carpentry" },
  { icon: "🎨", label: "Painting" },
  { icon: "🔌", label: "Appliance Repair" },
  { icon: "🧹", label: "Cleaning" },
  { icon: "📦", label: "Moving" },
  { icon: "🐜", label: "Pest Control" },
  { icon: "🌿", label: "Gardening" },
  { icon: "🔍", label: "Inspection" }
];

const OPEN_SERVICES = [
  {
    service: "Tap Repair",
    handyman: "Rajesh (Plumber)",
    status: "Pending Acceptance",
    time: "Today, 4 PM"
  },
  {
    service: "Fan Installation",
    handyman: "—",
    status: "Searching for handyman",
    time: "Tomorrow, 10 AM"
  },
  {
    service: "Leakage Check",
    handyman: "Suresh",
    status: "Confirmed",
    time: "18 Mar, 2 PM"
  }
];

const RECOMMENDED_HANDYMEN = [
  {
    name: "Rajesh Kumar",
    role: "Master Plumber",
    rating: "4.9",
    jobs: 245,
    distance: "2.5 km",
    price: "₹500 - ₹800"
  },
  {
    name: "Suresh Sharma",
    role: "Electrician",
    rating: "4.8",
    jobs: 187,
    distance: "3.8 km",
    price: "₹600 - ₹1,000"
  },
  {
    name: "Prakash Mehta",
    role: "Carpenter",
    rating: "4.9",
    jobs: 312,
    distance: "4.2 km",
    price: "₹700 - ₹1,200"
  }
];

const DEALS = [
  {
    title: "First Booking",
    discount: "20% off",
    validity: "Limited time",
    code: "FIRST20"
  },
  {
    title: "Plumbing Service",
    discount: "15% off",
    validity: "This week",
    code: "PLUMB15"
  },
  {
    title: "Refer & Earn",
    discount: "₹200 credit",
    validity: "Ongoing",
    code: "REFER200"
  }
];

const RECENT_SERVICES = [
  {
    date: "15 Mar",
    service: "Tap Repair",
    handyman: "Rajesh",
    amount: "₹500",
    status: "Completed"
  },
  {
    date: "10 Mar",
    service: "Fan Installation",
    handyman: "Suresh",
    amount: "₹800",
    status: "Completed"
  }
];

export default function CustomerHomePage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-xl font-semibold">Good morning, Ankit!</h1>
          <p className="text-sm text-muted-foreground">
            📍 Serving in: <span className="font-medium">Mumbai</span>{" "}
            <Button
              variant="ghost"
              size="sm"
              className="px-0 text-xs text-primary hover:bg-transparent"
            >
              Change
            </Button>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            It&apos;s getting warm — consider servicing your AC before the rush.
          </p>
        </div>
        <Card className="px-4 py-3 text-xs text-muted-foreground">
          <p className="font-medium text-foreground">Quick stats</p>
          <p>Next booking: Today, 4 PM (Tap Repair)</p>
          <p>Total spent this month: ₹1,750</p>
        </Card>
      </section>

      {/* Quick categories */}
      <section>
        <SectionHeader title="What do you need help with?" />
        <div className="flex gap-3 overflow-x-auto pb-2">
          {QUICK_CATEGORIES.map((item) => (
            <button
              key={item.label}
              className="flex min-w-[120px] flex-col items-start gap-1 rounded-xl border bg-card px-3 py-2 text-left text-xs"
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
              <span className="text-[11px] text-primary">Book</span>
            </button>
          ))}
        </div>
      </section>

      {/* Open services */}
      <section className="grid gap-4 md:grid-cols-[1.4fr,1fr]">
        <Card>
          <SectionHeader
            title="Your Open Services"
            actions={
              <Button variant="ghost" size="sm" className="text-xs text-primary">
                View all
              </Button>
            }
          />
          <div className="space-y-2 text-xs">
            <div className="grid grid-cols-[1.2fr,1fr,1fr,1fr] gap-2 text-[11px] text-muted-foreground">
              <span>Service</span>
              <span>Handyman</span>
              <span>Status</span>
              <span>Scheduled</span>
            </div>
            {OPEN_SERVICES.map((row) => (
              <div
                key={row.service + row.time}
                className="grid grid-cols-[1.2fr,1fr,1fr,1fr] items-center gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
              >
                <span className="font-medium text-foreground">{row.service}</span>
                <span>{row.handyman}</span>
                <span>{row.status}</span>
                <span>{row.time}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Recommended handymen */}
        <Card>
          <SectionHeader
            title="Top rated near you"
            actions={
              <Button variant="ghost" size="sm" className="text-xs text-primary">
                View all
              </Button>
            }
          />
          <div className="space-y-3 text-xs">
            {RECOMMENDED_HANDYMEN.map((pro) => (
              <div
                key={pro.name}
                className="flex items-start justify-between gap-2 rounded-lg bg-muted/60 px-3 py-2"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{pro.name}</p>
                  <p className="text-[11px] text-muted-foreground">{pro.role}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    ⭐ {pro.rating} ({pro.jobs} jobs) • {pro.distance} • {pro.price}
                  </p>
                </div>
                <button className="rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground">
                  Book now
                </button>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Deals and recent services */}
      <section className="grid gap-4 md:grid-cols-[1.1fr,0.9fr]">
        <Card>
          <h2 className="mb-3 text-sm font-semibold">Today&apos;s deals</h2>
          <div className="space-y-2 text-xs">
            {DEALS.map((deal) => (
              <div
                key={deal.title}
                className="flex items-center justify-between gap-2 rounded-lg bg-muted/60 px-3 py-2"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{deal.title}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {deal.discount} • {deal.validity}
                  </p>
                </div>
                <div className="text-right text-[11px]">
                  <p className="font-mono text-primary">{deal.code}</p>
                  <button className="mt-1 rounded-full border px-2 py-0.5 text-[11px]">
                    Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="mb-3 text-sm font-semibold">Recent services</h2>
          <div className="space-y-2 text-xs">
            {RECENT_SERVICES.map((item) => (
              <div
                key={item.date + item.service}
                className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2"
              >
                <div>
                  <p className="text-[11px] text-muted-foreground">{item.date}</p>
                  <p className="text-sm font-medium text-foreground">{item.service}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {item.handyman} • {item.amount}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1 text-[11px]">
                  <span>{item.status}</span>
                  <div className="flex gap-1">
                    <button className="rounded-full border px-2 py-0.5">Review</button>
                    <button className="rounded-full border px-2 py-0.5">Book again</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Emergency banner */}
      <section className="rounded-xl border border-destructive/40 bg-destructive/5 px-4 py-3 text-xs text-destructive">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-medium">
            Need urgent help? 24/7 emergency handyman support is available in select areas.
          </p>
          <div className="flex gap-2">
            <button className="rounded-full bg-destructive px-3 py-1.5 text-[11px] font-semibold text-white">
              Call now
            </button>
            <button className="rounded-full border border-destructive px-3 py-1.5 text-[11px] font-semibold">
              Book emergency slot
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

