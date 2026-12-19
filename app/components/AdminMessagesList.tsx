"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Message = { id: number; created_at: string; name: string; phone: string; tour: string; message: string };

export default function AdminMessagesList() {
  const [messages, setMessages] = useState<Message[]>([]);
  async function load() {
    const { data } = await supabase.from("messages").select("*").order("created_at", { ascending: false });
    setMessages(data ?? []);
  }
  useEffect(() => { load(); }, []);
  async function remove(id: number) {
    await supabase.from("messages").delete().eq("id", id);
    load();
  }
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-nile">Messages ({messages.length})</h2>
      {messages.length === 0 && <p className="text-gray-500">No messages yet.</p>}
      {messages.map((m) => (
        <div key={m.id} className="rounded-3xl bg-white p-6 shadow">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-nile">{m.name} — {m.tour}</h3>
              <p className="text-sm text-gray-500">{new Date(m.created_at).toLocaleString()} — {m.phone}</p>
            </div>
            <div className="flex gap-2">
              <a href={`https://wa.me/${String(m.phone).replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold px-4 py-2 font-bold text-nile">WhatsApp</a>
              <button onClick={() => remove(m.id)} className="rounded-full border border-red-300 px-4 py-2 font-bold text-red-600">Delete</button>
            </div>
          </div>
          <p className="mt-3 whitespace-pre-line text-gray-700">{m.message}</p>
        </div>
      ))}
    </section>
  );
}
