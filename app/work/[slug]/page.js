import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Appreciate from "@/components/Appreciate";
import { asset } from "@/lib/site";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project ? `${project.title} — Case study preview` : "Case study",
    description: project ? project.blurb : undefined,
    robots: { index: false, follow: false },
  };
}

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
            <Link href="/#work">← Back to work</Link>
            <a href="#contact">Let&apos;s talk</a>
          </div>

          <header className="case-head">
            <Reveal>
              <div className="case-cat">
                <span>{project.category}</span>
                <i />
                <span>{project.year}</span>
                <i />
                <span>Placeholder case study</span>
              </div>
              <h1 className="case-title">{project.title}</h1>
              <p className="case-sub">{project.blurb}</p>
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
                <h2>Project overview</h2>
                {project.overview.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                <h2 style={{ marginTop: 34 }}>What was delivered</h2>
                <p>
                  All source files, print-ready artwork and a short usage sheet are handed over at the end of
                  every project, so the brand can keep going without the designer in the room.
                </p>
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
                <div className="meta-row">
                  <small>Engagement</small>
                  <span>
                    {project.views} views · {project.likes} appreciations
                  </span>
                </div>
              </aside>
            </Reveal>
          </div>

          <Reveal>
            <div className="gallery">
              {project.gallery.map((g, i) => (
                <figure key={`${g.src}-${i}`}>
                  <img src={asset(g.src)} alt={g.caption} loading="lazy" />
                  <figcaption>
                    {String(i + 1).padStart(2, "0")} — {g.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <Appreciate count={project.likes} />
          </Reveal>

          <div className="next-case">
            <div>
              <small>Next case study</small>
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
