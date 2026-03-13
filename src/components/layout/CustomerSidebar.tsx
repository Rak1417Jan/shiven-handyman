import Link from "next/link";

const customerLinks = [
  { href: "/customer/home", label: "Home" },
  { href: "/customer/book/service", label: "Book a Service" },
  { href: "/customer/services", label: "All Services" },
  { href: "/customer/bookings", label: "My Bookings" },
  { href: "/customer/requests", label: "Service Requests" },
  { href: "/customer/reports", label: "Reports & Analytics" },
  { href: "/customer/notifications", label: "Notifications" },
  { href: "/customer/reviews", label: "My Reviews" },
  { href: "/customer/profile", label: "Profile & Addresses" }
];

export function CustomerSidebar() {
  return (
    <aside className="hidden w-56 border-r bg-card/80 px-3 py-4 text-sm md:block">
      <p className="mb-3 text-[11px] font-semibold uppercase text-muted-foreground">
        Customer Panel
      </p>
      <nav className="space-y-1">
        {customerLinks.map((link) => (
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

