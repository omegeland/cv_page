// Run by .github/workflows/lighthouse.yml against an existing out/. See docs/performance.md.
const origin = "http://localhost:3014";
const paths = ["/no", "/en", "/no/projects", "/no/projects/app-launcher"];
const score = ["error", { minScore: 0.95, aggregationMethod: "median" }];
const budget = (maxNumericValue) => [
  "warn",
  { maxNumericValue, aggregationMethod: "median" },
];

module.exports = {
  ci: {
    collect: {
      // Lighthouse's default preset is mobile. `serve` resolves clean URLs.
      startServerCommand:
        "npx -y serve@14.2.8 out --listen 3014 --no-request-logging --no-clipboard",
      startServerReadyPattern: "Accepting connections",
      startServerReadyTimeout: 60000,
      url: paths.map((path) => origin + path),
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        "categories:performance": score,
        "categories:accessibility": score,
        "categories:best-practices": score,
        "categories:seo": score,
        "largest-contentful-paint": budget(2500),
        "cumulative-layout-shift": budget(0.1),
        "resource-summary:script:size": budget(200 * 1024),
      },
    },
    upload: { target: "filesystem", outputDir: ".lighthouseci/reports" },
  },
};
