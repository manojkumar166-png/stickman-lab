import http from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import puppeteer from '../../animation-repos/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const preview = process.argv.includes('--preview');
const framesDir = join(root, 'qc', preview ? 'video-v3-preview' : 'video-v3-frames');
await rm(framesDir, { recursive: true, force: true });
await mkdir(framesDir, { recursive: true });
const chrome = process.env.CHROME_PATH ||
  `${process.env.HOME}/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell`;
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.webp':'image/webp' };
const server = http.createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = path === '/logo.webp'
      ? join(root, '..', 'WEALTHCRAFT-LOGO.webp')
      : normalize(join(root, path));
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
page.on('pageerror', e => console.error('PAGEERROR', e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/tests/test-video-v3.html`, { waitUntil: 'load' });
await page.waitForFunction(() => window.__ready);
const duration = await page.evaluate(() => window.__tl.duration());
console.log('timeline duration', duration);

if (preview) {
  const times = [0.35, 0.75, 1.15, 1.55, 1.9, 2.15, 3.35, 4.2, 6.7, 7.55, 9.85, 10.25, 10.65, 13.3, 16.9, 17.35, 17.7, 17.9, 18.25, 19.6];
  for (let i = 0; i < times.length; i++) {
    console.log('seek',times[i]); await page.evaluate(t => { window.__tl.seek(t, false); }, times[i]); console.log('shot',times[i]);
    await page.screenshot({ path: join(framesDir, `p${String(i).padStart(2,'0')}.png`), captureBeyondViewport:false });
    console.log('preview', i, times[i]);
  }
  await browser.close(); server.close();
  execFileSync('ffmpeg', ['-y','-framerate','1','-i',join(framesDir,'p%02d.png'),
    '-vf','scale=270:480,tile=5x4','-frames:v','1',join(root,'qc','sam-test-video-v3-preview-contact.png')], { stdio:'inherit' });
  console.log('preview contact done');
} else {
  const FPS = 30, total = Math.round(20 * FPS);
  for (let i = 0; i < total; i++) {
    const t = Math.min(duration, i / FPS);
    await page.evaluate(t => { window.__tl.seek(t, false); }, t);
    await page.screenshot({ path: join(framesDir, `frame-${String(i).padStart(4,'0')}.jpg`), type:'jpeg', quality:90, captureBeyondViewport:false });
    if (i % 60 === 0) console.log('frame', i, '/', total);
  }
  await browser.close(); server.close();
  const out = join(root, 'qc', 'sam-test-video-v3-motion-graphics.mp4');
  execFileSync('ffmpeg', ['-y','-framerate',String(FPS),'-i',join(framesDir,'frame-%04d.jpg'),
    '-f','lavfi','-i','anullsrc=channel_layout=stereo:sample_rate=48000',
    '-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','medium',
    '-c:a','aac','-shortest','-movflags','+faststart', out], { stdio:'inherit' });
  execFileSync('ffmpeg', ['-y','-i',out,'-vf',
    "select='eq(n\\,36)+eq(n\\,87)+eq(n\\,156)+eq(n\\,195)+eq(n\\,249)+eq(n\\,291)+eq(n\\,351)+eq(n\\,387)+eq(n\\,450)+eq(n\\,489)+eq(n\\,546)+eq(n\\,585)',scale=360:640,tile=4x3",
    '-frames:v','1',join(root,'qc','sam-test-video-v3-contact.png')], { stdio:'inherit' });
  console.log('rendered', out);
}
