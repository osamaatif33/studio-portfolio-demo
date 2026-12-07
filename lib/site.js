export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const asset = (p) => `${basePath}${p}`;

export const site = {
  wordmark: "KARIM EZZ",
  tagline: "Graphic Design",
  name: "Karim Ezz",
  role: "Graphic Designer & Art Director",
  city: "Cairo, Egypt",
  email: "hello@karimezz.com",
  phone: "+20 100 000 0000",
  phoneHref: "+201000000000",
  availability: "Available for new projects",
  hero: {
    tag: "Graphic Designer & Art Director",
    lines: ["Identity systems", "built to be", "remembered."],
    lead:
      "I'm Karim Ezz, a graphic designer and art director working across brand identity, packaging and social. I build systems that hold together in print, on a shelf and on a phone screen. This is a preview build: the copy, contact details and projects below are placeholders until the final content arrives.",
  },
  stats: [
    { value: "08", suffix: "+", label: "Years of Practice" },
    { value: "120", suffix: "+", label: "Brands Across Sectors" },
    { value: "04", suffix: "", label: "Markets — Egypt, Gulf, Europe" },
  ],
  clients: ["NORTHWIND", "ATLAS", "KORA", "MERIDIAN", "SOLIS", "VITA", "HELM", "SABLE"],
  services: [
    {
      n: "01",
      title: "Brand Identity & Strategy",
      body: "Positioning, naming support, logo systems, colour and type rules, and the guidelines that keep them consistent.",
    },
    {
      n: "02",
      title: "Packaging & Print Design",
      body: "Labels, cartons, stationery and collateral prepared for real production, with print-ready artwork and dielines.",
    },
    {
      n: "03",
      title: "Corporate Profiles & Presentations",
      body: "Company profiles, pitch decks and editorial layouts that make a business read as serious.",
    },
    {
      n: "04",
      title: "Social Media Design",
      body: "Post systems, templates and campaign art direction that keep a feed recognisable week after week.",
    },
  ],
  connect: [
    { label: "Behance", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "Threads", href: "#" },
    { label: "WhatsApp", href: "#" },
  ],
  contact: {
    tag: "Available for new projects",
    heading: "Have a project in mind? Let's talk.",
    body: "Send a short brief and I will reply with a scope, a timeline and a price.",
  },
};
