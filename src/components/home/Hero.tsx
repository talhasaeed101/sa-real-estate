"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PropertySearch } from "@/components/home/PropertySearch";
import { HOME_COPY } from "@/data/homepage";
import { SITE } from "@/lib/constants";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate min-h-[min(100svh,52rem)] overflow-hidden bg-navy text-white sm:min-h-[min(92vh,56rem)]">
      <Image
        src="/images/home/hero-front-elevation.jpg"
        alt="Premium modern Pakistani residential front elevation at dusk — Islamabad and Rawalpindi style home"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[78%_42%] sm:object-[72%_center] lg:object-center"
      />

      {/* Brand-toned overlays: readable left column, keep facade visible on the right */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/62 to-navy/28 sm:from-navy/84 sm:via-navy/42 sm:to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-navy/82 via-navy/25 to-navy/40 sm:from-navy/70 sm:via-transparent sm:to-navy/25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[52%] bg-gradient-to-r from-royal/18 to-transparent lg:block"
      />

      <div className="relative mx-auto flex min-h-[min(100svh,52rem)] max-w-7xl flex-col justify-end px-3 pb-8 pt-24 sm:min-h-[min(92vh,56rem)] sm:px-6 sm:pb-14 sm:pt-32 lg:px-8 lg:pb-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl lg:max-w-3xl"
        >
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/75 sm:text-xs sm:tracking-[0.3em]">
            {SITE.markets.join(" & ")} · Pakistan
          </p>
          <h1 className="mt-3 break-words font-display text-[2rem] leading-[1.12] text-white [text-shadow:0_2px_32px_rgba(10,16,40,0.55)] sm:mt-4 sm:text-5xl sm:leading-[1.08] lg:text-6xl xl:text-[4.15rem]">
            {HOME_COPY.hero.heading}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 [text-shadow:0_1px_18px_rgba(10,16,40,0.45)] sm:mt-5 sm:text-lg">
            {HOME_COPY.hero.supporting}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <ButtonLink
              href="/properties"
              variant="primary"
              className="w-full min-h-11 sm:w-auto"
            >
              Explore Properties
            </ButtonLink>
            <ButtonLink
              href="/about"
              variant="secondary"
              className="w-full min-h-11 sm:w-auto"
            >
              Contact Us
            </ButtonLink>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 36 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="mt-7 w-full min-w-0 sm:mt-10 lg:mt-12"
        >
          <PropertySearch />
        </motion.div>
      </div>
    </section>
  );
}
