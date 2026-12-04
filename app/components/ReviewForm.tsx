"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function ReviewForm({
  tourSlug,
  tourTitle,
}: {
  tourSlug: string;
  tourTitle: string;
}) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    setErrorMsg("");

    const { data: bookings } = await supabase
      .from("bookings")
      .select("id")
      .eq("name", name)
      .eq("tour_title", tourTitle);

    if (!bookings || bookings.length === 0) {
      setErrorMsg(
        "Sorry, only customers who booked this tour can leave a review."
      );
      return;
    }

    const { error } = await supabase.from("reviews").insert({
      tour_slug: tourSlug,
      tour_title: tourTitle,
      name: name,
      rating: rating,
      comment: comment,
    });

    if (error) {
      setErrorMsg("Could not send your review. Please try again.");
      return;
    }

    setSent(true);
  }

  if (sent) {
    return (
      <p className="font-bold text-nile">
        Thanks {name}! Your review was received and is waiting for approval.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl bg-white p-4 shadow"
    >
      <h2 className="text-xl font-bold text-gray-900">Leave a review</h2>
      <input
        type="text"
        placeholder="Your name, as in your booking"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded border p-2 text-gray-900"
      />
      <input
        type="number"
        min={1}
        max={5}
        required
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="w-full rounded border p-2 text-gray-900"
      />
      <textarea
        placeholder="How was your day?"
        required
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full rounded border p-2 text-gray-900"
      />
      {errorMsg && <p className="text-red-600">{errorMsg}</p>}
      <button
        type="submit"
        className="rounded-full bg-nile px-6 py-2 font-bold text-sand"
      >
        Send review
      </button>
    </form>
  );
}
