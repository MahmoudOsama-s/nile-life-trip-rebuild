"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";
import { compressImage } from "../lib/compressImage";
import { t } from "../lib/i18n";
import { useLocale } from "../lib/i18n-client";

export default function ReviewForm({
  tourSlug,
  tourTitle,
}: {
  tourSlug: string;
  tourTitle: string;
}) {
  const locale = useLocale();
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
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
        t(locale, "review.onlyBooked")
      );
      return;
    }

    let avatarUrl: string | null = null;
    if (photoFile) {
      const compressed = await compressImage(photoFile, 256, 0.8);
      const fileName = `${Date.now()}-${compressed.name}`;
      const { error: uploadError } = await supabase.storage
        .from("review-avatars")
        .upload(fileName, compressed);
      if (uploadError) {
        setErrorMsg(t(locale, "review.uploadError", { message: uploadError.message }));
        return;
      }
      const { data } = supabase.storage.from("review-avatars").getPublicUrl(fileName);
      avatarUrl = data.publicUrl;
    }

    const { error } = await supabase.from("reviews").insert({
      tour_slug: tourSlug,
      tour_title: tourTitle,
      name: name,
      rating: rating,
      comment: comment,
      avatar_url: avatarUrl,
    });

    if (error) {
      setErrorMsg(t(locale, "review.sendError", { message: error.message }));
      return;
    }

    setSent(true);
  }

  if (sent) {
    return (
      <p className="font-bold text-nile">
        {t(locale, "review.success", { name })}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl bg-white p-4 shadow"
    >
      <h2 className="text-xl font-bold text-nile">{t(locale, "review.title")}</h2>
      <input
        type="text"
        placeholder={t(locale, "review.namePlaceholder")}
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded border p-2 text-gray-900"
      />
      <div className="flex items-center gap-1" role="radiogroup" aria-label={t(locale, "review.yourRating")}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            aria-label={t(locale, star > 1 ? "review.stars" : "review.star", { n: star })}
            className={`text-3xl leading-none ${star <= rating ? "text-gold" : "text-gray-300"}`}
          >
            ★
          </button>
        ))}
      </div>
      <textarea
        placeholder={t(locale, "review.commentPlaceholder")}
        required
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full rounded border p-2 text-gray-900"
      />
      <label className="block text-sm font-bold text-nile">{t(locale, "review.photoOptional")}</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)}
        className="w-full rounded border p-2 text-gray-900"
      />
      {errorMsg && <p className="text-red-600">{errorMsg}</p>}
      <button
        type="submit"
        className="w-full rounded-full bg-nile px-6 py-3 font-bold text-sand"
      >
        {t(locale, "review.send")}
      </button>
    </form>
  );
}
