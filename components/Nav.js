"use client";

import { useEffect, useRef, useState } from "react";
import { asset, basePath, site } from "@/lib/site";
import { useLanguage } from "@/components/LanguageProvider";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
];

export default function Nav() {
  const { language, setLanguage, t } = useLanguage();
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
        {t.topbar}
      </div>
      <header className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <a href={`${basePath}/`} className="brand" aria-label={`${site.name} — ${site.wordmark}`}>
            <img className="brand-logo" src={asset("/logo-mark.png")} alt="" width="36" height="40" />
            <span className="brand-name">
              {site.name}
              <small><span className="brand-km">KM Design ·</span>{" "}<span className="brand-desc">{language === "ar" ? "تصميم هوية وإدارة فنية" : <><span className="brand-keep">Branding Design</span>{" "}<span className="brand-keep">&amp; Art Director</span></>}</span></small>
            </span>
          </a>
          <nav className="nav-links" aria-label={language === "ar" ? "التنقل الرئيسي" : "Primary navigation"}>
            {links.map((l) => (
              <a key={l.href} href={`${basePath}/${l.href}`}>
                {t.nav[l.label.toLowerCase()]}
              </a>
            ))}
          </nav>
          <div className="nav-right">
            <button className="language-toggle" type="button" onClick={() => setLanguage(language === "en" ? "ar" : "en")} aria-label={t.nav.language} aria-pressed={language === "ar"}>
              <span className={language === "en" ? "language-active" : ""}>EN</span><i />
              <span className={language === "ar" ? "language-active" : ""}>عربي</span>
            </button>
            <a className="btn btn-ghost" href={`mailto:${site.email}`}>
              {t.nav.talk} <span aria-hidden>↗</span>
            </a>
            <button
              className={`menu-btn${open ? " open" : ""}`}
              aria-label={open ? t.nav.close : t.nav.open}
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
            {t.nav[l.label.toLowerCase()]}
          </a>
        ))}
        <button className="language-toggle mobile-language" type="button" onClick={() => { setLanguage(language === "en" ? "ar" : "en"); setOpen(false); }} aria-label={t.nav.language} aria-pressed={language === "ar"}>
          <span className={language === "en" ? "language-active" : ""}>EN</span><i /><span className={language === "ar" ? "language-active" : ""}>عربي</span>
        </button>
        <a className="btn btn-gold" href={`mailto:${site.email}`}>
          {t.nav.talk}
        </a>
      </div>
    </>
  );
}
