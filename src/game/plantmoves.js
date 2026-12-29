/* Guin's Garden - v1.432: Mimosa, prayer, telegraph or resurrection plant?

   A board of plants that move: Mimosa (the sensitive plant), the prayer
   plant, the telegraph plant and the resurrection plant. Each day three
   cards come up, each about one of them, and she says which plant it is
   about. On the board on the right, the card's plant comes to life: a
   Mimosa leaf folds up when a fingertip touches it and opens again, the
   prayer plant's leaves rise up as night falls, the telegraph plant's
   little side leaflets go round and round, and a dry resurrection plant
   opens out green when the rain comes.

   Sources (Wikipedia):
   - Mimosa pudica: its compound leaves quickly fold inward and droop when
     touched or shaken, and re-open a few minutes later; known as sensitive
     plant, action plant, humble plant, shameplant, touch-me-not and shy
     plant; the foliage closes during darkness and reopens in light; native
     to the Caribbean and South and Central America; pale pink or purple,
     round flower heads; pudica, Latin for bashful or shrinking; the
     pulvinus, whose cells gain and lose turgor as water moves in and out.
   - Maranta leuconeura: known as the prayer plant for its daily,
     sunlight-dependent movements, its leaves folding upright at night as
     if in prayer; native to the tropical forests of Brazil; leuconeura
     means white-veined; broad, oval, two-coloured, fairly shiny leaves,
     their undersides light green to deep red; it spreads sideways,
     carpeting a small area of forest floor; its flowers have a trigger
     that quickly closes the entrance with a curling part; a well-known
     houseplant in temperate countries, often used in shopping centres.
   - Codariocalyx motorius: the telegraph plant, dancing plant or
     semaphore plant, its leaflets' turning likened to a semaphore
     telegraph; small side leaflets that move fast enough to be seen with
     the naked eye, going round in about three to five minutes; one of the
     few plants capable of rapid movement, possibly to make the most of the
     light by tracking the sun; a tropical Asian shrub of the pea family;
     described in Charles Darwin's 1880 The Power of Movement in Plants.
   - Selaginella lepidophylla: the resurrection plant, false rose of
     Jericho or dinosaur plant; in dry weather its stems curl into a tight
     ball, uncurling only when wet; it can survive for several years and
     lose up to 95% of its water without harm; native to the Chihuahuan
     Desert of the United States and Mexico; sold as a novelty; of the
     spikemoss family, with no flowers or seeds, making spores.
   (Young sunflowers following the sun are already in the meadow's notes,
   and Darwin's book about roots is on the bean board, so this board says
   only what it says of the telegraph plant.)

   Other files: index.html (#screen-plantmoves), css/style.css
   (#xl-stage), src/data/changelog.js and the notebook's topic list
   (Plants and fungi, with the forests). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(36,78,52,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10815;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'mim', name: 'Mimosa', short: 'Mimosa', secret: 'Folds when touched' },
    { id: 'pra', name: 'Prayer plant', short: 'Prayer plant', secret: 'Folds up at night' },
    { id: 'tel', name: 'Telegraph plant', short: 'Telegraph', secret: 'Dancing leaflets' },
    { id: 'res', name: 'Resurrection plant', short: 'Resurrection', secret: 'Curls up when dry' }
  ];
  var CARDS = [
    { id: 'touchfold', k: 'mim', name: 'Touch and it folds', ask: 'Touch or shake its leaves, and they quickly fold inward and droop, then open again a few minutes later.',
      says: 'Mimosa! It is also called the sensitive plant.' },
    { id: 'shyplant', k: 'mim', name: 'The shy plant', ask: 'Part of its Latin name, pudica, means bashful or shrinking, and one of its many names is the shy plant.',
      says: 'Mimosa! Another of its names is touch-me-not.' },
    { id: 'pompoms', k: 'mim', name: 'Pink pompoms', ask: 'Its flowers grow in little round heads of pale pink or purple, like tiny pompoms.',
      says: 'Mimosa! It comes from the Caribbean and South and Central America.' },
    { id: 'handstogether', k: 'pra', name: 'Hands together', ask: 'Each night its leaves fold up and stand upright, as if they were hands put together to pray.',
      says: 'Prayer plant! In the daylight its leaves lie open again.' },
    { id: 'whiteveins', k: 'pra', name: 'White veins', ask: 'Part of its Latin name, leuconeura, means white-veined, from the pale lines on its leaves.',
      says: 'Prayer plant! Its broad leaves are two colours, and shiny.' },
    { id: 'carpet', k: 'pra', name: 'A carpet of leaves', ask: 'In the forests of Brazil it spreads out sideways, carpeting a whole small patch of the forest floor.',
      says: 'Prayer plant! Many people grow it indoors, as a houseplant.' },
    { id: 'seeitmove', k: 'tel', name: 'Watch it move', ask: 'Its small side leaflets move fast enough for you to see them moving with your own eyes.',
      says: 'Telegraph plant! It is one of the few plants that can move quickly.' },
    { id: 'roundin3', k: 'tel', name: 'Round in 3 minutes', ask: 'Each of its little side leaflets goes round and round, taking about three to five minutes each time.',
      says: 'Telegraph plant! Another of its names is the dancing plant.' },
    { id: 'darwinbook', k: 'tel', name: 'In Darwin\u2019s book', ask: 'Charles Darwin wrote about it in detail in his 1880 book, The Power of Movement in Plants.',
      says: 'Telegraph plant! It grows wild in tropical Asia.' },
    { id: 'balldry', k: 'res', name: 'A ball when dry', ask: 'When the weather is dry, its stems curl up into a tight ball, and they open out again only when they get wet.',
      says: 'Resurrection plant! It grows in the Chihuahuan Desert.' },
    { id: 'yearsdry', k: 'res', name: 'Years without water', ask: 'It can last for several years with no water, losing up to 95% of the water inside it, and come to no harm.',
      says: 'Resurrection plant! Give it water, and it opens up again.' },
    { id: 'sporesnot', k: 'res', name: 'Spores, not seeds', ask: 'It has no flowers and makes no seeds. It makes spores instead.',
      says: 'Resurrection plant! It belongs to the spikemoss family.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'mimfromq', q: 'Where does Mimosa, the sensitive plant, come from?',
      opts: ['South and Central America', 'Northern Europe', 'Antarctica'], right: 0,
      why: 'It comes from the Caribbean and South and Central America.' },
    { id: 'mimdarkq', q: 'When else does Mimosa close its leaves?',
      opts: ['At night', 'At noon', 'In the rain'], right: 0,
      why: 'Its leaves close in the dark, and open again in the light.' },
    { id: 'prafromq', q: 'Where does the prayer plant grow in the wild?',
      opts: ['Brazil', 'Norway', 'Canada'], right: 0,
      why: 'It comes from the tropical forests of Brazil.' },
    { id: 'prahomeq', q: 'In cooler countries, where do people often grow the prayer plant?',
      opts: ['Indoors', 'On mountains', 'Under the sea'], right: 0,
      why: 'It is a well-known houseplant.' },
    { id: 'telnameq', q: 'Which of these is another name for the telegraph plant?',
      opts: ['Dancing plant', 'Singing plant', 'Sleeping plant'], right: 0,
      why: 'It is also called the dancing plant, and the semaphore plant.' },
    { id: 'telwildq', q: 'Where does the telegraph plant grow wild?',
      opts: ['Tropical Asia', 'The Arctic', 'The Sahara'], right: 0,
      why: 'It is a shrub from tropical Asia.' },
    { id: 'resdesertq', q: 'Which desert does the resurrection plant come from?',
      opts: ['Chihuahuan Desert', 'Gobi Desert', 'Sahara'], right: 0,
      why: 'It grows in the Chihuahuan Desert, in the United States and Mexico.' },
    { id: 'resmakeq', q: 'What does the resurrection plant make, instead of seeds?',
      opts: ['Spores', 'Cones', 'Pebbles'], right: 0,
      why: 'It has no flowers or seeds, and makes spores.' }
  ];
  GG.PLANTMOVES_FACTS = [
    'Mimosa, the sensitive plant, is also called the action plant, the humble plant and the touch-me-not.',
    'Mimosa\u2019s leaves fold because water moves in and out of the cells of a part at the base of each leaf, called the pulvinus.',
    'Mimosa\u2019s leaves close in the dark, and open again in the light.',
    'Each of Mimosa\u2019s leaves is made of many small leaflets, in pairs along its stalks.',
    'The prayer plant comes from the tropical forests of Brazil.',
    'The undersides of the prayer plant\u2019s leaves can be light green, or a deep red.',
    'The prayer plant\u2019s flowers have a trigger that quickly curls shut across the way in.',
    'Prayer plants are often grown in shopping centres.',
    'The telegraph plant is a shrub of the pea family, from tropical Asia.',
    'The telegraph plant is named for the way its leaflets turn, like the arms of a semaphore telegraph.',
    'The telegraph plant\u2019s leaflets may move to catch as much light as they can, by following the sun.',
    'The resurrection plant is also called the false rose of Jericho, or the dinosaur plant, and is sold as a novelty.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#8ac4e8', SKY1 = '#e0f2fa', NIGHT0 = '#141c44', NIGHT1 = '#34407a', LEAF = '#4a9a4a', LEAFD = '#2e7a3a', LEAFL = '#7ac05a',
    STALK = '#5a8a3a', POT = '#c8703a', POTD = '#9a5028', SOIL = '#5a3e2a', SAND = '#e8cc8a', SANDD = '#c8a86a', DRY = '#9a7a4a', DRYD = '#6e5232',
    PINK = '#f0a8d0', PINKD = '#d878b0', VEIN = '#f2f6ea', RED = '#a83a4a', SKIN = '#e8b894';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  function poly(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); }
  function sky(c, x, y, w, h) { backdrop(c, x, y, w, h, SKY0, SKY1); }
  /* a leaf, its stalk end at (x, y), pointing at angle a, len long and wid wide */
  function leafShape(c, x, y, a, len, wid, col, vein) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = col || LEAF; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.45, -wid, len, 0); c.quadraticCurveTo(len * 0.45, wid, 0, 0); c.fill();
    if (vein) { nib(c, vein, Math.max(0.6, wid * 0.12)); sline(c, len * 0.06, 0, len * 0.9, 0); }
    c.restore();
  }
  /* a clay pot with soil, its top middle at (x, y), w wide */
  function pot(c, x, y, w) {
    var h = w * 0.8;
    c.fillStyle = POT; poly(c, [[x - w / 2, y], [x + w / 2, y], [x + w * 0.38, y + h], [x - w * 0.38, y + h]]); c.fill();
    c.fillStyle = POTD; c.fillRect(x - w / 2 - 3, y - 2, w + 6, w * 0.16);
    c.fillStyle = SOIL; ell(c, x, y, w / 2, w * 0.07);
  }
  /* one of Mimosa's feathery leaves: a stalk from (x, y) at angle a, len long,
     with n pairs of little leaflets; fold, from 0 (open) to 1 (folded shut),
     closes the leaflets up along the stalk and droops it */
  function mimosaLeaf(c, x, y, a, len, n, fold) {
    var f = clamp(fold || 0, 0, 1), aa = a + f * 0.55;
    c.save(); c.translate(x, y); c.rotate(aa);
    nib(c, STALK, Math.max(0.8, len * 0.025)); sline(c, 0, 0, len, 0);
    for (var i = 0; i < n; i++) {
      var px = len * (0.18 + 0.8 * i / Math.max(1, n - 1)), ll = len * 0.13, sp = (1 - f) * 1.15 + f * 0.12;
      leafShape(c, px, 0, -sp, ll, ll * 0.32, LEAF); leafShape(c, px, 0, sp, ll, ll * 0.32, LEAFD);
    }
    c.restore();
  }
  /* a pink pompom flower head, its middle at (x, y), r across */
  function pompom(c, x, y, r) {
    nib(c, PINKD, Math.max(0.6, r * 0.09));
    for (var i = 0; i < 22; i++) { var a = i * TAU / 22 + (i % 2) * 0.12, l = r * (i % 3 ? 1 : 0.82); sline(c, x, y, x + Math.cos(a) * l, y + Math.sin(a) * l); }
    c.fillStyle = PINK; for (i = 0; i < 22; i++) { var b = i * TAU / 22 + (i % 2) * 0.12, m = r * (i % 3 ? 1 : 0.82); circ(c, x + Math.cos(b) * m, y + Math.sin(b) * m, Math.max(0.6, r * 0.09)); }
    c.fillStyle = PINKD; circ(c, x, y, r * 0.3);
  }
  /* a prayer plant leaf from (x, y) at angle a, len long; its pale middle
     vein and the dark patches either side of it */
  function prayerLeaf(c, x, y, a, len, under) {
    c.save(); c.translate(x, y); c.rotate(a);
    nib(c, STALK, Math.max(0.8, len * 0.04)); sline(c, 0, 0, len * 0.18, 0);
    c.translate(len * 0.16, 0);
    var L = len * 0.84, W = len * 0.3;
    c.fillStyle = under ? RED : '#5aa24a'; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(L * 0.2, -W, L * 0.75, -W, L, 0); c.bezierCurveTo(L * 0.75, W, L * 0.2, W, 0, 0); c.fill();
    if (!under) {
      c.clip();
      c.fillStyle = '#2e6a32'; for (var i = 0; i < 4; i++) { var px = L * (0.22 + i * 0.17); ell(c, px, -W * 0.36, L * 0.045, W * 0.18, 0.4); ell(c, px, W * 0.36, L * 0.045, W * 0.18, -0.4); }
      nib(c, VEIN, Math.max(0.6, len * 0.025)); sline(c, L * 0.03, 0, L * 0.94, 0);
      nib(c, 'rgba(242,246,234,0.7)', Math.max(0.4, len * 0.012));
      for (i = 0; i < 5; i++) { var qx = L * (0.15 + i * 0.16); sline(c, qx, 0, qx + L * 0.1, -W * 0.7); sline(c, qx, 0, qx + L * 0.1, W * 0.7); }
    }
    c.restore();
  }
  /* the telegraph plant: a stalk from (x, y) up at angle a, len long, with
     one big leaflet at its end and two little ones at its sides, swung
     round to angle s */
  function telegraphLeaf(c, x, y, a, len, s) {
    c.save(); c.translate(x, y); c.rotate(a);
    nib(c, STALK, Math.max(0.8, len * 0.04)); sline(c, 0, 0, len * 0.42, 0);
    leafShape(c, len * 0.4, 0, 0, len * 0.62, len * 0.16, LEAF, LEAFL);
    var sw = Math.sin(s || 0), cw = Math.cos(s || 0);
    [-1, 1].forEach(function (q) {
      var ang = q * (1.1 + 0.6 * sw), l = len * 0.24 * (0.75 + 0.25 * Math.abs(cw));
      leafShape(c, len * 0.36, q * len * 0.02, ang, l, len * 0.06, q < 0 ? LEAFL : LEAF);
    });
    c.restore();
  }
  /* the resurrection plant at (x, y): open from 0 (a dry brown ball) to 1
     (a flat green rosette), r across */
  function resurrection(c, x, y, r, open) {
    var o = clamp(open || 0, 0, 1), n = 11;
    if (o < 0.6) { c.fillStyle = 'rgba(110,82,50,' + (1 - o / 0.6).toFixed(3) + ')'; circ(c, x, y - r * 0.05, r * 0.4); }
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + i * TAU / n, len = r * (0.9 + 0.1 * o), curl = (1 - o) * 2.2;
      var col = o > 0.5 ? (i % 2 ? LEAF : LEAFD) : (i % 2 ? DRY : DRYD);
      c.save(); c.translate(x, y); c.rotate(a);
      c.strokeStyle = col; c.lineWidth = Math.max(1.2, r * 0.12 * (1.2 - 0.6 * o)); c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 0);
      var px = 0, py = 0, ang = 0, seg = len / 6;
      for (var k = 0; k < 6; k++) { ang += curl * 0.28; px += Math.cos(ang) * seg; py += Math.sin(ang) * seg; c.lineTo(px, py); }
      c.stroke();
      if (o > 0.3) { c.fillStyle = col; for (k = 1; k < 5; k++) { var fx = len * k / 5.4; ell(c, fx, -r * 0.06, r * 0.07 * o, r * 0.04 * o, 0.6); ell(c, fx, r * 0.06, r * 0.07 * o, r * 0.04 * o, -0.6); } }
      c.restore();
    }
    c.fillStyle = o > 0.5 ? LEAFD : DRYD; circ(c, x, y, r * 0.12);
  }
  /* a fingertip, coming in from the right to touch (x, y) */
  function fingertip(c, x, y, s) {
    c.fillStyle = SKIN; c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.moveTo(6, -6); c.quadraticCurveTo(-1, -6, -1, 0); c.quadraticCurveTo(-1, 6, 6, 6); c.lineTo(40, 7); c.lineTo(40, -7); c.closePath(); c.fill();
    c.fillStyle = '#f6dcc4'; GG.roundRect(c, 1, -5, 8, 6, 2.5); c.fill();
    c.fillStyle = 'rgba(160,110,80,0.35)'; c.fillRect(18, -5, 1, 10);
    c.restore();
  }
  function sand(c, x, y, w, h) { backdrop(c, x, y, w, h, SAND, SANDD); }
  function sun(c, x, y, r) { c.fillStyle = 'rgba(255,230,120,0.35)'; circ(c, x, y, r * 1.6); c.fillStyle = '#ffd84a'; circ(c, x, y, r); }
  function raindrop(c, x, y, s) { c.fillStyle = 'rgba(120,180,240,0.9)'; c.beginPath(); c.moveTo(x, y - 3 * s); c.quadraticCurveTo(x + 2 * s, y, x, y + 1.6 * s); c.quadraticCurveTo(x - 2 * s, y, x, y - 3 * s); c.fill(); }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'touchfold') {
      backdrop(c, 18, 54, 184, 248, '#f2f6e8', '#dcecc8');
      mimosaLeaf(c, 32, 120, -0.1, 120, 9, 0);
      mimosaLeaf(c, 32, 200, -0.05, 120, 9, 1);
      fingertip(c, 140, 258, 1.4);
      tag(c, 'touch and it folds', 110, 282);
    } else if (id === 'shyplant') {
      backdrop(c, 18, 54, 184, 248, '#f2f6e8', '#dcecc8');
      pot(c, 110, 214, 70);
      nib(c, STALK, 2.4); sline(c, 110, 214, 110, 140);
      mimosaLeaf(c, 110, 160, -2.4, 70, 7, 0.9); mimosaLeaf(c, 110, 150, -0.75, 70, 7, 0.9);
      mimosaLeaf(c, 110, 190, -2.8, 60, 6, 1); mimosaLeaf(c, 110, 182, -0.3, 60, 6, 1);
      tag(c, 'the shy plant', 110, 282);
    } else if (id === 'pompoms') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = '#7ab84a'; c.fillRect(18, 240, 184, 62);
      nib(c, STALK, 2); sline(c, 66, 240, 70, 140); sline(c, 120, 240, 126, 112); sline(c, 164, 240, 160, 160);
      mimosaLeaf(c, 70, 200, -2.6, 50, 6, 0); mimosaLeaf(c, 124, 190, -0.4, 56, 6, 0); mimosaLeaf(c, 160, 214, -0.6, 40, 5, 0);
      pompom(c, 70, 132, 20); pompom(c, 126, 102, 24); pompom(c, 160, 152, 16);
      tag(c, 'pink pompoms', 110, 282);
    } else if (id === 'handstogether') {
      backdrop(c, 18, 54, 184, 248, NIGHT0, NIGHT1);
      c.fillStyle = '#f6efc8'; circ(c, 166, 92, 16); c.fillStyle = NIGHT0; circ(c, 174, 86, 14);
      c.fillStyle = 'rgba(255,255,255,0.8)'; [[40, 80], [70, 104], [120, 76], [190, 140], [34, 150]].forEach(function (q) { circ(c, q[0], q[1], 1.4); });
      pot(c, 110, 226, 76);
      for (i = 0; i < 5; i++) prayerLeaf(c, 110 + (i - 2) * 6, 226, -Math.PI / 2 + (i - 2) * 0.22, 108, i % 2);
      tag(c, 'hands together', 110, 282);
    } else if (id === 'whiteveins') {
      backdrop(c, 18, 54, 184, 248, '#eef4e4', '#d4e6c0');
      prayerLeaf(c, 30, 172, -0.08, 186, false);
      prayerLeaf(c, 40, 246, -0.2, 120, true);
      tag(c, 'white veins', 110, 282);
    } else if (id === 'carpet') {
      backdrop(c, 18, 54, 184, 248, '#4a7a4a', '#2e5a34');
      c.fillStyle = '#6a4a2a'; c.fillRect(40, 54, 14, 150); c.fillRect(160, 54, 18, 150);
      c.fillStyle = '#3a6a2a'; c.fillRect(18, 200, 184, 102);
      for (i = 0; i < 14; i++) prayerLeaf(c, 24 + (i * 41) % 180, 206 + (i * 17) % 70, -0.6 + (i % 5) * 0.35, 50, false);
      tag(c, 'a carpet of leaves', 110, 282);
    } else if (id === 'seeitmove') {
      backdrop(c, 18, 54, 184, 248, '#f2f6e8', '#dcecc8');
      telegraphLeaf(c, 50, 240, -1.1, 190, 0.9);
      nib(c, 'rgba(90,140,60,0.55)', 2); c.setLineDash([4, 4]);
      c.beginPath(); c.arc(84, 180, 30, -2.4, -0.4); c.stroke(); c.beginPath(); c.arc(84, 180, 30, 0.7, 2.6); c.stroke(); c.setLineDash([]);
      tag(c, 'watch it move', 110, 282);
    } else if (id === 'roundin3') {
      backdrop(c, 18, 54, 184, 248, '#f2f6e8', '#dcecc8');
      telegraphLeaf(c, 60, 250, -1.0, 170, -0.6);
      box(c, '3 to 5 minutes', 110, 90, 150);
      tag(c, 'round in 3 minutes', 110, 282);
    } else if (id === 'darwinbook') {
      backdrop(c, 18, 54, 184, 248, '#f6efe0', '#e6dac4');
      c.fillStyle = '#4a6a3a'; poly(c, [[50, 110], [170, 104], [176, 250], [56, 256]]); c.fill();
      c.fillStyle = '#3a5a2e'; c.fillRect(46, 110, 8, 146);
      c.fillStyle = '#f2ead0'; c.fillRect(70, 126, 90, 104);
      telegraphLeaf(c, 92, 218, -1.0, 100, 0.4);
      box(c, '1880', 110, 82, 80);
      tag(c, 'in Darwin\u2019s book', 110, 282);
    } else if (id === 'balldry') {
      sky(c, 18, 54, 184, 248); sun(c, 166, 92, 16); sand(c, 18, 210, 184, 92);
      resurrection(c, 106, 206, 60, 0);
      tag(c, 'a ball when dry', 110, 282);
    } else if (id === 'yearsdry') {
      backdrop(c, 18, 54, 184, 248, '#f8e8c0', '#f0d8a0'); sand(c, 18, 210, 184, 92);
      nib(c, 'rgba(140,100,60,0.5)', 1.4); [[40, 240, 70, 256], [70, 256, 64, 280], [120, 232, 150, 252], [150, 252, 178, 246]].forEach(function (q) { sline(c, q[0], q[1], q[2], q[3]); });
      resurrection(c, 110, 200, 52, 0);
      box(c, 'up to 95%', 110, 96, 124);
      tag(c, 'years without water', 110, 282);
    } else if (id === 'sporesnot') {
      backdrop(c, 18, 54, 184, 248, '#eef4e4', '#d4e6c0'); sand(c, 18, 230, 184, 72);
      resurrection(c, 110, 218, 64, 1);
      c.fillStyle = 'rgba(200,170,90,0.85)'; for (i = 0; i < 16; i++) circ(c, 40 + (i * 37) % 150, 80 + (i * 23) % 90, 1.6 + (i % 3) * 0.5);
      tag(c, 'spores, not seeds', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#244e34';
  var IX = { mim: 238, pra: 284, tel: 330, res: 376 }, IY = 86;
  var WX = { mim: 222, pra: 310, tel: 222, res: 310 }, WY = { mim: 140, pra: 140, tel: 206, res: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far Mimosa's leaf has folded, from 0 (open) to 1 (shut): it folds
     quickly when touched, then slowly opens again */
  function folding(f) { var u = +f || 0; return u < 0.25 ? 0 : u < 0.4 ? ease((u - 0.25) / 0.15) : 1 - ease(clamp((u - 0.6) / 0.38, 0, 1)); }
  /* how far night has come and the prayer plant's leaves have risen, from 0 to 1 */
  function rising(f) { return ease(clamp(((+f || 0) - 0.08) / 0.75, 0, 1)); }
  /* how far round the telegraph plant's little leaflets have gone, in radians */
  function dancing(f) { return (+f || 0) * TAU * 2; }
  /* how far the resurrection plant has opened in the rain, from 0 to 1 */
  function opening(f) { return ease(clamp(((+f || 0) - 0.15) / 0.75, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, u, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'mim') {
      backdrop(c, x, y, WW, WH, '#f2f6e8', '#dcecc8');
      u = lit ? folding(f) : 0;
      mimosaLeaf(c, x + 6, y + 30, -0.05, 60, 7, u);
      if (lit && f > 0.12 && f < 0.5) { var fx = f < 0.25 ? 1 - (f - 0.12) / 0.13 : (f - 0.25) / 0.25; fingertip(c, x + 64 + fx * 16, y + 33, 0.6); }
    } else if (k === 'pra') {
      u = lit ? rising(f) : 0;
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      if (u > 0) { c.save(); c.globalAlpha *= u; backdrop(c, x, y, WW, WH, NIGHT0, NIGHT1); c.restore(); }
      if (u > 0.5) { c.fillStyle = 'rgba(246,239,200,' + ((u - 0.5) * 2).toFixed(3) + ')'; circ(c, x + 70, y + 12, 5); }
      pot(c, x + 42, y + 48, 24);
      for (i = 0; i < 5; i++) { var side = i - 2, a0 = side < 0 ? -Math.PI - 0.1 - side * 0.1 : side > 0 ? 0.1 - side * 0.1 : -Math.PI / 2, a1 = -Math.PI / 2 + side * 0.18; prayerLeaf(c, x + 42 + side * 2, y + 48, a0 + (a1 - a0) * u, 30, false); }
    } else if (k === 'tel') {
      backdrop(c, x, y, WW, WH, '#f2f6e8', '#dcecc8');
      u = lit ? dancing(f) : 0;
      telegraphLeaf(c, x + 20, y + 58, -1.0, 62, u);
    } else {
      u = lit ? opening(f) : 0;
      backdrop(c, x, y, WW, WH, '#a8b8c8', '#d8e0e8'); sand(c, x, y + 46, WW, 16);
      if (lit) for (i = 0; i < 9; i++) { var ry = y + ((i * 13 + f * 120) % 46); raindrop(c, x + 6 + (i * 29) % 74, ry, 0.9); }
      resurrection(c, x + 42, y + 46, 12 + u * 10, u);
    }
    c.restore();
  }
  var SAY = { mim: 'touched, it folds', pra: 'up for the night', tel: 'leaflets dancing', res: 'open in the rain' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-plantmoves', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], 0, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t, true);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    backdrop(c, x - 15, y - 15, 30, 30, '#f2f6e8', '#dcecc8');
    if (k === 'mim') mimosaLeaf(c, x - 13, y + 2, -0.15, 28, 5, 0);
    else if (k === 'pra') prayerLeaf(c, x - 13, y + 6, -0.35, 30, false);
    else if (k === 'tel') telegraphLeaf(c, x - 8, y + 13, -1.0, 30, 0.6);
    else { sand(c, x - 15, y + 6, 30, 9); resurrection(c, x, y + 4, 10, 0); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which plant is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.PlantMoves = GG.dr.kit('plantmoves', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.folding = folding; SET.rising = rising; SET.dancing = dancing; SET.opening = opening;
  GG.pickTable(SET, {
    key: 'plantmoves', pre: 'xl', per: PER_DAY, order: order, qs: QS, facts: GG.PLANTMOVES_FACTS, next: 'nextCard',
    intro: 'Mimosa, the prayer plant, the telegraph plant and the resurrection plant are four plants that move.',
    q: 'Which plant is it?',
    run: 'Off to find out\u2026', more: 'And a question about plants that move:',
    at: 'the plants that move board'
  });
  GG.tableBase(SET, { label: ['PLANTS THAT MOVE', 'plants that move board'], prompt: ['Tap to look at the plants that move', 'Tap to look at today\u2019s plants that move cards'], spot: [359, 300, -1180, 14, true, 2], key: 'plantmoves', pre: 'xl', hint: 'Near here there is a plants that move board. Is each card about Mimosa, the prayer plant, the telegraph plant or the resurrection plant?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a Mimosa leaf on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      backdrop(c, -15, -47, 30, 28, '#f2f6e8', '#dcecc8');
      c.lineCap = 'round'; c.lineJoin = 'round';
      mimosaLeaf(c, -13, -32, -0.15, 26, 5, 0);
    }], draw: ['xl-stage', GG.dr.scene(SET, 'screen-plantmoves', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
