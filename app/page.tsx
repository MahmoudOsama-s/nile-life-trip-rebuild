import { connection } from "next/server";
import { supabase } from "./lib/supabase";
import Hero from "./components/Hero";
import ChooseYourDay from "./components/ChooseYourDay";
import Gallery from "./components/Gallery";
import PopularTours from "./components/PopularTours";
import WhyUs from "./components/WhyUs";
import BookingSteps from "./components/BookingSteps";
import Reviews from "./components/Reviews";
import Faq from "./components/Faq";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import BlogSection from "./components/BlogSection";
import { localePath, t } from "./lib/i18n";
import { localizeTour } from "./lib/content-es";
import { getLocale } from "./lib/i18n-server";
export const instant = false;

export async function generateMetadata() {
  const locale = await getLocale();
  return {
    alternates: {
      canonical: localePath(locale, "/"),
      languages: { en: "/", es: "/es", fr: "/fr", ru: "/ru", tr: "/tr", de: "/de", "x-default": "/" },
    },
    title: t(locale, "meta.home.title"),
    description: t(locale, "meta.home.description"),
    openGraph: { title: t(locale, "meta.home.title"), description: t(locale, "meta.home.description") },
  };
}

export default async function Home() {
  // Opt out of static caching (Next.js 16.5 Cache Components):
  // the home page must refetch tours and gallery order on every visit.
  await connection();
  const locale = await getLocale();
  const { data: tours, error } = await supabase
    .from("tours")
    .select("*")
    .order("id");
  const { data: galleryPhotos } = await supabase
    .from("gallery_photos")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <main className="bg-sand">
      <Hero />
      <div className="space-y-16 p-6 md:p-10">
        <ChooseYourDay />
        {tours && <PopularTours tours={tours.map((tour) => localizeTour(locale, tour))} />}
        <Gallery photos={galleryPhotos ?? []} />
        <WhyUs />
        <BookingSteps />
        <Reviews />
        <AboutSection />
        <BlogSection />
        <Faq />
        <ContactSection />
        
      </div>
    </main>
  );
}
