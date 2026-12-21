"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import WorkGrid from "@/components/WorkGrid";
import SocialIcon from "@/components/SocialIcon";
import { asset, site } from "@/lib/site";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const { language, t } = useLanguage();
  const logoMarkAssets = ["02", "04", "06", "07", "08", "09", "12", "13", "17", "18", "20", "22", "23", "26", "28", "29", "31", "34", "36", "37", "39"];
  const ribbon = [...logoMarkAssets, ...logoMarkAssets];

  return (
    <>
      <Nav />
      <main>
        <section className="hero" id="hero">
          <div className="wrap hero-grid">
            <Reveal>
              <div className="portrait-wrap">
                <div className="portrait-frame">
                  <span className="portrait-chip">{t.hero.portrait}</span>
                  <img src={asset("/portrait.jpg")} alt={t.portraitAlt} />
                  <div className="portrait-meta">
                    <strong>{site.name}</strong>
                    <span>{t.hero.role}</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="hero-text">
                <span className="tag">
                  <i />
                  {t.hero.tag}
                </span>
                <h1 className="display">
                  {t.hero.lines.map((line, i) => (
                    <span key={line}>
                      {i === t.hero.lines.length - 1 ? <span className="accent">{line}</span> : line}
                      {i < t.hero.lines.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </h1>
                <p className="lead">{t.hero.lead}</p>

                <div className="stats">
                  {site.stats.map((s, i) => (
                    <div key={s.label}>
                      <div className="stat-value">
                        {s.value}
                        {s.suffix ? <b>{s.suffix}</b> : null}
                      </div>
                      <div className="stat-label">{t.hero.stats[i]}</div>
                    </div>
                  ))}
                </div>

                <p className="note" style={{ marginTop: 12 }}>
                  {t.hero.note}
                </p>

                <div className="connect">
                  <div className="connect-label">{t.hero.connect}:</div>
                  <div className="connect-row">
                    {site.connect.map((s) => (
                      <a
                        key={s.label}
                        className="btn btn-pill"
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
                </div>

              </div>
            </Reveal>
          </div>

        </section>

        <section className="clients-section" id="clients">
          <div className="wrap">
            <Reveal>
              <span className="section-tag">{t.clients.tag}</span>
              <h2 className="section-title">
                {t.clients.title} <span className="accent">{t.clients.accent}</span>
              </h2>
            </Reveal>
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="ribbon">
              <div className="track">
                {ribbon.map((id, i) => (
                  <span key={`a-${i}`} className="client-logo"><img src={asset(`/client-logos/band/${id}.webp`)} alt="" loading="eager" data-narrow={id === "07" ? "1" : undefined} /></span>
                ))}
              </div>
            </div>
            <div className="ribbon alt">
              <div className="track rev">
                {ribbon.slice().reverse().map((id, i) => (
                  <span key={`b-${i}`} className="client-logo"><img src={asset(`/client-logos/band/${id}.webp`)} alt="" loading="eager" data-narrow={id === "07" ? "1" : undefined} /></span>
                ))}
              </div>
            </div>
          </div>
          <div className="wrap">
            <p className="note" style={{ marginTop: 26 }}>
              {t.clients.note}
            </p>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="section-tag">{t.services.tag}</span>
                  <h2 className="section-title">
                  {t.services.title} <span className="accent">{t.services.accent}</span>
                </h2>
                </div>
                <p className="section-sub">
                  {t.services.intro}
                </p>
              </div>
            </Reveal>
            <div className="services-list">
              {site.services.map((s, i) => (
                <Reveal key={s.n} delay={i * 70}>
                  <a className="service-row" href={s.href || "#contact"}>
                    <span className="service-num">{s.n}</span>
                    <span className="service-body">
                      <h3>{t.services.items[i][0]}</h3>
                      <p>{t.services.items[i][1]}</p>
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
                  <span className="section-tag">{t.about.tag}</span>
                  <h2 className="section-title">
                    {t.about.heading} <span className="accent">{t.about.accent}</span>
                  </h2>
                </div>
                <p className="section-sub">
                  {t.about.sub}
                </p>
              </div>
            </Reveal>
            <div className="about-grid single">
              <Reveal>
                <div className="about-copy">
                  <p>{t.about.paragraph}</p>
                </div>
              </Reveal>
              <Reveal delay={90}>
                <div className="about-side">
                  <div className="about-slot">
                    <small>{t.about.tools}</small>
                    <p>{t.about.toolSlot}</p>
                  </div>
                  <div className="skill-chips">
                    {t.about.skills.map((s) => (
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
              <span className="section-tag">{t.contact.tag}</span>
              <h2 className="contact-title">
                {t.contact.heading} <span className="accent">{t.contact.accent}</span>
              </h2>
              <p className="lead" style={{ marginTop: 20 }}>
                {t.contact.body}
              </p>
              <div className="socials">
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
            </Reveal>
            <Reveal delay={90}>
              <div className="contact-tiles">
                <a className="contact-tile" href={`mailto:${site.email}`}>
                  <small>{t.contact.email}</small>
                  <span>{site.email}</span>
                </a>
                <a className="contact-tile" href={`tel:${site.phoneHref}`}>
                  <small>{t.contact.phone}</small>
                  <span>{site.phone}</span>
                </a>
                <div className="contact-tile">
                  <small>{t.contact.studio}</small>
                  <span>{t.footer.city}</span>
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
