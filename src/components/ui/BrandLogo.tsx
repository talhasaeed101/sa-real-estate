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
  nav: "h-12 w-auto sm:h-14",
  footer: "h-14 w-auto sm:h-16",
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
