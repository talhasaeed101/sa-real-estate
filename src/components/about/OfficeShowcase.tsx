import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ExternalLink, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { OFFICE_GALLERY } from "@/data/office";
import { SITE, getMapsDirectionsUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";

function getAvailableOfficePhotos() {
  return OFFICE_GALLERY.filter((photo) =>
    fs.existsSync(
      path.join(process.cwd(), "public", "images", "office", `${photo.id}.jpeg`),
    ),
  );
}

export function OfficeShowcase() {
  const photos = getAvailableOfficePhotos();
  const featured = photos.find((photo) => photo.featured) ?? photos[0];
  const supporting = photos.filter((photo) => photo.id !== featured?.id);
  const mapsUrl = getMapsDirectionsUrl();

  if (!featured) return null;

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal sm:tracking-[0.28em]">
                Our Office
              </p>
              <h2 className="mt-3 max-w-xl break-words font-display text-[1.75rem] leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
                A Place Where Your Property Journey Begins.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
                Visit {SITE.name} at our office in D Markaz, Gulberg Greens,
                Islamabad. Meet our team, discuss your property requirements and
                explore opportunities with us.
              </p>

              <div className="mt-8 flex gap-3 rounded-2xl border border-cloud bg-mist/40 p-5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-royal"
                  aria-hidden
                />
                <address className="not-italic text-sm leading-relaxed text-navy sm:text-base">
                  {SITE.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <WhatsAppButton
                  className="w-full sm:w-auto"
                  label="WhatsApp Us"
                  message={`Hello ${SITE.shortName}, I would like to visit your office in Gulberg Greens or discuss a property requirement.`}
                />
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm border border-navy/15 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-royal hover:text-royal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal sm:w-auto"
                >
                  Get Directions
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>
          </Reveal>

          <div
            className={cn(
              "grid gap-3 sm:gap-4",
              supporting.length >= 3
                ? "lg:grid-cols-2 lg:grid-rows-3"
                : supporting.length === 2
                  ? "lg:grid-cols-2 lg:grid-rows-2"
                  : "lg:grid-cols-2",
            )}
          >
            <Reveal
              className={cn(
                supporting.length >= 2 && "lg:row-span-full",
                supporting.length >= 3 && "lg:row-span-3",
                supporting.length === 2 && "lg:row-span-2",
              )}
            >
              <div
                className={cn(
                  "relative overflow-hidden rounded-2xl shadow-[0_24px_50px_-28px_rgba(36,24,60,0.55)]",
                  supporting.length >= 2
                    ? "aspect-[4/5] sm:aspect-[5/6] lg:aspect-auto lg:h-full lg:min-h-[32rem]"
                    : "aspect-[4/3] lg:aspect-[5/4]",
                )}
              >
                <Image
                  src={featured.src}
                  alt={featured.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
              </div>
            </Reveal>

            {supporting.map((photo, index) => (
              <Reveal key={photo.id} delay={0.06 * (index + 1)}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_18px_40px_-28px_rgba(36,24,60,0.45)] lg:aspect-auto lg:h-full lg:min-h-[10rem]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 28vw"
                    className="object-cover transition duration-700 hover:scale-[1.03]"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
