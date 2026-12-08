"use client";

import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Appreciate from "@/components/Appreciate";
import Lightbox from "@/components/Lightbox";
import { asset, site } from "@/lib/site";
import { categories, projects } from "@/lib/projects";
import { projectCopy } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

export default function CaseStudyContent({ slug }) {
  const { language, t } = useLanguage();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return null;
  const localized = language === "ar" ? projectCopy[slug] || {} : {};
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const logoFirst = {"vasilia":"vasilia_03.jpg","dask":"dask_05.jpg","areen":"areen_09.jpg","al-azef-coffee":"identity-collage.jpg","k-codeing":"logo-display.jpg"};
  const orderedGallery = project.real && project.category === "Branding" ? (() => {
    const logoSrc = `/img/${project.slug}/${logoFirst[project.slug]}`;
    const first = project.gallery.find(g => g.src === logoSrc);
    const rest = project.gallery.filter(g => g !== first);
    const mockups = rest.filter(g => /application overview|collage|mockup/i.test(g.caption));
    return [...(first ? [first] : []), ...rest.filter(g => !mockups.includes(g)), ...mockups];
  })() : project.gallery;
  const gallery = orderedGallery.map((g) => ({ ...g, caption: localized.captions?.[project.gallery.indexOf(g)] || g.caption }));
  const overview = localized.overview || project.overview;
  const deliverables = localized.deliverables || project.deliverables;
  const title = localized.title || project.title;
  const cardTitle = localized.title || project.title;
  const subtitle = localized.subtitle || (project.real ? project.subtitle : t.case.subtitle);
  const role = localized.role || project.role;

  return <>
    <Nav />
    <main>
      <div className="wrap">
        <div className="case-top">
          <Link href="/#work">← {t.case.back}</Link>
          <img className="case-logo" src={asset("/logo-mark.png")} alt="KM Design" />
          <a href={`mailto:${site.email}`}>{t.case.talk}</a>
        </div>
        <header className="case-head">
          <Reveal><div className="case-cat"><span>{language === "ar" && project.category === "Branding" ? "هوية بصرية" : language === "ar" && project.category === "Print" ? "مطبوعات" : language === "ar" ? t.work.filters[categories.indexOf(project.category)] : project.category}</span><i /><span>{project.year}</span><i /><span>{project.real ? t.case.brandIdentity : t.case.project}</span></div><h1 className="case-title" dir="auto">{title}</h1><p className="case-sub">{subtitle}</p></Reveal>
        </header>
        <Reveal><div className="case-hero"><img src={asset(project.image)} alt={title} /></div></Reveal>
        <div className="case-body">
          <Reveal><div><h2>{t.case.overview}</h2>{overview.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}<h2 style={{ marginTop: 34 }}>{t.case.deliverables}</h2><ul>{deliverables.map((item) => <li key={item}>{item}</li>)}</ul>{!project.real && <p>{t.case.placeholder}</p>}</div></Reveal>
          <Reveal delay={90}><aside className="meta-card"><div className="meta-row"><small>{t.case.client}</small><span>{project.client}</span></div><div className="meta-row"><small>{t.case.role}</small><span>{role}</span></div><div className="meta-row"><small>{t.case.year}</small><span>{project.year}</span></div><div className="meta-row"><small>{t.case.deliverables}</small><ul>{deliverables.map((d) => <li key={d}>{d}</li>)}</ul></div>{!project.real && <div className="meta-row"><small>{t.case.engagement}</small><span>{project.views} · {project.likes}</span></div>}</aside></Reveal>
        </div>
        <Reveal><Lightbox items={gallery} labels={t.case} /></Reveal>
        {!project.real && <Reveal><section className="guestbook"><h2>{t.case.guestbook}</h2><p className="note">{t.case.placeholder}</p></section></Reveal>}
        {!project.real && <Reveal><Appreciate count={project.likes} labels={t.case} /></Reveal>}
        <div className="next-case"><div><small>{t.case.next}</small><strong dir="auto">{language === "ar" ? projectCopy[next.slug]?.title || next.title : next.title}</strong></div><Link href={`/work/${next.slug}`} className="btn btn-ghost">{t.case.open} <span aria-hidden>→</span></Link></div>
      </div>
    </main>
    <Footer />
  </>;
}
