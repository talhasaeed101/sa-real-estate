"use client";

import Image from "next/image";
import { Bath, BedDouble, Eye, MapPin, Ruler } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { PropertyListing } from "@/types";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SITE } from "@/lib/constants";
import { useIsClient } from "@/lib/use-is-client";
import { cn } from "@/lib/utils";

type PropertyListingCardProps = {
  property: PropertyListing;
  index?: number;
  onViewDetails: (property: PropertyListing) => void;
};

export function PropertyListingCard({
  property,
  index = 0,
  onViewDetails,
}: PropertyListingCardProps) {
  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const animateIn = isClient && !reduceMotion;

  return (
    <motion.article
      initial={animateIn ? { opacity: 0, y: 24 } : false}
      animate={animateIn ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.45, delay: index * 0.05, ease: "easeOut" }}
      className="group flex h-full min-w-0 flex-col overflow-hidden border border-cloud bg-white shadow-[0_18px_40px_-28px_rgba(36,24,60,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(36,24,60,0.5)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={property.image}
          alt={property.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-sm bg-white/95 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-navy">
          Sample / Demo
        </span>
        <span
          className={cn(
            "absolute right-3 top-3 rounded-sm px-2.5 py-1 text-xs font-semibold text-white",
            property.purpose === "Sale" ? "bg-royal" : "bg-navy",
          )}
        >
          For {property.purpose}
        </span>
        <span className="absolute bottom-3 left-3 rounded-sm bg-white/95 px-2.5 py-1 text-xs font-medium text-navy">
          {property.propertyType}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
        <div className="flex items-start gap-2 text-sm text-slate">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden />
          <span className="min-w-0 break-words">{property.locationLabel}</span>
        </div>

        <h3 className="mt-3 break-words font-display text-xl leading-snug text-navy sm:text-2xl">
          {property.title}
        </h3>
        <p className="mt-2 text-sm font-semibold text-royal">{property.priceLabel}</p>

        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate">
          {property.beds != null ? (
            <li className="inline-flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-navy/50" aria-hidden />
              <span>{property.beds} Beds</span>
            </li>
          ) : null}
          {property.baths != null ? (
            <li className="inline-flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-navy/50" aria-hidden />
              <span>{property.baths} Baths</span>
            </li>
          ) : null}
          <li className="inline-flex items-center gap-1.5">
            <Ruler className="h-4 w-4 text-navy/50" aria-hidden />
            <span>{property.areaLabel}</span>
          </li>
        </ul>

        <p className="mt-4 text-xs leading-relaxed text-slate/80">
          Sample / demo presentation only. Not actual {SITE.shortName} inventory.
        </p>

        <div className="mt-auto flex flex-col gap-2 pt-5">
          <button
            type="button"
            onClick={() => onViewDetails(property)}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm border border-navy/15 bg-white px-4 py-2.5 text-sm font-semibold text-navy transition hover:border-royal hover:text-royal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
          >
            <Eye className="h-4 w-4" aria-hidden />
            View Details
          </button>
          <WhatsAppButton
            className="w-full"
            label="WhatsApp Inquiry"
            message={`Hello ${SITE.shortName}, I am inquiring about a similar ${property.propertyType.toLowerCase()} (${property.purpose === "Sale" ? "for sale" : "for rent"}) near ${property.city}. I saw the sample listing “${property.title}” on your website.`}
          />
        </div>
      </div>
    </motion.article>
  );
}
