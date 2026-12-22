/** Serializable on purpose: built on the server, handed to the client dialog. */
export type PaletteAction = {
  id: string;
  label: string;
  group: string;
  keywords: string[];
} & ({ kind: "link"; href: string; external?: boolean } | { kind: "theme" });

export type PaletteLabels = {
  open: string; // accessible name of the header button
  title: string; // dialog name
  placeholder: string;
  empty: string;
  close: string;
};
