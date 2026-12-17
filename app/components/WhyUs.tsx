import Image from "next/image";

const ITEMS = [
  { icon: "🧭", title: "Local guide, your language", text: "Explore with a local guide in English, Spanish, French, Russian or Turkish." },
  { icon: "💬", title: "WhatsApp confirmation", text: "We confirm your booking on WhatsApp, step by step." },
  { icon: "💰", title: "Pay a deposit only", text: "You pay part of the amount as a deposit, and the rest on the day." },
];

export default function WhyUs() {
  return (
    <section className="relative overflow-hidden rounded-3xl">
      <Image src="https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785794554_IMG_7809.webp" alt="Nile sunset" fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-nile/80" />
      <div className="relative space-y-6 p-6 md:p-8">
        <div className="text-center">
          <p className="font-bold tracking-widest text-gold">WHY NILE LIFE TRIP?</p>
          <h2 className="text-3xl font-bold text-sand">Travel with people who love Egypt</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {ITEMS.map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/30 bg-white/10 p-6 shadow-lg backdrop-blur-md transition hover:-translate-y-1">
              <p className="text-4xl">{item.icon}</p>
              <h3 className="mt-3 text-xl font-bold text-sand">{item.title}</h3>
              <p className="mt-2 text-sand/85">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
