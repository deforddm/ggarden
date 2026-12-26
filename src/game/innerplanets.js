/* Guin's Garden - v1.268: Mercury, Venus or Mars?

   A planet board: on the left of the card, a picture of something about one
   of the rocky planets near Earth, like a cratered grey world, a sunrise
   in the west or the biggest volcano in the solar system; on the right, a
   dark board with the Sun at its edge and three little planet signs along
   the top. Each day three cards come up, one at a time, out of twelve, and
   she says which planet it is. Then that planet glows gold as it goes
   round the Sun on its own path: Mercury close in and quick, Venus a
   little farther out, Mars farther still and slowest.
   Every fact was checked (December 2026), all from NASA Science:
   - "Mercury: facts": the smallest planet and nearest to the Sun, only
     slightly larger than Earth's Moon; it speeds round the Sun every 88
     days; one solar day equals 176 Earth days; day temperatures reach
     430 °C and night lows fall to −180 °C; its surface resembles Earth's
     Moon; it has no moons; it may have water ice inside deep craters at
     its poles; the Caloris basin is 1,550 kilometres across.
   - "Venus: facts": the hottest planet, sometimes called Earth's twin,
     nearly as big around as Earth; it spins in the opposite direction
     from most planets, so the Sun would rise in the west and set in the
     east; a day there is 243 Earth days, longer than a Venus year; dense
     clouds of sulfuric acid; from Earth, the brightest object in the night
     sky after the Moon; one of only two planets with no moon.
   - "Mars: facts": iron minerals in its dirt rust, making the surface look
     red; Olympus Mons, the largest volcano in the solar system, more than
     25 miles (40 kilometres) tall; two small moons, Phobos and Deimos;
     Valles Marineris, the largest canyon in the solar system; dust storms
     that can cover much of the planet; a day of 24.6 hours, a year of 687
     Earth days; about half the size of Earth.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.innerplanets = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(16,14,36,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var words = GG.dr.words, arrow = GG.dr.arrowP;
  var WAIT = 5895;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'mer', name: 'Mercury', short: 'Mercury', secret: 'Nearest the Sun' },
    { id: 'ven', name: 'Venus', short: 'Venus', secret: 'The hottest planet' },
    { id: 'mar', name: 'Mars', short: 'Mars', secret: 'The red planet' }
  ];
  var CARDS = [
    { id: 'moonish', k: 'mer', name: 'Like our Moon', ask: 'A small grey world whose cratered surface looks a lot like our Moon\u2019s.',
      says: 'Mercury! Mercury\u2019s surface looks a lot like our Moon\u2019s.' },
    { id: 'speedy', k: 'mer', name: '88 days a year', ask: 'It speeds round the Sun once every 88 days.',
      says: 'Mercury! Mercury goes round the Sun every 88 days.' },
    { id: 'hotcold', k: 'mer', name: 'Hot and cold', ask: 'Days as hot as 430 \u00b0C, and nights as cold as \u2212180 \u00b0C.',
      says: 'Mercury! Mercury\u2019s days reach 430 \u00b0C, and its nights fall to \u2212180 \u00b0C.' },
    { id: 'ice', k: 'mer', name: 'Ice in the shadows', ask: 'It may have ice hidden in deep, shady craters at its north and south poles.',
      says: 'Mercury! Mercury may have ice inside deep craters at its poles.' },
    { id: 'west', k: 'ven', name: 'Sunrise in the west', ask: 'It spins the other way from most planets, so there the Sun would rise in the west.',
      says: 'Venus! Venus spins backwards, so the Sun would rise in the west.' },
    { id: 'longday', k: 'ven', name: 'A very long day', ask: 'One day there lasts 243 Earth days, longer than its whole year.',
      says: 'Venus! A day on Venus is longer than a year on Venus.' },
    { id: 'bright', k: 'ven', name: 'Bright in the sky', ask: 'After the Moon, it is the brightest thing in our night sky.',
      says: 'Venus! After the Moon, Venus is the brightest thing in the night sky.' },
    { id: 'twin', k: 'ven', name: 'Earth\u2019s twin', ask: 'Nearly as big around as Earth, it is sometimes called Earth\u2019s twin.',
      says: 'Venus! Venus is nearly as big as Earth, and is sometimes called Earth\u2019s twin.' },
    { id: 'olympus', k: 'mar', name: 'The biggest volcano', ask: 'Home to Olympus Mons, the biggest volcano in the solar system.',
      says: 'Mars! Olympus Mons, on Mars, is the biggest volcano in the solar system.' },
    { id: 'moons', k: 'mar', name: 'Phobos and Deimos', ask: 'Two small, lumpy moons, Phobos and Deimos, go round it.',
      says: 'Mars! Mars has two small moons, Phobos and Deimos.' },
    { id: 'canyon', k: 'mar', name: 'The biggest canyon', ask: 'Valles Marineris, the biggest canyon in the solar system, cuts across it.',
      says: 'Mars! Valles Marineris, on Mars, is the biggest canyon in the solar system.' },
    { id: 'dust', k: 'mar', name: 'Dust storms', ask: 'Its winds can stir up dust storms that cover much of the planet.',
      says: 'Mars! Dust storms on Mars can cover much of the planet.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'nomoon', q: 'Which of these planets has no moon at all?',
      opts: ['Venus', 'Mars', 'Earth'], right: 0,
      why: 'Venus and Mercury are the only planets with no moon.' },
    { id: 'rust', q: 'Why does Mars look red?',
      opts: ['Iron in its dirt has rusted', 'It is very hot', 'It is covered in red lava'], right: 0,
      why: 'Iron minerals in the dirt rust, making the surface look red.' },
    { id: 'size', q: 'About how big is Mars?',
      opts: ['About half as big as Earth', 'Bigger than Jupiter', 'The same size as the Sun'], right: 0,
      why: 'Mars is about half the size of Earth.' },
    { id: 'olympus', q: 'About how tall is Olympus Mons?',
      opts: ['More than 25 miles (40 km)', 'About as tall as a house', 'About 1 mile'], right: 0,
      why: 'More than 25 miles (40 kilometres) from bottom to top.' },
    { id: 'moonsize', q: 'Mercury is only a little bigger than what?',
      opts: ['Earth\u2019s Moon', 'The Sun', 'Jupiter'], right: 0,
      why: 'Mercury is only slightly larger than Earth\u2019s Moon.' },
    { id: 'year', q: 'How long is a year on Mars?',
      opts: ['687 days', '88 days', 'About 10 Earth days'], right: 0,
      why: 'A year on Mars lasts 687 Earth days.' },
    { id: 'caloris', q: 'What is Caloris, on Mercury?',
      opts: ['A giant crater 1,550 km across', 'A tall mountain made all of ice', 'A deep ocean'], right: 0,
      why: 'Caloris is a huge basin made by something crashing into Mercury, 1,550 kilometres across.' },
    { id: 'clouds', q: 'What are the thick clouds of Venus made of?',
      opts: ['Sulfuric acid', 'Fresh water', 'Tiny falling snowflakes'], right: 0,
      why: 'Dense clouds of sulfuric acid.' }
  ];
  GG.INNER_PLANET_FACTS = [
    'Mercury is the smallest planet and the nearest to the Sun. It is only a little bigger than Earth\u2019s Moon.',
    'Mercury speeds round the Sun every 88 days, and its grey, cratered surface looks a lot like our Moon\u2019s.',
    'On Mercury, days can reach 430 \u00b0C and nights fall to \u2212180 \u00b0C.',
    'Venus is the hottest planet. It is nearly as big around as Earth, so it is sometimes called Earth\u2019s twin.',
    'Venus spins the other way from most planets, so there the Sun would rise in the west and set in the east.',
    'A day on Venus lasts 243 Earth days, longer than a year on Venus.',
    'After the Moon, Venus is the brightest thing in our night sky. Thick clouds of sulfuric acid hide its surface.',
    'Mercury and Venus are the only planets with no moon.',
    'Mars looks red because iron in its dirt has rusted. It is about half the size of Earth.',
    'Mars has the biggest volcano in the solar system, Olympus Mons, more than 40 kilometres (25 miles) tall, and two small moons, Phobos and Deimos.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', SKY = '#141230';
  var GREY = '#a8a49c', GREY2 = '#7e7a72', VEN = '#e8d29a', VEN2 = '#c8a860', MARS = '#c8643a', MARS2 = '#8a3a22';
  function stars(c) { c.fillStyle = 'rgba(255,255,255,0.7)'; for (var i = 0; i < 22; i++) circ(c, 24 + (i * 67) % 172, 60 + (i * 41) % 236, i % 3 ? 1 : 1.6); }
  function disc(c, x, y, r, col, marks) { c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); c.clip(); if (marks) marks(); c.restore(); }
  function craters(c, x, y, r, n, col) { c.fillStyle = col; for (var i = 0; i < n; i++) { var a = i * 2.39, d = r * Math.sqrt((i + 0.5) / n) * 0.92; circ(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 2 + (i % 4) * 1.6); } }
  function bands(c, x, y, r) { nib(c, VEN2, 5); for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x - r, y + i * r * 0.35); c.quadraticCurveTo(x, y + i * r * 0.35 - 12, x + r, y + i * r * 0.35 + 4); c.stroke(); } }
  function marsMarks(c, x, y, r) { c.fillStyle = MARS2; ell(c, x - r * 0.3, y + r * 0.1, r * 0.35, r * 0.18); ell(c, x + r * 0.35, y - r * 0.25, r * 0.2, r * 0.12); c.fillStyle = '#f4f0ea'; ell(c, x, y - r * 0.92, r * 0.4, r * 0.14); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    rect(c, SKY, 18, 54, 184, 248); stars(c);
    var X = 110, Y = 160, R = 64;
    if (id === 'moonish') {
      disc(c, X, Y, R, GREY, function () { craters(c, X, Y, R, 30, GREY2); });
      words(c, 'grey and cratered', X, 282, 15, WHITE);
    } else if (id === 'speedy') {
      c.fillStyle = '#ffcc40'; circ(c, 56, 160, 26);
      nib(c, 'rgba(255,255,255,0.4)', 2); c.beginPath(); c.ellipse(56, 160, 74, 50, 0, 0, TAU); c.stroke();
      disc(c, 130, 160, 10, GREY);
      arrow(c, 128, 118, 96, 112, GOLD, 3);
      words(c, '88 days', X, 282, 16, WHITE);
    } else if (id === 'hotcold') {
      disc(c, X, Y, R, GREY, function () { craters(c, X, Y, R, 24, GREY2); c.fillStyle = 'rgba(20,30,90,0.6)'; c.fillRect(X, Y - R, R, R * 2); c.fillStyle = 'rgba(255,120,40,0.35)'; c.fillRect(X - R, Y - R, R, R * 2); });
      words(c, '430 \u00b0C', 66, 250, 16, '#ffb070'); words(c, '\u2212180 \u00b0C', 156, 250, 16, '#a8c8ff');
      words(c, 'day and night', X, 282, 15, WHITE);
    } else if (id === 'ice') {
      disc(c, X, Y, R, GREY, function () { craters(c, X, Y, R, 22, GREY2); c.fillStyle = '#e8f4ff'; circ(c, X - 8, Y - R + 10, 6); circ(c, X + 10, Y - R + 14, 4); circ(c, X + 4, Y + R - 10, 5); });
      words(c, 'ice in the shade', X, 282, 15, WHITE);
    } else if (id === 'west') {
      rect(c, '#2a2050', 18, 54, 184, 248);
      c.fillStyle = '#ffb040'; c.beginPath(); c.arc(60, 230, 26, Math.PI, 0); c.fill();
      rect(c, '#6a4a30', 18, 230, 184, 72);
      nib(c, '#ffd88a', 2); for (var i = 0; i < 5; i++) { var a = Math.PI + 0.3 + i * 0.6; sline(c, 60 + Math.cos(a) * 32, 230 + Math.sin(a) * 32, 60 + Math.cos(a) * 44, 230 + Math.sin(a) * 44); }
      words(c, 'W', 60, 252, 18, WHITE); words(c, 'E', 166, 252, 18, WHITE);
      words(c, 'a west sunrise', X, 282, 15, WHITE);
    } else if (id === 'longday') {
      c.fillStyle = '#f4f0e0'; circ(c, X, 150, 56); nib(c, '#2a2a40', 3); c.beginPath(); c.arc(X, 150, 56, 0, TAU); c.stroke();
      sline(c, X, 150, X, 110); sline(c, X, 150, X + 28, 160);
      for (var h = 0; h < 12; h++) { var b = h * TAU / 12; sline(c, X + Math.cos(b) * 48, 150 + Math.sin(b) * 48, X + Math.cos(b) * 54, 150 + Math.sin(b) * 54); }
      words(c, '243 days', X, 238, 18, GOLD);
      words(c, 'one long day', X, 282, 15, WHITE);
    } else if (id === 'bright') {
      rect(c, '#0e1430', 18, 54, 184, 196); rect(c, '#1a2a20', 18, 250, 184, 52);
      c.fillStyle = '#f4f0dc'; circ(c, 60, 100, 18); c.fillStyle = '#0e1430'; circ(c, 68, 96, 16);
      c.fillStyle = '#fffbe8'; circ(c, 150, 170, 5); nib(c, 'rgba(255,250,220,0.6)', 2); sline(c, 138, 170, 162, 170); sline(c, 150, 158, 150, 182);
      words(c, 'shining bright', X, 282, 15, WHITE);
    } else if (id === 'twin') {
      disc(c, 66, 160, 42, '#3a7ad0', function () { c.fillStyle = '#4aa050'; ell(c, 56, 150, 16, 10); ell(c, 80, 176, 12, 8); c.fillStyle = 'rgba(255,255,255,0.7)'; ell(c, 66, 128, 22, 5); });
      disc(c, 156, 160, 40, VEN, function () { bands(c, 156, 160, 40); });
      words(c, 'nearly the same', X, 282, 15, WHITE);
    } else if (id === 'olympus') {
      rect(c, '#e8b08a', 18, 54, 184, 248);
      c.fillStyle = MARS; c.beginPath(); c.moveTo(18, 250); c.quadraticCurveTo(70, 168, 96, 160); c.lineTo(124, 160); c.quadraticCurveTo(150, 168, 202, 250); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = MARS2; ell(c, 110, 162, 14, 4);
      words(c, 'the biggest one', X, 282, 15, WHITE);
    } else if (id === 'moons') {
      disc(c, 96, 166, 54, MARS, function () { marsMarks(c, 96, 166, 54); });
      c.fillStyle = '#9a8a7a'; ell(c, 168, 98, 12, 8); ell(c, 172, 232, 7, 5);
      words(c, 'two little moons', X, 282, 15, WHITE);
    } else if (id === 'canyon') {
      disc(c, X, Y, R, MARS, function () { marsMarks(c, X, Y, R); nib(c, '#5a2416', 6); c.beginPath(); c.moveTo(X - R, Y + 6); c.quadraticCurveTo(X - 10, Y - 6, X + R * 0.7, Y + 12); c.stroke(); });
      words(c, 'a huge canyon', X, 282, 15, WHITE);
    } else {
      disc(c, X, Y, R, MARS, function () { marsMarks(c, X, Y, R); c.fillStyle = 'rgba(240,190,140,0.75)'; ell(c, X - 6, Y + 4, R * 0.95, R * 0.55); });
      nib(c, 'rgba(240,200,160,0.8)', 3); for (var s = 0; s < 3; s++) { c.beginPath(); c.arc(X, Y, R + 8 + s * 8, -0.4 + s * 0.6, 0.6 + s * 0.6); c.stroke(); }
      words(c, 'stormy and dusty', X, 282, 15, WHITE);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 206, BG = '#141230';
  var IX = { mer: 252, ven: 308, mar: 364 }, IY = 86;
  var SUNX = 226, ORB = { mer: 46, ven: 92, mar: 150 }, SPD = { mer: 1.6, ven: 0.9, mar: 0.5 }, SIZE = { mer: 5, ven: 8, mar: 7 };
  function sign(c, k, x, y, col) {
    col = col || '#d8d6ec';
    c.fillStyle = col; circ(c, x, y, 11);
    c.fillStyle = 'rgba(20,18,48,0.9)';
    if (k === 'mer') { circ(c, x - 4, y - 3, 2.2); circ(c, x + 4, y + 2, 2.6); circ(c, x - 1, y + 6, 1.6); }
    else if (k === 'ven') { c.fillRect(x - 10, y - 4, 20, 2); c.fillRect(x - 9, y + 2, 18, 2); }
    else { nib(c, 'rgba(20,18,48,0.9)', 2); c.beginPath(); c.moveTo(x - 7, y - 6); c.quadraticCurveTo(x, y - 3, x + 7, y - 6); c.stroke(); c.fillStyle = 'rgba(20,18,48,0.9)'; ell(c, x - 2, y + 3, 4, 2.5); c.fillStyle = col; circ(c, x + 14, y - 7, 2); circ(c, x + 15, y + 8, 1.5); }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, IPT, 'screen-innerplanets', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1; e2.fillStyle = 'rgba(255,255,255,0.5)';
      for (var i = 0; i < 18; i++) circ(e2, 240 + (i * 53) % 150, 146 + (i * 37) % 116, i % 3 ? 0.8 : 1.3);
      e2.save(); e2.beginPath(); e2.rect(222, 136, 172, 136); e2.clip();
      e2.fillStyle = '#ffcc40'; circ(e2, SUNX - 6, CY, 24);
      nib(e2, 'rgba(255,255,255,0.22)', 1.5);
      ['mer', 'ven', 'mar'].forEach(function (k) { e2.beginPath(); e2.ellipse(SUNX - 6, CY, ORB[k], ORB[k] * 0.42, 0, 0, TAU); e2.stroke(); });
      e2.restore();
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    /* the planet glows gold on its own path, quick close in, slow far out */
    c.globalAlpha = g;
    c.save(); c.beginPath(); c.rect(222, 136, 172, 136); c.clip();
    nib(c, 'rgba(255,216,74,0.6)', 2); c.beginPath(); c.ellipse(SUNX - 6, CY, ORB[k], ORB[k] * 0.42, 0, 0, TAU); c.stroke();
    var a = -0.9 + t * SPD[k] * 0.6, px = SUNX - 6 + Math.cos(a) * ORB[k], py = CY + Math.sin(a) * ORB[k] * 0.42;
    if (px < 236) { a = 0.2; px = SUNX - 6 + Math.cos(a) * ORB[k]; py = CY + Math.sin(a) * ORB[k] * 0.42; }
    c.fillStyle = GOLD; circ(c, px, py, SIZE[k]);
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#e4e2f4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { mer: 'nearest the Sun', ven: 'the hottest planet', mar: 'the red planet' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which planet', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var IPT = GG.InnerPlanets = GG.dr.kit('innerplanets', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = IPT.order, cardOf = IPT.cardOf, kindOf = IPT.kindOf;
  GG.pickTable(IPT, {
    key: 'innerplanets', pre: 'ir', per: PER_DAY, order: order, qs: QS, facts: GG.INNER_PLANET_FACTS, next: 'nextCard',
    intro: 'Three rocky planets share the inner solar system with Earth. Mercury is nearest the Sun, Venus is the hottest planet, and Mars is the red planet.',
    q: 'Is it Mercury, Venus or Mars?',
    run: 'Watch the planets\u2026', more: 'And a question about the planets:',
    at: 'the planet board'
  });
  GG.tableBase(IPT, { label: ['PLANETS', 'planet board'], prompt: ['Tap to find out about Mercury, Venus and Mars', 'Tap to look at today\u2019s planet cards'], spot: [195, 1180, 300, 10, true, 2], key: 'innerplanets', pre: 'ir', hint: 'Near here there is a planet board. Is each card about Mercury, Venus or Mars?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little Sun and three planets on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#ffcc40'; c.beginPath(); c.arc(-14, -31, 8, -1.2, 1.2); c.fill();
      c.fillStyle = '#a8a49c'; c.beginPath(); c.arc(-1, -36, 2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e8d29a'; c.beginPath(); c.arc(6, -27, 3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#c8643a'; c.beginPath(); c.arc(13, -37, 2.6, 0, Math.PI * 2); c.fill();
    }], draw: ['ir-stage', GG.dr.scene(IPT, 'screen-innerplanets', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
