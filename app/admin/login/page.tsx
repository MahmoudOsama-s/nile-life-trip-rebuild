    "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import Image from "next/image";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      setErrorMsg("Wrong email or password. Please try again.");
      return;
    }

    router.push("/admin");
  }

  return (
    <main className="flex min-h-screen bg-sand">
      <div className="relative hidden flex-1 lg:block">
        <Image src="/giza-pyramids.jpg" alt="Giza Pyramids" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-nile/40" />
        <div className="absolute bottom-10 left-10 right-10 text-sand">
          <p className="text-3xl font-bold">See Egypt in One Perfect Day</p>
          <p className="mt-2 text-lg text-sand/90">Private day tours in Cairo, Giza and Alexandria, plus Nile dinner cruises.</p>
        </div>
      </div>
      <div className="flex w-full flex-col items-center justify-center gap-6 bg-nile p-8 text-sand lg:w-[480px] lg:shrink-0">
        <Image src="/logo-light.svg" alt="Nile Life Trip" width={220} height={42} className="h-12 w-auto" priority />
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm space-y-4 rounded-3xl border border-white/20 bg-white/10 p-6 shadow-lg backdrop-blur-md"
        >
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <p className="text-sm text-sand/80">Sign in to manage tours, bookings, reviews and blog.</p>
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-white/20 bg-white/90 p-3 text-gray-900 focus:border-gold focus:outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-white/20 bg-white/90 p-3 text-gray-900 focus:border-gold focus:outline-none"
          />
          {errorMsg && <p className="font-bold text-red-300">{errorMsg}</p>}
          <button
            type="submit"
            className="w-full rounded-full bg-gold px-6 py-3 font-bold text-nile"
          >
            Log in
          </button>
        </form>
      </div>
    </main>
  );
}
