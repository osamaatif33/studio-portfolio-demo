export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const asset = (p) => `${basePath}${p}`;

export const site = {
  wordmark: "KARIM EZZ",
  tagline: "Branding Design & Art Director",
  name: "Karim Ezz",
  role: "Art Director & Brand Identity Specialist",
  city: "Mansoura, Egypt",
  email: "karimebrahim541@gmail.com",
  phone: "+20 115 398 1643",
  phoneHref: "+201153981643",
  availability: "Available for new projects",
  hero: {
    tag: "Art Director & Brand Identity Specialist",
    lines: ["Identity systems", "built to be", "remembered."],
    lead:
      "I'm Karim Ezz, an Art Director and Brand Identity Specialist with 2 years of experience in transforming ideas into meaningful visual experiences. I specialize in branding, visual identity design, and social media creatives, combining creativity, strategic thinking, and attention to detail to build distinctive brands that stand out and connect with their audiences.",
  },
  stats: [
    { value: "02", suffix: "", label: "Years of Experience" },
    { value: "120", suffix: "+", label: "Brands Across Sectors" },
    { value: "04", suffix: "", label: "Markets Served" },
  ],
  about: {
    tag: "Profile",
    heading: "About",
    headingAccent: "Karim",
    paragraphs: [
      "My goal is to turn every vision into a powerful visual identity that communicates its story, reflects its personality, and leaves a lasting impression.",
    ],
    toolsSlot: "Add a line here: software you use, sectors you know, or notable collaborations.",
  },
  clients: ["Vasilia", "Dask", "Areen", "Al Azef Coffee", "K Codeing"],
  services: [
    {
      n: "01",
      title: "Brand Identity & Strategy",
      body: "Positioning, naming support, logo systems, colour and type rules, and the guidelines that keep them consistent.",
    },
    {
      n: "02",
      href: "#c-company-profiles",
      title: "Company Profile",
      body: "Company profiles and printed portfolios: the story, the services and the numbers of a business laid out as a document you can hand over, from the editorial grid and Arabic typesetting to print-ready artwork.",
    },
    {
      n: "03",
      title: "Social Media Design",
      body: "Post systems, templates and campaign art direction that keep a feed recognisable week after week.",
    },
  ],
  connect: [
    { label: "Behance", href: "https://www.behance.net/karimebrahim4" },
    { label: "Instagram", href: "https://www.instagram.com/karim_ezz10/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/karim-ebrahim-18797a268/" },
    { label: "Facebook", href: "https://www.facebook.com/karim.ezz.756412" },
    { label: "Pinterest", href: "https://www.pinterest.com/karimebrahim541/" },
    { label: "Mostaql", href: "https://mostaql.com/u/KarimEzz1" },
    { label: "WhatsApp", href: "https://wa.me/201153981643" },
  ],
  contact: {
    tag: "Available for new projects",
    heading: "Have a project in mind?",
    headingAccent: "Let's talk.",
    body: "Send a short brief and I will reply with a scope, a timeline and a price.",
  },
};
