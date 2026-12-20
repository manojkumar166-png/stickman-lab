import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from '../../animation-repos/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const chrome = process.env.CHROME_PATH ||
  `${process.env.HOME}/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell`;
const types = { '.html':'text/html', '.js':'text/javascript', '.mjs':'text/javascript', '.css':'text/css', '.json':'application/json', '.md':'text/plain' };
const server = http.createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path === '/') path = '/index.html';
    const file = normalize(join(root, path));
    if (!file.startsWith(root)) throw new Error('bad path');
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
const browserErrors = [];
page.on('pageerror', e => browserErrors.push(`pageerror: ${e.message}`));
page.on('console', msg => { if (msg.type() === 'error') browserErrors.push(`console: ${msg.text()}`); });
await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle0' });
await page.waitForFunction(() => window.SamPreview);

const report = await page.evaluate(() => window.SamPreview.validateAll());
// Exercise the real preview controls too.
await page.select('#sceneSelect', 'SCENE_061');
await page.click('#playBtn');
await new Promise(r => setTimeout(r, 350));
await page.click('#pauseBtn');
const paused = await page.evaluate(() => window.SamPreview.timeline.paused());
await page.click('#resumeBtn');
await new Promise(r => setTimeout(r, 200));
await page.click('#resetBtn');
const controls = { paused, scene: await page.evaluate(() => window.SamPreview.current.id) };
await browser.close();
server.close();

const errors = [...report.errors, ...browserErrors];
if (!controls.paused) errors.push('Pause control did not pause the timeline.');
const final = { ...report, valid: errors.length === 0, errors, controls, generatedAt: new Date().toISOString() };
await writeFile(join(root, 'SCENE_REGISTRY_REPORT.json'), JSON.stringify(final, null, 2) + '\n');
await writeFile(join(root, 'SCENE_REGISTRY_REPORT.md'),
`# Sam Scene Registry Report\n\n- Implemented: ${final.implemented}/${final.total}\n- Tested (create, seek, geometry/hand/prop checks, reset): ${final.tested}/${final.total}\n- Preview controls exercised: play, pause (${controls.paused ? 'paused' : 'FAILED'}), resume, reset\n- Browser errors: ${browserErrors.length}\n- Result: ${final.valid ? 'PASS' : 'FAIL'}\n${errors.length ? '\n## Errors\n\n' + errors.map(e => `- ${e}`).join('\n') + '\n' : ''}`);
console.log(`Implemented ${final.implemented}/${final.total}; tested ${final.tested}/${final.total}; errors ${errors.length}`);
if (errors.length) { console.error(errors.slice(0, 40).join('\n')); process.exit(1); }
console.log('PASS — all 200 Sam scenes validated.');
