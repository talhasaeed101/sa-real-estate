import { Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ContactInquiryForm } from "@/components/about/ContactInquiryForm";
import { SITE } from "@/lib/constants";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-cloud bg-gradient-to-b from-mist to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Send an inquiry"
            description="Share a few details and continue on WhatsApp with a prefilled message. You stay in control of sending."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal>
            <div className="min-w-0 border border-cloud bg-white p-4 sm:p-7">
              <h3 className="font-display text-2xl text-navy">
                Prefer a direct conversation?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                Call or message {SITE.shortName} using the official contact
                details below.
              </p>

              <a
                href={SITE.phone.telHref}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-navy transition hover:text-royal"
              >
                <Phone className="h-4 w-4 text-royal" aria-hidden />
                {SITE.phone.display}
              </a>

              <p className="mt-3 text-sm text-slate">
                WhatsApp:{" "}
                <a
                  href={SITE.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-navy transition hover:text-royal"
                >
                  {SITE.whatsapp.display}
                </a>
              </p>

              <div className="mt-6">
                <WhatsAppButton
                  className="w-full sm:w-auto"
                  label="Chat on WhatsApp"
                  message={`Hello ${SITE.shortName}, I would like to inquire about your real estate services in ${SITE.markets.join(" and ")}.`}
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactInquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
