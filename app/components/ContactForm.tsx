"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function ContactForm() {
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
      setErrorMsg("Could not send your message. Please try WhatsApp instead.");
      return;
    }
    setSent(true);
  }

  if (sent) return <p className="font-bold text-nile">Thanks {name}! Your message was received. We will reply soon.</p>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold text-nile">Send us a message</h2>
      <input placeholder="Your name" required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-full border px-4 py-3" />
      <input placeholder="WhatsApp number" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-full border px-4 py-3" />
      <select value={tour} onChange={(e) => setTour(e.target.value)} className="w-full rounded-full border px-4 py-3">
        <option>Giza Pyramids Day Tour</option>
        <option>Cairo Old City Tour</option>
        <option>Alexandria Day Tour</option>
        <option>Nile Dinner Cruise</option>
        <option>Something else</option>
      </select>
      <textarea placeholder="Your message — date, group size, questions..." rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} className="w-full rounded-3xl border px-4 py-3" />
      {errorMsg && <p className="text-red-600">{errorMsg}</p>}
      <button type="submit" className="block w-full rounded-full bg-nile px-6 py-3 text-center font-bold text-sand">Send message</button>
      <p className="text-center text-sm text-gray-500">We reply by WhatsApp and email.</p>
    </form>
  );
}
