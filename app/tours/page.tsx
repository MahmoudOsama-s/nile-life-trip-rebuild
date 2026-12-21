import { supabase } from "../lib/supabase";
import Image from "next/image";
import ToursFilter from "../components/ToursFilter";
export const metadata = { alternates: { canonical: "/tours" }, title: "Day Tours, Half-Day Tours & Nile Cruises", description: "Browse private day tours and half-day tours in Cairo, Giza, Alexandria and Fayoum, plus Nile dinner cruises. Hotel pickup and WhatsApp confirmation." };
export const instant = false;

export default async function Tours({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  const { filter } = await searchParams;
  const { data: tours, error } = await supabase
    .from("tours")
    .select("*")
    .order("id");

  if (error || !tours) {
    return (
      <main className="p-6">
        <h1 className="text-2xl font-bold">Could not load tours</h1>
        <p className="text-gray-600">Please try again later.</p>
      </main>
    );
  }

  return (
    <main className="bg-sand">
      <section className="grid pt-28 md:grid-cols-2">
        <div className="flex flex-col justify-center space-y-4 bg-nile p-8 text-sand md:p-14">
          <p className="font-bold tracking-widest text-gold">OUR TOURS</p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">Where to today?</h1>
          <p className="text-lg text-sand/90">Day tours in Cairo, Giza and Alexandria, plus Nile dinner cruises — private guide, hotel pickup, and WhatsApp confirmation.</p>
          <p className="text-sand/80">Pick a city below, or use the filters to find your perfect day.</p>
        </div>
        <div className="relative min-h-[300px] md:min-h-[460px]">
          <Image src="/nile-cruise-sunset.webp" alt="Nile cruise at sunset" fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
          <div className="absolute bottom-4 left-4 rounded-2xl border border-white/30 bg-nile/70 px-5 py-3 font-bold text-sand backdrop-blur-md">See Egypt in One Perfect Day</div>
        </div>
      </section>
      <div className="mx-auto max-w-[1440px] p-6 md:p-10">
        <ToursFilter tours={tours} initialTab={filter ?? "All"} />
      </div>
    </main>
  );
}
