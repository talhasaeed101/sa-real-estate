import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

/** Verified Vercel production URL (GitHub repo homepage / live deployment). */
export const SITE_URL = "https://sa-real-estate-ten.vercel.app" as const;

export const SITE_NAME = "S.A Real Estate and Builders" as const;

export const OG_IMAGE = {
  path: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — real estate in Islamabad and Rawalpindi`,
  type: "image/jpeg",
} as const;

export const HOME_TITLE =
  "S.A Real Estate and Builders | Islamabad & Rawalpindi";

export const HOME_DESCRIPTION =
  "Find residential and commercial properties in Islamabad and Rawalpindi with S.A Real Estate and Builders. Explore houses, plots, investment opportunities, and property services.";

export const PROPERTIES_TITLE =
  "Properties in Islamabad & Rawalpindi | Houses, Plots & Commercial";

export const PROPERTIES_DESCRIPTION =
  "Browse sample houses, plots, and commercial property presentations for Islamabad and Rawalpindi from S.A Real Estate and Builders. Inquire on WhatsApp for tailored guidance.";

export const ABOUT_TITLE =
  "About S.A Real Estate and Builders | Gulberg Greens, Islamabad";

export const ABOUT_DESCRIPTION =
  "Meet S.A Real Estate and Builders — property dealers serving Islamabad and Rawalpindi. Visit Office No. 3–4, Elanza Mall & Residencia, Gulberg Greens. Call 03135144448 or WhatsApp +923135144448.";

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path === "/" || path === "") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function ogImageEntries(alt: string = OG_IMAGE.alt) {
  return [
    {
      url: absoluteUrl(OG_IMAGE.path),
      secureUrl: absoluteUrl(OG_IMAGE.path),
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      alt,
      type: OG_IMAGE.type,
    },
  ];
}

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  /** When true, title is used as-is (no layout template). */
  absoluteTitle?: boolean;
  imageAlt?: string;
  keywords?: string[];
};

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  imageAlt,
  keywords,
}: PageSeoInput): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = absoluteTitle
    ? title
    : title.includes("|")
      ? title
      : `${title} | ${SITE.shortName}`;
  const images = ogImageEntries(imageAlt);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_PK",
      url,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [absoluteUrl(OG_IMAGE.path)],
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE.shortName}`,
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "S.A Real Estate and Builders",
    "real estate in Islamabad",
    "real estate in Rawalpindi",
    "property dealers Islamabad",
    "houses in Islamabad",
    "plots in Rawalpindi",
    "commercial properties Islamabad",
    "Gulberg Greens real estate",
  ],
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "real estate",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: SITE.logo.src, type: "image/jpeg" },
    ],
    apple: [{ url: SITE.logo.src, type: "image/jpeg" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ogImageEntries(),
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [absoluteUrl(OG_IMAGE.path)],
  },
  formatDetection: {
    telephone: true,
    email: false,
    address: true,
  },
};

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function buildOrganizationGraph() {
  const businessId = absoluteUrl("/#business");
  const websiteId = absoluteUrl("/#website");
  const logoUrl = absoluteUrl(SITE.logo.src);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["RealEstateAgent", "Organization", "LocalBusiness"],
        "@id": businessId,
        name: SITE.name,
        alternateName: [SITE_NAME, SITE.shortName],
        url: SITE_URL,
        image: logoUrl,
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
          width: SITE.logo.width,
          height: SITE.logo.height,
        },
        telephone: SITE.phone.e164,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Office No. 3–4, Elanza Mall & Residencia, D Markaz, Gulberg Greens",
          addressLocality: "Islamabad",
          addressCountry: "PK",
        },
        areaServed: [
          { "@type": "City", name: "Islamabad" },
          { "@type": "City", name: "Rawalpindi" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SITE.phone.e164,
            contactType: "customer service",
            availableLanguage: ["English", "Urdu"],
            areaServed: ["PK"],
          },
          {
            "@type": "ContactPoint",
            telephone: SITE.phone.e164,
            contactType: "customer service",
            url: SITE.whatsapp.url,
            availableLanguage: ["English", "Urdu"],
            areaServed: ["PK"],
          },
        ],
        knowsAbout: [
          "Residential property",
          "Commercial property",
          "Plots",
          "Real estate in Islamabad",
          "Real estate in Rawalpindi",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: SITE_NAME,
        description: HOME_DESCRIPTION,
        inLanguage: "en-PK",
        publisher: { "@id": businessId },
      },
    ],
  };
}

export function buildBreadcrumbList(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
