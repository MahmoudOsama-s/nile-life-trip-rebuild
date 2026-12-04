import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-nile/90 text-sand shadow-lg backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-xl font-bold text-nile">N</span>
          <span className="leading-tight">
            <span className="block text-lg font-bold">Nile Life Trip</span>
            <span className="block text-xs text-sand/70">See Egypt in One Perfect Day</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 md:gap-2">
          <Link href="/" className="rounded-full px-3 py-2 hover:bg-white/10 hover:text-gold">Home</Link>
          <Link href="/tours" className="rounded-full px-3 py-2 hover:bg-white/10 hover:text-gold">Tours</Link>
          <Link href="/cruises" className="rounded-full px-3 py-2 hover:bg-white/10 hover:text-gold">Cruises</Link>
          <Link href="/contact" className="rounded-full px-3 py-2 hover:bg-white/10 hover:text-gold">Contact</Link>
          <Link href="/about" className="rounded-full px-3 py-2 hover:bg-white/10 hover:text-gold">About</Link>
        </nav>
        <a href="https://wa.me/201060576267" target="_blank" rel="noopener noreferrer" className="hidden rounded-full bg-gold px-4 py-2 font-bold text-nile md:inline-block">WhatsApp</a>
      </div>
    </header>
  );
}
