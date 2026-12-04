import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertiesExplorer } from "@/components/properties/PropertiesExplorer";
import { PropertiesHero } from "@/components/properties/PropertiesHero";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  PROPERTIES_DESCRIPTION,
  PROPERTIES_TITLE,
  buildBreadcrumbList,
  createPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: PROPERTIES_TITLE,
  description: PROPERTIES_DESCRIPTION,
  path: "/properties",
  absoluteTitle: true,
  imageAlt:
    "Sample property presentations for houses, plots, and commercial spaces in Islamabad and Rawalpindi",
  keywords: [
    "properties in Islamabad",
    "properties in Rawalpindi",
    "houses for sale Islamabad",
    "plots Rawalpindi",
    "commercial properties Islamabad",
  ],
});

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
      <JsonLd
        data={buildBreadcrumbList([
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
        ])}
      />
      <PropertiesHero />
      <Suspense fallback={<PropertiesExplorerFallback />}>
        <PropertiesExplorer />
      </Suspense>
    </>
  );
}
