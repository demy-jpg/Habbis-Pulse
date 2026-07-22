import { useMemo, useState } from "react";
import EventCard from "../components/EventCard";
import EventFilters from "../components/EventFilters";
import { useEvents } from "../hooks/useEvents";

export default function Events() {
  const { events } = useEvents();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return events.filter((event) => {
      const matchesCategory = category === "All" || event.category === category;
      const haystack = `${event.title} ${event.venue} ${event.lineup.join(" ")}`.toLowerCase();
      const matchesQuery = haystack.includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    }).sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [events, query, category]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="label-eyebrow">All events</p>
      <h1 className="mt-2 font-display text-4xl text-mist sm:text-5xl">
        FIND YOUR NEXT NIGHT OUT
      </h1>

      <div className="mt-8">
        <EventFilters
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-mist-muted">
          Nothing matches that search. Try a different keyword or category.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
}
