"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function BookingForm({ title }: { title: string }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(1);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    setErrorMsg("");

    const { error } = await supabase.from("bookings").insert({
      tour_title: title,
      name: name,
      booking_date: date,
      guests: guests,
    });

    if (error) {
      setErrorMsg("Could not send your booking. Please try again.");
      return;
    }

    setSent(true);
  }

  if (sent) {
    return (
      <p className="font-bold text-nile">
        Thanks {name}! Your booking request for {title} on {date} for{" "}
        {guests} guests was received. We will contact you on WhatsApp to
        confirm.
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
