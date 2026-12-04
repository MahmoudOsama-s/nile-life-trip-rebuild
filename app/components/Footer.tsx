import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-nile text-sand">
      <div className="mx-auto grid max-w-6xl gap-10 p-10 md:grid-cols-4">
        <div className="space-y-4">
          <Image src="/logo-light.svg" alt="Nile Life Trip" width={180} height={34} className="h-9 w-auto" />
          <p className="text-sand/80">See Egypt in One Perfect Day — private day tours in Cairo, Giza and Alexandria, plus Nile dinner cruises.</p>
          <a href="https://wa.me/201060576267" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-gold px-5 py-2 font-bold text-nile">Chat on WhatsApp</a>
        </div>
        <div className="space-y-3">
          <h3 className="font-bold text-gold">Explore</h3>
          <ul className="space-y-2 text-sand/80">
            <li><Link href="/" className="hover:text-gold">Home</Link></li>
            <li><Link href="/tours" className="hover:text-gold">All Tours</Link></li>
            <li><Link href="/cruises" className="hover:text-gold">Nile Cruises</Link></li>
            <li><Link href="/blog" className="hover:text-gold">Blog</Link></li>
            <li><Link href="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Contact Us</Link></li>
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className="font-bold text-gold">Popular Tours</h3>
          <ul className="space-y-2 text-sand/80">
            <li><Link href="/tours/giza-day" className="hover:text-gold">Giza Pyramids Day Tour</Link></li>
            <li><Link href="/tours/alexandria-day-tour" className="hover:text-gold">Alexandria Day Tour</Link></li>
            <li><Link href="/tours/nile-ride" className="hover:text-gold">Nile Dinner Cruise</Link></li>
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className="font-bold text-gold">Contact</h3>
          <ul className="space-y-2 text-sand/80">
            <li>📍 Cairo, Giza and Alexandria, Egypt</li>
            <li>💬 WhatsApp: +20 106 057 6267</li>
            <li>⏰ Every day, 9:00 AM – 10:00 PM</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-sand/70">
        <p>© 2026 Nile Life Trip — See Egypt in One Perfect Day. All rights reserved.</p>
      </div>
    </footer>
  );
}
