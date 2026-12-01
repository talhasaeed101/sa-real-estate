import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  className?: string;
  label?: string;
  message?: string;
  compact?: boolean;
};

export function WhatsAppButton({
  className,
  label = "Inquire on WhatsApp",
  message = `Hello ${SITE.shortName}, I would like to inquire about your properties.`,
  compact = false,
}: WhatsAppButtonProps) {
  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-sm bg-[#25D366] font-medium text-white transition hover:bg-[#1EBE57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]",
        compact ? "px-3 py-2 text-sm" : "px-5 py-2.5 text-sm",
        className,
      )}
      aria-label={`${label} — opens WhatsApp chat with ${SITE.whatsapp.display} (${SITE.whatsapp.url})`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
      <span>{compact ? "WhatsApp" : label}</span>
    </a>
  );
}
