import type { ReactNode } from "react";
import { Footer } from "../components/navigation/Footer";
import { MarketingHeader } from "../components/navigation/MarketingHeader";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-bg">
      <MarketingHeader />
      <main className="flex min-h-[70vh] items-center justify-center py-8">{children}</main>
      <Footer />
    </div>
  );
}
