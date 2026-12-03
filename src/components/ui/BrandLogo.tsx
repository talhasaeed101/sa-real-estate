import Image from "next/image";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
  /** Visual height of the logo mark. Width follows native aspect ratio. */
  size?: "nav" | "footer";
};

const SIZE_CLASS = {
  nav: "h-10 w-auto max-w-[9.5rem] sm:h-12 sm:max-w-none md:h-14",
  footer: "h-12 w-auto max-w-[11rem] sm:h-14 sm:max-w-none md:h-16",
} as const;

export function BrandLogo({
  className,
  priority = false,
  size = "nav",
}: BrandLogoProps) {
  return (
    <Image
      src={SITE.logo.src}
      alt={SITE.logo.alt}
      width={SITE.logo.width}
      height={SITE.logo.height}
      priority={priority}
      className={cn(
        "object-contain object-left",
        SIZE_CLASS[size],
        className,
      )}
    />
  );
}
