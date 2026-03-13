import type { ReactNode } from "react";
import { CustomerSidebar } from "@/components/layout/CustomerSidebar";
import { Header } from "@/components/layout/Header";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <div className="flex flex-1">
        <CustomerSidebar />
        <main className="flex-1 bg-background px-4 py-6">{children}</main>
      </div>
    </div>
  );
}

