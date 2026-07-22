import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | success | error

  function handleSubmit(e) {
    e.preventDefault();
    const isValid = /^\S+@\S+\.\S+$/.test(email);
    if (!isValid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  }

  return (
    <section className="border-y border-night-line bg-night-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-3xl text-mist">
            NEVER MISS A DROP
          </h2>
          <p className="mt-2 max-w-md text-sm text-mist-muted">
            Get new listings and presale codes before they go public. One
            email a week, unsubscribe anytime.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-2 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            placeholder="you@email.com"
            className="w-full rounded-stub border border-night-line bg-night px-4 py-2.5 text-sm text-mist placeholder:text-mist-muted focus:border-spotlight focus:outline-none"
          />
          <button type="submit" className="btn-primary shrink-0">
            Subscribe
          </button>
        </form>
      </div>
      {status === "success" && (
        <p className="mx-auto max-w-6xl px-6 pb-6 text-sm text-marquee">You're on the list.</p>
      )}
      {status === "error" && (
        <p className="mx-auto max-w-6xl px-6 pb-6 text-sm text-spotlight">
          That doesn't look like a valid email — try again.
        </p>
      )}
    </section>
  );
}
