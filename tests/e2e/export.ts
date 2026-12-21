import { globSync } from "node:fs";
import { sep } from "node:path";

export const htmlFiles = globSync("**/*.html", { cwd: "out" }).sort();
export const routes = htmlFiles.map((file) =>
  file === "index.html" ? "/" : "/" + file.replaceAll(sep, "/").slice(0, -5),
);
