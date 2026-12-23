import Image from "next/image";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import { localePath, t, whatsappGeneralUrl } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";
export const instant = false;
export async function generateMetadata() {
  const locale = await getLocale();
  return {
    alternates: {
      canonical: localePath(locale, "/contact"),
      languages: { en: "/contact", es: "/es/contact", fr: "/fr/contact", ru: "/ru/contact", tr: "/tr/contact", de: "/de/contact", "x-default": "/contact" },
    },
    title: t(locale, "meta.contact.title"),
    description: t(locale, "meta.contact.description"),
    openGraph: { title: t(locale, "meta.contact.title"), description: t(locale, "meta.contact.description") },
  };
}

export default async function ContactPage() {
  const locale = await getLocale();
  return (
    <main className="bg-sand">
      <section className="relative overflow-hidden">
        <Image src="/nile-cruise-sunset.webp" alt={t(locale, "footer.nileSunset")} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
        <div className="absolute inset-0 bg-nile/75" />
        <div className="relative mx-auto max-w-[1440px] p-10 pt-32 text-center text-sand md:p-16 md:pt-36">
          <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "contact.eyebrow")}</p>
          <h1 className="text-4xl font-bold">{t(locale, "contact.title")}</h1>
          <p className="mx-auto mt-3 max-w-xl text-sand/90">{t(locale, "contact.subtitle")}</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1440px] gap-6 p-6 md:grid-cols-2 md:p-10">
        <div className="space-y-4">
          <div className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
            <h2 className="text-xl font-bold text-nile">{t(locale, "contact.whatsappTitle")}</h2>
            <p className="mt-2 text-gray-600">{t(locale, "contact.whatsappText")}</p>
            <a href={whatsappGeneralUrl(locale)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-full bg-gold px-6 py-3 font-bold text-nile">{t(locale, "common.chatWhatsApp")}</a>
            <p className="mt-2 text-sm text-gray-500">+20 122 603 6805</p>
          </div>
          <div className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
            <h2 className="text-xl font-bold text-nile">{t(locale, "contact.whereTitle")}</h2>
            <p className="mt-2 text-gray-600">{t(locale, "contact.whereText")}</p>
          </div>
          <div className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
            <h2 className="text-xl font-bold text-nile">{t(locale, "contact.whenTitle")}</h2>
            <p className="mt-2 text-gray-600">{t(locale, "contact.whenText")}</p>
          </div>
        </div>
        <div className="h-fit rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
          <ContactForm />
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] p-6 md:p-10">
        <Link href={localePath(locale, "/tours")} className="font-bold text-nile">{t(locale, "contact.browseTours")}</Link>
      </section>
    </main>
  );
}
