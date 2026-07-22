import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatDate } from "../data/events";

export default function CartDrawer({ open, onClose }) {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-night/70 transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col border-l border-night-line bg-night-surface transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Ticket cart"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-night-line px-6 py-5">
          <h2 className="font-display text-xl text-mist">Your tickets</h2>
          <button type="button" onClick={onClose} aria-label="Close cart" className="text-mist-muted hover:text-spotlight">
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <p className="mt-10 text-center text-sm text-mist-muted">
              No tickets yet. Find something worth going out for.
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li key={item.key} className="ticket-stub p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-mist">{item.eventTitle}</p>
                      <p className="text-xs text-mist-muted">
                        {formatDate(item.eventDate)} · {item.tierName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      className="text-xs text-mist-muted hover:text-spotlight"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center rounded-stub border border-night-line">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        className="px-2.5 py-1 text-mist-muted hover:text-spotlight"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-mono text-sm">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        className="px-2.5 py-1 text-mist-muted hover:text-spotlight"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-mono text-sm text-spotlight">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-night-line px-6 py-5">
          <div className="mb-4 flex items-center justify-between font-mono text-sm">
            <span className="text-mist-muted">Subtotal</span>
            <span className="text-lg text-spotlight">${subtotal.toFixed(2)}</span>
          </div>
          <Link
            to="/checkout"
            onClick={onClose}
            className={`btn-primary w-full ${items.length === 0 ? "pointer-events-none opacity-50" : ""}`}
          >
            Checkout
          </Link>
        </div>
      </aside>
    </>
  );
}
