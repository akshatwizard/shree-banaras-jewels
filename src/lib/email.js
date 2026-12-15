// Sends form emails through Resend (https://resend.com/docs/api-reference/emails/send-email).
// Server-only. Needs RESEND_API_KEY in Vercel. Optional overrides:
//   EMAIL_FROM     default "Shree Banaras Jewels <info@shreebanarasjewels.com>"
//   ADMIN_EMAILS   comma-separated, default digitalsbjbanaras@gmail.com,akshat.gd@gmail.com
//   EMAIL_DRY_RUN  "1" logs the emails instead of sending (for testing)

import { SITE, whatsappLink } from "@/data/site";

const FROM = process.env.EMAIL_FROM || "Shree Banaras Jewels <info@shreebanarasjewels.com>";
const ADMINS = (process.env.ADMIN_EMAILS || "digitalsbjbanaras@gmail.com,akshat.gd@gmail.com")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const REPLY_TO_STORE = "digitalsbjbanaras@gmail.com";

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY) || process.env.EMAIL_DRY_RUN === "1";
}

async function send(payload) {
  if (process.env.EMAIL_DRY_RUN === "1") {
    console.log("[email dry run]", JSON.stringify({ ...payload, html: `${payload.html.length} chars` }));
    return { id: "dry-run" };
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Resend ${res.status}: ${data.message || "send failed"}`);
  return data;
}

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function layout(title, bodyHtml) {
  return `<!doctype html><html><body style="margin:0;background:#f6efe4;font-family:Arial,Helvetica,sans-serif;color:#2b1a16">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6efe4;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden">
<tr><td style="background:#3d0b0f;padding:20px 28px;text-align:center">
<img src="${SITE.url}/media/logo.png" alt="Shree Banaras Jewels" width="200" style="display:inline-block;max-width:200px;height:auto;color:#f3e3c3;font-family:Georgia,serif;font-size:22px">
</td></tr>
<tr><td style="padding:28px">
<h1 style="font-family:Georgia,serif;font-size:24px;color:#3d0b0f;margin:0 0 16px">${title}</h1>
${bodyHtml}
</td></tr>
<tr><td style="background:#fbf6ee;padding:18px 28px;font-size:13px;color:#6e5d57;line-height:1.6">
<strong style="color:#3d0b0f">${esc(SITE.legalName)}</strong><br>
${esc(SITE.address.full)}<br>
${esc(SITE.hours)} · <a href="${SITE.telLink}" style="color:#7d1f20">${esc(SITE.phoneDisplay)}</a><br>
<a href="${SITE.directionsUrl}" style="color:#7d1f20">Get directions</a> · <a href="${SITE.url}" style="color:#7d1f20">shreebanarasjewels.com</a>
</td></tr></table></td></tr></table></body></html>`;
}

function rows(fields) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:15px">${fields
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px 8px 0;color:#6e5d57;vertical-align:top;white-space:nowrap;border-bottom:1px solid #eadfce">${esc(k)}</td><td style="padding:8px 0;border-bottom:1px solid #eadfce">${esc(v).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("")}</table>`;
}

function btn(href, label) {
  return `<a href="${href}" style="display:inline-block;background:#b8893b;color:#2a1503;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px;margin:6px 8px 6px 0">${label}</a>`;
}

export function fieldsFor(sub) {
  const isBooking = sub.type === "booking";
  return [
    ["Form", isBooking ? "Showroom visit booking" : "Website enquiry"],
    ["Name", sub.name],
    ["Phone", sub.phone],
    ["Email", sub.email],
    ["Preferred date", sub.dateText],
    ["Preferred time", sub.time],
    ["Looking for", sub.interests?.join(", ")],
    ["Interested in", sub.interest],
    ["Message", sub.message],
    ["Page", sub.page],
  ];
}

export async function sendFormEmails(sub) {
  const isBooking = sub.type === "booking";
  const fields = fieldsFor(sub);
  const text = fields.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
  const subjectAdmin = isBooking
    ? `New visit booking: ${sub.name}${sub.dateText ? `, ${sub.dateText}` : ""}`
    : `New website enquiry: ${sub.name}`;

  const phoneDigits = sub.phone.replace(/\D/g, "").replace(/^0+/, "");
  const waVisitor = `https://wa.me/${phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits}`;

  const admin = send({
    from: FROM,
    to: ADMINS,
    subject: subjectAdmin,
    ...(sub.email ? { reply_to: sub.email } : {}),
    html: layout(
      isBooking ? "New showroom visit booking" : "New website enquiry",
      `${rows(fields)}
<p style="margin:20px 0 0">${btn(`tel:${sub.phone.replace(/[^\d+]/g, "")}`, "Call customer")}${btn(waVisitor, "WhatsApp customer")}</p>
<p style="font-size:13px;color:#6e5d57;margin:14px 0 0">${sub.email ? "Reply to this email to answer the customer directly." : "The customer did not leave an email address."}</p>`,
    ),
    text: `${subjectAdmin}\n\n${text}`,
  });

  const jobs = [admin];
  if (sub.email) {
    const greeting = `Dear ${esc(sub.name)},`;
    const body = isBooking
      ? `<p style="font-size:15px;line-height:1.6">${greeting}</p>
<p style="font-size:15px;line-height:1.6">Thank you for booking a visit to Shree Banaras Jewels. Our team will call or WhatsApp you shortly to confirm your time.</p>
${rows(fields.filter(([k]) => ["Preferred date", "Preferred time", "Looking for"].includes(k)))}
<p style="font-size:15px;line-height:1.6;margin-top:18px">For your visit, bring a photo of your outfit and any old gold you would like to exchange. Remember: only <strong>5% making charges</strong> on 22K &amp; 18K gold and diamond jewellery.</p>`
      : `<p style="font-size:15px;line-height:1.6">${greeting}</p>
<p style="font-size:15px;line-height:1.6">Thank you for contacting Shree Banaras Jewels. We have received your message and will get back to you soon.</p>
${rows(fields.filter(([k]) => ["Interested in", "Message"].includes(k)))}`;
    jobs.push(
      send({
        from: FROM,
        to: [sub.email],
        reply_to: REPLY_TO_STORE,
        subject: isBooking
          ? "Your visit to Shree Banaras Jewels is noted"
          : "We received your message | Shree Banaras Jewels",
        html: layout(
          isBooking ? "We look forward to seeing you" : "Thank you for your enquiry",
          `${body}<p style="margin:20px 0 0">${btn(SITE.directionsUrl, "Get directions")}${btn(
            whatsappLink("Hello, I just sent a form on your website."),
            "WhatsApp us",
          )}</p>`,
        ),
        text: `${isBooking ? "Thank you for booking a visit to Shree Banaras Jewels. Our team will contact you shortly to confirm." : "Thank you for contacting Shree Banaras Jewels. We will get back to you soon."}\n\n${SITE.address.full}\n${SITE.hours}\nPhone/WhatsApp: ${SITE.phoneDisplay}`,
      }),
    );
  }

  const [adminResult, visitorResult] = await Promise.allSettled(jobs);
  if (adminResult.status === "rejected") throw adminResult.reason;
  if (visitorResult?.status === "rejected") console.error("visitor email failed:", visitorResult.reason?.message);
  return { visitorEmailed: visitorResult?.status === "fulfilled" };
}
