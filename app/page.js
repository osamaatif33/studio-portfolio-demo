import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import WorkGrid from "@/components/WorkGrid";
import SocialIcon from "@/components/SocialIcon";
import { asset, site } from "@/lib/site";

export default function Home() {
  const ribbon = [...site.clients, ...site.clients];

  return (
    <>
      <Nav />
      <main>
        <section className="hero" id="hero">
          <div className="wrap hero-grid">
            <Reveal>
              <div className="portrait-wrap">
                <div className="portrait-frame">
                  <span className="portrait-chip">Client portrait — placeholder crop</span>
                  <img src={asset("/portrait.jpg")} alt={`${site.name} portrait`} />
                  <div className="portrait-meta">
                    <strong>{site.name}</strong>
                    <span>{site.role}</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="hero-text">
                <span className="tag">
                  <i />
                  {site.hero.tag}
                </span>
                <h1 className="display">
                  {site.hero.lines.map((line, i) => (
                    <span key={line}>
                      {i === site.hero.lines.length - 1 ? <span className="accent">{line}</span> : line}
                      {i < site.hero.lines.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </h1>
                <p className="lead">{site.hero.lead}</p>

                <div className="stats">
                  {site.stats.map((s) => (
                    <div key={s.label}>
                      <div className="stat-value">
                        {s.value}
                        {s.suffix ? <b>{s.suffix}</b> : null}
                      </div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>

                <p className="note" style={{ marginTop: 12 }}>
                  Years of experience from the client. Brand and market figures are still placeholders.
                </p>

                <div className="connect">
                  <div className="connect-label">Connect:</div>
                  <div className="connect-row">
                    {site.connect.map((s) => (
                      <a
                        key={s.label}
                        className="btn btn-pill"
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${s.label} (opens in a new tab)`}
                      >
                        <SocialIcon name={s.label} />
                        <span>{s.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="clients-section" id="clients">
          <div className="wrap">
            <Reveal>
              <span className="section-tag">Partners &amp; Collaborations</span>
              <h2 className="section-title">
                Selected Clients &amp; <span className="accent">Brands</span>
              </h2>
            </Reveal>
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="ribbon">
              <div className="track">
                {ribbon.map((c, i) => (
                  <span key={`a-${i}`} className={`client-logo ${i % 2 ? "gold" : ""}`}>
                    <span className="client-mark">{c.slice(0, 2)}</span>
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="ribbon alt">
              <div className="track rev">
                {ribbon.map((c, i) => (
                  <span key={`b-${i}`} className={`client-logo ${i % 2 ? "" : "gold"}`}>
                    <span className="client-mark">{c.slice(0, 2)}</span>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="wrap">
            <p className="note" style={{ marginTop: 26 }}>
              Placeholder wordmarks — real client logos go here.
            </p>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="section-tag">Expertise</span>
                  <h2 className="section-title">
                  Capabilities &amp; Core <span className="accent">Disciplines</span>
                </h2>
                </div>
                <p className="section-sub">
                  Four disciplines, one system. Every project is handed over with the source files and the rules
                  needed to keep it consistent.
                </p>
              </div>
            </Reveal>
            <div className="services-list">
              {site.services.map((s, i) => (
                <Reveal key={s.n} delay={i * 70}>
                  <a className="service-row" href="#contact">
                    <span className="service-num">{s.n}</span>
                    <span className="service-body">
                      <h3>{s.title}</h3>
                      <p>{s.body}</p>
                    </span>
                    <span className="service-arrow" aria-hidden>
                      →
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="wrap">
            <WorkGrid />
          </div>
        </section>

        <section className="section" id="about">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="section-tag">{site.about.tag}</span>
                  <h2 className="section-title">
                    {site.about.heading} <span className="accent">{site.about.headingAccent}</span>
                  </h2>
                </div>
                <p className="section-sub">
                  Two years of practice across branding, visual identity and social creatives.
                </p>
              </div>
            </Reveal>
            <div className="about-grid">
              <Reveal>
                <div className="about-copy">
                  {site.about.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={90}>
                <div>
                  <div className="about-slot">
                    <small>Tools &amp; expertise</small>
                    <p>{site.about.toolsSlot}</p>
                  </div>
                  <div className="skill-chips">
                    {["Branding", "Visual Identity", "Social Media Creatives", "Packaging", "Print"].map((s) => (
                      <span key={s} className="chip-sm">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-grid">
            <Reveal>
              <span className="section-tag">{site.contact.tag}</span>
              <h2 className="contact-title">
                {site.contact.heading} <span className="accent">{site.contact.headingAccent}</span>
              </h2>
              <p className="lead" style={{ marginTop: 20 }}>
                {site.contact.body}
              </p>
              <div className="socials">
                {site.connect.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                  >
                    <SocialIcon name={s.label} />
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="contact-tiles">
                <a className="contact-tile" href={`mailto:${site.email}`}>
                  <small>Email</small>
                  <span>{site.email}</span>
                </a>
                <a className="contact-tile" href={`tel:${site.phoneHref}`}>
                  <small>Phone / WhatsApp</small>
                  <span>{site.phone}</span>
                </a>
                <div className="contact-tile">
                  <small>Studio</small>
                  <span>{site.city}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
