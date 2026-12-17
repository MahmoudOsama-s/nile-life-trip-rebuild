import Image from "next/image";
import Link from "next/link";
export const metadata = { title: "Contact Us", description: "Message Nile Life Trip on WhatsApp to plan your private day tour in Cairo, Giza, Alexandria or Fayoum, or your Nile dinner cruise." };

export default function ContactPage() {
  return (
    <main className="bg-sand">
      <section className="relative overflow-hidden">
        <Image src="/nile-cruise-sunset.webp" alt="Nile sunset" fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
        <div className="absolute inset-0 bg-nile/75" />
        <div className="relative mx-auto max-w-[1440px] p-10 pt-32 text-center text-sand md:p-16 md:pt-36">
          <p className="font-bold tracking-widest text-gold">CONTACT US</p>
          <h1 className="text-4xl font-bold">Let&apos;s plan your perfect day</h1>
          <p className="mx-auto mt-3 max-w-xl text-sand/90">Have a question about a tour or a cruise? Message us on WhatsApp and we reply to confirm your day, step by step.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1440px] gap-6 p-6 md:grid-cols-2 md:p-10">
        <div className="space-y-4">
          <div className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
            <h2 className="text-xl font-bold text-nile">💬 WhatsApp — fastest way</h2>
            <p className="mt-2 text-gray-600">Chat with us, tell us your date and group size, and we confirm your tour.</p>
            <a href="https://wa.me/201226036805" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-full bg-gold px-6 py-3 font-bold text-nile">Chat on WhatsApp</a>
            <p className="mt-2 text-sm text-gray-500">+20 122 603 6805</p>
          </div>
          <div className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
            <h2 className="text-xl font-bold text-nile">📍 Where we operate</h2>
            <p className="mt-2 text-gray-600">Day tours in Cairo, Giza and Alexandria, plus Nile dinner cruises in Cairo. Pick-up from your hotel in Cairo or Giza.</p>
          </div>
          <div className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
            <h2 className="text-xl font-bold text-nile">⏰ When we reply</h2>
            <p className="mt-2 text-gray-600">Every day, 9:00 AM – 10:00 PM (Cairo time). We usually reply within an hour on WhatsApp.</p>
          </div>
        </div>
        <div className="h-fit space-y-4 rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
          <h2 className="text-xl font-bold text-nile">Send us a message</h2>
          <input placeholder="Your name" className="w-full rounded-full border px-4 py-3" />
          <input placeholder="WhatsApp number" className="w-full rounded-full border px-4 py-3" />
          <select className="w-full rounded-full border px-4 py-3">
            <option>Giza Pyramids Day Tour</option>
            <option>Cairo Old City Tour</option>
            <option>Alexandria Day Tour</option>
            <option>Nile Dinner Cruise</option>
            <option>Something else</option>
          </select>
          <textarea placeholder="Your message — date, group size, questions..." rows={4} className="w-full rounded-3xl border px-4 py-3" />
          <a href="https://wa.me/201226036805?text=Hello%20Nile%20Life%20Trip%2C%20I%20have%20a%20question%20about%20a%20tour." target="_blank" rel="noopener noreferrer" className="block rounded-full bg-nile px-6 py-3 text-center font-bold text-sand">Send via WhatsApp</a>
          <p className="text-center text-sm text-gray-500">The button opens WhatsApp with your message — no account needed.</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] p-6 md:p-10">
        <Link href="/tours" className="font-bold text-nile">Browse Tours →</Link>
      </section>
    </main>
  );
}
