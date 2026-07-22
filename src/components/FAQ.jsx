import { useState } from "react";

const QUESTIONS = [
  {
    q: "When do I receive my tickets?",
    a: "Immediately after checkout. You'll land on a confirmation page with your ticket stubs, and a copy is emailed to you as well.",
  },
  {
    q: "Can I get a refund if an event is cancelled?",
    a: "Yes — if an event is cancelled or rescheduled, you're refunded in full automatically. No need to contact support.",
  },
  {
    q: "Is there a fee added at checkout?",
    a: "No. The price you see on the ticket tier is the price you pay. We don't add service fees at the last step.",
  },
  {
    q: "Can I transfer a ticket to a friend?",
    a: "Yes, tickets are name-optional. Share the QR code from your confirmation page and it scans like the original.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-20">
      <p className="label-eyebrow">Good to know</p>
      <h2 className="mt-2 font-display text-4xl text-mist">FAQ</h2>

      <div className="mt-8 divide-y divide-night-line border-y border-night-line">
        {QUESTIONS.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between py-5 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-medium text-mist">{item.q}</span>
                <span className="text-spotlight">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && <p className="pb-5 text-sm text-mist-muted">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
