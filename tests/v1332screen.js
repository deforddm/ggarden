/* v1.33.2: back from the background. Guin's phone wiped the game's drawing
   while she was away; the drawing came back without its zoom and the garden
   was drawn small in the top corner with dark all round it. Also a long
   prompt (tracks already worked out) ran off both sides of the screen. */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 411, height: 891 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(process.argv[2] || 'http://localhost:8899/index.html');
  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(1200);
  await p.evaluate(() => document.getElementById('btn-play').click()); await require('./charskip')(p); await p.waitForTimeout(1500);
  await p.evaluate(() => ['catch-pop', 'friend-pop', 'warn-pop', 'screen-news'].forEach(id => { const e = document.getElementById(id); if (e) e.classList.add('hidden'); }));
  const r = []; const ok = (n, v) => r.push((v ? 'PASS ' : 'FAIL ') + n);
  /* how much of the bottom right quarter of the screen is the dark page colour */
  const dark = () => p.evaluate(() => {
    const c = document.getElementById('game'), g = c.getContext('2d');
    const d = g.getImageData(Math.floor(c.width * 0.6), Math.floor(c.height * 0.6), 40, 40).data;
    let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 10) n++;
    return n / (d.length / 4);
  });
  const zoom = () => p.evaluate(() => { const c = document.getElementById('game'); return Math.abs(c.getContext('2d').getTransform().a - Math.min(devicePixelRatio, 2) * GG.view.zoom) < 0.001; });
  ok('the garden fills the screen to begin with', (await dark()) < 0.05 && await zoom());

  /* the drawing is wiped and comes back (the restored event fires) */
  await p.evaluate(() => { const c = document.getElementById('game'); c.getContext('2d').reset(); c.dispatchEvent(new Event('contextrestored')); });
  await p.waitForTimeout(400);
  ok('after the drawing is wiped and restored, the zoom is back', await zoom());
  ok('and the garden fills the screen again', (await dark()) < 0.05);

  /* wiped with no event at all: the half-second check mends it */
  await p.evaluate(() => { document.getElementById('game').getContext('2d').reset(); });
  await p.waitForTimeout(900);
  ok('wiped with no warning: mended within a second', await zoom() && (await dark()) < 0.05);

  /* back from the background */
  await p.evaluate(() => { document.getElementById('game').getContext('2d').reset(); document.dispatchEvent(new Event('visibilitychange')); });
  await p.waitForTimeout(300);
  ok('coming back to the game sets the zoom afresh', await zoom());

  /* the long tracks line stays on the screen */
  const pr = await p.evaluate(async () => {
    GG.UI.prompt('You worked these out today: Chicken tracks. Fresh ones tomorrow');
    await new Promise(r => setTimeout(r, 300));
    const b = document.getElementById('prompt').getBoundingClientRect();
    return { l: Math.round(b.left), r: Math.round(b.right), w: innerWidth, h: Math.round(b.height) };
  });
  await p.screenshot({ path: process.argv[3] || '/tmp/claude-0/s/994663663748/scratchpad/exp/v1332.png' });
  ok('a long prompt stays inside the screen (' + pr.l + '..' + pr.r + ' of ' + pr.w + ', ' + pr.h + 'px tall)', pr.l >= 0 && pr.r <= pr.w);
  r.forEach(l => console.log(l));
  if (errs.length) console.log(errs.join('\n'));
  console.log(r.every(l => l.startsWith('PASS')) && !errs.length ? 'ALL PASS' : 'SOME FAILED');
  await b.close();
})();
