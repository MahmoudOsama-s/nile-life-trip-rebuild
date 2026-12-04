import Link from "next/link";

export default function FinalCta() {
  return (
    <section className="rounded-2xl bg-gold p-8 text-center text-nile">
      <h2 className="text-2xl font-bold">Ready for your perfect day?</h2>
      <p className="mt-2">Browse our tours and pick your day in Egypt.</p>
      <Link
        href="/tours"
        className="mt-4 inline-block rounded-full bg-nile px-6 py-2 font-bold text-sand"
      >
        Browse Tours
      </Link>
    </section>
  );
}