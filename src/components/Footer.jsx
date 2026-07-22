import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link to="/" className="font-display text-2xl text-mist">
            HABBIS <span className="text-spotlight">PULSE</span>
          </Link>
          <p className="mt-2 max-w-xs text-sm text-mist-muted">
            Tickets for the shows worth leaving the house for.
          </p>
        </div>

        <div className="flex gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-mist-muted">Site</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/" className="hover:text-spotlight">Home</Link></li>
              <li><Link to="/events" className="hover:text-spotlight">Events</Link></li>
              <li><Link to="/add-event" className="hover:text-spotlight">Host Event</Link></li>
              <li><Link to="/confirmation" className="hover:text-spotlight">My Tickets</Link></li>
              <li><a href="#faq" className="hover:text-spotlight">FAQ</a></li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-mist-muted">Follow</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#" className="hover:text-spotlight">Instagram</a></li>
              <li><a href="#" className="hover:text-spotlight">X / Twitter</a></li>
            </ul>
          </div>
        </div>
      </div>

      <p className="mt-10 border-t border-night-line pt-6 font-mono text-xs text-mist-muted">
        © {new Date().getFullYear()} Habbis Pulse. Demo project, not a real ticketing service.
      </p>
    </footer>
  );
}
