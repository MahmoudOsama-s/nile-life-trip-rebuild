import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-nile p-6 text-sand shadow">
      <h2 className="text-xl font-bold">Nile Life Trip</h2>
      <nav className="flex gap-4">
        <Link href="/" className="hover:text-gold">
          Home
        </Link>
        <Link href="/tours" className="hover:text-gold">
          Tours
        </Link>
        <Link href="/cruises" className="hover:text-gold">
          Cruises
        </Link>
        <Link href="/contact" className="hover:text-gold">
          Contact
        </Link>
        <Link href="/about" className="hover:text-gold">
          About
        </Link>
      </nav>
    </header>
  );
}