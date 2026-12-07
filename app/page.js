import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import WorkGrid from "@/components/WorkGrid";
import { asset, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <Reveal>
                <span className="eyebrow">{site.hero.eyebrow}</span>
                <h1 className="display">
                  {site.hero.lines.map((line, i) => (
                    <span key={line}>
                      {i === site.hero.lines.length - 1 ? <span className="accent">{line}</span> : line}
                      {i < site.hero.lines.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </h1>
                <p className="lead">{site.hero.lead}</p>
                <div className="hero-actions">
                  <a className="btn btn-gold" href="#work">
                    View selected work
                  </a>
                  <a className="btn btn-ghost" href={`mailto:${site.email}`}>
                    Start a project
                  </a>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="stats">
                  {site.stats.map((s) => (
                    <div key={s.label}>
                      <div className="stat-value">{s.value}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={80}>
              <div className="portrait-wrap">
                <div className="portrait-frame">
                  <span className="portrait-chip">Client portrait — placeholder crop</span>
                  <img src={asset("/portrait.jpg")} alt={`${site.name} portrait`} />
                  <div className="portrait-meta">
                    <div>
                      <strong>{site.name}</strong>
                      <span>{site.role}</span>
                    </div>
                    <span className="avail">
                      <i /> {site.availability}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0, borderTop: 0 }}>
          <div className="wrap">
            <Reveal>
              <span className="eyebrow">Selected clients</span>
              <div className="clients">
                {site.clients.map((c) => (
                  <span className="client" key={c}>
                    {c}
                  </span>
                ))}
              </div>
              <p className="note" style={{ marginTop: 18 }}>
                Placeholder logos — client wordmarks go here.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="eyebrow">Capabilities</span>
                  <h2 className="section-title">What I design</h2>
                </div>
                <p className="section-sub">
                  Six services, one system. Every project is delivered with the source files and the rules
                  needed to keep it consistent after handover.
                </p>
              </div>
            </Reveal>
            <div className="services-grid">
              {site.services.map((s, i) => (
                <Reveal key={s.n} delay={i * 60}>
                  <article className="service-card">
                    <div className="service-n">{s.n}</div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="eyebrow">Portfolio</span>
                  <h2 className="section-title">Selected work</h2>
                </div>
                <p className="section-sub">
                  Nine placeholder case studies across identity, logo, packaging and social. Each one opens a
                  full case page with the project data and a gallery.
                </p>
              </div>
            </Reveal>
            <WorkGrid />
          </div>
        </section>

        <section className="section" id="about">
          <div className="wrap">
            <div className="about-grid">
              <Reveal>
                <span className="eyebrow">About</span>
                <h2 className="section-title">{site.about.heading}</h2>
                <div className="skill-chips">
                  {site.about.skills.map((s) => (
                    <span className="chip-sm" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="about-copy">
                  {site.about.body.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal delay={80}>
              <blockquote className="quote">
                <p>{site.testimonial.quote}</p>
                <footer>
                  <b>{site.testimonial.who}</b> · {site.testimonial.where}
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-grid">
            <Reveal>
              <span className="eyebrow">Contact</span>
              <h2 className="contact-title">{site.contact.heading}</h2>
              <p className="lead" style={{ marginTop: 20 }}>
                {site.contact.body}
              </p>
              <div className="hero-actions">
                <a className="btn btn-gold" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <a className="btn btn-ghost" href={`tel:${site.phoneHref}`}>
                  Call
                </a>
              </div>
              <div className="socials">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href}>
                    {s.label}
                  </a>
                ))}
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="contact-lines">
                <div className="contact-line">
                  <small>Email</small>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </div>
                <div className="contact-line">
                  <small>Phone / WhatsApp</small>
                  <span>{site.phone}</span>
                </div>
                <div className="contact-line">
                  <small>Studio</small>
                  <span>{site.city}</span>
                </div>
                <div className="contact-line">
                  <small>Availability</small>
                  <span>{site.availability}</span>
                </div>
                <p className="note" style={{ marginTop: 8 }}>
                  Placeholder contact details — the client&apos;s real email, number and social profiles go here.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
