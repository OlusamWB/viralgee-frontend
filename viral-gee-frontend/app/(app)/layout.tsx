// app/(app)/layout.tsx
import type { ReactNode } from "react";

export const metadata = {
  title: "Viral Gee | Dashboard",
};

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <section className="min-h-screen bg-bg text-ink">
      {/* Later: add Sidebar + Navbar layout shell here */}
      {children}
    </section>
  );
}
