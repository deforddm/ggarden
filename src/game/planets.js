/* Guin's Garden - v1.116: The planet line-up

   A little table with a model of the solar system laid out on it: the Sun
   at one end and eight places in a row, one for each planet. The Earth is
   always in its place, third from the Sun, so she has somewhere to start.
   Each day four of the other seven planets come up, one at a time: she
   says which place it takes, counting out from the Sun, and the planet
   glides into its real place, with a fact about it. A strip along the
   bottom shows the same row drawn to scale, where the four rocky planets
   are squashed up close to the Sun and the giants are spread far out.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "The movement of the planets around
     the Sun": "The Sun is the centre of the solar system"; the planets
     "move around or orbit the Sun in an anticlockwise direction"; "It takes
     different planets different amounts of time to orbit the Sun,
     depending on their distance from the Sun"; "It takes 365 1/4 days, or
     one year, for Earth to complete one orbit of the Sun"; "The solar
     system is the name for our Sun and the planets that orbit it"; "The Sun
     is a star"; "Planets are large objects made of rock or gas that orbit a
     star"; a misconception is that the Earth is at the centre.
   - NASA Science, "Planets": "Our solar system has eight planets: Mercury,
     Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune"; the inner
     four "are known as terrestrial planets because they have solid
     surfaces"; "Jupiter and Saturn are gas giants"; "Uranus and Neptune are
     ice giants"; Jupiter is "the largest planet in our solar system";
     Mercury is "the planet nearest to the Sun, and the smallest planet";
     Pluto "was reclassified as a dwarf planet in 2006 by the International
     Astronomical Union".
   - NASA Science, "Solar system facts": "One astronomical unit (or AU) is
     the distance from the Sun to Earth, or about 93 million miles (150
     million kilometers)"; the terrestrial planets are "all small with solid,
     rocky surfaces".
   - NASA, Planetary Fact Sheet (in kilometres, and as ratios to the Earth):
     distance from the Sun 0.387, 0.723, 1, 1.52, 5.20, 9.57, 19.17, 30.18;
     orbital period 88.0, 224.7, 365.2, 687.0 days, then 11.9, 29.4, 83.7
     and 163.7 Earth years; diameter 0.383, 0.949, 1, 0.532, 11.21, 9.45,
     4.01, 3.88; mean temperature 167, 464, 15, -65, -110, -140, -195, -200
     degrees Celsius; a ring system for Jupiter, Saturn, Uranus and Neptune
     and none for the other four.

   Sparkles: 1 for each day's four, 1 more when all four places were right,
   and 1 for each of seven questions answered (one a day, after the four).
   Saved: Save.data.planets = { days, right (days with all four right),
   best, day, got (that day's answers: planet id -> place said), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the animal groups table */
  var WAIT = 1365;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_RIGHT = 1, PER_DAY = 4;
  var EARTH = 3;

  /* the eight planets, in order out from the Sun: distance (the Earth's is 1), width (the Earth's is 1) */
  var PLANETS = [
    { id: 'mercury', name: 'Mercury', at: 1, au: 0.387, wide: 0.383, kind: 'rocky', col: '#a8a39a', col2: '#7e796f',
      says: 'Mercury is 1st from the Sun. It is the smallest planet, and it goes round the Sun in just 88 days.' },
    { id: 'venus', name: 'Venus', at: 2, au: 0.723, wide: 0.949, kind: 'rocky', col: '#e8d29a', col2: '#c8a860',
      says: 'Venus is 2nd from the Sun. It is the hottest planet, about 464 \u00b0C, even hotter than Mercury, which is closer to the Sun.' },
    { id: 'earth', name: 'Earth', at: 3, au: 1, wide: 1, kind: 'rocky', col: '#4a8ad0', col2: '#5aa04a',
      says: 'The Earth is 3rd from the Sun, and goes round it once in 365\u00bc days: one year.' },
    { id: 'mars', name: 'Mars', at: 4, au: 1.52, wide: 0.532, kind: 'rocky', col: '#d0663a', col2: '#a04a2a',
      says: 'Mars is 4th from the Sun, about one and a half times as far out as the Earth. A year there lasts 687 Earth days.' },
    { id: 'jupiter', name: 'Jupiter', at: 5, au: 5.20, wide: 11.21, kind: 'gas giant', col: '#d8b88a', col2: '#a8744a',
      says: 'Jupiter is 5th from the Sun. It is the largest planet, about 11 times as wide as the Earth, and a gas giant.' },
    { id: 'saturn', name: 'Saturn', at: 6, au: 9.57, wide: 9.45, kind: 'gas giant', col: '#e8d49a', col2: '#c0a060', rings: true,
      says: 'Saturn is 6th from the Sun, about 9\u00bd times as far out as the Earth. It is a gas giant, with rings.' },
    { id: 'uranus', name: 'Uranus', at: 7, au: 19.17, wide: 4.01, kind: 'ice giant', col: '#a8dcd8', col2: '#7ab8b8',
      says: 'Uranus is 7th from the Sun, about 19 times as far out as the Earth. It is an ice giant, and one trip round the Sun takes about 84 Earth years.' },
    { id: 'neptune', name: 'Neptune', at: 8, au: 30.18, wide: 3.88, kind: 'ice giant', col: '#4a6ad0', col2: '#3a4aa0',
      says: 'Neptune is 8th, the farthest from the Sun, about 30 times as far out as the Earth. It is an ice giant, and one trip round the Sun takes about 164 Earth years.' }
  ];
  var PLACE = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
  /* the answer shows for this long, then the picture holds */
  var RUN = 1.6, HOLD = 2.4;

  var QS = [
    { id: 'centre', q: 'What is at the centre of our solar system?',
      opts: ['The Sun', 'The Earth', 'The Moon'], right: 0,
      why: 'The Sun, a star, is at the centre, and the planets go round it. People once thought the Earth was at the centre, but it goes round the Sun like the other planets.' },
    { id: 'year', q: 'How long does the Earth take to go once round the Sun?',
      opts: ['365\u00bc days, one year', 'One day', 'One month'], right: 0,
      why: 'The Earth goes once round the Sun in 365\u00bc days, which is one year.' },
    { id: 'far', q: 'Why do the planets take different lengths of time to go round the Sun?',
      opts: ['They are different distances from the Sun', 'They are different colours', 'Some are made of gas'], right: 0,
      why: 'The planets are different distances from the Sun. The farther out a planet is, the longer it takes to go round: Mercury takes 88 days, and Neptune about 164 years.' },
    { id: 'big', q: 'Which is the largest planet?',
      opts: ['Jupiter', 'Saturn', 'Neptune'], right: 0,
      why: 'Jupiter is the largest planet, about 11 times as wide as the Earth. Saturn is next.' },
    { id: 'hot', q: 'Which planet is the hottest?',
      opts: ['Venus', 'Mercury', 'Mars'], right: 0,
      why: 'Venus is the hottest planet, about 464 \u00b0C. That is hotter than Mercury, even though Mercury is closer to the Sun.' },
    { id: 'rocky', q: 'Which four planets are rocky, with solid surfaces?',
      opts: ['Mercury, Venus, Earth and Mars', 'Jupiter, Saturn, Uranus and Neptune', 'Mercury, Jupiter, Uranus and Mars'], right: 0,
      why: 'The four planets nearest the Sun, Mercury, Venus, Earth and Mars, are small and rocky, with solid surfaces. The four farther out are giants.' },
    { id: 'rings', q: 'Which planets have rings?',
      opts: ['Jupiter, Saturn, Uranus and Neptune', 'Only Saturn', 'None of them'], right: 0,
      why: 'All four giant planets, Jupiter, Saturn, Uranus and Neptune, have rings, not just Saturn.' }
  ];

  GG.PLANET_FACTS = [
    'The solar system is our Sun and the planets that go round it. The Sun is a star, and it is at the centre.',
    'There are eight planets. In order out from the Sun they are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.',
    'The planets go round, or orbit, the Sun anticlockwise.',
    'The Earth goes once round the Sun in 365\u00bc days, one year. Planets farther out take longer: Neptune takes about 164 Earth years.',
    'The four planets nearest the Sun, Mercury, Venus, Earth and Mars, are small and rocky, with solid surfaces.',
    'Jupiter and Saturn are gas giants, and Uranus and Neptune are ice giants. All four giants have rings.',
    'The Earth is about 150 million kilometres from the Sun. Neptune is about 30 times as far.',
    'Jupiter is the largest planet, about 11 times as wide as the Earth. Mercury is the smallest.',
    'Pluto used to be called a planet, but in 2006 astronomers decided that it is a dwarf planet.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function plOf(id) { for (var i = 0; i < PLANETS.length; i++) if (PLANETS[i].id === id) return PLANETS[i]; return null; }
  /* the seven she can be asked about: every planet but the Earth */
  var POOL = PLANETS.filter(function (P) { return P.at !== EARTH; });
  /* today's four, in the day's own order */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('planets-order', POOL.length) : POOL.map(function (x, i) { return i; }), out = [];
    for (var i = 0; i < o.length && out.length < PER_DAY; i++) out.push(POOL[o[i]]);
    return out;
  }
  /* on the card: where each place sits in the row, and how big a planet is drawn (not to scale) */
  function slotX(at) { return 106 + (at - 1) * 67; }
  var SLOT_Y = 168;
  function radius(P) { return 6 + 6 * Math.sqrt(P.wide); }
  /* the strip along the bottom, drawn to scale */
  var STRIP_X0 = 52, STRIP_X1 = 566;
  function stripX(P) { return STRIP_X0 + (STRIP_X1 - STRIP_X0) * P.au / 30.18; }

  /* one planet: a ball with a light side, bands on the giants, rings on Saturn */
  function drawPlanet(c, P, x, y, r, a) {
    c.save();
    if (a < 1) c.globalAlpha = a;
    if (P.rings) { c.strokeStyle = 'rgba(200,176,120,0.9)'; c.lineWidth = Math.max(1, r * 0.22); c.beginPath(); c.ellipse(x, y, r * 1.45, r * 0.4, -0.2, Math.PI, TAU); c.stroke(); }
    c.fillStyle = P.col; ell(c, x, y, r, r);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    if (P.id === 'earth') { c.fillStyle = P.col2; ell(c, x - r * 0.3, y - r * 0.2, r * 0.45, r * 0.35); ell(c, x + r * 0.35, y + r * 0.35, r * 0.3, r * 0.25); }
    else if (P.kind !== 'rocky') { c.fillStyle = P.col2; for (var k = -2; k <= 2; k++) c.fillRect(x - r, y + k * r * 0.36 - r * 0.07, r * 2, r * (P.kind === 'gas giant' ? 0.14 : 0.06)); }
    else { c.fillStyle = P.col2; ell(c, x + r * 0.3, y - r * 0.25, r * 0.22, r * 0.18); ell(c, x - r * 0.35, y + r * 0.3, r * 0.18, r * 0.15); }
    c.fillStyle = 'rgba(20,20,40,0.28)'; ell(c, x + r * 0.45, y + r * 0.1, r * 0.95, r * 1.1);
    c.restore();
    if (P.rings) { c.strokeStyle = 'rgba(214,190,130,0.95)'; c.lineWidth = Math.max(1, r * 0.22); c.beginPath(); c.ellipse(x, y, r * 1.45, r * 0.4, -0.2, 0, Math.PI); c.stroke(); }
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var PL = GG.Planets = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, planets: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PLANETS: PLANETS, POOL: POOL, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY, EARTH: EARTH,
    order: order, slotX: slotX, stripX: stripX, radius: radius,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 44, 1180, -300, 3, true, 2); },
    labelOf: function () { return ['ORDER', 'planet line-up']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the planet line-up' : 'Tap to look at today\u2019s planet line-up';
    },

    /* ---------- in the world ---------- */
    /* a table with a little Sun and a row of planets on it, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 30;
      cv.width = 52 * S; cv.height = 36 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#3a3a5a'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#2a2a44'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#f0b030'; ell(c, -17, -19, 6, 6);
        c.fillStyle = '#ffd860'; ell(c, -18, -20, 3.5, 3.5);
        var xs = [-9, -5.5, -1.5, 2.5, 8.5, 15, 20], rs = [1, 1.4, 1.5, 1.1, 3.2, 2.8, 2], ids = [0, 1, 2, 3, 4, 5, 7];
        for (var i = 0; i < xs.length; i++) {
          c.fillStyle = '#6a5a40'; c.fillRect(xs[i] - 0.4, -17, 0.8, 3);
          c.fillStyle = PLANETS[ids[i]].col; ell(c, xs[i], -17 - rs[i], rs[i], rs[i]);
        }
      }
      this._spr = cv;
      return cv;
    },

    draw: function () {
      var v = this.v, cv = GG.$('pl-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* a dark sky with a few fixed stars */
      c.fillStyle = '#14183a'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(255,255,255,0.55)';
      for (i = 0; i < 46; i++) { var sx = (i * 137 + i * i * 31) % CW, sy = 34 + (i * i * 53 + i * 29) % 226; c.fillRect(sx, sy, 1.5, 1.5); }
      /* which planet is on show: the one just answered, else the next, else the last one done */
      var P = v.run || (v.stage === 'guess' ? this.nextPlanet() : null), t = -1;
      if (!P && v.last) P = plOf(v.last);
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (P && v.last === P.id) t = RUN;
      var f = t < 0 ? 0 : ease(t / RUN), G = this.got(), running = v.stage === 'run';
      /* the Sun, a big glowing curve at the left */
      if (c.createRadialGradient) { var gl = c.createRadialGradient(-40, SLOT_Y, 84, -40, SLOT_Y, 126); gl.addColorStop(0, 'rgba(255,200,80,0.5)'); gl.addColorStop(1, 'rgba(255,200,80,0)'); c.fillStyle = gl; ell(c, -40, SLOT_Y, 126, 126); }
      c.fillStyle = '#f6b030'; ell(c, -40, SLOT_Y, 88, 88);
      c.fillStyle = '#ffd860'; ell(c, -48, SLOT_Y - 10, 70, 70);
      c.fillStyle = '#7a4a10'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 18px Nunito, sans-serif'; c.fillText('Sun', 22, SLOT_Y);
      /* the eight places: the Earth's always filled, others once answered today */
      c.strokeStyle = 'rgba(255,255,255,0.14)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(48, SLOT_Y); c.lineTo(CW - 8, SLOT_Y); c.stroke();
      for (i = 0; i < 8; i++) {
        var at = i + 1, x = slotX(at), Q2 = PLANETS[i], placed = at === EARTH || (Q2.id in G && !(running && Q2 === v.run) && Q2 !== P), lit = t >= 0 && P && P.at === at;
        var said = P && G[P.id], wrongHere = t >= 0 && P && said === at && said !== P.at;
        if (!placed && !lit) { c.setLineDash ? c.setLineDash([4, 4]) : 0; c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2; c.beginPath(); c.arc(x, SLOT_Y, 12, 0, TAU); c.stroke(); if (c.setLineDash) c.setLineDash([]); }
        if (wrongHere) { c.strokeStyle = 'rgba(240,110,80,0.9)'; c.lineWidth = 3; c.beginPath(); c.arc(x, SLOT_Y, 16, 0, TAU); c.stroke(); }
        if (placed) drawPlanet(c, Q2, x, SLOT_Y, radius(Q2), 1);
        c.fillStyle = lit ? '#ffd860' : wrongHere ? '#f08a6a' : 'rgba(230,232,250,0.85)'; c.font = '800 16px Nunito, sans-serif';
        c.fillText(PLACE[i], x, SLOT_Y + 44);
        if (placed || (lit && f >= 1)) { c.fillStyle = '#ffffff'; c.font = '800 15px Nunito, sans-serif'; c.fillText(Q2.name, x, SLOT_Y + 63, 64); }
      }
      /* the planet on show: waiting up top, then gliding down into its real place */
      if (P) {
        var x0 = 300, y0 = 74, x1 = slotX(P.at), r = radius(P);
        var px = x0 + (x1 - x0) * f, py = y0 + (SLOT_Y - y0) * f;
        if (t >= 0 && f >= 1) { c.strokeStyle = 'rgba(255,216,96,0.9)'; c.lineWidth = 3; c.beginPath(); c.arc(x1, SLOT_Y, r + 6, 0, TAU); c.stroke(); }
        drawPlanet(c, P, px, py, r, 1);
        if (t < 0) { c.fillStyle = '#ffffff'; c.font = '800 20px Nunito, sans-serif'; c.fillText(P.name + '?', x0, y0 + r + 18); }
      }
      /* the four planets along the top, with a tick or a cross once done */
      var O = order();
      c.font = '800 16px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 78 + i * 148, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.55)' : 'rgba(255,255,255,0.85)';
        c.fillRect(tx - 70, 6, 140, 22);
        c.fillStyle = '#2a2a44'; c.fillText(o2.name, done ? tx - 9 : tx, 17, done ? 112 : 130);
        if (done) { var ok = G[o2.id] === o2.at; c.fillStyle = ok ? '#3a8a2a' : '#b0482a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 56, 17); }
      }
      /* the same row drawn to scale: the rocky four squashed up by the Sun */
      c.fillStyle = 'rgba(255,255,255,0.1)'; GG.roundRect(c, 10, 262, 580, 76, 10); c.fill();
      c.fillStyle = 'rgba(230,232,250,0.9)'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'left';
      c.fillText('Drawn to scale, the distances look like this:', 22, 278);
      c.fillStyle = '#f6b030'; ell(c, STRIP_X0 - 22, 306, 9, 9);
      c.strokeStyle = 'rgba(255,255,255,0.3)'; c.lineWidth = 1; c.beginPath(); c.moveTo(STRIP_X0 - 12, 306); c.lineTo(STRIP_X1 + 6, 306); c.stroke();
      for (i = 0; i < 8; i++) {
        var Q3 = PLANETS[i], known = Q3.at === EARTH || (Q3.id in G && !(running && Q3 === v.run)) || (t >= 0 && P === Q3 && f >= 1);
        var sxp = stripX(Q3);
        c.fillStyle = known ? Q3.col : 'rgba(255,255,255,0.35)'; ell(c, sxp, 306, known ? 4 : 2.5, known ? 4 : 2.5);
      }
      c.textAlign = 'center'; c.fillStyle = 'rgba(230,232,250,0.9)'; c.font = '700 16px Nunito, sans-serif';
      c.fillText('rocky four', 60, 326);
      c.fillText('Jupiter', stripX(PLANETS[4]), 326); c.fillText('Saturn', stripX(PLANETS[5]), 326);
      c.fillText('Uranus', stripX(PLANETS[6]), 326); c.fillText('Neptune', stripX(PLANETS[7]) - 8, 326);
      /* the planet's line under the strip, once she has said */
      if (t >= 0 && P) {
        c.fillStyle = 'rgba(255,255,255,' + (0.9 * f) + ')'; GG.roundRect(c, 20, 346, 560, 48, 10); c.fill();
        c.fillStyle = 'rgba(34,36,70,' + f + ')'; c.font = '800 16px Nunito, sans-serif';
        var kind = P.kind === 'rocky' ? 'a rocky planet' : P.kind === 'ice giant' ? 'an ice giant' : 'a gas giant';
        c.fillText(P.name + ': ' + PLACE[P.at - 1] + ' from the Sun, ' + kind + '.', 300, 360, 548);
        c.fillText(P.au < 1 ? 'Closer to the Sun than the Earth is.' : 'About ' + farOf(P) + ' as far from the Sun as the Earth.', 300, 381, 548);
      }
    },
  };
  GG.pickTable(PL, {
    key: 'planets', pre: 'pl', per: PER_DAY, order: order, qs: QS, facts: GG.PLANET_FACTS, next: 'nextPlanet',
    right: function (P) { return P.at; },
    choices: function () { return PLACE.map(function (name, i) { return { id: i + 1, label: i + 1 === EARTH ? '3rd: Earth' : name, off: i + 1 === EARTH }; }); },
    ask: function (n, P) {
      return (n === 1 ? 'The planets go round the Sun, each one farther out than the last. The Earth is already in its place, 3rd from the Sun. ' : '') +
        'Planet ' + n + ' of 4: ' + P.name + '. Which place is it, counting out from the Sun?';
    },
    run: 'Let\u2019s see where it goes\u2026', more: 'And a question about the planets:',
    rest: 'Those were today\u2019s four planets. Come back tomorrow for four more.',
    done: function (n, pay) { return 'That is all four planets for today. You put ' + n + ' of 4 in the right place. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the planet line-up: ' + D.days + '. Days with all four right: ' + D.right + '. Best: ' + D.best + ' of 4. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(PL, { key: 'planets', pre: 'pl', hint: 'Near here there is a model of the solar system. Can you put the planets in order?', wait: WAIT, qs: QS, cw: CW, ch: CH });

  /* how many times as far out as the Earth, in words */
  function farOf(P) {
    var a = P.au;
    if (a < 2) return 'one and a half times';
    if (a < 6) return '5 times';
    if (a < 10) return '9\u00bd times';
    if (a < 20) return '19 times';
    return '30 times';
  }
  void PL;
})(window.GG = window.GG || {});
