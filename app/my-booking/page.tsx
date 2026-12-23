"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

type Booking = {
  tour_title: string; name: string; booking_date: string; guests: number;
  booking_code: string | null; phone: string | null;
  total_price: number | null; deposit_paid: number | null; status: string | null;
};

const STATUS_LABEL: Record<string, string> = {
  pending: "⏳ Waiting for confirmation",
  confirmed: "✅ Confirmed",
  car_on_way: "🚗 Your car is on the way",
  completed: "🎉 Trip completed",
  cancelled: "❌ Cancelled",
};

export default function MyBookingPage() {
  const [code, setCode] = useState("");
  const [phone, setPhone] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault(); setErrorMsg(""); setBookings([]); setLoading(true);
    if (!code.trim() && !phone.trim()) { setLoading(false); setErrorMsg("Enter your booking code or your WhatsApp number — one of them is enough."); return; }
    const { data, error } = await supabase.rpc("get_bookings", { p_code: code.trim().toUpperCase(), p_phone: phone.trim() });
    const rows = (Array.isArray(data) ? data : []) as Booking[];
    setLoading(false);
    if (error || rows.length === 0) { setErrorMsg("We could not find a booking with this code or phone number. Check it and try again, or message us on WhatsApp."); return; }
    setBookings(rows);
  }

  

  return (
    <main className="bg-sand">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-nile" />
        <div className="relative mx-auto max-w-3xl p-10 pt-32 text-center text-sand md:pt-36">
          <p className="font-bold tracking-widest text-gold">MY BOOKING</p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">Your trip, step by step</h1>
          <p className="mx-auto mt-3 max-w-xl text-sand/90">Enter your booking code OR your WhatsApp number — one of them is enough — to see your trip details, deposit and what is left to pay.</p>
        </div>
      </section>
      <div className="mx-auto max-w-3xl space-y-6 p-6 md:p-10">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
          <label className="block text-sm font-bold text-nile">Booking code</label>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="NLT-123456" className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 uppercase text-nile focus:border-gold focus:outline-none" />
          <p className="text-center font-bold text-gold">— OR —</p>
          <label className="block text-sm font-bold text-nile">WhatsApp number</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+20 1xx xxx xxxx" className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-nile focus:border-gold focus:outline-none" />
          {errorMsg && <p className="font-bold text-red-700">{errorMsg}</p>}
          <button disabled={loading} className="w-full rounded-full bg-nile px-6 py-3 font-bold text-sand disabled:opacity-60">{loading ? "Searching…" : "Show my booking"}</button>
        </form>

        {bookings.map((booking) => { const remaining = booking.total_price != null ? booking.total_price - (booking.deposit_paid ?? 0) : null; return (
          <div key={booking.booking_code ?? booking.tour_title + booking.booking_date} className="space-y-4 rounded-3xl border border-white/40 bg-white/80 p-6 shadow-xl backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-nile">{booking.tour_title}</h2>
              <span className="rounded-full bg-gold px-4 py-1 font-bold text-nile">{STATUS_LABEL[booking.status ?? "pending"] ?? booking.status}</span>
            </div>
            <div className="grid gap-3 text-nile sm:grid-cols-2">
              <p>👤 <b>{booking.name}</b></p>
              <p>📅 <b>{booking.booking_date}</b></p>
              <p>👥 <b>{booking.guests} guests</b></p>
              <p>🎫 Code <b>{booking.booking_code}</b></p>
              {booking.total_price != null && <p>💰 Total <b>${booking.total_price}</b></p>}
              {booking.deposit_paid != null && <p>✅ Deposit paid <b>${booking.deposit_paid}</b></p>}
              {remaining != null && <p>🧾 Left to pay <b>${remaining}</b></p>}
            </div>
            {booking.status === "car_on_way" && <p className="rounded-2xl bg-gold/25 p-4 font-bold text-nile">🚗 Your car has left and is coming to meet you. Please be ready at your hotel pickup point.</p>}
            <a href="https://wa.me/201226036805?text=Hello%20Nile%20Life%20Trip%2C%20I%20found%20you%20on%20your%20website%20(nilelifetrip.com).%20I%20need%20help%20planning%20my%20trip." target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-gold px-6 py-3 font-bold text-nile">Chat on WhatsApp</a>
          </div>
        ); })}
      </div>
    </main>
  );
}
