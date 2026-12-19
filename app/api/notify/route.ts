import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "bad request" }, { status: 400 });
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "email not configured" }, { status: 500 });
  const rows = Object.entries(body as Record<string, unknown>)
    .map(([k, v]) => `<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">${k}</td><td style="padding:8px;border:1px solid #ddd">${String(v ?? "")}</td></tr>`)
    .join("");
  const subject = String((body as Record<string, unknown>).subject ?? "New message from Nile Life Trip website");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Nile Life Trip <info@nilelifetrip.com>",
      to: ["info@nilelifetrip.com", "nilelifetrip@gmail.com"],
      subject,
      html: `<h2>${subject}</h2><table style="border-collapse:collapse">${rows}</table>`,
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "send failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
