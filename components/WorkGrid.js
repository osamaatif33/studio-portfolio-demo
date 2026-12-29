"use client";

import { createPortal } from "react-dom";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { asset, site } from "@/lib/site";
import { projects } from "@/lib/projects";
import { posterProjects } from "@/lib/posters";
import { realEstatePosterProjects, realEstateReels } from "@/lib/realestate";
import { projectCopy } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

const DISCIPLINES = [
  { category: "Branding", title: "Branding", arabic: "هوية بصرية", tags: ["Identity", "Palette", "Applications"], arabicTags: ["الهوية", "الألوان", "التطبيقات"] },
  { category: "Logo", title: "Logos", arabic: "الشعارات", tags: ["Logo systems", "Wordmarks", "Brand marks"], arabicTags: ["أنظمة الشعارات", "العلامات اللفظية", "الرموز"] },
  { category: "Company Profiles", title: "Company Profile & Printing", arabic: "ملفات الشركات والمطبوعات", tags: ["Company profiles", "Editorial layout", "Print production"], arabicTags: ["ملفات تعريفية", "تنسيق تحريري", "تجهيز للطباعة"] },
  { category: "Social Media Posters", title: "Social Media Posters", arabic: "منشورات التواصل", tags: ["16 projects", "Brand campaigns"], arabicTags: ["١٦ مشروعًا", "حملات العلامات"] },
  { category: "Real Estate", title: "Real Estate", arabic: "العقارات", tags: ["Campaign posters", "Vertical reels", "Property marketing"], arabicTags: ["بوسترات حملات", "ريلز رأسية", "تسويق عقاري"] },
];
const realEstateItemCount = realEstatePosterProjects.length + realEstateReels.length;
const logoBoards = [
  ["01", "AGK Realestate"], ["03", "DUSK"], ["05", "Flooring Vision"], ["10", "Oreva"], ["11", "Liora"],
  ["14", "K Codeing"], ["15", "Retan Decoration"], ["16", "Roselle"], ["19", "Vasilia"], ["21", "Oum El Habayeb"],
  ["24", "asas Academy"], ["25", "El Hennawy Furniture"], ["27", "LyfeX Fitness"], ["30", "Al Azef Coffee"],
  ["32", "Areen Store"], ["33", "InstaHost"], ["35", "My Order"], ["38", "Diggat El-Gawda"], ["40", "Omnia Zakhrey Rahbany"],
].map(([id, name]) => ({ id, name, src: `/client-logos/boards/${id}.webp` }));
const routeFor = (category) => `#c-${category.toLowerCase().replaceAll(" ", "-")}`;
// The Logos collection is presented as one project page so it uses the same
// layout and gallery component as a Branding project.
const logosCollection = (isArabic) => ({
  slug: "logos",
  title: isArabic ? "الشعارات" : "Logos",
  category: "Logo",
  role: isArabic ? "أنظمة الشعارات" : "Logo systems",
  subtitle: isArabic ? "أنظمة شعارات وعلامات لفظية ورموز." : "Logo systems, wordmarks and brand marks.",
  overview: [isArabic ? `أنظمة شعارات وعلامات لفظية لعملاء من بينهم: ${logoBoards.map((board) => board.name).join("، ")}.` : `Logo systems and brand marks designed for clients including: ${logoBoards.map((board) => board.name).join(", ")}.`],
  deliverables: isArabic ? ["أنظمة الشعارات", "العلامات اللفظية", "الرموز"] : ["Logo systems", "Wordmarks", "Brand marks"],
  year: "2026",
  image: logoBoards[0].src,
  cardImage: logoBoards[0].src,
  gallery: logoBoards.map((board) => ({ src: board.src, caption: board.name })),
});

