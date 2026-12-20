"use client";

import { SessionProvider } from "next-auth/react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <div className="min-h-screen bg-background text-foreground flex">
        <AdminSidebar />
        <main className="flex-1 overflow-y-auto h-screen relative">
          <div className="w-full mx-auto p-8 pb-24">{children}</div>
        </main>
      </div>
    </SessionProvider>
  );
}
