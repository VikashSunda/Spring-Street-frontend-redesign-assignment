import { PageTransition } from "@/components/common/PageTransition";
import { FAQSection } from "@/components/sections/FAQSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Spring Street | Knowledge Base & FAQ",
  description: "Uncompromising transparency regarding custody, mechanics, and strategy for Spring Street portfolios.",
};

export default function FAQPage() {
  return (
    <PageTransition>
      <main className="flex min-h-screen flex-col bg-canvas overflow-x-hidden pt-16">
        <FAQSection />
        
        {/* We keep TrustSection here as it's a great footer for FAQ to build confidence */}
        <TrustSection />
      </main>
    </PageTransition>
  );
}
