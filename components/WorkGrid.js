"use client";

import { createPortal } from "react-dom";
import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { asset } from "@/lib/site";
import { projects } from "@/lib/projects";
import { projectCopy } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

const DISCIPLINES = [
  {
    category: "Branding",
    title: "Branding",
    arabic: "هوية بصرية",
    tags: ["Identity", "Palette", "Applications"],
    arabicTags: ["الهوية", "الألوان", "التطبيقات"],
  },
];
const routeFor = (category) => `#c-${category.toLowerCase().replaceAll(" ", "-")}`;

function CategoryOverlay({ discipline, language, onClose, onOpenProject, projectSlug, onBackToCategory }) {
  const all = projects.filter((project) => project.real === true);
  const list = all.filter((project) => project.category === discipline.category);
  const isArabic = language === "ar";
  const title = isArabic ? discipline.arabic : discipline.title;
  const countLabel = isArabic ? (list.length === 1 ? "مشروع واحد" : list.length === 2 ? "مشروعان" : "مشاريع") : `${list.length === 1 ? "PROJECT" : "PROJECTS"}`;

  useLayoutEffect(() => {
    const scrollY = Number.isFinite(window.__projectsHomeScrollY) ? window.__projectsHomeScrollY : window.scrollY;
    window.__projectsHomeScrollY = scrollY;
    const body = document.body;
    const previous = { position: body.style.position, top: body.style.top, left: body.style.left, right: body.style.right, width: body.style.width, overflow: body.style.overflow, scrollRestoration: window.history.scrollRestoration };
    window.history.scrollRestoration = "manual";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    const onKeyDown = (event) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.left = previous.left;
      body.style.right = previous.right;
      body.style.width = previous.width;
      body.style.overflow = previous.overflow;
      window.history.scrollRestoration = previous.scrollRestoration;
      window.removeEventListener("keydown", onKeyDown);
      const restoreY = Number.isFinite(window.__projectsHomeScrollY) ? window.__projectsHomeScrollY : scrollY;
      requestAnimationFrame(() => {
        window.scrollTo({ top: restoreY, left: 0, behavior: "instant" });
        requestAnimationFrame(async () => {
          const visibleImages = [...document.images].filter((image) => {
            const rect = image.getBoundingClientRect();
            return rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
          });
          await Promise.all(visibleImages.map((image) => image.decode?.().catch(() => undefined)));
          window.scrollTo({ top: restoreY, left: 0, behavior: "instant" });
        });
      });
    };
  }, [onClose]);

  const content = (
    <div className="projects-overlay" role="dialog" aria-modal="true" aria-labelledby="category-title" dir={isArabic ? "rtl" : "ltr"}>
      <div className="projects-overlay-bar">
        <button type="button" onClick={onClose}>{isArabic ? "← العودة إلى الأعمال" : "← Back to work"}</button>
        <span dir="ltr">01 / 01</span>
      </div>
      <header className="projects-category-hero" style={{ "--category-cover": `url("${asset(list[0].image)}")` }}>
        <div className="projects-category-count"><span dir="ltr">01</span><span><bdi dir="ltr">{list.length}</bdi> {countLabel.replace(/^\\d+\\s*/, "")}</span></div>
        <h2 id="category-title" dir="auto">{title}</h2>
        <div className="projects-deliverables">
          {(isArabic ? discipline.arabicTags : discipline.tags).map((tag) => <div key={tag}>{tag}</div>)}
        </div>
      </header>
      <div className="projects-category-grid">
        {list.map((project, index) => {
          const localized = isArabic ? projectCopy[project.slug] : null;
          return (
            <article className="projects-category-card" key={project.slug}>
              <button className="projects-category-open" type="button" onClick={() => onOpenProject(project.slug)} aria-label={`${localized?.title || project.title}, ${String(index + 1).padStart(2, "0")}`}>
                <div className="projects-category-image"><img src={asset(project.image)} alt={project.title} loading="eager" fetchPriority="high" /></div>
                <div className="projects-category-name"><h3 dir="auto">{localized?.title || project.title}</h3><span dir="ltr">{String(index + 1).padStart(2, "0")}</span></div>
                <p>{localized?.subtitle || project.subtitle}</p>
              </button>
            </article>
          );
        })}
      </div>
      <div className="projects-category-end"><span>{isArabic ? "أعمال مختارة" : "Selected work"}</span><span dir="ltr">{String(list.length).padStart(2, "0")}</span></div>
    </div>
  );
  if (typeof document === "undefined") return null;
  return createPortal(<>{content}{projectSlug && <ProjectOverlay projectSlug={projectSlug} language={language} onBack={onBackToCategory} categoryIndex={projects.filter((p) => p.real === true && p.category === discipline.category).findIndex((p) => p.slug === projectSlug)} total={list.length} categoryTitle={title} />}</>, document.body);
}

