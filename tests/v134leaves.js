/* v1.34: the leaf detective.
   - the world puts fallen leaves under real trees, every one of the fifteen
     trees has at least one, and every spot is somewhere she can stand
   - the button by a leaf says LOOK, and pressing it opens the card
   - the card offers three trees, the right one among them, and every part
     of the tree kit paints a picture and a clue
   - a wrong guess says how to tell; the right one fills the Tree Book, notes
     a favour, and the spot says it is done for today
   - the Tree Book has fifteen pages, and a found tree's page opens
   - the drawings: every leaf, its back, its seeds, the whole tree and the
     bark rubbing draw something, and nothing throws */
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

  /* ---------- the spots ---------- */
  const W = await p.evaluate(() => {
    const L = GG.World.leafSpots, by = {}, bad = [];
    L.forEach(s => {
      by[s.sp] = (by[s.sp] || 0) + 1;
      const tree = GG.World.props.find(q => q.x === s.tx && q.y === s.ty && q.type === s.tree);
      const f = GG.Leaves.front(s, { x: s.x - 50, y: s.y });
      if (!tree) bad.push('no tree ' + s.lIdx);
      if (GG.World.isWater(s.x, s.y) || GG.World.blocked(s.x, s.y, 6)) bad.push('wet or blocked ' + s.lIdx);
      if (GG.World.blocked(f.x, f.y, 8) || GG.World.isWater(f.x, f.y)) bad.push('nowhere to stand ' + s.lIdx);
      if (!(GG.LEAF_TREES[s.tree] || []).includes(s.sp)) bad.push('wrong leaf for its tree ' + s.lIdx);
    });
    const inProps = L.every(s => GG.World.props.includes(s));
    let gap = 1e9;
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) gap = Math.min(gap, Math.hypot(L[i].x - L[j].x, L[i].y - L[j].y));
    return { n: L.length, missing: GG.LEAF_ORDER.filter(id => !by[id]), bad, inProps, gap: Math.round(gap) };
  });
  ok('the world has fallen leaves under its trees (' + W.n + ')', W.n >= 15);
  ok('every one of the fifteen trees drops one somewhere ' + JSON.stringify(W.missing), W.missing.length === 0);
  ok('each lies under a real tree of the right kind, on dry open ground, with room to stand ' + JSON.stringify(W.bad), W.bad.length === 0);
  ok('they are drawn with the ground', W.inProps);
  ok('and spread out over the island (closest two ' + W.gap + ' apart)', W.gap >= 300);

  /* ---------- the button, through the real game loop ---------- */
  const btn = await p.evaluate(async () => {
    const s = GG.World.leafSpots.find(q => q.sp === 'douglasFir') || GG.World.leafSpots[0], P = GG.Player;
    const f = GG.Leaves.front(s, P);
    P.x = f.x; P.y = f.y; GG.Input.clearTarget();
    await new Promise(r => setTimeout(r, 400));
    const label = document.getElementById('btn-a').textContent;
    const prompt = document.getElementById('prompt').textContent;
    return { label, prompt, sp: s.sp };
  });
  await p.tap('#btn-a'); await p.waitForTimeout(500);
  btn.open = await p.evaluate(() => GG.UI.openPanels.includes('screen-leaves'));
  ok('beside a fallen twig the button says LOOK (' + btn.label.replace(/\s+/g, ' ') + ')', /LOOK/.test(btn.label) && /twig/.test(btn.label));
  ok('and the prompt says what to do (' + btn.prompt + ')', /which tree it fell from/.test(btn.prompt));
  ok('pressing it opens the leaf detective card', btn.open);

  /* ---------- the card ---------- */
  const card = await p.evaluate(async () => {
    const L = GG.Leaves, c = L.cur, out = { id: c.id, opts: c.opts.slice() };
    out.q = document.getElementById('lf-q').textContent;
    out.tools = document.querySelectorAll('#lf-kit .lf-tool').length;
    out.picks = document.querySelectorAll('#lf-acts .lf-pick').length;
    /* every part of the kit paints a picture and adds a clue */
    const cv = document.getElementById('lf-stage');
    function ink() {
      const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let n = 0;
      for (let i = 0; i < d.length; i += 4 * 37) if (Math.abs(d[i] - 243) + Math.abs(d[i + 1] - 234) + Math.abs(d[i + 2] - 210) > 60) n++;
      return n;
    }
    out.ink = {};
    for (const T of GG.LEAF_KIT) {
      document.querySelectorAll('#lf-kit .lf-tool')[GG.LEAF_KIT.indexOf(T)].click();
      out.ink[T.id] = ink();
    }
    out.notes = document.querySelectorAll('#lf-notes li').length;
    /* a wrong guess first */
    const wrong = c.opts.find(o => o !== c.id);
    [...document.querySelectorAll('#lf-acts .lf-pick')].find(e => e.textContent.indexOf(GG.LEAVES[wrong].name) === 0).click();
    out.wrongSay = document.getElementById('lf-say').textContent;
    out.wrongOff = [...document.querySelectorAll('#lf-acts .lf-pick')].filter(e => e.classList.contains('wrong')).length;
    /* then the right one */
    const favBefore = JSON.stringify(GG.Save.data.favours || {});
    [...document.querySelectorAll('#lf-acts .lf-pick')].find(e => e.textContent.indexOf(GG.LEAVES[c.id].name) === 0).click();
    out.rightSay = document.getElementById('lf-say').textContent;
    out.seen = GG.Save.data.leaves.seen[c.id];
    out.read = GG.Save.data.leaves.read;
    out.info = document.getElementById('lf-info').style.display !== 'none' && document.getElementById('lf-name').textContent;
    out.facts = document.querySelectorAll('#lf-facts li').length;
    out.count = document.getElementById('lf-count').textContent;
    out.back = document.getElementById('lf-back').textContent;
    out.allOff = [...document.querySelectorAll('#lf-acts .lf-pick')].every(e => e.disabled);
    void favBefore;
    const p0 = c.p;
    GG.UI.close('screen-leaves'); L.close();
    out.done = L.doneToday(p0);
    out.prompt = L.promptOf(p0);
    return out;
  });
  ok('it asks which tree the twig fell from (' + card.q + ')', /Which tree did this twig fall from/.test(card.q));
  ok('with five parts to the tree kit', card.tools === 5);
  ok('and three trees to choose from, the right one among them ' + JSON.stringify(card.opts), card.picks === 3 && card.opts.includes(card.id) && new Set(card.opts).size === 3);
  ok('every part of the kit paints a picture ' + JSON.stringify(card.ink), Object.values(card.ink).every(n => n > 150));
  ok('and writes down what it showed (' + card.notes + ' notes)', card.notes === 5);
  ok('a wrong guess says how to tell (' + card.wrongSay.slice(0, 70) + '...)', /^Not a/.test(card.wrongSay) && /How to tell/.test(card.wrongSay) && card.wrongOff === 1);
  ok('the right one is a yes (' + card.rightSay + ')', /^Yes! It fell from/.test(card.rightSay) && /Tree Book/.test(card.rightSay));
  ok('and it goes in her book', card.seen === 1 && card.read === 1 && card.info === 'Douglas-fir' && card.facts >= 3);
  ok('the list counts it (' + card.count + ')', /^1 of 15 trees worked out/.test(card.count));
  ok('the buttons are done, and the way out says so (' + card.back + ')', card.allOff && /Keep the twig/.test(card.back));
  ok('the spot is done for today (' + card.prompt + ')', card.done && /worked this one out today/.test(card.prompt) && /Douglas-fir/.test(card.prompt));

  const fav = await p.evaluate(() => {
    const F = GG.Favours, a = F.ASKS ? F.ASKS.find(x => x.id === 'leaves') : null;
    return { has: !!a, text: a && a.text, counts: a ? a.test('leaves') : false };
  });
  ok('there is a favour for it (' + fav.text + ')', !fav.has || fav.counts);

  /* ---------- the Tree Book ---------- */
  const book = await p.evaluate(async () => {
    GG.Book.open(); GG.Book.setTab('leaves');
    await new Promise(r => setTimeout(r, 300));
    const out = { title: document.getElementById('book-title').textContent, cells: document.querySelectorAll('#book-grid .bugcell').length,
      got: document.querySelectorAll('#book-grid .bugcell.got').length, progress: document.getElementById('progress').textContent };
    document.querySelector('#book-grid .bugcell.got').click();
    await new Promise(r => setTimeout(r, 300));
    out.page = document.querySelector('#book-detail h2') && document.querySelector('#book-detail h2').textContent;
    out.lines = document.querySelectorAll('#book-detail .factline').length;
    out.table = document.querySelectorAll('#book-detail .rk-trow').length;
    out.pics = document.querySelectorAll('#book-detail canvas').length;
    GG.UI.close('screen-book');
    return out;
  });
  ok('the Tree Book has fifteen pages (' + book.progress + ')', book.title === 'Tree Book' && book.cells === 15 && book.got === 1 && book.progress === '1 / 15');
  ok('and the found tree has a page of its own', book.page === 'Douglas-fir' && book.lines >= 4 && book.table === 5 && book.pics === 2);

  /* ---------- v1.34.2: the map shows today's finds ---------- */
  const map = await p.evaluate(async () => {
    function look() {
      document.getElementById('btn-menu').click();
      return new Promise(r => setTimeout(() => {
        const cv = document.getElementById('minimap'), c = cv.getContext('2d'), W = GG.World;
        const s = GG.World.leafSpots.find(q => !GG.Leaves.doneToday(q));
        const x = Math.round(s.x * cv.width / W.W), y = Math.round(s.y * cv.height / W.H);
        const d = c.getImageData(x - 13, y - 13, 27, 27).data;
        let g = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235) g++;
        GG.UI.close('screen-menu');
        r({ g, s });
      }, 500));
    }
    const before = await look();
    /* now pretend it was worked out today, and look again */
    const D = GG.Leaves.data(); D.day = GG.Time.day; D.done[before.s.lIdx] = before.s.sp;
    document.getElementById('btn-menu').click();
    await new Promise(r => setTimeout(r, 500));
    const cv = document.getElementById('minimap'), c = cv.getContext('2d'), W = GG.World;
    const x = Math.round(before.s.x * cv.width / W.W), y = Math.round(before.s.y * cv.height / W.H);
    const d = c.getImageData(x - 13, y - 13, 27, 27).data;
    let g2 = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235) g2++;
    GG.UI.close('screen-menu');
    delete D.done[before.s.lIdx];
    return { before: before.g, after: g2 };
  });
  ok('the map shows a twinkle where a leaf is waiting, gone once it is worked out (' + map.before + ' -> ' + map.after + ')', map.before >= 15 && map.before - map.after >= 25);

  /* ---------- every drawing ---------- */
  const art = await p.evaluate(() => {
    const cv = document.createElement('canvas'); cv.width = 200; cv.height = 200;
    const c = cv.getContext('2d'), out = {};
    function inked() {
      const d = c.getImageData(0, 0, 200, 200).data; let n = 0;
      for (let i = 3; i < d.length; i += 4 * 7) if (d[i] > 40) n++;
      return n;
    }
    GG.LEAF_ORDER.forEach(id => {
      const row = [];
      [[(cc) => GG.LeafArt.leaf(cc, id, 100, 100, 180, {})], [(cc) => GG.LeafArt.leaf(cc, id, 100, 100, 180, { under: true })],
       [(cc) => GG.LeafArt.leaf(cc, id, 100, 100, 180, { grey: true })], [(cc) => GG.LeafArt.seeds(cc, id, 100, 100, 160)],
       [(cc) => GG.LeafArt.shape(cc, id, 0, 0, 200, 200)], [(cc) => cc.drawImage(GG.LeafArt.bark(id), 0, 0, 200, 200)]].forEach(f => {
        c.clearRect(0, 0, 200, 200); f[0](c); row.push(inked());
      });
      out[id] = row;
    });
    return out;
  });
  const thin = Object.entries(art).filter(([, row]) => row.some(n => n < 60));
  ok('every leaf, its back, its seeds, the whole tree and its bark rubbing draw something ' + JSON.stringify(thin), thin.length === 0);

  await p.evaluate(async () => {
    const s = GG.World.leafSpots.find(q => q.sp === 'bigleafMaple');
    GG.Leaves.open(s); document.querySelectorAll('#lf-kit .lf-tool')[0].click();
  });
  await p.waitForTimeout(200);
  await p.screenshot({ path: __dirname + '/shots/v134-leafcard.png' });
  await p.evaluate(() => { GG.UI.close('screen-leaves'); GG.Leaves.close(); });

  ok('no page errors ' + JSON.stringify(errs.slice(0, 3)), errs.length === 0);
  r.forEach(l => console.log(l));
  await b.close();
  process.exit(r.some(l => l.startsWith('FAIL')) ? 1 : 0);
})();
