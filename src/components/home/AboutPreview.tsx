import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";
import { HOME_COPY } from "@/data/homepage";
import { SITE } from "@/lib/constants";

export function AboutPreview() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/home/about-preview.jpg"
              alt="Elegant modern home exterior representing S.A Real Estate and Builders in Islamabad and Rawalpindi"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-royal">
              About {SITE.shortName}
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              {HOME_COPY.about.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate sm:text-lg">
              {HOME_COPY.about.body}
            </p>
            <p className="mt-4 text-sm text-slate">
              Markets served: {SITE.markets.join(" & ")}, Pakistan.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="ghost">
                About &amp; Contact
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
