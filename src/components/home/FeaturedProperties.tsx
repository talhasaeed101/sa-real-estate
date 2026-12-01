import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { FEATURED_SAMPLE_PROPERTIES } from "@/data/homepage";

export function FeaturedProperties() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Featured presentations"
              title="Sample property showcases"
              description="These cards use demo photography and placeholder details to illustrate how listings will appear. They are not actual S.A Real Estate inventory."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-sm font-semibold text-royal transition hover:text-navy"
            >
              View properties page
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div
          className="mt-4 inline-flex items-center rounded-sm border border-royal/20 bg-royal/5 px-3 py-1.5 text-xs font-medium text-royal"
          role="note"
        >
          Sample / demo data only — not live company listings
        </div>

        <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {FEATURED_SAMPLE_PROPERTIES.map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
