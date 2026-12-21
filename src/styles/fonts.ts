import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

// Variable fonts (no `weight`), so the 600 buttons are not faux bold.
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

/** Put on `<html className>`; see docs/design/tokens.md. */
export const fontVariables = [spaceGrotesk, inter, jetbrainsMono]
  .map((font) => font.variable)
  .join(" ");
