import Link from "next/link";

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-30 border-b bg-card/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
            🔧
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-lg font-semibold">HandyFix</span>
            <span className="text-xs text-muted-foreground">
              Unified Handyman Platform
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          <a href="#how-it-works" className="text-muted-foreground hover:text-foreground">
            How it works
          </a>
          <a href="#services" className="text-muted-foreground hover:text-foreground">
            Services
          </a>
          <a href="#for-professionals" className="text-muted-foreground hover:text-foreground">
            For professionals
          </a>
          <a href="#faq" className="text-muted-foreground hover:text-foreground">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/auth/customer/login"
            className="rounded-full border px-3 py-1.5 text-xs font-medium text-sm md:text-sm"
          >
            Customer Login
          </Link>
          <Link
            href="/auth/customer/register"
            className="hidden rounded-full border px-3 py-1.5 text-xs font-medium md:inline-flex"
          >
            Customer Sign up
          </Link>
          <Link
            href="/auth/subscriber/login"
            className="rounded-full border border-primary bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground md:text-sm"
          >
            Handyman Login
          </Link>
        </div>
      </div>
    </header>
  );
}

