"use client";

import { useEffect, useState } from "react";
import { basePath, site } from "@/lib/site";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="topbar">
        Preview build for {site.name} <span>· placeholder content, not final copy</span>
      </div>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href={`${basePath}/`} className="brand">
            <span className="brand-dot" />
            {site.wordmark}
            <small>{site.tagline}</small>
          </a>
          <nav className="nav-links">
            {links.map((l) => (
              <a key={l.href} href={`${basePath}/${l.href}`}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="nav-right">
            <a className="btn btn-gold" href={`mailto:${site.email}`}>
              Let&apos;s talk
            </a>
            <button
              className="menu-btn"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>
      <div className={`mobile-panel ${open ? "open" : ""}`}>
        {links.map((l) => (
          <a key={l.href} href={`${basePath}/${l.href}`} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="btn btn-gold" href={`mailto:${site.email}`}>
          Let&apos;s talk
        </a>
      </div>
    </>
  );
}
