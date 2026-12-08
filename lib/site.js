export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const asset = (p) => `${basePath}${p}`;

export const site = {
  wordmark: "KARIM EZZ",
  tagline: "Graphic Design",
  name: "Karim Ezz",
  role: "Graphic Designer & Brand Identity Specialist",
  city: "Cairo, Egypt",
  email: "hello@karimezz.com",
  phone: "+20 100 000 0000",
  phoneHref: "+201000000000",
  availability: "Available for new projects",
  hero: {
    tag: "Graphic Designer & Brand Identity Specialist",
    lines: ["Identity systems", "built to be", "remembered."],
    lead:
      "Graphic designer and brand identity specialist turning ideas into visual identities that last.",
  },
  stats: [
    { value: "02", suffix: "", label: "Years of Experience" },
    { value: "120", suffix: "+", label: "Brands Across Sectors" },
    { value: "04", suffix: "", label: "Markets — Egypt, Gulf, Europe" },
  ],
  about: {
    tag: "Profile",
    heading: "About",
    headingAccent: "Karim",
    paragraphs: [
      "I'm Karim Ezz, a Graphic Designer and Brand Identity Specialist with 2 years of experience in transforming ideas into meaningful visual experiences. I specialize in branding, visual identity design, and social media creatives, combining creativity, strategic thinking, and attention to detail to build distinctive brands that stand out and connect with their audiences.",
      "My goal is to turn every vision into a powerful visual identity that communicates its story, reflects its personality, and leaves a lasting impression.",
    ],
    toolsSlot: "Add a line here: software you use, sectors you know, or notable collaborations.",
  },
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
    heading: "Have a project in mind?",
    headingAccent: "Let's talk.",
    body: "Send a short brief and I will reply with a scope, a timeline and a price.",
  },
};
