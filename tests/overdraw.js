/* Overdraw survey: per frame, how many screens' worth of pixels the game
   paints on its main canvas (fills and pictures), and the biggest single
   layers. Phones pay for every pixel painted, so a high number means work
   for the graphics chip. node tests/overdraw.js [url] */
const { chromium } = require('playwright');
(async () => {
  const url = process.argv[2] || 'http://localhost:8899/index.html';
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 411, height: 891 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  await p.goto(url); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(1200);
  await p.evaluate(() => document.getElementById('btn-play').click()); await require('./charskip')(p); await p.waitForTimeout(1200);
  await p.evaluate(() => { ['catch-pop', 'friend-pop', 'warn-pop', 'screen-news'].forEach(id => { const e = document.getElementById(id); if (e) e.classList.add('hidden'); }); GG.UI.openPanels.slice().forEach(id => GG.UI.close(id)); });
  const res = await p.evaluate(async () => {
    const cv = document.getElementById('game'), g = cv.getContext('2d');
    const P = CanvasRenderingContext2D.prototype, keep = {};
    let area = 0, calls = 0, big = {};
    const scr = cv.width * cv.height;
    function add(w, h, what) {
      const m = g.getTransform(); const a = Math.abs(w * m.a * h * m.d);
      area += Math.min(a, scr * 1.2); calls++;
      if (a > scr * 0.25) { const k = what + ' ' + (new Error().stack.split('\n')[3] || '').trim().replace(/^at /, '').replace(/https?:\/\/[^/]+\//, '').slice(0, 70); big[k] = (big[k] || 0) + 1; }
    }
    ['fillRect', 'drawImage', 'fill'].forEach(k => {
      keep[k] = P[k];
      P[k] = function () {
        if (this === g) {
          if (k === 'fillRect') add(arguments[2], arguments[3], 'fillRect');
          else if (k === 'drawImage') { const n = arguments.length; const w = n >= 9 ? arguments[7] : n >= 5 ? arguments[3] : arguments[0].width; const h = n >= 9 ? arguments[8] : n >= 5 ? arguments[4] : arguments[0].height; add(w, h, 'drawImage'); }
          else calls++;
        }
        return keep[k].apply(this, arguments);
      };
    });
    const out = {};
    const spots = { garden: [GG.World.DOOR.x, GG.World.DOOR.y + 120], forest: null, beach: null };
    for (const [name, at] of [['home', [GG.World.DOOR.x, GG.World.DOOR.y + 120]], ['pond', [GG.World.pond.cx - 470, GG.World.pond.cy]]]) {
      GG.Player.x = at[0]; GG.Player.y = at[1];
      await new Promise(r => setTimeout(r, 1500));
      area = 0; calls = 0; big = {};
      let frames = 0; const t0 = performance.now();
      await new Promise(res => { function f() { frames++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else res(); } requestAnimationFrame(f); });
      out[name] = { screensPerFrame: +(area / scr / frames).toFixed(2), callsPerFrame: Math.round(calls / frames), big: Object.fromEntries(Object.entries(big).map(([k, v]) => [k, +(v / frames).toFixed(2)])) };
    }
    Object.keys(keep).forEach(k => { P[k] = keep[k]; });
    return out;
  });
  console.log(JSON.stringify(res, null, 1));
  await b.close();
})();
