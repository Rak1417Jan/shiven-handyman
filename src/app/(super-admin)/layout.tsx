import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { SuperAdminSidebar } from "@/components/layout/SuperAdminSidebar";

export default function SuperAdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <div className="flex flex-1">
        <SuperAdminSidebar />
        <main className="flex-1 bg-background px-4 py-6">{children}</main>
      </div>
    </div>
  );
}

