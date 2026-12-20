// Tiny pixel-art helper: turns rows of characters into an inline SVG.
export function pixelSvg(rows: string[], palette: Record<string, string>, px = 3, cls = "") {
  const h = rows.length, w = Math.max(...rows.map((r) => r.length));
  let rects = "";
  rows.forEach((row, y) => [...row].forEach((c, x) => { const f = palette[c]; if (f) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${f}"/>`; }));
  return `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * px}" height="${h * px}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}

export const ICONS: Record<string, { rows: string[]; palette: Record<string, string> }> = {
  floppy: { palette: { "#": "#b266c9", o: "#e3a6f0", w: "#ffffff" }, rows: ["#########.", "#ooooo#o##", "#ooooo#o##", "#ooooo#o##", "#oooooooo#", "#oooooooo#", "#o######o#", "#o#wwww#o#", "#o#wwww#o#", "##########"] },
  tv:     { palette: { "#": "#4a9bd6", o: "#bfe6ff", k: "#1b2a38" }, rows: ["..#....#..", "...#..#...", "##########", "#oooooo#k#", "#oooooo#k#", "#oooooo#k#", "#oooooo###", "#oooooo###", "##########", ".#......#."] },
  mail:   { palette: { "#": "#e0605a", b: "#4a8fd6", o: "#a9cdf2" }, rows: ["..bbbbbb#.", ".bbbbbbb##", "bbooooobb#", "bbooooobb.", "bbooooobb.", "bbbbbbbbb.", "....bb....", "....bb....", "....bb....", "....bb...."] },
  pad:    { palette: { "#": "#8a63d2", o: "#c4a8f2", w: "#ffffff" }, rows: ["..........", ".########.", "##########", "#o######w#", "ooo####w#w", "#o#####w##", "##########", "###....###", "##......##", ".........."] },
  star:   { palette: { "#": "#f2c94c" }, rows: ["....##....", "....##....", "...####...", "##########", ".########.", "..######..", "..######..", ".###..###.", ".##....##.", ".........."] },
};

export function iconFor(label: string) {
  const l = label.toLowerCase();
  if (/github|git|code/.test(l)) return ICONS.floppy;
  if (/youtube|video|twitch|tv/.test(l)) return ICONS.tv;
  if (/mail|email|contact/.test(l)) return ICONS.mail;
  if (/discord|itch|game|steam|play/.test(l)) return ICONS.pad;
  return ICONS.star;
}

// A small masked wanderer that walks across the bio.
export const SPRITE = {
  palette: { "#": "#eef2f5", k: "#0b0b0c" },
  rows: [".#........#.", ".##......##.", "..########..", ".##########.", ".#kk####kk#.", ".#kkk##kkk#.", ".##########.", "..########..", "...######...", "..########..", ".##########.", ".#.######.#.", "...##..##...", "..###..###.."],
};
