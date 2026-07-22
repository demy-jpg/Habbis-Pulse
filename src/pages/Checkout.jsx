import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatDate } from "../data/events";

const FEE_RATE = 0; // Habbis Pulse doesn't add checkout fees — see FAQ.

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Enter the name on the order.";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Enter a valid email.";
  if (!/^\d{13,19}$/.test(form.cardNumber.replace(/\s/g, "")))
    errors.cardNumber = "Card number should be 13–19 digits.";
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry))
    errors.expiry = "Use MM/YY format.";
  if (!/^\d{3,4}$/.test(form.cvc)) errors.cvc = "3 or 4 digits.";
  return errors;
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });
  const [errors, setErrors] = useState({});
  const fees = subtotal * FEE_RATE;
  const total = subtotal + fees;

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // In a real app this would call a payment API. Here we simulate success,
    // stash a lightweight order record for the confirmation page, and clear
    // the cart.
    const order = {
      id: `HP-${Date.now().toString(36).toUpperCase()}`,
      name: form.name,
      email: form.email,
      items,
      total,
    };
    sessionStorage.setItem("habbispulse.lastOrder", JSON.stringify(order));
    clearCart();
    navigate("/confirmation");
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl text-mist">Your cart is empty</h1>
        <p className="mt-2 text-mist-muted">Pick an event and grab a tier to get started.</p>
        <Link to="/events" className="btn-primary mt-6 inline-flex">
          Browse events
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-display text-4xl text-mist">CHECKOUT</h1>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <div>
            <p className="label-eyebrow mb-4">Attendee</p>
            <Field
              label="Name on order"
              value={form.name}
              onChange={(v) => handleChange("name", v)}
              error={errors.name}
              autoComplete="name"
            />
            <Field
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) => handleChange("email", v)}
              error={errors.email}
              autoComplete="email"
            />
          </div>

          <div>
            <p className="label-eyebrow mb-4">Payment</p>
            <Field
              label="Card number"
              value={form.cardNumber}
              onChange={(v) => handleChange("cardNumber", v)}
              error={errors.cardNumber}
              placeholder="4242 4242 4242 4242"
              autoComplete="cc-number"
            />
            <div className="grid grid-cols-2 gap-4">
              <Field
                label="Expiry"
                value={form.expiry}
                onChange={(v) => handleChange("expiry", v)}
                error={errors.expiry}
                placeholder="MM/YY"
                autoComplete="cc-exp"
              />
              <Field
                label="CVC"
                value={form.cvc}
                onChange={(v) => handleChange("cvc", v)}
                error={errors.cvc}
                placeholder="123"
                autoComplete="cc-csc"
              />
            </div>
            <p className="mt-1 text-xs text-mist-muted">
              This is a demo — no real payment is processed. Any values that pass validation will work.
            </p>
          </div>

          <button type="submit" className="btn-primary mt-2">
            Pay ${total.toFixed(2)}
          </button>
        </form>

        <div className="ticket-stub h-fit p-6">
          <p className="label-eyebrow">Order summary</p>
          <ul className="mt-4 flex flex-col gap-4">
            {items.map((item) => (
              <li key={item.key} className="flex justify-between text-sm">
                <div>
                  <p className="font-medium text-mist">{item.eventTitle}</p>
                  <p className="text-mist-muted">
                    {formatDate(item.eventDate)} · {item.tierName} × {item.quantity}
                  </p>
                </div>
                <span className="font-mono text-spotlight">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>

          <div className="my-6 border-t border-dashed border-night-line" />

          <div className="flex justify-between text-sm text-mist-muted">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-mist-muted">
            <span>Fees</span>
            <span>$0.00</span>
          </div>
          <div className="mt-3 flex justify-between font-mono text-lg text-mist">
            <span>Total</span>
            <span className="text-spotlight">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, ...inputProps }) {
  return (
    <label className="mb-4 block text-sm">
      <span className="mb-1.5 block text-mist-muted">{label}</span>
      <input
        {...inputProps}
        onChange={(e) => inputProps.onChange(e.target.value)}
        className={`w-full rounded-stub border bg-night-surface px-4 py-2.5 text-mist placeholder:text-mist-muted focus:outline-none ${
          error ? "border-spotlight" : "border-night-line focus:border-spotlight"
        }`}
      />
      {error && <span className="mt-1 block text-xs text-spotlight">{error}</span>}
    </label>
  );
}
