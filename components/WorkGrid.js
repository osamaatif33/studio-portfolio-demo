"use client";

import { createPortal } from "react-dom";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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

function CategoryOverlay({ discipline, language, onClose }) {
  const all = projects.filter((project) => project.real === true);
  const list = all.filter((project) => project.category === discipline.category);
  const isArabic = language === "ar";
  const title = isArabic ? discipline.arabic : discipline.title;
  const countLabel = isArabic ? (list.length === 1 ? "مشروع واحد" : list.length === 2 ? "مشروعان" : `${list.length} مشاريع`) : `${list.length} ${list.length === 1 ? "PROJECT" : "PROJECTS"}`;

  useEffect(() => {
    const scrollY = window.scrollY;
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
      window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
      requestAnimationFrame(() => window.scrollTo({ top: scrollY, left: 0, behavior: "instant" }));
      window.removeEventListener("keydown", onKeyDown);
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
              <div className="projects-category-image"><img src={asset(project.image)} alt={project.title} loading="eager" fetchPriority="high" /></div>
              <div className="projects-category-name"><h3 dir="auto">{localized?.title || project.title}</h3><span dir="ltr">{String(index + 1).padStart(2, "0")}</span></div>
              <p>{localized?.subtitle || project.subtitle}</p>
            </article>
          );
        })}
      </div>
      <div className="projects-category-end"><span>{isArabic ? "أعمال مختارة" : "Selected work"}</span><span dir="ltr">{String(list.length).padStart(2, "0")}</span></div>
    </div>
  );
  if (typeof document === "undefined") return null;
  return createPortal(content, document.body);
}

export default function WorkGrid() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const all = useMemo(() => projects.filter((project) => project.real === true), []);
  const disciplines = useMemo(() => DISCIPLINES.filter((discipline) => all.some((project) => project.category === discipline.category)), [all]);
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState(false);
  const onClose = useCallback(() => {
    if (window.location.hash.startsWith("#c-")) {
      if (window.history.state?.projectsOverlay) window.history.back();
      else window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
    }
    setOpened(false);
  }, []);

  useEffect(() => {
    const sync = () => {
      const match = disciplines.find((item) => routeFor(item.category) === window.location.hash);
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
    setActive(index);
    if (window.location.hash !== hash) {
      window.history.pushState({ ...window.history.state, projectsOverlay: true }, "", hash);
    }
    setOpened(true);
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
      {opened && disciplines[active] && <CategoryOverlay discipline={disciplines[active]} language={language} onClose={onClose} />}
    </section>
  );
}