function CategoryOverlay({ discipline, language, onClose, onOpenProject, onOpenCategory, projectSlug, onBackToCategory, pagerItems }) {
  const all = projects.filter((project) => project.real === true);
  const isLogoSection = discipline.category === "Logo";
  const isPosterSection = discipline.category === "Social Media Posters";
  const list = isLogoSection ? [] : isPosterSection ? posterProjects : all.filter((project) => project.category === discipline.category);
  const isArabic = language === "ar";
  const title = isArabic ? discipline.arabic : discipline.title;
  const count = isLogoSection ? logoBoards.length : list.length;
  const [posterFilter, setPosterFilter] = useState("all");
  const displayList = isPosterSection ? list.filter((project) => posterFilter === "all" || (posterFilter === "multi" ? project.gallery.length > 1 : project.gallery.length === 1)) : list;
  const projectCover = isLogoSection ? logoBoards[0].src : list[0]?.cardImage || list[0]?.image || logoBoards[0].src;
  const countLabel = isArabic ? (count === 1 ? "مشروع واحد" : count === 2 ? "مشروعان" : "مشاريع") : `${count === 1 ? "PROJECT" : "PROJECTS"}`;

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
        <span dir="ltr">{String(DISCIPLINES.indexOf(discipline) + 1).padStart(2, "0")} / {String(DISCIPLINES.length).padStart(2, "0")}</span>
      </div>
      <header className="projects-category-hero" style={{ "--category-cover": `url("${asset(projectCover)}")` }}>
        <div className="projects-category-count"><span dir="ltr">{String(DISCIPLINES.indexOf(discipline) + 1).padStart(2, "0")}</span><span><bdi dir="ltr">{count}</bdi> {countLabel.replace(/^\\d+\\s*/, "")}</span></div>
        <h2 id="category-title" dir="auto">{title}</h2>
        {!isPosterSection && <div className="projects-deliverables">
          {(isArabic ? discipline.arabicTags : discipline.tags).map((tag) => <div key={tag}>{tag}</div>)}
        </div>}
      </header>
      <div className={`projects-category-grid${isLogoSection ? " logo-board-grid" : ""}`}>
        {isPosterSection && <div className="poster-filter-row" role="group" aria-label={isArabic ? "تصفية المشاريع" : "Filter projects"}>
          {[{key:"all",label:isArabic?"الكل":"All projects",count:list.length},{key:"multi",label:isArabic?"حملات متعددة":"Multi-post campaigns",count:list.filter(project=>project.gallery.length>1).length},{key:"single",label:isArabic?"منشورات منفردة":"Single posts",count:list.filter(project=>project.gallery.length===1).length}].map((item)=><button key={item.key} type="button" aria-pressed={posterFilter===item.key} onClick={()=>setPosterFilter(item.key)}>{item.label} ({item.count})</button>)}
        </div>}
        {isLogoSection ? logoBoards.map((board, index) => (
          <article className="projects-category-card logo-board-card" key={board.id}>
            <div className="projects-category-image"><img src={asset(board.src)} alt={`${board.name} logo and brand presentation`} loading="lazy" /></div>
            <div className="projects-category-name"><h3 dir="auto">{board.name}</h3><span dir="ltr">{String(index + 1).padStart(2, "0")}</span></div>
            <ProjectEngagement slug={`logo-${board.id}`} isArabic={isArabic} compact lazy />
          </article>
        )) : isPosterSection ? displayList.map((project, index) => (
          <article className="projects-category-card" key={project.slug}>
            <button className="projects-category-open" type="button" onClick={() => onOpenProject(project.slug)} aria-label={`${project.title}, ${String(index + 1).padStart(2, "0")}`}>
              <div className="projects-category-image"><img src={asset(project.cardImage)} alt={project.title} width={project.cardImageWidth} height={project.cardImageHeight} loading={index === 0 ? "eager" : "lazy"} decoding="async" fetchPriority={index === 0 ? "high" : "auto"} style={{ objectFit: "contain", background: "#151515" }} /></div>
              <div className="projects-category-name"><h3 dir="auto">{project.title}</h3><span dir="ltr">{String(index + 1).padStart(2, "0")}</span></div>
              <p>{project.subtitle}</p>
            </button>
          </article>
        )) : displayList.map((project, index) => {
          const localized = isArabic ? projectCopy[project.slug] || {} : null;
          return (
            <article className="projects-category-card" key={project.slug}>
              <button className="projects-category-open" type="button" onClick={() => onOpenProject(project.slug)} aria-label={`${localized?.title || project.title}, ${String(index + 1).padStart(2, "0")}`}>
                <div className="projects-category-image"><img src={asset(project.cardImage || project.image)} alt={project.title} loading="lazy" decoding="async" style={{objectFit:"contain",background:"#151515"}} /></div>
                <div className="projects-category-name"><h3 dir="auto">{localized?.title || project.title}</h3><span dir="ltr">{String(index + 1).padStart(2, "0")}</span></div>
                <p>{localized?.subtitle || project.subtitle}</p>
              </button>
            </article>
          );
        })}
        {!isLogoSection && !displayList.length && <p className="poster-project-empty">{isArabic ? "لا توجد مشاريع في هذه الفئة." : "No projects in this filter."}</p>}
        {!isPosterSection && discipline.category !== "Company Profiles" && <article className="projects-category-card logo-entry-card">
          <button className="projects-category-open" type="button" onClick={onOpenCategory} aria-label={isArabic ? "عرض قسم الشعارات" : "Open logo portfolio"}>
            <div className="projects-category-image"><img src={asset(logoBoards[0].src)} alt="AGK Realestate logo presentation" loading="lazy" /></div>
            <div className="projects-category-name"><h3>{isArabic ? "الشعارات" : "Logos"}</h3><span dir="ltr">{String(logoBoards.length).padStart(2, "0")}</span></div>
            <p>{isArabic ? "أنظمة شعارات وعلامات مميزة." : "Marks and identity systems across selected brands."}</p>
          </button>
        </article>}
      </div>
      {pagerItems?.length ? <div className="projects-project-pagination">{pagerItems.map((item) => (
        <button key={item.position} type="button" className={`is-${item.position}`} onClick={item.onSelect}>
          <small>{item.position === "prev" ? (isArabic ? "القسم السابق" : "Previous section") : (isArabic ? "القسم التالي" : "Next section")}</small>
          <strong dir="auto">{item.label}</strong>
          <span aria-hidden="true">{item.position === "prev" ? "⟵" : "⟶"}</span>
        </button>
      ))}</div> : null}
      <div className="projects-category-end"><span>{isArabic ? "أعمال مختارة" : "Selected work"}</span><span dir="ltr">{String(count).padStart(2, "0")}</span></div>
    </div>
  );
  if (typeof document === "undefined") return null;
  return createPortal(<>{content}{projectSlug && <ProjectOverlay projectSlug={projectSlug} language={language} onBack={onBackToCategory} onOpenProject={onOpenProject} categoryIndex={list.findIndex((p) => p.slug === projectSlug)} total={list.length} categoryTitle={title} />}</>, document.body);
}

function ReelOverlay({ reel, index, total, language, onClose, onSelect }) {
  const isArabic = language === "ar";
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKeyDown); };
  }, [onClose]);
  const previousReel = realEstateReels[(index - 1 + total) % total];
  const nextReel = realEstateReels[(index + 1) % total];
  const viewer = <div className="reel-overlay" role="dialog" aria-modal="true" aria-label={isArabic ? "ريلز العقارات" : "Real estate reels"} dir={isArabic ? "rtl" : "ltr"}>
    <div className="reel-overlay-bar"><button type="button" onClick={onClose}>{isArabic ? "← العودة إلى الريلز" : "← Back to reels"}</button><span dir="ltr">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {reel.duration}</span></div>
    <div className="reel-stage">
      <video key={reel.slug} className="reel-video" src={asset(reel.src)} poster={asset(reel.poster)} width={reel.width} height={reel.height} controls autoPlay playsInline preload="metadata" />
    </div>
    <div className="reel-meta">
      <div><h2 dir="auto">{isArabic ? reel.titleAr : reel.title}</h2><p>{isArabic ? reel.subtitleAr : reel.subtitle}</p></div>
      <div className="reel-meta-side"><small>{reel.client}</small><small dir="ltr">{reel.year}</small></div>
    </div>
    <div className="reel-nav">
      <button type="button" onClick={() => onSelect(previousReel.slug)}><span aria-hidden="true">⟵</span> {isArabic ? "الريل السابق" : "Previous reel"}: {isArabic ? previousReel.titleAr : previousReel.title}</button>
      <button type="button" onClick={() => onSelect(nextReel.slug)} style={{ textAlign: isArabic ? "right" : "left" }}>{isArabic ? "الريل التالي" : "Next reel"}: {isArabic ? nextReel.titleAr : nextReel.title} <span aria-hidden="true">⟶</span></button>
    </div>
  </div>;
  // Portalled to the document root so the section overlay's transform animation
  // cannot become the containing block for this fixed layer.
  return typeof document === "undefined" ? null : createPortal(viewer, document.body);
}

