import Link from "next/link";

export default function ChooseYourDay() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-nile">Choose your day</h2>
      <div className="grid gap-4 md:grid-cols-4">
        <Link href="/tours" className="rounded-2xl bg-nile p-6 font-bold text-sand">
          Giza Day
        </Link>
        <Link href="/tours" className="rounded-2xl bg-nile p-6 font-bold text-sand">
          Cairo Day
        </Link>
        <Link href="/tours" className="rounded-2xl bg-nile p-6 font-bold text-sand">
          Alexandria Day
        </Link>
        <Link href="/tours" className="rounded-2xl bg-gold p-6 font-bold text-nile">
          Nile Cruise
        </Link>
      </div>
    </section>
  );
}