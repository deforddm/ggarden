/* Startup timing on a phone-like CPU (4x slower): page load to the title
   screen, and Play to the first drawn frame of the garden.
   node tests/startup.js [url] */
const { chromium } = require('playwright');
(async () => {
  const url = process.argv[2] || 'http://localhost:8899/index.html';
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 411, height: 891 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  await p.goto(url); await p.evaluate(() => localStorage.clear());
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const t0 = Date.now();
  await p.reload({ waitUntil: 'load' });
  const load = Date.now() - t0;
  const marks = await p.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    return { dcl: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd) };
  });
  await p.waitForFunction(() => window.GG && GG.World && GG.World.props && GG.World.props.length > 0, null, { timeout: 60000 });
  const worldReady = Date.now() - t0;
  const t1 = Date.now();
  await p.evaluate(() => document.getElementById('btn-play').click());
  await require('./charskip')(p);
  await p.waitForFunction(() => document.getElementById('screen-title').classList.contains('hidden'), null, { timeout: 60000 });
  const play = Date.now() - t1;
  console.log(JSON.stringify({ reloadToLoadMs: load, domContentLoaded: marks.dcl, loadEvent: marks.load, worldBuiltMs: worldReady, playToGardenMs: play }));
  const prof = await p.evaluate(() => GG.bootTimes || null);
  if (prof) console.log('boot times', JSON.stringify(prof));
  await b.close();
})();
