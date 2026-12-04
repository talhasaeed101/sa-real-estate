import type { Metadata } from "next";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { PropertyCategories } from "@/components/home/PropertyCategories";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  createPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
  keywords: [
    "real estate in Islamabad",
    "real estate in Rawalpindi",
    "S.A Real Estate and Builders",
    "property dealers Islamabad",
    "houses plots commercial properties",
  ],
});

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
