import type { PropertyCategory, SampleProperty, ValueProp } from "@/types";

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  {
    id: "residential",
    title: "Residential",
    description: "Homes and apartments suited to modern living across the twin cities.",
    href: "/properties?category=residential",
    image: "/images/home/category-residential.jpg",
    imageAlt: "Modern residential house exterior in Islamabad style neighbourhood",
  },
  {
    id: "commercial",
    title: "Commercial",
    description: "Offices, shops, and business spaces positioned for growth.",
    href: "/properties?category=commercial",
    image: "/images/home/category-commercial.jpg",
    imageAlt: "Commercial office and business space interior for Islamabad and Rawalpindi",
  },
  {
    id: "plots",
    title: "Plots",
    description: "Residential and commercial plots for building your next project.",
    href: "/properties?category=plots",
    image: "/images/home/category-plots.jpg",
    imageAlt: "Open plot of land suitable for residential or commercial development",
  },
  {
    id: "investment",
    title: "Investment Opportunities",
    description: "Curated options for long-term value in Islamabad and Rawalpindi.",
    href: "/properties?category=investment",
    image: "/images/home/category-investment.jpg",
    imageAlt: "Islamabad and Rawalpindi cityscape representing property investment potential",
  },
];

/** Demo cards for homepage presentation only — not live inventory. */
export const FEATURED_SAMPLE_PROPERTIES: SampleProperty[] = [
  {
    id: "sample-dha-villa",
    title: "Contemporary Villa Presentation",
    locationLabel: "Islamabad (Sample Area)",
    type: "Residential",
    priceLabel: "PKR — Sample Pricing",
    beds: 5,
    baths: 6,
    areaLabel: "1 Kanal (sample)",
    image: "/images/properties/sample-1.jpg",
    imageAlt: "Sample luxury villa exterior photography",
    isSample: true,
  },
  {
    id: "sample-apartment",
    title: "Premium Apartment Presentation",
    locationLabel: "Rawalpindi (Sample Area)",
    type: "Residential",
    priceLabel: "PKR — Sample Pricing",
    beds: 3,
    baths: 3,
    areaLabel: "2,100 sq ft (sample)",
    image: "/images/properties/sample-2.jpg",
    imageAlt: "Sample modern apartment living space photography",
    isSample: true,
  },
  {
    id: "sample-commercial",
    title: "Commercial Plaza Presentation",
    locationLabel: "Islamabad (Sample Area)",
    type: "Commercial",
    priceLabel: "PKR — Sample Pricing",
    areaLabel: "Ground + Mezzanine (sample)",
    image: "/images/properties/sample-3.jpg",
    imageAlt: "Sample commercial building exterior photography",
    isSample: true,
  },
];

export const WHY_CHOOSE_US: ValueProp[] = [
  {
    id: "guidance",
    title: "Professional Guidance",
    description:
      "Clear advice at every step — from first inquiry to informed decision-making.",
    icon: "guidance",
  },
  {
    id: "trusted",
    title: "Trusted Property Assistance",
    description:
      "Careful support focused on transparency, practicality, and client confidence.",
    icon: "trusted",
  },
  {
    id: "local",
    title: "Local Market Knowledge",
    description:
      "Deep familiarity with Islamabad and Rawalpindi neighbourhoods and market rhythm.",
    icon: "local",
  },
  {
    id: "client",
    title: "Client-Focused Service",
    description:
      "Responsive communication tailored to your goals, timeline, and budget.",
    icon: "client",
  },
];

export const HOME_COPY = {
  hero: {
    heading: "Find Your Place. Build Your Future.",
    supporting:
      "S.A Real Estate and Builders helps you explore residential, commercial, and investment opportunities across Islamabad and Rawalpindi with clarity and care.",
  },
  about: {
    title: "Built on Trust in the Twin Cities",
    body: "S.A Real Estate and Builders is a real estate agency serving Islamabad and Rawalpindi. We support clients looking to buy, sell, or develop property with a professional, personal approach — grounded in local understanding and straightforward communication.",
  },
  finalCta: {
    heading: "Let's Find Your Next Property",
    body: "Looking for a house, plot, or commercial space in Islamabad or Rawalpindi? Share what you need and connect with S.A Real Estate and Builders on WhatsApp.",
  },
} as const;
