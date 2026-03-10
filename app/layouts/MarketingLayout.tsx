import type { ReactNode } from "react";
import { Footer } from "../components/navigation/Footer";
import { MarketingHeader } from "../components/navigation/MarketingHeader";

export function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-bg">
      <MarketingHeader />
      <main className="space-y-14 py-10 md:py-14">{children}</main>
      <Footer />
    </div>
  );
}
