/* v1.33.2: looking under a stone. Guin found a European ground beetle and a
   centipede under a small riverbank stone and they came up in a heap, the
   centipede sprawled across both the beetle and her. Now the finds sit side
   by side on the far side of the stone, keep off her feet, amble rather than
   dash, and the long ones are drawn a little smaller. */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 411, height: 891 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(process.argv[2] || 'http://localhost:8899/index.html'); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(1200);
  await p.evaluate(() => document.getElementById('btn-play').click()); await require('./charskip')(p); await p.waitForTimeout(1200);
  const r = []; const ok = (n, v) => r.push((v ? 'PASS ' : 'FAIL ') + n);
  const res = await p.evaluate(async () => {
    ['catch-pop', 'friend-pop', 'warn-pop', 'screen-news'].forEach(id => { const e = document.getElementById(id); if (e) e.classList.add('hidden'); });
    GG.Critters.spawnNear = () => false; GG.Critters.clear();
    const U = GG.Under; U.ensure();
    const stones = GG.World.props.filter(q => q._kind === 'stone' && q._place === 'riverbank').sort((a, b) => a.r - b.r);
    const s = stones[0];
    const P = GG.Player; P.x = s.x + 30; P.y = s.y + 25;
    await new Promise(r => setTimeout(r, 400));
    const realPick = GG.Critters.pickWeighted, rr = Math.random; let k = 0;
    GG.Critters.pickWeighted = () => [GG.BUG_BY_ID.ground_beetle, GG.BUG_BY_ID.centipede][k++ % 2];
    Math.random = () => 0.5;   // two finds
    U.act(s);
    await new Promise(r => setTimeout(r, 800));
    Math.random = rr; GG.Critters.pickWeighted = realPick;
    let closest = 1e9, toHer = 1e9, fastest = 0;
    for (let i = 0; i < 40; i++) {
      await new Promise(r => setTimeout(r, 75));
      const v = GG.Critters.list.filter(q => q.underHome);
      if (v.length === 2) closest = Math.min(closest, Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y));
      v.forEach(q => { toHer = Math.min(toHer, Math.hypot(q.x - P.x, q.y - P.y)); fastest = Math.max(fastest, Math.hypot(q.vx, q.vy)); });
    }
    const v = GG.Critters.list.filter(q => q.underHome);
    return { n: v.length, ids: v.map(q => q.def.id), closest: Math.round(closest), toHer: Math.round(toHer), fastest: Math.round(fastest),
      cent: (v.find(q => q.def.id === 'centipede') || {}).ss, beetle: (v.find(q => q.def.id === 'ground_beetle') || {}).ss, r: s.r };
  });
  ok('a small stone (r ' + Math.round(res.r) + ') turns up both finds ' + JSON.stringify(res.ids), res.n === 2);
  ok('they never pile on top of each other (closest ' + res.closest + ')', res.closest >= 14);
  ok('they keep off her feet (closest ' + res.toHer + ')', res.toHer >= 20);
  ok('they amble (fastest ' + res.fastest + ')', res.fastest <= 40);
  ok('the centipede is drawn smaller than out in the open (' + res.cent + ', beetle ' + res.beetle + ')', res.cent < 0.8 && res.beetle >= 0.9);
  r.forEach(l => console.log(l));
  if (errs.length) console.log(errs.join('\n'));
  console.log(r.every(l => l.startsWith('PASS')) && !errs.length ? 'ALL PASS' : 'SOME FAILED');
  await b.close();
})();
