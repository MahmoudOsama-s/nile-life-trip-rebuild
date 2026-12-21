import Image from "next/image";
import Link from "next/link";
export const metadata = { alternates: { canonical: "/about" }, title: "About Us", description: "Nile Life Trip specialises in private day tours, half-day tours and Nile dinner cruises in Cairo, Giza, Alexandria and Fayoum." };

const STEPS = [
  { title: "Message us on WhatsApp", text: "Tell us your date, group size and the day you dream of. We reply every day, 9:00 AM – 10:00 PM Cairo time." },
  { title: "Agree everything upfront", text: "Clear price, private guide and hotel pickup in Cairo or Giza. You pay a deposit only to confirm, and the rest on the day." },
  { title: "Your guide meets you", text: "A local guide who was born here meets you at your hotel — no crowded buses, no rushing, your day at your pace." },
  { title: "Live the perfect day", text: "Pyramids, Old Cairo, Alexandria or a dinner cruise on the Nile, with WhatsApp support from the first message to the last stop." },
];

const PHOTOS = [
  { src: "/giza-pyramids.jpg", label: "Giza" },
  { src: "/alexandria-harbour.jpg", label: "Alexandria" },
  { src: "/nile-cruise-sunset.webp", label: "The Nile" },
  { src: "/giza-pyramids.jpg", label: "Cairo days" },
];

export default function About() {
  return (
    <main className="bg-sand">
      <section className="grid pt-28 md:grid-cols-2">
        <div className="flex flex-col justify-center space-y-4 bg-nile p-8 text-sand md:p-14">
          <p className="font-bold tracking-widest text-gold">ABOUT NILE LIFE TRIP</p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">Egypt, the way locals live it</h1>
          <p className="text-lg leading-relaxed text-sand/90">Nile Life Trip started with a simple idea: one day in Egypt should feel like a story, not a checklist. We take you to the Pyramids of Giza, the streets of Old Cairo, the sea of Alexandria, and a dinner cruise on the Nile — with a local guide who loves this country as much as you will.</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link href="/tours" className="rounded-full bg-gold px-6 py-3 font-bold text-nile">Browse Tours</Link>
            <Link href="/contact" className="rounded-full border border-white/40 bg-white/15 px-6 py-3 font-bold text-sand backdrop-blur-md">Contact Us</Link>
          </div>
        </div>
        <div className="relative min-h-[320px] md:min-h-[520px]">
          <Image src="/giza-pyramids.jpg" alt="Giza Pyramids" fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
          <div className="absolute bottom-4 left-4 rounded-2xl border border-white/30 bg-nile/70 px-5 py-3 font-bold text-sand backdrop-blur-md">See Egypt in One Perfect Day</div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-8 p-6 md:p-10">
        <div className="text-center">
          <p className="font-bold tracking-widest text-gold">HOW IT WORKS</p>
          <h2 className="mt-2 text-3xl font-bold text-nile">Your day, in four steps</h2>
        </div>
        <ol className="relative space-y-6 border-l-2 border-dashed border-gold/60 pl-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
              <span className="absolute -left-[52px] top-6 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-lg font-bold text-nile shadow">{i + 1}</span>
              <h3 className="text-xl font-bold text-nile">{s.title}</h3>
              <p className="mt-1 text-gray-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-[1440px] p-6 pb-12 md:p-10 md:pb-16">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {PHOTOS.map((p) => (
            <div key={p.label} className="relative h-44 overflow-hidden rounded-3xl shadow-lg">
              <Image src={p.src} alt={p.label} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
              <span className="absolute bottom-3 left-3 rounded-full bg-nile/80 px-3 py-1 text-xs font-bold text-sand backdrop-blur-md">{p.label}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
