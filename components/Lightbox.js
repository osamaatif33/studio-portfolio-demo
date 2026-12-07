"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { asset } from "@/lib/site";

export default function Lightbox({ items }) {
  const [index, setIndex] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, items.length]);

  const viewer =
    index === null ? null : (
      <div className="lightbox" role="dialog" aria-modal="true" aria-label="Artwork viewer">
        <img src={asset(items[index].src)} alt={items[index].caption} />
        <div className="lightbox-bar">
          <button type="button" onClick={() => setIndex(null)} aria-label="Close viewer">
            ✕
          </button>
        </div>
        <div className="lightbox-nav">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
            aria-label="Previous image"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % items.length)}
            aria-label="Next image"
          >
            →
          </button>
        </div>
      </div>
    );

  return (
    <>
      <div className="gallery">
        {items.map((g, i) => (
          <figure key={`${g.src}-${i}`}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`Inspect artwork: ${g.caption}`}>
              <img src={asset(g.src)} alt={g.caption} loading="lazy" />
              <span className="inspect">Inspect Artwork</span>
            </button>
            <figcaption>
              {String(i + 1).padStart(2, "0")} — {g.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      {mounted && viewer ? createPortal(viewer, document.body) : null}
    </>
  );
}
