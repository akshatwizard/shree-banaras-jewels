"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/sbj/Icon";

// Phone menu: slide-in drawer with expandable categories. `menu` is plain data from the server.
export default function MobileMenu({ menu, rateHref }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const drawer = useRef(null);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    // Closed drawer: nothing inside can be focused or read out.
    if (drawer.current) drawer.current.inert = !open;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" className="sbj-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
        <Icon name="menu" size={26} />
      </button>
      <div className={`sbj-drawer${open ? " is-open" : ""}`} ref={drawer} aria-hidden={!open}>
        <button type="button" className="sbj-drawer__scrim" aria-label="Close menu" tabIndex={-1} onClick={() => setOpen(false)} />
        <nav className="sbj-drawer__panel" aria-label="Main menu">
          <div className="sbj-drawer__head">
            <span>Menu</span>
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
              <Icon name="close" size={24} />
            </button>
          </div>
          <ul>
            {menu.map((c) => (
              <li key={c.href} className={expanded === c.href ? "is-open" : ""}>
                <div className="sbj-drawer__row">
                  <a href={c.href}>{c.name}</a>
                  <button
                    type="button"
                    aria-label={`Show ${c.name} types`}
                    aria-expanded={expanded === c.href}
                    onClick={() => setExpanded(expanded === c.href ? null : c.href)}
                  >
                    <Icon name="chevron" size={22} />
                  </button>
                </div>
                {expanded === c.href && (
                  <ul className="sbj-drawer__sub">
                    {c.subs.map((s) => (
                      <li key={s.href}>
                        <a href={s.href}>{s.name}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="sbj-drawer__foot">
            <a href={rateHref} target="_blank" rel="noopener">
              ✦ Today&apos;s Gold Rate
            </a>
            <a href="/about-us">About us</a>
            <a href="/#enquiry">Send an enquiry</a>
          </div>
        </nav>
      </div>
    </>
  );
}
