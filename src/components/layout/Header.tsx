import { Bell, LogOut, Search } from "lucide-react";
import Link from "next/link";

export function Header() {

  return (
    <header className="sticky top-0 z-20 border-b bg-secondary text-secondary-foreground">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            🔧
          </span>
          <span className="font-heading text-lg font-semibold">HandyFix</span>
        </div>

        <div className="ml-auto flex flex-1 items-center gap-4">
          <div className="hidden flex-1 items-center gap-2 rounded-full bg-background/10 px-3 py-1.5 text-xs md:flex">
            <Search className="h-4 w-4 opacity-70" />
            <input
              className="h-6 w-full bg-transparent text-xs outline-none placeholder:text-muted-foreground/80"
              placeholder="Search for services, professionals..."
            />
          </div>
          <button className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-background/10">
            <Bell className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 inline-flex h-3 w-3 items-center justify-center rounded-full bg-primary text-[9px]">
              3
            </span>
          </button>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 rounded-full bg-background/10 px-2 py-1 text-xs">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-card text-secondary">
                AK
              </span>
              <span className="hidden flex-col text-left md:flex">
                <span className="text-[11px] font-medium leading-tight">Ankit Kumar</span>
                <span className="text-[10px] text-muted-foreground leading-tight">
                  View profile &amp; wallet
                </span>
              </span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-full bg-background/10 px-2 py-1 text-[11px]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

