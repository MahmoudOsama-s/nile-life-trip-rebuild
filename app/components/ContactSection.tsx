import Image from "next/image";
import Link from "next/link";

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl">
      <Image src="/nile-cruise-sunset.webp" alt="Nile sunset" fill className="object-cover" />
      <div className="absolute inset-0 bg-nile/80" />
      <div className="relative grid gap-6 p-8 text-sand md:grid-cols-2 md:p-12">
        <div className="space-y-4">
          <p className="font-bold tracking-widest text-gold">CONTACT US</p>
          <h2 className="text-3xl font-bold">Let&apos;s plan your perfect day</h2>
          <p className="text-lg text-sand/90">Have a question about a tour or a cruise? Message us on WhatsApp and we reply to confirm your day, step by step.</p>
          <p className="font-bold">⏰ Every day, 9:00 AM – 10:00 PM (Cairo time)</p>
          <p className="font-bold">📍 Cairo, Giza and Alexandria — pick-up from your hotel</p>
        </div>
        <div className="flex flex-col items-start justify-center gap-4 md:items-end">
          <a href="https://wa.me/201060576267" target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold px-8 py-3 font-bold text-nile shadow-lg">Chat on WhatsApp</a>
          <Link href="/contact" className="rounded-full border border-white/40 bg-white/15 px-8 py-3 font-bold text-sand backdrop-blur-md">Contact Page →</Link>
        </div>
      </div>
    </section>
  );
}
