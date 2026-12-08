"use client";

import { useState } from "react";
import Link from "next/link";
import { asset } from "@/lib/site";
import { categories, projects } from "@/lib/projects";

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
  const [active, setActive] = useState("All");
  const list = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="works-head">
        <div>
          <span className="section-tag">Showcase</span>
          <h2 className="section-title">
            Selected <span className="accent">Works</span>
          </h2>
        </div>
        <div className="filters" role="tablist" aria-label="Project category filter">
          {categories.map((c) => (
            <button
              key={c}
              className={`chip ${active === c ? "on" : ""}`}
              onClick={() => setActive(c)}
              aria-pressed={active === c}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="works-grid">
        {list.map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}`} className="work-card">
            <div className="work-media">
              <img src={asset(p.image)} alt={p.title} loading="lazy" />
              <span className="work-glow" aria-hidden="true" />
              <span className="work-hover" aria-hidden="true">
                <span>View Case Study ↗</span>
              </span>
            </div>
            <div className="work-body">
              <div className="work-top">
                <span>{p.category}</span>
                <span>{p.year}</span>
              </div>
              <h3 className="work-title">{p.title}</h3>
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
          </Link>
        ))}
      </div>
    </>
  );
}
