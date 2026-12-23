"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <footer className="relative overflow-hidden">
      <Image src="/nile-cruise-sunset.webp" alt="Nile sunset" fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-nile/85" />
      <div className="relative mx-auto grid w-full max-w-[1440px] gap-6 px-4 py-10 lg:px-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.9fr_1fr_1.3fr]">
        <div className="space-y-4 rounded-3xl border border-white/30 bg-white/15 p-6 backdrop-blur-md">
          <Image src="/logo-light.svg" alt="Nile Life Trip" width={180} height={34} className="h-9 w-auto" />
          <p className="text-sand/90">See Egypt in One Perfect Day — private day tours in Cairo, Giza and Alexandria, plus Nile dinner cruises.</p>
          <a href="https://wa.me/201226036805?text=Hello%20Nile%20Life%20Trip%2C%20I%20found%20you%20on%20your%20website%20(nilelifetrip.com).%20I%20need%20help%20planning%20my%20trip." target="_blank" rel="noopener noreferrer" className="inline-block whitespace-nowrap rounded-full bg-gold px-5 py-2 font-bold text-nile">💬 Chat on WhatsApp</a>
          <div className="flex gap-2">
            <a href="https://www.facebook.com/share/1ETwAt6J82/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1877F2] text-white transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5z"/></svg></a>
            <a href="https://www.instagram.com/nilelifetirp" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" className="fill-current stroke-none"/></svg></a>
            <a href="https://www.tiktok.com/@nilelifetrip" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M16.6 3c.4 2 1.8 3.6 3.9 3.9v3c-1.5 0-2.9-.5-3.9-1.3v6.6c0 3.4-2.4 5.8-5.7 5.8A5.6 5.6 0 0 1 5.2 15c0-3.2 2.6-5.7 6-5.5v3.1c-1.6-.3-3 .8-3 2.4 0 1.4 1.1 2.5 2.6 2.5 1.6 0 2.7-1.1 2.7-3V3h3.1z"/></svg></a>
            <a href="https://www.tripadvisor.com/Profile/Passport33340859113" target="_blank" rel="noopener noreferrer" aria-label="Tripadvisor" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#34E0A1] text-black transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8"><circle cx="7.5" cy="13" r="3.2"/><circle cx="16.5" cy="13" r="3.2"/><circle cx="7.5" cy="13" r="1" className="fill-current stroke-none"/><circle cx="16.5" cy="13" r="1" className="fill-current stroke-none"/><path d="M2.5 9.5C5 7.8 8.4 7 12 7s7 .8 9.5 2.5M10.8 16.5 12 18l1.2-1.5"/></svg></a>
          </div>
          <p className="mt-4 text-sm text-sand/85">💳 We accept Visa, Mastercard & cash on arrival</p>
        </div>
        <div className="space-y-3 rounded-3xl border border-white/30 bg-white/15 p-6 backdrop-blur-md">
          <h3 className="font-bold text-gold">Explore</h3>
          <ul className="space-y-2 text-sand/90">
            <li><Link href="/" className="hover:text-gold">Home</Link></li>
            <li><Link href="/tours" className="hover:text-gold">All Tours</Link></li>
            <li><Link href="/gallery" className="hover:text-gold">Gallery</Link></li>
            <li><Link href="/blog" className="hover:text-gold">Blog</Link></li>
            <li><Link href="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Contact Us</Link></li>
          </ul>
        </div>
        <div className="space-y-3 rounded-3xl border border-white/30 bg-white/15 p-6 backdrop-blur-md">
          <h3 className="font-bold text-gold">Popular Tours</h3>
          <ul className="space-y-2 text-sand/90">
            <li><Link href="/tours/giza-pyramids-saqqara-memphis-full-day-tour" className="hover:text-gold">Giza, Saqqara & Memphis</Link></li>
            <li><Link href="/tours/alexandria-full-day-tour-the-pearl-of-the-mediterranean" className="hover:text-gold">Alexandria Day Tour</Link></li>
            <li><Link href="/tours/luxury-nile-river-dinner-cruise-in-cairo-with-live-entertainment" className="hover:text-gold">Nile Dinner Cruise</Link></li>
          </ul>
        </div>
        <div className="space-y-3 rounded-3xl border border-white/30 bg-white/15 p-6 backdrop-blur-md">
          <h3 className="font-bold text-gold">Contact</h3>
          <ul className="space-y-2 text-sand/90">
            <li>📍 Cairo, Giza &amp; Alexandria</li>
            <li className="whitespace-nowrap">💬 WhatsApp +20 122 603 6805</li>
            <li><a href="mailto:info@nilelifetrip.com" className="hover:text-gold">✉️ info@nilelifetrip.com</a></li>
            <li className="whitespace-nowrap">⏰ Daily, 9:00 AM – 10:00 PM</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10 bg-nile py-5 text-center text-sm text-sand/70">
        <p>© 2026 Nile Life Trip — See Egypt in One Perfect Day. All rights reserved.</p>
      </div>
    </footer>
  );
}
