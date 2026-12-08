"use client";

import { useEffect, useRef, useState } from "react";
import { asset, basePath, site } from "@/lib/site";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const topbarRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // the mobile panel hangs under the bar, so it needs the topbar height when the page is at the top
  useEffect(() => {
    const setVar = () => {
      const h = topbarRef.current ? topbarRef.current.offsetHeight : 0;
      document.documentElement.style.setProperty("--topbar-h", `${h}px`);
    };
    setVar();
    window.addEventListener("resize", setVar);
    return () => window.removeEventListener("resize", setVar);
  }, []);

  // reference behaviour: the bar swaps to its scrolled state past 20px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="topbar" ref={topbarRef}>
        Preview build for {site.name} <span>· placeholder content, not final copy</span>
      </div>
      <header className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <a href={`${basePath}/`} className="brand" aria-label={`${site.name} — ${site.wordmark}`}>
            <img className="brand-logo" src={asset("/logo-mark.png")} alt="" width="36" height="40" />
            <span className="brand-name">
              {site.name}
              <small>KM Design · Graphic Design</small>
            </span>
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
              className={`menu-btn${open ? " open" : ""}`}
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
