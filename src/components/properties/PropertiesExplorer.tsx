"use client";

import { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PropertyFilters } from "@/components/properties/PropertyFilters";
import { PropertyListingCard } from "@/components/properties/PropertyListingCard";
import { PropertyDetailsModal } from "@/components/properties/PropertyDetailsModal";
import { PropertiesEmptyState } from "@/components/properties/PropertiesEmptyState";
import { SAMPLE_PROPERTY_LISTINGS } from "@/data/properties";
import {
  EMPTY_PROPERTY_FILTERS,
  filterPropertyListings,
  filtersFromSearchParams,
} from "@/lib/property-filters";
import type { PropertyFiltersState, PropertyListing } from "@/types";

function filtersToSearchParams(filters: PropertyFiltersState): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.city) params.set("city", filters.city.toLowerCase());
  if (filters.propertyType) {
    params.set("type", filters.propertyType.toLowerCase());
  }
  if (filters.purpose) params.set("purpose", filters.purpose.toLowerCase());
  if (filters.budget) params.set("budget", filters.budget);
  if (filters.query.trim()) params.set("q", filters.query.trim());
  return params;
}

export function PropertiesExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlKey = searchParams.toString();

  const urlFilters = useMemo(
    () =>
      filtersFromSearchParams(new URLSearchParams(searchParams.toString())),
    [searchParams],
  );

  const [appliedFilters, setAppliedFilters] =
    useState<PropertyFiltersState>(urlFilters);
  const [syncedUrlKey, setSyncedUrlKey] = useState(urlKey);
  const [draftFilters, setDraftFilters] = useState<PropertyFiltersState | null>(
    null,
  );
  const [selectedProperty, setSelectedProperty] =
    useState<PropertyListing | null>(null);

  // Keep applied filters aligned when the URL changes (shared links / homepage search).
  if (syncedUrlKey !== urlKey) {
    setSyncedUrlKey(urlKey);
    setAppliedFilters(urlFilters);
    setDraftFilters(null);
  }

  const filters = draftFilters ?? appliedFilters;

  const results = useMemo(
    () => filterPropertyListings(SAMPLE_PROPERTY_LISTINGS, appliedFilters),
    [appliedFilters],
  );

  const syncUrl = useCallback(
    (next: PropertyFiltersState) => {
      const params = filtersToSearchParams(next);
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router],
  );

  const applyFilters = useCallback(() => {
    const next = filters;
    setAppliedFilters(next);
    setDraftFilters(null);
    syncUrl(next);
  }, [filters, syncUrl]);

  const resetFilters = useCallback(() => {
    setDraftFilters(null);
    setAppliedFilters(EMPTY_PROPERTY_FILTERS);
    syncUrl(EMPTY_PROPERTY_FILTERS);
  }, [syncUrl]);

  return (
    <div className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <PropertyFilters
        filters={filters}
        resultCount={results.length}
        onChange={setDraftFilters}
        onSearch={applyFilters}
        onReset={resetFilters}
      />

      <div className="mt-8 min-w-0 sm:mt-10">
        {results.length === 0 ? (
          <PropertiesEmptyState onReset={resetFilters} />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {results.map((property, index) => (
              <PropertyListingCard
                key={property.id}
                property={property}
                index={index}
                onViewDetails={setSelectedProperty}
              />
            ))}
          </div>
        )}
      </div>

      <PropertyDetailsModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </div>
  );
}
