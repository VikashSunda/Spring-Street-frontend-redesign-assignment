import { PageTransition } from "@/components/common/PageTransition";
import { ProductsHero } from "@/components/sections/ProductsHero";
import { ProductCards } from "@/components/sections/ProductCards";
import { ProductComparison } from "@/components/sections/ProductComparison";
import { TrustSection } from "@/components/sections/TrustSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Spring Street | Prisma Global Portfolios",
  description: "Explore our suite of globally diversified, systematically managed equity portfolios engineered for Indian professionals.",
};

export default function ProductsPage() {
  return (
    <PageTransition>
      <main className="flex min-h-screen flex-col bg-canvas overflow-x-hidden pt-16">
        <ProductsHero />
        <ProductCards />
        <ProductComparison />
        
        {/* We keep TrustSection here as it applies to all products */}
        <TrustSection />
      </main>
    </PageTransition>
  );
}
