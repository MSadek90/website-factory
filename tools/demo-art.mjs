// Draws the demo pictures. They are placeholders: `npm run check` in a site lists any that are left.
import { mkdirSync, writeFileSync } from "node:fs";

const save = (preset, name, w, h, body) => {
  const dir = new URL(`../presets/${preset}/public/demo/`, import.meta.url);
  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL(`${name}.svg`, dir), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>\n`);
};
const rect = (x, y, w, h, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const circle = (cx, cy, r, fill, extra = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (d, stroke, width) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** Repeatable "random", so running this again gives the same pictures. */
const seeded = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

// Real estate: a street of buildings at dusk, some windows lit
function building(x, base, w, floors, wall, trim, random) {
  const fh = 44, h = floors * fh, top = base - h, cols = Math.floor(w / 46), gap = w / cols;
  let out = rect(x, top, w, h, wall) + rect(x - 4, top - 10, w + 8, 12, trim);
  for (let f = 0; f < floors; f++) {
    for (let c = 0; c < cols; c++) {
      const wx = x + c * gap + gap / 2 - 11, wy = top + f * fh + 11, lit = random();
      out += rect(wx, wy, 22, 25, lit > 0.62 ? "#F2B84B" : lit > 0.5 ? "#F8D58E" : "#0D2E30");
      if (c % 2 === f % 2) out += rect(wx - 7, wy + 23, 36, 5, trim);
    }
  }
  return out;
}
const palm = (x, base, h) => line(`M${x} ${base}q${h * 0.06} ${-h * 0.5} 0 ${-h}`, "#0A2426", 6) +
  [-1, -0.62, -0.25, 0.25, 0.62, 1].map((a) => line(`M${x} ${base - h}q${a * h * 0.24} ${-h * 0.24} ${a * h * 0.44} ${h * (Math.abs(a) * 0.22 - 0.04)}`, "#0A2426", 6)).join("");
{
  const r = seeded(11);
  let body = rect(0, 0, 1600, 560, "#123F41") + circle(1250, 270, 150, "#1F5A59") + circle(1250, 270, 100, "#E9A84A");
  for (const [x, w, f] of [[-20, 200, 5], [240, 150, 7], [560, 190, 6], [900, 160, 8], [1300, 180, 6]]) body += rect(x, 510 - f * 48, w, f * 48, "#1D5253");
  for (const [x, w, f, wall, trim] of [[60, 230, 6, "#3C7672", "#8FB5AC"], [330, 280, 9, "#D5DDD6", "#9DB4AC"], [650, 230, 7, "#5E918A", "#B7CEC6"], [930, 250, 5, "#C3D1CA", "#8FB5AC"], [1220, 320, 7, "#2C6463", "#8FB5AC"]]) body += building(x, 510, w, f, wall, trim, r);
  body += rect(0, 508, 1600, 52, "#0A2426");
  for (const [x, h] of [[38, 170], [312, 130], [632, 190], [905, 150], [1200, 210], [1568, 180]]) body += palm(x, 512, h);
  save("real-estate", "street", 1600, 560, body);
}
save("real-estate", "apartment", 900, 600, rect(0, 0, 900, 600, "#9CC3BD") + building(250, 540, 400, 9, "#E4EAE4", "#7FA69E", seeded(5)) + rect(0, 538, 900, 62, "#1D5253") + palm(160, 545, 230) + palm(740, 545, 180));
save("real-estate", "villa", 900, 600, rect(0, 0, 900, 600, "#F0C878") + circle(700, 170, 70, "#FBE7BD") + rect(210, 250, 350, 270, "#F4F3EC") + rect(480, 350, 260, 170, "#D9DED6") + rect(190, 236, 390, 16, "#123F41") + rect(460, 336, 300, 16, "#123F41") + rect(250, 290, 120, 80, "#2C6463") + rect(405, 290, 110, 80, "#2C6463") + rect(290, 410, 70, 110, "#123F41") + rect(530, 390, 170, 90, "#5E918A") + rect(0, 518, 900, 82, "#3C7672") + palm(130, 525, 280) + palm(810, 525, 210));
save("real-estate", "shop", 900, 600, rect(0, 0, 900, 600, "#2C6463") + building(180, 330, 540, 5, "#C3D1CA", "#8FB5AC", seeded(8)) + rect(160, 326, 580, 210, "#F4F3EC") + [0, 1, 2].map((i) => rect(185 + i * 185, 395, 160, 141, "#F2B84B") + rect(262 + i * 185, 395, 6, 141, "#123F41") + rect(178 + i * 185, 355, 174, 34, "#123F41")).join("") + rect(0, 536, 900, 64, "#0A2426"));
save("real-estate", "plan", 900, 700, rect(0, 0, 900, 700, "#E4EAE8") + `<g fill="none" stroke="#123F41" stroke-width="12"><path d="M130 100h640v500H130z"/><path d="M430 100v190m0 90v220M130 350h210M430 350h130m90 0h120"/></g><g fill="none" stroke="#5E918A" stroke-width="5"><path d="M430 290a90 90 0 0 1-90 60M560 350a90 90 0 0 1 90 90M180 150h150v120H180zM480 410h70v140h-70zM600 150h120v70H600zM620 470h100v80H620zM200 430h130v110H200z"/></g>` + rect(200, 92, 160, 16, "#F2B84B") + rect(520, 92, 170, 16, "#F2B84B") + rect(210, 592, 150, 16, "#F2B84B"));

// Home goods store
const goods = {
  mug: line("M62 -92q62 0 62 42t-66 40", "#2B3AA0", 16) + path("M-72 -120h144v82q0 38-38 38h-68q-38 0-38-38z", "#2B3AA0") + rect(-72, -98, 144, 14, "#FFC9D6"),
  lamp: rect(-6, -190, 12, 180, "#1B1D3A") + path("M-56 -14q0-14 14-14h84q14 0 14 14v14h-112z", "#1B1D3A") + path("M-52 -290h104l46 112h-196z", "#F6B53C"),
  vase: line("M-8 -190q-16-70-58-108M6 -190q0-80 18-138M12 -190q32-52 66-66", "#2F6B4F", 7) + `<ellipse cx="-68" cy="-304" rx="17" ry="34" fill="#2F6B4F" transform="rotate(-38 -68 -304)"/><ellipse cx="26" cy="-336" rx="17" ry="36" fill="#3F8A66" transform="rotate(8 26 -336)"/><ellipse cx="86" cy="-262" rx="15" ry="30" fill="#2F6B4F" transform="rotate(62 86 -262)"/>` + path("M-28 -196h56v34q58 32 58 88 0 74-60 74h-52q-60 0-60-74 0-56 58-88z", "#E8604C"),
  cushion: path("M-112 -168q112 26 224 0-22 84 0 168-112-26-224 0 22-84 0-168z", "#5B6BD6") + line("M-62 -132v96M0 -128v88M62 -132v96", "#FFC9D6", 12),
  basket: line("M-66 -120q0-76 66-76t66 76", "#8A5A2B", 13) + path("M-104 -124h208l-26 124h-156z", "#D9A05B") + line("M-96 -86h192M-88 -48h176M-52 -122l10 118M0 -122v118M52 -122l-10 118", "#8A5A2B", 5),
  candle: path("M0 -186q30 38 0 60-30-22 0-60z", "#F6B53C") + rect(-3, -130, 6, 18, "#1B1D3A") + rect(-52, -114, 104, 114, "#FFFFFF", 'rx="8"') + rect(-52, -78, 104, 46, "#E8604C"),
};
const place = (name, x, y, scale) => `<g transform="translate(${x} ${y}) scale(${scale})">${goods[name]}</g>`;
for (const [name, bg] of [["mug", "#DDE2FA"], ["lamp", "#E9EAF2"], ["vase", "#FBE3DC"], ["cushion", "#FFE1E8"], ["basket", "#E3EFE6"], ["candle", "#CBD2F5"]]) save("store", name, 800, 1000, rect(0, 0, 800, 1000, bg) + rect(0, 740, 800, 260, "#FFFFFF", 'opacity=".45"') + place(name, 400, 780, name === "lamp" || name === "vase" ? 1.7 : 2.1));
save("store", "shelf", 1200, 380, place("lamp", 140, 380, 1.2) + place("mug", 335, 380, 1) + place("vase", 520, 380, 1.03) + place("cushion", 735, 380, 1.05) + place("candle", 920, 380, 1.1) + place("basket", 1085, 380, 0.98));

// Restaurant: food seen from above
const leaf = (x, y, a, s = 1) => `<path d="M0 0q22-26 0-62-22 36 0 62z" fill="#5C8A2E" transform="translate(${x} ${y}) rotate(${a}) scale(${s})"/>`;
const lemon = (x, y, r) => circle(x, y, r, "#F4C430") + circle(x, y, r * 0.84, "#FFF3B8") + [0, 60, 120].map((a) => `<path d="M${-r * 0.74} 0h${r * 1.48}" stroke="#F4C430" stroke-width="${r * 0.1}" transform="translate(${x} ${y}) rotate(${a})"/>`).join("");
const tomato = (x, y, r) => circle(x, y, r, "#D93A22") + circle(x, y, r * 0.68, "#F2705A") + [0, 1, 2, 3].map((i) => circle(x + Math.cos(i * 1.57) * r * 0.38, y + Math.sin(i * 1.57) * r * 0.38, r * 0.13, "#FFE3A3")).join("");
const skewer = (y) => rect(160, y - 5, 490, 10, "#C9A26A") + [0, 1, 2, 3, 4].map((i) => (i % 2 ? rect(205 + i * 78, y - 32, 40, 64, ["#D93A22", "#6E9A35"][(i >> 1) % 2], 'rx="8"') : rect(195 + i * 78, y - 40, 66, 80, "#8A4A22", 'rx="20"') + line(`M${210 + i * 78} ${y - 24}l34 48`, "#5E2E12", 6))).join("");
const plate = (body, bg) => (bg ? rect(0, 0, 800, 800, bg) : "") + circle(400, 400, 392, "#F7F7EE") + circle(400, 400, 310, "#E2E6CF") + body;
const grill = skewer(300) + skewer(420) + skewer(540) + lemon(560, 210, 52) + tomato(250, 620, 46) + tomato(345, 650, 40) + leaf(240, 230, -30, 1.2) + leaf(290, 215, 20, 1.2) + leaf(560, 650, 60, 1.3) + leaf(520, 670, 110, 1.2);
save("restaurant", "plate", 800, 800, plate(grill));
save("restaurant", "grill", 800, 600, `<g transform="translate(0 -100)">${plate(grill, "#3E5219")}</g>`);
{
  const r = seeded(21);
  let salad = "";
  for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 235; salad += leaf(400 + Math.cos(a) * d, 400 + Math.sin(a) * d, r() * 360, 1.5); }
  for (let i = 0; i < 11; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 210; salad += tomato(400 + Math.cos(a) * d, 400 + Math.sin(a) * d, 38); }
  save("restaurant", "salad", 800, 600, `<g transform="translate(0 -100)">${plate(salad + lemon(560, 260, 50), "#FF7A59")}</g>`);
  let hummus = circle(400, 400, 270, "#E3C288") + [230, 165, 100].map((q) => `<circle cx="400" cy="400" r="${q}" fill="none" stroke="#C99F5C" stroke-width="16"/>`).join("") + circle(400, 400, 62, "#B9932B");
  for (let i = 0; i < 9; i++) hummus += circle(400 + Math.cos(i * 0.7) * 200, 400 + Math.sin(i * 0.7) * 200, 17, "#F3DDAF");
  save("restaurant", "hummus", 800, 600, `<g transform="translate(0 -100)">${plate(hummus + leaf(400, 425, 20, 1.2) + leaf(400, 425, -40, 1.2), "#C5D39A")}</g>`);
}

// Clinic: the waiting room
save("clinic", "room", 900, 700, rect(0, 0, 900, 700, "#D7E6F8") + rect(0, 540, 900, 160, "#A9C6EC") + rect(110, 90, 280, 260, "#FFFFFF") + rect(126, 106, 248, 228, "#BFE3D0") + circle(310, 170, 34, "#FFF3C4") + path("M126 334v-50q70-60 130-14t118-20v84z", "#7DBE9F") + rect(244, 106, 12, 228, "#FFFFFF") + rect(420, 370, 300, 130, "#1F5FBF", 'rx="26"') + rect(395, 450, 350, 90, "#3E7CD8", 'rx="22"') + rect(430, 538, 18, 50, "#10233F") + rect(692, 538, 18, 50, "#10233F") + rect(150, 470, 150, 14, "#10233F") + rect(170, 484, 12, 104, "#10233F") + rect(268, 484, 12, 104, "#10233F") + rect(195, 446, 70, 24, "#FFFFFF") + line("M812 470q-60-60-66-150M814 470q4-100-2-200M816 470q50-60 48-130", "#3C8A68", 14) + path("M766 460h96l-14 128h-68z", "#FFFFFF") + rect(520, 130, 200, 130, "#FFFFFF") + line("M560 196h34l18-34 26 66 18-32h26", "#1F5FBF", 9));
