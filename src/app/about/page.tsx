import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutServices } from "@/components/about/AboutServices";
import { AboutWhyChoose } from "@/components/about/AboutWhyChoose";
import { CompanyIntro } from "@/components/about/CompanyIntro";
import { ContactSection } from "@/components/about/ContactSection";
import { OfficeLocation } from "@/components/about/OfficeLocation";
import { OfficeShowcase } from "@/components/about/OfficeShowcase";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ABOUT_DESCRIPTION,
  ABOUT_TITLE,
  buildBreadcrumbList,
  createPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: "/about",
  absoluteTitle: true,
  imageAlt:
    "S.A Real Estate and Builders office and contact in Gulberg Greens, Islamabad",
  keywords: [
    "S.A Real Estate and Builders",
    "property dealers Islamabad",
    "real estate office Gulberg Greens",
    "contact real estate Rawalpindi",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbList([
          { name: "Home", path: "/" },
          { name: "About & Contact", path: "/about" },
        ])}
      />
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
