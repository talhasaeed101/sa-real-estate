import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutServices } from "@/components/about/AboutServices";
import { AboutWhyChoose } from "@/components/about/AboutWhyChoose";
import { CompanyIntro } from "@/components/about/CompanyIntro";
import { ContactSection } from "@/components/about/ContactSection";
import { OfficeLocation } from "@/components/about/OfficeLocation";
import { OfficeShowcase } from "@/components/about/OfficeShowcase";
import { SITE } from "@/lib/constants";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About & Contact",
  description: `About ${SITE.name}. Visit Office No. 3–4, Elanza Mall & Residencia, Gulberg Greens, Islamabad. Call ${SITE.phone.display} or WhatsApp ${SITE.whatsapp.display}.`,
  path: "/about",
  imageAlt: `${SITE.shortName} office and contact in Gulberg Greens, Islamabad`,
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <CompanyIntro />
      <AboutServices />
      <AboutWhyChoose />
      <OfficeShowcase />
      <OfficeLocation />
      <ContactSection />
    </>
  );
}
