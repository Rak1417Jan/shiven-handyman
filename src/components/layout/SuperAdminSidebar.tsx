import Link from "next/link";

const superLinks = [
  { href: "/super-admin/dashboard", label: "Dashboard" },
  { href: "/super-admin/reports", label: "Global Reports" },
  { href: "/super-admin/audit-log", label: "Audit Log" }
];

export function SuperAdminSidebar() {
  return (
    <aside className="hidden w-60 border-r bg-card/80 px-3 py-4 text-sm md:block">
      <p className="mb-3 text-[11px] font-semibold uppercase text-muted-foreground">
        Super Admin
      </p>
      <nav className="space-y-1">
        {superLinks.map((link) => (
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

