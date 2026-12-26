/* Guin's Garden - v1.264: Jupiter, Saturn or Uranus?

   A moon board: on the left of the card, a picture of one of the moons of
   the giant planets, like volcanic Io, hazy Titan or dark Umbriel; on the
   right, a dark board of sky and stars with three little planet signs along
   the top. Each day three cards come up, one at a time, out of twelve, and
   she says whose moon it is. Then a gold planet comes out in the middle of
   the board, banded Jupiter, ringed Saturn or Uranus on its side, with the
   little moon going round it.
   Every fact was checked (December 2026):
   - The Planetary Society, "What are Jupiter's Galilean moons?": Galileo
     Galilei first saw all four through a telescope in 1610; Io is the most
     volcanic world in the solar system, covered in more than 400 active
     volcanoes; under about 30 km (19 miles) of ice, Europa may be holding
     an ocean; Ganymede is the largest moon in the solar system, even bigger
     than the planet Mercury, and the only moon with its own magnetic
     field; Callisto has more impact craters than any other body in the
     solar system.
   - NASA Science, "Saturn moons: facts": Titan is Saturn's largest moon,
     wrapped in haze, an atmosphere that makes it look like a fuzzy orange
     ball; liquid methane and ethane rain from its sky and fill lakes; it is
     the only known world other than Earth where liquid collects on its
     surface; plumes on Enceladus spray water ice and vapour; Cassini saw
     the large Herschel Crater on Mimas; Iapetus has one snow-white
     hemisphere while the other is nearly as dark as charcoal.
   - NASA Science, "Uranus moons: facts": Uranus's moons are named for
     characters of Shakespeare, and a couple for characters in the works of
     Alexander Pope; Titania is Uranus's largest moon, found by William
     Herschel in 1787; Miranda is the innermost and smallest of the five
     major moons, with fault canyons as much as 12 times as deep as the
     Grand Canyon; Ariel has the brightest surface of all the moons of
     Uranus; Umbriel is the darkest of the five large moons, with a bright
     ring on one side.
   No count of moons is given, as the counts keep changing.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.giantmoons = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(16,14,36,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5775;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'jup', name: 'Jupiter', short: 'Jupiter', secret: 'The biggest planet' },
    { id: 'sat', name: 'Saturn', short: 'Saturn', secret: 'The grandest rings' },
    { id: 'ura', name: 'Uranus', short: 'Uranus', secret: 'Spins on its side' }
  ];
  var CARDS = [
    { id: 'io', k: 'jup', name: 'Io', ask: 'Io: the most volcanic world in the solar system, with more than 400 active volcanoes.',
      says: 'Jupiter! Io, one of Jupiter\u2019s moons, is the most volcanic world in the solar system.' },
    { id: 'europa', k: 'jup', name: 'Europa', ask: 'Europa: a moon of ice, which may hold a deep ocean under about 30 km of it.',
      says: 'Jupiter! Under about 30 km of ice, Jupiter\u2019s moon Europa may hold a deep ocean.' },
    { id: 'ganymede', k: 'jup', name: 'Ganymede', ask: 'Ganymede: the biggest moon in the solar system, bigger even than the planet Mercury.',
      says: 'Jupiter! Ganymede, the biggest moon of all, goes round Jupiter, the biggest planet.' },
    { id: 'callisto', k: 'jup', name: 'Callisto', ask: 'Callisto: it has more craters than anything else in the solar system.',
      says: 'Jupiter! Callisto, one of Jupiter\u2019s moons, has more craters than anything else in the solar system.' },
    { id: 'titan', k: 'sat', name: 'Titan', ask: 'Titan: a fuzzy orange moon with lakes of liquid methane, the only world besides Earth known to have liquid on its surface.',
      says: 'Saturn! Titan is Saturn\u2019s biggest moon, with lakes of liquid methane and ethane.' },
    { id: 'enceladus', k: 'sat', name: 'Enceladus', ask: 'Enceladus: a white moon whose plumes spray water ice and vapour out into space.',
      says: 'Saturn! Plumes on Saturn\u2019s moon Enceladus spray water ice and vapour.' },
    { id: 'mimas', k: 'sat', name: 'Mimas', ask: 'Mimas: a small moon with one enormous crater, called Herschel Crater.',
      says: 'Saturn! Mimas, with its huge Herschel Crater, goes round Saturn.' },
    { id: 'iapetus', k: 'sat', name: 'Iapetus', ask: 'Iapetus: one half of it is snow-white, and the other half nearly as dark as charcoal.',
      says: 'Saturn! Iapetus, one of Saturn\u2019s moons, is half snow-white and half nearly as dark as charcoal.' },
    { id: 'titania', k: 'ura', name: 'Titania', ask: 'Titania: the biggest moon of its planet, found by William Herschel in 1787.',
      says: 'Uranus! Titania is Uranus\u2019s biggest moon. Like most of its moons, it is named after someone in a Shakespeare play.' },
    { id: 'miranda', k: 'ura', name: 'Miranda', ask: 'Miranda: the smallest of its planet\u2019s five big moons, with canyons up to 12 times as deep as the Grand Canyon.',
      says: 'Uranus! Miranda is the smallest of Uranus\u2019s five big moons.' },
    { id: 'ariel', k: 'ura', name: 'Ariel', ask: 'Ariel: it has the brightest surface of all its planet\u2019s moons.',
      says: 'Uranus! Ariel has the brightest surface of all the moons of Uranus.' },
    { id: 'umbriel', k: 'ura', name: 'Umbriel', ask: 'Umbriel: the darkest of its planet\u2019s five big moons, with a bright ring on one side.',
      says: 'Uranus! Umbriel is the darkest of Uranus\u2019s five big moons.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'galileo', q: 'Who first saw Jupiter\u2019s four biggest moons, in 1610?',
      opts: ['Galileo Galilei', 'William Herschel', 'Isaac Newton'], right: 0,
      why: 'Galileo Galilei, through a telescope.' },
    { id: 'mercury', q: 'Which is bigger, Ganymede or the planet Mercury?',
      opts: ['Ganymede', 'Mercury', 'They are the same size'], right: 0,
      why: 'Ganymede, the biggest moon in the solar system, is bigger than Mercury.' },
    { id: 'liquid', q: 'Besides Earth, which world is known to have liquid on its surface?',
      opts: ['Titan', 'Io', 'Callisto'], right: 0,
      why: 'Titan, Saturn\u2019s biggest moon, has lakes of liquid methane and ethane.' },
    { id: 'names', q: 'Most of Uranus\u2019s moons are named after people in whose plays?',
      opts: ['William Shakespeare', 'Charles Dickens', 'Lewis Carroll'], right: 0,
      why: 'William Shakespeare, and a couple after people in the works of Alexander Pope.' },
    { id: 'herschel', q: 'Who found Titania, Uranus\u2019s biggest moon, in 1787?',
      opts: ['William Herschel', 'Galileo Galilei', 'Nicolaus Copernicus'], right: 0,
      why: 'William Herschel found Titania and Oberon, the first of Uranus\u2019s moons to be found, in 1787.' },
    { id: 'iapetus', q: 'What is odd about Saturn\u2019s moon Iapetus?',
      opts: ['One half is white, the other dark', 'It is shaped like a cube', 'It glows green'], right: 0,
      why: 'One half is snow-white, the other nearly as dark as charcoal.' },
    { id: 'plumes', q: 'What do the plumes on Enceladus spray into space?',
      opts: ['Water ice and vapour', 'Hot lava', 'Sand and dust'], right: 0,
      why: 'Water ice and vapour.' },
    { id: 'europa', q: 'What may lie under Europa\u2019s ice?',
      opts: ['A deep ocean', 'A forest', 'A desert of sand and stones'], right: 0,
      why: 'Under about 30 km of ice, Europa may hold a deep ocean.' }
  ];
  GG.GIANT_MOON_FACTS = [
    'Jupiter, Saturn and Uranus all have many moons, and each moon is a world of its own.',
    'In 1610 Galileo Galilei saw Jupiter\u2019s four biggest moons through a telescope: Io, Europa, Ganymede and Callisto.',
    'Io is the most volcanic world in the solar system, with more than 400 active volcanoes.',
    'Under about 30 km of ice, Europa may hold a deep ocean.',
    'Ganymede is the biggest moon in the solar system, bigger than the planet Mercury, and the only moon with its own magnetic field.',
    'Callisto has more craters than anything else in the solar system.',
    'Titan, Saturn\u2019s biggest moon, has lakes of liquid methane and ethane. It is the only world besides Earth known to have liquid on its surface.',
    'Plumes on Saturn\u2019s moon Enceladus spray water ice and vapour out into space.',
    'One half of Saturn\u2019s moon Iapetus is snow-white, and the other half nearly as dark as charcoal.',
    'Most of Uranus\u2019s moons are named after people in William Shakespeare\u2019s plays, and a couple after people in the works of Alexander Pope. Titania is the biggest.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', SKY = '#141230';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function stars(c) { c.fillStyle = 'rgba(255,255,255,0.7)'; for (var i = 0; i < 22; i++) circ(c, 24 + (i * 67) % 172, 60 + (i * 41) % 236, i % 3 ? 1 : 1.6); }
  /* a moon's disc, clipped so its marks stay on it */
  function disc(c, x, y, r, col, marks) {
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = col; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    if (marks) marks();
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.arc(x + r * 0.35, y + r * 0.3, r, 0, TAU); c.arc(x + r * 3, y, r, 0, TAU, true); c.fill();
    c.restore();
  }
  function craters(c, x, y, r, n, col) { c.fillStyle = col; for (var i = 0; i < n; i++) { var a = i * 2.39, d = r * Math.sqrt((i + 0.5) / n) * 0.92; circ(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 2 + (i % 4) * 1.6); } }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    rect(c, SKY, 18, 54, 184, 248); stars(c);
    var X = 110, Y = 160, R = 62;
    if (id === 'io') {
      disc(c, X, Y, R, '#e8c858', function () { c.fillStyle = '#b06a2a'; [[-20, -18, 6], [14, -30, 5], [24, 6, 7], [-30, 14, 5], [0, 28, 6], [-6, -2, 4]].forEach(function (s) { circ(c, X + s[0], Y + s[1], s[2]); }); });
      /* a volcano's plume rising off the edge */
      nib(c, 'rgba(250,220,150,0.8)', 2.5);
      for (var f = -3; f <= 3; f++) { c.beginPath(); c.moveTo(X - 6, Y - R + 6); c.quadraticCurveTo(X - 6 + f * 7, Y - R - 52, X - 6 + f * 14, Y - R + 2 - Math.abs(f) * 2); c.stroke(); }
      words(c, '400 volcanoes', X, 282, 16, WHITE);
    } else if (id === 'europa') {
      disc(c, X, Y, R, '#e8e0d0', function () { nib(c, '#a86a4a', 2.5); [[-60, -20, 60, 10], [-50, 30, 50, -40], [-20, -60, 10, 60], [-60, 50, 60, 40]].forEach(function (l) { c.beginPath(); c.moveTo(X + l[0], Y + l[1]); c.quadraticCurveTo(X, Y + (l[1] + l[3]) / 2 + 10, X + l[2], Y + l[3]); c.stroke(); }); });
      /* a slice under the ice: the ocean */
      rect(c, '#e8e0d0', 30, 238, 160, 10); rect(c, '#2a6ab0', 30, 248, 160, 16);
      words(c, 'ice', 110, 243, 15, '#4a3a2a');
      words(c, 'ocean', 110, 282, 16, WHITE);
    } else if (id === 'ganymede') {
      disc(c, 96, 150, 66, '#a8988a', function () { c.fillStyle = '#7a6a5e'; ell(c, 80, 130, 30, 22); ell(c, 120, 176, 24, 16); craters(c, 96, 150, 66, 10, '#d8ccc0'); });
      disc(c, 178, 236, 24, '#9a9a9a', function () { craters(c, 178, 236, 24, 6, '#7a7a7a'); });
      words(c, 'Mercury', 162, 282, 15, WHITE);
    } else if (id === 'callisto') {
      disc(c, X, Y, R, '#5a4e46', function () { craters(c, X, Y, R, 46, '#a89a8e'); });
      words(c, 'craters', X, 282, 16, WHITE);
    } else if (id === 'titan') {
      disc(c, X, Y, R, '#e0942e', function () { c.fillStyle = '#2a2a40'; ell(c, X - 20, Y - 34, 16, 9); ell(c, X + 8, Y - 44, 10, 6); });
      nib(c, 'rgba(255,190,110,0.6)', 8); c.beginPath(); c.arc(X, Y, R + 5, 0, TAU); c.stroke();
      words(c, 'lakes', X - 20, Y - 12, 15, WHITE);
      words(c, 'orange haze', X, 282, 16, WHITE);
    } else if (id === 'enceladus') {
      disc(c, X, Y - 20, 52, '#f4f6f8', function () { nib(c, '#a8c8e0', 2.5); for (var i = 0; i < 4; i++) sline(c, X - 30 + i * 18, Y + 10, X - 20 + i * 18, Y + 26); });
      /* plumes spraying out of the bottom */
      c.fillStyle = 'rgba(210,230,250,0.7)';
      for (var p = 0; p < 4; p++) { var px = X - 24 + p * 16; c.beginPath(); c.moveTo(px - 3, Y + 30); c.lineTo(px - 14 + p * 4, Y + 96); c.lineTo(px + 12 + p * 4, Y + 96); c.lineTo(px + 3, Y + 30); c.fill(); }
      words(c, 'plumes', X, 282, 16, WHITE);
    } else if (id === 'mimas') {
      disc(c, X, Y, R, '#b8b8bc', function () { craters(c, X, Y, R, 14, '#9a9aa0'); c.fillStyle = '#8a8a90'; circ(c, X + 22, Y - 6, 22); c.fillStyle = '#b0b0b4'; circ(c, X + 22, Y - 6, 5); });
      words(c, 'one huge crater', X, 282, 16, WHITE);
    } else if (id === 'iapetus') {
      disc(c, X, Y, R, '#f2f2f2', function () { c.fillStyle = '#2a2420'; c.beginPath(); c.moveTo(X + 6, Y - R); c.quadraticCurveTo(X - 26, Y, X + 6, Y + R); c.lineTo(X - R, Y + R); c.lineTo(X - R, Y - R); c.fill(); });
      words(c, 'half and half', X, 282, 16, WHITE);
    } else if (id === 'titania') {
      disc(c, X, Y, R, '#a89c94', function () { craters(c, X, Y, R, 16, '#8a7e76'); nib(c, '#7a6e66', 3); sline(c, X - 40, Y - 20, X + 30, Y + 40); });
      words(c, 'found in 1787', X, 282, 16, WHITE);
    } else if (id === 'miranda') {
      disc(c, X, Y, R, '#b0aca4', function () {
        c.fillStyle = '#8a857c'; poly(c, [X - 10, Y - R, X + 30, Y - 10, X + 6, Y + R, X - 30, Y + 4]);
        nib(c, '#6a655c', 2.5); for (var g = 0; g < 4; g++) { c.beginPath(); c.moveTo(X - 26 + g * 8, Y - 50); c.lineTo(X + 10 + g * 8, Y + 50); c.stroke(); }
      });
      words(c, 'deep canyons', X, 282, 16, WHITE);
    } else if (id === 'ariel') {
      disc(c, X, Y, R, '#e8e8ec', function () { craters(c, X, Y, R, 22, '#cfcfd6'); });
      c.fillStyle = 'rgba(255,255,255,0.25)'; circ(c, X, Y, R + 10);
      words(c, 'the brightest', X, 282, 16, WHITE);
    } else {
      disc(c, X, Y, R, '#3e3a3a', function () { craters(c, X, Y, R, 12, '#4e4a4a'); nib(c, '#e8e2d0', 5); c.beginPath(); c.arc(X - 4, Y - R + 16, 10, 0, TAU); c.stroke(); });
      words(c, 'the darkest', X, 282, 16, WHITE);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#141230';
  var IX = { jup: 252, sat: 308, ura: 364 }, IY = 86;
  function planet(c, k, x, y, s, col, col2, ring) {
    if (k === 'jup') {
      c.save(); c.beginPath(); c.arc(x, y, 13 * s, 0, TAU); c.clip();
      c.fillStyle = col; c.fillRect(x - 13 * s, y - 13 * s, 26 * s, 26 * s);
      c.fillStyle = col2; c.fillRect(x - 13 * s, y - 6 * s, 26 * s, 3 * s); c.fillRect(x - 13 * s, y + 2 * s, 26 * s, 3 * s);
      c.restore(); return;
    }
    var tilt = k === 'sat' ? -0.35 : -1.5;
    nib(c, ring || col, 2.2 * s);
    c.beginPath(); c.ellipse(x, y, 17 * s, 5 * s, tilt, Math.PI, TAU); c.stroke();
    c.fillStyle = col; circ(c, x, y, 9 * s);
    c.beginPath(); c.ellipse(x, y, 17 * s, 5 * s, tilt, 0, Math.PI); c.stroke();
  }
  function sign(c, k, x, y, col) { col = col || '#d8d6ec'; planet(c, k, x, y, 0.9, col, 'rgba(20,18,48,0.9)'); }
  function board(c, C, e, t) {
    GG.dr.signs(c, GMT, 'screen-giantmoons', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1; e2.fillStyle = 'rgba(255,255,255,0.6)';
      for (var i = 0; i < 26; i++) circ(e2, 226 + (i * 53) % 164, 140 + (i * 37) % 126, i % 3 ? 0.9 : 1.5);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    /* the gold planet comes out in the middle, and its little moon goes round it */
    c.globalAlpha = g;
    var a = t * 1.4, mx = CX + Math.cos(a) * 66, my = CY + Math.sin(a) * 22, behind = Math.sin(a) < 0;
    nib(c, 'rgba(255,216,74,0.35)', 1.5); c.beginPath(); c.ellipse(CX, CY, 66, 22, 0, 0, TAU); c.stroke();
    if (behind) { c.fillStyle = '#e8e4f4'; circ(c, mx, my, 5); }
    planet(c, k, CX, CY, k === 'jup' ? 2.6 : 2.2, GOLD, '#c89a20', '#f0c040');
    if (!behind) { c.fillStyle = '#e8e4f4'; circ(c, mx, my, 5); }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#e4e2f4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { jup: 'the biggest planet', sat: 'has the grandest rings', ura: 'spins on its side' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Whose moon', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var GMT = GG.GiantMoons = GG.dr.kit('giantmoons', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = GMT.order, cardOf = GMT.cardOf, kindOf = GMT.kindOf;
  GG.pickTable(GMT, {
    key: 'giantmoons', pre: 'gm', per: PER_DAY, order: order, qs: QS, facts: GG.GIANT_MOON_FACTS, next: 'nextCard',
    intro: 'The giant planets have many moons, and each moon is a world of its own. Some go round Jupiter, the biggest planet, some round Saturn, with the grandest rings, and some round Uranus, which spins on its side.',
    q: 'Whose moon is it: Jupiter\u2019s, Saturn\u2019s or Uranus\u2019s?',
    run: 'Watch the sky\u2026', more: 'And a question about moons:',
    at: 'the moon board'
  });
  GG.tableBase(GMT, { label: ['MOONS', 'moon board'], prompt: ['Tap to find out about the moons of the giant planets', 'Tap to look at today\u2019s moon cards'], spot: [191, 300, -1180, 10, true, 2], key: 'giantmoons', pre: 'gm', hint: 'Near here there is a moon board. Does each moon go round Jupiter, Saturn or Uranus?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little ringed planet and its moon on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(-2, -31, 12, 3.5, -0.35, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#ffd84a'; c.beginPath(); c.arc(-2, -31, 6, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e8e4f4'; c.beginPath(); c.arc(11, -40, 2, 0, Math.PI * 2); c.fill();
    }], draw: ['gm-stage', GG.dr.scene(GMT, 'screen-giantmoons', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
