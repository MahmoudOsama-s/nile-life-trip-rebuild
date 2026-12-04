import BookingForm from "../../components/BookingForm";
import { supabase } from "../../lib/supabase";
import ReviewForm from "../../components/ReviewForm";
import ReviewsList from "../../components/ReviewsList";
import Image from "next/image";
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
    title: `${tour.title} | Nile Life Trip`,
    description: tour.description,
  };
}
export async function generateStaticParams() {
  const { data: tours } = await supabase.from("tours").select("slug");
  return (tours ?? []).map((tour) => ({ slug: tour.slug }));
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
      <main className="p-6">
        <h1 className="text-2xl font-bold">Tour not found</h1>
        <Link href="/tours" className="font-bold text-nile">← Back to Tours</Link>
      </main>
    );
  }

  const included: string[] = tour.included ?? ["Local guide", "Private transport", "Entrance tickets"];
  const excluded: string[] = tour.excluded ?? ["Personal expenses", "Tips"];
  const gallery = [tour.image, "/giza-pyramids.jpg", "/nile-cruise-sunset.webp", "/alexandria-harbour.jpg"].filter(Boolean) as string[];

  return (
    <main className="mx-auto max-w-6xl space-y-8 p-6">
      <Link href="/tours" className="font-bold text-nile">← Back to Tours</Link>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div>
            <p className="font-bold text-gold">{tour.city} • {tour.duration}</p>
            <h1 className="text-3xl font-bold text-nile md:text-4xl">{tour.title}</h1>
            {tour.rating && <p className="mt-2 font-bold text-gold">★ {tour.rating}</p>}
          </div>
          {tour.image && (
            <Image src={tour.image} alt={tour.title} width={1200} height={800} className="h-96 w-full rounded-3xl object-cover shadow-lg" />
          )}
          <div className="grid grid-cols-4 gap-3">
            {gallery.slice(0, 4).map((src, i) => (
              <Image key={i} src={src} alt={`${tour.title} photo ${i + 1}`} width={300} height={200} className="h-20 w-full rounded-xl object-cover" />
            ))}
          </div>
          <p className="text-lg leading-relaxed text-gray-700">{tour.description}</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-md">
              <h2 className="text-xl font-bold text-nile">Included ✓</h2>
              <ul className="mt-3 space-y-2">
                {included.map((item: string) => <li key={item}>✓ {item}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-md">
              <h2 className="text-xl font-bold text-nile">Excluded ✕</h2>
              <ul className="mt-3 space-y-2">
                {excluded.map((item: string) => <li key={item}>✕ {item}</li>)}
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
          <p className="text-gray-600">{tour.city} • {tour.duration}</p>
          <a href={`https://wa.me/201060576267?text=${encodeURIComponent(`Hello Nile Life Trip, I want to book: ${tour.title} - $${tour.price}`)}`} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-gold px-6 py-3 text-center font-bold text-nile">WhatsApp to Book</a>
          <BookingForm title={tour.title} />
        </aside>
      </div>
    </main>
  );
}
