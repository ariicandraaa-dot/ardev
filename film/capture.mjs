import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const URL = process.env.PAGE_URL || 'http://localhost:3000';
const OUT = path.resolve('captured');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PAD = 28;
const VIEW_W = 1440;
const SCALE = 2;

await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(path.join(OUT, 'layers'), { recursive: true });

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'],
});

const context = await browser.newContext({
  viewport: { width: VIEW_W, height: 960 },
  deviceScaleFactor: SCALE,
});
const page = await context.newPage();

console.log(`Opening ${URL}...`);
await page.goto(URL, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

// Scroll slowly to the bottom so lazy images load and IntersectionObserver reveals complete
const totalH = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y <= totalH; y += 380) {
  await page.evaluate((pos) => window.scrollTo(0, pos), y);
  await page.waitForTimeout(160);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(350);

// Ensure all reveals are settled, disable floating cursor/FAB/to-top during capture
await page.addStyleTag({
  content: `
    .reveal { opacity: 1 !important; translate: 0 0 !important; transition: none !important; }
    .fill { animation: none !important; }
    #cursor-dot, #cursor-ring, .to-top, .wa { display: none !important; }
    .nav { position: relative !important; }
    * { transition: none !important; animation: none !important; }
  `,
});

// Mark lifting layers with data-layer and assign logical roles
const meta = await page.evaluate(() => {
  const assign = (selector, rolePrefix, group) => {
    const els = [...document.querySelectorAll(selector)];
    els.forEach((el, idx) => {
      if (!el.hasAttribute('data-layer')) {
        el.setAttribute('data-layer', `${rolePrefix}-${idx}`);
        el.setAttribute('data-layer-group', group);
      }
    });
  };

  assign('.hero-cta .btn', 'hero-btn', 'hero-btn');
  assign('.hero-showcase .shot', 'hero-photo', 'hero-photo');
  assign('.poster-list li', 'hero-chip', 'hero-chip');
  assign('.bento-card:first-child .bento-inner-card', 'bento-skills', 'section2-photo');
  assign('.bento-card:last-child .milestone-card', 'milestone', 'section2-chip');
  assign('#services .card', 'service', 'card');
  assign('#projects .project-card', 'project', 'photo-card');
  assign('#experience .timeline li', 'exp', 'testimonial');
  assign('#experience .terminal-card', 'terminal', 'card');
  assign('#blog .post-list', 'blog-list', 'card');
  assign('#faq details', 'faq', 'card');
  assign('#contact .contact-box', 'contact', 'card');

  const docRect = document.documentElement.getBoundingClientRect();
  const heroWrap = document.querySelector('.hero-wrap')?.getBoundingClientRect();
  const footer = document.querySelector('footer')?.getBoundingClientRect();
  const heroBtn = document.querySelector('.hero-cta .btn')?.getBoundingClientRect();

  const layers = [...document.querySelectorAll('[data-layer]')].map((el, i) => {
    const r = el.getBoundingClientRect();
    return {
      id: el.getAttribute('data-layer'),
      group: el.getAttribute('data-layer-group'),
      index: i,
      x: r.left + window.scrollX,
      y: r.top + window.scrollY,
      w: r.width,
      h: r.height,
    };
  });

  return {
    pageW: Math.round(document.documentElement.scrollWidth),
    pageH: Math.round(document.documentElement.scrollHeight),
    heroBottom: heroWrap ? Math.round(heroWrap.bottom + window.scrollY) : 920,
    footerTop: footer ? Math.round(footer.top + window.scrollY) : Math.round(document.documentElement.scrollHeight - 100),
    heroBtn: heroBtn ? { x: heroBtn.left + window.scrollX, y: heroBtn.top + window.scrollY, w: heroBtn.width, h: heroBtn.height } : null,
    docH: Math.round(docRect.height),
    layers,
  };
});

// Capture hero-only clean card (for the end card!)
const heroCardH = Math.min(meta.heroBottom, 860);
await page.screenshot({
  path: path.join(OUT, 'hero-card.png'),
  clip: { x: 0, y: 0, width: VIEW_W, height: heroCardH },
  animations: 'disabled',
});

// Capture full page WITH everything visible (convenient reference)
await page.screenshot({
  path: path.join(OUT, 'full-page.png'),
  fullPage: true,
  animations: 'disabled',
});

// Hide all data-layer elements and capture the base floor page
await page.evaluate(() => {
  document.querySelectorAll('[data-layer]').forEach((el) => {
    el.style.visibility = 'hidden';
  });
});
await page.screenshot({
  path: path.join(OUT, 'base.png'),
  fullPage: true,
  animations: 'disabled',
});

// Also capture crisp isolated PNGs for each lifting layer with 28px padding on transparent background
const savedLayers = [];
for (const layer of meta.layers) {
  await page.evaluate((id) => {
    document.querySelectorAll('[data-layer]').forEach((el) => {
      el.style.visibility = el.getAttribute('data-layer') === id ? 'visible' : 'hidden';
    });
    // Temporarily make body & ancestors transparent so only this element shows
    document.documentElement.style.background = 'transparent';
    document.body.style.background = 'transparent';
    document.querySelectorAll('main, section, .hero-wrap, .bento-card, .bento-visual, .showcase-body, .hero-showcase, .poster-side, .post-list, .exp-grid, .contact-box').forEach((anc) => {
      anc.dataset.origBg = anc.style.background;
      anc.dataset.origBorder = anc.style.borderColor;
      anc.dataset.origShadow = anc.style.boxShadow;
      if (!anc.hasAttribute('data-layer') || anc.getAttribute('data-layer') !== id) {
        anc.style.background = 'transparent';
        anc.style.borderColor = 'transparent';
        anc.style.boxShadow = 'none';
      }
    });
  }, layer.id);

  // Scroll element into view if tall/low
  const clipX = Math.max(0, Math.floor(layer.x - PAD));
  const clipY = Math.max(0, Math.floor(layer.y - PAD));
  const clipW = Math.min(meta.pageW - clipX, Math.ceil(layer.w + PAD * 2));
  const clipH = Math.min(meta.pageH - clipY, Math.ceil(layer.h + PAD * 2));

  if (clipW <= 0 || clipH <= 0) continue;

  const file = `layers/${layer.id}.png`;
  await page.screenshot({
    path: path.join(OUT, file),
    fullPage: true,
    clip: { x: clipX, y: clipY, width: clipW, height: clipH },
    omitBackground: true,
    animations: 'disabled',
  });

  savedLayers.push({
    ...layer,
    file,
    clipX,
    clipY,
    clipW,
    clipH,
    padLeft: layer.x - clipX,
    padTop: layer.y - clipY,
  });

  // Restore ancestor styles
  await page.evaluate(() => {
    document.querySelectorAll('[data-orig-bg]').forEach((anc) => {
      anc.style.background = anc.dataset.origBg;
      anc.style.borderColor = anc.dataset.origBorder;
      anc.style.boxShadow = anc.dataset.origShadow;
      delete anc.dataset.origBg;
      delete anc.dataset.origBorder;
      delete anc.dataset.origShadow;
    });
  });
}

// Rasterize SVG logo into a crisp high-res PNG tile (256x256)
const logoSvg = await fs.readFile(path.resolve('assets/logo.svg'), 'utf8');
const logoPage = await context.newPage();
await logoPage.setViewportSize({ width: 256, height: 256 });
await logoPage.setContent(`<html><body style="margin:0;background:transparent;display:grid;place-items:center;width:256px;height:256px">${logoSvg.replace('<svg ', '<svg width="256" height="256" ')}</body></html>`);
await logoPage.screenshot({ path: path.join(OUT, 'logo-tile.png'), omitBackground: true });
await logoPage.close();

await fs.writeFile(
  path.join(OUT, 'layers.json'),
  JSON.stringify(
    {
      url: URL,
      pageW: meta.pageW,
      pageH: meta.pageH,
      heroBottom: meta.heroBottom,
      heroCardH,
      footerTop: meta.footerTop,
      heroBtn: meta.heroBtn,
      scale: SCALE,
      pad: PAD,
      layers: savedLayers,
    },
    null,
    2
  )
);

await browser.close();
console.log(`Captured ${savedLayers.length} layers, page ${meta.pageW}x${meta.pageH} -> ${OUT}`);
