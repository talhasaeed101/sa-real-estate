import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import {
  NAV_LINKS,
  SITE,
  getMapsDirectionsUrl,
  getWhatsAppUrl,
} from "@/lib/constants";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-3 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr_1.2fr] lg:px-8 lg:py-16">
        <div className="min-w-0">
          <Link
            href="/"
            className="inline-flex max-w-full rounded-sm bg-white p-2"
            aria-label={`${SITE.name} — Home`}
          >
            <BrandLogo size="footer" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            {SITE.tagline}. Trusted guidance for buying, selling, and building
            in Pakistan&apos;s twin cities.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
            Explore
          </p>
          <ul className="mt-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/75 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
            Contact
          </p>

          <div className="mt-4 flex gap-2 text-sm text-white/75">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/50" aria-hidden />
            <address className="not-italic leading-relaxed">
              {SITE.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          <a
            href={SITE.phone.telHref}
            className="mt-4 inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white"
          >
            <Phone className="h-4 w-4 shrink-0 text-white/50" aria-hidden />
            Phone: {SITE.phone.display}
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-white/75 transition hover:text-white"
          >
            WhatsApp: {SITE.whatsapp.display}
          </a>

          <a
            href={getMapsDirectionsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-white/75 underline-offset-2 transition hover:text-white hover:underline"
          >
            Get directions on Google Maps
          </a>

          <div className="mt-5">
            <WhatsAppButton className="w-full sm:w-auto" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-3 py-5 text-xs leading-relaxed text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="break-words">© 2026 {SITE.name}. All rights reserved.</p>
          <p>Islamabad &amp; Rawalpindi, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
