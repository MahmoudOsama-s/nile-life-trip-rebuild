"use client";

import Link from "next/link";
import Image from "next/image";

const LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin", label: "Tours" },
  { href: "/admin", label: "Bookings" },
  { href: "/admin", label: "Reviews" },
  { href: "/admin", label: "Blog" },
  { href: "/admin", label: "Hero Slides" },
];

export default function AdminSidebar({ onSignOut }: { onSignOut: () => void }) {
  return (
    <aside className="flex w-64 shrink-0 flex-col gap-6 bg-nile p-6 text-sand">
      <Link href="/" className="flex items-center">
        <Image src="/logo-light.svg" alt="Nile Life Trip" width={180} height={34} className="h-9 w-auto" />
      </Link>
      <nav className="flex flex-col gap-1">
        {LINKS.map((link) => (
          <a key={link.label} href="#" onClick={(e) => { e.preventDefault(); document.getElementById(link.label.toLowerCase().replace(" ", "-"))?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-full px-4 py-3 font-bold hover:bg-white/10 hover:text-gold">{link.label}</a>
        ))}
      </nav>
      <div className="mt-auto space-y-3">
        <Link href="/" target="_blank" className="block rounded-full bg-gold px-4 py-3 text-center font-bold text-nile">View Site →</Link>
        <button onClick={onSignOut} className="w-full rounded-full border border-white/30 px-4 py-3 font-bold text-sand">Sign out</button>
      </div>
    </aside>
  );
}
