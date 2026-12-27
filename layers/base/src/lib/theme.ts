import type { Site } from "./content-schema";

type Rgb = [number, number, number];
const parse = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
const format = (rgb: Rgb) => `#${rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;

function luminance(hex: string) {
  const [r, g, b] = parse(hex).map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** The text colour that stays readable on a given background. */
const textOn = (background: string, ink: string) => {
  const options = [ink, "#ffffff", "#000000"];
  return options.find((c) => contrast(c, background) >= 4.5) ?? "#000000";
};

/** Moves a brand colour toward black or white until it is readable as text on the page. */
function readable(color: string, background: string) {
  const target = luminance(background) > 0.18 ? 0 : 255;
  const rgb = parse(color);
  for (let step = 0; step <= 20; step++) {
    const mixed = format(rgb.map((c) => c + (target - c) * (step / 20)) as Rgb);
    if (contrast(mixed, background) >= 4.5) return mixed;
  }
  return format([target, target, target]);
}

/** The footer has white text, so it takes the darkest brand colour, or near black when none is dark enough. */
function darkest({ ink, primary, background }: Site["theme"]) {
  const [dark] = [primary, ink, background].sort((a, b) => luminance(a) - luminance(b));
  return contrast(dark, "#ffffff") >= 10 ? dark : "#161616";
}

/** Clients pick any brand colour, so the text colours around it are worked out, not guessed. */
export function themeCss({ theme }: Site) {
  const vars = {
    "--background": theme.background,
    "--surface": theme.surface,
    "--ink": theme.ink,
    "--primary": theme.primary,
    "--on-primary": textOn(theme.primary, "#ffffff"),
    "--primary-text": readable(theme.primary, theme.background),
    "--footer": darkest(theme),
    "--accent": theme.accent,
    "--on-accent": textOn(theme.accent, theme.ink),
  };
  const scheme = luminance(theme.background) > 0.18 ? "light" : "dark";
  return `:root{color-scheme:${scheme};${Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(";")}}`;
}
