/* Fuzz: a long, random play session looking for anything that throws.
   Random places, random times of day and weather, random taps on the
   garden and on whatever button is showing, every book and panel opened and
   closed, into the cottage and the lava tube and back out. Prints every
   distinct page error with the step that caused it.
   node tests/fuzz.js [url] [steps] [seed] */
const { chromium } = require('playwright');
(async () => {
  const url = process.argv[2] || 'http://localhost:8899/index.html';
  const STEPS = +(process.argv[3] || 400);
  let seed = +(process.argv[4] || 1);
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 412, height: 860 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  const errs = new Map(); let step = 0, what = '';
  p.on('pageerror', e => { const k = e.message; if (!errs.has(k)) errs.set(k, { n: 0, first: step + ' ' + what, stack: (e.stack || '').split('\n').slice(0, 4).join(' | ') }); errs.get(k).n++; });
  p.on('console', m => { if (m.type() === 'error') { const k = 'CONSOLE ' + m.text(); if (!errs.has(k)) errs.set(k, { n: 0, first: step + ' ' + what }); errs.get(k).n++; } });
  await p.goto(url); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(1000);
  await p.evaluate(() => document.getElementById('btn-play').click()); await require('./charskip')(p); await p.waitForTimeout(1000);
  /* plenty of sparkles and some finds, so the shop and tanks have things in them */
  await p.evaluate(() => { GG.Save.data.sparkles = 50000; GG.BUGS.slice(0, 40).forEach(b => GG.Save.addCatch(b.id)); GG.Save.save(); });
  const ACTIONS = ['tap', 'tap', 'tap', 'button', 'button', 'teleport', 'time', 'panel', 'scene', 'walk', 'act', 'act'];
  for (step = 0; step < STEPS; step++) {
    const a = ACTIONS[Math.floor(rnd() * ACTIONS.length)];
    what = a;
    try {
      if (a === 'tap') {
        await p.touchscreen.tap(20 + rnd() * 372, 80 + rnd() * 700);
      } else if (a === 'button') {
        /* whatever is showing: the big round buttons, or any button on an open panel */
        const ids = await p.evaluate(() => [...document.querySelectorAll('button')].filter(e => e.offsetParent && !e.disabled &&
          !/reset|guest-start|set-reset|reset-yes|btn-update|menu-endguest/.test(e.id)).map((e, i) => { e.dataset.fz = i; return i; }));
        if (ids.length) {
          const k = ids[Math.floor(rnd() * ids.length)];
          what = 'button ' + await p.evaluate(k => { const e = document.querySelector('[data-fz="' + k + '"]'); return (e.id || e.className || e.textContent).toString().slice(0, 30); }, k);
          await p.evaluate(k => { const e = document.querySelector('[data-fz="' + k + '"]'); if (e) e.click(); }, k);
        }
      } else if (a === 'teleport') {
        await p.evaluate(r => {
          const W = GG.World, P = GG.Player;
          if (GG.scene && GG.scene !== 'world') return;
          for (let i = 0; i < 40; i++) {
            const x = 100 + r[0] * (W.W - 200) * ((i + 1) / 40 + 0.5) % (W.W - 200), y = 100 + r[1] * (W.H - 200) * ((i + 1) / 40 + 0.5) % (W.H - 200);
            if (!W.blocked(x, y, 12) && !W.isWater(x, y)) { P.x = x; P.y = y; return; }
          }
        }, [rnd(), rnd()]);
      } else if (a === 'time') {
        await p.evaluate(r => { GG.Time.minutes = Math.floor(r[0] * 1440); GG.Time.rain = r[1] < 0.25; }, [rnd(), rnd()]);
      } else if (a === 'panel') {
        await p.evaluate(r => {
          GG.UI.openPanels.slice().forEach(id => GG.UI.close(id));
          const opens = [() => GG.Book.open(), () => GG.Shop && GG.Shop.open(), () => GG.Terrarium && GG.Terrarium.open && GG.Terrarium.open(),
            () => GG.UI.open('screen-menu'), () => GG.UI.open('screen-settings'), () => GG.UI.open('screen-help'),
            () => GG.CharSelect && GG.CharSelect.open()];
          opens[Math.floor(r * opens.length)]();
        }, rnd());
      } else if (a === 'scene') {
        await p.evaluate(r => {
          GG.UI.openPanels.slice().forEach(id => GG.UI.close(id));
          if (GG.debugSetScene) GG.debugSetScene(['world', 'house', 'cave', 'world'][Math.floor(r * 4)]);
        }, rnd());
      } else if (a === 'walk') {
        await p.evaluate(r => { GG.Input.keys = {}; GG.Input.keys[['w', 'a', 's', 'd'][Math.floor(r * 4)]] = true; }, rnd());
        await p.waitForTimeout(300 + rnd() * 600);
        await p.evaluate(() => { GG.Input.keys = {}; });
      } else if (a === 'act') {
        /* stand by one of the v1.25+ things and press its button */
        await p.evaluate(r => {
          if (GG.scene && GG.scene !== 'world') return;
          GG.UI.openPanels.slice().forEach(id => GG.UI.close(id));
          const names = ['Beds', 'MothSheet', 'Under', 'Hotel', 'Dip', 'Tracks', 'Rocks'];
          const M = GG[names[Math.floor(r[0] * names.length)]], W = GG.World, P = GG.Player;
          if (!M) return;
          if (M.ensure) M.ensure();
          let c = null;
          if (M === GG.Beds) c = { x: W.DOOR.x, y: W.DOOR.y + 60 };
          else if (M.prop) c = M.prop(); else if (M.deck) c = M.deck();
          else if (M === GG.Under) { const l = W.props.filter(q => q._kind); c = l[Math.floor(r[1] * l.length)]; }
          else if (M.list) { const l = M.list(); c = l[Math.floor(r[1] * l.length)]; }
          if (!c) return;
          for (let dy = -90; dy <= 90; dy += 4) for (let dx = -130; dx <= 130; dx += 4) {
            P.x = c.x + dx; P.y = c.y + dy;
            const s = M.near(P); if (s) { M.act(s); return; }
          }
        }, [rnd(), rnd()]);
      }
    } catch (e) { /* a navigation or a closed element; carry on */ }
    await p.waitForTimeout(80 + rnd() * 250);
  }
  if (!errs.size) console.log('NO ERRORS in ' + STEPS + ' steps');
  for (const [k, v] of errs) console.log('x' + v.n + '  first at step ' + v.first + '\n   ' + k + (v.stack ? '\n   ' + v.stack : ''));
  await b.close();
})();
