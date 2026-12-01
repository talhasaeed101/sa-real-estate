export const SITE = {
  name: "S.A REAL ESTATE AND BUILDERS",
  shortName: "S.A Real Estate",
  tagline: "Premium properties across Islamabad & Rawalpindi",
  markets: ["Islamabad", "Rawalpindi"] as const,
  logo: {
    src: "/images/sa-logo.jpeg",
    alt: "S.A Real Estate and Builders logo",
    width: 1024,
    height: 575,
  },
  phone: {
    display: "03135144448",
    e164: "+923135144448",
    telHref: "tel:+923135144448",
  },
  whatsapp: {
    display: "+923135144448",
    e164: "923135144448",
    url: "https://wa.me/923135144448",
  },
  address: {
    lines: [
      "Office No. 3–4",
      "Elanza Mall & Residencia",
      "D Markaz, Gulberg Greens",
      "Islamabad, Pakistan",
    ] as const,
    full: "Office No. 3–4, Elanza Mall & Residencia, D Markaz, Gulberg Greens, Islamabad, Pakistan",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About & Contact" },
] as const;

export function getWhatsAppUrl(message?: string): string {
  const base = SITE.whatsapp.url;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getMapsDirectionsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.address.full)}`;
}
