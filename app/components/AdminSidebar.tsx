"use client";

import Link from "next/link";
import Image from "next/image";

export type AdminSection = "overview" | "tours" | "bookings" | "reviews" | "blog" | "hero-slides" | "gallery" | "messages";

const LINKS: { id: AdminSection; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "tours", label: "Tours" },
  { id: "bookings", label: "Bookings" },
  { id: "reviews", label: "Reviews" },
  { id: "blog", label: "Blog" },
  { id: "hero-slides", label: "Hero Slides" },
  { id: "gallery", label: "Gallery" },
  { id: "messages", label: "Messages" },
];

export default function AdminSidebar({ active, onSelect, onSignOut }: { active: AdminSection; onSelect: (section: AdminSection) => void; onSignOut: () => void }) {
  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col gap-6 bg-nile p-6 text-sand">
      <Link href="/" className="flex items-center">
        <Image src="/logo-light.svg" alt="Nile Life Trip" width={180} height={34} className="h-9 w-auto" />
      </Link>
      <nav className="flex flex-col gap-1">
        {LINKS.map((link) => (
          <button key={link.id} onClick={() => onSelect(link.id)} className={`rounded-full px-4 py-3 text-left font-bold ${active === link.id ? "bg-gold text-nile" : "hover:bg-white/10 hover:text-gold"}`}>{link.label}</button>
        ))}
      </nav>
      <div className="mt-auto space-y-3">
        <Link href="/" target="_blank" className="block rounded-full bg-gold px-4 py-3 text-center font-bold text-nile">View Site →</Link>
        <button onClick={onSignOut} className="w-full rounded-full border border-white/30 px-4 py-3 font-bold text-sand">Sign out</button>
      </div>
    </aside>
  );
}
