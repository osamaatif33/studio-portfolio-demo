"use client";

import { useState } from "react";
import Link from "next/link";
import { asset } from "@/lib/site";
import { categories, projects } from "@/lib/projects";

function Eye() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="2.6" />
    </svg>
  );
}

function Heart() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.7a4.1 4.1 0 0 1 7.5 2.9C19.5 15.4 12 20 12 20Z" />
    </svg>
  );
}

export default function WorkGrid() {
  const [active, setActive] = useState("All");
  const list = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="filters">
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
      <div className="works-grid">
        {list.map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}`} className="work-card">
            <div className="work-media">
              <img src={asset(p.image)} alt={p.title} loading="lazy" />
            </div>
            <div className="work-body">
              <div className="work-top">
                <span>{p.category}</span>
                <span>{p.year}</span>
              </div>
              <h3 className="work-title">{p.title}</h3>
              <p className="work-blurb">{p.blurb}</p>
              <div className="work-counts">
                <span>
                  <Eye /> <b>{p.views}</b>
                </span>
                <span>
                  <Heart /> <b>{p.likes}</b>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
