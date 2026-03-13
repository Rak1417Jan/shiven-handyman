import Link from "next/link";

const subscriberLinks = [
  { href: "/subscriber/dashboard", label: "Dashboard" },
  { href: "/subscriber/requests", label: "Service Requests" },
  { href: "/subscriber/bookings", label: "Bookings" },
  { href: "/subscriber/profile", label: "Business Profile" },
  { href: "/subscriber/profile/services", label: "Services & Pricing" },
  { href: "/subscriber/profile/portfolio", label: "Portfolio" },
  { href: "/subscriber/profile/certifications", label: "Certifications" },
  { href: "/subscriber/profile/availability", label: "Availability" },
  { href: "/subscriber/earnings", label: "Earnings & Payouts" },
  { href: "/subscriber/reports", label: "Reports & Analytics" },
  { href: "/subscriber/reviews", label: "Customer Reviews" }
];

export function SubscriberSidebar() {
  return (
    <aside className="hidden w-60 border-r bg-card/80 px-3 py-4 text-sm md:block">
      <p className="mb-3 text-[11px] font-semibold uppercase text-muted-foreground">
        Handyman Dashboard
      </p>
      <nav className="space-y-1">
        {subscriberLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

