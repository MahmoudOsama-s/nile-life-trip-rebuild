import Link from "next/link";
import Image from "next/image";
import { localePath, t, whatsappGeneralUrl } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";

export default async function FinalCta() {
  const locale = await getLocale();
  return (
    <section className="relative overflow-hidden rounded-3xl text-center">
      <Image src="/giza-pyramids.jpg" alt={t(locale, "popular.imageAlt")} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-nile/75" />
      <div className="relative space-y-4 p-10 md:p-16">
        <h2 className="text-3xl font-bold text-sand md:text-4xl">{t(locale, "finalCta.title")}</h2>
        <p className="mx-auto max-w-xl text-lg text-sand/90">{t(locale, "finalCta.text")}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href={localePath(locale, "/tours")} className="rounded-full bg-gold px-8 py-3 font-bold text-nile shadow-lg">{t(locale, "common.browseTours")}</Link>
          <a href={whatsappGeneralUrl(locale)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/40 bg-white/15 px-8 py-3 font-bold text-sand backdrop-blur-md">{t(locale, "common.chatWhatsApp")}</a>
        </div>
      </div>
    </section>
  );
}
