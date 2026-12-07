import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { defineConfig, devices, chromium } from '@playwright/test';

function resolveLocalBrowserExecutable(): string | undefined {
  if (process.env.PLAYWRIGHT_EXECUTABLE_PATH && fs.existsSync(process.env.PLAYWRIGHT_EXECUTABLE_PATH)) {
    return process.env.PLAYWRIGHT_EXECUTABLE_PATH;
  }
  try {
    const defaultBin = chromium.executablePath();
    if (defaultBin && fs.existsSync(defaultBin)) return undefined;
  } catch {
    // Fall back to preinstalled local Chromium/Chrome binaries below.
  }
  const candidates = [
    path.join(
      os.homedir(),
      'Library/Caches/ms-playwright/chromium-1255/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
    ),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ];
  return candidates.find((candidate) => fs.existsSync(candidate));
}

const localExecutablePath = resolveLocalBrowserExecutable();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4321',
    trace: 'on-first-retry',
    ...(localExecutablePath ? { launchOptions: { executablePath: localExecutablePath } } : {}),
  },
  webServer: {
    command: 'npm run preview -- --port 4321',
    url: 'http://localhost:4321',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
