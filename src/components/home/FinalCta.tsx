import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { HOME_COPY } from "@/data/homepage";
import { SITE } from "@/lib/constants";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-mist via-white to-cloud py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-royal/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-royal">
            Start a conversation
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-navy sm:text-4xl lg:text-5xl">
            {HOME_COPY.finalCta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
            {HOME_COPY.finalCta.body}
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <WhatsAppButton
              label="Chat on WhatsApp"
              message={`Hello ${SITE.shortName}, I would like help finding a property in ${SITE.markets.join(" or ")}.`}
              className="w-full max-w-sm"
            />
            <p className="max-w-sm text-sm leading-relaxed text-slate">
              WhatsApp:{" "}
              <a
                href={SITE.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-navy transition hover:text-royal"
              >
                {SITE.whatsapp.display}
              </a>
              <span className="mx-1.5 text-slate/50">·</span>
              Phone:{" "}
              <a
                href={SITE.phone.telHref}
                className="font-medium text-navy transition hover:text-royal"
              >
                {SITE.phone.display}
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
