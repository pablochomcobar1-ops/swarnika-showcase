import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  use: {
    baseURL: "http://localhost:3000",
    // most tests act as returning visitors (intro already seen); intro.spec.ts overrides this
    storageState: { cookies: [], origins: [{ origin: "http://localhost:3000", localStorage: [{ name: "swarnika-intro-seen", value: "1" }] }] },
  },
  webServer: { command: "npm run build && npm run start", url: "http://localhost:3000", reuseExistingServer: true, timeout: 180_000 },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
    // cross-browser (Stage 6): run with --project=firefox / --project=iphone
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "iphone", use: { ...devices["iPhone 15"] } },
  ],
});
