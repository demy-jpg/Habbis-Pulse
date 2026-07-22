import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import EventCard from "../components/EventCard";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import Newsletter from "../components/Newsletter";
import { useEvents } from "../hooks/useEvents";

export default function Home() {
  const { events } = useEvents();
  const featured = events.slice(0, 3);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between">
          <div>
            <p className="label-eyebrow">Freshly announced</p>
            <h2 className="mt-2 font-display text-4xl text-mist">FEATURED EVENTS</h2>
          </div>
          <Link to="/events" className="hidden text-sm font-semibold text-spotlight hover:underline sm:block">
            View all →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <Testimonials />
      <Newsletter />
      <FAQ />
    </>
  );
}
