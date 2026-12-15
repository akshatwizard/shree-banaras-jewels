import { NextResponse } from "next/server";
import { sendFormEmails, emailConfigured } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Best-effort limit per server instance: 5 submissions per IP per 10 minutes.
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const clean = (v, max = 200) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, max) : "");

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const sub = {
    type: body.type === "booking" ? "booking" : "enquiry",
    name: clean(body.name, 80),
    phone: clean(body.phone, 20),
    email: clean(body.email, 120).toLowerCase(),
    dateText: clean(body.dateText, 40),
    time: clean(body.time, 40),
    interests: Array.isArray(body.interests) ? body.interests.map((x) => clean(x, 40)).filter(Boolean).slice(0, 10) : [],
    interest: clean(body.interest, 60),
    message: clean(body.message, 2000),
    page: clean(body.page, 200),
  };

  const errors = {};
  if (sub.name.length < 2) errors.name = "Please enter your name.";
  const digits = sub.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) errors.phone = "Please enter a valid mobile number.";
  if (sub.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(sub.email)) errors.email = "Please check your email address.";
  if (sub.type === "enquiry" && sub.message.length < 3 && !sub.interest) errors.message = "Please tell us what you are looking for.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  // Spam traps (after validation, so real visitors always see field errors): a hidden field
  // people never fill, and a complete form sent within 2 seconds of the page opening.
  if (body.company || (Number(body.elapsed) > 0 && Number(body.elapsed) < 2000)) {
    return NextResponse.json({ ok: true });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) {
    return NextResponse.json({ ok: false, error: "Too many submissions. Please call or WhatsApp us." }, { status: 429 });
  }

  if (!emailConfigured()) {
    console.error("RESEND_API_KEY is not set; form not emailed", sub.type, sub.page);
    return NextResponse.json(
      { ok: false, error: "Our form is temporarily unavailable. Please call or WhatsApp us on 088088 88870." },
      { status: 503 },
    );
  }

  try {
    const result = await sendFormEmails(sub);
    return NextResponse.json({ ok: true, ...result });
  } catch (e) {
    console.error("form email failed:", e.message);
    return NextResponse.json(
      { ok: false, error: "Sorry, we could not send your form. Please call or WhatsApp us on 088088 88870." },
      { status: 502 },
    );
  }
}
