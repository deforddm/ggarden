/* Guin's Garden - v1.211: Annual, biennial or perennial?

   A plant calendar on a stand: three rows of little pots across three
   years. Each day three cards come up, one at a time, out of twelve
   plants and plant lives: a sweet pea, a marigold, a zinnia and a plant
   that goes from seed to seed in one year; a foxglove, an evening
   primrose, a sweet William and a plant that flowers in its second year;
   a peony, a daylily, a spruce tree and a plant that grows back every
   spring. She says whether it is an annual, a biennial or a perennial.
   Then, on the calendar beside the plant, that row lights up and its
   years play out one by one: flowers and seeds and gone in one year;
   leaves, then flowers, then gone; or flowers year after year.
   Every fact was checked (December 2026):
   - Oregon State University Extension, "Know the life cycles of plants:
     annuals, biennials and perennials": an annual, such as a zinnia,
     completes its life cycle in one year, going from seed to seed in one
     year or growing season, and in that time it grows, matures, blooms,
     makes seeds and dies; a biennial needs all or part of two years:
     leaves (and storage organs) in the first year, then after the winter
     flowers, fruit and seeds in the second; in extreme conditions such as
     drought or swings of temperature a biennial can flower and set seed
     in one season, which is called bolting; biennials include sweet
     William; perennials live more than two years; herbaceous perennials
     have soft stems that generally die back to the ground each winter and
     grow new stems from the crown each spring; trees and shrubs are woody
     perennials, whose woody stems withstand cold winters.
   - Nakano, "Plant Identification" (Kwantlen Polytechnic University /
     BCcampus open textbook), "Classify Plants by Life Cycle": annuals
     complete germination, growing, flowering, fruiting and dying in one
     growing season, such as sweet pea, pansy, marigold, cosmos and zinnia;
     biennials need two seasons, such as foxglove and evening primrose;
     perennials typically flower every year once established and may live
     for several to a great number of years, some for a few years, like
     blanket flower, some much longer, like peony; spruce is a woody
     perennial; some plants that are perennial in tropical places are
     grown as annuals in colder ones.
   - Penn State Extension, "Plant Life Cycles": yarrow, daylilies and
     daisies are long-blooming perennials that add colour for several
     months of the year.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.plantlives = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,44,24,0.76)');
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 4185;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'annual', name: 'Annual', short: 'Annual', secret: 'Lives one year' },
    { id: 'biennial', name: 'Biennial', short: 'Biennial', secret: 'Lives two years' },
    { id: 'perennial', name: 'Perennial', short: 'Perennial', secret: 'Lives many years' }
  ];
  var CARDS = [
    { id: 'sweetpea', k: 'annual', name: 'A sweet pea', ask: 'A climbing sweet pea grows from a seed, flowers and makes its own seeds, all in one growing season.',
      says: 'Annual! A sweet pea is an annual: seed to seed in one growing season.' },
    { id: 'marigold', k: 'annual', name: 'A marigold', ask: 'A marigold with bright orange pompom flowers, which lives for just one growing season.',
      says: 'Annual! Marigolds are annuals.' },
    { id: 'zinnia', k: 'annual', name: 'A zinnia', ask: 'A zinnia, a bright summer flower that lives its whole life in one year.',
      says: 'Annual! A zinnia completes its whole life cycle in one year.' },
    { id: 'oneyear', k: 'annual', name: 'Seed to seed', ask: 'A plant that grows, flowers, makes seeds and dies, all within one year.',
      says: 'Annual! An annual goes from seed to seed in one year.' },
    { id: 'foxglove', k: 'biennial', name: 'A foxglove', ask: 'A foxglove grows only a low clump of leaves in its first year, then a tall spike of bell flowers in its second.',
      says: 'Biennial! A foxglove needs two seasons to complete its life.' },
    { id: 'primrose', k: 'biennial', name: 'An evening primrose', ask: 'An evening primrose, with yellow flowers on a tall stem, needs two seasons to finish its life.',
      says: 'Biennial! Evening primroses are biennials.' },
    { id: 'william', k: 'biennial', name: 'A sweet William', ask: 'A sweet William, with flat-topped clusters of small frilly flowers, takes two years from seed to seed.',
      says: 'Biennial! Sweet Williams are biennials.' },
    { id: 'twoyears', k: 'biennial', name: 'Flowers in year two', ask: 'A plant that grows only leaves in its first year, then flowers, makes seeds and dies in its second year.',
      says: 'Biennial! A biennial needs two years: leaves first, then flowers and seeds.' },
    { id: 'peony', k: 'perennial', name: 'A peony', ask: 'A peony, with big round pink flowers, which can live for a great many years.',
      says: 'Perennial! Peonies are long-lived perennials.' },
    { id: 'daylily', k: 'perennial', name: 'A daylily', ask: 'A daylily comes back year after year and can flower for months of the summer.',
      says: 'Perennial! Daylilies are perennials that can flower for several months.' },
    { id: 'spruce', k: 'perennial', name: 'A spruce tree', ask: 'A spruce tree, whose woody trunk and branches last through many cold winters.',
      says: 'Perennial! Trees, like a spruce, are woody perennials.' },
    { id: 'backagain', k: 'perennial', name: 'Back every spring', ask: 'A plant whose soft stems die back to the ground each winter, then grow again from the same roots every spring.',
      says: 'Perennial! This is a herbaceous perennial: its stems die back each winter and grow again in spring.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'annual', q: 'How long does an annual plant live?',
      opts: ['One year', 'Two years', 'Many years'], right: 0,
      why: 'An annual goes from seed to seed in one year, then dies.' },
    { id: 'year2', q: 'In which year does a biennial flower?',
      opts: ['Its second year', 'Its first year', 'Every year'], right: 0,
      why: 'A biennial grows leaves in its first year, and flowers and makes seeds in its second.' },
    { id: 'winter', q: 'What happens to a herbaceous perennial each winter?',
      opts: ['It dies back to the ground', 'It dies and never grows again', 'It turns into a tree'], right: 0,
      why: 'Its soft stems die back to the ground each winter, and new stems grow from it in spring.' },
    { id: 'which2', q: 'Which of these is a biennial?',
      opts: ['Foxglove', 'Marigold', 'Peony'], right: 0,
      why: 'A foxglove is a biennial. A marigold is an annual and a peony is a perennial.' },
    { id: 'woody', q: 'What kind of plant is a spruce tree?',
      opts: ['A woody perennial', 'An annual', 'A biennial'], right: 0,
      why: 'Trees and shrubs are woody perennials. Their woody stems last through cold winters.' },
    { id: 'bolt', q: 'What is it called when a biennial flowers in its first year?',
      opts: ['Bolting', 'Budding', 'Blooming'], right: 0,
      why: 'In very dry or very changeable weather a biennial can flower in one season. Gardeners call it bolting.' },
    { id: 'which1', q: 'Which of these is an annual?',
      opts: ['Zinnia', 'Foxglove', 'Spruce'], right: 0,
      why: 'A zinnia is an annual. A foxglove is a biennial and a spruce is a perennial.' },
    { id: 'seeds', q: 'What does an annual plant do before it dies?',
      opts: ['Makes seeds', 'Turns into wood', 'Grows a bulb'], right: 0,
      why: 'In its one year an annual grows, flowers and makes seeds, and then it dies.' }
  ];
  GG.PLANT_LIFE_FACTS = [
    'An annual plant goes from seed to seed in one year: it grows, flowers, makes seeds and dies.',
    'Sweet peas, pansies, marigolds, cosmos and zinnias are annuals.',
    'A biennial plant needs two years. In its first year it grows leaves; in its second year it flowers and makes seeds.',
    'Foxgloves, evening primroses and sweet Williams are biennials.',
    'Sometimes a biennial flowers in its first year, after very dry or very changeable weather. Gardeners call this bolting.',
    'A perennial plant lives more than two years, and usually flowers every year once it is settled.',
    'Herbaceous perennials have soft stems that die back to the ground each winter, and grow new stems in spring.',
    'Trees and shrubs are woody perennials. Their woody stems last through cold winters.',
    'Some perennials live only a few years, like blanket flowers, and some live for a great many years, like peonies.',
    'Some plants that are perennials in warm, tropical places are grown as annuals where the winters are cold.',
    'Yarrow, daylilies and daisies are perennials that can flower for several months of the year.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('plantlives', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var STEM = '#4a8a3a', LEAF = '#5aa040', SOIL = '#7a5a3a';
  var PX = 104, PY = 186, GROUND = 300;
  /* the calendar on the right: a column for each year and a row for each kind */
  var CX = [236, 300, 364], ROW = { annual: 132, biennial: 208, perennial: 284 };
  /* what each row shows in each year */
  var PLAN = { annual: ['flower', 'gone', 'gone'], biennial: ['rosette', 'spike', 'gone'], perennial: ['flower', 'flower', 'flower'] };

  function bloom(c, x, y, r, n, col, mid) {
    c.fillStyle = col;
    for (var i = 0; i < n; i++) { var a = i * TAU / n; ell(c, x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.55, r * 0.55); }
    c.fillStyle = mid || '#f0c020'; circ(c, x, y, r * 0.4);
  }
  function stem(c, x0, y0, x1, y1, w) { nib(c, STEM, w || 4); c.lineCap = 'round'; sline(c, x0, y0, x1, y1); }
  function leaf(c, x, y, len, a) {
    c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = LEAF;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -len * 0.3, len, 0); c.quadraticCurveTo(len * 0.5, len * 0.3, 0, 0); c.fill(); c.restore();
  }
  function bell(c, x, y, s, col) {
    c.fillStyle = col; poly(c, [x - 5 * s, y, x + 5 * s, y, x + 7 * s, y + 14 * s, x - 7 * s, y + 14 * s]);
    c.fillStyle = 'rgba(255,255,255,0.5)'; circ(c, x, y + 10 * s, 1.6 * s);
  }
  /* one little pot in the calendar, showing a stage, grown by g (0 to 1) */
  function stage(c, what, x, y, g) {
    rect(c, '#b86a3a', x - 14, y + 14, 28, 14);
    rect(c, SOIL, x - 14, y + 12, 28, 4);
    if (what === 'gone') { nib(c, '#8a7050', 2); sline(c, x - 4, y + 12, x - 2, y + 6); sline(c, x + 4, y + 12, x + 3, y + 7); return; }
    var s = 0.4 + 0.6 * g;
    if (what === 'rosette') { for (var i = 0; i < 5; i++) leaf(c, x, y + 12, 14 * s, -Math.PI / 2 + (i - 2) * 0.6); return; }
    if (what === 'spike') {
      stem(c, x, y + 12, x, y + 12 - 38 * s, 3);
      for (var j = 0; j < 4; j++) bell(c, x + 3, y + 12 - 36 * s + j * 8 * s, 0.6 * s, '#b04aa8');
      leaf(c, x, y + 12, 12, -2.6); leaf(c, x, y + 12, 12, -0.5);
      return;
    }
    stem(c, x, y + 12, x, y + 12 - 26 * s, 3); leaf(c, x, y + 4, 10 * s, -0.6); leaf(c, x, y, 10 * s, -2.5);
    bloom(c, x, y + 12 - 28 * s, 8 * s, 6, '#e8508a');
  }

  /* ---------- the twelve plants, on the left, each moving a little with t ---------- */
  var PICS = {
    sweetpea: function (c, t) {
      var sw = Math.sin(t * 1.6) * 3, i;
      nib(c, '#a8865a', 4); sline(c, PX + 20, GROUND, PX + 20, 70);
      nib(c, STEM, 3); c.beginPath(); c.moveTo(PX + 10, GROUND);
      for (i = 0; i <= 10; i++) c.lineTo(PX + 20 + Math.sin(i * 1.2) * 14 + sw * i / 10, GROUND - i * 22);
      c.stroke();
      var cols = ['#c86ab8', '#e87aa0', '#8a6ad8', '#e8a0c8'];
      for (i = 0; i < 6; i++) { var x = PX + 20 + Math.sin(i * 2.4 + 1) * 28 + sw, y = 100 + i * 30; c.fillStyle = cols[i % 4]; ell(c, x, y, 13, 10); c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, x - 4, y + 3, 6, 5); }
      for (i = 0; i < 5; i++) leaf(c, PX + 20 + Math.sin(i * 1.7) * 12, 120 + i * 34, 22, i % 2 ? 0.4 : Math.PI - 0.4);
    },
    marigold: function (c, t) {
      var sw = Math.sin(t * 1.6) * 0.04, i, j;
      var heads = [[PX - 30, 150], [PX + 20, 120], [PX + 40, 190]];
      for (i = 0; i < 3; i++) { stem(c, PX, GROUND, heads[i][0], heads[i][1], 3); }
      for (i = 0; i < 6; i++) leaf(c, PX, GROUND - 10 - i * 18, 26, i % 2 ? -0.5 + sw : Math.PI + 0.5 + sw);
      for (i = 0; i < 3; i++) { var x = heads[i][0], y = heads[i][1]; for (j = 3; j >= 1; j--) { c.fillStyle = j === 3 ? '#e86a10' : j === 2 ? '#f08a20' : '#f8b030'; circ(c, x, y, j * 8 + Math.sin(t * 2 + i) * 0.5); } }
    },
    zinnia: function (c, t) {
      var sw = Math.sin(t * 1.6) * 3;
      stem(c, PX, GROUND, PX + sw, 120, 5);
      leaf(c, PX, 230, 34, -0.4); leaf(c, PX, 200, 34, Math.PI + 0.4);
      bloom(c, PX + sw, 120, 40, 12, '#e03a7a', '#f0c020');
      bloom(c, PX + sw, 120, 26, 10, '#f05a8a', '#f0c020');
    },
    oneyear: function (c, t) {
      /* seed, sprout, flower and seeds again, round a circle */
      var cx = PX, cy = PY - 10, r = 62, i, a0 = t * 0.3;
      nib(c, '#9a8a6a', 3); c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke();
      for (i = 0; i < 4; i++) {
        var a = -Math.PI / 2 + i * Math.PI / 2, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        c.fillStyle = '#f8f4e8'; circ(c, x, y, 22);
        if (i === 0) { c.fillStyle = '#7a5a2a'; ell(c, x, y, 7, 5); }
        else if (i === 1) { stem(c, x, y + 10, x, y - 4, 3); leaf(c, x, y - 2, 10, -0.6); leaf(c, x, y - 2, 10, -2.5); }
        else if (i === 2) { stem(c, x, y + 14, x, y - 2, 3); bloom(c, x, y - 6, 10, 6, '#e8508a'); }
        else { c.fillStyle = '#7a5a2a'; ell(c, x - 6, y + 4, 4, 3); ell(c, x + 6, y + 2, 4, 3); ell(c, x, y - 6, 4, 3); }
      }
      var ax = cx + Math.cos(a0) * r, ay = cy + Math.sin(a0) * r;
      c.fillStyle = '#e8a020'; circ(c, ax, ay, 6);
    },
    foxglove: function (c, t) {
      var sw = Math.sin(t * 1.6) * 2, i;
      for (i = 0; i < 6; i++) leaf(c, PX, GROUND, 40, -Math.PI / 2 + (i - 2.5) * 0.5);
      stem(c, PX, GROUND - 10, PX + sw, 70, 4);
      for (i = 0; i < 9; i++) bell(c, PX + 6 + sw * (1 - i / 9), 80 + i * 20, 1.4 - i * 0.04, i % 2 ? '#b04aa8' : '#c060b8');
    },
    primrose: function (c, t) {
      var sw = Math.sin(t * 1.6) * 2, i;
      stem(c, PX, GROUND, PX + sw, 90, 4);
      for (i = 0; i < 6; i++) leaf(c, PX, GROUND - 20 - i * 26, 28, i % 2 ? -0.3 : Math.PI + 0.3);
      var fl = [[PX + sw, 96], [PX - 26 + sw, 140], [PX + 26 + sw, 160]];
      for (i = 0; i < 3; i++) bloom(c, fl[i][0], fl[i][1], 18, 4, '#f8e040', '#e8c020');
    },
    william: function (c, t) {
      var i, j, sw = Math.sin(t * 1.6) * 2;
      for (i = 0; i < 3; i++) stem(c, PX, GROUND, PX - 30 + i * 30 + sw, 140, 3);
      for (i = 0; i < 4; i++) leaf(c, PX, GROUND - 10 - i * 26, 26, i % 2 ? -0.4 : Math.PI + 0.4);
      var cols = ['#d8304a', '#f08aa0', '#f8f0f0', '#a0204a'];
      for (i = 0; i < 3; i++) for (j = 0; j < 7; j++) { var x = PX - 30 + i * 30 + sw + Math.cos(j) * 14 * (j ? 1 : 0), y = 132 + Math.sin(j) * 9 * (j ? 1 : 0); c.fillStyle = cols[(i + j) % 4]; circ(c, x, y, 6); c.fillStyle = 'rgba(80,0,20,0.5)'; circ(c, x, y, 1.6); }
    },
    twoyears: function (c, t) {
      var i;
      rect(c, '#e8eef6', 28, 64, 74, 230);
      for (i = 0; i < 5; i++) leaf(c, 64, 250, 22, -Math.PI / 2 + (i - 2) * 0.6);
      c.fillStyle = '#ffffff'; for (i = 0; i < 6; i++) circ(c, 40 + i * 11, 274 + (i % 2) * 4, 3);
      nib(c, '#9a8a6a', 3); c.lineCap = 'round'; var ax = 104 + Math.sin(t * 2) * 2; sline(c, ax - 6, 186, ax + 6, 186); sline(c, ax, 180, ax + 6, 186); sline(c, ax, 192, ax + 6, 186);
      for (i = 0; i < 4; i++) leaf(c, 148, 270, 24, -Math.PI / 2 + (i - 1.5) * 0.6);
      stem(c, 148, 266, 148, 90, 3);
      for (i = 0; i < 7; i++) bell(c, 152, 96 + i * 22, 1.1, '#b04aa8');
    },
    peony: function (c, t) {
      var sw = Math.sin(t * 1.6) * 2, i;
      stem(c, PX, GROUND, PX + sw, 140, 5);
      for (i = 0; i < 4; i++) leaf(c, PX, GROUND - 30 - i * 24, 34, i % 2 ? -0.5 : Math.PI + 0.5);
      for (i = 4; i >= 1; i--) { c.fillStyle = i % 2 ? '#f08aa8' : '#f8b0c4'; circ(c, PX + sw, 130, 14 + i * 9 + Math.sin(t * 2) * 0.6); }
      c.fillStyle = '#e86a90'; circ(c, PX + sw, 130, 10);
    },
    daylily: function (c, t) {
      var sw = Math.sin(t * 1.6) * 2, i;
      for (i = 0; i < 7; i++) { nib(c, LEAF, 6); c.lineCap = 'round'; c.beginPath(); c.moveTo(PX, GROUND); c.quadraticCurveTo(PX + (i - 3) * 14, 220, PX + (i - 3) * 30, 190 + Math.abs(i - 3) * 10); c.stroke(); }
      stem(c, PX, GROUND, PX + sw, 110, 3);
      c.fillStyle = '#f08a20';
      for (i = 0; i < 6; i++) { var a = -Math.PI / 2 + i * TAU / 6; c.save(); c.translate(PX + sw, 110); c.rotate(a); ell(c, 18, 0, 20, 8); c.restore(); }
      c.fillStyle = '#c85a10'; circ(c, PX + sw, 110, 8);
    },
    spruce: function (c, t) {
      var i, sw = Math.sin(t * 1.4) * 1.5;
      rect(c, '#6a4a2a', PX - 6, 250, 12, 50);
      for (i = 0; i < 5; i++) { var y = 90 + i * 34, w = 20 + i * 12; c.fillStyle = i % 2 ? '#2a6a3a' : '#2f7a42'; poly(c, [PX + sw * (1 - i / 5), y - 30, PX - w, y + 20, PX + w, y + 20]); }
      c.fillStyle = '#ffffff'; for (i = 0; i < 4; i++) ell(c, PX - 20 + i * 14, 130 + i * 30, 8, 3);
    },
    backagain: function (c, t) {
      var i, g = (Math.sin(t * 1.2) + 1) / 2;
      rect(c, '#e8eef6', 28, 64, 74, 230); rect(c, '#e8f4dc', 108, 64, 74, 230);
      nib(c, '#8a6a4a', 3); for (i = 0; i < 4; i++) sline(c, 44 + i * 12, 288, 46 + i * 12, 276);
      c.fillStyle = '#ffffff'; for (i = 0; i < 7; i++) circ(c, 36 + i * 10, 292, 4);
      for (i = 0; i < 4; i++) { var x = 120 + i * 14, h = 40 + g * 50; stem(c, x, 292, x, 292 - h, 3); leaf(c, x, 292 - h * 0.6, 14, i % 2 ? -0.5 : Math.PI + 0.5); }
    }
  };

  /* the calendar on the right: a row for each kind, a pot for each year */
  function calendar(c, C, t, play, e) {
    var lit = play ? C.k : null, k, i;
    cfont(c, '800 15px Nunito, sans-serif'); c.fillStyle = '#4a3a2a';
    for (i = 0; i < 3; i++) c.fillText('year ' + (i + 1), CX[i], 92, 58);
    for (k in ROW) {
      var y = ROW[k], on = lit === k;
      c.save(); c.globalAlpha = lit && !on ? 1 - 0.55 * e : 1;
      if (on && e > 0) { c.fillStyle = 'rgba(255,216,74,' + (0.35 * e) + ')'; GG.dr.qbox(c, 206, y - 34, 188, 70, 12); c.fill(); }
      for (i = 0; i < 3; i++) {
        var g = 1;
        if (on) g = clamp((t - 0.4 - i * 0.7) / 0.6, 0, 1);
        stage(c, PLAN[k][i], CX[i], y - 6, on ? g : 1);
      }
      c.restore();
    }
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#24361e', '#d8dcc4', true);
    var e = play ? ease(clamp((t - 0.3) / 1.2, 0, 1)) : 0;
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#eef4e4'); g.addColorStop(1, '#e2e8d4');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    rect(c, '#dceaf2', 24, 54, 164, 246); rect(c, SOIL, 24, GROUND, 164, 20);
    rect(c, '#f6f0dc', 204, 70, 192, 252);
    nib(c, '#c8b890', 1.5); for (var i = 0; i < 2; i++) sline(c, 268 + i * 64, 76, 268 + i * 64, 316);
    c.save(); c.beginPath(); c.rect(24, 54, 164, 266); c.clip();
    PICS[C.id](c, play ? t : 0.8);
    c.restore();
    calendar(c, C, play ? t : 0.8, play, e);
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, kindOf(C.k).name.toLowerCase(), 106, 318);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: each kind's own little picture */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#f6f0dc', x - 16, y - 16, 32, 32);
    var n = id === 'annual' ? 1 : id === 'biennial' ? 2 : 3;
    for (var i = 0; i < n; i++) { var px = x - (n - 1) * 5 + i * 10; nib(c, STEM, 2); sline(c, px, y + 12, px, y - 2); c.fillStyle = '#e8508a'; circ(c, px, y - 5, 4); }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'How long does it live?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var PV = GG.PlantLives = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 138, -300, -1180, 5, true, 2); },
    labelOf: function () { return ['YEARS', 'plant calendar']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out how long each plant lives' : 'Tap to look at today\u2019s plant cards';
    },

    /* ---------- in the world ---------- */
    /* a plant calendar on a stand: three rows of little pots. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#f6f0dc'; c.fillRect(-16, -38, 32, 26);
        for (var r = 0; r < 3; r++) for (var i = 0; i < 3; i++) {
          c.fillStyle = '#b86a3a'; c.fillRect(-13 + i * 10, -31 + r * 8, 6, 3);
          if (!(r === 0 && i > 0) && !(r === 1 && i === 2)) { c.fillStyle = r === 1 && i === 0 ? '#5aa040' : '#e8508a'; c.beginPath(); c.arc(-10 + i * 10, -33 + r * 8, 2, 0, Math.PI * 2); c.fill(); }
        }
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'py-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(PV, {
    key: 'plantlives', pre: 'py', per: PER_DAY, order: order, qs: QS, facts: GG.PLANT_LIFE_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'An annual lives for one year. A biennial lives for two years and flowers in the second. A perennial lives for many years. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it an annual, a biennial or a perennial?';
    },
    run: 'Watch the calendar\u2026', more: 'And a question about plant lives:',
    at: 'the plant calendar'
  });
  GG.tableBase(PV, { key: 'plantlives', pre: 'py', hint: 'Near here there is a plant calendar. Is each plant an annual, a biennial or a perennial?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
