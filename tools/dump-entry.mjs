import fs from "node:fs";
import { site } from "../lib/site.js";
import { copy, projectCopy } from "../lib/translations.js";
import { projects } from "../lib/projects.js";
import { posterProjects } from "../lib/posters.js";
import { realEstatePosterProjects, realEstateReels } from "../lib/realestate.js";

const ar = (slug) => projectCopy[slug] || {};

const branding = projects.filter((p) => p.category !== "Social Media Posters").map((p) => {
  const a = ar(p.slug);
  const out = { ...p };
  if (a.title && a.title !== p.title) out.titleAr = a.title;
  if (a.subtitle) out.subtitleAr = a.subtitle;
  if (a.role) out.roleAr = a.role;
  if (Array.isArray(a.overview) && a.overview.length) out.overviewAr = a.overview;
  if (Array.isArray(a.deliverables) && a.deliverables.length) out.deliverablesAr = a.deliverables;
  if (Array.isArray(a.captions) && a.captions.length === p.gallery.length) {
    out.gallery = p.gallery.map((g, i) => (a.captions[i] ? { ...g, captionAr: a.captions[i] } : g));
  }
  return out;
});

const siteOut = {
  name: site.name,
  wordmark: site.wordmark,
  tagline: site.tagline,
  role: site.role,
  city: site.city,
  email: site.email,
  phone: site.phone,
  phoneHref: site.phoneHref,
  availability: site.availability,
  portrait: "/portrait.jpg",
  logos: { mark: "/logo-mark.png", lockup: "/logo-lockup.png" },
  stats: site.stats.map(({ value, suffix }) => ({ value, suffix })),
  services: site.services.map(({ n, href }) => ({ n, href: href || "" })),
  connect: site.connect.map(({ label, href }) => ({ label, href })),
};

fs.writeFileSync("content/site.json", JSON.stringify(siteOut, null, 2) + "\n");
fs.writeFileSync("content/copy.json", JSON.stringify(copy, null, 2) + "\n");
fs.writeFileSync("content/projects.json", JSON.stringify({
  projects: branding,
  posters: posterProjects,
  realEstate: realEstatePosterProjects,
  reels: realEstateReels,
}, null, 2) + "\n");

console.log("projects", branding.length, "posters", posterProjects.length, "realEstate", realEstatePosterProjects.length, "reels", realEstateReels.length);
console.log("sizes", fs.statSync("content/site.json").size, fs.statSync("content/copy.json").size, fs.statSync("content/projects.json").size);
