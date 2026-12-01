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
    <section className="relative isolate min-h-[88vh] overflow-hidden bg-navy text-white">
      <Image
        src="/images/home/hero.jpg"
        alt="Luxury contemporary residence at dusk"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-navy/78 via-navy/48 to-navy/18"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-navy/62 via-transparent to-navy/18"
      />

      <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8 lg:pb-20">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl [text-shadow:0_2px_28px_rgba(10,16,40,0.45)]"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
            {SITE.markets.join(" & ")} · Pakistan
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            {HOME_COPY.hero.heading}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            {HOME_COPY.hero.supporting}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/properties" variant="primary">
              Explore Properties
            </ButtonLink>
            <ButtonLink href="/about" variant="secondary">
              Contact Us
            </ButtonLink>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 36 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="mt-10 w-full lg:mt-12"
        >
          <PropertySearch />
        </motion.div>
      </div>
    </section>
  );
}
