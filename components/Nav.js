"use client";

import { useEffect, useState } from "react";
import { basePath, site } from "@/lib/site";

const links = [
  { label: "About", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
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
          <a href={`${basePath}/`} className="brand" aria-label={site.name}>
            <span className="brand-mark">
              Karim
              <br />
              Ezz
            </span>
            <span className="brand-dot" />
          </a>
          <nav className="nav-links">
            {links.map((l) => (
              <a key={l.href} href={`${basePath}/${l.href}`}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="nav-right">
            <a className="btn btn-ghost" href={`mailto:${site.email}`}>
              Let&apos;s Talk <span aria-hidden>↗</span>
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
          Let&apos;s Talk
        </a>
      </div>
    </>
  );
}
