import Link from "next/link";
import Image from "next/image";
import { localePath, t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";

const DAYS = [
  { titleKey: "choose.giza.title", textKey: "choose.giza.text", image: "https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785793671_IMG_5392.webp", href: "/tours" },
  { titleKey: "choose.cairo.title", textKey: "choose.cairo.text", image: "https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785794935_IMG_5553.webp", href: "/tours" },
  { titleKey: "choose.alexandria.title", textKey: "choose.alexandria.text", image: "https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/a3c0bceaac7d6802_1786471422.webp", href: "/tours" },
  { titleKey: "choose.cruise.title", textKey: "choose.cruise.text", image: "https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785794410_IMG_5109.webp", href: "/tours?filter=Nile%20Cruise" },
];

export default async function ChooseYourDay() {
  const locale = await getLocale();
  return (
    <section className="space-y-6">
      <div className="text-center">
        <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "choose.eyebrow")}</p>
        <h2 className="text-3xl font-bold text-nile">{t(locale, "choose.title")}</h2>
        <p className="mx-auto mt-2 max-w-xl text-gray-600">{t(locale, "choose.subtitle")}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {DAYS.map((day) => (
          <Link key={day.titleKey} href={localePath(locale, day.href)} className="group relative h-72 overflow-hidden rounded-3xl shadow-lg">
            <Image src={day.image} alt={t(locale, day.titleKey)} fill className="object-cover transition duration-500 group-hover:scale-110"  sizes="(max-width: 768px) 100vw, 50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-nile/90 via-nile/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="text-xl font-bold text-sand">{t(locale, day.titleKey)}</h3>
              <p className="mt-1 text-sm text-sand/90">{t(locale, day.textKey)}</p>
              <span className="mt-3 inline-block rounded-full border border-white/40 bg-white/15 px-4 py-1 text-sm font-bold text-sand backdrop-blur-md">{t(locale, "choose.explore")}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
