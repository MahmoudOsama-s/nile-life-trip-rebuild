"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";
import { t, whatsappGeneralUrl } from "../lib/i18n";
import { useLocale } from "../lib/i18n-client";

type Booking = {
  tour_title: string; name: string; booking_date: string; guests: number;
  booking_code: string | null; phone: string | null;
  total_price: number | null; deposit_paid: number | null; status: string | null;
};

const STATUS_KEYS: Record<string, string> = {
  pending: "myBooking.status.pending",
  confirmed: "myBooking.status.confirmed",
  car_on_way: "myBooking.status.car_on_way",
  completed: "myBooking.status.completed",
  cancelled: "myBooking.status.cancelled",
};

export default function MyBookingClient() {
  const locale = useLocale();
  const [code, setCode] = useState("");
  const [phone, setPhone] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault(); setErrorMsg(""); setBookings([]); setLoading(true);
    if (!code.trim() && !phone.trim()) { setLoading(false); setErrorMsg(t(locale, "myBooking.enterOne")); return; }
    const { data, error } = await supabase.rpc("get_bookings", { p_code: code.trim().toUpperCase(), p_phone: phone.trim() });
    const rows = (Array.isArray(data) ? data : []) as Booking[];
    setLoading(false);
    if (error || rows.length === 0) { setErrorMsg(t(locale, "myBooking.notFound")); return; }
    setBookings(rows);
  }

  

  return (
    <main className="bg-sand">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-nile" />
        <div className="relative mx-auto max-w-3xl p-10 pt-32 text-center text-sand md:pt-36">
          <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "myBooking.eyebrow")}</p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">{t(locale, "myBooking.title")}</h1>
          <p className="mx-auto mt-3 max-w-xl text-sand/90">{t(locale, "myBooking.subtitle")}</p>
        </div>
      </section>
      <div className="mx-auto max-w-3xl space-y-6 p-6 md:p-10">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
          <label className="block text-sm font-bold text-nile">{t(locale, "myBooking.code")}</label>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="NLT-123456" className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 uppercase text-nile focus:border-gold focus:outline-none" />
          <p className="text-center font-bold text-gold">{t(locale, "myBooking.or")}</p>
          <label className="block text-sm font-bold text-nile">{t(locale, "myBooking.whatsapp")}</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+20 1xx xxx xxxx" className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-nile focus:border-gold focus:outline-none" />
          {errorMsg && <p className="font-bold text-red-700">{errorMsg}</p>}
          <button disabled={loading} className="w-full rounded-full bg-nile px-6 py-3 font-bold text-sand disabled:opacity-60">{loading ? t(locale, "myBooking.searching") : t(locale, "myBooking.show")}</button>
        </form>

        {bookings.map((booking) => { const remaining = booking.total_price != null ? booking.total_price - (booking.deposit_paid ?? 0) : null; return (
          <div key={booking.booking_code ?? booking.tour_title + booking.booking_date} className="space-y-4 rounded-3xl border border-white/40 bg-white/80 p-6 shadow-xl backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-nile">{booking.tour_title}</h2>
              <span className="rounded-full bg-gold px-4 py-1 font-bold text-nile">{STATUS_KEYS[booking.status ?? "pending"] ? t(locale, STATUS_KEYS[booking.status ?? "pending"]) : booking.status}</span>
            </div>
            <div className="grid gap-3 text-nile sm:grid-cols-2">
              <p>👤 <b>{booking.name}</b></p>
              <p>📅 <b>{booking.booking_date}</b></p>
              <p>👥 <b>{t(locale, "myBooking.guests", { count: booking.guests })}</b></p>
              <p>🎫 {t(locale, "myBooking.codeLabel")} <b>{booking.booking_code}</b></p>
              {booking.total_price != null && <p>💰 {t(locale, "myBooking.total")} <b>${booking.total_price}</b></p>}
              {booking.deposit_paid != null && <p>✅ {t(locale, "myBooking.depositPaid")} <b>${booking.deposit_paid}</b></p>}
              {remaining != null && <p>🧾 {t(locale, "myBooking.leftToPay")} <b>${remaining}</b></p>}
            </div>
            {booking.status === "car_on_way" && <p className="rounded-2xl bg-gold/25 p-4 font-bold text-nile">{t(locale, "myBooking.carComing")}</p>}
            <a href={whatsappGeneralUrl(locale)} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-gold px-6 py-3 font-bold text-nile">{t(locale, "common.chatWhatsApp")}</a>
          </div>
        ); })}
      </div>
    </main>
  );
}
