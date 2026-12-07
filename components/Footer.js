import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>
          <b>{site.wordmark}</b> · {site.role} · {site.city}
        </span>
        <span className="note">
          Preview build — name, copy, logo, images and contact details are placeholders for review.
        </span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
