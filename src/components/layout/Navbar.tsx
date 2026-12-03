"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the drawer when the route changes (shared links / back-forward).
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-cloud bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-[4.5rem] sm:gap-4 sm:px-6 md:h-20 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-w-0 shrink items-center py-1"
          onClick={() => setOpen(false)}
          aria-label={`${SITE.name} — Home`}
        >
          <BrandLogo size="nav" priority />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors",
                  active
                    ? "text-royal"
                    : "text-navy/70 hover:text-navy",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden md:block">
            <WhatsAppButton compact />
          </div>

          <WhatsAppButton
            compact
            className="px-2.5 min-[375px]:px-3.5 md:hidden"
            ariaLabel={`WhatsApp ${SITE.whatsapp.display}`}
          />

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-navy transition hover:bg-mist md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-cloud bg-white md:hidden"
          >
            <nav
              className="mx-auto flex max-w-7xl flex-col gap-1 px-3 py-4 sm:px-6"
              aria-label="Mobile"
            >
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-sm px-3 py-3.5 text-base font-medium transition-colors",
                      active
                        ? "bg-mist text-royal"
                        : "text-navy/80 hover:bg-mist hover:text-navy",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-3 px-1">
                <WhatsAppButton className="w-full" />
              </div>
              <p className="mt-3 px-3 text-xs text-navy/50">
                Serving {SITE.markets.join(" & ")}
              </p>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
