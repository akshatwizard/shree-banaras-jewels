"use client";
import { useEffect, useRef, useState } from "react";

// Shared state for the site's forms: posts to /api/enquiry.
export function useFormSender(type) {
  const started = useRef(0);
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [visitorEmailed, setVisitorEmailed] = useState(false);

  useEffect(() => {
    started.current = Date.now();
  }, []);

  async function send(data) {
    setStatus("sending");
    setError("");
    setFieldErrors({});
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          type,
          page: window.location.pathname,
          elapsed: Date.now() - started.current,
        }),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) {
        // For Google Tag Manager: use the "generate_lead" event as a conversion trigger.
        (window.dataLayer = window.dataLayer || []).push({
          event: "generate_lead",
          form_type: type,
          form_page: window.location.pathname,
        });
        setVisitorEmailed(Boolean(out.visitorEmailed));
        setStatus("done");
        return true;
      }
      setFieldErrors(out.errors || {});
      setError(out.error || (out.errors ? "Please check the highlighted fields." : "Something went wrong."));
      setStatus("error");
    } catch {
      setError("No connection. Please call or WhatsApp us on 088088 88870.");
      setStatus("error");
    }
    return false;
  }

  return { status, error, fieldErrors, visitorEmailed, send, reset: () => setStatus("idle") };
}

// Hidden field that only bots fill in.
export function Honeypot({ value, onChange }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
      <label>
        Company
        <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}
