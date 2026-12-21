import Image from "next/image";
import { supabase } from "../lib/supabase";
import Gallery from "../components/Gallery";
export const instant = false;

export const metadata = {
  alternates: { canonical: "/gallery" },
  title: "Gallery | Nile Life Trip",
  description: "Photos from our day tours in Giza, Cairo, Alexandria and Nile dinner cruises.",
};

export default async function GalleryPage() {
  const { data: photos } = await supabase
    .from("gallery_photos")
    .select("*")
    .order("sort_order", { ascending: true });
  return (
    <main className="bg-sand">
      <section className="relative overflow-hidden">
        <Image src="/alexandria-harbour.jpg" alt="Alexandria harbour" fill className="object-cover" />
        <div className="absolute inset-0 bg-nile/70" />
        <div className="relative mx-auto max-w-[1440px] p-10 pt-32 text-center text-sand md:p-16 md:pt-36">
          <p className="font-bold tracking-widest text-gold">GALLERY</p>
          <h1 className="mt-2 text-5xl font-bold">Egypt through our guests&apos; eyes</h1>
          <p className="mx-auto mt-3 max-w-xl text-sand/90">Real moments from Giza, Cairo, Alexandria and the Nile. Tap a place to see its photos.</p>
        </div>
      </section>
      <div className="mx-auto max-w-[1440px] p-6 md:p-10">
        <Gallery photos={photos ?? []} />
      </div>
    </main>
  );
}
