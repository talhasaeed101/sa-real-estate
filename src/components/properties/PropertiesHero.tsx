import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PropertiesHero() {
  return (
    <section className="border-b border-cloud bg-gradient-to-b from-mist to-white">
      <div className="mx-auto max-w-7xl px-3 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate">
            <li>
              <Link href="/" className="transition hover:text-royal">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5 text-navy/30" />
            </li>
            <li className="font-medium text-navy" aria-current="page">
              Properties
            </li>
          </ol>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal sm:tracking-[0.28em]">
          Islamabad &amp; Rawalpindi
        </p>
        <h1 className="mt-3 break-words font-display text-[2rem] leading-tight text-navy sm:text-5xl lg:text-[3.25rem]">
          Properties in Islamabad &amp; Rawalpindi
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
          Explore sample houses, plots, and commercial property presentations —
          then inquire with S.A Real Estate and Builders for guidance across the
          twin cities.
        </p>
        <p className="mt-4 inline-flex max-w-full rounded-sm border border-royal/20 bg-royal/5 px-3 py-1.5 text-xs font-medium leading-relaxed text-royal">
          Sample / demo listings for presentation — not live inventory
        </p>
      </div>
    </section>
  );
}
