"use client";
import { useState } from "react";
import { SITE, whatsappLink } from "@/data/site";
import { useFormSender, Honeypot } from "./formClient";

const TOPICS = [
  "Gold jewellery",
  "Diamond jewellery",
  "Wedding / bridal jewellery",
  "Kundan, polki & gemstone",
  "Platinum jewellery",
  "Silver, coins & bars",
  "Old gold exchange",
  "Today's gold rate",
  "Custom design",
  "Something else",
];

// General enquiry: emails the store (and the visitor, if they give an email).
export default function EnquiryForm({ defaultTopic = "", title = "Send us an enquiry" }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(defaultTopic);
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const { status, error, fieldErrors, visitorEmailed, send } = useFormSender("enquiry");

  function submit(e) {
    e.preventDefault();
    send({ name, phone, email, interest, message, company });
  }

  if (status === "done") {
    return (
      <div className="sbj-form sbj-form--done" role="status">
        <p className="sbj-form__tick" aria-hidden="true">✓</p>
        <h2 className="sbj-form__title">Thank you, {name.split(" ")[0]}!</h2>
        <p>
          We have received your enquiry and will contact you on <strong>{phone}</strong> soon.
        </p>
        {visitorEmailed && <p className="sbj-small">A copy has been sent to {email}.</p>}
        <a
          className="sbj-btn sbj-btn--gold sbj-btn--block"
          href={whatsappLink(`Hello, I sent an enquiry on your website${interest ? ` about ${interest.toLowerCase()}` : ""}.`)}
          target="_blank"
          rel="noopener"
        >
          Also message us on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form className="sbj-form" onSubmit={submit} noValidate>
      <h2 className="sbj-form__title">{title}</h2>
      <p className="sbj-small">We will get back to you by call, WhatsApp or email.</p>
      <Honeypot value={company} onChange={setCompany} />
      <div className="sbj-form__row">
        <label>
          Your name *
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
          {fieldErrors.name && <span className="sbj-form__err">{fieldErrors.name}</span>}
        </label>
        <label>
          Mobile number *
          <input type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" required />
          {fieldErrors.phone && <span className="sbj-form__err">{fieldErrors.phone}</span>}
        </label>
      </div>
      <label>
        Email <span className="sbj-form__opt">(optional, for a copy)</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        {fieldErrors.email && <span className="sbj-form__err">{fieldErrors.email}</span>}
      </label>
      <label>
        I am interested in
        <select value={interest} onChange={(e) => setInterest(e.target.value)}>
          <option value="">Choose a topic</option>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Design, budget, occasion…" />
        {fieldErrors.message && <span className="sbj-form__err">{fieldErrors.message}</span>}
      </label>
      {status === "error" && error && (
        <p className="sbj-form__msg" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="sbj-btn sbj-btn--gold sbj-btn--block" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      <p className="sbj-small sbj-center sbj-form__alt">
        Or call <a href={SITE.telLink}>{SITE.phoneDisplay}</a>
      </p>
    </form>
  );
}
