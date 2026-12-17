import Link from "next/link";
import Image from "next/image";

const DAYS = [
  { title: "Giza Day", text: "Pyramids, Sphinx and the Valley Temple", image: "https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785793671_IMG_5392.webp", href: "/tours" },
  { title: "Cairo Day", text: "Old Cairo, the Citadel and Khan El-Khalili", image: "https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785794935_IMG_5553.webp", href: "/tours" },
  { title: "Alexandria Day", text: "Qaitbay Citadel and the Corniche by the sea", image: "https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/a3c0bceaac7d6802_1786471422.webp", href: "/tours" },
  { title: "Nile Cruise", text: "Dinner and a show on the Nile at night", image: "https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785794410_IMG_5109.webp", href: "/tours?filter=Nile%20Cruise" },
];

export default function ChooseYourDay() {
  return (
    <section className="space-y-6">
      <div className="text-center">
        <p className="font-bold tracking-widest text-gold">CHOOSE YOUR DAY</p>
        <h2 className="text-3xl font-bold text-nile">Pick the day you will never forget</h2>
        <p className="mx-auto mt-2 max-w-xl text-gray-600">Four ways to see Egypt in one perfect day — tap a photo and start your trip.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {DAYS.map((day) => (
          <Link key={day.title} href={day.href} className="group relative h-72 overflow-hidden rounded-3xl shadow-lg">
            <Image src={day.image} alt={day.title} fill className="object-cover transition duration-500 group-hover:scale-110"  sizes="(max-width: 768px) 100vw, 50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-nile/90 via-nile/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="text-xl font-bold text-sand">{day.title}</h3>
              <p className="mt-1 text-sm text-sand/90">{day.text}</p>
              <span className="mt-3 inline-block rounded-full border border-white/40 bg-white/15 px-4 py-1 text-sm font-bold text-sand backdrop-blur-md">Explore →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
