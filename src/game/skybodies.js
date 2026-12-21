/* Guin's Garden - v1.162: Star, planet or moon?

   A little table with a chart of things in space on it. Each day three
   cards come up, one at a time, out of twelve: the Sun, Sirius, Jupiter,
   Mars, Pluto, Ceres, the Moon, Titan and more. She says what each one
   is: a star, a planet, a dwarf planet or a moon. Then the card shows it
   at home: a star glowing, a planet going round the Sun on a clear path,
   a dwarf planet going round among lots of other icy or rocky bits, or a
   moon going round its planet.

   Every fact was checked (December 2026), from NASA:
   - Space Place, "All about the Sun": the Sun is our closest star; a
     star is a hot, glowing ball of gas; the Sun is about 100 times wider
     than Earth, but just an average sized star.
   - NASA Science, "Proxima Centauri" (Hubble): our closest stellar
     neighbour, the nearest star to the solar system, just over four
     light-years from Earth, not visible to the naked eye.
   - NASA Science, Astronomy Picture of the Day, 2 September 1996: Sirius
     is the brightest star in the night sky, 8.7 light-years away, called
     the Dog Star for its place in the constellation of the Big Dog.
   - NASA Science, "What is a planet?": a planet must orbit a star, be big
     enough for its gravity to pull it into a round shape, and have
     cleared away other objects of a similar size near its orbit; a dwarf
     planet is round and orbits the Sun but has not cleared the
     neighbourhood round its orbit; eight planets and one dwarf planet in
     the illustration of our solar system.
   - NASA Science, "Dwarf planets": objects that orbit the Sun and are
     nearly round, but have not been able to clear their orbit of debris:
     Ceres, Pluto, Haumea, Makemake and Eris; Ceres is in the main asteroid
     belt between Mars and Jupiter, and was the first dwarf planet to be
     visited by a spacecraft.
   - Space Place, "What is the Kuiper Belt?": a wide ring of icy bodies just
     outside Neptune's orbit, with dwarf planet Pluto, and Eris and Haumea.
   - NASA Science, "Moons": naturally formed bodies that orbit planets are
     called moons; moons also orbit dwarf planets, comets and asteroids;
     Pluto's moon Charon; the Moon is Earth's closest celestial neighbour.
   - NASA Science, "Titan": Saturn's largest moon, the only moon with a
     thick atmosphere, with clouds, rain, rivers, lakes and seas of liquid
     methane and ethane.
   - The planets' order, sizes and kinds as in planets.js (NASA): Jupiter
     the largest, Mars fourth from the Sun and rocky, Neptune the eighth and
     an ice giant.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.skybodies = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'star', 'planet',
   'dwarf' or 'moon'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var ell = GG.dr.ell0, clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the Earth layers model */
  var WAIT = 2715;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var KINDS = [
    { id: 'star', name: 'A star', secret: 'A hot, glowing ball of gas' },
    { id: 'planet', name: 'A planet', secret: 'Round, with a clear path' },
    { id: 'dwarf', name: 'A dwarf planet', secret: 'Round, path not cleared' },
    { id: 'moon', name: 'A moon', secret: 'Goes round another world' }
  ];
  /* look: colour, size, and what it goes round when it is a moon */
  var CARDS = [
    { id: 'sun', k: 'star', name: 'The Sun', col: '#ffd84a', r: 46, ask: 'The Sun: a hot, glowing ball of gas, about 100 times wider than the Earth.',
      says: 'A star! The Sun is our closest star. A star is a hot, glowing ball of gas.' },
    { id: 'proxima', k: 'star', name: 'Proxima Centauri', col: '#ff7a4a', r: 22, ask: 'Proxima Centauri: the nearest one of its kind after the Sun, just over four light-years away.',
      says: 'A star! Proxima Centauri is the nearest star to the solar system, but it is too faint to see without a telescope.' },
    { id: 'sirius', k: 'star', name: 'Sirius', col: '#e8f0ff', r: 30, ask: 'Sirius, the Dog Star: the brightest one we can see in the night sky.',
      says: 'A star! Sirius is the brightest star in the night sky, 8.7 light-years away.' },
    { id: 'jupiter', k: 'planet', name: 'Jupiter', col: '#d8b080', r: 44, ask: 'Jupiter: a giant world going round the Sun, the biggest of them all.',
      says: 'A planet! Jupiter is the largest planet. It goes round the Sun, it is round, and it has cleared its path.' },
    { id: 'mars', k: 'planet', name: 'Mars', col: '#c8603a', r: 22, ask: 'Mars: a small, rocky, reddish world, fourth out from the Sun.',
      says: 'A planet! Mars is the fourth planet from the Sun, and one of the four small rocky ones.' },
    { id: 'neptune', k: 'planet', name: 'Neptune', col: '#4a7ae0', r: 32, ask: 'Neptune: an ice giant, eighth out from the Sun.',
      says: 'A planet! Neptune is the eighth planet from the Sun, the farthest out.' },
    { id: 'pluto', k: 'dwarf', name: 'Pluto', col: '#d8c0a0', r: 14, ask: 'Pluto: a small, round, icy world going round the Sun among lots of other icy bodies.',
      says: 'A dwarf planet! Pluto is round and goes round the Sun, but it has not cleared the other icy bodies from near its path.' },
    { id: 'ceres', k: 'dwarf', name: 'Ceres', col: '#a8a8a0', r: 12, ask: 'Ceres: a small, round world going round the Sun in the asteroid belt, between Mars and Jupiter.',
      says: 'A dwarf planet! Ceres is round, but it shares its path round the Sun with the asteroid belt. It was the first dwarf planet a spacecraft visited.' },
    { id: 'eris', k: 'dwarf', name: 'Eris', col: '#f0f0f4', r: 13, ask: 'Eris: a small, round, icy world going round the Sun in the Kuiper Belt, past Neptune.',
      says: 'A dwarf planet! Eris goes round the Sun in the Kuiper Belt, a wide ring of icy bodies just outside Neptune\u2019s path.' },
    { id: 'moon', k: 'moon', name: 'The Moon', col: '#c8c8cc', r: 18, host: ['#3a7ac8', 40], ask: 'The Moon: our closest neighbour in space, going round the Earth.',
      says: 'A moon! The Moon goes round the Earth, a planet. Moons are worlds that go round other worlds.' },
    { id: 'titan', k: 'moon', name: 'Titan', col: '#e0a050', r: 18, host: ['#e8d0a0', 44, 1], ask: 'Titan: a world with a thick, hazy sky and lakes of liquid methane, going round Saturn.',
      says: 'A moon! Titan is Saturn\u2019s largest moon, and the only moon with a thick atmosphere.' },
    { id: 'charon', k: 'moon', name: 'Charon', col: '#a8a4a0', r: 12, host: ['#d8c0a0', 22], ask: 'Charon: a small world going round Pluto.',
      says: 'A moon! Charon goes round Pluto. Moons can go round dwarf planets too, not only planets.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'sun', q: 'Which is the closest star to the Earth?',
      opts: ['The Sun', 'Sirius, the Dog Star', 'Proxima Centauri'], right: 0,
      why: 'The Sun is our closest star. Proxima Centauri is the next closest, just over four light-years away.' },
    { id: 'what', q: 'What is a star?',
      opts: ['A hot, glowing ball of gas', 'A rock that shines', 'A hole in the sky that lets light through'], right: 0,
      why: 'A star is a hot, glowing ball of gas, like our Sun.' },
    { id: 'moon', q: 'What does a moon do?',
      opts: ['Goes round a planet or another world', 'Gives out its own light, like a star', 'Stays still in the middle of the solar system'], right: 0,
      why: 'A moon goes round a planet, or round a dwarf planet or an asteroid.' },
    { id: 'clear', q: 'Pluto is round and goes round the Sun. Why is it a dwarf planet, not a planet?',
      opts: ['It has not cleared other bodies from near its path', 'It is too hot', 'It goes round the Earth'], right: 0,
      why: 'A planet has cleared away other things of its size near its path. Pluto shares its part of space with lots of other icy bodies.' },
    { id: 'eight', q: 'How many planets are there in our solar system?',
      opts: ['Eight', 'Nine, with Pluto', 'Twelve'], right: 0,
      why: 'There are eight planets. Pluto is a dwarf planet.' },
    { id: 'titan', q: 'Which moon has a thick atmosphere, with clouds and rain?',
      opts: ['Titan, a moon of Saturn', 'The Moon that goes round the Earth', 'Charon, which goes round Pluto'], right: 0,
      why: 'Titan, Saturn\u2019s largest moon, is the only moon with a thick atmosphere.' },
    { id: 'ceres', q: 'Where is the dwarf planet Ceres?',
      opts: ['In the asteroid belt, between Mars and Jupiter', 'Going round the Earth', 'Inside the Sun'], right: 0,
      why: 'Ceres is in the main asteroid belt, between Mars and Jupiter.' },
    { id: 'sirius', q: 'Which star is the brightest in the night sky?',
      opts: ['Sirius', 'The North Star', 'Proxima Centauri'], right: 0,
      why: 'Sirius, the Dog Star, is the brightest star in the night sky.' }
  ];

  GG.SKYBODIES_FACTS = [
    'A star is a hot, glowing ball of gas. The Sun is our closest star, about 100 times wider than the Earth.',
    'After the Sun, the nearest star is Proxima Centauri, just over four light-years away. It is too faint to see without a telescope.',
    'Sirius, the Dog Star, is the brightest star in the night sky.',
    'A planet goes round a star, is big enough to be pulled into a round shape, and has cleared other things of its size away from near its path.',
    'A dwarf planet is round and goes round the Sun, but has not cleared its path. Ceres, Pluto, Haumea, Makemake and Eris are dwarf planets.',
    'Ceres is in the asteroid belt between Mars and Jupiter. It was the first dwarf planet to be visited by a spacecraft.',
    'The Kuiper Belt is a wide ring of icy bodies just outside Neptune\u2019s path. Pluto and Eris are out there.',
    'Moons go round planets, and some go round dwarf planets or asteroids. Pluto has a moon called Charon.',
    'Titan, Saturn\u2019s largest moon, is the only moon with a thick atmosphere. It has clouds, rain, rivers and lakes of liquid methane.'
  ];

  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('skybodies-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function label(c, text, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = c.measureText(text).width + 16;
    rect(c, 'rgba(255,255,255,0.94)', x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }
  function shade(hex, f) { var p = parseInt(hex.slice(1), 16), r = function (s) { var v = (p >> s) & 255; return Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f); }; return 'rgb(' + r(16) + ',' + r(8) + ',' + r(0) + ')'; }
  /* a world: a lit ball, with bands for the giants and craters for the small rocky ones */
  function ball(c, C, x, y, r, t) {
    var g = c.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
    g.addColorStop(0, shade(C.col, 0.35)); g.addColorStop(1, shade(C.col, -0.35));
    c.fillStyle = g; circ(c, x, y, r);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    if (C.id === 'jupiter') { for (var i = 0; i < 5; i++) rect(c, 'rgba(150,90,50,0.35)', x - r, y - r * 0.8 + i * r * 0.38, r * 2, r * 0.14); c.fillStyle = 'rgba(190,80,50,0.8)'; ell(c, x + r * 0.3, y + r * 0.3, r * 0.22, r * 0.12); }
    else if (C.id === 'neptune') { for (i = 0; i < 3; i++) rect(c, 'rgba(255,255,255,0.12)', x - r, y - r * 0.5 + i * r * 0.45, r * 2, r * 0.1); }
    else if (C.id === 'titan') { c.fillStyle = 'rgba(255,220,150,0.35)'; circ(c, x, y, r); }
    else { c.fillStyle = 'rgba(0,0,0,0.12)'; for (i = 0; i < 5; i++) circ(c, x + (hz(i, C.r) - 0.5) * r * 1.3, y + (hz(i, C.r + 1) - 0.5) * r * 1.3, r * (0.1 + hz(i, 3) * 0.12)); }
    c.restore();
  }
  /* a star: a glow, short rays and a bright ball */
  function starBall(c, C, x, y, r, t, k) {
    var g = c.createRadialGradient(x, y, r * 0.5, x, y, r * (2.4 + k));
    g.addColorStop(0, C.col); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; circ(c, x, y, r * (2.4 + k));
    nib(c, C.col, 3); c.lineCap = 'round';
    for (var i = 0; i < 12; i++) { var a = i * TAU / 12 + t * 0.3, L = r * (1.3 + 0.25 * Math.sin(t * 4 + i)); sline(c, x + Math.cos(a) * r * 1.1, y + Math.sin(a) * r * 1.1, x + Math.cos(a) * L * (1 + k * 0.3), y + Math.sin(a) * L * (1 + k * 0.3)); }
    c.lineCap = 'butt';
    c.fillStyle = '#ffffff'; circ(c, x, y, r * 0.95); c.fillStyle = C.col; var a0 = c.globalAlpha; c.globalAlpha = a0 * 0.6; circ(c, x, y, r); c.globalAlpha = a0;
  }

  /* draws a card's scene; u goes 0 to 1 over the run, then holds */
  function scene(c, C, t, u, play) {
    rect(c, '#0e1028', 0, 0, CW, CH);
    c.fillStyle = 'rgba(255,255,255,0.75)'; for (var i = 0; i < 70; i++) circ(c, hz(i, 1) * CW, hz(i, 2) * CH, 0.6 + hz(i, 3) * 1.2);
    var k = play ? ease(u) : 0, cx = 210, cy = 200;
    if (C.k === 'star') { starBall(c, C, cx, cy, C.r, t, k); return; }
    if (C.k === 'moon') {
      /* its planet (or dwarf planet) comes into view at the middle, and it goes round */
      var H = C.host, hr = H[1], a = -Math.PI / 2 + t * 0.9 * k, d = hr + 50 + C.r;
      c.globalAlpha = k;
      if (H[2]) { nib(c, 'rgba(232,208,160,0.7)', 5); c.beginPath(); c.ellipse(cx, cy, hr * 1.9, hr * 0.5, -0.2, 0, TAU); c.stroke(); }
      ball(c, { id: 'host', col: H[0], r: hr }, cx, cy, hr, t);
      nib(c, 'rgba(255,255,255,0.35)', 1.5); c.setLineDash([4, 6]); c.beginPath(); c.ellipse(cx, cy, d, d * 0.6, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      c.globalAlpha = 1;
      var mx = cx + Math.cos(a) * d * k + (1 - k) * 0, my = cy + Math.sin(a) * d * 0.6 * k + (1 - k) * 0;
      if (k < 0.02) { mx = cx; my = cy; }
      ball(c, C, mx, my, C.r * (k < 0.02 ? 2.4 : 1), t);
      return;
    }
    /* a planet or a dwarf planet: the Sun to the left, its path, and it going round */
    var sx = 40, sy = 200, ox = 230, oy = 200, rx = 190, ry = 120;
    c.globalAlpha = k;
    starBall(c, { col: '#ffd84a' }, sx, sy, 18, t, 0);
    nib(c, 'rgba(255,255,255,0.35)', 1.5); c.beginPath(); c.ellipse(ox - 40, oy, rx, ry, 0, 0, TAU); c.stroke();
    if (C.k === 'dwarf') {
      /* lots of other icy or rocky bits share its path */
      c.fillStyle = C.id === 'ceres' ? '#9a948a' : '#c8d4e0';
      for (i = 0; i < 60; i++) { var b = hz(i, 5) * TAU + t * 0.05, w = 1 + (hz(i, 6) - 0.5) * 0.12; circ(c, ox - 40 + Math.cos(b) * rx * w, oy + Math.sin(b) * ry * w, 1.5 + hz(i, 7) * 2.5); }
    }
    c.globalAlpha = 1;
    var pa = 0.6 - t * 0.5 * k, px = ox - 40 + Math.cos(pa) * rx, py = oy + Math.sin(pa) * ry;
    var bx = cx + (px - cx) * k, by = cy + (py - cy) * k, br = C.r * (1 + (1 - k) * (C.k === 'dwarf' ? 2.2 : 0.6));
    ball(c, C, bx, by, br, t);
  }

  /* the key at the side: the four kinds, the one it is lit up */
  function icon(c, id, x, y) {
    if (id === 'star') starBall(c, { col: '#ffd84a' }, x, y, 6, 0, 0);
    else if (id === 'planet') { c.fillStyle = '#4a7ae0'; circ(c, x, y, 9); }
    else if (id === 'dwarf') { c.fillStyle = '#d8c0a0'; circ(c, x, y, 5); c.fillStyle = '#9a948a'; circ(c, x - 9, y + 5, 1.5); circ(c, x + 8, y - 5, 1.5); }
    else { c.fillStyle = '#4a7ae0'; circ(c, x - 2, y, 7); c.fillStyle = '#c8c8cc'; circ(c, x + 8, y - 6, 3); }
  }
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 82, 170, 252);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('What is it?', 505, 102, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var id = KINDS[i].id, y = 134 + i * 40, on = id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 428, y - 16, 154, 32);
      rect(c, '#1a1c38', 434, y - 13, 26, 26); icon(c, id, 447, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.textAlign = 'left'; c.fillText(KINDS[i].name, 466, y, 112); c.textAlign = 'center';
    }
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 505, 306, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var SB = GG.SkyBodies = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, skybodies: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 89, 300, -1180, 5, true, 2); },
    labelOf: function () { return ['SPACE', 'space sorting chart']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to sort the things in space' : 'Tap to look at today\u2019s space cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a dark chart on a stand: a star, a planet with a moon. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        rect(c, '#6a5038', -1, -18, 2, 4);
        rect(c, '#1a1c38', -15, -33, 30, 16);
        c.fillStyle = '#ffd84a'; circ(c, -8, -25, 3.5);
        c.fillStyle = '#4a7ae0'; circ(c, 4, -25, 3); c.fillStyle = '#c8c8cc'; circ(c, 9, -29, 1.4);
        c.fillStyle = '#ffffff'; circ(c, 12, -21, 0.6); circ(c, -12, -30, 0.6);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('sb-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        t = GG.dr.run(this, v, now, RUN, HOLD);
        if (t === null) return;
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000, play = t >= 0;
      c.save();
      scene(c, C, play ? t : tt, play ? clamp(t / 2.6, 0, 1) : 0, play);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.k;
        rect(c, 'rgba(255,255,255,0.94)', 380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; cfont(c, '800 17px Nunito, sans-serif');
        c.fillText(kindOf(C.k).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      cfont(c, '800 16px Nunito, sans-serif');
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.k; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(SB, {
    key: 'skybodies', pre: 'sb', per: PER_DAY, order: order, qs: QS, facts: GG.SKYBODIES_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Out in space there are stars, planets, dwarf planets and moons. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' What is it?';
    },
    run: 'Watch where it goes\u2026', more: 'And a question about space:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the space chart: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(SB, { key: 'skybodies', pre: 'sb', hint: 'Near here there is a chart of things in space. Is it a star, a planet, a dwarf planet or a moon?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
