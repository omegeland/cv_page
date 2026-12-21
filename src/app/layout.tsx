import type { ReactNode } from "react";
import "@/styles/globals.css";

// html and body come from <Document>, so each page sets its own `lang`.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
