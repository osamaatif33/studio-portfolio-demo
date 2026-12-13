"use client";

import Link from "next/link";
import { useState } from "react";
import { asset } from "@/lib/site";
import { posterProjects } from "@/lib/posters";
import { useLanguage } from "@/components/LanguageProvider";

const filters = [
  { key: "all", en: "All projects (7)", ar: "كل المشاريع (٧)" },
  { key: "multi", en: "Multi-post campaigns (7)", ar: "حملات متعددة المنشورات (٧)" },
  { key: "single", en: "Single posts (0)", ar: "منشورات منفردة (٠)" },
];

export default function PosterCategoryPage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const [filter, setFilter] = useState("all");
  const visibleProjects = posterProjects.filter((project) =>
    filter === "all" || (filter === "multi" ? project.gallery.length > 1 : project.gallery.length === 1)
  );
  const cover = asset(posterProjects[0].cardImage || posterProjects[0].image);
  const filterCount = (key) => posterProjects.filter((project) => key === "all" || (key === "multi" ? project.gallery.length > 1 : project.gallery.length === 1)).length;

  return (
    <main className="poster-public-page projects-overlay" dir={isArabic ? "rtl" : "ltr"}>
      <div className="projects-overlay-bar">
        <Link href="/#work">← {isArabic ? "العودة إلى الأعمال" : "Back to work"}</Link>
        <span dir="ltr">01 / 03</span>
      </div>
      <header className="projects-category-hero" style={{ "--category-cover": `url("${cover}")` }}>
        <div className="projects-category-count">
          <span dir="ltr">03</span>
          <span><bdi dir="ltr">{posterProjects.length}</bdi> {isArabic ? "مشروعًا" : "projects"}</span>
        </div>
        <h2>{isArabic ? "منشورات التواصل الاجتماعي" : "Social Media Posters"}</h2>
      </header>
      <div className="projects-category-grid">
        <div className="poster-filter-row" role="group" aria-label={isArabic ? "تصفية المشاريع" : "Filter projects"}>
          {filters.map((item) => (
            <button key={item.key} type="button" aria-pressed={filter === item.key} onClick={() => setFilter(item.key)}>
              {isArabic ? item.ar : `${item.en.split(" (")[0]} (${filterCount(item.key)})`}
            </button>
          ))}
        </div>
        {visibleProjects.map((project, index) => (
          <article className="projects-category-card" key={project.slug}>
            <Link className="projects-category-open" href={`/work/${project.slug}`} aria-label={`${project.title}, ${String(index + 1).padStart(2, "0")}`}>
              <div className="projects-category-image">
                <img
                  src={asset(project.cardImage || project.image)}
                  alt={project.title}
                  width={project.cardImageWidth || project.imageWidth}
                  height={project.cardImageHeight || project.imageHeight}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={index === 0 ? "high" : "auto"}
                  style={{ objectFit: "contain", background: "#151515" }}
                />
              </div>
              <div className="projects-category-name"><h3 dir="auto">{project.title}</h3><span dir="ltr">{String(index + 1).padStart(2, "0")}</span></div>
              <p>{project.subtitle}</p>
            </Link>
          </article>
        ))}
      </div>
      <div className="projects-category-end"><span>{isArabic ? "أعمال مختارة" : "Selected work"}</span><span dir="ltr">{String(visibleProjects.length).padStart(2, "0")}</span></div>
    </main>
  );
}
