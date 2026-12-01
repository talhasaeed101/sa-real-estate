import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertiesExplorer } from "@/components/properties/PropertiesExplorer";
import { PropertiesHero } from "@/components/properties/PropertiesHero";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Properties",
  description: `Explore sample residential, commercial, and investment property presentations from ${SITE.name} across Islamabad and Rawalpindi. Inquire on WhatsApp for tailored assistance.`,
  openGraph: {
    title: `Explore Properties | ${SITE.shortName}`,
    description:
      "Discover residential, commercial and investment opportunities in Islamabad & Rawalpindi.",
  },
};

function PropertiesExplorerFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-48 animate-pulse border border-cloud bg-mist" />
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="aspect-[4/5] animate-pulse border border-cloud bg-mist"
          />
        ))}
      </div>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <>
      <PropertiesHero />
      <Suspense fallback={<PropertiesExplorerFallback />}>
        <PropertiesExplorer />
      </Suspense>
    </>
  );
}
