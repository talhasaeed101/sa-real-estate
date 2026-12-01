import type {
  BudgetRange,
  PropertyFiltersState,
  PropertyListing,
  PropertyType,
} from "@/types";

export const EMPTY_PROPERTY_FILTERS: PropertyFiltersState = {
  city: "",
  propertyType: "",
  purpose: "",
  budget: "",
  query: "",
};

export const PROPERTY_TYPE_OPTIONS = [
  { value: "", label: "All types" },
  { value: "House", label: "House" },
  { value: "Apartment", label: "Apartment" },
  { value: "Commercial", label: "Commercial" },
  { value: "Plot", label: "Plot" },
] as const;

export const CITY_OPTIONS = [
  { value: "", label: "All cities" },
  { value: "Islamabad", label: "Islamabad" },
  { value: "Rawalpindi", label: "Rawalpindi" },
] as const;

export const PURPOSE_OPTIONS = [
  { value: "", label: "Sale & Rent" },
  { value: "Sale", label: "For Sale" },
  { value: "Rent", label: "For Rent" },
] as const;

export const SALE_BUDGET_OPTIONS = [
  { value: "", label: "Any budget" },
  { value: "under-2cr", label: "Under 2 Crore" },
  { value: "2-5cr", label: "2 – 5 Crore" },
  { value: "5-10cr", label: "5 – 10 Crore" },
  { value: "10cr-plus", label: "10 Crore+" },
] as const;

export const RENT_BUDGET_OPTIONS = [
  { value: "", label: "Any budget" },
  { value: "rent-under-100k", label: "Under 100,000 / mo" },
  { value: "rent-100-250k", label: "100,000 – 250,000 / mo" },
  { value: "rent-250-500k", label: "250,000 – 500,000 / mo" },
  { value: "rent-500k-plus", label: "500,000+ / mo" },
] as const;

const SALE_BUDGETS = new Set<BudgetRange>([
  "under-2cr",
  "2-5cr",
  "5-10cr",
  "10cr-plus",
]);

const RENT_BUDGETS = new Set<BudgetRange>([
  "rent-under-100k",
  "rent-100-250k",
  "rent-250-500k",
  "rent-500k-plus",
]);

function matchesBudget(listing: PropertyListing, budget: BudgetRange): boolean {
  const { price, purpose } = listing;

  if (SALE_BUDGETS.has(budget)) {
    if (purpose !== "Sale") return false;
    switch (budget) {
      case "under-2cr":
        return price < 20_000_000;
      case "2-5cr":
        return price >= 20_000_000 && price < 50_000_000;
      case "5-10cr":
        return price >= 50_000_000 && price < 100_000_000;
      case "10cr-plus":
        return price >= 100_000_000;
      default:
        return true;
    }
  }

  if (RENT_BUDGETS.has(budget)) {
    if (purpose !== "Rent") return false;
    switch (budget) {
      case "rent-under-100k":
        return price < 100_000;
      case "rent-100-250k":
        return price >= 100_000 && price < 250_000;
      case "rent-250-500k":
        return price >= 250_000 && price < 500_000;
      case "rent-500k-plus":
        return price >= 500_000;
      default:
        return true;
    }
  }

  return true;
}

export function filterPropertyListings(
  listings: PropertyListing[],
  filters: PropertyFiltersState,
): PropertyListing[] {
  const query = filters.query.trim().toLowerCase();

  return listings.filter((listing) => {
    if (filters.city && listing.city !== filters.city) return false;
    if (filters.propertyType && listing.propertyType !== filters.propertyType) {
      return false;
    }
    if (filters.purpose && listing.purpose !== filters.purpose) return false;
    if (filters.budget && !matchesBudget(listing, filters.budget)) return false;

    if (query) {
      const haystack = [
        listing.title,
        listing.city,
        listing.locationLabel,
        listing.propertyType,
        listing.purpose,
        listing.priceLabel,
        listing.description,
        listing.areaLabel,
      ]
        .join(" ")
        .toLowerCase();

      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

/** Map homepage search query params into properties-page filters. */
export function filtersFromSearchParams(
  params: URLSearchParams,
): PropertyFiltersState {
  const cityParam = params.get("city")?.toLowerCase() ?? "";
  const category = params.get("category")?.toLowerCase() ?? "";
  const budget = params.get("budget") ?? "";
  const purpose = params.get("purpose") ?? "";
  const type = params.get("type") ?? "";
  const query = params.get("q") ?? params.get("query") ?? "";

  let city: PropertyFiltersState["city"] = "";
  if (cityParam === "islamabad") city = "Islamabad";
  if (cityParam === "rawalpindi") city = "Rawalpindi";

  let propertyType: PropertyFiltersState["propertyType"] = "";
  const typeMap: Record<string, PropertyType> = {
    house: "House",
    apartment: "Apartment",
    commercial: "Commercial",
    plot: "Plot",
    plots: "Plot",
  };
  if (type && typeMap[type.toLowerCase()]) {
    propertyType = typeMap[type.toLowerCase()];
  } else if (category === "commercial") {
    propertyType = "Commercial";
  } else if (category === "plots") {
    propertyType = "Plot";
  }

  let purposeValue: PropertyFiltersState["purpose"] = "";
  if (purpose.toLowerCase() === "sale" || purpose.toLowerCase() === "for-sale") {
    purposeValue = "Sale";
  }
  if (purpose.toLowerCase() === "rent" || purpose.toLowerCase() === "for-rent") {
    purposeValue = "Rent";
  }

  let budgetValue: PropertyFiltersState["budget"] = "";
  const allowedBudgets = new Set<string>([
    ...SALE_BUDGETS,
    ...RENT_BUDGETS,
  ]);
  if (allowedBudgets.has(budget)) {
    budgetValue = budget as BudgetRange;
  }

  return {
    city,
    propertyType,
    purpose: purposeValue,
    budget: budgetValue,
    query,
  };
}
