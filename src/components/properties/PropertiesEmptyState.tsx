import { SearchX } from "lucide-react";

type PropertiesEmptyStateProps = {
  onReset: () => void;
};

export function PropertiesEmptyState({ onReset }: PropertiesEmptyStateProps) {
  return (
    <div className="border border-dashed border-cloud bg-mist/60 px-6 py-16 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-royal shadow-sm">
        <SearchX className="h-6 w-6" aria-hidden />
      </div>
      <h3 className="mt-5 font-display text-2xl text-navy">No matching samples</h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate">
        No demo listings match your current filters. Adjust your search criteria
        or reset to view all sample presentations.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center justify-center rounded-sm bg-royal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-royal-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
      >
        Reset filters
      </button>
    </div>
  );
}
