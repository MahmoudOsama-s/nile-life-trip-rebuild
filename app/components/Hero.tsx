import Link from "next/link";

export default function Hero() {
  return (
    <section className="rounded-2xl bg-nile p-8 text-sand">
      <h1 className="text-3xl font-bold">Nile Life Trip</h1>
      <p className="mt-2">See Egypt in One Perfect Day</p>
      <Link
        href="/tours"
        className="mt-4 inline-block rounded-full bg-gold px-6 py-2 font-bold text-nile"
      >
        Browse Tours
      </Link>
    </section>
  );
}