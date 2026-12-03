import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

/** Verified Vercel production URL (GitHub repo homepage / live deployment). */
export const SITE_URL = "https://sa-real-estate-ten.vercel.app" as const;

export const SITE_NAME = "S.A Real Estate and Builders" as const;

export const OG_IMAGE = {
  path: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — premium properties across Islamabad and Rawalpindi`,
  type: "image/jpeg",
} as const;

export const HOME_DESCRIPTION =
  "Find residential and commercial properties in Islamabad and Rawalpindi with S.A Real Estate and Builders. Explore houses, plots, investment opportunities, and property services.";

export const HOME_TITLE =
  "S.A Real Estate and Builders | Islamabad & Rawalpindi";

function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function ogImageEntries(alt: string = OG_IMAGE.alt) {
  return [
    {
      url: absoluteUrl(OG_IMAGE.path),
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
  /** Use absolute title (no layout template). */
  absoluteTitle?: boolean;
  imageAlt?: string;
};

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  imageAlt,
}: PageSeoInput): Metadata {
  const url = absoluteUrl(path === "/" ? "/" : path);
  const images = ogImageEntries(imageAlt);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_PK",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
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
    "S.A Real Estate",
    "S.A Real Estate and Builders",
    "Islamabad real estate",
    "Rawalpindi property",
    "houses for sale Islamabad",
    "plots Islamabad",
    "commercial property Rawalpindi",
    "Gulberg Greens real estate",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: SITE_URL,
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
};
