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
    eyebrow: "Graphic Designer & Art Director — Cairo, Egypt",
    lines: ["Identity systems", "built to be", "remembered."],
    lead:
      "I design brand identities, packaging and social systems for brands across Egypt and the Gulf. This is a preview build: the copy, the contact details and the projects below are placeholders until the final content arrives.",
  },
  stats: [
    { value: "08+", label: "Years of practice" },
    { value: "120+", label: "Brands served" },
    { value: "04", label: "Markets — Egypt, Gulf, Europe" },
  ],
  clients: ["NORTHWIND", "ATLAS", "KORA", "MERIDIAN", "SOLIS", "VITA"],
  services: [
    {
      n: "01",
      title: "Visual Identity Systems",
      body:
        "Logo systems, colour, type and layout rules that hold together across every surface a brand appears on.",
    },
    {
      n: "02",
      title: "Logo & Visual Marks",
      body:
        "Marks built on a grid, tested at 16 pixels and three metres wide, delivered with clear construction rules.",
    },
    {
      n: "03",
      title: "Social Media Design",
      body:
        "Post systems, templates and campaign art direction that keep a feed recognisable week after week.",
    },
    {
      n: "04",
      title: "Packaging & Print",
      body:
        "Labels, cartons, stationery and print collateral prepared for real production, with print-ready files.",
    },
    {
      n: "05",
      title: "Presentations & Company Profiles",
      body:
        "Corporate profiles, pitch decks and editorial layouts that make a company read as serious.",
    },
    {
      n: "06",
      title: "Simple Motion",
      body:
        "Logo stings, animated posts and short loops that give a static identity a little movement.",
    },
  ],
  about: {
    heading: "A designer who works like a brand owner.",
    body: [
      "Placeholder introduction. This block is where the client's own story goes: how they started, the kind of brands they like working with, and what they refuse to ship.",
      "The layout is built for two or three short paragraphs plus a list of tools and a location line. Nothing here is final copy.",
    ],
    skills: ["Illustrator", "Photoshop", "InDesign", "After Effects", "Figma", "Brand strategy"],
  },
  testimonial: {
    quote:
      "Placeholder testimonial. Replace with a real client quote — one or two sentences about the work and the process is enough.",
    who: "Client name",
    where: "Brand / company",
  },
  contact: {
    heading: "Have a project in mind? Let's talk.",
    body: "Send a short brief and I will reply with a scope, a timeline and a price.",
  },
  socials: [
    { label: "Behance", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "TikTok", href: "#" },
  ],
};
