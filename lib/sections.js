import data from "../content/sections.json";

// The five work sections and the logo boards that fill the Logos section.
export const disciplines = data.disciplines;
export const logoBoards = data.logoBoards.map((board) => ({
  ...board,
  src: `/client-logos/boards/${board.id}.webp`,
}));