function ProjectOverlay({ projectSlug, language, onBack, categoryIndex, total, categoryTitle }) {
  const project = projects.find((item) => item.slug === projectSlug && item.real === true);
  if (!project) return null;
  const localized = language === "ar" ? projectCopy[project.slug] || {} : {};
  const title = localized.title || project.title;
  const subtitle = localized.subtitle || project.subtitle;
  const overview = localized.overview || project.overview;
  const deliverables = localized.deliverables || project.deliverables;
  const logoFirst = { vasilia: "vasilia_03.jpg", dask: "dask_05.jpg", areen: "areen_09.jpg", "al-azef-coffee": "identity-collage.jpg", "k-codeing": "logo-display.jpg" };
  const preferred = project.gallery.find((image) => image.src.endsWith(logoFirst[project.slug] || ""));
  const leadImage = preferred ? { ...preferred, caption: title } : { src: project.image, caption: title };
  const images = [leadImage, ...project.gallery.filter((image) => image !== preferred)];
  const isArabic = language === "ar";
  return <div className="projects-overlay projects-project-overlay" role="dialog" aria-modal="true" aria-labelledby="project-title" dir={isArabic ? "rtl" : "ltr"}>
    <div className="projects-overlay-bar"><button type="button" onClick={onBack}>{isArabic ? "← العودة إلى التصنيف" : "← Back to category"}</button><span dir="auto">{categoryTitle} · <bdi dir="ltr">{String(categoryIndex + 1).padStart(2,"0")} / {String(total).padStart(2,"0")}</bdi></span></div>
    <div className="projects-project-hero">
      <div className="projects-project-strip">{images.map((image, index) => <img key={`${image.src}-${index}`} src={asset(image.src)} alt={image.caption || title} loading={index < 4 ? "eager" : "lazy"} />)}</div>
      <header className="projects-project-heading"><span dir="ltr">{String(categoryIndex + 1).padStart(2,"0")}</span><p>{isArabic ? "هوية العلامة" : project.role}</p><h1 id="project-title" dir="auto">{title}</h1><p className="projects-project-subtitle">{subtitle}</p><div className="projects-project-tags">{deliverables.slice(0,4).map((tag)=><i key={tag}>{tag}</i>)}</div></header>
    </div>
    <section className="projects-project-story"><article><h2>{isArabic ? "العلامة" : "The brand"}</h2><p>{overview[0]}</p></article><article><h2>{isArabic ? "المشروع" : "The project"}</h2><p>{subtitle}</p></article><article><h2>{isArabic ? "ما قدمته" : "What I did"}</h2><p>{deliverables.join(" · ")}</p></article></section>
    <dl className="projects-project-meta"><div><dt>{isArabic ? "الفئة" : "Category"}</dt><dd>{categoryTitle}</dd></div><div><dt>{isArabic ? "الدور" : "Role"}</dt><dd>{localized.role || project.role}</dd></div><div><dt>{isArabic ? "السنة" : "Year"}</dt><dd>{project.year}</dd></div><div><dt>{isArabic ? "المخرجات" : "Deliverables"}</dt><dd>{deliverables.join(" · ")}</dd></div></dl>
    <div className="projects-project-gallery">{project.gallery.map((image,index)=><figure key={image.src}><img src={asset(image.src)} alt={localized.captions?.[index] || image.caption} loading="lazy"/><figcaption>{localized.captions?.[index] || image.caption}</figcaption></figure>)}</div>
    <div className="projects-category-end"><span>{isArabic ? "أعمال مختارة" : "Selected work"}</span><button type="button" onClick={onBack}>{isArabic ? "العودة إلى التصنيف" : "Back to category"}</button></div>
  </div>;
}

