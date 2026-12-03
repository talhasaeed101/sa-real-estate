import { getWhatsAppUrl, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

type WhatsAppButtonProps = {
  className?: string;
  label?: string;
  message?: string;
  compact?: boolean;
  /** Override accessible name when the visible label is shortened. */
  ariaLabel?: string;
};

export function WhatsAppButton({
  className,
  label = "Inquire on WhatsApp",
  message = `Hello ${SITE.shortName}, I would like to inquire about your properties.`,
  compact = false,
  ariaLabel,
}: WhatsAppButtonProps) {
  const visibleLabel = compact ? "WhatsApp" : label;

  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#25D366] font-medium text-white transition hover:bg-[#1EBE57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]",
        compact ? "h-11 px-3 text-sm sm:px-3.5" : "h-11 px-4 text-sm sm:px-5",
        className,
      )}
      aria-label={
        ariaLabel ??
        `${label} — opens WhatsApp chat with ${SITE.whatsapp.display} (${SITE.whatsapp.url})`
      }
    >
      <WhatsAppIcon className={compact ? "h-[1.05rem] w-[1.05rem]" : "h-5 w-5"} />
      <span className="max-w-full truncate leading-none tracking-wide">
        {visibleLabel}
      </span>
    </a>
  );
}
