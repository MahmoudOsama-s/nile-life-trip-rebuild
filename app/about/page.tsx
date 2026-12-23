import Image from "next/image";
import Link from "next/link";
import { localePath, placeName, t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";
export const instant = false;
export async function generateMetadata() {
  const locale = await getLocale();
  return {
    alternates: {
      canonical: localePath(locale, "/about"),
      languages: { en: "/about", es: "/es/about", fr: "/fr/about", ru: "/ru/about", tr: "/tr/about", de: "/de/about", "x-default": "/about" },
    },
    title: t(locale, "meta.about.title"),
    description: t(locale, "meta.about.description"),
    openGraph: { title: t(locale, "meta.about.title"), description: t(locale, "meta.about.description") },
  };
}

const STEPS = [
  { titleKey: "about.step1.title", textKey: "about.step1.text" },
  { titleKey: "about.step2.title", textKey: "about.step2.text" },
  { titleKey: "about.step3.title", textKey: "about.step3.text" },
  { titleKey: "about.step4.title", textKey: "about.step4.text" },
];

const PHOTOS: { src: string; label?: string; labelKey?: string }[] = [
  { src: "/giza-pyramids.jpg", label: "Giza" },
  { src: "/alexandria-harbour.jpg", label: "Alexandria" },
  { src: "/nile-cruise-sunset.webp", labelKey: "about.photo.nile" },
  { src: "/giza-pyramids.jpg", labelKey: "about.photo.cairoDays" },
];

export default async function About() {
  const locale = await getLocale();
  return (
    <main className="bg-sand">
      <section className="grid pt-28 md:grid-cols-2">
        <div className="flex flex-col justify-center space-y-4 bg-nile p-8 text-sand md:p-14">
          <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "about.eyebrow")}</p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">{t(locale, "about.title")}</h1>
          <p className="text-lg leading-relaxed text-sand/90">{t(locale, "about.intro")}</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link href={localePath(locale, "/tours")} className="rounded-full bg-gold px-6 py-3 font-bold text-nile">{t(locale, "common.browseTours")}</Link>
            <Link href={localePath(locale, "/contact")} className="rounded-full border border-white/40 bg-white/15 px-6 py-3 font-bold text-sand backdrop-blur-md">{t(locale, "about.contactUs")}</Link>
          </div>
        </div>
        <div className="relative min-h-[320px] md:min-h-[520px]">
          <Image src="/giza-pyramids.jpg" alt={t(locale, "popular.imageAlt")} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
          <div className="absolute bottom-4 left-4 rounded-2xl border border-white/30 bg-nile/70 px-5 py-3 font-bold text-sand backdrop-blur-md">{t(locale, "common.tagline")}</div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-8 p-6 md:p-10">
        <div className="text-center">
          <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "about.howItWorks")}</p>
          <h2 className="mt-2 text-3xl font-bold text-nile">{t(locale, "about.fourSteps")}</h2>
        </div>
        <ol className="relative space-y-6 border-l-2 border-dashed border-gold/60 pl-8">
          {STEPS.map((s, i) => (
            <li key={s.titleKey} className="relative rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
              <span className="absolute -left-[52px] top-6 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-lg font-bold text-nile shadow">{i + 1}</span>
              <h3 className="text-xl font-bold text-nile">{t(locale, s.titleKey)}</h3>
              <p className="mt-1 text-gray-600">{t(locale, s.textKey)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-[1440px] p-6 pb-12 md:p-10 md:pb-16">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {PHOTOS.map((p) => (
            <div key={p.label ?? p.labelKey} className="relative h-44 overflow-hidden rounded-3xl shadow-lg">
              <Image src={p.src} alt={p.label ? placeName(locale, p.label) : t(locale, p.labelKey!)} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
              <span className="absolute bottom-3 left-3 rounded-full bg-nile/80 px-3 py-1 text-xs font-bold text-sand backdrop-blur-md">{p.label ? placeName(locale, p.label) : t(locale, p.labelKey!)}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
