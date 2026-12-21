import { defineConfig } from "@playwright/test";

const port = process.env.PORT ?? "3013";
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests/e2e",
  forbidOnly: !!process.env.CI,
  workers: 2,
  use: { baseURL, reducedMotion: "reduce" },
  projects: [
    { name: "mobile", use: { viewport: { width: 375, height: 812 } } },
    { name: "desktop", use: { viewport: { width: 1280, height: 900 } } },
  ],
  webServer: {
    command: "node tests/e2e/serve.ts",
    env: { PORT: port },
    url: baseURL,
    timeout: 15_000,
  },
});
