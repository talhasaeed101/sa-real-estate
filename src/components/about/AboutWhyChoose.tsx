import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ABOUT_WHY_CHOOSE } from "@/data/about";
import { SITE } from "@/lib/constants";

export function AboutWhyChoose() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-royal/20 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Why choose us"
            title={`Why choose ${SITE.shortName}`}
            description="A professional, accessible approach focused on clarity and client needs — without overstated claims."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_WHY_CHOOSE.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <article className="h-full border border-white/10 bg-white/5 p-6 transition hover:border-royal/40 hover:bg-white/[0.08]">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                  0{index + 1}
                </p>
                <h3 className="mt-4 font-display text-2xl text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
