import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Appreciate from "@/components/Appreciate";
import Lightbox from "@/components/Lightbox";
import { asset, site } from "@/lib/site";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project ? `${project.title} — Case study preview` : "Case study",
    description: project ? project.title : undefined,
    robots: { index: false, follow: false },
  };
}

const notes = [
  {
    name: "Client name",
    role: "Brand manager",
    date: "Placeholder date",
    text: "Placeholder remark. Replace this with a real client note about the work and the process.",
  },
  {
    name: "Collaborator",
    role: "Print supplier",
    date: "Placeholder date",
    text: "Placeholder remark. The guestbook shows short notes from clients and partners on the case page.",
  },
];

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return null;

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Nav />
      <main>
        <div className="wrap">
          <div className="case-top">
            <Link href="/#work">← Back to Overview</Link>
            <img className="case-logo" src={asset("/logo-mark.png")} alt="KM Design" />
            <a href={`mailto:${site.email}`}>Let&apos;s Talk</a>
          </div>

          <header className="case-head">
            <Reveal>
              <div className="case-cat">
                <span>{project.category}</span>
                <i />
                <span>{project.year}</span>
                <i />
                <span>{project.real ? "Brand identity" : "Placeholder case study"}</span>
              </div>
              <h1 className="case-title">{project.title}</h1>
              <p className="case-sub">
                {project.real ? project.subtitle : "Placeholder subtitle — one line that says what the project was and what changed for the brand."}
              </p>
            </Reveal>
          </header>

          <Reveal>
            <div className="case-hero">
              <img src={asset(project.image)} alt={project.title} />
            </div>
          </Reveal>

          <div className="case-body">
            <Reveal>
              <div>
                <h2>Project Overview</h2>
                {project.overview.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                {project.real ? (
                  <>
                    <h2 style={{ marginTop: 34 }}>Deliverables</h2>
                    <ul>
                      {project.deliverables.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </>
                ) : (
                  <>
                    <h2 style={{ marginTop: 34 }}>What was delivered</h2>
                    <p>
                      All source files, print-ready artwork and a short usage sheet are handed over at the end of
                      every project, so the brand can keep going without the designer in the room.
                    </p>
                  </>
                )}
              </div>
            </Reveal>
            <Reveal delay={90}>
              <aside className="meta-card">
                <div className="meta-row">
                  <small>Client</small>
                  <span>{project.client}</span>
                </div>
                <div className="meta-row">
                  <small>Role</small>
                  <span>{project.role}</span>
                </div>
                <div className="meta-row">
                  <small>Year</small>
                  <span>{project.year}</span>
                </div>
                <div className="meta-row">
                  <small>Deliverables</small>
                  <ul>
                    {project.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
                {project.real ? null : (
                  <div className="meta-row">
                    <small>Engagement</small>
                    <span>
                      {project.views} views · {project.likes} appreciations
                    </span>
                  </div>
                )}
              </aside>
            </Reveal>
          </div>

          <Reveal>
            <Lightbox items={project.gallery} />
          </Reveal>

          {project.real ? null : (
            <Reveal>
              <section className="guestbook">
                <h2>Guestbook Remarks ({notes.length})</h2>
                <p className="note">Placeholder notes — real client remarks go here.</p>
                {notes.map((n) => (
                  <div className="note-card" key={n.name}>
                    <b>{n.name}</b>
                    <span>
                      · {n.role} · {n.date}
                    </span>
                    <p>{n.text}</p>
                  </div>
                ))}
              </section>
            </Reveal>
          )}

          {project.real ? null : (
            <Reveal>
              <Appreciate count={project.likes} />
            </Reveal>
          )}

          <div className="next-case">
            <div>
              <small>Next Case Study</small>
              <strong>{next.title}</strong>
            </div>
            <Link href={`/work/${next.slug}`} className="btn btn-ghost">
              Open case <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
