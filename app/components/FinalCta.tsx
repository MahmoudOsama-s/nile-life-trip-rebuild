import Link from "next/link";
import Image from "next/image";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden rounded-3xl text-center">
      <Image src="/giza-pyramids.jpg" alt="Giza Pyramids" fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-nile/75" />
      <div className="relative space-y-4 p-10 md:p-16">
        <h2 className="text-3xl font-bold text-sand md:text-4xl">Ready for your perfect day?</h2>
        <p className="mx-auto max-w-xl text-lg text-sand/90">Browse our tours, pick your day in Egypt, and we confirm everything on WhatsApp.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/tours" className="rounded-full bg-gold px-8 py-3 font-bold text-nile shadow-lg">Browse Tours</Link>
          <a href="https://wa.me/201226036805?text=Hello%20Nile%20Life%20Trip%2C%20I%20found%20you%20on%20your%20website%20(nilelifetrip.com).%20I%20need%20help%20planning%20my%20trip." target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/40 bg-white/15 px-8 py-3 font-bold text-sand backdrop-blur-md">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
