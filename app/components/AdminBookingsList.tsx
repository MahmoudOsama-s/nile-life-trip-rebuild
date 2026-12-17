"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

type Booking = {
  id: number; tour_title: string; name: string; booking_date: string; guests: number;
  booking_code?: string | null; phone?: string | null;
  total_price?: number | null; deposit_paid?: number | null; status?: string | null;
};

const STATUSES = [
  { value: "pending", label: "⏳ Pending" },
  { value: "confirmed", label: "✅ Confirmed" },
  { value: "car_on_way", label: "🚗 Car on the way" },
  { value: "completed", label: "🎉 Completed" },
  { value: "cancelled", label: "❌ Cancelled" },
];

export default function AdminBookingsList({ bookings }: { bookings: Booking[] }) {
  const [rows, setRows] = useState(bookings);
  const [msg, setMsg] = useState("");

  async function update(id: number, patch: Partial<Booking>) {
    const { error } = await supabase.from("bookings").update(patch).eq("id", id);
    if (error) { setMsg(`Could not update: ${error.message} — did you run the bookings SQL?`); return; }
    setRows((r) => r.map((b) => (b.id === id ? { ...b, ...patch } : b)));
    setMsg("Saved ✅");
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Bookings ({rows.length})</h2>
      {msg && <p className="font-bold text-nile">{msg}</p>}
      {rows.length === 0 ? <p>No bookings yet.</p> : rows.map((b) => {
        const remaining = b.total_price != null ? b.total_price - (b.deposit_paid ?? 0) : null;
        const waText = encodeURIComponent(`Hello ${b.name}, this is Nile Life Trip. Your ${b.tour_title} is on ${b.booking_date}. Your booking code is ${b.booking_code ?? ""}. ${b.status === "car_on_way" ? "Your car has left and is coming to meet you at your hotel." : "We will confirm every detail here on WhatsApp."}`);
        return (
          <div key={b.id} className="space-y-3 rounded-3xl border border-white/40 bg-white/80 p-5 shadow-lg backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-lg font-bold text-nile">{b.tour_title}</p>
              <span className="rounded-full bg-gold px-3 py-1 text-sm font-bold text-nile">🎫 {b.booking_code ?? "No code yet"}</span>
            </div>
            <p className="text-gray-600">{b.name} — {b.booking_date} — {b.guests} guests{b.phone ? ` — ${b.phone}` : ""}{remaining != null ? ` — left to pay $${remaining}` : ""}</p>
            <div className="flex flex-wrap items-end gap-3">
              <label className="text-sm font-bold text-nile">Status
                <select value={b.status ?? "pending"} onChange={(e) => update(b.id, { status: e.target.value })} className="mt-1 block rounded-2xl border border-nile/20 bg-sand/50 p-2">
                  {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </label>
              <label className="text-sm font-bold text-nile">Total $
                <input type="number" defaultValue={b.total_price ?? ""} onBlur={(e) => update(b.id, { total_price: e.target.value ? Number(e.target.value) : null })} className="mt-1 block w-28 rounded-2xl border border-nile/20 bg-sand/50 p-2" />
              </label>
              <label className="text-sm font-bold text-nile">Deposit $
                <input type="number" defaultValue={b.deposit_paid ?? ""} onBlur={(e) => update(b.id, { deposit_paid: e.target.value ? Number(e.target.value) : null })} className="mt-1 block w-28 rounded-2xl border border-nile/20 bg-sand/50 p-2" />
              </label>
              <label className="text-sm font-bold text-nile">WhatsApp number
                <input type="tel" defaultValue={b.phone ?? ""} placeholder="+20 1xx xxx xxxx" onBlur={(e) => update(b.id, { phone: e.target.value || null })} className="mt-1 block w-44 rounded-2xl border border-nile/20 bg-sand/50 p-2" />
              </label>
              {!b.booking_code && <button onClick={() => update(b.id, { booking_code: "NLT-" + Math.floor(100000 + Math.random() * 900000) })} className="rounded-full bg-nile px-5 py-2 font-bold text-sand">Generate code</button>}
              {b.phone && <a href={`https://wa.me/${b.phone.replace(/[^0-9]/g, "")}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold px-5 py-2 font-bold text-nile">💬 Notify on WhatsApp</a>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
