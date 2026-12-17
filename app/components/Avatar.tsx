"use client";
import { useState } from "react";
import Image from "next/image";

export default function Avatar({ src, name }: { src: string | null; name: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold font-bold text-nile">{name.charAt(0).toUpperCase()}</span>;
  }
  if (src.startsWith("data:")) return <img src={src} alt={name} onError={() => setFailed(true)} className="h-10 w-10 shrink-0 rounded-full object-cover" />;
  return <Image src={src} alt={name} width={40} height={40} onError={() => setFailed(true)} className="h-10 w-10 shrink-0 rounded-full object-cover" />;
}
