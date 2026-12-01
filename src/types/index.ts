export type NavLink = {
  href: string;
  label: string;
};

export type PropertyCategory = {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
};

export type SampleProperty = {
  id: string;
  title: string;
  locationLabel: string;
  type: string;
  priceLabel: string;
  beds?: number;
  baths?: number;
  areaLabel: string;
  image: string;
  imageAlt: string;
  isSample: true;
};

export type ValueProp = {
  id: string;
  title: string;
  description: string;
  icon: "guidance" | "trusted" | "local" | "client";
};

export type PropertyCity = "Islamabad" | "Rawalpindi";
export type PropertyType = "House" | "Apartment" | "Commercial" | "Plot";
export type PropertyPurpose = "Sale" | "Rent";
export type BudgetRange =
  | "under-2cr"
  | "2-5cr"
  | "5-10cr"
  | "10cr-plus"
  | "rent-under-100k"
  | "rent-100-250k"
  | "rent-250-500k"
  | "rent-500k-plus";

export type PropertyListing = {
  id: string;
  title: string;
  city: PropertyCity;
  locationLabel: string;
  propertyType: PropertyType;
  purpose: PropertyPurpose;
  /** Absolute amount in PKR (sale price or monthly rent). */
  price: number;
  priceLabel: string;
  beds?: number;
  baths?: number;
  areaLabel: string;
  image: string;
  imageAlt: string;
  description: string;
  isSample: true;
};

export type PropertyFiltersState = {
  city: "" | PropertyCity;
  propertyType: "" | PropertyType;
  purpose: "" | PropertyPurpose;
  budget: "" | BudgetRange;
  query: string;
};
