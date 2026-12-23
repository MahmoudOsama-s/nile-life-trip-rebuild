import Image from "next/image";
import Link from "next/link";

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl">
      <Image src="/nile-cruise-sunset.webp" alt="Nile sunset" fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-nile/80" />
      <div className="relative space-y-6 p-8 text-sand md:p-12">
        <div className="space-y-4">
          <p className="font-bold tracking-widest text-gold">CONTACT US</p>
          <h2 className="text-3xl font-bold">Let&apos;s plan your perfect day</h2>
          <p className="max-w-xl text-lg text-sand/90">Have a question about a tour or a cruise? Message us on WhatsApp and we reply to confirm your day, step by step.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="rounded-full border border-white/40 bg-white/15 px-4 py-2 font-bold backdrop-blur-md">💬 +20 122 603 6805</span>
          <span className="rounded-full border border-white/40 bg-white/15 px-4 py-2 font-bold backdrop-blur-md">⏰ Every day, 9:00 AM – 10:00 PM</span>
          <span className="rounded-full border border-white/40 bg-white/15 px-4 py-2 font-bold backdrop-blur-md">📍 Cairo, Giza and Alexandria</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="https://wa.me/201226036805?text=Hello%20Nile%20Life%20Trip%2C%20I%20found%20you%20on%20your%20website%20(nilelifetrip.com).%20I%20need%20help%20planning%20my%20trip." target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold px-8 py-3 font-bold text-nile shadow-lg">Chat on WhatsApp</a>
          <Link href="/contact" className="rounded-full border border-white/40 bg-white/15 px-8 py-3 font-bold text-sand backdrop-blur-md">Contact Page →</Link>
        </div>
      </div>
    </section>
  );
}
