import Image from "next/image";
import { t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";

const ITEMS = [
  { icon: "🧭", titleKey: "why.guide.title", textKey: "why.guide.text" },
  { icon: "💬", titleKey: "why.whatsapp.title", textKey: "why.whatsapp.text" },
  { icon: "💰", titleKey: "why.deposit.title", textKey: "why.deposit.text" },
];

export default async function WhyUs() {
  const locale = await getLocale();
  return (
    <section className="relative overflow-hidden rounded-3xl">
      <Image src="https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785794554_IMG_7809.webp" alt={t(locale, "footer.nileSunset")} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-nile/80" />
      <div className="relative space-y-6 p-6 md:p-8">
        <div className="text-center">
          <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "why.eyebrow")}</p>
          <h2 className="text-3xl font-bold text-sand">{t(locale, "why.title")}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {ITEMS.map((item) => (
            <div key={item.titleKey} className="rounded-3xl border border-white/30 bg-white/10 p-6 shadow-lg backdrop-blur-md transition hover:-translate-y-1">
              <p className="text-4xl">{item.icon}</p>
              <h3 className="mt-3 text-xl font-bold text-sand">{t(locale, item.titleKey)}</h3>
              <p className="mt-2 text-sand/85">{t(locale, item.textKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
