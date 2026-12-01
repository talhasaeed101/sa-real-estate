import type { Metadata } from "next";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { PropertyCategories } from "@/components/home/PropertyCategories";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE.name} | Islamabad & Rawalpindi`,
  },
  description: `${SITE.name} — find residential, commercial, and investment opportunities across Islamabad and Rawalpindi. Inquire on WhatsApp for tailored assistance.`,
  openGraph: {
    title: `${SITE.name} | Find Your Place. Build Your Future.`,
    description: SITE.tagline,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <PropertyCategories />
      <FeaturedProperties />
      <WhyChooseUs />
      <AboutPreview />
      <FinalCta />
    </>
  );
}
