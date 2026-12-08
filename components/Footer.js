import { asset, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-brand">
        <img src={asset("/logo-lockup.png")} alt={`${site.wordmark} — ${site.tagline}`} height="96" />
        <span className="footer-brand-line" />
      </div>
      <div className="wrap footer-meta">
        <span>
          <b>{site.wordmark}</b> · {site.role} · {site.city}
        </span>
        <span className="note">Preview build — copy, client logos, project images and contact details are placeholders.</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
      <div className="wrap footer-social">
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {site.connect.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>
        <span>Social profiles — live links</span>
      </div>
    </footer>
  );
}
