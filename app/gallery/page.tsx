import Image from "next/image";
import { supabase } from "../lib/supabase";
import Gallery from "../components/Gallery";
import { localePath, t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";
export const instant = false;

export async function generateMetadata() {
  const locale = await getLocale();
  return {
    alternates: {
      canonical: localePath(locale, "/gallery"),
      languages: { en: "/gallery", es: "/es/gallery", fr: "/fr/gallery", ru: "/ru/gallery", tr: "/tr/gallery", de: "/de/gallery", "x-default": "/gallery" },
    },
    title: t(locale, "meta.gallery.title"),
    description: t(locale, "meta.gallery.description"),
    openGraph: { title: t(locale, "meta.gallery.title"), description: t(locale, "meta.gallery.description") },
  };
}

export default async function GalleryPage() {
  const locale = await getLocale();
  const { data: photos } = await supabase
    .from("gallery_photos")
    .select("*")
    .order("sort_order", { ascending: true });
  return (
    <main className="bg-sand">
      <section className="relative overflow-hidden">
        <Image src="/alexandria-harbour.jpg" alt={t(locale, "galleryPage.imageAlt")} fill className="object-cover" />
        <div className="absolute inset-0 bg-nile/70" />
        <div className="relative mx-auto max-w-[1440px] p-10 pt-32 text-center text-sand md:p-16 md:pt-36">
          <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "gallery.eyebrow")}</p>
          <h1 className="mt-2 text-5xl font-bold">{t(locale, "galleryPage.title")}</h1>
          <p className="mx-auto mt-3 max-w-xl text-sand/90">{t(locale, "galleryPage.subtitle")}</p>
        </div>
      </section>
      <div className="mx-auto max-w-[1440px] p-6 md:p-10">
        <Gallery photos={photos ?? []} />
      </div>
    </main>
  );
}
