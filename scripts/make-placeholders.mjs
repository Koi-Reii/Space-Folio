// Placeholder banner + profile picture. Replace both in the admin (Profile and status).
import sharp from "sharp";
let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
const W = 1600, H = 420;
let canopy = "", stars = "", pines = "";
for (let i = 0; i < 520; i++) { const x = rnd() * W, y = rnd() * 150 * rnd() ** 0.6, r = 14 + rnd() * 40; canopy += `<circle cx="${x|0}" cy="${y|0}" r="${r|0}" fill="#0a0a0a" opacity="${0.55 + rnd() * 0.45}"/>`; }
for (let i = 0; i < 120; i++) stars += `<circle cx="${(rnd() * W)|0}" cy="${(rnd() * 300)|0}" r="${(0.6 + rnd() * 1.4).toFixed(1)}" fill="#fff" opacity="${(0.4 + rnd() * 0.6).toFixed(2)}"/>`;
for (let i = 0; i < 46; i++) { const x = rnd() * W, h = 70 + rnd() * 130, w = h * 0.32, b = H + 10; pines += `<path d="M${x|0} ${(b-h)|0} L${(x+w)|0} ${b} L${(x-w)|0} ${b}Z" fill="#050505" opacity="${0.7 + rnd() * 0.3}"/>`; }
const banner = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2430"/><stop offset="1" stop-color="#7f93a8"/></linearGradient>
<radialGradient id="m"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#e8eef5"/><stop offset="1" stop-color="#e8eef5" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>${stars}
<circle cx="1180" cy="200" r="170" fill="url(#m)" opacity=".55"/><circle cx="1180" cy="200" r="46" fill="#fff"/>
<path d="M0 330 C300 290 520 330 820 310 S1320 280 1600 320 V${H} H0Z" fill="#14181d"/>${pines}${canopy}</svg>`;
await sharp(Buffer.from(banner)).png().toFile("src/uploads/banner-placeholder.png");
const avatar = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#27384a"/>
<circle cx="200" cy="420" r="230" fill="#1c2835"/>
<path d="M118 150 C100 90 110 50 128 28 C140 70 160 100 178 118Z M282 150 C300 90 290 50 272 28 C260 70 240 100 222 118Z" fill="#eef2f5"/>
<path d="M200 96 C130 96 104 150 108 215 C112 290 150 330 200 336 C250 330 288 290 292 215 C296 150 270 96 200 96Z" fill="#eef2f5"/>
<path d="M132 190 C150 200 168 220 172 246 C150 246 130 226 132 190Z M268 190 C250 200 232 220 228 246 C250 246 270 226 268 190Z" fill="#101418"/></svg>`;
await sharp(Buffer.from(avatar)).png().toFile("src/uploads/avatar-placeholder.png");
console.log("ok");
