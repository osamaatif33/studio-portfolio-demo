import copyData from "../content/copy.json";
import { projects } from "./projects";

export const copy = copyData;

// Arabic project copy: proper names stay in Latin and only descriptive text is
// translated, so an entry carries just the fields that have an Arabic version.
export const projectCopy = Object.fromEntries(
  projects
    .map((project) => {
      const entry = {};
      if (project.titleAr) entry.title = project.titleAr;
      if (project.subtitleAr) entry.subtitle = project.subtitleAr;
      if (project.roleAr) entry.role = project.roleAr;
      if (project.overviewAr?.length) entry.overview = project.overviewAr;
      if (project.deliverablesAr?.length) entry.deliverables = project.deliverablesAr;
      const captions = project.gallery?.map((image) => image.captionAr || image.caption);
      if (captions?.some(Boolean)) entry.captions = captions;
      return [project.slug, entry];
    })
    .filter(([, entry]) => Object.keys(entry).length > 0)
);
