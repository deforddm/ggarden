/* Guin's Garden - v1.192: Taproot, fibrous or aerial roots?

   A root box on a stand: a clear box of soil with a little plant in it, so
   its roots show through the side. Each day three cards come up, one at a
   time, out of twelve: a dandelion, a root kept for life, the first root
   of a seed, a seedling with two seed leaves, lawn grass, roots that hold
   the soil, a seedling with one seed leaf, roots near the surface, corn's
   prop roots, an orchid on a tree, a banyan tree and a screwpine. She
   says whether its roots are a taproot, fibrous roots or aerial roots.
   Then the roots grow into the picture, under the soil or in the air.
   Every fact was checked (December 2026):
   - OpenStax Biology, "Roots": a tap root system has a main root that
     grows down vertically, from which many smaller lateral roots arise;
     dandelions are a good example, their tap roots usually break off when
     you try to pull them; a fibrous root system forms a dense network of
     roots that helps prevent soil erosion, lawn grasses being a good
     example; dicots have a tap root system and monocots a fibrous one;
     aerial roots and prop roots are two forms of aboveground roots that
     give extra support; in screwpine, prop roots grow from the nodes; the
     epiphytic roots of orchids have a spongy tissue to soak up moisture;
     the banyan tree begins life in the branches of a host tree, and its
     aerial roots reach down to the ground and support it.
   - University of Minnesota, Horticulture open textbook, "Roots": a tap
     root is kept for the whole life of the plant; fibrous roots are thin,
     extensive and weblike, excellent at holding soil in place, and stay
     close to the surface; grasses are planted where soil washes away; in
     corn, roots form from the stem above the soil and angle down to it;
     roots anchor the plant and take in water and nutrients.
   - OpenStax Biology 2e, "Angiosperms": monocots have a single seed leaf
     (cotyledon), and many fibrous roots with no main tap root; eudicots
     have two seed leaves, and are usually anchored by one main root that
     grows from the seed's first root (the radicle).
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.roots = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, poly = GG.dr.poly, circ = GG.dr.circ, ell = GG.dr.ell;
  var TAU = Math.PI * 2;
  var WAIT = 3615;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'tap', name: 'Taproot', short: 'Taproot', secret: 'One main root' },
    { id: 'fibrous', name: 'Fibrous roots', short: 'Fibrous', secret: 'A web of thin roots' },
    { id: 'aerial', name: 'Aerial roots', short: 'Aerial', secret: 'Roots in the air' }
  ];
  /* look: what the picture shows. dandelion, flower: a plant with its
     leaves and flower; seed: a seed just sprouting; two, one: a seedling
     with two or one seed leaves; grass: a lawn; slope: grass on a bank;
     corn: a tall stalk; orchid: an orchid on a branch; banyan: a big tree;
     screwpine: a spiky tree on stilts */
  var CARDS = [
    { id: 'dandelion', k: 'tap', name: 'A dandelion', look: 'dandelion', ask: 'A weed whose long root usually snaps off when you try to pull it up.',
      says: 'Taproot! A dandelion has a long taproot, so it often breaks off when you pull the weed.' },
    { id: 'life', k: 'tap', name: 'Kept for life', look: 'flower', ask: 'One main root that the plant keeps for its whole life, with smaller roots branching off it.',
      says: 'Taproot! A taproot is one main root, kept for the whole life of the plant.' },
    { id: 'first', k: 'tap', name: 'The first root', look: 'seed', ask: 'The first root to come out of a seed keeps growing down and becomes the main root.',
      says: 'Taproot! In many plants the seed\u2019s first root grows on into one main root.' },
    { id: 'two', k: 'tap', name: 'Two seed leaves', look: 'two', ask: 'A seedling that opens two seed leaves, usually held in place by one main root.',
      says: 'Taproot! Plants that start with two seed leaves usually grow one main root.' },
    { id: 'lawn', k: 'fibrous', name: 'Lawn grass', look: 'grass', ask: 'A lawn: lots of grass plants, each with a thick tangle of thin roots and no main one.',
      says: 'Fibrous roots! Lawn grasses have fibrous roots: a dense network of thin roots.' },
    { id: 'hold', k: 'fibrous', name: 'Holds the soil', look: 'slope', ask: 'Roots planted on a bank to hold the soil so that rain does not wash it away.',
      says: 'Fibrous roots! Thin, weblike roots are excellent at holding soil in place, so grasses are planted where soil washes away.' },
    { id: 'one', k: 'fibrous', name: 'One seed leaf', look: 'one', ask: 'A seedling that opens just one seed leaf, like grass, a lily or a palm.',
      says: 'Fibrous roots! Plants that start with one seed leaf grow many thin roots and no main one.' },
    { id: 'shallow', k: 'fibrous', name: 'Near the surface', look: 'grass', ask: 'Lots of thin roots that spread out and stay close to the top of the soil.',
      says: 'Fibrous roots! Fibrous roots spread out like a web and stay close to the surface.' },
    { id: 'corn', k: 'aerial', name: 'Props on corn', look: 'corn', ask: 'Roots that grow from a corn stalk above the soil, then angle down into it.',
      says: 'Aerial roots! Corn grows prop roots from its stalk above the ground. They angle down into the soil and help hold it up.' },
    { id: 'orchid', k: 'aerial', name: 'An orchid on a tree', look: 'orchid', ask: 'Roots that dangle in the air from an orchid growing on a branch, soaking up moisture.',
      says: 'Aerial roots! An orchid on a tree has roots in the air, with a spongy skin that soaks up moisture.' },
    { id: 'banyan', k: 'aerial', name: 'A banyan tree', look: 'banyan', ask: 'A tree that starts high in another tree\u2019s branches and sends roots down to the ground.',
      says: 'Aerial roots! A banyan\u2019s roots grow down from its branches to the ground and help hold the tree up.' },
    { id: 'screwpine', k: 'aerial', name: 'A screwpine', look: 'screwpine', ask: 'A tree that stands on roots growing out of its trunk above the ground, like stilts.',
      says: 'Aerial roots! A screwpine\u2019s prop roots grow out of its trunk above the ground and hold it up.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'tap', q: 'What is a taproot?',
      opts: ['One main root that grows down, with smaller ones off it', 'Lots of thin roots', 'Roots in the air'], right: 0,
      why: 'A taproot is one main root growing down, with smaller roots branching off it.' },
    { id: 'fibrous', q: 'What are fibrous roots like?',
      opts: ['A web of thin roots', 'One thick root going deep', 'Roots that hang from branches'], right: 0,
      why: 'Fibrous roots are thin and spread out like a web, with no main root.' },
    { id: 'aerial', q: 'Where do aerial roots grow?',
      opts: ['Above the ground', 'Deep under the soil', 'Inside a seed'], right: 0,
      why: 'Aerial roots grow above the ground, from a stem, a trunk or a branch.' },
    { id: 'dandelion', q: 'Why does a dandelion often snap when you pull it up?',
      opts: ['Its long taproot breaks', 'It has no roots', 'Its flowers hold on'], right: 0,
      why: 'A dandelion has a long taproot, which usually breaks off when you pull the weed.' },
    { id: 'soil', q: 'Which roots are best at holding soil in place?',
      opts: ['Fibrous roots', 'Aerial roots', 'A single taproot'], right: 0,
      why: 'Thin, weblike fibrous roots are excellent at holding soil, so grasses are planted where soil washes away.' },
    { id: 'grass', q: 'What kind of roots does lawn grass have?',
      opts: ['Fibrous roots', 'A taproot', 'Aerial roots'], right: 0,
      why: 'Lawn grasses have fibrous roots, a dense network of thin roots.' },
    { id: 'orchid', q: 'What helps an orchid\u2019s aerial roots take in moisture?',
      opts: ['A spongy skin', 'A thick coat of wax', 'Sharp thorns'], right: 0,
      why: 'An orchid\u2019s aerial roots have a spongy tissue that soaks up moisture.' },
    { id: 'jobs', q: 'Which of these do roots do?',
      opts: ['Hold the plant in place and take in water', 'Make the flowers smell', 'Catch sunlight'], right: 0,
      why: 'Roots anchor a plant and take in water and nutrients from the soil.' }
  ];
  GG.ROOT_FACTS = [
    'Roots hold a plant in place and take in water and nutrients from the soil. Some roots store energy too.',
    'A taproot is one main root that grows straight down, with smaller roots branching off it. The plant keeps it for its whole life.',
    'A dandelion has a long taproot. It usually snaps off when you try to pull the weed up.',
    'Fibrous roots are thin and spread out like a web, close to the top of the soil. Lawn grasses have fibrous roots.',
    'Fibrous roots are excellent at holding soil in place, so grasses are planted where soil might wash away.',
    'Plants whose seeds open one seed leaf, like grasses, lilies and palms, grow fibrous roots. Plants that open two seed leaves usually grow one main root.',
    'Aerial roots grow above the ground. Corn grows prop roots from its stalk that angle down into the soil, and a screwpine stands on prop roots like stilts.',
    'An orchid growing on a tree has aerial roots with a spongy skin that soaks up moisture.',
    'A banyan tree starts life high in the branches of another tree. Its aerial roots grow down to the ground and help hold it up.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('roots', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336, GY = 196;
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  var ROOT = '#f2e4c6', EDGE = 'rgba(70,46,24,0.7)';
  /* ground height at x: flat, or sloping for the bank */
  function gy(look, x) { return look === 'slope' ? 150 + (x - L) * 0.22 : GY; }
  /* a root as a line that thins out, drawn twice: a dark edge and a pale middle */
  function rootLine(c, P, w, f) {
    if (f <= 0) return;
    var n = Math.max(2, Math.round(P.length * f));
    for (var k = 0; k < 2; k++) {
      nib(c, k ? ROOT : EDGE, k ? w : w + 2); c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(P[0][0], P[0][1]);
      for (var i = 1; i < n; i++) c.lineTo(P[i][0], P[i][1]);
      c.stroke();
    }
  }
  /* a wandering path from x, y heading at angle a for len, in steps */
  function path(R0, x, y, a, len, wob) {
    var P = [[x, y]], st = 10;
    for (var d = 0; d < len; d += st) { a += (R0() - 0.5) * wob; x += Math.cos(a) * st; y += Math.sin(a) * st; P.push([x, y]); }
    return P;
  }
  /* one main root going down, with side roots */
  function taproot(c, x, y, len, e, seed) {
    var R0 = rng(seed || 7), main = path(R0, x, y, Math.PI / 2, len, 0.25), i;
    rootLine(c, main, 7, e);
    for (i = 2; i < main.length - 1; i++) {
      if (i / main.length > e) break;
      var side = i % 2 ? -1 : 1, sl = 24 + R0() * 30 * (1 - i / main.length);
      var sp = path(R0, main[i][0], main[i][1], Math.PI / 2 + side * (0.9 + R0() * 0.4), sl, 0.6);
      rootLine(c, sp, 2, clamp((e - i / main.length) * 3, 0, 1));
    }
  }
  /* many thin roots spreading from a base */
  function fibrous(c, x, y, size, e, seed) {
    var R0 = rng(seed || 3);
    for (var i = 0; i < 16; i++) {
      var a = Math.PI / 2 + (i / 15 - 0.5) * 2.6 + (R0() - 0.5) * 0.2, len = size * (0.55 + R0() * 0.5) * (1 - 0.4 * Math.abs(i / 15 - 0.5));
      var P = path(R0, x + (R0() - 0.5) * 6, y, a, len, 0.7);
      rootLine(c, P, 1.8, e);
      if (P.length > 3 && e > 0.5) rootLine(c, path(R0, P[2][0], P[2][1], a + (R0() - 0.5) * 1.6, len * 0.35, 0.8), 1.2, (e - 0.5) * 2);
    }
  }
  /* a root in the air, from x0, y0 down to x1, y1, grown by e */
  function hang(c, x0, y0, x1, y1, w, e, bend) {
    var P = [], n = 14;
    for (var i = 0; i <= n; i++) { var f = i / n; P.push([x0 + (x1 - x0) * f + Math.sin(f * Math.PI) * (bend || 0), y0 + (y1 - y0) * f]); }
    for (var k = 0; k < 2; k++) {
      nib(c, k ? '#d8cca8' : 'rgba(70,56,30,0.75)', k ? w : w + 2); c.lineCap = 'round';
      c.beginPath(); c.moveTo(P[0][0], P[0][1]);
      for (i = 1; i <= Math.round(n * e); i++) c.lineTo(P[i][0], P[i][1]);
      c.stroke();
    }
  }
  function leaf(c, x, y, a, len, wd, col) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = col; c.beginPath(); c.moveTo(0, 0);
    c.quadraticCurveTo(len * 0.5, -wd, len, 0); c.quadraticCurveTo(len * 0.5, wd, 0, 0); c.fill();
    c.restore();
  }
  function stem(c, x0, y0, x1, y1, w, col) { nib(c, col || '#4e8a3a', w); c.lineCap = 'round'; sline(c, x0, y0, x1, y1); }
  function grassTuft(c, x, y, h, R0) {
    for (var i = 0; i < 7; i++) {
      var a = (i / 6 - 0.5) * 0.9 + (R0() - 0.5) * 0.2, l = h * (0.7 + R0() * 0.4);
      nib(c, i % 2 ? '#5ea844' : '#4a9238', 3); c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.sin(a) * l * 0.4, y - l * 0.6, x + Math.sin(a) * l, y - l * Math.cos(a)); c.stroke();
    }
  }
  function label(c, s, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, 300) + 18;
    c.fillStyle = 'rgba(30,26,20,0.72)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, 300);
  }
  var SAYS = { tap: 'one main root growing down', fibrous: 'a web of thin roots', aerial: 'roots growing above the ground' };

  /* draws a card's plant; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#2e3a26'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8c4b4', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var look = C.look, e = play ? ease(clamp((t - 0.3) / 1.4, 0, 1)) : 0, R0 = rng(41), i, x;
    var sky = c.createLinearGradient(0, TOP, 0, GY);
    sky.addColorStop(0, '#9fd0ee'); sky.addColorStop(1, '#e4f4fa');
    c.fillStyle = sky; c.fillRect(L, TOP, R - L, BOT - TOP);
    /* the soil, seen from the side as if through glass */
    var sg = c.createLinearGradient(0, 150, 0, BOT);
    sg.addColorStop(0, '#8a6440'); sg.addColorStop(1, '#5a3e26');
    c.fillStyle = sg; c.beginPath(); c.moveTo(L, gy(look, L));
    for (x = L; x <= R; x += 20) c.lineTo(x, gy(look, x));
    c.lineTo(R, BOT); c.lineTo(L, BOT); c.closePath(); c.fill();
    c.fillStyle = 'rgba(40,26,14,0.35)';
    for (i = 0; i < 60; i++) { x = L + R0() * 400; var y = gy(look, x) + 6 + R0() * 140; ell(c, x, y, 1.5 + R0() * 2, 1 + R0() * 1.5); }
    switch (look) {
      case 'dandelion': case 'flower':
        taproot(c, 210, GY, look === 'dandelion' ? 128 : 112, e, look === 'dandelion' ? 7 : 11);
        if (look === 'dandelion') {
          for (i = 0; i < 6; i++) leaf(c, 210, GY - 2, Math.PI + (i / 5) * Math.PI * 0.9 + 0.15, 58, 9, i % 2 ? '#4a9238' : '#5ea844');
          stem(c, 210, GY - 4, 214, 104, 3);
          c.fillStyle = '#f4c21c'; circ(c, 214, 98, 16); c.fillStyle = '#f8d84a'; circ(c, 214, 98, 9);
        } else {
          stem(c, 210, GY, 206, 96, 4);
          leaf(c, 208, 160, -0.6, 44, 11, '#5ea844'); leaf(c, 208, 136, Math.PI + 0.6, 40, 10, '#4a9238');
          c.fillStyle = '#e8708a'; for (i = 0; i < 6; i++) { var a = i / 6 * TAU; circ(c, 206 + Math.cos(a) * 12, 90 + Math.sin(a) * 12, 9); }
          c.fillStyle = '#f8d84a'; circ(c, 206, 90, 8);
        }
        break;
      case 'seed':
        c.fillStyle = '#c89a5a'; ell(c, 210, GY + 26, 16, 10); nib(c, 'rgba(70,46,24,0.6)', 1.5); c.beginPath(); c.ellipse(210, GY + 26, 16, 10, 0, 0, TAU); c.stroke();
        stem(c, 210, GY + 18, 212, GY - 22, 3);
        leaf(c, 212, GY - 22, -0.5, 14, 4, '#7cc05a');
        taproot(c, 210, GY + 34, 96, e, 5);
        break;
      case 'two':
        stem(c, 210, GY, 210, GY - 54, 4);
        c.fillStyle = '#6ab84a'; ell(c, 190, GY - 58, 20, 10); ell(c, 230, GY - 58, 20, 10);
        taproot(c, 210, GY, 112, e, 13);
        break;
      case 'one':
        nib(c, '#5ea844', 5); c.lineCap = 'round'; c.beginPath(); c.moveTo(210, GY); c.quadraticCurveTo(214, GY - 50, 236, GY - 82); c.stroke();
        fibrous(c, 210, GY, 74, e, 9);
        break;
      case 'grass': case 'slope':
        for (i = 0; i < 6; i++) {
          x = 40 + i * 66 + (R0() - 0.5) * 14;
          var g0 = gy(look, x);
          fibrous(c, x, g0, look === 'slope' ? 70 : 58, e, 20 + i);
        }
        for (i = 0; i < 6; i++) { x = 40 + i * 66; grassTuft(c, x, gy(look, x) + 1, 34, R0); }
        if (look === 'slope') {
          /* rain on the bank */
          nib(c, 'rgba(70,120,190,0.55)', 2);
          for (i = 0; i < 18; i++) { x = 20 + R0() * 380; var ry = 50 + ((R0() * 90 + (play ? t * 120 : 0)) % 90); sline(c, x, ry, x - 3, ry + 10); }
        }
        break;
      case 'corn':
        stem(c, 210, GY, 210, 62, 10, '#7aa83e');
        for (i = 0; i < 5; i++) leaf(c, 210, 170 - i * 24, i % 2 ? Math.PI + 0.5 : -0.5, 70, 8, i % 2 ? '#6a9a34' : '#86b448');
        nib(c, 'rgba(60,90,30,0.6)', 1.5); for (i = 0; i < 3; i++) sline(c, 204, GY - 12 - i * 14, 216, GY - 12 - i * 14);
        for (i = 0; i < 3; i++) {
          var ny = GY - 12 - i * 14, sp = 26 + i * 16;
          hang(c, 205, ny, 210 - sp, GY + 8, 3.5, e, -4); hang(c, 215, ny, 210 + sp, GY + 8, 3.5, e, 4);
        }
        break;
      case 'orchid':
        /* a branch across the picture, the orchid sitting on it */
        nib(c, '#6a4a2e', 22); c.lineCap = 'round'; sline(c, L - 10, 108, R + 10, 124);
        nib(c, 'rgba(255,255,255,0.12)', 6); sline(c, L - 10, 102, R + 10, 118);
        leaf(c, 200, 108, Math.PI + 0.3, 46, 12, '#4e8a3a'); leaf(c, 214, 110, -0.25, 52, 13, '#5e9a44');
        stem(c, 208, 104, 236, 62, 2.5);
        c.fillStyle = '#e48ad0'; for (i = 0; i < 3; i++) { var fx = 220 + i * 10, fy = 76 - i * 7; circ(c, fx, fy, 7); c.fillStyle = '#f4c0e8'; circ(c, fx, fy, 3); c.fillStyle = '#e48ad0'; }
        for (i = 0; i < 7; i++) hang(c, 188 + i * 7, 118, 172 + i * 12, 170 + (i % 3) * 22, 3.2, e, (i - 3) * 3);
        break;
      case 'banyan':
        nib(c, '#6a4a2e', 18); c.lineCap = 'round'; sline(c, 210, GY, 210, 110);
        nib(c, '#6a4a2e', 9); sline(c, 210, 120, 110, 96); sline(c, 210, 120, 320, 92);
        c.fillStyle = '#3e7a34'; for (i = 0; i < 9; i++) ell(c, 80 + i * 32, 76 + (i % 2) * 8, 34, 24);
        c.fillStyle = '#4e8e3e'; for (i = 0; i < 7; i++) ell(c, 100 + i * 36, 70, 22, 15);
        for (i = 0; i < 6; i++) { var bx = 120 + i * 38 + (i > 2 ? 18 : 0); hang(c, bx, 100, bx + (i % 2 ? 3 : -3), GY + 4, i % 3 ? 3 : 5, e, 0); }
        break;
      case 'screwpine':
        /* the trunk lifted on stilt roots */
        nib(c, '#7a6040', 10); c.lineCap = 'round'; sline(c, 210, GY - 70, 216, 104);
        for (i = 0; i < 9; i++) { var la = -Math.PI / 2 + (i / 8 - 0.5) * 2.6; leaf(c, 216, 104, la, 62, 5, i % 2 ? '#4e8a3a' : '#66a04a'); }
        for (i = 0; i < 5; i++) hang(c, 210 + (i - 2) * 2, GY - 70 + Math.abs(i - 2) * 8, 210 + (i - 2) * 30, GY + 6, 5, e, (i - 2) * 6);
        if (e < 0.4) { nib(c, '#7a6040', 10); sline(c, 210, GY, 210, GY - 72); }
        break;
    }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, C.k === 'aerial' ? 316 : 58);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: a little picture of each kind */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#7a5a3a', x - 18, y - 4, 36, 22); rect(c, '#bfe3f2', x - 18, y - 20, 36, 16);
    if (id === 'tap') {
      nib(c, '#4e8a3a', 2.5); sline(c, x, y - 4, x, y - 15);
      nib(c, ROOT, 3.5); sline(c, x, y - 4, x, y + 16); nib(c, ROOT, 1.5); sline(c, x, y + 4, x - 7, y + 9); sline(c, x, y + 9, x + 7, y + 14);
    } else if (id === 'fibrous') {
      nib(c, '#4e8a3a', 2.5); sline(c, x, y - 4, x, y - 15);
      nib(c, ROOT, 1.5); for (var i = 0; i < 6; i++) sline(c, x, y - 4, x + (i - 2.5) * 6, y + 7 + (i % 2) * 4);
    } else {
      nib(c, '#6a4a2e', 4); sline(c, x, y - 4, x, y - 20);
      nib(c, '#d8cca8', 2); sline(c, x, y - 14, x - 10, y - 3); sline(c, x, y - 14, x + 10, y - 3); sline(c, x, y - 10, x - 5, y - 3);
    }
    c.restore();
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which roots?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 150 + i * 62, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 432, y - 24, 152, 48);
      icon(c, K.id, 458, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 528, y, 100);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var RO = GG.Roots = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, roots: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 119, 300, -1180, 5, true, 2); },
    labelOf: function () { return ['ROOTS', 'root box']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out what kind of roots each plant has' : 'Tap to look at today\u2019s root cards';
    },

    /* ---------- in the world ---------- */
    /* a clear box of brown soil on a stand, a green sprout on top and pale
       roots showing through the side. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#7a5434'; c.fillRect(-12, -30, 24, 16);
        c.fillStyle = 'rgba(220,240,255,0.35)'; c.fillRect(-12, -34, 24, 4);
        GG.dr.nib(c, '#dfe8ee', 1.4); c.strokeRect(-12, -34, 24, 20);
        GG.dr.nib(c, '#f2e4c6', 1.6); GG.dr.sline(c, 0, -30, 0, -17); GG.dr.sline(c, 0, -26, -5, -21); GG.dr.sline(c, 0, -23, 5, -18);
        GG.dr.nib(c, '#4e9a3a', 2); GG.dr.sline(c, 0, -30, 0, -40);
        c.fillStyle = '#5eb044'; c.beginPath(); c.ellipse(-4, -41, 4.5, 2.2, -0.4, 0, TAU); c.fill(); c.beginPath(); c.ellipse(4, -41, 4.5, 2.2, 0.4, 0, TAU); c.fill();
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('ro-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(RO, {
    key: 'roots', pre: 'ro', per: PER_DAY, order: order, qs: QS, facts: GG.ROOT_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Roots come in different shapes: a taproot is one main root growing down, fibrous roots are a web of thin roots, and aerial roots grow above the ground. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it a taproot, fibrous roots or aerial roots?';
    },
    run: 'Watch the roots grow\u2026', more: 'And a question about roots:',
    note: function (D, qn) { return 'Days at the root box: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(RO, { key: 'roots', pre: 'ro', hint: 'Near here there is a little root box. Does each plant have a taproot, fibrous roots or aerial roots?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
