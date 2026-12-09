/* v1.33.3: a smoke test for everything added in v1.25 - v1.33, which shipped
   without suites of their own: the garden beds, the moth sheet, logs and
   stones, the bee hotel, pond dipping, animal tracks and the rock kit. For
   each one she is stood where its button appears, the button is pressed, and
   the test checks that something happens (a card opens or she is told
   something) with no page errors. Also: the Compendium's seven books each
   open. */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 412, height: 860 }, hasTouch: true, deviceScaleFactor: 1 });
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE: ' + m.text()); });
  await p.goto(process.argv[2] || 'http://localhost:8899/index.html');
  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(800);
  await p.evaluate(() => document.getElementById('btn-play').click()); await require('./charskip')(p); await p.waitForTimeout(1000);
  const r = []; const ok = (n, v) => r.push((v ? 'PASS ' : 'FAIL ') + n);
  await p.evaluate(() => {
    ['catch-pop', 'friend-pop', 'warn-pop'].forEach(id => { const e = document.getElementById(id); if (e) e.classList.add('hidden'); });
    GG.UI.openPanels.slice().forEach(id => GG.UI.close(id));
    GG.Critters.spawnNear = () => false; GG.Critters.clear();
  });

  const FEATURES = ['Beds', 'MothSheet', 'Under', 'Hotel', 'Dip', 'Tracks', 'Rocks', 'Leaves'];
  for (const name of FEATURES) {
    const res = await p.evaluate(async (name) => {
      const M = GG[name], W = GG.World, P = GG.Player;
      if (!M) return { missing: true };
      if (M.ensure) M.ensure();
      /* somewhere to start looking */
      let c = null;
      if (name === 'Beds') c = { x: W.DOOR.x, y: W.DOOR.y + 60 };
      else if (name === 'MothSheet' || name === 'Hotel') c = M.prop && M.prop();
      else if (name === 'Dip') c = M.deck && M.deck();
      else if (name === 'Under') c = W.props.find(q => q._kind === 'stone' && q._place === 'riverbank');
      else c = M.list && M.list()[0];
      if (!c) return { nowhere: true };
      /* find a spot where its button is offered */
      let spot = null, at = null;
      for (let dy = -90; dy <= 90 && !spot; dy += 3) for (let dx = -130; dx <= 130 && !spot; dx += 3) {
        const x = c.x + dx, y = c.y + dy;
        if (name !== 'Dip' && W.blocked(x, y, 10)) continue;
        P.x = x; P.y = y;
        const s = M.near(P);
        if (s) { spot = s; at = { x, y }; }
      }
      if (!spot) return { noSpot: true };
      const label = M.labelOf ? M.labelOf(spot) : null;
      const prompt = M.promptOf ? M.promptOf(spot) : null;
      const toastBefore = document.getElementById('toast').textContent;
      document.getElementById('toast').textContent = '';
      M.act(spot);
      await new Promise(r => setTimeout(r, 900));
      const panels = GG.UI.openPanels.slice();
      const toast = document.getElementById('toast').textContent;
      const lifted = name === 'Under' ? !!M.cur : false;
      panels.forEach(id => GG.UI.close(id));
      if (name === 'Under' && M.cur) M.putBack(true, true);
      void toastBefore;
      return { label, prompt, panels, toast: toast.slice(0, 60), lifted, at };
    }, name);
    if (res.missing) { ok(name + ' is in the game', false); continue; }
    ok(name + ': there is a place for it, and its button appears there (' + (res.label ? res.label.join(' ') : '?') + ')',
      !res.nowhere && !res.noSpot && !!res.label);
    ok(name + ': it says what to do (' + (res.prompt || '').slice(0, 50) + ')', !!res.prompt);
    ok(name + ': pressing it does something (' + (res.panels && res.panels.join(',') || res.toast || (res.lifted ? 'lifted' : 'nothing')) + ')',
      (res.panels && res.panels.length > 0) || !!res.toast || res.lifted);
    await p.waitForTimeout(200);
  }

  /* the seven books on the shelf each open */
  const books = await p.evaluate(async () => {
    GG.Book.open();
    await new Promise(r => setTimeout(r, 300));
    const ids = [...document.querySelectorAll('.shelfbook')].map(e => e.dataset.open);
    const opened = {};
    for (const id of ids) {
      const e = document.querySelector('.shelfbook[data-open="' + id + '"]');
      e.click();
      await new Promise(r => setTimeout(r, 250));
      opened[id] = document.querySelectorAll('#book-grid > *').length;
      const back = document.querySelector('.shelftab, #book-shelf, [data-shelf]');
      GG.Book.open();
      await new Promise(r => setTimeout(r, 200));
      void back;
    }
    GG.UI.close('screen-book');
    return { ids, opened };
  });
  ok('eight books on the shelf (the Tree Book came in v1.34) ' + JSON.stringify(books.ids), books.ids.length === 8);
  ok('and every one opens to a page of entries ' + JSON.stringify(books.opened), Object.values(books.opened).every(n => n > 0));

  r.forEach(l => console.log(l));
  if (errs.length) console.log(errs.join('\n'));
  console.log(r.every(l => l.startsWith('PASS')) && !errs.length ? 'ALL PASS' : 'SOME FAILED');
  await b.close();
})();
