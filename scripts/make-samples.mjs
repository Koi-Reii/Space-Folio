// Generates 5 placeholder "photos" so the colour wheel has something to filter.
// Delete them (and their entries in src/content/photos) once you add your own.
import sharp from "sharp";
import fs from "node:fs";

const samples = [
  { name: "sample-dusk-blue",   title: "Dusk, blue hour",  sky: ["#0b1d3a", "#3a6ea5"], hill: ["#0a1626", "#12263f"], sun: "#a9cdf2", hue: 215 },
  { name: "sample-ember",       title: "Ember sky",        sky: ["#3a0d12", "#e0573a"], hill: ["#1d0a0c", "#2e1010"], sun: "#ffc08a", hue: 8 },
  { name: "sample-moss",        title: "Moss and fog",     sky: ["#14281c", "#7fae7a"], hill: ["#0d1a12", "#183024"], sun: "#dff0c8", hue: 120 },
  { name: "sample-amber",       title: "Late amber",       sky: ["#3b2208", "#e8a43a"], hill: ["#1d1204", "#33200a"], sun: "#fff0b8", hue: 38 },
  { name: "sample-ash",         title: "Ash, no colour",   sky: ["#1a1a1c", "#8d8d92"], hill: ["#0d0d0f", "#1b1b1e"], sun: "#e8e8ea", hue: null },
];

const W = 1600, H = 1100;
fs.mkdirSync("src/uploads", { recursive: true });
for (const s of samples) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sky[0]}"/><stop offset="1" stop-color="${s.sky[1]}"/></linearGradient>
      <radialGradient id="sun"><stop offset="0" stop-color="${s.sun}" stop-opacity=".95"/><stop offset="1" stop-color="${s.sun}" stop-opacity="0"/></radialGradient>
      <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.hill[1]}"/><stop offset="1" stop-color="${s.hill[0]}"/></linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#sky)"/>
    <circle cx="1050" cy="620" r="260" fill="url(#sun)"/>
    <path d="M0 760 C 300 640 520 700 800 690 S 1300 600 1600 720 V ${H} H0Z" fill="${s.hill[1]}" opacity=".75"/>
    <path d="M0 860 C 280 780 560 840 860 810 S 1360 760 1600 850 V ${H} H0Z" fill="url(#h1)"/>
    <path d="M0 960 C 400 920 700 990 1100 950 S 1450 930 1600 970 V ${H} H0Z" fill="${s.hill[0]}"/>
  </svg>`;
  await sharp(Buffer.from(svg)).blur(0.6).jpeg({ quality: 88 }).toFile(`src/uploads/${s.name}.jpg`);
  fs.writeFileSync(`src/content/photos/${s.name}.yml`,
`title: ${s.title}
date: 2026-12-${String(10 + samples.indexOf(s)).padStart(2, "0")}
image: /src/uploads/${s.name}.jpg
alt: Placeholder image, delete me
note: Placeholder. Replace with your own photo in the admin panel.
`);
}
console.log("made", samples.length, "samples");
