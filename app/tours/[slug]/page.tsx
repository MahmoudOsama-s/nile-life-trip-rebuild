import BookingForm from "../../components/BookingForm";
import { supabase } from "../../lib/supabase";
import RichText from "../../components/RichText";
import ReviewForm from "../../components/ReviewForm";
import ReviewsList from "../../components/ReviewsList";
import TourGallery from "../../components/TourGallery";
import Link from "next/link";
export const instant = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data: tour } = await supabase
    .from("tours")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!tour) {
    return {
      title: "Tour not found | Nile Life Trip",
      description: "This tour does not exist.",
    };
  }

  return {
    alternates: { canonical: `/tours/${slug}` },
    title: tour.seo_title ?? `${tour.title} | Nile Life Trip`,
    description: tour.seo_description ?? tour.description,
    openGraph: {
      title: tour.seo_title ?? `${tour.title} | Nile Life Trip`,
      description: tour.seo_description ?? tour.description,
      images: tour.image ? [{ url: tour.image }] : [],
    },
  };
}
export default async function TourDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: tour, error } = await supabase
    .from("tours")
    .select("*")
    .eq("slug", slug)
    .single();

  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("tour_slug", slug)
    .eq("approved", true)
    .order("created_at", { ascending: false });

  if (error || !tour) {
    return (
      <main className="p-6 pt-32">
        <h1 className="text-2xl font-bold">Tour not found</h1>
        <Link href="/tours" className="font-bold text-nile">← Back to Tours</Link>
      </main>
    );
  }

  const included: string[] = tour.included ?? ["Local guide", "Private transport", "Entrance tickets"];
  const excluded: string[] = tour.excluded ?? ["Personal expenses", "Tips"];
  const gallery: string[] = (tour.images && tour.images.length > 0 ? tour.images : [tour.image]).filter(Boolean) as string[];

  return (
    <main className="mx-auto max-w-[1440px] space-y-8 bg-sand p-6 pt-32">
      <Link href="/tours" className="font-bold text-nile">← Back to Tours</Link>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div>
            <p className="font-bold text-gold">{tour.city} • {tour.duration}h</p>
            <h1 className="text-3xl font-bold text-nile md:text-4xl">{tour.title}</h1>
            {tour.rating && <p className="mt-2 font-bold text-gold">★ {tour.rating} — Loved by our guests</p>}
          </div>
          <TourGallery images={gallery} title={tour.title} />
          <div className="rounded-3xl border border-nile/10 bg-white p-6 shadow-sm md:p-8"><p className="mb-3 font-bold tracking-widest text-gold">ABOUT THIS TOUR</p><RichText text={tour.description} className="text-lg leading-relaxed text-gray-700" /></div>
          <div className="grid items-start gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-md">
              <h2 className="text-xl font-bold text-nile">Included <span className="text-green-600">✓</span></h2>
              <ul className="mt-3 space-y-2">
                {included.map((item: string) => <li key={item} className="flex gap-2"><span className="font-bold text-green-600">✓</span><span>{item}</span></li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-md">
              <h2 className="text-xl font-bold text-nile">Excluded <span className="text-red-600">✕</span></h2>
              <ul className="mt-3 space-y-2">
                {excluded.map((item: string) => <li key={item} className="flex gap-2"><span className="font-bold text-red-600">✕</span><span>{item}</span></li>)}
              </ul>
            </div>
          </div>
          <ReviewForm tourSlug={tour.slug} tourTitle={tour.title} />
          <ReviewsList reviews={reviews ?? []} />
        </div>
        <aside className="h-fit space-y-4 rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md lg:sticky lg:top-24">
          <p className="text-3xl font-bold text-nile">
            From ${tour.price}{" "}
            {tour.old_price && <span className="text-lg font-normal text-gray-400 line-through">${tour.old_price}</span>}
          </p>
          <p className="text-gray-600">{tour.city} • {tour.duration}h • ★ {tour.rating ?? "—"}</p>
          <a href={`https://wa.me/201226036805?text=${encodeURIComponent(`Hello Nile Life Trip, I want to book: ${tour.title} - $${tour.price} (from your website nilelifetrip.com)`)}`} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-gold px-6 py-3 text-center font-bold text-nile">WhatsApp to Book</a>
          <p className="text-center text-sm text-gray-600">🌍 Guide available in English, Spanish, French, Russian & Turkish</p>
          <BookingForm title={tour.title} />
        </aside>
      </div>
    </main>
  );
}
