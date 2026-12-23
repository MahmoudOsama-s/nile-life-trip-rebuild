"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import SearchOverlay from "./SearchOverlay";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Tours" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 40); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (pathname?.startsWith("/admin")) return null;
  const solid = scrolled || pathname !== "/" || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-sand transition-all duration-300 ${solid ? "border-b border-white/10 bg-nile/95 shadow-lg backdrop-blur-md" : "bg-transparent"}`}>
      <div className="hidden border-b border-white/10 bg-nile/95 text-sm md:block">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-1.5 lg:px-8">
          <div className="flex items-center gap-5">
            <a href="https://wa.me/201226036805?text=Hello%20Nile%20Life%20Trip%2C%20I%20found%20you%20on%20your%20website%20(nilelifetrip.com).%20I%20need%20help%20planning%20my%20trip." target="_blank" rel="noopener noreferrer" className="hover:text-gold">💬 +20 122 603 6805</a>
            <a href="mailto:info@nilelifetrip.com" className="hover:text-gold">✉️ info@nilelifetrip.com</a>
            <span className="text-sand/70">⏰ Daily 9:00 AM – 10:00 PM</span>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://www.facebook.com/share/1ETwAt6J82/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1877F2] text-white transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5z"/></svg></a>
            <a href="https://www.instagram.com/nilelifetirp" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" className="fill-current stroke-none"/></svg></a>
            <a href="https://www.tiktok.com/@nilelifetrip" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M16.6 3c.4 2 1.8 3.6 3.9 3.9v3c-1.5 0-2.9-.5-3.9-1.3v6.6c0 3.4-2.4 5.8-5.7 5.8A5.6 5.6 0 0 1 5.2 15c0-3.2 2.6-5.7 6-5.5v3.1c-1.6-.3-3 .8-3 2.4 0 1.4 1.1 2.5 2.6 2.5 1.6 0 2.7-1.1 2.7-3V3h3.1z"/></svg></a>
            <a href="https://www.tripadvisor.com/Profile/Passport33340859113" target="_blank" rel="noopener noreferrer" aria-label="Tripadvisor" className="flex h-7 w-7 items-center justify-center rounded-full bg-[#34E0A1] text-black transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8"><circle cx="7.5" cy="13" r="3.2"/><circle cx="16.5" cy="13" r="3.2"/><circle cx="7.5" cy="13" r="1" className="fill-current stroke-none"/><circle cx="16.5" cy="13" r="1" className="fill-current stroke-none"/><path d="M2.5 9.5C5 7.8 8.4 7 12 7s7 .8 9.5 2.5M10.8 16.5 12 18l1.2-1.5"/></svg></a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center">
          <Image src="/logo-light.svg" alt="Nile Life Trip" width={180} height={34} className="h-9 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex lg:gap-2">
          {LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
            return (
              <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={`relative rounded-full px-3 py-2 transition ${active ? "bg-gold/20 font-bold text-gold" : "hover:bg-white/10 hover:text-gold"}`}>
                {link.label}
                {active && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold" />}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setSearchOpen(true)} aria-label="Search" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-nile/60 text-lg backdrop-blur-md hover:text-gold">🔍</button>
          <Link href="/my-booking" className="hidden rounded-full border border-white/40 bg-white/15 px-4 py-2 font-bold backdrop-blur-md hover:text-gold lg:inline-block">🎫 My Booking</Link>
        </div>
        <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/30 bg-nile/60 backdrop-blur-md lg:hidden">
          <span className={`h-0.5 w-6 bg-sand transition-all ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-sand transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-sand transition-all ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-nile/95 px-6 py-4 backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-full px-4 py-3 font-bold hover:bg-white/10 hover:text-gold">{link.label}</Link>
            ))}
            <Link href="/my-booking" onClick={() => setOpen(false)} className="rounded-full px-4 py-3 font-bold hover:bg-white/10 hover:text-gold">🎫 My Booking</Link>
            <a href="https://wa.me/201226036805?text=Hello%20Nile%20Life%20Trip%2C%20I%20found%20you%20on%20your%20website%20(nilelifetrip.com).%20I%20need%20help%20planning%20my%20trip." target="_blank" rel="noopener noreferrer" className="mt-2 rounded-full bg-gold px-4 py-3 text-center font-bold text-nile">WhatsApp</a>
          </div>
        </nav>
      )}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
