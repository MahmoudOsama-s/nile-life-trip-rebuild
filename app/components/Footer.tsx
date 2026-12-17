"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <footer className="relative overflow-hidden">
      <Image src="/nile-cruise-sunset.webp" alt="Nile sunset" fill className="object-cover" />
      <div className="absolute inset-0 bg-nile/85" />
      <div className="relative mx-auto grid w-full max-w-[1440px] gap-6 px-4 py-10 lg:px-8 md:grid-cols-[1.2fr_0.9fr_1fr_1.3fr]">
        <div className="space-y-4 rounded-3xl border border-white/30 bg-white/15 p-6 backdrop-blur-md">
          <Image src="/logo-light.svg" alt="Nile Life Trip" width={180} height={34} className="h-9 w-auto" />
          <p className="text-sand/90">See Egypt in One Perfect Day — private day tours in Cairo, Giza and Alexandria, plus Nile dinner cruises.</p>
          <a href="https://wa.me/201060576267" target="_blank" rel="noopener noreferrer" className="inline-block whitespace-nowrap rounded-full bg-gold px-5 py-2 font-bold text-nile">💬 Chat on WhatsApp</a>
          <div className="flex gap-2">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 font-bold backdrop-blur-md hover:text-gold">f</a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 backdrop-blur-md hover:text-gold">📷</a>
            <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 font-bold backdrop-blur-md hover:text-gold">♪</a>
            <a href="https://wa.me/201060576267" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 backdrop-blur-md hover:text-gold">💬</a>
          </div>
        </div>
        <div className="space-y-3 rounded-3xl border border-white/30 bg-white/15 p-6 backdrop-blur-md">
          <h3 className="font-bold text-gold">Explore</h3>
          <ul className="space-y-2 text-sand/90">
            <li><Link href="/" className="hover:text-gold">🏠 Home</Link></li>
            <li><Link href="/tours" className="hover:text-gold">🧭 All Tours</Link></li>
            <li><Link href="/gallery" className="hover:text-gold">📸 Gallery</Link></li>
            <li><Link href="/blog" className="hover:text-gold">✍️ Blog</Link></li>
            <li><Link href="/about" className="hover:text-gold">ℹ️ About Us</Link></li>
            <li><Link href="/contact" className="hover:text-gold">✉️ Contact Us</Link></li>
          </ul>
        </div>
        <div className="space-y-3 rounded-3xl border border-white/30 bg-white/15 p-6 backdrop-blur-md">
          <h3 className="font-bold text-gold">Popular Tours</h3>
          <ul className="space-y-2 text-sand/90">
            <li><Link href="/tours/giza-pyramids-saqqara-memphis-full-day-tour" className="hover:text-gold">🔺 Giza, Saqqara & Memphis</Link></li>
            <li><Link href="/tours/alexandria-full-day-tour-the-pearl-of-the-mediterranean" className="hover:text-gold">🌊 Alexandria Day Tour</Link></li>
            <li><Link href="/tours/luxury-nile-river-dinner-cruise-in-cairo-with-live-entertainment" className="hover:text-gold">⛵ Nile Dinner Cruise</Link></li>
          </ul>
        </div>
        <div className="space-y-3 rounded-3xl border border-white/30 bg-white/15 p-6 backdrop-blur-md">
          <h3 className="font-bold text-gold">Contact</h3>
          <ul className="space-y-2 text-sand/90">
            <li>📍 Cairo, Giza &amp; Alexandria</li>
            <li className="whitespace-nowrap">💬 WhatsApp +20 106 057 6267</li>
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
