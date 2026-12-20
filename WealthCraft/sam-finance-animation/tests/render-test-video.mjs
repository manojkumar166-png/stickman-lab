import http from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import puppeteer from '../../animation-repos/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const framesDir = join(root, 'qc', 'video-frames');
await rm(framesDir, { recursive: true, force: true });
await mkdir(framesDir, { recursive: true });
const chrome = process.env.CHROME_PATH ||
  `${process.env.HOME}/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell`;
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.webp':'image/webp' };
const server = http.createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path === '/') path = '/index.html';
    const file = path === '/logo.webp'
      ? join(root, '..', 'WEALTHCRAFT-LOGO.webp')
      : normalize(join(root, path));
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, protocolTimeout: 300000, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
page.on('pageerror', e => console.error('PAGEERROR', e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'load' });
await page.waitForFunction(() => window.SamPreview);
console.log('preview ready');
await page.evaluate(() => {
  document.body.style.background = 'linear-gradient(160deg,#102a4c,#071426)';
  document.querySelector('header').style.display = 'none';
  document.querySelector('aside').style.display = 'none';
  document.querySelector('footer').style.display = 'none';
  const main = document.querySelector('main');
  main.style.cssText = 'display:block;padding:0';
  const card = document.querySelector('.stage-card');
  card.style.cssText = 'background:transparent;border:0;box-shadow:none;padding:0;border-radius:0';
  document.querySelector('.transport').style.display = 'none';
  document.querySelector('progress').style.display = 'none';
  const stage = document.getElementById('sam-stage');
  stage.style.cssText = 'width:1080px;height:1350px;margin-top:285px;border-radius:0';
  const title = document.createElement('div');
  title.id = 'video-title';
  title.textContent = 'CODE SAM TEST — NOT FOR UPLOAD';
  title.style.cssText = 'position:fixed;top:72px;left:0;right:0;text-align:center;color:#e9b84c;font:800 44px Arial;letter-spacing:2px';
  document.body.appendChild(title);
  const caption = document.createElement('div');
  caption.id = 'video-caption';
  caption.style.cssText = 'position:fixed;bottom:92px;left:60px;right:60px;text-align:center;color:#fff;font:800 52px Arial;text-shadow:0 4px 18px #000';
  document.body.appendChild(caption);
});
await new Promise(r => setTimeout(r, 500));

const segments = [
  { scene: 'SCENE_021', seconds: 3, caption: 'Natural walk in, smile and wave' },
  { scene: 'SCENE_009', seconds: 2.5, caption: 'Peek in and explain beside the chart' },
  { scene: 'SCENE_068', seconds: 1.5, caption: 'Point at the peak' },
  { scene: 'SCENE_074', seconds: 2, caption: 'Count it clearly: one, two, three' },
  { scene: 'SCENE_113', seconds: 3, caption: 'Hold the card and swipe' },
  { custom: 'chart', seconds: 3, caption: 'Detailed chart — Sam removed, data full frame' },
  { scene: 'SCENE_150', seconds: 2.5, caption: 'Celebrate the savings target' },
  { scene: 'SCENE_061', seconds: 2.5, caption: 'Follow WealthCraft', logo: true }
];
const FPS = 30;
let frame = 0;
for (const seg of segments) {
  console.log('segment', seg.scene || seg.custom);
  const duration = await page.evaluate(async seg => {
    document.getElementById('video-caption').textContent = seg.caption;
    let logo = document.getElementById('video-logo');
    if (seg.logo && !logo) { logo = document.createElement('img'); logo.id='video-logo'; logo.src='/logo.webp';
      logo.style.cssText='position:fixed;top:120px;left:50%;transform:translateX(-50%);width:420px;filter:drop-shadow(0 12px 30px rgba(0,0,0,.45))';
      document.body.appendChild(logo); }
    if (logo) logo.style.display = seg.logo ? 'block' : 'none';
    document.getElementById('video-title').style.display = seg.logo ? 'none' : 'block';
    const P = window.SamPreview;
    if (seg.custom === 'chart') {
      const rig = await import('/src/sam-rig.js');
      const geo = await import('/src/sam-geometry.js');
      const anim = await import('/src/sam-animations.js');
      rig.resetSam(P.sam);
      geo.setState(P.sam.root, { opacity: 0 });
      const tl = geo.makeTimeline({ paused: true });
      const chart = anim.addProp(P.sam, 'chart', { layer: 'front', x: 540, y: 560, scale: 1.75, amount: '+24%', label: 'GROWTH' });
      const bars = anim.addProp(P.sam, 'bars', { layer: 'front', x: 540, y: 1010, scale: 1.35, label: 'COMPARE' });
      anim.propIn(tl, chart, { at: 0.05, style: 'rise', duration: 0.6 });
      anim.propIn(tl, bars, { at: 0.45, style: 'rise', duration: 0.6 });
      anim.propMotion(tl, chart, 'grow', { at: 1.0 });
      anim.burst(P.sam, tl, { at: 1.55, x: 820, y: 380 });
      tl.to({}, { duration: 0.6 }, 2.2);
      window.__videoTimeline = tl;
      return tl.duration();
    }
    P.selectScene(seg.scene, false);
    window.__videoTimeline = P.timeline;
    return P.timeline.duration();
  }, seg);
  const count = Math.round(seg.seconds * FPS);
  for (let i = 0; i < count; i++) {
    const t = duration * (count === 1 ? 1 : i / (count - 1));
    await page.evaluate(t => { window.__videoTimeline.seek(t); }, t);
    await page.screenshot({ path: join(framesDir, `frame-${String(frame).padStart(4,'0')}.jpg`), type: 'jpeg', quality: 88 });
    frame++;
  }
  console.log(seg.scene || seg.custom, count, 'frames');
}
await browser.close();
server.close();

const out = join(root, 'qc', 'sam-test-video.mp4');
execFileSync('ffmpeg', ['-y', '-framerate', String(FPS), '-i', join(framesDir, 'frame-%04d.jpg'),
  '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000',
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium',
  '-c:a', 'aac', '-shortest', '-movflags', '+faststart', out], { stdio: 'inherit' });
execFileSync('ffmpeg', ['-y', '-i', out, '-vf',
  "select='eq(n\\,30)+eq(n\\,105)+eq(n\\,180)+eq(n\\,240)+eq(n\\,330)+eq(n\\,420)+eq(n\\,510)+eq(n\\,575)',scale=360:640,tile=4x2",
  '-frames:v', '1', join(root, 'qc', 'sam-test-video-contact.png')], { stdio: 'inherit' });
console.log(`Rendered ${frame} frames -> ${out}`);
