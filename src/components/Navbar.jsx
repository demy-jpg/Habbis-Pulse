import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/events", label: "Events" },
  { to: "/add-event", label: "Host Event" },
  { to: "/confirmation", label: "My Tickets" },
  { to: "/#faq", label: "FAQ" },
];

export default function Navbar({ onOpenCart }) {
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();

  const linkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition hover:text-spotlight ${
      isActive ? "text-spotlight" : "text-mist"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-night-line/70 bg-night/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="font-display text-2xl tracking-wide text-mist">
          HABBIS <span className="text-spotlight">PULSE</span>
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === "/"}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative rounded-stub border border-night-line px-4 py-2 text-sm font-semibold text-mist transition hover:border-spotlight hover:text-spotlight"
            aria-label={`Open cart, ${itemCount} tickets`}
          >
            Cart
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-spotlight font-mono text-[11px] font-bold text-night">
                {itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="block h-0.5 w-6 bg-mist" />
            <span className="mt-1.5 block h-0.5 w-6 bg-mist" />
            <span className="mt-1.5 block h-0.5 w-6 bg-mist" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-night-line px-6 py-4 md:hidden">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={linkClass}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
