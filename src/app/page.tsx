import { LandingHeader } from "@/components/layout/LandingHeader";
import { Footer } from "@/components/layout/Footer";

const SERVICE_CATEGORIES = [
  { icon: "🔧", label: "Plumbing" },
  { icon: "⚡", label: "Electrical" },
  { icon: "🪚", label: "Carpentry" },
  { icon: "🎨", label: "Painting" },
  { icon: "🔌", label: "Appliance Repair" },
  { icon: "🧹", label: "Home Cleaning" },
  { icon: "📦", label: "Moving & Shifting" },
  { icon: "🐜", label: "Pest Control" },
  { icon: "🌿", label: "Gardening" },
  { icon: "🔍", label: "Home Inspection" }
];

export default function UnifiedLandingPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <LandingHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b bg-gradient-to-b from-primary/5 to-background">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 md:flex-row md:items-center md:py-16">
            <div className="space-y-5 md:w-1/2">
              <p className="inline-flex rounded-full bg-card px-3 py-1 text-xs font-medium text-primary shadow-sm ring-1 ring-primary/10">
                Unified Handyman Platform for Customers &amp; Professionals
              </p>
              <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
                Book trusted handymen or grow your service business — in one place.
              </h1>
              <p className="max-w-xl text-sm text-muted-foreground md:text-base">
                Customers get fast, reliable home services. Professionals get powerful tools
                to manage bookings, earnings, and reputation. One unified platform, built
                for both sides.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/auth/customer/register"
                  className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
                >
                  Book a Handyman
                </a>
                <a
                  href="/auth/subscriber/register"
                  className="rounded-full border px-5 py-2.5 text-sm font-semibold hover:bg-card"
                >
                  Become a Partner
                </a>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                <span>✔ Verified professionals</span>
                <span>✔ Transparent pricing</span>
                <span>✔ 24/7 emergency support</span>
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="rounded-2xl bg-card p-5 shadow-sm ring-1 ring-border">
                <p className="mb-4 text-sm font-semibold text-muted-foreground">
                  Popular services near you
                </p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {SERVICE_CATEGORIES.slice(0, 6).map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 rounded-xl border bg-muted/40 px-3 py-2"
                    >
                      <span className="text-lg">{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-muted-foreground">
                  Handyman professionals use our unified dashboard to manage bookings, service
                  requests, portfolio, and earnings with ease.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="border-b bg-card/60">
          <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
            <h2 className="mb-6 font-heading text-2xl font-semibold">How it works</h2>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-primary">For Customers</h3>
                <ol className="space-y-2 text-sm text-muted-foreground">
                  <li>1. Browse services or search for what you need.</li>
                  <li>2. Compare top-rated handymen near you.</li>
                  <li>3. Pick a slot, add details, and confirm booking.</li>
                  <li>4. Track your service, pay securely, and leave a review.</li>
                </ol>
              </div>
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-primary">For Professionals</h3>
                <ol className="space-y-2 text-sm text-muted-foreground">
                  <li>1. Create your business profile and services.</li>
                  <li>2. Set availability, service areas, and pricing.</li>
                  <li>3. Accept requests, manage jobs, and update status.</li>
                  <li>4. Grow your earnings with reviews and referrals.</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Services overview */}
        <section id="services" className="border-b bg-background">
          <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
            <h2 className="mb-6 font-heading text-2xl font-semibold">
              Everything your home needs, in one app
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {SERVICE_CATEGORIES.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-start gap-2 rounded-xl border bg-card px-3 py-3 text-sm"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                  <span className="text-xs text-muted-foreground">
                    Trusted professionals, transparent pricing, and quick booking.
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* For professionals */}
        <section id="for-professionals" className="border-b bg-card/60">
          <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
            <div className="grid gap-8 md:grid-cols-[1.2fr,0.8fr] md:items-center">
              <div>
                <h2 className="mb-4 font-heading text-2xl font-semibold">
                  Built for serious handymen and service businesses
                </h2>
                <p className="mb-5 text-sm text-muted-foreground">
                  Manage your entire business from one dashboard: bookings, service requests,
                  portfolio, team, and analytics. No tech hassle, just tools that work.
                </p>
                <ul className="mb-5 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                  <li>• Smart schedule &amp; availability</li>
                  <li>• Service &amp; pricing management</li>
                  <li>• Earnings &amp; payout tracking</li>
                  <li>• Reviews &amp; reputation tools</li>
                  <li>• Customer communications</li>
                  <li>• Reports &amp; analytics</li>
                </ul>
                <a
                  href="/auth/subscriber/register"
                  className="inline-flex rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground hover:bg-secondary/90"
                >
                  Get started as a handyman
                </a>
              </div>
              <div className="rounded-2xl border bg-background p-4 text-xs text-muted-foreground">
                <p className="mb-2 font-semibold text-foreground">
                  Unified dashboards for every role
                </p>
                <ul className="space-y-1">
                  <li>• Customer area: bookings, history, reports, wallet.</li>
                  <li>• Handyman area: jobs, portfolio, certifications, availability.</li>
                  <li>• Admin &amp; super admin: platform analytics and controls.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ teaser */}
        <section id="faq" className="bg-background">
          <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
            <h2 className="mb-4 font-heading text-2xl font-semibold">
              Answers before you book
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">
                  How quickly can I get a handyman?
                </p>
                <p>Most jobs can be assigned within minutes, with same-day slots in many areas.</p>
                <p className="font-medium text-foreground">Do professionals bring their own tools?</p>
                <p>Yes. Handymen arrive with the right tools and can arrange materials if needed.</p>
              </div>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">Is there any warranty on work?</p>
                <p>
                  You can define category-wise warranties in the platform; the UI supports showing
                  warranty badges and policy notes.
                </p>
                <p className="font-medium text-foreground">Can I manage everything from mobile?</p>
                <p>
                  Yes, the UI is fully responsive and ready to be wrapped as a mobile app in the
                  future.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

