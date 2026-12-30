import { NextResponse } from "next/server";
import { site } from "@/lib/site";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function POST(request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json(
      { ok: false, error: "Email service is not set up yet." },
      { status: 500 }
    );
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = String(data.name || "").trim();
  const phone = String(data.phone || "").trim();
  const service = String(data.service || "").trim();
  const message = String(data.message || "").trim();

  if (name.length < 2 || phone.replace(/\D/g, "").length < 10 || !service) {
    return NextResponse.json(
      { ok: false, error: "Please check the name and phone number." },
      { status: 400 }
    );
  }
  if (name.length > 100 || phone.length > 30 || service.length > 100 || message.length > 2000) {
    return NextResponse.json({ ok: false, error: "Input is too long." }, { status: 400 });
  }

  const to = process.env.BOOKING_TO_EMAIL || site.email;
  const from = process.env.BOOKING_FROM_EMAIL || "Nivaan Technologies <onboarding@resend.dev>";

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#0d2b5c;line-height:1.6">
      <h2 style="margin:0 0 12px">New service request</h2>
      <p style="margin:0 0 4px"><strong>Name:</strong> ${esc(name)}</p>
      <p style="margin:0 0 4px"><strong>Phone:</strong> ${esc(phone)}</p>
      <p style="margin:0 0 4px"><strong>Service:</strong> ${esc(service)}</p>
      <p style="margin:8px 0 0"><strong>Problem details:</strong><br>${esc(message || "—").replace(
        /\n/g,
        "<br>"
      )}</p>
    </div>`;

  const text = [
    "New service request",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    `Problem details: ${message || "—"}`,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `New service request: ${service} - ${name}`,
        html,
        text,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("Booking email failed:", res.status, detail);
      return NextResponse.json(
        { ok: false, error: "Could not send your request right now." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Booking email error:", err);
    return NextResponse.json(
      { ok: false, error: "Could not send your request right now." },
      { status: 502 }
    );
  }
}
