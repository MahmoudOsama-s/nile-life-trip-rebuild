import Image from "next/image";
import Link from "next/link";
import about from "../../public/about.jpg";

export default function AboutSection() {
  return (
    <section className="grid items-center gap-8 md:grid-cols-2">
      <div className="relative h-96 overflow-hidden rounded-3xl shadow-lg">
        <Image src={about} alt="Giza Pyramids" fill className="object-cover" />
        <div className="absolute bottom-4 left-4 rounded-2xl border border-white/30 bg-nile/75 px-5 py-3 font-bold text-sand backdrop-blur-md">See Egypt in One Perfect Day</div>
      </div>
      <div className="space-y-4">
        <p className="font-bold tracking-widest text-gold">ABOUT US</p>
        <h2 className="text-3xl font-bold text-nile">We help you see Egypt in one perfect day</h2>
        <p className="text-lg leading-relaxed text-gray-700">One day in Egypt should feel like a story, not a checklist. We take you to the Pyramids of Giza, the streets of Old Cairo, the sea of Alexandria, and a dinner cruise on the Nile — with a local guide who loves this country as much as you will.</p>
        <ul className="space-y-2 font-bold text-nile">
          <li>✓ Local guides who know every story</li>
          <li>✓ Private days, no crowded buses</li>
          <li>✓ Pay a deposit only, rest on the day</li>
        </ul>
        <Link href="/about" className="inline-block rounded-full bg-nile px-6 py-3 font-bold text-sand">More About Us →</Link>
      </div>
    </section>
  );
}
