import data from "../content/projects.json";
import { posterProjects } from "./posters";

export const categories = ["All", "Branding", "Social Media Posters"];

// Branding and company-profile case studies first, then the poster campaigns,
// which keep their own section but share the project page.
export const projects = [...data.projects, ...posterProjects];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
