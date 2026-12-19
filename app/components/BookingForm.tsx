"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function BookingForm({ title }: { title: string }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(1);
  const [phone, setPhone] = useState("");
  const [bookingCode, setBookingCode] = useState("");
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    setErrorMsg("");

    const code = "NLT-" + Math.floor(100000 + Math.random() * 900000);
    let { error } = await supabase.from("bookings").insert({
      tour_title: title, name: name, booking_date: date, guests: guests,
      phone: phone, booking_code: code, status: "pending",
    });
    if (error) {
      ({ error } = await supabase.from("bookings").insert({
        tour_title: title, name: name, booking_date: date, guests: guests,
      }));
    }
    setBookingCode(code);

    if (error) {
      setErrorMsg("Could not send your booking. Please try again.");
      return;
    }

    fetch("/api/notify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subject: `New booking: ${title}`, Tour: title, Name: name, WhatsApp: phone, Date: date, Guests: guests, "Booking code": code }) }).catch(() => {});
    setSent(true);
  }

  if (sent) {
    return (
      <p className="font-bold text-nile">
        Thanks {name}! Your booking request for {title} on {date} for{" "}
        {guests} guests was received. Your booking code is{" "}
        <b>{bookingCode}</b> — keep it to follow your trip on the My Booking
        page. We will contact you on WhatsApp to confirm.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl bg-white p-4 shadow"
    >
      <h2 className="text-xl font-bold text-nile">Book this tour</h2>

      <label className="block text-sm font-bold text-nile">Your name</label>
      <input
        type="text"
        placeholder="Your name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded border p-2 text-gray-900"
      />

      <label className="block text-sm font-bold text-nile">WhatsApp number</label>
      <input type="tel" placeholder="+20 1xx xxx xxxx" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded border p-2 text-gray-900" />

      <label className="block text-sm font-bold text-nile">Date</label>
      <input
        type="date"
        required
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full rounded border p-2 text-gray-900"
      />

      <label className="block text-sm font-bold text-nile">Guests</label>
      <input
        type="number"
        min={1}
        value={guests}
        onChange={(e) => setGuests(Number(e.target.value))}
        className="w-full rounded border p-2 text-gray-900"
      />

      {errorMsg && <p className="text-red-600">{errorMsg}</p>}

      <button
        type="submit"
        className="w-full rounded-full bg-nile px-6 py-3 font-bold text-sand"
      >
        Send booking request
      </button>
    </form>
  );
}
