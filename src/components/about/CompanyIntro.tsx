import Image from "next/image";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/lib/constants";

export function CompanyIntro() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative aspect-[5/4] overflow-hidden">
            <Image
              src="/images/home/about-preview.jpg"
              alt="Premium residence representing S.A Real Estate and Builders property services in Islamabad"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent"
            />
            <div className="absolute bottom-4 left-4 rounded-sm bg-white p-2 shadow-sm">
              <BrandLogo size="nav" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-royal">
              Company introduction
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              Real estate guidance for Islamabad &amp; Rawalpindi
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate sm:text-lg">
              <p>
                {SITE.name} is a real estate agency serving clients across{" "}
                {SITE.markets.join(" and ")}. We help people explore residential,
                commercial, and investment opportunities with clear
                communication and practical support.
              </p>
              <p>
                Whether you are buying, selling, renting, or reviewing land
                options, our team is available to discuss your requirements and
                guide the next step — by phone, WhatsApp, or at our office in
                Gulberg Greens, Islamabad.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
