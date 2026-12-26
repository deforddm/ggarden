/* Guin's Garden - v1.259: Nucleus, coma or tail?

   A comet board: on the left of the card, a picture of something about one
   part of a comet, like its small frozen core, a fuzzy cloud bigger than a
   planet or two tails streaming away from the Sun; on the right, a dark
   board with three little signs along the top. Each day three cards come
   up, one at a time, out of twelve, and she says which part of a comet it
   is about. Then a gold frozen core turns slowly, a gold fuzzy cloud swells
   round the core, or a gold comet's tail streams away from a little Sun.
   Every fact was checked (December 2026):
   - NASA Space Place, "What Is a Comet?": comets are icy objects made of
     dust and ice; at the heart of every comet is a solid, frozen core called
     the nucleus, usually less than 10 miles (16 kilometres) across; near
     the Sun a comet heats up and its ice turns to gas, and the gas and dust
     make a huge, fuzzy cloud round the nucleus called the coma; sunlight
     and particles from the Sun push the dust and gas into a bright tail
     that stretches millions of miles, away from the Sun; a comet has two
     tails, a white dust tail and a bluish ion tail of charged gas, and the
     ion tail always points directly away from the Sun; the tails get longer
     the closer it gets to the Sun; comets' paths look like long, stretched
     ovals; Halley's comet takes about 76 years to go round the Sun, and the
     comet with the longest known orbit more than 250,000 years; some comets
     live in the Kuiper Belt, beyond Neptune, and others in the Oort Cloud,
     at the outer edge of the solar system.
   - NASA Science, Comets facts: the nucleus, often a few miles across, is
     mostly ice coated with dark organic material; the coma may extend
     hundreds of thousands of kilometres; comets have two tails, a dust tail
     and an ion (gas) tail; NASA's Stardust mission flew within 236
     kilometres of the nucleus of Comet Wild 2.
   - EBSCO Research Starters, "Coma (comet anatomy)": a coma can become
     extremely large, larger than planets even.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.cometparts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(14,16,34,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5625;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'nucleus', name: 'Nucleus', short: 'Nucleus', secret: 'Solid and frozen' },
    { id: 'coma', name: 'Coma', short: 'Coma', secret: 'A fuzzy cloud' },
    { id: 'tail', name: 'Tail', short: 'Tail', secret: 'Away from the Sun' }
  ];
  var CARDS = [
    { id: 'core', k: 'nucleus', name: 'The frozen heart', ask: 'The solid, frozen core at the heart of every comet.',
      says: 'Nucleus! At the heart of every comet is a solid, frozen core called the nucleus.' },
    { id: 'size', k: 'nucleus', name: 'Less than 16 km', ask: 'The part of a comet that is usually less than 16 kilometres across.',
      says: 'Nucleus! A comet\u2019s nucleus is usually less than 16 kilometres across.' },
    { id: 'dark', k: 'nucleus', name: 'A dark coat', ask: 'The part made mostly of ice, coated with dark material, with frozen gases and bits of dust inside.',
      says: 'Nucleus! The nucleus is mostly ice coated with dark material.' },
    { id: 'stardust', k: 'nucleus', name: 'Stardust flew by', ask: 'The part of Comet Wild 2 that NASA\u2019s Stardust spacecraft flew within 236 kilometres of.',
      says: 'Nucleus! Stardust flew within 236 kilometres of the nucleus of Comet Wild 2.' },
    { id: 'cloud', k: 'coma', name: 'Round the core', ask: 'The huge cloud of gas and dust all round a comet\u2019s frozen core.',
      says: 'Coma! The gas and dust make a huge, fuzzy cloud round the nucleus called the coma.' },
    { id: 'warms', k: 'coma', name: 'As it warms up', ask: 'What starts to form as a comet comes near the Sun and heats up, and its ice turns to gas.',
      says: 'Coma! Near the Sun a comet\u2019s ice turns to gas, and the gas and dust make the coma.' },
    { id: 'planets', k: 'coma', name: 'Bigger than planets', ask: 'The part of a comet that can grow so big that it is larger than planets.',
      says: 'Coma! A coma can become extremely large, larger than planets even.' },
    { id: 'vast', k: 'coma', name: 'Far and wide', ask: 'The part that may stretch out hundreds of thousands of kilometres round the core.',
      says: 'Coma! A coma may extend hundreds of thousands of kilometres.' },
    { id: 'facing', k: 'tail', name: 'Always facing away', ask: 'The part that sunlight and particles from the Sun push out behind a comet, pointing away from the Sun.',
      says: 'Tail! A comet\u2019s tail is pushed out away from the Sun.' },
    { id: 'two', k: 'tail', name: 'White and blue', ask: 'Comets have two of these: a white one made of dust and a bluish one made of charged gas.',
      says: 'Tail! A comet has two tails: a white dust tail and a bluish ion tail.' },
    { id: 'longer', k: 'tail', name: 'Longer near the Sun', ask: 'The part of a comet that grows longer the closer the comet gets to the Sun.',
      says: 'Tail! A comet\u2019s tails get longer the closer it gets to the Sun.' },
    { id: 'millions', k: 'tail', name: 'Millions of km', ask: 'The bright part that can stretch for millions of kilometres across space.',
      says: 'Tail! A comet\u2019s tail can stretch for millions of kilometres.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'heart', q: 'What is at the heart of every comet?',
      opts: ['A solid, frozen core', 'A ball of fire', 'A tiny star'], right: 0,
      why: 'The nucleus is a solid, frozen core of ice and dust.' },
    { id: 'tails', q: 'How many tails does a comet have, looked at closely?',
      opts: ['Two', 'One', 'Three'], right: 0,
      why: 'A white dust tail and a bluish ion tail.' },
    { id: 'point', q: 'Which way does a comet\u2019s ion tail always point?',
      opts: ['Away from the Sun', 'Towards the Sun', 'Towards the nearest planet'], right: 0,
      why: 'Sunlight and particles from the Sun push it straight away from the Sun.' },
    { id: 'halley', q: 'About how long does Halley\u2019s comet take to go round the Sun?',
      opts: ['About 76 years', 'About 1 year', 'About 1,000 years'], right: 0,
      why: 'Its long, oval path takes about 76 years.' },
    { id: 'where', q: 'Where do some comets come from?',
      opts: ['The Kuiper Belt', 'Inside the Sun', 'The Moon\u2019s craters'], right: 0,
      why: 'Some come from the Kuiper Belt, beyond Neptune, and others from the far Oort Cloud.' },
    { id: 'longer', q: 'When do a comet\u2019s tails get longer?',
      opts: ['The closer it is to the Sun', 'The farther it is from the Sun', 'When it passes a planet'], right: 0,
      why: 'Near the Sun, more of its ice turns to gas and dust streams away.' },
    { id: 'shape', q: 'What shape is a comet\u2019s path round the Sun, often?',
      opts: ['A long, stretched oval', 'A perfect circle every time', 'A straight line'], right: 0,
      why: 'Comets\u2019 paths look like long, stretched ovals.' },
    { id: 'size', q: 'How wide is a comet\u2019s nucleus, usually?',
      opts: ['Less than 16 km', 'About as wide as Earth', 'Wider than the Sun'], right: 0,
      why: 'Usually less than 16 kilometres across: it is the coma and tails that grow huge.' }
  ];
  GG.COMET_PART_FACTS = [
    'Comets are icy objects made of dust and ice that travel round the Sun.',
    'At the heart of every comet is a solid, frozen core called the nucleus. It is usually less than 16 kilometres across.',
    'The nucleus is mostly ice coated with dark material, with frozen gases and bits of dust inside.',
    'As a comet comes near the Sun, it heats up and its ice turns to gas. The gas and dust make a huge, fuzzy cloud round the nucleus called the coma.',
    'A coma may stretch hundreds of thousands of kilometres, and it can become larger than planets.',
    'Sunlight and particles from the Sun push the dust and gas into tails that stretch for millions of kilometres, away from the Sun.',
    'A comet has two tails: a white dust tail, and a bluish ion tail of charged gas that always points straight away from the Sun.',
    'A comet\u2019s tails get longer the closer it gets to the Sun.',
    'Halley\u2019s comet takes about 76 years to go round the Sun. The comet with the longest known path takes more than 250,000 years.',
    'Some comets come from the Kuiper Belt, beyond Neptune, and others from the Oort Cloud, at the outer edge of the solar system.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SPACE = '#0c1024', WHITE = '#ffffff', ICE = '#dfe8f0', BLUE = '#7ab4f0';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function stars(c, n, seed) {
    var s = seed || 1;
    function R() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    c.fillStyle = 'rgba(255,255,255,0.7)';
    for (var i = 0; i < n; i++) c.fillRect(20 + R() * 180, 56 + R() * 244, 1.5, 1.5);
  }
  /* a lumpy core */
  function core(c, x, y, r, col) {
    c.fillStyle = col; c.beginPath();
    for (var i = 0; i < 12; i++) { var a = i * TAU / 12, rr = r * (0.78 + 0.22 * ((i * 7) % 5) / 4); if (i) c.lineTo(x + Math.cos(a) * rr * 1.3, y + Math.sin(a) * rr); else c.moveTo(x + Math.cos(a) * rr * 1.3, y + Math.sin(a) * rr); }
    c.closePath(); c.fill();
  }
  /* a fuzzy cloud */
  function fuzz(c, x, y, r, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(220,236,250,' + a + ')'); g.addColorStop(1, 'rgba(220,236,250,0)');
    c.fillStyle = g; circ(c, x, y, r);
  }
  /* a tail from (x, y) streaming to (x1, y1) */
  function tail(c, x, y, x1, y1, w, col) {
    var g = c.createLinearGradient(x, y, x1, y1);
    g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
    var dx = x1 - x, dy = y1 - y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    c.fillStyle = g; poly(c, [x + nx * w * 0.3, y + ny * w * 0.3, x1 + nx * w, y1 + ny * w, x1 - nx * w, y1 - ny * w, x - nx * w * 0.3, y - ny * w * 0.3]);
  }
  function sun(c, x, y, r) { c.fillStyle = 'rgba(255,208,74,0.3)'; circ(c, x, y, r * 1.3); c.fillStyle = '#ffd04a'; circ(c, x, y, r); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    rect(c, SPACE, 18, 54, 184, 248);
    stars(c, 24, id.length * 11 + id.charCodeAt(0));
    if (id === 'core') {
      core(c, 110, 160, 46, '#5a5450');
      c.fillStyle = ICE; ell(c, 92, 146, 12, 6); ell(c, 126, 176, 10, 5); ell(c, 120, 136, 6, 3);
      words(c, 'at the heart', 110, 262, 16, WHITE);
    } else if (id === 'size') {
      core(c, 110, 150, 34, '#5a5450');
      nib(c, WHITE, 2); sline(c, 60, 206, 160, 206); sline(c, 60, 198, 60, 214); sline(c, 160, 198, 160, 214);
      words(c, 'less than 16 km', 110, 236, 16, WHITE);
    } else if (id === 'dark') {
      core(c, 110, 160, 50, '#2e2a28');
      c.fillStyle = 'rgba(223,232,240,0.85)'; ell(c, 96, 150, 10, 5); ell(c, 132, 172, 8, 4);
      words(c, 'ice under a', 110, 248, 16, WHITE); words(c, 'dark coat', 110, 270, 16, WHITE);
    } else if (id === 'stardust') {
      core(c, 70, 200, 30, '#5a5450');
      /* the spacecraft passing by */
      c.fillStyle = '#c8ccd8'; rect(c, '#c8ccd8', 138, 104, 22, 16); rect(c, '#4a6aa8', 112, 108, 24, 8); rect(c, '#4a6aa8', 162, 108, 24, 8);
      nib(c, 'rgba(255,255,255,0.6)', 1.5); c.setLineDash([4, 5]); sline(c, 148, 124, 86, 182); c.setLineDash([]);
      words(c, 'Stardust', 150, 88, 16, WHITE); words(c, 'Wild 2', 70, 254, 16, WHITE);
    } else if (id === 'cloud') {
      fuzz(c, 110, 160, 84, 0.75);
      core(c, 110, 160, 9, '#5a5450');
      words(c, 'gas and dust', 110, 270, 16, WHITE);
    } else if (id === 'warms') {
      sun(c, 34, 110, 30);
      fuzz(c, 140, 190, 52, 0.7);
      core(c, 140, 190, 9, '#5a5450');
      nib(c, 'rgba(255,255,255,0.8)', 2); sline(c, 132, 184, 112, 168); sline(c, 134, 194, 114, 204);
      words(c, 'ice into gas', 120, 274, 16, WHITE);
    } else if (id === 'planets') {
      fuzz(c, 120, 150, 90, 0.7);
      core(c, 120, 150, 6, '#5a5450');
      c.fillStyle = '#3a7acc'; circ(c, 44, 250, 9);
      words(c, 'a planet', 70, 280, 15, WHITE);
    } else if (id === 'vast') {
      fuzz(c, 110, 156, 86, 0.7);
      core(c, 110, 156, 7, '#5a5450');
      nib(c, GOLD, 2); sline(c, 24, 260, 196, 260); sline(c, 24, 252, 24, 268); sline(c, 196, 252, 196, 268);
      words(c, 'far and wide', 110, 286, 15, WHITE);
    } else if (id === 'facing') {
      sun(c, 34, 160, 26);
      tail(c, 96, 160, 200, 150, 22, 'rgba(230,240,250,0.85)');
      fuzz(c, 96, 160, 18, 0.9); core(c, 96, 160, 5, '#5a5450');
      nib(c, GOLD, 2.5); sline(c, 110, 214, 176, 214); c.fillStyle = GOLD; poly(c, [184, 214, 172, 207, 172, 221]);
      words(c, 'away', 140, 240, 16, WHITE);
    } else if (id === 'two') {
      sun(c, 34, 100, 24);
      /* a white dust tail curving, a bluish ion tail straight away from the Sun */
      c.save(); nib(c, 'rgba(240,240,240,0.8)', 14); c.beginPath(); c.moveTo(80, 140); c.quadraticCurveTo(140, 170, 160, 270); c.stroke(); c.restore();
      tail(c, 80, 140, 196, 236, 12, 'rgba(122,180,240,0.95)');
      fuzz(c, 80, 140, 16, 0.9); core(c, 80, 140, 5, '#5a5450');
      words(c, 'dust', 132, 286, 15, WHITE); words(c, 'gas', 180, 206, 15, BLUE);
    } else if (id === 'longer') {
      /* each tail points away from the Sun: long near it, short far off */
      sun(c, 34, 180, 22);
      tail(c, 80, 150, 198, 73, 16, 'rgba(230,240,250,0.85)'); fuzz(c, 80, 150, 14, 0.9); core(c, 80, 150, 4, '#5a5450');
      tail(c, 150, 236, 186, 258, 7, 'rgba(230,240,250,0.85)'); fuzz(c, 150, 236, 9, 0.9); core(c, 150, 236, 3, '#5a5450');
      words(c, 'near: long', 110, 82, 15, WHITE); words(c, 'far: short', 110, 272, 15, WHITE);
    } else {
      tail(c, 40, 120, 200, 250, 26, 'rgba(230,240,250,0.85)');
      fuzz(c, 40, 120, 16, 0.9); core(c, 40, 120, 5, '#5a5450');
      words(c, 'millions of km', 110, 84, 16, WHITE);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 204, BG = '#10142c';
  var IX = { nucleus: 252, coma: 308, tail: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dce8';
    if (k === 'nucleus') { core(c, x, y, 8, col); return; }
    if (k === 'coma') { c.fillStyle = col; circ(c, x, y, 4); nib(c, col, 2); c.setLineDash([2, 3]); c.beginPath(); c.arc(x, y, 11, 0, TAU); c.stroke(); c.setLineDash([]); return; }
    c.fillStyle = col; circ(c, x - 9, y, 4); poly(c, [x - 7, y - 3, x + 14, y - 7, x + 14, y + 7, x - 7, y + 3]);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, CXT, 'screen-cometparts', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'nucleus') {
      /* a gold frozen core, turning slowly */
      c.save(); c.translate(CX, CY); c.rotate(t * 0.4);
      core(c, 0, 0, 34, GOLD);
      c.fillStyle = 'rgba(16,20,44,0.35)'; ell(c, -10, -6, 9, 5); ell(c, 14, 10, 7, 4);
      c.restore();
    } else if (k === 'coma') {
      /* a gold fuzzy cloud swelling round the core */
      var r = 30 + 26 * ease(clamp(t / 2, 0, 1)) + 3 * Math.sin(t * 3);
      var gr = c.createRadialGradient(CX, CY, 0, CX, CY, r);
      gr.addColorStop(0, 'rgba(255,216,74,0.7)'); gr.addColorStop(1, 'rgba(255,216,74,0)');
      c.fillStyle = gr; circ(c, CX, CY, r);
      core(c, CX, CY, 7, GOLD);
    } else {
      /* a little Sun, and a gold comet's tail streaming away from it */
      c.fillStyle = 'rgba(255,216,74,0.35)'; circ(c, CX - 74, CY, 18); c.fillStyle = GOLD; circ(c, CX - 74, CY, 12);
      for (i = 0; i < 3; i++) {
        var L = 90 + 10 * Math.sin(t * 2 + i);
        c.globalAlpha = g * (0.5 - i * 0.12);
        tail(c, CX - 30, CY, CX - 30 + L, CY - 16 + i * 16, 14 - i * 3, GOLD);
      }
      c.globalAlpha = g; core(c, CX - 30, CY, 6, GOLD);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { nucleus: 'solid and frozen', coma: 'a fuzzy cloud', tail: 'away from the Sun' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x - (id === 'tail' ? 2 : 0), y);
  }
  var effect = GG.dr.keyFx('Which part', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var CXT = GG.CometParts = GG.dr.kit('cometparts', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = CXT.order, cardOf = CXT.cardOf, kindOf = CXT.kindOf;
  GG.pickTable(CXT, {
    key: 'cometparts', pre: 'cx', per: PER_DAY, order: order, qs: QS, facts: GG.COMET_PART_FACTS, next: 'nextCard',
    intro: 'A comet has three parts. The nucleus is its solid, frozen core, the coma is a fuzzy cloud of gas and dust round it, and the tails stream away from the Sun.',
    q: 'Is it about the nucleus, the coma or the tail?',
    run: 'Watch the comet\u2026', more: 'And a question about comets:',
    at: 'the comet board'
  });
  GG.tableBase(CXT, { label: ['COMETS', 'comet board'], prompt: ['Tap to find out about the parts of a comet', 'Tap to look at today\u2019s comet cards'], spot: [186, -300, -1180, 9, true, 2], key: 'cometparts', pre: 'cx', hint: 'Near here there is a comet board. Is each card about the nucleus, the coma or the tail?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little gold comet on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = 'rgba(255,216,74,0.55)'; c.beginPath(); c.moveTo(-6, -34); c.lineTo(14, -42); c.lineTo(14, -24); c.closePath(); c.fill();
      c.fillStyle = GOLD; c.beginPath(); c.arc(-8, -33, 4, 0, Math.PI * 2); c.fill();
    }], draw: ['cx-stage', GG.dr.scene(CXT, 'screen-cometparts', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
