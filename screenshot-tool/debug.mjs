import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
});

const page = await browser.newPage();
const errors = [];
const netFailed = [];

page.on('console', msg => {
  if (msg.type() === 'error') errors.push(msg.text());
});
page.on('requestfailed', req => netFailed.push(req.url() + ' — ' + req.failure().errorText));

await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.goto('http://127.0.0.1:3002/Novalink/Novalink%20OS%20v2.html', { waitUntil: 'networkidle2', timeout: 30000 });
await new Promise(r => setTimeout(r, 3000));

console.log('=== ERRORS ===');
errors.forEach(e => console.log(e));
console.log('=== FAILED REQUESTS ===');
netFailed.forEach(f => console.log(f));

const rootHtml = await page.$eval('#root', el => el.innerHTML.slice(0, 200)).catch(() => 'NOT FOUND');
console.log('=== ROOT HTML ===', rootHtml);

await browser.close();
