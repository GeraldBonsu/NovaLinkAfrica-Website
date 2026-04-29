import puppeteer from 'puppeteer-core';
import { writeFileSync, mkdirSync, readdirSync, existsSync } from 'fs';
import { join } from 'path';

const url    = process.argv[2] || 'http://localhost:3000';
const label  = process.argv[3] || '';
const outDir = 'C:\\Users\\gappa\\OneDrive\\Desktop\\Website Building\\temporary screenshots';

mkdirSync(outDir, { recursive: true });

const existing = existsSync(outDir) ? readdirSync(outDir).filter(f => f.endsWith('.png')) : [];
const nums  = existing.map(f => parseInt(f.match(/^screenshot-(\d+)/)?.[1] || '0')).filter(n => !isNaN(n));
const next  = nums.length > 0 ? Math.max(...nums) + 1 : 1;
const fname = label ? `screenshot-${next}-${label}.png` : `screenshot-${next}.png`;

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--window-size=1440,900'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
await new Promise(r => setTimeout(r, 4000));

const outPath = join(outDir, fname);
await page.screenshot({ path: outPath });
await browser.close();

console.log(outPath);
