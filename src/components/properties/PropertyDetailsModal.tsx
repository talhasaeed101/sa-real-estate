"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bath, BedDouble, MapPin, Ruler, X } from "lucide-react";
import type { PropertyListing } from "@/types";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SITE } from "@/lib/constants";

type PropertyDetailsModalProps = {
  property: PropertyListing | null;
  onClose: () => void;
};

export function PropertyDetailsModal({
  property,
  onClose,
}: PropertyDetailsModalProps) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!property) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [property, onClose]);

  return (
    <AnimatePresence>
      {property ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-details-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-navy/55 backdrop-blur-[2px]"
            aria-label="Close property details"
            onClick={onClose}
          />

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="relative z-10 flex max-h-[min(92dvh,92vh)] w-full max-w-3xl flex-col overflow-hidden bg-white shadow-2xl sm:rounded-sm"
          >
            <div className="relative aspect-[16/10] max-h-[36vh] w-full shrink-0 sm:max-h-none">
              <Image
                src={property.image}
                alt={property.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-white/95 text-navy transition hover:bg-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="absolute left-3 top-3 rounded-sm bg-white/95 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-navy">
                Sample / Demo
              </span>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal">
                For {property.purpose} · {property.propertyType}
              </p>
              <h2
                id="property-details-title"
                className="mt-2 break-words font-display text-2xl text-navy sm:text-4xl"
              >
                {property.title}
              </h2>
              <p className="mt-3 inline-flex items-start gap-2 text-sm text-slate">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden />
                <span>{property.locationLabel}</span>
              </p>
              <p className="mt-3 text-lg font-semibold text-royal">
                {property.priceLabel}
              </p>

              <ul className="mt-5 flex flex-wrap gap-4 text-sm text-slate">
                {property.beds != null ? (
                  <li className="inline-flex items-center gap-1.5">
                    <BedDouble className="h-4 w-4 text-navy/50" aria-hidden />
                    {property.beds} Bedrooms
                  </li>
                ) : null}
                {property.baths != null ? (
                  <li className="inline-flex items-center gap-1.5">
                    <Bath className="h-4 w-4 text-navy/50" aria-hidden />
                    {property.baths} Bathrooms
                  </li>
                ) : null}
                <li className="inline-flex items-center gap-1.5">
                  <Ruler className="h-4 w-4 text-navy/50" aria-hidden />
                  {property.areaLabel}
                </li>
              </ul>

              <p className="mt-5 text-sm leading-relaxed text-slate">
                {property.description}
              </p>
              <p className="mt-4 rounded-sm border border-royal/15 bg-royal/5 px-3 py-2 text-xs leading-relaxed text-royal">
                This is sample / demo content for website presentation. It is not
                an actual listing from {SITE.name}.
              </p>
            </div>

            <div className="shrink-0 border-t border-cloud bg-white p-4 sm:p-5">
              <WhatsAppButton
                className="w-full"
                label="Inquire about similar properties"
                message={`Hello ${SITE.shortName}, I reviewed the sample listing “${property.title}” and would like guidance on similar ${property.propertyType.toLowerCase()} options in ${property.city}.`}
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
