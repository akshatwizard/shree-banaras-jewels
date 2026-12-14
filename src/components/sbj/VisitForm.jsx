"use client";
import { useState } from "react";
import { SITE, whatsappLink } from "@/data/site";

const LOOKING_FOR = [
  "Bridal necklace set",
  "Gold jewellery",
  "Diamond jewellery",
  "Kundan / polki",
  "Bangles",
  "Mangalsutra",
  "Exchange old gold",
];

// No backend: the form builds a WhatsApp message and opens it.
export default function VisitForm({ banner = false }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("Evening (5–8 PM)");
  const [items, setItems] = useState(["Bridal necklace set"]);

  function toggle(item) {
    setItems((cur) => (cur.includes(item) ? cur.filter((i) => i !== item) : [...cur, item]));
  }

  function submit(e) {
    e.preventDefault();
    const lines = [
      "Hello Shree Banaras Jewels, I would like to visit your Sigra showroom.",
      name && `Name: ${name}`,
      date && `Preferred date: ${new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}`,
      `Preferred time: ${time}`,
      items.length && `Looking for: ${items.join(", ")}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <form className={`sbj-form${banner ? " sbj-form--banner" : ""}`} onSubmit={submit}>
      <h2 className="sbj-form__title">Book your showroom visit</h2>
      <p className="sbj-small">We confirm on WhatsApp. Walk-ins welcome every day, 11 AM – 8 PM.</p>
      <label>
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Priya" autoComplete="name" />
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
        <legend>I am looking for (tap all that apply)</legend>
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
      <button type="submit" className="sbj-btn sbj-btn--gold sbj-btn--block">
        Send on WhatsApp
      </button>
      <p className="sbj-small sbj-center sbj-form__alt">
        Prefer to talk? Call <a href={SITE.telLink}>{SITE.phoneDisplay}</a> ·{" "}
        <a href={SITE.directionsUrl} target="_blank" rel="noopener">
          Get directions
        </a>
      </p>
    </form>
  );
}
