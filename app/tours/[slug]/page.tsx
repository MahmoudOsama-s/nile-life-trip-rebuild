import BookingForm from "../../components/BookingForm";
import { supabase } from "../../lib/supabase";
import RichText from "../../components/RichText";
import ReviewForm from "../../components/ReviewForm";
import ReviewsList from "../../components/ReviewsList";
import TourGallery from "../../components/TourGallery";
import Link from "next/link";
import { localePath, placeName, t, whatsappTourUrl } from "../../lib/i18n";
import { getLocale } from "../../lib/i18n-server";
import { localizeTour } from "../../lib/content-es";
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

  const locale = await getLocale();
  if (!tour) {
    return {
      title: t(locale, "meta.tourNotFound.title"),
      description: t(locale, "meta.tourNotFound.description"),
    };
  }
  const localized = localizeTour(locale, tour);

  return {
    alternates: {
      canonical: localePath(locale, `/tours/${slug}`),
      languages: { en: `/tours/${slug}`, es: `/es/tours/${slug}`, fr: `/fr/tours/${slug}`, ru: `/ru/tours/${slug}`, tr: `/tr/tours/${slug}`, de: `/de/tours/${slug}`, "x-default": `/tours/${slug}` },
    },
    title: localized.seo_title ?? `${localized.title} | Nile Life Trip`,
    description: localized.seo_description ?? localized.description,
    openGraph: {
      title: localized.seo_title ?? `${localized.title} | Nile Life Trip`,
      description: localized.seo_description ?? localized.description,
      images: localized.image ? [{ url: localized.image }] : [],
    },
  };
}
export default async function TourDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = await getLocale();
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
        <h1 className="text-2xl font-bold">{t(locale, "tour.notFound")}</h1>
        <Link href={localePath(locale, "/tours")} className="font-bold text-nile">{t(locale, "tour.backToTours")}</Link>
      </main>
    );
  }

  const localized = localizeTour(locale, tour);
  const included: string[] = localized.included ?? ["Local guide", "Private transport", "Entrance tickets"];
  const excluded: string[] = localized.excluded ?? ["Personal expenses", "Tips"];
  const gallery: string[] = (tour.images && tour.images.length > 0 ? tour.images : [tour.image]).filter(Boolean) as string[];

  return (
    <main className="mx-auto max-w-[1440px] space-y-8 bg-sand p-4 pt-32 sm:p-6">
      <Link href={localePath(locale, "/tours")} className="font-bold text-nile">{t(locale, "tour.backToTours")}</Link>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div>
            <p className="font-bold text-gold">{placeName(locale, tour.city)} • {tour.duration}h</p>
            <h1 className="break-words text-[26px] font-bold leading-tight text-nile sm:text-3xl md:text-4xl">{localized.title}</h1>
            {tour.rating && <p className="mt-2 font-bold text-gold">{t(locale, "tour.lovedByGuests", { rating: tour.rating })}</p>}
          </div>
          <TourGallery images={gallery} title={localized.title} />
          <div className="rounded-3xl border border-nile/10 bg-white p-6 shadow-sm md:p-8"><p className="mb-3 break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "tour.aboutThisTour")}</p><RichText text={localized.description} className="text-lg leading-relaxed text-gray-700" /></div>
          <div className="grid items-start gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-md">
              <h2 className="text-xl font-bold text-nile">{t(locale, "tour.included")} <span className="text-green-600">✓</span></h2>
              <ul className="mt-3 space-y-2">
                {included.map((item: string) => <li key={item} className="flex gap-2"><span className="font-bold text-green-600">✓</span><span className="min-w-0 break-words">{item}</span></li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-md">
              <h2 className="text-xl font-bold text-nile">{t(locale, "tour.excluded")} <span className="text-red-600">✕</span></h2>
              <ul className="mt-3 space-y-2">
                {excluded.map((item: string) => <li key={item} className="flex gap-2"><span className="font-bold text-red-600">✕</span><span className="min-w-0 break-words">{item}</span></li>)}
              </ul>
            </div>
          </div>
          <ReviewForm tourSlug={tour.slug} tourTitle={localized.title} />
          <ReviewsList reviews={reviews ?? []} />
        </div>
        <aside className="h-fit space-y-4 rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md lg:sticky lg:top-24">
          <p className="text-3xl font-bold text-nile">
            {t(locale, "common.from")} ${tour.price}{" "}
            {tour.old_price && <span className="text-lg font-normal text-gray-400 line-through">${tour.old_price}</span>}
          </p>
          <p className="text-gray-600">{placeName(locale, tour.city)} • {tour.duration}h • ★ {tour.rating ?? "—"}</p>
          <a href={whatsappTourUrl(locale, localized.title, tour.price)} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-gold px-6 py-3 text-center font-bold text-nile">{t(locale, "tour.whatsappToBook")}</a>
          <p className="text-center text-sm text-gray-600">{t(locale, "tour.guideLanguages")}</p>
          <BookingForm title={localized.title} />
        </aside>
      </div>
    </main>
  );
}
