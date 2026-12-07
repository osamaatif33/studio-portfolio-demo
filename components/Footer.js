import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-meta">
        <span>
          <b>{site.wordmark}</b> · {site.role} · {site.city}
        </span>
        <span className="note">Preview build — name, copy, logo, images and contact details are placeholders.</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
      <div className="wrap footer-social">
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {site.connect.map((s) => (
            <a key={s.label} href={s.href}>
              {s.label}
            </a>
          ))}
        </div>
        <span>Social profiles — placeholder links</span>
      </div>
    </footer>
  );
}
