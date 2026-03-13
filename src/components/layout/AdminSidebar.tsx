import Link from "next/link";

const adminLinks = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/reports", label: "Platform Reports" },
  { href: "/admin/handymen", label: "Handymen" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/requests", label: "Service Requests" },
  { href: "/admin/settings", label: "Settings" }
];

export function AdminSidebar() {
  return (
    <aside className="hidden w-60 border-r bg-card/80 px-3 py-4 text-sm md:block">
      <p className="mb-3 text-[11px] font-semibold uppercase text-muted-foreground">
        Admin Panel
      </p>
      <nav className="space-y-1">
        {adminLinks.map((link) => (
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

