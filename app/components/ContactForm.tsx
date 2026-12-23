"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";
import { t } from "../lib/i18n";
import { useLocale } from "../lib/i18n-client";

export default function ContactForm() {
  const locale = useLocale();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tour, setTour] = useState("Giza Pyramids Day Tour");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    setErrorMsg("");
    await supabase.from("messages").insert({ name, phone, tour, message });
    const res = await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject: `New contact message: ${tour}`, Name: name, WhatsApp: phone, Tour: tour, Message: message }),
    }).catch(() => null);
    if (!res || !res.ok) {
      setErrorMsg(t(locale, "contactForm.error"));
      return;
    }
    setSent(true);
  }

  if (sent) return <p className="font-bold text-nile">{t(locale, "contactForm.success", { name })}</p>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold text-nile">{t(locale, "contactForm.title")}</h2>
      <input placeholder={t(locale, "contactForm.name")} required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-full border px-4 py-3" />
      <input placeholder={t(locale, "contactForm.whatsapp")} required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-full border px-4 py-3" />
      <select value={tour} onChange={(e) => setTour(e.target.value)} className="w-full rounded-full border px-4 py-3">
        <option value="Giza Pyramids Day Tour">{t(locale, "contactForm.tour.giza")}</option>
        <option value="Cairo Old City Tour">{t(locale, "contactForm.tour.cairo")}</option>
        <option value="Alexandria Day Tour">{t(locale, "contactForm.tour.alexandria")}</option>
        <option value="Nile Dinner Cruise">{t(locale, "contactForm.tour.cruise")}</option>
        <option value="Something else">{t(locale, "contactForm.tour.other")}</option>
      </select>
      <textarea placeholder={t(locale, "contactForm.message")} rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} className="w-full rounded-3xl border px-4 py-3" />
      {errorMsg && <p className="text-red-600">{errorMsg}</p>}
      <button type="submit" className="block w-full rounded-full bg-nile px-6 py-3 text-center font-bold text-sand">{t(locale, "contactForm.send")}</button>
      <p className="text-center text-sm text-gray-500">{t(locale, "contactForm.replyNote")}</p>
    </form>
  );
}
