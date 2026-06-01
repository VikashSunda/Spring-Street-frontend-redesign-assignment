import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { OpportunitySection } from "@/components/sections/OpportunitySection";
import { PrismaPerformanceSection } from "@/components/sections/PrismaPerformanceSection";
import { PrismaDetailsSection } from "@/components/sections/PrismaDetailsSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { PageTransition } from "@/components/common/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <main className="flex min-h-screen flex-col bg-canvas overflow-x-hidden">
        <HeroSection />
        <ProblemSection />
        <OpportunitySection />
        <PrismaPerformanceSection />
        <PrismaDetailsSection />
        <TrustSection />
        {/* Further sections will be added here */}
      </main>
    </PageTransition>
  );
}
