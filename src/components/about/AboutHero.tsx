import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SITE } from "@/lib/constants";

export function AboutHero() {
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
              About &amp; Contact
            </li>
          </ol>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal sm:tracking-[0.28em]">
          Property dealers · Twin cities
        </p>
        <h1 className="mt-3 max-w-3xl break-words font-display text-[2rem] leading-tight text-navy sm:text-5xl lg:text-[3.25rem]">
          About {SITE.shortName}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
          {SITE.name} helps clients buy, sell, and explore property across{" "}
          {SITE.markets.join(" & ")}. Visit our Gulberg Greens office or reach
          us by phone and WhatsApp.
        </p>
      </div>
    </section>
  );
}
