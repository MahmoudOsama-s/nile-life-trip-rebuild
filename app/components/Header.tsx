"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import SearchOverlay from "./SearchOverlay";
import LanguageSwitcher from "./LanguageSwitcher";
import { localeFromPathname, localePath, stripLocale, t, whatsappGeneralUrl } from "../lib/i18n";

const LINKS = [
  { href: "/", labelKey: "nav.home" },
  { href: "/tours", labelKey: "nav.tours" },
  { href: "/gallery", labelKey: "nav.gallery" },
  { href: "/blog", labelKey: "nav.blog" },
  { href: "/contact", labelKey: "nav.contact" },
  { href: "/about", labelKey: "nav.about" },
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
  const locale = localeFromPathname(pathname);
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  if (pathname?.startsWith("/admin")) return null;
  const basePath = stripLocale(pathname ?? "/");
  const solid = scrolled || basePath !== "/" || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-sand transition-all duration-300 ${solid ? "border-b border-white/10 bg-nile/95 shadow-lg backdrop-blur-md" : "bg-transparent"}`}>
      <div className="hidden border-b border-white/10 bg-nile/95 text-sm md:block">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-1.5 lg:px-8">
          <div className="flex items-center gap-5">
            <a href={whatsappGeneralUrl(locale)} target="_blank" rel="noopener noreferrer" className="hover:text-gold">💬 +20 122 603 6805</a>
            <a href="mailto:info@nilelifetrip.com" className="hover:text-gold">✉️ info@nilelifetrip.com</a>
            <span className="text-sand/70">{t(locale, "header.hours")}</span>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://www.facebook.com/share/1ETwAt6J82/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1877F2] text-white transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5z"/></svg></a>
            <a href="https://www.instagram.com/nilelifetirp" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" className="fill-current stroke-none"/></svg></a>
            <a href="https://www.tiktok.com/@nilelifetrip" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M16.6 3c.4 2 1.8 3.6 3.9 3.9v3c-1.5 0-2.9-.5-3.9-1.3v6.6c0 3.4-2.4 5.8-5.7 5.8A5.6 5.6 0 0 1 5.2 15c0-3.2 2.6-5.7 6-5.5v3.1c-1.6-.3-3 .8-3 2.4 0 1.4 1.1 2.5 2.6 2.5 1.6 0 2.7-1.1 2.7-3V3h3.1z"/></svg></a>
            <a href="https://www.tripadvisor.com/Profile/Passport33340859113" target="_blank" rel="noopener noreferrer" aria-label="Tripadvisor" className="flex h-7 w-7 items-center justify-center rounded-full bg-[#34E0A1] text-black transition hover:-translate-y-0.5"><svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8"><circle cx="7.5" cy="13" r="3.2"/><circle cx="16.5" cy="13" r="3.2"/><circle cx="7.5" cy="13" r="1" className="fill-current stroke-none"/><circle cx="16.5" cy="13" r="1" className="fill-current stroke-none"/><path d="M2.5 9.5C5 7.8 8.4 7 12 7s7 .8 9.5 2.5M10.8 16.5 12 18l1.2-1.5"/></svg></a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-4 lg:px-8">
        <Link href={localePath(locale, "/")} className="flex items-center">
          <Image src="/logo-light.svg" alt="Nile Life Trip" width={180} height={34} className="h-7 w-auto sm:h-9" priority />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex lg:gap-2">
          {LINKS.map((link) => {
            const active = link.href === "/" ? basePath === "/" : basePath.startsWith(link.href);
            return (
              <Link key={link.href} href={localePath(locale, link.href)} aria-current={active ? "page" : undefined} className={`relative whitespace-nowrap rounded-full px-2 py-2 text-[15px] transition xl:px-3 xl:text-base ${active ? "bg-gold/20 font-bold text-gold" : "hover:bg-white/10 hover:text-gold"}`}>
                {t(locale, link.labelKey)}
                {active && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold" />}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setSearchOpen(true)} aria-label={t(locale, "nav.search")} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-nile/60 text-base sm:h-11 sm:w-11 sm:text-lg backdrop-blur-md hover:text-gold">🔍</button>
          <Link href={localePath(locale, "/my-booking")} className="hidden whitespace-nowrap rounded-full border border-white/40 bg-white/15 px-3 py-2 text-[15px] font-bold backdrop-blur-md hover:text-gold lg:inline-block xl:px-4 xl:text-base">{t(locale, "nav.myBooking")}</Link>
          <LanguageSwitcher />
        </div>
        <button onClick={() => setOpen(!open)} aria-label={t(locale, "nav.menu")} aria-expanded={open} className="flex h-10 w-10 shrink-0 flex-col items-center sm:h-11 sm:w-11 justify-center gap-1.5 rounded-full border border-white/30 bg-nile/60 backdrop-blur-md lg:hidden">
          <span className={`h-0.5 w-6 bg-sand transition-all ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-sand transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-sand transition-all ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-nile/95 px-6 py-4 backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link key={link.href} href={localePath(locale, link.href)} onClick={() => setOpen(false)} className="rounded-full px-4 py-3 font-bold hover:bg-white/10 hover:text-gold">{t(locale, link.labelKey)}</Link>
            ))}
            <Link href={localePath(locale, "/my-booking")} onClick={() => setOpen(false)} className="rounded-full px-4 py-3 font-bold hover:bg-white/10 hover:text-gold">{t(locale, "nav.myBooking")}</Link>
            <LanguageSwitcher variant="mobile" onNavigate={() => setOpen(false)} />
            <a href={whatsappGeneralUrl(locale)} target="_blank" rel="noopener noreferrer" className="mt-2 rounded-full bg-gold px-4 py-3 text-center font-bold text-nile">WhatsApp</a>
          </div>
        </nav>
      )}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
