"use client";

import { asset, site } from "@/lib/site";
import SocialIcon from "@/components/SocialIcon";
import { useLanguage } from "@/components/LanguageProvider";

const languageCity = (language, t) => t.footer.city;

export default function Footer() {
  const { language, t } = useLanguage();
  return (
    <footer className="footer">
      <div className="wrap footer-brand">
        <img src={asset("/logo-lockup.png")} alt={`${site.wordmark} — ${site.tagline}`} height="96" />
        <span className="footer-brand-line" />
      </div>
      <div className="wrap footer-meta">
        <span>
          <b>KM Design</b> · {t.footer.role} · {languageCity(language, t)}
        </span>
        <span className="note">{t.footer.preview}</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
      <div className="wrap footer-social">
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {site.connect.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.label} (${t.opens})`}
            >
              <SocialIcon name={s.label} />
              <span>{s.label}</span>
            </a>
          ))}
        </div>
        <span>{t.footer.live}</span>
      </div>
    </footer>
  );
}
