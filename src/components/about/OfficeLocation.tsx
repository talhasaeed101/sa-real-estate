import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/lib/constants";

/** Map embed only — address and visit CTAs live in OfficeShowcase. */
export function OfficeLocation() {
  return (
    <section className="border-t border-cloud bg-mist/40 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-royal">
                Find us
              </p>
              <h2 className="mt-2 font-display text-2xl text-navy sm:text-3xl">
                On the map
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate">
              D Markaz, Gulberg Greens, Islamabad — use Get Directions from the
              office section above for turn-by-turn navigation.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="overflow-hidden rounded-2xl border border-cloud bg-white shadow-[0_18px_40px_-28px_rgba(36,24,60,0.35)]">
            <iframe
              title={`Google Map for ${SITE.name}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address.full)}&output=embed`}
              className="h-[18rem] w-full border-0 sm:h-[22rem] lg:h-[26rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
