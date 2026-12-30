import data from "../content/projects.json";

// Real estate work: campaign posters, which open the same project page as any
// poster set, and vertical reels, which open a player inside the site.
export const realEstatePosterProjects = data.realEstate;
export const realEstateReels = data.reels;

export const realEstateCounts = {
  posters: realEstatePosterProjects.length,
  reels: realEstateReels.length,
};
