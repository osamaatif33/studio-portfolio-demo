"use client";

import { createPortal } from "react-dom";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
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
                <div className="projects-category-image"><img src={asset(project.cardImage || project.image)} alt={project.title} loading="eager" fetchPriority="high" /></div>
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
  return createPortal(<>{content}{projectSlug && <ProjectOverlay projectSlug={projectSlug} language={language} onBack={onBackToCategory} onOpenProject={onOpenProject} categoryIndex={projects.filter((p) => p.real === true && p.category === discipline.category).findIndex((p) => p.slug === projectSlug)} total={list.length} categoryTitle={title} />}</>, document.body);
}

function ProjectImageLightbox({ images, index, onClose, language }) {
  const [active, setActive] = useState(index);
  const startX = useRef(null);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") setActive((n) => (n + 1) % images.length);
      if (event.key === "ArrowLeft") setActive((n) => (n - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [images.length, onClose]);
  const previous = () => setActive((n) => (n - 1 + images.length) % images.length);
  const next = () => setActive((n) => (n + 1) % images.length);
  return <div className="projects-lightbox" role="dialog" aria-modal="true" aria-label={language === "ar" ? "عارض الصور" : "Image gallery"} onClick={onClose} onPointerDown={(e) => { startX.current = e.clientX; }} onPointerUp={(e) => { if (startX.current !== null && Math.abs(e.clientX - startX.current) > 50) (e.clientX < startX.current ? next : previous)(); startX.current = null; }}>
    <button className="projects-lightbox-close" type="button" aria-label={language === "ar" ? "إغلاق" : "Close"} onClick={onClose}>×</button>
    <button className="projects-lightbox-arrow is-prev" type="button" aria-label={language === "ar" ? "الصورة السابقة" : "Previous image"} onClick={(e) => { e.stopPropagation(); previous(); }}>‹</button>
    <figure onClick={(e) => e.stopPropagation()}><img src={asset(images[active].src)} alt={images[active].caption || ""} /><figcaption>{images[active].caption || `${active + 1}`}<span dir="ltr">{String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span></figcaption></figure>
    <button className="projects-lightbox-arrow is-next" type="button" aria-label={language === "ar" ? "الصورة التالية" : "Next image"} onClick={(e) => { e.stopPropagation(); next(); }}>›</button>
  </div>;
}

function ProjectContentCarousel({ images, language, onImageOpen }) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const sectionRef = useRef(null);
  const startRef = useRef(null);
  const slidesRef = useRef([]);
  const counterRef = useRef(null);
  const activeRef = useRef(images.length);
  const reducedMotion = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const count = images.length;
  const stepWidth = () => typeof window !== "undefined" && window.innerWidth <= 700 ? window.innerWidth * 0.58 : Math.min((typeof window !== "undefined" ? window.innerWidth : 1200) * 0.39, 520);

  const renderPosition = (rawPosition) => {
    let position = rawPosition;
    while (position >= count * 2) position -= count;
    while (position < count) position += count;
    activeRef.current = position;
    slidesRef.current.forEach((slide, index) => {
      if (!slide) return;
      const offset = index - position;
      slide.style.setProperty("--slide-offset", offset);
      slide.style.setProperty("--slide-distance", `${offset * stepWidth()}px`);
      slide.style.setProperty("--slide-depth", `${-Math.abs(offset) * (window.innerWidth <= 700 ? 110 : 190)}px`);
      slide.style.setProperty("--slide-angle", `${offset * -38}deg`);
      slide.style.setProperty("--slide-scale", String(Math.max(0.64, 1 - Math.abs(offset) * 0.12)));
      slide.style.setProperty("--slide-opacity", String(Math.max(0, 1 - Math.abs(offset) * 0.22)));
      slide.classList.toggle("is-active", Math.abs(offset) < 0.5);
    });
    if (counterRef.current) counterRef.current.textContent = `${String(Math.floor(position + 0.5) % count + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
  };

  useLayoutEffect(() => { renderPosition(activeRef.current); }, []);
  useEffect(() => {
    const node = sectionRef.current;
    const root = node?.closest(".projects-overlay") || null;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { root, threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || hovered || dragging || reducedMotion || count < 2) return;
    let frame;
    let last = 0;
    const speed = 1 / 5.5;
    const animate = (time) => {
      if (last) renderPosition(activeRef.current + Math.min((time - last) / 1000, 0.05) * speed);
      last = time;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [visible, hovered, dragging, reducedMotion, count]);

  const onPointerDown = (event) => {
    startRef.current = { x: event.clientX, y: event.clientY, position: activeRef.current, id: event.pointerId };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event) => {
    if (!startRef.current) return;
    renderPosition(startRef.current.position - (event.clientX - startRef.current.x) / stepWidth());
  };
  const endDrag = () => {
    if (!startRef.current) return;
    startRef.current = null;
    setDragging(false);
  };

  return <section className="projects-content" ref={sectionRef} aria-label={language === "ar" ? "محتوى المشروع" : "Project content"}>
    <div className="projects-content-heading"><h2>{language === "ar" ? "المحتوى" : "Content"}</h2><span dir="ltr">{count} {language === "ar" ? "عناصر" : "items"}</span></div>
    <div className={`projects-content-stage${dragging ? " is-dragging" : ""}`} onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
      <div className="projects-content-track" style={{ "--drag-x": "0px" }}>
        {[...images, ...images, ...images].map((image, index) => {
          const logicalIndex = index % count;
          return <figure ref={(node) => { slidesRef.current[index] = node; }} className={`projects-content-slide${index === count ? " is-active" : ""}`} key={`${image.src}-${index}`} style={{ "--slide-index": index, "--slide-offset": index - count, "--slide-distance": `${(index - count) * stepWidth()}px`, "--slide-depth": `${-Math.abs(index - count) * (typeof window !== "undefined" && window.innerWidth <= 700 ? 110 : 190)}px`, "--slide-angle": `${(index - count) * -38}deg`, "--slide-scale": Math.max(0.64, 1 - Math.abs(index - count) * 0.12), "--slide-opacity": Math.max(0, 1 - Math.abs(index - count) * 0.22) }}>
            <img src={asset(image.src)} alt={image.caption || ""} draggable="false" loading="eager" fetchPriority={Math.abs(index - count) < 2 ? "high" : "auto"} onClick={() => onImageOpen(logicalIndex)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onImageOpen(logicalIndex); } }} />
            <figcaption><strong>{image.caption || (language === "ar" ? `عنصر ${logicalIndex + 1}` : `Item ${logicalIndex + 1}`)}</strong><span dir="ltr">{String(logicalIndex + 1).padStart(2,"0")}</span></figcaption>
          </figure>;
        })}
      </div>
    </div>
    <div className="projects-content-caption"><span ref={counterRef} dir="ltr">01 / {String(count).padStart(2,"0")}</span><span>{language === "ar" ? "اسحب ↔" : "Drag ↔"}</span></div>
  </section>;
}
function ProjectOverlay({ projectSlug, language, onBack, onOpenProject, categoryIndex, total, categoryTitle }) {
  const project = projects.find((item) => item.slug === projectSlug && item.real === true);
  if (!project) return null;
  const localized = language === "ar" ? projectCopy[project.slug] || {} : {};
  const title = localized.title || project.title;
  const subtitle = localized.subtitle || project.subtitle;
  const overview = localized.overview || project.overview;
  const deliverables = localized.deliverables || project.deliverables;
  const projectList = projects.filter((item) => item.real === true && item.category === project.category);
  const currentIndex = projectList.findIndex((item) => item.slug === projectSlug);
  const nextProject = projectList[(currentIndex + 1) % projectList.length];
  const previousProject = projectList[(currentIndex - 1 + projectList.length) % projectList.length];
  const logoFirst = { vasilia: "vasilia_01.jpg", dask: "dask_09.jpg", areen: "areen_04.jpg", "al-azef-coffee": "cafe-interior-cup.jpg", "k-codeing": "city-poster.jpg" };
  const preferred = project.gallery.find((image) => image.src.endsWith(logoFirst[project.slug] || ""));
  const leadImage = preferred ? { ...preferred, caption: title } : { src: project.image, caption: title };
  const images = [leadImage, ...project.gallery.filter((image) => image !== preferred)];
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const openLightbox = useCallback((index) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const overlayRef = useRef(null);
  useLayoutEffect(() => { overlayRef.current?.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, [projectSlug]);
  const isArabic = language === "ar";
  return <div ref={overlayRef} className="projects-overlay projects-project-overlay" role="dialog" aria-modal="true" aria-labelledby="project-title" dir={isArabic ? "rtl" : "ltr"}>
    <div className="projects-overlay-bar"><button type="button" onClick={onBack}>{isArabic ? "← العودة إلى التصنيف" : "← Back to category"}</button><span dir="auto">{categoryTitle} · <bdi dir="ltr">{String(categoryIndex + 1).padStart(2,"0")} / {String(total).padStart(2,"0")}</bdi></span></div>
    <div className="projects-project-hero">
      <div className="projects-project-strip">{images.map((image, index) => <img key={`${image.src}-${index}`} src={asset(image.src)} alt={image.caption || title} loading="eager" fetchPriority="high" onClick={() => openLightbox(index)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(index); } }} />)}</div>
      <header className="projects-project-heading"><span dir="ltr">{String(categoryIndex + 1).padStart(2,"0")}</span><p>{isArabic ? "هوية العلامة" : project.role}</p><h1 id="project-title" dir="auto">{title}</h1><p className="projects-project-subtitle">{subtitle}</p><div className="projects-project-tags">{deliverables.slice(0,4).map((tag)=><i key={tag}>{tag}</i>)}</div></header>
    </div>
    <section className="projects-project-story"><article><h2>{isArabic ? "العلامة" : "The brand"}</h2><p>{overview[0]}</p></article><article><h2>{isArabic ? "المشروع" : "The project"}</h2><p>{subtitle}</p></article><article><h2>{isArabic ? "ما قدمته" : "What I did"}</h2><p>{deliverables.join(" · ")}</p></article></section>
    <dl className="projects-project-meta"><div><dt>{isArabic ? "الفئة" : "Category"}</dt><dd>{categoryTitle}</dd></div><div><dt>{isArabic ? "الدور" : "Role"}</dt><dd>{localized.role || project.role}</dd></div><div><dt>{isArabic ? "السنة" : "Year"}</dt><dd>{project.year}</dd></div><div><dt>{isArabic ? "المخرجات" : "Deliverables"}</dt><dd>{deliverables.join(" · ")}</dd></div></dl>
    <ProjectContentCarousel images={images} language={language} onImageOpen={openLightbox} />
    {lightboxIndex !== null && <ProjectImageLightbox images={images} index={lightboxIndex} onClose={closeLightbox} language={language} />}
    <div className="projects-project-pagination">
      <Link href={`#p-${previousProject.slug}`} onClick={(event) => { event.preventDefault(); onOpenProject(previousProject.slug); }}><small>{isArabic ? "المشروع السابق" : "Previous project"}</small><strong dir="auto">{isArabic ? projectCopy[previousProject.slug]?.title || previousProject.title : previousProject.title}</strong><span aria-hidden="true">⟵</span></Link>
      <Link href={`#p-${nextProject.slug}`} onClick={(event) => { event.preventDefault(); onOpenProject(nextProject.slug); }}><small>{isArabic ? "المشروع التالي" : "Next project"}</small><strong dir="auto">{isArabic ? projectCopy[nextProject.slug]?.title || nextProject.title : nextProject.title}</strong><span aria-hidden="true">⟶</span></Link>
    </div>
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
