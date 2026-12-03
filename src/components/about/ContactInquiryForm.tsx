"use client";

import { useState, type FormEvent } from "react";
import { PROPERTY_INTEREST_OPTIONS } from "@/data/about";
import { SITE, getWhatsAppUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

type FormState = {
  name: string;
  phone: string;
  interest: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL: FormState = {
  name: "",
  phone: "",
  interest: "",
  message: "",
};

const fieldClass =
  "w-full min-w-0 rounded-sm border border-cloud bg-white px-3 py-2.5 text-base text-navy outline-none transition focus:border-royal focus:ring-2 focus:ring-royal/20 sm:text-sm";

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  const phoneDigits = values.phone.replace(/[^\d+]/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Please enter a phone number.";
  } else if (phoneDigits.replace(/\D/g, "").length < 10) {
    errors.phone = "Enter a valid phone number with at least 10 digits.";
  }

  if (!values.interest) {
    errors.interest = "Please select a property interest.";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please share a short message (at least 10 characters).";
  }

  return errors;
}

function buildWhatsAppMessage(values: FormState): string {
  return [
    `Hello ${SITE.shortName},`,
    "",
    "I would like to submit an inquiry from your website.",
    "",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Property Interest: ${values.interest}`,
    "",
    "Message:",
    values.message.trim(),
  ].join("\n");
}

export function ContactInquiryForm() {
  const [values, setValues] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedHint, setSubmittedHint] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedHint(false);
      return;
    }

    const url = getWhatsAppUrl(buildWhatsAppMessage(values));
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmittedHint(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="min-w-0 border border-cloud bg-white p-4 shadow-[0_18px_40px_-32px_rgba(36,24,60,0.45)] sm:p-7"
      aria-describedby="inquiry-whatsapp-note"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block min-w-0 sm:col-span-1">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Name
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            className={cn(fieldClass, errors.name && "border-red-400")}
            value={values.name}
            onChange={(event) =>
              setValues((prev) => ({ ...prev, name: event.target.value }))
            }
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
          />
          {errors.name ? (
            <span id="error-name" className="mt-1.5 block text-xs text-red-600">
              {errors.name}
            </span>
          ) : null}
        </label>

        <label className="block min-w-0 sm:col-span-1">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Phone
          </span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            className={cn(fieldClass, errors.phone && "border-red-400")}
            value={values.phone}
            onChange={(event) =>
              setValues((prev) => ({ ...prev, phone: event.target.value }))
            }
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            placeholder="03XXXXXXXXX"
          />
          {errors.phone ? (
            <span id="error-phone" className="mt-1.5 block text-xs text-red-600">
              {errors.phone}
            </span>
          ) : null}
        </label>

        <label className="block min-w-0 sm:col-span-2">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Property interest
          </span>
          <select
            name="interest"
            className={cn(fieldClass, errors.interest && "border-red-400")}
            value={values.interest}
            onChange={(event) =>
              setValues((prev) => ({ ...prev, interest: event.target.value }))
            }
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? "error-interest" : undefined}
          >
            <option value="">Select an option</option>
            {PROPERTY_INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.interest ? (
            <span
              id="error-interest"
              className="mt-1.5 block text-xs text-red-600"
            >
              {errors.interest}
            </span>
          ) : null}
        </label>

        <label className="block min-w-0 sm:col-span-2">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Message
          </span>
          <textarea
            name="message"
            rows={5}
            className={cn(
              fieldClass,
              "resize-y min-h-[8rem]",
              errors.message && "border-red-400",
            )}
            value={values.message}
            onChange={(event) =>
              setValues((prev) => ({ ...prev, message: event.target.value }))
            }
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "error-message" : undefined}
            placeholder="Tell us what you are looking for…"
          />
          {errors.message ? (
            <span
              id="error-message"
              className="mt-1.5 block text-xs text-red-600"
            >
              {errors.message}
            </span>
          ) : null}
        </label>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1EBE57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Continue on WhatsApp
        </button>
        <p id="inquiry-whatsapp-note" className="text-xs leading-relaxed text-slate">
          Submitting opens WhatsApp with your inquiry prefilled. Messages are
          not sent automatically — you review and send from WhatsApp.
        </p>
        {submittedHint ? (
          <p className="text-xs font-medium text-royal" role="status">
            WhatsApp should open in a new tab. If it did not, allow pop-ups or
            tap the WhatsApp button in the contact panel.
          </p>
        ) : null}
      </div>
    </form>
  );
}
