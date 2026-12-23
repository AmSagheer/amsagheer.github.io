// Prints /cv/ to public/Abdullah-Sagheer-CV.pdf, so the page and PDF always match.
// Needs Playwright, and `npm run preview` running in another terminal.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(process.argv[2] ?? 'http://localhost:4321/cv/', { waitUntil: 'networkidle' });
await page.pdf({ path: 'public/Abdullah-Sagheer-CV.pdf', preferCSSPageSize: true, tagged: true });
await browser.close();
