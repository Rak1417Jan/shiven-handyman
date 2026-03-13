import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/layout/SectionHeader";
const SUMMARY_CARDS = [
  { label: "Jobs this month", value: "32", sub: "+8 vs last month" },
  { label: "Total earnings", value: "₹24,500", sub: "Avg ₹766 / job" },
  { label: "Completion rate", value: "97%", sub: "0 no-shows" },
  { label: "Avg rating", value: "4.9★", sub: "245 reviews" }
];

const UPCOMING_JOBS = [
  {
    id: "REQ001",
    customer: "Amit P.",
    service: "Pipe Replacement",
    time: "Today, 2 PM",
    location: "Andheri East",
    status: "On the way"
  },
  {
    id: "REQ002",
    customer: "Sunita R.",
    service: "Fan Installation",
    time: "Today, 5 PM",
    location: "Bandra West",
    status: "Scheduled"
  },
  {
    id: "REQ003",
    customer: "Vikram M.",
    service: "Geyser Install",
    time: "Tomorrow, 11 AM",
    location: "Goregaon",
    status: "New request"
  }
];

const CATEGORY_JOBS = [
  { label: "Plumbing repairs", jobs: 15, earnings: "₹9,750" },
  { label: "Installations", jobs: 8, earnings: "₹8,000" },
  { label: "Emergency calls", jobs: 5, earnings: "₹4,500" },
  { label: "Others", jobs: 4, earnings: "₹2,250" }
];

export default function SubscriberDashboardPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-xl font-semibold">Welcome back, Rajesh!</h1>
          <p className="text-sm text-muted-foreground">
            Here&apos;s a snapshot of your handyman business today.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <Button variant="outline" size="sm">
            Add new service
          </Button>
          <Button variant="outline" size="sm">
            Update availability
          </Button>
          <Button variant="outline" size="sm">
            View payouts
          </Button>
        </div>
      </section>

      {/* Summary cards */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SUMMARY_CARDS.map((card) => (
          <Card key={card.label} className="px-4 py-3 text-xs">
            <p className="text-[11px] text-muted-foreground">{card.label}</p>
            <p className="mt-1 text-lg font-semibold">{card.value}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">{card.sub}</p>
          </Card>
        ))}
      </section>

      {/* Upcoming jobs + category breakdown */}
      <section className="grid gap-4 md:grid-cols-[1.5fr,1fr]">
        <Card className="text-xs">
          <SectionHeader
            title="Today&apos;s jobs & requests"
            actions={
              <Button variant="ghost" size="sm" className="text-xs text-primary">
                Go to Service Requests
              </Button>
            }
          />
          <div className="space-y-2">
            {UPCOMING_JOBS.map((job) => (
              <div
                key={job.id}
                className="flex items-center justify-between gap-3 rounded-lg bg-muted/60 px-3 py-2"
              >
                <div>
                  <p className="text-[11px] text-muted-foreground">{job.id}</p>
                  <p className="text-sm font-medium text-foreground">{job.service}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {job.customer} • {job.location}
                  </p>
                </div>
                <div className="text-right text-[11px]">
                  <p>{job.time}</p>
                  <p className="mt-1 font-medium text-primary">{job.status}</p>
                  <button className="mt-1 rounded-full border px-2 py-0.5">
                    View details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="text-xs">
          <h2 className="mb-3 text-sm font-semibold">Jobs by category (this month)</h2>
          <div className="space-y-2">
            {CATEGORY_JOBS.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{row.label}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {row.jobs} jobs • {row.earnings}
                  </p>
                </div>
                <button className="rounded-full border px-2 py-0.5 text-[11px]">
                  View report
                </button>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Reviews + tips */}
      <section className="grid gap-4 md:grid-cols-[1.3fr,0.7fr]">
        <Card className="text-xs">
          <h2 className="mb-3 text-sm font-semibold">Recent customer reviews</h2>
          <div className="space-y-2">
            <div className="rounded-lg bg-muted/60 px-3 py-2">
              <p className="text-sm font-medium text-foreground">
                ⭐⭐⭐⭐⭐ &mdash; &quot;Excellent work, very professional.&quot;
              </p>
              <p className="text-[11px] text-muted-foreground">
                Amit P. • Tap Repair • 15 Mar
              </p>
              <button className="mt-1 text-[11px] font-semibold text-primary">
                Reply to review
              </button>
            </div>
            <div className="rounded-lg bg-muted/60 px-3 py-2">
              <p className="text-sm font-medium text-foreground">
                ⭐⭐⭐⭐ &mdash; &quot;Good job, slightly late arrival.&quot;
              </p>
              <p className="text-[11px] text-muted-foreground">
                Vikram R. • Geyser Installation • 08 Mar
              </p>
              <button className="mt-1 text-[11px] font-semibold text-primary">
                Reply to review
              </button>
            </div>
          </div>
        </Card>

        <Card className="text-xs">
          <h2 className="mb-3 text-sm font-semibold">Quick tips</h2>
          <ul className="space-y-2 text-[11px] text-muted-foreground">
            <li>• Keep your availability updated to avoid missed jobs.</li>
            <li>• Add before/after photos to your portfolio to stand out.</li>
            <li>• Reply to reviews to build trust with new customers.</li>
          </ul>
          <Button
            variant="outline"
            size="sm"
            className="mt-3 w-full px-3 py-1.5 text-[11px] font-semibold"
          >
            Go to Business Profile
          </Button>
        </Card>
      </section>
    </div>
  );
}

