import {
  siDocker,
  siFigma,
  siGit,
  siJavascript,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siTypescript,
  siVuedotjs,
} from "simple-icons";

type Icon = { path: string; hex?: string };

// Outline glyphs share the brands' 24-unit viewBox across translations.
const coordination = {
  path: "M9 3h6v5H9zM12 8v5M5 16v-3h14v3M2 16h6v5H2zM16 16h6v5h-6z",
};
const collaboration = {
  path: "M16 3l4 4-4 4M20 7H9a6 6 0 0 0-6 6m5 8-4-4 4-4M4 17h11a6 6 0 0 0 6-6",
};
const communication = {
  path: "M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8l-6 4v-5a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3ZM8 9h8M8 13h5",
};

const icons = new Map<string, Icon>([
  ["JavaScript", siJavascript],
  ["TypeScript", siTypescript],
  ["Python", siPython],
  ["Java", siOpenjdk],
  ["React", siReact],
  ["Next.js", siNextdotjs],
  ["Vue", siVuedotjs],
  ["Node.js", siNodedotjs],
  ["PostgreSQL", siPostgresql],
  ["MySQL", siMysql],
  ["Git", siGit],
  ["Docker", siDocker],
  ["Figma", siFigma],
  ["Project coordination", coordination],
  ["Prosjektkoordinering", coordination],
  ["Agile collaboration", collaboration],
  ["Smidig samarbeid", collaboration],
  ["Customer communication", communication],
  ["Kundekommunikasjon", communication],
]);

export function getSkillIcon(name: string) {
  return icons.get(name);
}

function linearChannel(hex: string) {
  const value = parseInt(hex, 16) / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

export function brandColours(hex: string) {
  const luminance =
    0.2126 * linearChannel(hex.slice(0, 2)) +
    0.7152 * linearChannel(hex.slice(2, 4)) +
    0.0722 * linearChannel(hex.slice(4, 6));

  // Relative luminance of the frozen --surface tokens. Icons need 3:1.
  const darkSurface = 0.010745;
  const lightSurface = 1;
  return {
    dark:
      (luminance + 0.05) / (darkSurface + 0.05) >= 3
        ? `#${hex}`
        : "var(--accent)",
    light:
      (lightSurface + 0.05) / (luminance + 0.05) >= 3
        ? `#${hex}`
        : "var(--accent)",
  };
}
