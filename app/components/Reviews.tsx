import { supabase } from "../lib/supabase";
import Image from "next/image";

export default async function Reviews() {
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(6);

  if (!reviews || reviews.length === 0) {
    return (
      <section className="space-y-4 rounded-3xl bg-nile p-8 text-center text-sand md:p-12">
        <p className="font-bold tracking-widest text-gold">WHAT OUR GUESTS SAY</p>
        <h2 className="text-3xl font-bold">Loved by our guests</h2>
        <p className="text-xl text-sand/80">No reviews yet — be the first to share your day.</p>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-3xl p-6 text-sand md:p-8">
      <Image src="https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785794410_IMG_5109.webp" alt="Nile dinner cruise" fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-nile/85" />
      <div className="relative mb-6 text-center">
        <p className="font-bold tracking-widest text-gold">WHAT OUR GUESTS SAY</p>
        <h2 className="text-3xl font-bold">Loved by our guests</h2>
        <p className="mt-2 font-bold text-gold">★ 5.0 — from real booked guests</p>
      </div>
      <div className="relative grid gap-4 md:grid-cols-3">
        {reviews.map((review) => (
          <figure key={review.id} className="rounded-3xl border border-white/30 bg-white/10 p-6 shadow-lg backdrop-blur-md transition hover:-translate-y-1">
            <p className="font-bold text-gold">{"★".repeat(review.rating)}</p>
            <blockquote className="mt-3 line-clamp-5 leading-relaxed">“{review.comment}”</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              {review.avatar_url ? (
                <Image src={review.avatar_url} alt={review.name} width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-bold text-nile">{review.name.charAt(0)}</span>
              )}
              <span><span className="block font-bold">{review.name}</span><span className="block text-sm text-sand/70">{review.tour_title}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
