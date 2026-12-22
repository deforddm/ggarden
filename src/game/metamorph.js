/* Guin's Garden - v1.182: Which kind of metamorphosis?

   A little board on a stand with a row of pictures of an insect growing
   up. Each day three cards come up, one at a time, out of twelve: a
   butterfly, a ladybird, a honeybee, an ant, a house fly, a young insect
   resting in a case, a grasshopper, a dragonfly, a cricket, a praying
   mantis, an earwig and a life with only three stages. She says whether
   it grows up by complete metamorphosis (egg, larva, pupa, adult) or by
   incomplete metamorphosis (egg, nymph, adult). Then the insect's stages
   come up one after another in a row, with arrows from each to the next.
   Every fact was checked (December 2026), in the Illinois Natural History
   Survey's education page "Metamorphosis", the University of Nebraska
   entomology page "Insects with complete metamorphosis", Arizona State
   University's Ask a Biologist ("Complete metamorphosis" and "Incomplete
   metamorphosis") and the Australian Museum's "Metamorphosis: a remarkable
   change": complete metamorphosis has four stages, egg, larva, pupa and
   adult, each looking different; the larva hatches from the egg, and at
   the end of the larval stage the insect makes a hard shell and becomes a
   pupa, stops moving, and its body changes completely into an adult;
   butterflies, moths, beetles, bees, ants, wasps, flies and fleas have it;
   butterfly and moth larvae are usually called caterpillars, fly larvae
   maggots and beetle larvae often grubs; incomplete metamorphosis has
   three stages, egg, nymph (or naiad) and adult, and no pupa; a nymph is
   basically a small version of the adult, usually with no wings, and it
   moults several times as it grows; young grasshoppers look very similar
   to the adults; grasshoppers, crickets, praying mantises, cockroaches,
   earwigs, termites, true bugs and dragonflies have it, and young
   dragonflies live under water.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.metamorph = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'complete' or
   'incomplete'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3315;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'complete', name: 'Complete', short: 'Complete', secret: 'Egg, larva, pupa, adult' },
    { id: 'incomplete', name: 'Incomplete', short: 'Incomplete', secret: 'Egg, nymph, adult' }
  ];
  /* bug: the game's own picture of the adult; st: how its young are drawn */
  var CARDS = [
    { id: 'butterfly', as: 2.4, k: 'complete', bug: 'cabbage_white', st: 'cat', name: 'Butterfly', ask: 'A butterfly, which starts life as a caterpillar.',
      says: 'Complete! A butterfly\u2019s larva is a caterpillar. It turns into a pupa, and the butterfly comes out of that.' },
    { id: 'ladybird', as: 3.4, k: 'complete', bug: 'ladybug', st: 'lady', name: 'Ladybird', ask: 'A ladybird, which is a kind of beetle.',
      says: 'Complete! Ladybirds are beetles, and beetles grow up through egg, larva, pupa and adult.' },
    { id: 'honeybee', as: 3.0, k: 'complete', bug: 'honeybee', st: 'bee', name: 'Honeybee', ask: 'A honeybee from a hive.',
      says: 'Complete! Bees have complete metamorphosis: egg, larva, pupa and adult.' },
    { id: 'ant', as: 3.4, k: 'complete', bug: 'ant', st: 'ant', name: 'Ant', ask: 'An ant from an anthill.',
      says: 'Complete! Ants have four stages too: egg, larva, pupa and adult.' },
    { id: 'fly', as: 3.0, k: 'complete', bug: 'housefly', st: 'maggot', name: 'House fly', ask: 'A fly, whose young are called maggots.',
      says: 'Complete! Fly larvae are called maggots. Each one becomes a pupa before it is a fly.' },
    { id: 'pupa', as: 2.4, k: 'complete', bug: 'cabbage_white', st: 'cat', name: 'Resting in a case', ask: 'A young insect that makes a hard case and stays still inside it while its body changes.',
      says: 'Complete! That case is a pupa, and only complete metamorphosis has one. Inside it the larva\u2019s body changes completely into an adult.' },
    { id: 'grasshopper', as: 2.6, k: 'incomplete', bug: 'grasshopper', st: 'hopper', name: 'Grasshopper', ask: 'A grasshopper, whose young look very like small adults.',
      says: 'Incomplete! Young grasshoppers are nymphs. They look very like the adults, only smaller and without wings.' },
    { id: 'dragonfly', as: 2.2, k: 'incomplete', bug: 'dragonfly', st: 'dragon', name: 'Dragonfly', ask: 'A dragonfly, whose young live under water.',
      says: 'Incomplete! A young dragonfly is a nymph, or naiad, that lives under water. There is no pupa.' },
    { id: 'cricket', as: 2.8, k: 'incomplete', bug: 'cricket', st: 'cricket', name: 'Cricket', ask: 'A cricket, whose young are called nymphs.',
      says: 'Incomplete! Crickets have three stages: egg, nymph and adult.' },
    { id: 'mantis', as: 2.3, k: 'incomplete', bug: 'mantis', st: 'mantis', name: 'Praying mantis', ask: 'A praying mantis, whose young hatch looking like tiny copies of the adults.',
      says: 'Incomplete! A young mantis is a nymph: a small version of the adult, without wings.' },
    { id: 'earwig', as: 3.0, k: 'incomplete', bug: 'earwig', st: 'earwig', name: 'Earwig', ask: 'An earwig, whose young look like small adults without wings.',
      says: 'Incomplete! Earwigs grow up through egg, nymph and adult, with no pupa.' },
    { id: 'three', as: 3.4, k: 'incomplete', bug: 'stink_bug', st: 'bug', name: 'Only three stages', ask: 'A life with only three stages: egg, young insect and adult, and no pupa.',
      says: 'Incomplete! Incomplete metamorphosis has three stages: egg, nymph and adult, with no pupa.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'stages', q: 'How many stages are there in complete metamorphosis?',
      opts: ['Four', 'Three', 'Two'], right: 0,
      why: 'Complete metamorphosis has four stages: egg, larva, pupa and adult.' },
    { id: 'nymph', q: 'What is a nymph?',
      opts: ['A young insect that looks like a small adult', 'A kind of egg', 'A grown-up beetle'], right: 0,
      why: 'A nymph is a young insect that looks like a small version of the adult, usually without wings.' },
    { id: 'nopupa', q: 'Which stage does incomplete metamorphosis leave out?',
      opts: ['The pupa', 'The egg', 'The adult'], right: 0,
      why: 'Incomplete metamorphosis has three stages, egg, nymph and adult, and no pupa.' },
    { id: 'moult', q: 'How does a nymph get bigger?',
      opts: ['It moults, again and again', 'It joins up with other nymphs', 'It blows itself up'], right: 0,
      why: 'A nymph\u2019s outer skeleton gets too tight, so it sheds it and grows a new one, several times over. That is called moulting.' },
    { id: 'inside', q: 'What happens inside a pupa?',
      opts: ['The body changes into an adult', 'It gets ready to become an egg again', 'Nothing at all'], right: 0,
      why: 'Inside the pupa, the larva\u2019s body changes completely into an adult.' },
    { id: 'caterpillar', q: 'A caterpillar is the larva of a...',
      opts: ['butterfly or moth', 'grasshopper', 'dragonfly'], right: 0,
      why: 'The larvae of butterflies and moths are usually called caterpillars.' },
    { id: 'water', q: 'Where do young dragonflies live?',
      opts: ['In water', 'In a pupa', 'Inside a flower'], right: 0,
      why: 'Young dragonflies are nymphs that live under water.' },
    { id: 'maggot', q: 'What are young flies called?',
      opts: ['Maggots', 'Nymphs', 'Tadpoles'], right: 0,
      why: 'Fly larvae are nearly always called maggots.' }
  ];
  GG.METAMORPH_FACTS = [
    'Many insects change shape as they grow up. This change is called metamorphosis.',
    'Complete metamorphosis has four stages: egg, larva, pupa and adult. Each stage looks different from the others.',
    'Butterflies, moths, beetles, bees, ants, wasps and flies all have complete metamorphosis.',
    'At the end of the larva stage, the insect makes a hard case and becomes a pupa. It stops moving, and inside, its body changes completely into an adult.',
    'Caterpillars are the larvae of butterflies and moths. Young flies are called maggots, and beetle larvae are often called grubs.',
    'Incomplete metamorphosis has three stages: egg, nymph and adult. There is no pupa.',
    'A nymph is like a small adult, usually without wings. When its outer skeleton gets too tight, it sheds it and grows a new one. That is moulting.',
    'Grasshoppers, crickets, praying mantises, cockroaches, earwigs and true bugs all have incomplete metamorphosis.',
    'Young dragonflies are nymphs, also called naiads, and they live under water.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('metamorph', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), s = (w || 4) * 2.2;
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * s, y1 + Math.sin(a) * s, x1 + Math.cos(a + 2.4) * s * 1.2, y1 + Math.sin(a + 2.4) * s * 1.2, x1 + Math.cos(a - 2.4) * s * 1.2, y1 + Math.sin(a - 2.4) * s * 1.2]);
  }
  function bug(c, id, x, y, s, t) {
    var def = (GG.BUG_BY_ID || {})[id];
    if (def && GG.BugArt) GG.BugArt.draw(c, def, x, y, s, -Math.PI / 2, t);
  }
  function hexCell(c, x, y, r) {
    var p = [];
    for (var i = 0; i < 6; i++) p.push(x + Math.cos(i * TAU / 6) * r, y + Math.sin(i * TAU / 6) * r);
    c.fillStyle = '#f0c04a'; poly(c, p);
    var q = [];
    for (i = 0; i < 6; i++) q.push(x + Math.cos(i * TAU / 6) * r * 0.8, y + Math.sin(i * TAU / 6) * r * 0.8);
    c.fillStyle = '#fbe7a6'; poly(c, q);
  }
  function leafBg(c, x, y) {
    c.fillStyle = '#7cbf5a'; c.beginPath(); c.moveTo(x - 36, y + 26); c.quadraticCurveTo(x - 30, y - 34, x + 36, y - 30); c.quadraticCurveTo(x + 30, y + 30, x - 36, y + 26); c.fill();
    nib(c, 'rgba(40,90,30,0.5)', 1.5); sline(c, x - 32, y + 22, x + 32, y - 26);
  }
  /* the panel behind a stage: leaf, soil, water or cell */
  function bg(c, x, y, w, h, kind) {
    var col = kind === 'water' ? '#9fd0ec' : kind === 'soil' ? '#c9a77c' : kind === 'sky' ? '#e8f4fb' : '#eaf5df';
    rect(c, col, x - w / 2, y - h / 2, w, h);
    if (kind === 'water') { nib(c, 'rgba(255,255,255,0.6)', 1.5); for (var i = 0; i < 3; i++) sline(c, x - w / 2 + 8 + i * 26, y - h / 2 + 10, x - w / 2 + 22 + i * 26, y - h / 2 + 10); }
    if (kind === 'soil') { c.fillStyle = 'rgba(90,60,30,0.3)'; for (i = 0; i < 9; i++) circ(c, x - w / 2 + 8 + (i * 37) % (w - 14), y - h / 2 + 12 + (i * 23) % (h - 20), 2.5); }
  }
  /* eggs, for each kind of young */
  function eggs(c, x, y, s, st) {
    var i;
    if (st === 'bee') { hexCell(c, x, y, 24 * s); c.fillStyle = '#ffffff'; oval(c, x, y, 3 * s, 8 * s); return; }
    if (st === 'mantis') {
      nib(c, '#7a5a3a', 3 * s); sline(c, x - 30 * s, y - 18 * s, x + 30 * s, y - 18 * s);
      c.fillStyle = '#d9c39a'; c.beginPath(); c.ellipse(x, y - 4 * s, 22 * s, 14 * s, 0, 0, TAU); c.fill();
      nib(c, 'rgba(120,90,50,0.6)', 1.2); for (i = -2; i <= 2; i++) sline(c, x + i * 7 * s, y - 16 * s, x + i * 7 * s, y + 8 * s);
      return;
    }
    if (st === 'hopper' || st === 'cricket') {
      c.fillStyle = '#a0784a'; c.beginPath(); c.ellipse(x, y, 10 * s, 24 * s, 0.3, 0, TAU); c.fill();
      c.fillStyle = '#f2e2b0'; for (i = 0; i < 5; i++) oval(c, x - 2 * s + (i % 2) * 4 * s, y - 14 * s + i * 7 * s, 2.5 * s, 3.5 * s);
      return;
    }
    if (st === 'dragon') {
      nib(c, '#5a8a3a', 4 * s); sline(c, x - 4 * s, y + 30 * s, x + 6 * s, y - 30 * s);
      c.fillStyle = '#f2d36a'; for (i = 0; i < 7; i++) circ(c, x + 2 * s + (i % 2 ? 5 : -4) * s, y - 20 * s + i * 6 * s, 2.4 * s);
      return;
    }
    var col = st === 'lady' ? '#f6c14a' : st === 'cat' ? '#f4e48a' : st === 'bug' ? '#e8e2c8' : '#fbf8ee';
    var n = st === 'cat' ? 1 : st === 'lady' || st === 'bug' ? 9 : 7;
    if (st === 'cat' || st === 'lady' || st === 'bug') leafBg(c, x, y);
    for (i = 0; i < n; i++) {
      var ex = n === 1 ? x : x - 12 * s + (i % 3) * 12 * s, ey = n === 1 ? y : y - 10 * s + Math.floor(i / 3) * 10 * s;
      c.fillStyle = col; oval(c, ex, ey, (st === 'maggot' ? 2.2 : 4) * s, (st === 'maggot' ? 6 : 5.5) * s);
      nib(c, 'rgba(0,0,0,0.2)', 1); c.beginPath(); c.ellipse(ex, ey, (st === 'maggot' ? 2.2 : 4) * s, (st === 'maggot' ? 6 : 5.5) * s, 0, 0, TAU); c.stroke();
    }
  }
  /* a soft larva, a row of rounded segments; curled for bees and ants */
  function larva(c, x, y, s, st, t) {
    var i, n = st === 'maggot' ? 7 : 9, P = [];
    var curl = st === 'bee' || st === 'ant';
    if (st === 'bee') hexCell(c, x, y, 26 * s);
    else if (st === 'cat' || st === 'lady') leafBg(c, x, y);
    for (i = 0; i < n; i++) {
      var u = i / (n - 1), wig = Math.sin(t * 3 + u * 5) * 2 * s;
      if (curl) { var a = -0.4 + u * 4.2; P.push([x + Math.cos(a) * 12 * s, y + Math.sin(a) * 12 * s]); }
      else P.push([x - 28 * s + u * 56 * s, y + Math.sin(u * 3 + t * 2) * 4 * s + wig * 0.3]);
    }
    var col = st === 'cat' ? '#6ab04c' : st === 'lady' ? '#3e4456' : st === 'maggot' ? '#efe6cc' : '#f6f2e4';
    for (i = 0; i < n; i++) {
      var r = (st === 'maggot' ? 4 + i * 0.7 : curl ? 5.5 - Math.abs(i - 4) * 0.3 : 6) * s;
      c.fillStyle = col; circ(c, P[i][0], P[i][1], r);
      nib(c, 'rgba(0,0,0,0.18)', 1); c.beginPath(); c.arc(P[i][0], P[i][1], r, 0, TAU); c.stroke();
      if (st === 'lady' && (i === 3 || i === 4)) { c.fillStyle = '#f08a2a'; circ(c, P[i][0], P[i][1] - r * 0.4, r * 0.35); }
      if (st === 'cat' && i > 0) { c.fillStyle = '#f3e05a'; circ(c, P[i][0], P[i][1] - r * 0.45, r * 0.28); }
    }
    if (!curl) { c.fillStyle = st === 'cat' ? '#3a6a2a' : st === 'lady' ? '#20242e' : '#c8b890'; circ(c, P[n - 1][0] + 4 * s, P[n - 1][1], 3 * s); }
  }
  /* the resting case */
  function pupa(c, x, y, s, st) {
    var i;
    if (st === 'bee') { hexCell(c, x, y, 26 * s); c.fillStyle = '#fffaf0'; oval(c, x, y + 2 * s, 7 * s, 15 * s); c.fillStyle = '#e8e0d0'; for (i = 0; i < 3; i++) oval(c, x, y + 4 * s + i * 4 * s, 6 * s, 1 * s); circ(c, x, y - 12 * s, 5 * s); return; }
    if (st === 'cat') {
      nib(c, '#7a5a3a', 3 * s); sline(c, x - 30 * s, y - 30 * s, x + 30 * s, y - 30 * s);
      c.fillStyle = '#7fc06a'; c.beginPath(); c.moveTo(x, y - 28 * s); c.quadraticCurveTo(x + 16 * s, y - 6 * s, x + 6 * s, y + 18 * s); c.quadraticCurveTo(x, y + 26 * s, x - 6 * s, y + 18 * s); c.quadraticCurveTo(x - 16 * s, y - 6 * s, x, y - 28 * s); c.fill();
      c.fillStyle = '#e8c64a'; for (i = 0; i < 3; i++) circ(c, x - 6 * s + i * 6 * s, y - 6 * s, 1.6 * s);
      return;
    }
    if (st === 'lady') { leafBg(c, x, y); c.fillStyle = '#e08a3a'; oval(c, x, y, 13 * s, 10 * s); c.fillStyle = '#2a2a2a'; for (i = 0; i < 4; i++) circ(c, x - 7 * s + (i % 2) * 14 * s, y - 4 * s + Math.floor(i / 2) * 8 * s, 2 * s); return; }
    if (st === 'ant') { c.fillStyle = '#efe2c0'; oval(c, x, y, 9 * s, 17 * s); nib(c, 'rgba(120,90,50,0.4)', 1); c.beginPath(); c.ellipse(x, y, 9 * s, 17 * s, 0, 0, TAU); c.stroke(); return; }
    c.fillStyle = '#9a4a2a'; oval(c, x, y, 8 * s, 15 * s);
    nib(c, 'rgba(60,20,10,0.5)', 1.2); for (i = -2; i <= 2; i++) sline(c, x - 7 * s, y + i * 5 * s, x + 7 * s, y + i * 5 * s);
  }
  /* a nymph: a small adult without wings, seen from above, head up */
  function nymph(c, x, y, s, st, t) {
    var col = st === 'hopper' ? '#8ac24a' : st === 'dragon' ? '#7a7a4a' : st === 'cricket' ? '#5a4632' : st === 'mantis' ? '#9fd06a' : st === 'earwig' ? '#a8784a' : '#7ab04a';
    var leg = Math.sin(t * 6) * 2 * s, i;
    nib(c, col, 2 * s);
    for (i = -1; i <= 1; i++) { sline(c, x - 5 * s, y + i * 6 * s, x - 13 * s, y + i * 8 * s + leg); sline(c, x + 5 * s, y + i * 6 * s, x + 13 * s, y + i * 8 * s - leg); }
    if (st === 'hopper' || st === 'cricket') { nib(c, col, 3 * s); sline(c, x - 4 * s, y + 8 * s, x - 14 * s, y + 22 * s); sline(c, x + 4 * s, y + 8 * s, x + 14 * s, y + 22 * s); }
    if (st === 'mantis') { nib(c, col, 2.5 * s); sline(c, x - 3 * s, y - 10 * s, x - 10 * s, y - 20 * s); sline(c, x + 3 * s, y - 10 * s, x + 10 * s, y - 20 * s); }
    c.fillStyle = col;
    oval(c, x, y + 10 * s, (st === 'dragon' || st === 'bug' ? 8 : 5) * s, (st === 'mantis' ? 14 : 11) * s);
    oval(c, x, y - 2 * s, 5 * s, 6 * s);
    circ(c, x, y - 10 * s, (st === 'dragon' ? 6 : 4) * s);
    if (st === 'dragon') { c.fillStyle = '#3a3a2a'; circ(c, x - 4 * s, y - 12 * s, 2 * s); circ(c, x + 4 * s, y - 12 * s, 2 * s); }
    if (st === 'earwig') { nib(c, '#6a4a2a', 2 * s); c.beginPath(); c.moveTo(x - 2 * s, y + 20 * s); c.quadraticCurveTo(x - 6 * s, y + 28 * s, x - 1 * s, y + 31 * s); c.moveTo(x + 2 * s, y + 20 * s); c.quadraticCurveTo(x + 6 * s, y + 28 * s, x + 1 * s, y + 31 * s); c.stroke(); }
    nib(c, col, 1.2 * s);
    var an = st === 'cricket' ? 22 : 12;
    sline(c, x - 2 * s, y - 13 * s, x - 8 * s, y - (13 + an) * s); sline(c, x + 2 * s, y - 13 * s, x + 8 * s, y - (13 + an) * s);
  }
  var EGG_BG = { hopper: 'soil', cricket: 'soil', dragon: 'water', earwig: 'soil', ant: 'soil', maggot: 'soil' };
  /* the row of stages: the young of C, then the adult; f is how far along (0 to 1) */
  function stages(c, C, t, f) {
    var full = C.k === 'complete', names = full ? ['egg', 'larva', 'pupa', 'adult'] : ['egg', 'nymph', 'adult'];
    var n = names.length, W = full ? 84 : 104, step = 400 / n, y = 168;
    for (var i = 0; i < n; i++) {
      var a = clamp(f * (n + 0.6) - i, 0, 1);
      if (a <= 0) break;
      var x = 10 + step * (i + 0.5), nm = names[i];
      c.save(); c.globalAlpha *= ease(a);
      var b = nm === 'egg' ? (EGG_BG[C.st] || 'leaf') : nm === 'nymph' && C.st === 'dragon' ? 'water' : nm === 'adult' ? 'sky' : 'leaf';
      bg(c, x, y, W, 112, b);
      nib(c, 'rgba(0,0,0,0.25)', 1.5); c.strokeRect(x - W / 2, y - 56, W, 112);
      if (nm === 'egg') eggs(c, x, y, 1, C.st);
      else if (nm === 'larva') larva(c, x, y, 1, C.st, t);
      else if (nm === 'pupa') pupa(c, x, y, 1, C.st);
      else if (nm === 'nymph') nymph(c, x, y, 1.15, C.st, t);
      else bug(c, C.bug, x, y, C.as, t);
      c.fillStyle = '#2a3a20'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText(nm, x, y + 80);
      if (i > 0) arrow(c, x - step + W / 2 + 4, y, x - W / 2 - 10, y, '#4a6a3a', 3);
      c.restore();
    }
    /* and round again: the adult lays eggs of its own */
    var r = clamp(f * (n + 0.6) - n, 0, 0.6) / 0.6;
    if (r > 0) {
      c.save(); c.globalAlpha *= r;
      nib(c, '#4a6a3a', 3); c.setLineDash([7, 7]); c.beginPath(); c.moveTo(10 + step * (n - 0.5), y + 98); c.quadraticCurveTo(210, y + 156, 10 + step * 0.5 + 8, y + 106); c.stroke(); c.setLineDash([]);
      arrow(c, 10 + step * 0.5 + 16, y + 108, 10 + step * 0.5 + 6, y + 102, '#4a6a3a', 3);
      c.restore();
    }
  }
  /* each card's picture before and after: the insect (or its case or its young) large, then the row */
  function picture(c, C, t, e) {
    rect(c, '#dfeccf', 10, 40, 400, 296);
    c.fillStyle = 'rgba(120,170,90,0.25)'; for (var i = 0; i < 10; i++) oval(c, 30 + (i * 83) % 360, 60 + (i * 47) % 260, 20, 8);
    var big = 1 - e;
    if (big > 0) {
      c.save(); c.globalAlpha *= big;
      if (C.id === 'pupa') pupa(c, 210, 196, 2.4, 'cat');
      else bug(c, C.bug, 210, 190, C.as * 2, t);
      c.restore();
    }
    if (e > 0) stages(c, C, t, clamp((t - 0.3) / 2.4, 0, 1));
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#4a5a3a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c4d4b0', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    var e = play ? clamp((t - 0.2) / 0.5, 0, 1) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    picture(c, C, play ? t : 0, e);
    c.restore();
  }

  /* the key at the side: the two kinds and their stages, the one it is lit up */
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which kind?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 160 + i * 96, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 36, 156, 80);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 508, y - 12, 150);
      cfont(c, '700 15px Nunito, sans-serif'); c.fillText(i ? 'egg, nymph,' : 'egg, larva,', 508, y + 10, 150); c.fillText(i ? 'adult' : 'pupa, adult', 508, y + 30, 150);
    }
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var MM = GG.Metamorph = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, metamorph: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 109, 1180, -300, 5, true, 2); },
    labelOf: function () { return ['STAGES', 'insect stages board']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out how each insect grows up' : 'Tap to look at today\u2019s insect stages cards';
    },

    /* ---------- in the world ---------- */
    /* a big green leaf on a stand, with a caterpillar crawling up it and an orange butterfly at the tip. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#5a8a3a'; c.beginPath(); c.moveTo(-17, -20); c.quadraticCurveTo(-16, -44, 17, -42); c.quadraticCurveTo(16, -20, -17, -20); c.fill();
        GG.dr.nib(c, '#3a5a22', 0.9); GG.dr.sline(c, -15, -22, 14, -40);
        c.fillStyle = '#9fd26a'; for (var i = 0; i < 4; i++) { c.beginPath(); c.arc(-11 + i * 3.2, -26 - i * 0.6, 1.9, 0, TAU); c.fill(); }
        c.fillStyle = '#f08a2a'; c.beginPath(); c.ellipse(4, -37, 5, 3.4, -0.5, 0, TAU); c.ellipse(10, -37, 5, 3.4, 0.5, 0, TAU); c.fill();
        c.fillStyle = '#2a2a2a'; c.fillRect(6.4, -41, 1.3, 7);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('mm-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(MM, {
    key: 'metamorph', pre: 'mm', per: PER_DAY, order: order, qs: QS, facts: GG.METAMORPH_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Insects change as they grow up. Complete metamorphosis has four stages: egg, larva, pupa and adult. Incomplete metamorphosis has three: egg, nymph and adult. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of metamorphosis is it?';
    },
    run: 'Watch it grow up\u2026', more: 'And a question about how insects grow:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the insect stages board: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(MM, { key: 'metamorph', pre: 'mm', hint: 'Near here there is a little board with pictures of an insect growing up. Which kind of metamorphosis is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
