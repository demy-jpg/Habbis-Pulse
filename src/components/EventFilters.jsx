import { CATEGORIES } from "../data/events";

export default function EventFilters({ query, onQueryChange, category, onCategoryChange }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <input
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search by event, artist or venue…"
        className="w-full max-w-sm rounded-stub border border-night-line bg-night-surface px-4 py-2.5 text-sm text-mist placeholder:text-mist-muted focus:border-spotlight focus:outline-none"
      />

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange(cat)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-widest transition ${
              category === cat
                ? "border-spotlight bg-spotlight text-night"
                : "border-night-line text-mist-muted hover:border-spotlight hover:text-spotlight"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
