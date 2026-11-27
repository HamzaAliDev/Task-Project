import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Shell } from "@/components/dashboard/shell";
import { UsersProvider } from "@/lib/users-store";

export const metadata: Metadata = {
  title: "Dashboard | Aurora",
  robots: { index: false },
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <UsersProvider>
      <Shell>{children}</Shell>
    </UsersProvider>
  );
}
