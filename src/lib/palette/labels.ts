import type { Locale } from "@/site.config";
import type { PaletteLabels } from "./types";

export const paletteLabels: Record<Locale, PaletteLabels> = {
  no: {
    open: "Åpne kommandopaletten",
    title: "Kommandopalett",
    placeholder: "Søk eller velg en handling…",
    empty: "Ingen treff",
    close: "Lukk",
  },
  en: {
    open: "Open command palette",
    title: "Command palette",
    placeholder: "Search or choose an action…",
    empty: "No results",
    close: "Close",
  },
};

export const actionLabels = {
  no: {
    sections: "Seksjoner",
    projects: "Prosjekter",
    links: "Lenker",
    preferences: "Innstillinger",
    theme: "Bytt mellom lyst og mørkt tema",
  },
  en: {
    sections: "Sections",
    projects: "Projects",
    links: "Links",
    preferences: "Preferences",
    theme: "Toggle light and dark theme",
  },
};
