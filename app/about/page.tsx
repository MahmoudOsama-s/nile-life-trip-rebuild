import Image from "next/image";
import Link from "next/link";

const VALUES = [
  { icon: "🧭", title: "Local guides", text: "Guides who were born here and know every story behind every stone." },
  { icon: "🤝", title: "Honest prices", text: "Clear prices, a deposit only, and no hidden fees on the day." },
  { icon: "💬", title: "WhatsApp care", text: "We stay with you on WhatsApp from the first message to the last stop." },
  { icon: "❤️", title: "Small groups", text: "Private days, not crowded buses — your day, your pace." },
];
const STATS = [
  { n: "3", label: "Cities — Cairo, Giza, Alexandria" },
  { n: "1", label: "Perfect day, your way" },
  { n: "★ 5", label: "Loved by our guests" },
];

export default function About() {
  return (
    <main className="bg-sand pt-24">
      <section className="mx-auto grid max-w-6xl gap-8 p-6 md:grid-cols-2 md:p-10">
        <div className="space-y-4">
          <p className="font-bold tracking-widest text-gold">ABOUT NILE LIFE TRIP</p>
          <h1 className="text-4xl font-bold text-nile">We help you see Egypt in one perfect day</h1>
          <p className="text-lg leading-relaxed text-gray-700">Nile Life Trip started with a simple idea: one day in Egypt should feel like a story, not a checklist. We take you to the Pyramids of Giza, the streets of Old Cairo, the sea of Alexandria, and a dinner cruise on the Nile — with a local guide who loves this country as much as you will.</p>
          <p className="text-lg leading-relaxed text-gray-700">No crowded buses, no rushing. You book on WhatsApp, we confirm every detail, you pay a deposit only, and the rest on the day.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/tours" className="rounded-full bg-gold px-6 py-3 font-bold text-nile">Browse Tours</Link>
            <Link href="/contact" className="rounded-full border border-nile/20 bg-white/70 px-6 py-3 font-bold text-nile backdrop-blur-md">Contact Us</Link>
          </div>
        </div>
        <div className="relative h-96 overflow-hidden rounded-3xl shadow-lg">
          <Image src="/giza-pyramids.jpg" alt="Giza Pyramids" fill className="object-cover" />
          <div className="absolute bottom-4 left-4 rounded-2xl border border-white/30 bg-white/15 px-5 py-3 font-bold text-sand backdrop-blur-md">See Egypt in One Perfect Day</div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl p-6 md:p-10">
        <div className="grid gap-4 rounded-3xl bg-nile p-8 text-center text-sand md:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label}><p className="text-4xl font-bold text-gold">{s.n}</p><p className="mt-2 text-sand/85">{s.label}</p></div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl space-y-6 p-6 md:p-10">
        <h2 className="text-center text-3xl font-bold text-nile">What we believe</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md transition hover:-translate-y-1">
              <p className="text-4xl">{v.icon}</p>
              <h3 className="mt-3 text-xl font-bold text-nile">{v.title}</h3>
              <p className="mt-2 text-gray-600">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
