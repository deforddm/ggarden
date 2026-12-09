/* Perf survey: how long the game's own code takes per frame at the busiest
   spot of every place, on a phone-sized screen with the CPU slowed 4x (a
   mid-range phone). Not a pass/fail suite - it prints a table, worst first.
   node tests/perfsurvey.js [url] [throttle] */
const { chromium } = require('playwright');
(async () => {
  const url = process.argv[2] || 'http://localhost:8899/index.html';
  const rate = +(process.argv[3] || 4);
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 411, height: 891 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
  await ctx.addInitScript(() => {
    /* time every animation-frame callback the game runs */
    const raf = window.requestAnimationFrame.bind(window);
    window.__js = [];
    window.requestAnimationFrame = cb => raf(t => { const a = performance.now(); cb(t); window.__js.push(performance.now() - a); });
  });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(url);
  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(1200);
  await p.evaluate(() => document.getElementById('btn-play').click()); await require('./charskip')(p); await p.waitForTimeout(1200);
  await p.evaluate(() => { ['catch-pop', 'friend-pop', 'warn-pop', 'screen-news'].forEach(id => { const e = document.getElementById(id); if (e) e.classList.add('hidden'); }); GG.UI.openPanels.slice().forEach(id => GG.UI.close(id)); });
  const spots = await p.evaluate(() => {
    const W = GG.World, cells = {};
    W.props.forEach(q => { const bm = W.biomeAt(q.x, q.y); const k = bm + '|' + Math.floor(q.x / 400) + '|' + Math.floor(q.y / 400); cells[k] = (cells[k] || 0) + 1; });
    const best = {};
    for (const k in cells) { const [bm, cx, cy] = k.split('|'); if (!best[bm] || cells[k] > best[bm].n) best[bm] = { n: cells[k], x: cx * 400 + 200, y: cy * 400 + 200 }; }
    return best;
  });
  const cdp = await ctx.newCDPSession(p);
  const rows = [];
  for (const bm of Object.keys(spots)) {
    const s = spots[bm];
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    await p.evaluate(([x, y]) => {
      const W = GG.World, P = GG.Player;
      /* stand on a free spot near the middle of it */
      for (let r = 0; r < 200; r += 8) for (let a = 0; a < 6.3; a += 0.5) {
        const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
        if (!W.blocked(px, py, 12) && !W.isWater(px, py)) { P.x = px; P.y = py; return; }
      }
      P.x = x; P.y = y;
    }, [s.x, s.y]);
    await p.waitForTimeout(1500);   // let the ground and pictures get made
    await cdp.send('Emulation.setCPUThrottlingRate', { rate });
    await p.evaluate(() => { window.__js.length = 0; });
    await p.waitForTimeout(2500);
    const st = await p.evaluate(() => {
      const a = window.__js.slice(5).filter(x => x > 0.5).sort((x, y) => x - y);
      if (!a.length) return null;
      return { n: a.length, med: a[a.length >> 1], p90: a[Math.floor(a.length * 0.9)], max: a[a.length - 1] };
    });
    if (st) rows.push({ bm, props: s.n, ...st });
  }
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  rows.sort((a, b) => b.med - a.med);
  console.log('place            props  frames  median  p90    max   (ms of game code per frame, CPU /' + rate + ')');
  rows.forEach(r => console.log(r.bm.padEnd(16), String(r.props).padStart(5), String(r.n).padStart(7), r.med.toFixed(1).padStart(7), r.p90.toFixed(1).padStart(6), r.max.toFixed(0).padStart(6)));
  if (errs.length) console.log('ERRORS', errs.join('\n'));
  await b.close();
})();
