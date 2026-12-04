"use client";

import { useState } from "react";

const QA = [
  { q: "How do I book a tour?", a: "Fill the booking form on the tour page, or message us on WhatsApp. We confirm the day with you and agree on the details." },
  { q: "How do I pay?", a: "You transfer part of the amount as a deposit, and pay the rest on the day of the tour. No online payment is needed." },
  { q: "Is the tour private?", a: "Yes, our day tours are private — just you, your group and your local guide." },
  { q: "What is included in the price?", a: "A local guide, private transport and entrance tickets are included. Personal expenses and tips are not included." },
  { q: "Can I change my booking date?", a: "Yes, message us on WhatsApp and we will move your booking to another day if it is available." },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="space-y-6">
      <div className="text-center">
        <p className="font-bold tracking-widest text-gold">QUESTIONS?</p>
        <h2 className="text-3xl font-bold text-nile">Frequently asked questions</h2>
      </div>
      <div className="mx-auto max-w-3xl space-y-3">
        {QA.map((item, i) => (
          <div key={item.q} className="overflow-hidden rounded-3xl border border-white/40 bg-white/70 shadow-lg backdrop-blur-md">
            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between p-5 text-left font-bold text-nile">
              {item.q}<span className="text-gold">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <p className="px-5 pb-5 text-gray-600">{item.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
