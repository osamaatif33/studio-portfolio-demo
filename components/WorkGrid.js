"use client";

import { useState } from "react";
import Link from "next/link";
import { asset } from "@/lib/site";
import { categories, projects } from "@/lib/projects";
import { useLanguage } from "@/components/LanguageProvider";
import { projectCopy } from "@/lib/translations";

function Eye() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M2 12s3-7 10-7 7 7 7 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function Heart() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.7a4.1 4.1 0 0 1 7.5 2.9C19.5 15.4 12 20 12 20Z" />
    </svg>
  );
}

export default function WorkGrid() {
  const { language, t } = useLanguage();
  const [active, setActive] = useState("All");
  const list = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="works-head">
        <div>
          <span className="section-tag">{t.work.tag}</span>
          <h2 className="section-title">
            {t.work.title} <span className="accent">{t.work.accent}</span>
          </h2>
        </div>
        <div className="filters" role="tablist" aria-label={t.work.filterLabel}>
          {categories.map((c, i) => (
            c === "All" ? <button key={c} className={`chip ${active === c ? "on" : ""}`} onClick={() => setActive(c)} aria-pressed={active === c}>{t.work.filters[i]}</button> : <Link key={c} href={`/section/${c.toLowerCase().replaceAll(" ", "-")}`} className="chip category-link">{t.work.filters[i]}</Link>
          ))}
        </div>
      </div>
      <div className="works-grid">
        {list.map((p) => {
          const translated = language === "ar" ? projectCopy[p.slug] : null;
          const title = translated?.title || p.title;
          const category = language === "ar" && p.category === "Branding" ? "هوية بصرية" : language === "ar" && p.category === "Print" ? "مطبوعات" : language === "ar" ? t.work.filters[categories.indexOf(p.category)] : p.category;
          return <Link key={p.slug} href={`/work/${p.slug}`} className="work-card">
            <div className="work-media">
              <img src={asset(p.image)} alt={p.title} loading="lazy" />
              <span className="work-glow" aria-hidden="true" />
              <span className="work-hover" aria-hidden="true">
                <span>{t.work.view} ↗</span>
              </span>
            </div>
            <div className="work-body">
              <div className="work-top">
                <span>{category}</span>
                <span>{p.year}</span>
              </div>
              <h3 className="work-title" dir="auto">{title}</h3>
              <div className="work-counts">
                {p.real ? null : (
                  <>
                    <span className="views">
                      <Eye /> {p.views}
                    </span>
                    <span className="likes">
                      <Heart /> {p.likes}
                    </span>
                  </>
                )}
              </div>
            </div>
          </Link>;
        })}
      </div>
    </>
  );
}
