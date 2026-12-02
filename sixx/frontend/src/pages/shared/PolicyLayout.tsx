import type { ReactNode } from "react";

import Navbar from "../../components/header/Navbar";
import Footer from "../../components/footer/Footer";

import PolicyHero from "./PolicyHero";
import PolicyContent from "./PolicyContent";
import PolicyTableOfContents, {
  type PolicyNavigationItem,
} from "./PolicyTableOfContents";

interface PolicyLayoutProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  effectiveDate?: string;
  lastUpdated?: string;
  sections: PolicyNavigationItem[];
  children: ReactNode;
}

export default function PolicyLayout({
  eyebrow,
  title,
  subtitle,
  effectiveDate,
  lastUpdated,
  sections,
  children,
}: PolicyLayoutProps) {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Navbar />

      <main>
        <PolicyHero
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          effectiveDate={effectiveDate}
          lastUpdated={lastUpdated}
        />

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
            <PolicyTableOfContents items={sections} />

            <PolicyContent>{children}</PolicyContent>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}