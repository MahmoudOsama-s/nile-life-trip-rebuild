import { t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";

const STEPS = [
  { n: "1", titleKey: "steps.1.title", textKey: "steps.1.text" },
  { n: "2", titleKey: "steps.2.title", textKey: "steps.2.text" },
  { n: "3", titleKey: "steps.3.title", textKey: "steps.3.text" },
];

export default async function BookingSteps() {
  const locale = await getLocale();
  return (
    <section className="space-y-6">
      <div className="text-center">
        <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "steps.eyebrow")}</p>
        <h2 className="text-3xl font-bold text-nile">{t(locale, "steps.title")}</h2>
      </div>
      <div className="relative grid gap-4 md:grid-cols-3">
        <div className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-gold md:block" />
        {STEPS.map((step) => (
          <div key={step.n} className="relative rounded-3xl border border-white/40 bg-white/70 p-6 text-center shadow-lg backdrop-blur-md transition hover:-translate-y-1">
            <p className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold text-2xl font-bold text-nile shadow-lg">{step.n}</p>
            <h3 className="mt-4 text-xl font-bold text-nile">{t(locale, step.titleKey)}</h3>
            <p className="mt-2 text-gray-600">{t(locale, step.textKey)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
