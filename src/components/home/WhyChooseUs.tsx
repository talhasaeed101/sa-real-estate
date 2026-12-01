import {
  Handshake,
  MapPinned,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { WHY_CHOOSE_US } from "@/data/homepage";
import type { ValueProp } from "@/types";

const ICONS: Record<ValueProp["icon"], LucideIcon> = {
  guidance: Sparkles,
  trusted: ShieldCheck,
  local: MapPinned,
  client: Handshake,
};

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-royal/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Why choose us"
            title="A premium experience rooted in the twin cities"
            description="Practical expertise, clear communication, and a service style built around what matters to you."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.id} delay={index * 0.06}>
                <article className="h-full border border-white/10 bg-white/5 p-6 transition hover:border-royal/40 hover:bg-white/[0.08]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-royal/20 text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {item.description}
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
