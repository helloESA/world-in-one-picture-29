// Render front-page.html to entry.png at exactly 1024x1024 using the
// Playwright-cached Chromium binary in headless screenshot mode.
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const chrome = join(process.env.HOME, '.cache/ms-playwright/chromium-1255/chrome-linux64/chrome');
const out = join(here, 'entry.png');
const url = pathToFileURL(join(here, 'front-page.html')).href;

execFileSync(chrome, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1024,1024',
  `--screenshot=${out}`,
  url,
], { stdio: 'inherit' });

console.log('rendered', out);
