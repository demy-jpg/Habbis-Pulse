import { Link } from "react-router-dom";
import { formatDate } from "../data/events";

export default function EventCard({ event }) {
  const fromPrice = Math.min(...event.tiers.map((t) => t.price));

  return (
    <Link
      to={`/events/${event.id}`}
      className="ticket-stub group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-spotlight"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={event.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-night/80 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-marquee">
          {event.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-xs uppercase tracking-widest text-mist-muted">
          {formatDate(event.date)}
        </p>
        <h3 className="mt-1 font-display text-2xl leading-tight text-mist">
          {event.title}
        </h3>
        <p className="mt-1 text-sm text-mist-muted">
          {event.venue}, {event.city}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-mono text-sm text-spotlight">
            From ${fromPrice}
          </span>
          <span className="text-sm font-semibold text-mist group-hover:text-spotlight">
            Details →
          </span>
        </div>
      </div>
    </Link>
  );
}
