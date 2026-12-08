"use client";

import { useEffect } from "react";

// Dot + lagging ring cursor, same behaviour as the reference site (desktop, fine pointer only).
export default function Cursor() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const noTouch =
      navigator.maxTouchPoints === 0 && !window.matchMedia("(pointer: coarse)").matches;
    if (!fine && !noTouch) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const spotlight = document.createElement("div");
    spotlight.className = "cursor-spotlight";
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    document.body.append(spotlight, dot, ring);

    const selector =
      'a, button, [role="button"], .chip, .work-card, .service-row, .btn, input, textarea';
    let mx = -200;
    let my = -200;
    let sx = -200;
    let sy = -200;
    let rx = -200;
    let ry = -200;
    let visible = false;
    let down = false;
    let raf = 0;

    const loop = () => {
      sx += (mx - sx) * 0.12;
      sy += (my - sy) * 0.12;
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      spotlight.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) scale(${down ? 0.7 : 1})`;
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0) scale(${
        down ? 0.82 : 1
      })`;
      raf = requestAnimationFrame(loop);
    };

    const show = () => {
      if (visible) return;
      visible = true;
      rx = mx;
      ry = my;
      sx = mx;
      sy = my;
      document.body.classList.add("has-cursor");
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const hide = () => {
      visible = false;
      document.body.classList.remove("has-cursor");
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      show();
    };
    const onOver = (e) => {
      if (e.target.closest && e.target.closest(selector)) ring.classList.add("hovering");
    };
    const onOut = (e) => {
      if (e.target.closest && e.target.closest(selector)) ring.classList.remove("hovering");
    };
    const onDown = () => {
      down = true;
    };
    const onUp = () => {
      down = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("mouseleave", hide);
    document.addEventListener("mouseenter", show);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", hide);
      document.removeEventListener("mouseenter", show);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      hide();
      spotlight.remove();
      dot.remove();
      ring.remove();
    };
  }, []);

  return null;
}
