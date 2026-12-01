"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const TYPES = [
  { value: "", label: "Any type" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "plots", label: "Plots" },
  { value: "investment", label: "Investment" },
] as const;

const CITIES = [
  { value: "", label: "Islamabad & Rawalpindi" },
  { value: "islamabad", label: "Islamabad" },
  { value: "rawalpindi", label: "Rawalpindi" },
] as const;

const BUDGETS = [
  { value: "", label: "Any budget" },
  { value: "under-2cr", label: "Under 2 Crore" },
  { value: "2-5cr", label: "2 – 5 Crore" },
  { value: "5-10cr", label: "5 – 10 Crore" },
  { value: "10cr-plus", label: "10 Crore+" },
] as const;

const fieldClass =
  "w-full rounded-sm border border-cloud bg-white px-3 py-2.5 text-sm text-navy outline-none transition focus:border-royal focus:ring-2 focus:ring-royal/20";

export function PropertySearch() {
  const router = useRouter();
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (type) params.set("category", type);
    if (budget) params.set("budget", budget);
    const query = params.toString();
    router.push(query ? `/properties?${query}` : "/properties");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-4xl border border-white/20 bg-white/95 p-3 shadow-[0_24px_60px_-28px_rgba(10,16,40,0.65)] backdrop-blur-md sm:p-4"
      aria-label="Property search"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.1fr_1.1fr_auto]">
        <label className="block">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            City
          </span>
          <select
            className={fieldClass}
            value={city}
            onChange={(event) => setCity(event.target.value)}
            name="city"
          >
            {CITIES.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Property type
          </span>
          <select
            className={fieldClass}
            value={type}
            onChange={(event) => setType(event.target.value)}
            name="category"
          >
            {TYPES.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Budget
          </span>
          <select
            className={fieldClass}
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            name="budget"
          >
            {BUDGETS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-end">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy lg:min-w-[9.5rem]"
          >
            <Search className="h-4 w-4" aria-hidden />
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
