import { defineConfig, devices } from "@playwright/test";

// One port per checkout: worktrees tested at the same time must not reach each other's server.
const PORT =
  Number(process.env.E2E_PORT) || 20000 + [...process.cwd()].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 10000, 0);

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  retries: 0,
  workers: 2, // each worker is a browser
  use: {
    baseURL: `http://localhost:${PORT}`,
    ...devices["iPhone 13"],
    browserName: "chromium",
    trace: "off", // to look at a failure again: --last-failed --trace on
  },
  webServer: {
    command: `pnpm exec cross-env NEXT_PUBLIC_API_MOCKING=enabled next dev --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
