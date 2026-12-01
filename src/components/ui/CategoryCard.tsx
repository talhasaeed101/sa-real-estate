"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { PropertyCategory } from "@/types";
import { useIsClient } from "@/lib/use-is-client";

type CategoryCardProps = {
  category: PropertyCategory;
  index?: number;
};

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const animateIn = isClient && !reduceMotion;

  return (
    <motion.div
      initial={animateIn ? { opacity: 0, y: 24 } : false}
      whileInView={animateIn ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: "easeOut" }}
    >
      <Link
        href={category.href}
        className="group relative block aspect-[4/5] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal sm:aspect-[5/6]"
      >
        <Image
          src={category.image}
          alt={category.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-navy/10 transition group-hover:from-navy/95" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl text-white">{category.title}</h3>
              <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-white/75">
                {category.description}
              </p>
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition group-hover:bg-white group-hover:text-navy">
              <ArrowUpRight className="h-4 w-4" aria-hidden />
              <span className="sr-only">Browse {category.title}</span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
