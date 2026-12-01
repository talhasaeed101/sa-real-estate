import {
  Building2,
  Home,
  KeyRound,
  LandPlot,
  LineChart,
  ArrowLeftRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ABOUT_SERVICES } from "@/data/about";

const ICONS: Record<(typeof ABOUT_SERVICES)[number]["id"], LucideIcon> = {
  residential: Home,
  commercial: Building2,
  plots: LandPlot,
  "buying-selling": ArrowLeftRight,
  rental: KeyRound,
  investment: LineChart,
};

export function AboutServices() {
  return (
    <section className="bg-mist py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our services"
            title="How we can help"
            description="A focused range of real estate services designed around what clients typically need in the twin cities."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_SERVICES.map((service, index) => {
            const Icon = ICONS[service.id];
            return (
              <Reveal key={service.id} delay={index * 0.05}>
                <article className="h-full border border-cloud bg-white p-6 transition hover:border-royal/30 hover:shadow-[0_18px_40px_-28px_rgba(36,24,60,0.45)]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-royal/10 text-royal">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    {service.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