// The Real Estate section holds two kinds of work: campaign posters, which open
// the same project page as any other poster set, and vertical reels, which open
// a player. Both grids live on one page so the section reads as one body of work.
function RealEstateOverlay({ language, onClose, onOpenProject, projectSlug, onBackToCategory, pagerItems }) {
  const isArabic = language === "ar";
  const [reelSlug, setReelSlug] = useState(null);
  useLayoutEffect(() => {
    const scrollY = Number.isFinite(window.__projectsHomeScrollY) ? window.__projectsHomeScrollY : window.scrollY;
    window.__projectsHomeScrollY = scrollY;
    const body = document.body;
    const previous = { position: body.style.position, top: body.style.top, left: body.style.left, right: body.style.right, width: body.style.width, overflow: body.style.overflow };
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
      window.removeEventListener("keydown", onKeyDown);
      const restoreY = Number.isFinite(window.__projectsHomeScrollY) ? window.__projectsHomeScrollY : scrollY;
      requestAnimationFrame(() => window.scrollTo({ top: restoreY, left: 0, behavior: "instant" }));
    };
  }, [onClose]);
  const discipline = DISCIPLINES.find((item) => item.category === "Real Estate");
  const sectionNumber = String(DISCIPLINES.indexOf(discipline) + 1).padStart(2, "0");
  const cover = realEstatePosterProjects[0]?.cardImage || realEstateReels[0]?.poster;
  const reelIndex = realEstateReels.findIndex((item) => item.slug === reelSlug);
  const content = <div className="projects-overlay" role="dialog" aria-modal="true" aria-labelledby="real-estate-title" dir={isArabic ? "rtl" : "ltr"}>
    <div className="projects-overlay-bar">
      <button type="button" onClick={onClose}>{isArabic ? "← العودة إلى الأعمال" : "← Back to work"}</button>
      <span dir="ltr">{sectionNumber} / {String(DISCIPLINES.length).padStart(2, "0")}</span>
    </div>
    <header className="projects-category-hero" style={{ "--category-cover": `url("${asset(cover)}")` }}>
      <div className="projects-category-count"><span dir="ltr">{sectionNumber}</span><span><bdi dir="ltr">{realEstateItemCount}</bdi> {isArabic ? "عملاً" : "items"}</span></div>
      <h2 id="real-estate-title" dir="auto">{isArabic ? discipline.arabic : discipline.title}</h2>
      <div className="projects-deliverables">
        {(isArabic ? discipline.arabicTags : discipline.tags).map((tag) => <div key={tag}>{tag}</div>)}
      </div>
    </header>

    <section className="re-block" aria-labelledby="re-posters-title">
      <div className="re-block-head">
        <h3 id="re-posters-title">{isArabic ? "البوسترات" : "Posters"}</h3>
        <span dir="ltr">{String(realEstatePosterProjects.length).padStart(2, "0")}</span>
        <p>{isArabic ? "حملات مطبوعة ورقمية لعلامات عقارية، عربية وإنجليزية." : "Campaign posters for property brands, set in Arabic and English."}</p>
      </div>
      <div className="projects-category-grid">
        {realEstatePosterProjects.map((project, index) => (
          <article className="projects-category-card" key={project.slug}>
            <button className="projects-category-open" type="button" onClick={() => onOpenProject(project.slug)} aria-label={`${isArabic ? project.posterTitleAr : project.title}, ${String(index + 1).padStart(2, "0")}`}>
              <div className="projects-category-image"><img src={asset(project.cardImage)} alt={isArabic ? project.posterTitleAr : project.title} width={project.cardImageWidth} height={project.cardImageHeight} loading={index === 0 ? "eager" : "lazy"} decoding="async" style={{ objectFit: "contain", background: "#151515" }} /></div>
              <div className="projects-category-name"><h3 dir="auto">{isArabic ? project.posterTitleAr : project.title}</h3><span dir="ltr">{String(project.gallery.length).padStart(2, "0")} {isArabic ? "عنصر" : "items"}</span></div>
              <p>{isArabic ? project.posterSubtitleAr : project.subtitle}</p>
            </button>
          </article>
        ))}
      </div>
    </section>

    <section className="re-block" aria-labelledby="re-reels-title">
      <div className="re-block-head">
        <h3 id="re-reels-title">{isArabic ? "الريلز" : "Reels"}</h3>
        <span dir="ltr">{String(realEstateReels.length).padStart(2, "0")}</span>
        <p>{isArabic ? "ريلز رأسية ٩:١٦ من تصوير المشروعات، تفتح في مشغل داخل الموقع." : "Vertical 9:16 campaign films from the developments, played inside the site."}</p>
      </div>
      <div className="reel-grid">
        {realEstateReels.map((item, index) => (
          <article className="reel-card" key={item.slug}>
            <button className="projects-category-open reel-open" type="button" onClick={() => setReelSlug(item.slug)} aria-label={`${isArabic ? item.titleAr : item.title}, ${item.duration}`}>
              <div className="reel-thumb">
                <img src={asset(item.poster)} alt={isArabic ? item.titleAr : item.title} width={item.width} height={item.height} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
                <span className="reel-play" aria-hidden="true">▶</span>
                <span className="reel-time" dir="ltr">{item.duration}</span>
              </div>
              <div className="projects-category-name"><h3 dir="auto">{isArabic ? item.titleAr : item.title}</h3><span dir="ltr">{String(index + 1).padStart(2, "0")}</span></div>
              <p>{isArabic ? item.subtitleAr : item.subtitle}</p>
            </button>
          </article>
        ))}
      </div>
    </section>

    {pagerItems?.length ? <div className="projects-project-pagination">{pagerItems.map((item) => (
      <button key={item.position} type="button" className={`is-${item.position}`} onClick={item.onSelect}>
        <small>{item.position === "prev" ? (isArabic ? "القسم السابق" : "Previous section") : (isArabic ? "القسم التالي" : "Next section")}</small>
        <strong dir="auto">{item.label}</strong>
        <span aria-hidden="true">{item.position === "prev" ? "⟵" : "⟶"}</span>
      </button>
    ))}</div> : null}
    <div className="projects-category-end"><span>{isArabic ? "أعمال مختارة" : "Selected work"}</span><span dir="ltr">{String(realEstateItemCount).padStart(2, "0")}</span></div>
  </div>;
  if (typeof document === "undefined") return null;
  return createPortal(<>
    {content}
    {reelSlug && reelIndex >= 0 && <ReelOverlay reel={realEstateReels[reelIndex]} index={reelIndex} total={realEstateReels.length} language={language} onClose={() => setReelSlug(null)} onSelect={setReelSlug} />}
    {projectSlug && <ProjectOverlay projectSlug={projectSlug} language={language} onBack={onBackToCategory} onOpenProject={onOpenProject} categoryIndex={realEstatePosterProjects.findIndex((item) => item.slug === projectSlug)} total={realEstatePosterProjects.length} categoryTitle={isArabic ? discipline.arabic : discipline.title} />}
  </>, document.body);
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
  const viewer = <div className="projects-lightbox" role="dialog" aria-modal="true" aria-label={language === "ar" ? "عارض الصور" : "Image gallery"} onClick={onClose} onPointerDown={(e) => { startX.current = e.clientX; }} onPointerUp={(e) => { if (startX.current !== null && Math.abs(e.clientX - startX.current) > 50) (e.clientX < startX.current ? next : previous)(); startX.current = null; }}>
    <button className="projects-lightbox-close" type="button" aria-label={language === "ar" ? "إغلاق" : "Close"} onClick={onClose}>×</button>
    <button className="projects-lightbox-arrow is-prev" type="button" aria-label={language === "ar" ? "الصورة السابقة" : "Previous image"} onClick={(e) => { e.stopPropagation(); previous(); }}>‹</button>
    <figure onClick={(e) => e.stopPropagation()}><img src={asset(images[active].src)} alt={images[active].caption || ""} width={images[active].width} height={images[active].height} decoding="async" fetchPriority="high" /><figcaption>{images[active].caption || `${active + 1}`}<span dir="ltr">{String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span></figcaption></figure>
    <button className="projects-lightbox-arrow is-next" type="button" aria-label={language === "ar" ? "الصورة التالية" : "Next image"} onClick={(e) => { e.stopPropagation(); next(); }}>›</button>
  </div>;
  // Portal to the document root: the project overlay animates a transform with
  // fill mode both, so it stays a containing block for fixed children and the
  // viewer would otherwise be positioned against the scrolling overlay.
  return typeof document === "undefined" ? null : createPortal(viewer, document.body);
}

