import Image from "next/image";
import Link from "next/link";
import { localePath, t, whatsappGeneralUrl } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";

export default async function ContactSection() {
  const locale = await getLocale();
  return (
    <section className="relative overflow-hidden rounded-3xl">
      <Image src="/nile-cruise-sunset.webp" alt={t(locale, "footer.nileSunset")} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-nile/80" />
      <div className="relative space-y-6 p-8 text-sand md:p-12">
        <div className="space-y-4">
          <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "contactSection.eyebrow")}</p>
          <h2 className="text-3xl font-bold">{t(locale, "contactSection.title")}</h2>
          <p className="max-w-xl text-lg text-sand/90">{t(locale, "contactSection.text")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="rounded-full border border-white/40 bg-white/15 px-4 py-2 font-bold backdrop-blur-md">💬 +20 122 603 6805</span>
          <span className="rounded-full border border-white/40 bg-white/15 px-4 py-2 font-bold backdrop-blur-md">{t(locale, "contactSection.hours")}</span>
          <span className="rounded-full border border-white/40 bg-white/15 px-4 py-2 font-bold backdrop-blur-md">{t(locale, "contactSection.location")}</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={whatsappGeneralUrl(locale)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold px-8 py-3 font-bold text-nile shadow-lg">{t(locale, "common.chatWhatsApp")}</a>
          <Link href={localePath(locale, "/contact")} className="rounded-full border border-white/40 bg-white/15 px-8 py-3 font-bold text-sand backdrop-blur-md">{t(locale, "contactSection.contactPage")}</Link>
        </div>
      </div>
    </section>
  );
}
