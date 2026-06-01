import { PageTransition } from "@/components/common/PageTransition";
import { ContactSection } from "@/components/sections/ContactSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Spring Street | Advisory Consultation",
  description: "Schedule a private consultation with our investment advisory team.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <main className="flex min-h-screen flex-col bg-canvas overflow-x-hidden pt-16">
        <ContactSection />
        
        {/* We keep TrustSection here as well for credibility below contact info */}
        <TrustSection />
      </main>
    </PageTransition>
  );
}
