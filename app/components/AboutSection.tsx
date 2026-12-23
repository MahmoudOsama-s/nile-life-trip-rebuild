import Image from "next/image";
import Link from "next/link";
import about from "../../public/about.jpg";
import { localePath, t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";

export default async function AboutSection() {
  const locale = await getLocale();
  return (
    <section className="grid items-center gap-8 md:grid-cols-2">
      <div className="relative h-96 overflow-hidden rounded-3xl shadow-lg">
        <Image src={about} alt={t(locale, "popular.imageAlt")} fill className="object-cover" />
        <div className="absolute bottom-4 left-4 rounded-2xl border border-white/30 bg-nile/75 px-5 py-3 font-bold text-sand backdrop-blur-md">{t(locale, "common.tagline")}</div>
      </div>
      <div className="space-y-4">
        <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "aboutSection.eyebrow")}</p>
        <h2 className="text-3xl font-bold text-nile">{t(locale, "aboutSection.title")}</h2>
        <p className="text-lg leading-relaxed text-gray-700">{t(locale, "aboutSection.text")}</p>
        <ul className="space-y-2 font-bold text-nile">
          <li>{t(locale, "aboutSection.point1")}</li>
          <li>{t(locale, "aboutSection.point2")}</li>
          <li>{t(locale, "aboutSection.point3")}</li>
        </ul>
        <Link href={localePath(locale, "/about")} className="inline-block rounded-full bg-nile px-6 py-3 font-bold text-sand">{t(locale, "aboutSection.more")}</Link>
      </div>
    </section>
  );
}