function ProjectContentCarousel({ images, language, onImageOpen }) {
  const [dragging, setDragging] = useState(false);
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const slidesRef = useRef([]);
  const counterRef = useRef(null);
  const motionRef = useRef({ off: 0, velocity: 0, drag: null, visible: false, hovered: false });
  const count = images.length;
  const repeatCount = count > 12
    ? Math.max(3, Math.ceil((typeof window === "undefined" ? 1600 : window.innerWidth * 2.4) / Math.max(1, count * 380)) + 2)
    : Math.max(8, Math.ceil((typeof window === "undefined" ? 1600 : window.innerWidth * 2.4) / Math.max(1, Math.min(460, (typeof window === "undefined" ? 720 : window.innerHeight) * 0.5))) + 4);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track || !count) return;
    const slides = slidesRef.current;
    const motion = motionRef.current;
    let frame = 0;
    let last = 0;
    let current = -1;
    let width = 0;
    let height = 0;
    let total = 0;
    let items = [];
    const measure = () => {
      width = stage.clientWidth;
      // On phones the viewport height changes while the URL bar collapses; sizing
      // the stage from the width keeps the carousel from re-measuring (and jumping)
      // in the middle of a scroll or a swipe.
      height = window.innerWidth <= 820 ? Math.round(window.innerWidth * 0.66) : Math.min(window.innerHeight * 0.5, 460);
      track.style.height = `${height}px`;
      const originals = slides.slice(0, count).map((slide, index) => {
        const image = slide?.querySelector("img");
        const ratio = image?.naturalWidth && image?.naturalHeight ? image.naturalWidth / image.naturalHeight : images[index]?.width && images[index]?.height ? images[index].width / images[index].height : 0.8;
        return { width: height * ratio, logical: index };
      });
      const period = originals.reduce((sum, item) => sum + item.width + 14, 0);
      let base = 0;
      items = slides.map((slide, index) => {
        const item = originals[index % count];
        if (!slide || !item) return null;
        slide.style.width = `${item.width}px`;
        const result = { slide, width: item.width, base, logical: item.logical };
        base += item.width + 14;
        return result;
      }).filter(Boolean);
      total = base;
      if (!Number.isFinite(motion.off)) motion.off = 0;
      motion.off = ((motion.off % total) + total) % total;
    };
    const onLoaded = () => measure();
    slides.forEach((slide) => slide?.querySelector("img")?.addEventListener("load", onLoaded));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    const render = (time) => {
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 0.016;
      last = time;
      if (motion.visible && !motion.hovered && !motion.drag) motion.off += 26 * dt + motion.velocity * dt;
      motion.velocity *= Math.pow(0.05, dt);
      if (motion.visible && total > 0) {
        const needed = new Set();
        const positions = new Map();
        const center = width / 2;
        const origin = height * 1.9;
        let nearest = Infinity;
        let active = 0;
        for (const item of items) {
          const x = ((item.base - motion.off) % total + total) % total - origin;
          positions.set(item.slide, x);
          const centerDelta = x + item.width / 2 - center;
          if (Math.abs(centerDelta) < nearest) { nearest = Math.abs(centerDelta); active = item.logical; }
          if (x >= width || x + item.width <= 0) continue;
          needed.add(item.slide);
          if (item.slide.dataset.logicalIndex !== String(item.logical)) item.slide.dataset.logicalIndex = String(item.logical);
          if (item.slide.style.visibility !== "visible") item.slide.style.visibility = "visible";
          const normalized = Math.max(-1.3, Math.min(1.3, centerDelta / Math.max(1, center)));
          const distance = Math.abs(normalized);
          const originX = normalized >= 0 ? "0%" : "100%";
          if (item.slide.style.transformOrigin !== `${originX} 50%`) item.slide.style.transformOrigin = `${originX} 50%`;
          const depth = distance * distance * 80;
          item.slide.style.transform = `translate3d(${x.toFixed(1)}px,0,${(-depth).toFixed(1)}px) rotateY(${(normalized * 22).toFixed(2)}deg) scaleY(${(1 + depth / 1100).toFixed(3)})`;
        }
        const next = new Set(needed);
        const nextSlides = items
          .filter(item => !needed.has(item.slide) && (positions.get(item.slide) ?? -Infinity) >= width)
          .sort((a, b) => positions.get(a.slide) - positions.get(b.slide))
          .slice(0, 1);
        nextSlides.forEach(item => next.add(item.slide));
        for (const item of items) {
          const img = item.slide.querySelector("img");
          const shouldLoad = next.has(item.slide);
          const vis = needed.has(item.slide) ? "visible" : "hidden";
          if (item.slide.style.visibility !== vis) item.slide.style.visibility = vis;
          if (!img) continue;
          const isFirstVisible = needed.has(item.slide) && item.logical === active;
          if (isFirstVisible && img.loading !== "eager") { img.loading = "eager"; img.fetchPriority = "high"; }
          else if (!isFirstVisible && img.loading === "eager") { img.loading = "lazy"; img.fetchPriority = "auto"; }
          if (shouldLoad && !img.getAttribute("src")) {
            img.setAttribute("src", img.dataset.src);
            img.setAttribute("width", img.dataset.width);
            img.setAttribute("height", img.dataset.height);
          } else if (!shouldLoad && img.getAttribute("src")) {
            img.removeAttribute("src");
          }
        }
        if (active !== current) {
          current = active;
          if (counterRef.current) counterRef.current.textContent = `${String(active + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
        }
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      slides.forEach((slide) => slide?.querySelector("img")?.removeEventListener("load", onLoaded));
    };
  }, [count, repeatCount]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => { motionRef.current.visible = entry.isIntersecting; }, { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const onPointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    const motion = motionRef.current;
    if (event.pointerType === "mouse") motion.hovered = true;
    motion.drag = { x: event.clientX, lastX: event.clientX, lastTime: performance.now(), moved: 0, type: event.pointerType };
    motion.velocity = 0;
    event.currentTarget.dataset.moved = "0";
    setDragging(true);
    // Pointer capture keeps the swipe attached to the stage when the finger
    // slides over the neighbouring slides; it is optional, so never let it throw.
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch (error) { /* capture is a nicety */ }
  };
  const onPointerMove = (event) => {
    const motion = motionRef.current;
    const drag = motion.drag;
    if (!drag) return;
    const dx = event.clientX - drag.lastX;
    const now = performance.now();
    drag.moved = Math.max(drag.moved, Math.abs(event.clientX - drag.x));
    motion.off -= dx;
    motion.velocity = -dx / Math.max(1, now - drag.lastTime) * 1000 * 0.9;
    drag.lastX = event.clientX;
    drag.lastTime = now;
  };
  const endDrag = () => {
    const motion = motionRef.current;
    if (!motion.drag) return;
    if (motion.drag.moved > 6) stageRef.current.dataset.moved = "1";
    // A touch ends with pointerup/pointercancel and never sends pointerleave, so
    // the hover pause has to be cleared here or the carousel would stay frozen.
    if (motion.drag.type !== "mouse") motion.hovered = false;
    motion.drag = null;
    setDragging(false);
  };

  return <section className="projects-content" ref={sectionRef} aria-label={language === "ar" ? "محتوى المشروع" : "Project content"}>
    <div className="projects-content-heading"><h2>{language === "ar" ? "المحتوى" : "Content"}</h2><span dir="ltr">{count} {language === "ar" ? "عناصر" : "items"}</span></div>
    <div ref={stageRef} className={`projects-content-stage${dragging ? " is-dragging" : ""}`} onPointerEnter={(event) => { if (event.pointerType !== "touch") motionRef.current.hovered = true; }} onPointerLeave={(event) => { if (event.pointerType !== "touch") motionRef.current.hovered = false; }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
      <div className="projects-content-track" ref={trackRef}>
        {Array.from({ length: count * repeatCount }, (_, index) => {
          const logicalIndex = index % count;
          const image = images[logicalIndex];
          const first = index === 0;
          return <figure ref={(node) => { slidesRef.current[index] = node; }} className="projects-content-slide" key={`${image.src}-${index}`} aria-hidden={index >= count ? "true" : undefined}>
            <img data-src={asset(image.src)} data-width={image.width} data-height={image.height} alt={image.caption || ""} draggable="false" width={image.width} height={image.height} onClick={() => { if (!stageRef.current?.dataset.moved) onImageOpen(logicalIndex); }} />
          </figure>;
        })}
      </div>
    </div>
    <div className="projects-content-caption"><span ref={counterRef} dir="ltr">01 / {String(count).padStart(2, "0")}</span><span>{language === "ar" ? "اسحب ↔" : "Drag ↔"}</span></div>
  </section>;
}
const COUNTER_NAMESPACE = "karim-ezz-demo";
// Two independent counter hosts. The first to answer wins; the second is only
// tried when the first fails, times out or rate-limits us. mileshilliard keeps
// no per-IP burst limit worth worrying about, while abacus caps at 30 requests
// per 10 seconds per IP, which a shared mobile network can burn through with a
// single visitor.
const COUNTER_PROVIDERS = [
  { name: "mileshilliard", url: (key, action) => `https://countapi.mileshilliard.com/api/v1/${action}/${COUNTER_NAMESPACE}-${key}` },
  { name: "abacus", url: (key, action) => `https://abacus.jasoncameron.dev/${action}/${COUNTER_NAMESPACE}/${key}` },
];
const COUNTER_TIMEOUT = 7000;
// One request at a time: a page load must never fire three at once at one host.
let counterQueue = Promise.resolve();
function enqueueCounter(task) {
  const run = counterQueue.then(task, task);
  counterQueue = run.then(() => {}, () => {});
  return run;
}
async function counterOnce(url) {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), COUNTER_TIMEOUT) : null;
  try {
    const response = await fetch(url, { cache: "no-store", signal: controller ? controller.signal : undefined });
    if (response.status === 404) return { missing: true };
    if (!response.ok) return null;
    const data = await response.json();
    const value = typeof data?.value === "number" ? data.value : Number(data?.value);
    return Number.isFinite(value) ? { value } : null;
  } catch (error) {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}
function counterFetch(key, action) {
  return enqueueCounter(async () => {
    let missing = false;
    for (const provider of COUNTER_PROVIDERS) {
      const result = await counterOnce(provider.url(key, action));
      if (result && typeof result.value === "number") return result.value;
      if (result && result.missing) missing = true;
    }
    return missing ? 0 : null;
  });
}
const counterRead = (key) => counterFetch(key, "get");
const counterHit = (key) => counterFetch(key, "hit");
function readCounterCache(cacheKey) {
  try {
    const parsed = JSON.parse(localStorage.getItem(cacheKey) || "null");
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch (error) {
    return null;
  }
}
function writeCounterCache(cacheKey, patch) {
  try {
    const current = readCounterCache(cacheKey) || {};
    localStorage.setItem(cacheKey, JSON.stringify({ ...current, ...patch, at: Date.now() }));
  } catch (error) {}
}

function ProjectEngagement({ slug, isArabic, compact = false, lazy = false }) {
  const [views, setViews] = useState(null);
  const [likes, setLikes] = useState(null);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [visible, setVisible] = useState(!lazy);
  const rootRef = useRef(null);
  const likeStoreKey = `karim_liked_${slug}_v1`;
  const viewStoreKey = `karim_viewed_${slug}_v1`;
  const cacheKey = `karim_counts_${slug}_v1`;
  // Lazy counters (the logo boards) only talk to the network once they are on
  // screen, so a grid of nineteen does not fire fifty-odd requests at load.
  useEffect(() => {
    if (!lazy || visible) return undefined;
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "200px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [lazy, visible]);
  // Paint the last known numbers before anything touches the network, so a slow
  // or failing counter never turns a seen number back into a dash.
  useEffect(() => {
    const cached = readCounterCache(cacheKey);
    if (typeof cached?.views === "number") setViews(cached.views);
    if (typeof cached?.likes === "number") setLikes(cached.likes);
    let storedLike = false;
    try { storedLike = localStorage.getItem(likeStoreKey) === "1"; } catch (error) {}
    setLiked(storedLike);
  }, [cacheKey, likeStoreKey]);
  useEffect(() => {
    if (!visible) return undefined;
    let alive = true;
    (async () => {
      const cached = readCounterCache(cacheKey);
      const cachedViews = typeof cached?.views === "number" ? cached.views : null;
      const cachedLikes = typeof cached?.likes === "number" ? cached.likes : null;
      let alreadyCounted = false;
      try { alreadyCounted = sessionStorage.getItem(viewStoreKey) === "1"; } catch (error) {}
      const freshViews = alreadyCounted ? await counterRead(`${slug}-views`) : await counterHit(`${slug}-views`);
      if (!alive) return;
      let nextViews = cachedViews;
      if (freshViews !== null) {
        nextViews = cachedViews !== null ? Math.max(freshViews, cachedViews) : freshViews;
        setViews(nextViews);
        if (!alreadyCounted) {
          try { sessionStorage.setItem(viewStoreKey, "1"); } catch (error) {}
        }
      }
      const up = await counterRead(`${slug}-likes-up`);
      if (!alive) return;
      const down = await counterRead(`${slug}-likes-down`);
      if (!alive) return;
      let nextLikes = cachedLikes;
      if (up !== null || down !== null) nextLikes = Math.max(0, (up || 0) - (down || 0));
      if (nextLikes !== null) setLikes(nextLikes);
      writeCounterCache(cacheKey, { views: nextViews, likes: nextLikes });
    })();
    return () => { alive = false; };
  }, [slug, cacheKey, viewStoreKey, visible]);
  const toggleLike = async () => {
    if (busy) return;
    setBusy(true);
    const nextValue = await counterHit(`${slug}-${liked ? "likes-down" : "likes-up"}`);
    if (nextValue !== null) {
      setLikes((current) => {
        const next = Math.max(0, (current || 0) + (liked ? -1 : 1));
        writeCounterCache(cacheKey, { likes: next });
        return next;
      });
      setLiked(!liked);
      try {
        if (liked) localStorage.removeItem(likeStoreKey);
        else localStorage.setItem(likeStoreKey, "1");
      } catch (error) {}
    }
    setBusy(false);
  };
  const figure = (value) => (typeof value === "number" ? value.toLocaleString("en-US") : "\u2014");
  return <div className={`projects-engagement${compact ? " is-compact" : ""}`} ref={rootRef}>
    {compact ? null : <small>{isArabic ? "\u0627\u0644\u062a\u0641\u0627\u0639\u0644" : "Engagement"}</small>}
    <div className="projects-engagement-pills">
      <span className="projects-engagement-pill" title={isArabic ? "\u0627\u0644\u0645\u0634\u0627\u0647\u062f\u0627\u062a" : "Views"} aria-label={`${figure(views)} ${isArabic ? "\u0645\u0634\u0627\u0647\u062f\u0629" : "views"}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>
        <bdi dir="ltr">{figure(views)}</bdi>
      </span>
      <button type="button" className={`projects-engagement-pill is-accent${liked ? " is-liked" : ""}`} onClick={toggleLike} aria-pressed={liked} disabled={busy} title={isArabic ? (liked ? "\u0625\u0644\u063a\u0627\u0621 \u0627\u0644\u0625\u0639\u062c\u0627\u0628" : "\u0623\u0639\u062c\u0628\u0646\u064a") : (liked ? "Remove your like" : "Like this project")}>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5"><path d="M12 20.5S3.5 15 3.5 9.3A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.5 3.1c0 5.7-8.5 11.2-8.5 11.2Z"/></svg>
        <bdi dir="ltr">{figure(likes)}</bdi>
      </button>
    </div>
  </div>;
}

function ProjectGuestbook({ projectSlug, projectTitle, isArabic }) {
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [note, setNote] = useState("");
  const [count, setCount] = useState(0);
  const [sent, setSent] = useState(null);
  const storeKey = `karim_guestbook_${projectSlug}_v1`;
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storeKey) || "[]");
      setCount(Array.isArray(saved) ? saved.length : 0);
    } catch (error) {
      setCount(0);
    }
    setSent(null);
  }, [storeKey]);
  const submit = (event) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanNote = note.trim();
    if (!cleanName || !cleanNote) return;
    const subject = `Guestbook remark — ${projectTitle}`;
    const body = [
      `Project: ${projectTitle}`,
      `Name & title: ${cleanName}`,
      org.trim() ? `Organization / studio: ${org.trim()}` : "",
      "",
      cleanNote,
    ].filter(Boolean).join("\r\n");
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    try {
      const saved = JSON.parse(localStorage.getItem(storeKey) || "[]");
      const list = Array.isArray(saved) ? saved : [];
      localStorage.setItem(storeKey, JSON.stringify([...list, { name: cleanName, note: cleanNote, at: Date.now() }]));
      setCount(list.length + 1);
    } catch (error) {
      setCount((value) => value + 1);
    }
    setSent(href);
    try { window.location.href = href; } catch (error) {}
  };
  return <section className="projects-guestbook" aria-labelledby="guestbook-title" data-mailto={sent || undefined}>
    <header className="projects-guestbook-head">
      <h2 id="guestbook-title">{isArabic ? "ملاحظات الزوار" : "Guestbook Remarks"} <span dir="ltr">({count})</span></h2>
      <p>{isArabic ? "ملاحظات العملاء والمناقشات الإبداعية بتتحفظ مع سجل المشروع." : "Client remarks and creative discussions are archived with project records."}</p>
    </header>
    <div className="projects-guestbook-rule" />
    <form className="projects-guestbook-form" onSubmit={submit} noValidate>
      <label className="projects-field">
        <span className="projects-field-label">{isArabic ? "الاسم والمسمى" : "Your name & title"}<i aria-hidden="true">*</i></span>
        <input type="text" value={name} onChange={(event) => setName(event.target.value)} required placeholder={isArabic ? "مثال: إيلينا روستوفا، استراتيجية علامة" : "e.g. Elena Rostova, Brand Strategist"} autoComplete="name" />
      </label>
      <label className="projects-field">
        <span className="projects-field-label">{isArabic ? "الشركة / الاستوديو" : "Organization / studio"}</span>
        <input type="text" value={org} onChange={(event) => setOrg(event.target.value)} placeholder={isArabic ? "مثال: استوديو روستوفا" : "e.g. Rostova Design Lab"} autoComplete="organization" />
      </label>
      <label className="projects-field">
        <span className="projects-field-label">{isArabic ? "الملاحظة" : "Note / remark"}<i aria-hidden="true">*</i></span>
        <textarea value={note} onChange={(event) => setNote(event.target.value.slice(0, 400))} maxLength={400} required rows={6} placeholder={isArabic ? "شاركنا رأيك في إيقاع الخطوط، أو خامات المطبوعات، أو هوية العلامة..." : "Share your perspective on the typographic pacing, substrate finishes, or brand..."} />
      </label>
      <div className="projects-guestbook-counter" dir="ltr">{note.length} / 400 {isArabic ? "حرف" : "characters"}</div>
      <button type="submit" className="projects-guestbook-submit" disabled={!name.trim() || !note.trim()}>
        {isArabic ? "اترك ملاحظة" : "Leave a Note"} <span aria-hidden="true">→</span>
      </button>
      {sent ? <p className="projects-guestbook-sent">{isArabic ? "ملاحظتك اتجهزت في تطبيق البريد. لو مافتحش، " : "Your note is ready in your mail app. If it did not open, "}<a href={sent}>{isArabic ? "افتحها من هنا" : "open it here"}</a>{isArabic ? "." : "."}</p> : null}
    </form>
  </section>;
}

function ProjectOverlay({ projectSlug, language, onBack, onOpenProject, categoryIndex, total, categoryTitle, projectOverride, pagerItems }) {
  const project = projectOverride || projects.find((item) => item.slug === projectSlug && item.real === true) || posterProjects.find((item) => item.slug === projectSlug) || realEstatePosterProjects.find((item) => item.slug === projectSlug);
  if (!project) return null;
  const localized = language === "ar" ? (projectCopy[project.slug] || (project.posterTitleAr ? { title: project.posterTitleAr, subtitle: project.posterSubtitleAr } : {})) : {};
  const title = localized.title || project.title;
  const subtitle = localized.subtitle || project.subtitle;
  const overview = localized.overview || project.overview;
  const deliverables = localized.deliverables || project.deliverables;
  const projectList = project.category === "Social Media Posters" ? posterProjects : project.category === "Real Estate" ? realEstatePosterProjects : projects.filter((item) => item.real === true && item.category === project.category);
  const currentIndex = projectList.findIndex((item) => item.slug === projectSlug);
  const nextProject = projectList[(currentIndex + 1) % projectList.length];
  const previousProject = projectList[(currentIndex - 1 + projectList.length) % projectList.length];
  const logoFirst = { vasilia: "vasilia_01.jpg", dask: "dask_09.jpg", areen: "areen_04.jpg", "al-azef-coffee": "cafe-interior-cup.jpg", "k-codeing": "city-poster.jpg", "asas-academy": "asas-02.jpg", "diqqat-el-gawda": "diqqat-01.jpg", "agk-general-contracting": "agk-01.jpg" };
  const preferred = project.gallery.find((image) => image.src.endsWith(logoFirst[project.slug] || ""));
  const leadImage = preferred ? { ...preferred, caption: projectOverride ? preferred.caption : title } : { src: project.image, width: project.imageWidth, height: project.imageHeight, caption: title };
  const images = [leadImage, ...project.gallery.filter((image) => image !== preferred)];
  // "The project" repeated the first line of "The brand" word for word on most
  // projects, so it is dropped unless the subtitle says something new.
  const storyWords = (text) => new Set((text || "").toLowerCase().replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/).filter(Boolean));
  const subtitleWords = storyWords(project.subtitle);
  const overviewWords = storyWords(project.overview[0]);
  const repeatsSubtitle = subtitleWords.size > 0 && [...subtitleWords].every((word) => overviewWords.has(word));
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const openLightbox = useCallback((index) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const overlayRef = useRef(null);
  useLayoutEffect(() => { overlayRef.current?.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, [projectSlug]);
  const isArabic = language === "ar";
  const isLogos = project.slug === "logos";
  return <div ref={overlayRef} className="projects-overlay projects-project-overlay" role="dialog" aria-modal="true" aria-labelledby="project-title" dir={isArabic ? "rtl" : "ltr"}>
    <div className="projects-overlay-bar"><button type="button" onClick={onBack}>{isArabic ? "← العودة إلى التصنيف" : "← Back to category"}</button><span dir="auto">{categoryTitle} · <bdi dir="ltr">{String(categoryIndex + 1).padStart(2,"0")} / {String(total).padStart(2,"0")}</bdi></span></div>
    <div className={`projects-project-hero${project.category === "Social Media Posters" || project.category === "Real Estate" ? " is-poster-project" : ""}`}>
      <ProjectContentCarousel images={images} language={language} onImageOpen={openLightbox} />
      <header className="projects-project-heading"><span dir="ltr">{String(categoryIndex + 1).padStart(2,"0")}</span><p>{isArabic && !projectOverride ? localized.role || "هوية العلامة" : project.role}</p><h1 id="project-title" dir="auto">{title}</h1><p className="projects-project-subtitle">{subtitle}</p><div className="projects-project-tags">{deliverables.slice(0,4).map((tag)=><i key={tag}>{tag}</i>)}</div><ProjectEngagement slug={project.slug} isArabic={isArabic} />
      </header>
    </div>
    <section className={`projects-project-story${repeatsSubtitle ? " is-merged" : ""}`}><article><h2>{isArabic ? "العلامة" : "The brand"}</h2><p>{overview[0]}</p></article>{repeatsSubtitle ? null : <article><h2>{isArabic ? "المشروع" : "The project"}</h2><p>{subtitle}</p></article>}<article><h2>{isArabic ? "ما قدمته" : "What I did"}</h2><p>{deliverables.join(" · ")}</p></article></section>
    <dl className="projects-project-meta"><div><dt>{isArabic ? "الفئة" : "Category"}</dt><dd>{categoryTitle}</dd></div><div><dt>{isArabic ? "الدور" : "Role"}</dt><dd>{localized.role || project.role}</dd></div><div><dt>{isArabic ? "السنة" : "Year"}</dt><dd>{project.year}</dd></div></dl>
    <div className={`projects-project-strip${isLogos ? " is-boards" : ""}`}>{images.map((image, index) => {
      const boardId = (image.src.match(/boards\/([A-Za-z0-9_-]+)\./) || [])[1];
      const img = <img key={`${image.src}-${index}`} src={asset(image.src)} alt={image.caption || title} width={image.width} height={image.height} loading="lazy" decoding="async" fetchPriority="auto" onClick={() => openLightbox(index)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(index); } }} />;
      if (!isLogos) return img;
      // Every logo board carries its own pair on the Logos page.
      return <figure className="projects-strip-board" key={`${image.src}-${index}`}>
        {img}
        {image.caption ? <figcaption>{image.caption}</figcaption> : null}
        <ProjectEngagement slug={`logo-${boardId || index + 1}`} isArabic={isArabic} compact lazy />
      </figure>;
    })}</div>
    {lightboxIndex !== null && <ProjectImageLightbox images={images} index={lightboxIndex} onClose={closeLightbox} language={language} />}
    <ProjectGuestbook projectSlug={project.slug} projectTitle={title} isArabic={isArabic} />
    <div className="projects-project-pagination">
      {pagerItems ? pagerItems.map((item) => (
        <button key={item.position} type="button" className={`is-${item.position}`} onClick={item.onSelect}>
          <small>{item.position === "prev" ? (isArabic ? "القسم السابق" : "Previous section") : (isArabic ? "القسم التالي" : "Next section")}</small>
          <strong dir="auto">{item.label}</strong>
          <span aria-hidden="true">{item.position === "prev" ? "⟵" : "⟶"}</span>
        </button>
      )) : <>
        <Link href={`#p-${previousProject.slug}`} onClick={(event) => { event.preventDefault(); onOpenProject(previousProject.slug); }}><small>{isArabic ? "المشروع السابق" : "Previous project"}</small><strong dir="auto">{isArabic ? projectCopy[previousProject.slug]?.title || previousProject.title : previousProject.title}</strong><span aria-hidden="true">⟵</span></Link>
        <Link href={`#p-${nextProject.slug}`} onClick={(event) => { event.preventDefault(); onOpenProject(nextProject.slug); }}><small>{isArabic ? "المشروع التالي" : "Next project"}</small><strong dir="auto">{isArabic ? projectCopy[nextProject.slug]?.title || nextProject.title : nextProject.title}</strong><span aria-hidden="true">⟶</span></Link>
      </>}
    </div>
    <div className="projects-category-end"><span>{isArabic ? "أعمال مختارة" : "Selected work"}</span><button type="button" onClick={onBack}>{isArabic ? "العودة إلى التصنيف" : "Back to category"}</button></div>
  </div>;
}

function LogosPagePortal({ children }) {
  if (typeof document === "undefined") return null;
  return createPortal(children, document.body);
}

export default function WorkGrid() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const all = useMemo(() => projects.filter((project) => project.real === true), []);
  const disciplines = DISCIPLINES;
  const logosPage = useMemo(() => logosCollection(isArabic), [isArabic]);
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
      const isLogos = hash === "#p-logos";
      const project = hash.startsWith("#p-") && !isLogos ? all.find((item) => `#p-${item.slug}` === hash) || posterProjects.find((item) => `#p-${item.slug}` === hash) || realEstatePosterProjects.find((item) => `#p-${item.slug}` === hash) : null;
      const match = isLogos
        ? disciplines.find((item) => item.category === "Logo")
        : disciplines.find((item) => routeFor(item.category) === hash) || (project ? disciplines.find((item) => item.category === project.category) : null);
      setProjectSlug(isLogos ? "logos" : project?.slug || null);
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

  const openLogos = () => {
    window.__projectsHomeScrollY = window.scrollY;
    setActive(disciplines.findIndex((item) => item.category === "Logo"));
    if (window.location.hash !== "#p-logos") {
      window.history.pushState({ ...window.history.state, projectsOverlay: true }, "", "#p-logos");
    }
    setProjectSlug("logos");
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

  const openSection = (index) => (disciplines[index].category === "Logo" ? openLogos() : openCategory(index));
  // Every section page carries the same previous/next section pair as the Logos page.
  const pagerFor = (index) => {
    const items = [];
    if (index > 0) {
      const previous = disciplines[index - 1];
      items.push({ position: "prev", label: isArabic ? previous.arabic : previous.title, onSelect: () => openSection(index - 1) });
    }
    if (index >= 0 && index < disciplines.length - 1) {
      const next = disciplines[index + 1];
      items.push({ position: "next", label: isArabic ? next.arabic : next.title, onSelect: () => openSection(index + 1) });
    }
    return items;
  };
  const logosIndex = disciplines.findIndex((item) => item.category === "Logo");
  const sectionPager = pagerFor(logosIndex);

  return (
    <section className="projects-entry" aria-label={isArabic ? "الأعمال حسب التخصص" : "Work by discipline"}>
      <div className="projects-entry-heading">
        <div><span>{isArabic ? "أعمال مختارة" : "Selected work"}</span><h2>{isArabic ? "مجالات التصميم" : "Design disciplines"}</h2></div>
        <p>{isArabic ? "اختر مجالاً لاستعراض الأعمال." : "Choose a discipline to explore the work."}</p>
      </div>
      <div className="discipline-accordion" dir={isArabic ? "rtl" : "ltr"}>
        {disciplines.map((discipline, index) => {
          const list = discipline.category === "Logo" ? [] : discipline.category === "Social Media Posters" ? posterProjects : discipline.category === "Real Estate" ? [] : all.filter((project) => project.category === discipline.category);
          const itemCount = discipline.category === "Logo" ? logoBoards.length : discipline.category === "Real Estate" ? realEstateItemCount : list.length;
          const cover = discipline.category === "Logo" ? logoBoards[0].src : discipline.category === "Real Estate" ? realEstatePosterProjects[0].cardImage : list[0]?.cardImage || list[0]?.image || logoBoards[0].src;
          const expanded = active === index;
          return (
            <button className={`discipline-tile${expanded ? " is-active" : ""}`} key={discipline.category} type="button"
              onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => (discipline.category === "Logo" ? openLogos() : openCategory(index))}
              style={{ "--discipline-cover": `url("${asset(cover)}")` }}
              aria-label={`${String(index + 1).padStart(2, "0")} ${isArabic ? discipline.arabic : discipline.title}, ${itemCount} ${isArabic ? "مشاريع" : (itemCount === 1 ? "project" : "projects")}`}>
              <span className="discipline-id" dir="ltr">{String(index + 1).padStart(2, "0")}</span>
              <span className="discipline-vertical" dir="auto">{isArabic ? discipline.arabic : discipline.title}</span>
              {expanded && <span className="discipline-details">
                <span className="discipline-count" dir="ltr">{String(index + 1).padStart(2, "0")} / {String(disciplines.length).padStart(2, "0")} · {itemCount} {isArabic ? (itemCount === 1 ? "مشروع" : "مشاريع") : (itemCount === 1 ? "project" : "projects")}</span>
                <strong dir="auto">{isArabic ? discipline.arabic : discipline.title}</strong>
                <span className="discipline-tags">{(isArabic ? discipline.arabicTags : discipline.tags).map((tag) => <i key={tag}>{tag}</i>)}</span>
              </span>}
              {expanded && <span className="discipline-open" aria-hidden="true">↗</span>}
            </button>
          );
        })}
      </div>
      {opened && disciplines[active] && (disciplines[active].category === "Logo"
        ? <LogosPagePortal><ProjectOverlay projectOverride={logosPage} language={language} onBack={onClose} onOpenProject={openProject} categoryIndex={0} total={1} categoryTitle={logosPage.title} pagerItems={sectionPager} /></LogosPagePortal>
        : disciplines[active].category === "Real Estate"
        ? <RealEstateOverlay language={language} onClose={onClose} onOpenProject={openProject} projectSlug={projectSlug} onBackToCategory={backToCategory} pagerItems={pagerFor(active)} />
        : <CategoryOverlay discipline={disciplines[active]} language={language} onClose={onClose} onOpenProject={openProject} onOpenCategory={openLogos} projectSlug={projectSlug} onBackToCategory={backToCategory} pagerItems={pagerFor(active)} />)}
    </section>
  );
}
