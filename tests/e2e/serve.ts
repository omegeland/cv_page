import { createReadStream, globSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, relative, sep } from "node:path";

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
};

// Only serve files in the export. Next emits both no.html and no/projects.html.
const files = new Map<string, string>();
for (const entry of globSync("**/*", { cwd: "out", withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  files.set("/" + relative("out", path).replaceAll(sep, "/"), path);
}
const fallback = files.get("/404.html");
if (!files.has("/index.html") || !fallback)
  throw new Error("Run pnpm build first");

createServer((req, res) => {
  let path: string;
  try {
    path = decodeURIComponent(new URL(req.url!, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  const file =
    files.get(path) ?? files.get(path === "/" ? "/index.html" : `${path}.html`);
  const target = file ?? fallback;
  res.writeHead(file ? 200 : 404, {
    "Content-Type": types[extname(target)] ?? "application/octet-stream",
  });
  createReadStream(target).pipe(res);
}).listen(Number(process.env.PORT), "127.0.0.1");
