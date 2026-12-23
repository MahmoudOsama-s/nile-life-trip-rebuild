import { supabase } from "../lib/supabase";
import Image from "next/image";
import Avatar from "./Avatar";
import { t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";

export default async function Reviews() {
  const locale = await getLocale();
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(6);

  if (!reviews || reviews.length === 0) {
    return (
      <section className="space-y-4 rounded-3xl bg-nile p-8 text-center text-sand md:p-12">
        <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "reviews.eyebrow")}</p>
        <h2 className="text-3xl font-bold">{t(locale, "reviews.title")}</h2>
        <p className="text-xl text-sand/80">{t(locale, "reviews.noneYet")}</p>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-3xl p-4 text-sand sm:p-6 md:p-8">
      <Image src="https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785794410_IMG_5109.webp" alt={t(locale, "reviews.imageAlt")} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-nile/85" />
      <div className="relative mb-6 text-center">
        <p className="break-words text-sm font-bold tracking-wide text-gold sm:tracking-widest">{t(locale, "reviews.eyebrow")}</p>
        <h2 className="break-words text-2xl font-bold sm:text-3xl">{t(locale, "reviews.title")}</h2>
        <p className="mt-2 break-words font-bold text-gold">{t(locale, "reviews.fromRealGuests")}</p>
      </div>
      <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <figure key={review.id} className="min-w-0 rounded-3xl border border-white/30 bg-white/10 p-5 shadow-lg backdrop-blur-md transition hover:-translate-y-1 sm:p-6">
            <p className="font-bold text-gold">{"★".repeat(review.rating)}</p>
            <blockquote className="mt-3 line-clamp-5 break-words leading-relaxed [overflow-wrap:anywhere]">“{review.comment}”</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <Avatar src={review.avatar_url} name={review.name} />
              <span className="min-w-0"><span className="block break-words font-bold">{review.name}</span><span className="block break-words text-sm text-sand/70">{review.tour_title}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
