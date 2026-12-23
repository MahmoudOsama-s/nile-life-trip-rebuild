"use client";

import { useState } from "react";
import { t } from "../lib/i18n";
import { useLocale } from "../lib/i18n-client";

const QA = [1, 2, 3, 4, 5].map((n) => ({ qKey: `faq.${n}.q`, aKey: `faq.${n}.a` }));

export default function Faq() {
  const locale = useLocale();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="space-y-6">
      <div className="text-center">
        <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "faq.eyebrow")}</p>
        <h2 className="text-3xl font-bold text-nile">{t(locale, "faq.title")}</h2>
      </div>
      <div className="mx-auto max-w-3xl space-y-3">
        {QA.map((item, i) => (
          <div key={item.qKey} className="overflow-hidden rounded-3xl border border-white/40 bg-white/70 shadow-lg backdrop-blur-md">
            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between p-5 text-left font-bold text-nile">
              {t(locale, item.qKey)}<span className="text-gold">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <p className="px-5 pb-5 text-gray-600">{t(locale, item.aKey)}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
