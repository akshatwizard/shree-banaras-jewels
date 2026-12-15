"use client";
import { useState } from "react";
import { SITE, whatsappLink } from "@/data/site";
import { useFormSender, Honeypot } from "./formClient";

const LOOKING_FOR = [
  "Bridal necklace set",
  "Gold jewellery",
  "Diamond jewellery",
  "Kundan / polki",
  "Bangles",
  "Mangalsutra",
  "Exchange old gold",
];

// Visit booking: emails the store (and the visitor, if they give an email).
export default function VisitForm({ banner = false }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("Evening (5–8 PM)");
  const [items, setItems] = useState(["Bridal necklace set"]);
  const [company, setCompany] = useState("");
  const { status, error, fieldErrors, visitorEmailed, send } = useFormSender("booking");

  const dateText = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : "";

  function toggle(item) {
    setItems((cur) => (cur.includes(item) ? cur.filter((i) => i !== item) : [...cur, item]));
  }

  function waMessage() {
    return [
      "Hello Shree Banaras Jewels, I would like to visit your Sigra showroom.",
      name && `Name: ${name}`,
      dateText && `Preferred date: ${dateText}`,
      `Preferred time: ${time}`,
      items.length && `Looking for: ${items.join(", ")}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function submit(e) {
    e.preventDefault();
    send({ name, phone, email, dateText, time, interests: items, company });
  }

  const cls = `sbj-form${banner ? " sbj-form--banner" : ""}`;

  if (status === "done") {
    return (
      <div className={`${cls} sbj-form--done`} role="status">
        <p className="sbj-form__tick" aria-hidden="true">✓</p>
        <h2 className="sbj-form__title">Thank you, {name.split(" ")[0]}!</h2>
        <p>
          Your visit request has reached our team. We will call or WhatsApp you on <strong>{phone}</strong> to confirm
          {dateText ? ` your visit on ${dateText}` : " your visit"}.
        </p>
        {visitorEmailed && <p className="sbj-small">A confirmation has been sent to {email}.</p>}
        <a className="sbj-btn sbj-btn--gold sbj-btn--block" href={whatsappLink(waMessage())} target="_blank" rel="noopener">
          Also message us on WhatsApp
        </a>
        <p className="sbj-small sbj-center sbj-form__alt">
          <a href={SITE.directionsUrl} target="_blank" rel="noopener">
            Get directions to the showroom
          </a>
        </p>
      </div>
    );
  }

  return (
    <form className={cls} onSubmit={submit} noValidate>
      <h2 className="sbj-form__title">Book your showroom visit</h2>
      <p className="sbj-small">We confirm by call or WhatsApp. Walk-ins welcome every day, 11 AM – 8 PM.</p>
      <Honeypot value={company} onChange={setCompany} />
      <div className="sbj-form__row">
        <label>
          Your name *
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Priya" autoComplete="name" required />
          {fieldErrors.name && <span className="sbj-form__err">{fieldErrors.name}</span>}
        </label>
        <label>
          Mobile number *
          <input
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile"
            autoComplete="tel"
            required
          />
          {fieldErrors.phone && <span className="sbj-form__err">{fieldErrors.phone}</span>}
        </label>
      </div>
      <label>
        Email <span className="sbj-form__opt">(optional, for a confirmation)</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
        {fieldErrors.email && <span className="sbj-form__err">{fieldErrors.email}</span>}
      </label>
      <div className="sbj-form__row">
        <label>
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          Time
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            <option>Morning (11 AM–1 PM)</option>
            <option>Afternoon (1–5 PM)</option>
            <option>Evening (5–8 PM)</option>
          </select>
        </label>
      </div>
      <fieldset>
        <legend>I am looking for</legend>
        <div className="sbj-form__chips">
          {LOOKING_FOR.map((it) => (
            <button
              type="button"
              key={it}
              className={items.includes(it) ? "is-on" : ""}
              aria-pressed={items.includes(it)}
              onClick={() => toggle(it)}
            >
              {it}
            </button>
          ))}
        </div>
      </fieldset>
      {status === "error" && error && (
        <p className="sbj-form__msg" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="sbj-btn sbj-btn--gold sbj-btn--block" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Book my visit"}
      </button>
      <p className="sbj-small sbj-center sbj-form__alt">
        Prefer to talk? Call <a href={SITE.telLink}>{SITE.phoneDisplay}</a> ·{" "}
        <a href={whatsappLink(waMessage())} target="_blank" rel="noopener">
          WhatsApp
        </a>
      </p>
    </form>
  );
}
