"use client";

import { RotateCcw, Search } from "lucide-react";
import type { PropertyFiltersState } from "@/types";
import {
  CITY_OPTIONS,
  PURPOSE_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  RENT_BUDGET_OPTIONS,
  SALE_BUDGET_OPTIONS,
} from "@/lib/property-filters";
import { cn } from "@/lib/utils";

type PropertyFiltersProps = {
  filters: PropertyFiltersState;
  resultCount: number;
  onChange: (next: PropertyFiltersState) => void;
  onSearch: () => void;
  onReset: () => void;
};

const fieldClass =
  "w-full min-w-0 rounded-sm border border-cloud bg-white px-3 py-2.5 text-base text-navy outline-none transition focus:border-royal focus:ring-2 focus:ring-royal/20 sm:text-sm";

export function PropertyFilters({
  filters,
  resultCount,
  onChange,
  onSearch,
  onReset,
}: PropertyFiltersProps) {
  const budgetOptions =
    filters.purpose === "Rent"
      ? RENT_BUDGET_OPTIONS
      : filters.purpose === "Sale"
        ? SALE_BUDGET_OPTIONS
        : [
            ...SALE_BUDGET_OPTIONS,
            ...RENT_BUDGET_OPTIONS.filter((option) => option.value !== ""),
          ];

  function update<K extends keyof PropertyFiltersState>(
    key: K,
    value: PropertyFiltersState[K],
  ) {
    const next = { ...filters, [key]: value };

    if (key === "purpose") {
      const isRent = value === "Rent";
      const currentBudget = filters.budget;
      const rentBudget = currentBudget.startsWith("rent-");
      if (isRent && currentBudget && !rentBudget) next.budget = "";
      if (!isRent && value === "Sale" && rentBudget) next.budget = "";
      if (value === "" && currentBudget) {
        // Keep budget; filter logic already purpose-scopes ranges.
      }
    }

    onChange(next);
  }

  return (
    <section
      className="min-w-0 border border-cloud bg-white p-3 shadow-[0_18px_40px_-32px_rgba(36,24,60,0.45)] sm:p-5"
      aria-label="Property filters"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-navy/55">
            Filter listings
          </h2>
          <p className="mt-1 text-sm text-slate">
            Showing{" "}
            <span className="font-medium text-navy">{resultCount}</span> sample
            result{resultCount === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <label className="block min-w-0">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            City
          </span>
          <select
            className={fieldClass}
            value={filters.city}
            onChange={(event) =>
              update("city", event.target.value as PropertyFiltersState["city"])
            }
          >
            {CITY_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block min-w-0">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Property type
          </span>
          <select
            className={fieldClass}
            value={filters.propertyType}
            onChange={(event) =>
              update(
                "propertyType",
                event.target.value as PropertyFiltersState["propertyType"],
              )
            }
          >
            {PROPERTY_TYPE_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block min-w-0">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Purpose
          </span>
          <select
            className={fieldClass}
            value={filters.purpose}
            onChange={(event) =>
              update(
                "purpose",
                event.target.value as PropertyFiltersState["purpose"],
              )
            }
          >
            {PURPOSE_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block min-w-0">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Budget
          </span>
          <select
            className={fieldClass}
            value={filters.budget}
            onChange={(event) =>
              update(
                "budget",
                event.target.value as PropertyFiltersState["budget"],
              )
            }
          >
            {budgetOptions.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block min-w-0 sm:col-span-2 xl:col-span-1">
          <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Search
          </span>
          <input
            type="search"
            className={fieldClass}
            placeholder="Title, area, type…"
            value={filters.query}
            onChange={(event) => update("query", event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onSearch();
              }
            }}
          />
        </label>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onReset}
          className={cn(
            "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm border border-navy/15 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-royal hover:text-royal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal sm:w-auto",
          )}
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          Reset
        </button>
        <button
          type="button"
          onClick={onSearch}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm bg-royal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-royal-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal sm:w-auto"
        >
          <Search className="h-4 w-4" aria-hidden />
          Search
        </button>
      </div>
    </section>
  );
}