export default function WorkGrid() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const all = useMemo(() => projects.filter((project) => project.real === true), []);
  const disciplines = useMemo(() => DISCIPLINES.filter((discipline) => all.some((project) => project.category === discipline.category)), [all]);
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState(false);
  const [projectSlug, setProjectSlug] = useState(null);
  const onClose = useCallback(() => {
    const hash = window.location.hash;
    if (hash.startsWith("#p-")) {
      if (window.history.state?.projectsOverlay) window.history.back();
      else window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}${window.history.state?.parentCategory || routeFor("Branding")}`);
      setProjectSlug(null);
      return;
    }
    if (hash.startsWith("#c-")) {
      if (window.history.state?.projectsOverlay) window.history.back();
      else window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
    }
    setOpened(false);
  }, []);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash;
      const project = hash.startsWith("#p-") ? all.find((item) => `#p-${item.slug}` === hash) : null;
      const match = disciplines.find((item) => routeFor(item.category) === hash) || (project ? disciplines.find((item) => item.category === project.category) : null);
      setProjectSlug(project?.slug || null);
      setOpened(Boolean(match));
      if (match) setActive(disciplines.indexOf(match));
    };
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, [disciplines]);

  const openCategory = (index) => {
    const hash = routeFor(disciplines[index].category);
    window.__projectsHomeScrollY = window.scrollY;
    setActive(index);
    if (window.location.hash !== hash) {
      window.history.pushState({ ...window.history.state, projectsOverlay: true }, "", hash);
    }
    setProjectSlug(null);
    setOpened(true);
  };

  const openProject = (slug) => {
    const hash = `#p-${slug}`;
    if (window.location.hash !== hash) window.history.pushState({ ...window.history.state, projectsOverlay: true, parentCategory: routeFor(disciplines[active].category) }, "", hash);
    setProjectSlug(slug);
  };
  const backToCategory = () => {
    if (window.location.hash.startsWith("#p-")) {
      if (window.history.state?.projectsOverlay) window.history.back();
      else window.history.replaceState({ ...window.history.state, projectsOverlay: true }, "", `${window.location.pathname}${window.location.search}${window.history.state?.parentCategory || routeFor("Branding")}`);
    }
    setProjectSlug(null);
  };

  return (
    <section className="projects-entry" aria-label={isArabic ? "الأعمال حسب التخصص" : "Work by discipline"}>
      <div className="projects-entry-heading">
        <div><span>{isArabic ? "أعمال مختارة" : "Selected work"}</span><h2>{isArabic ? "مجالات التصميم" : "Design disciplines"}</h2></div>
        <p>{isArabic ? "اختر مجالاً لاستعراض الأعمال." : "Choose a discipline to explore the work."}</p>
      </div>
      <div className="discipline-accordion" dir={isArabic ? "rtl" : "ltr"}>
        {disciplines.map((discipline, index) => {
          const list = all.filter((project) => project.category === discipline.category);
          const expanded = active === index;
          return (
            <button className={`discipline-tile${expanded ? " is-active" : ""}`} key={discipline.category} type="button"
              onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => openCategory(index)}
              style={{ "--discipline-cover": `url("${asset(list[0].image)}")` }}
              aria-label={`${String(index + 1).padStart(2, "0")} ${isArabic ? discipline.arabic : discipline.title}, ${list.length} ${isArabic ? "مشاريع" : (list.length === 1 ? "project" : "projects")}`}>
              <span className="discipline-id" dir="ltr">{String(index + 1).padStart(2, "0")}</span>
              <span className="discipline-vertical" dir="auto">{isArabic ? discipline.arabic : discipline.title}</span>
              {expanded && <span className="discipline-details">
                <span className="discipline-count" dir="ltr">01 / 01 · {list.length} {isArabic ? (list.length === 1 ? "مشروع" : "مشاريع") : (list.length === 1 ? "project" : "projects")}</span>
                <strong dir="auto">{isArabic ? discipline.arabic : discipline.title}</strong>
                <span className="discipline-tags">{(isArabic ? discipline.arabicTags : discipline.tags).map((tag) => <i key={tag}>{tag}</i>)}</span>
              </span>}
              {expanded && <span className="discipline-open" aria-hidden="true">↗</span>}
            </button>
          );
        })}
      </div>
      {opened && disciplines[active] && <CategoryOverlay discipline={disciplines[active]} language={language} onClose={onClose} onOpenProject={openProject} projectSlug={projectSlug} onBackToCategory={backToCategory} />}
    </section>
  );
}
