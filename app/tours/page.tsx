import { supabase } from "../lib/supabase";
import Image from "next/image";
import ToursFilter from "../components/ToursFilter";
import { localePath, t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";
import { localizeTour } from "../lib/content-es";
export async function generateMetadata() {
  const locale = await getLocale();
  return {
    alternates: {
      canonical: localePath(locale, "/tours"),
      languages: { en: "/tours", es: "/es/tours", fr: "/fr/tours", ru: "/ru/tours", tr: "/tr/tours", de: "/de/tours", "x-default": "/tours" },
    },
    title: t(locale, "meta.tours.title"),
    description: t(locale, "meta.tours.description"),
    openGraph: { title: t(locale, "meta.tours.title"), description: t(locale, "meta.tours.description") },
  };
}
export const instant = false;

export default async function Tours({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  const locale = await getLocale();
  const { filter } = await searchParams;
  const { data: tours, error } = await supabase
    .from("tours")
    .select("*")
    .order("id");

  if (error || !tours) {
    return (
      <main className="p-6">
        <h1 className="text-2xl font-bold">{t(locale, "tours.loadError.title")}</h1>
        <p className="text-gray-600">{t(locale, "tours.loadError.text")}</p>
      </main>
    );
  }

  return (
    <main className="bg-sand">
      <section className="grid pt-28 md:grid-cols-2">
        <div className="flex flex-col justify-center space-y-4 bg-nile p-8 text-sand md:p-14">
          <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "tours.eyebrow")}</p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">{t(locale, "tours.title")}</h1>
          <p className="text-lg text-sand/90">{t(locale, "tours.subtitle")}</p>
          <p className="text-sand/80">{t(locale, "tours.pickCity")}</p>
        </div>
        <div className="relative min-h-[300px] md:min-h-[460px]">
          <Image src="/nile-cruise-sunset.webp" alt={t(locale, "tours.imageAlt")} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
          <div className="absolute bottom-4 left-4 rounded-2xl border border-white/30 bg-nile/70 px-5 py-3 font-bold text-sand backdrop-blur-md">{t(locale, "common.tagline")}</div>
        </div>
      </section>
      <div className="mx-auto max-w-[1440px] p-6 md:p-10">
        <ToursFilter tours={tours.map((tour) => localizeTour(locale, tour))} initialTab={filter ?? "All"} />
      </div>
    </main>
  );
}
