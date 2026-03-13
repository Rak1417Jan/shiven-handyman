import type { ReactNode } from "react";
import { SubscriberSidebar } from "@/components/layout/SubscriberSidebar";
import { Header } from "@/components/layout/Header";

export default function SubscriberLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <div className="flex flex-1">
        <SubscriberSidebar />
        <main className="flex-1 bg-background px-4 py-6">{children}</main>
      </div>
    </div>
  );
}

