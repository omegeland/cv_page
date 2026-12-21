import { validateContent } from "../src/lib/content/index.ts";

try {
  validateContent();
  console.log("Content valid.");
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
