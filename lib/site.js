import siteData from "../content/site.json";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const asset = (p) => `${basePath}${p}`;

// Every editable word, link and number on the site lives in content/*.json so
// the admin dashboard can rewrite it without touching this code.
export const site = siteData;
