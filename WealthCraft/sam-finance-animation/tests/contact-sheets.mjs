import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from '../../animation-repos/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const qc = join(root, 'qc');
await mkdir(qc, { recursive: true });
const chrome = process.env.CHROME_PATH ||
  `${process.env.HOME}/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell`;
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css' };
const server = http.createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path === '/') path = '/index.html';
    const file = normalize(join(root, path));
    if (!file.startsWith(root)) throw new Error('bad path');
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 900, height: 1250, deviceScaleFactor: 1 });
page.on('pageerror', e => console.error('PAGEERROR', e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'networkidle0' });
await page.waitForFunction(() => window.SamPreview);
const stage = await page.$('#sam-stage');

async function shot(item) {
  await page.evaluate(async item => {
    const P = window.SamPreview;
    if (item.scene) {
      P.selectScene(item.scene, false);
      P.timeline.pause();
      P.timeline.seek(P.timeline.duration() * (item.at ?? 0.68));
    } else if (item.hand) {
      const hands = await import('/src/sam-hands.js');
      const poses = await import('/src/sam-poses.js');
      const rig = await import('/src/sam-rig.js');
      const geo = await import('/src/sam-geometry.js');
      rig.resetSam(P.sam, { expression: 'happy' });
      geo.setState(P.sam.root, { x: 300, y: 250, sx: 1.18, sy: 1.18, opacity: 1 });
      const tl = geo.makeTimeline({ paused: true });
      poses.applyPose(tl, P.sam, 'celebrate', { at: 0, duration: 0.4 });
      tl.progress(1);
      hands.setHand(P.sam, 'right', item.hand, item.count || 3);
      hands.setHand(P.sam, 'left', item.hand, item.count || 3);
      if (item.hand === 'grip') {
        const props = await import('/src/sam-props.js');
        const inter = await import('/src/sam-interactions.js');
        inter.attachProp(P.sam, 'right', props.createProp('credit-card', {}), { scale: 0.5, y: -38 });
        inter.attachProp(P.sam, 'left', props.createProp('phone', {}), { scale: 0.42, y: -42 });
      }
    } else if (item.face) {
      const expr = await import('/src/sam-expressions.js');
      const poses = await import('/src/sam-poses.js');
      const rig = await import('/src/sam-rig.js');
      const geo = await import('/src/sam-geometry.js');
      rig.resetSam(P.sam, { expression: item.face });
      geo.setState(P.sam.root, { x: 250, y: 130, sx: 1.45, sy: 1.45, opacity: 1 });
      const tl = geo.makeTimeline({ paused: true });
      poses.applyPose(tl, P.sam, 'explain', { at: 0, duration: 0.4 });
      tl.progress(1);
      if (item.blink) { const b = expr.samBlink(P.sam, { paused: true }); b.seek(0.075); }
      if (item.wink) { const w = expr.samWink(P.sam, 'right', { paused: true }); w.seek(0.16); }
      if (item.glance) { const g = expr.samGlance(P.sam, item.glance, { paused: true }); g.progress(1); }
    }
  }, item);
  await new Promise(r => setTimeout(r, 60));
  const buf = await stage.screenshot({ type: 'png' });
  return 'data:image/png;base64,' + Buffer.from(buf).toString('base64');
}

async function sheet(name, items, cols = 4) {
  const images = [];
  for (const item of items) images.push({ label: item.label, src: await shot(item) });
  const cellW = 430, cellH = 575, rows = Math.ceil(items.length / cols);
  const sheetPage = await browser.newPage();
  await sheetPage.setViewport({ width: cols * cellW, height: rows * cellH, deviceScaleFactor: 1 });
  await sheetPage.setContent(`<body style="margin:0;background:#071426;font-family:Arial">
    <canvas id="c" width="${cols*cellW}" height="${rows*cellH}"></canvas>
    <script>
      const images = ${JSON.stringify(images)};
      const c = document.getElementById('c'), x = c.getContext('2d');
      let done = 0;
      images.forEach((item, i) => {
        const img = new Image();
        img.onload = () => {
          const cx = (i % ${cols}) * ${cellW}, cy = Math.floor(i / ${cols}) * ${cellH};
          x.drawImage(img, cx, cy, ${cellW}, ${cellH-38});
          x.fillStyle = '#0e2342'; x.fillRect(cx, cy + ${cellH-38}, ${cellW}, 38);
          x.fillStyle = '#e9b84c'; x.font = 'bold 20px Arial';
          x.fillText(item.label, cx + 12, cy + ${cellH-12});
          if (++done === images.length) document.title = 'DONE';
        };
        img.src = item.src;
      });
    </script></body>`);
  await sheetPage.waitForFunction(() => document.title === 'DONE');
  await sheetPage.screenshot({ path: join(qc, name), type: 'png' });
  await sheetPage.close();
  console.log('wrote qc/' + name);
}

const id = n => `SCENE_${String(n).padStart(3,'0')}`;
const ranges = [
  ['01-peeking',1,20],['02-movement',21,40],['03-poses',41,60],['04-gestures',61,90],
  ['05-expressions',91,110],['06-banking',111,130],['07-money',131,150],['08-devices',151,170],
  ['09-investing',171,190],['10-endings',191,200]
];
const names = await page.evaluate(() => Object.fromEntries(window.SamPreview.sceneData.map(d => [d.id, d.name])));
for (const [name, start, end] of ranges) {
  const picks = [0, 0.33, 0.66, 1].map(f => Math.round(start + (end - start) * f));
  await sheet(`${name}.png`, picks.map(n => ({ scene: id(n), label: `${id(n)} ${names[id(n)]}` })), 4);
}
await sheet('peek-sheet.png', [1,2,5,8,9,11,17,20].map(n => ({ scene: id(n), label: `${id(n)} ${names[id(n)]}` })), 4);
await sheet('walk-cycle-strip.png',
  [0.04,0.16,0.28,0.4,0.52,0.64,0.76,0.88].map((at,i) => ({ scene:'SCENE_021', at, label:`Walk frame ${i+1}` })), 4);
await sheet('hands-closeup.png',
  ['open','point','fist','thumbs-up','pinch','ok','grip','stop','wave','relaxed','thumbs-down']
    .map(hand => ({ hand, label: hand })).concat([{ hand:'count', count:4, label:'count 4' }]), 4);
await sheet('blink-eyes.png', [
  { face:'smiling', label:'eyes open' }, { face:'smiling', blink:true, label:'blink closed' },
  { face:'happy', wink:true, label:'wink' }, { face:'curious', glance:'left', label:'glance left' },
  { face:'curious', glance:'right', label:'glance right' }, { face:'thinking', glance:'up', label:'glance up' },
  { face:'shocked', label:'shocked' }, { face:'excited', label:'excited' },
  { face:'worried', label:'worried' }, { face:'confident', label:'confident' },
  { face:'relieved', label:'relieved' }, { face:'proud', label:'proud' }
], 4);

await browser.close();
server.close();
console.log('Contact sheets complete.');
