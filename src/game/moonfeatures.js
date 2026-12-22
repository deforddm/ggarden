/* Guin's Garden - v1.208: Crater, mare or highland?

   A moon map on a stand: a pale Moon with its dark patches. Each day three
   cards come up, one at a time, out of twelve places and things on the
   Moon: Tycho, Copernicus, Tycho's central peak and a rock from space; the
   Sea of Tranquillity, the Ocean of Storms, the Sea of Crises and the dark
   lava rock; the pale parts, the first crust, the crowded craters and the
   pale rock anorthosite. She says whether it is a crater, a mare (a dark
   lava plain) or a highland. Then, on the Moon beside the close-up, the
   place lights up with a ring and lines run from it to the close-up.
   Every fact was checked (December 2026):
   - OpenStax, Astronomy 2e, "9.2 The Lunar Surface": the maria (Latin for
     'seas', one is a mare, pronounced 'mah ray') are mostly dark-coloured basalt, volcanic lava
     laid down billions of years ago, which partly filled the huge
     depressions called impact basins; they cover just 17% of the lunar
     surface, mostly on the side of the Moon that faces Earth; mare
     volcanism ended about 3.3 billion years ago; most of the crust (83%)
     is silicate rock called anorthosite; the highlands formed between 4.1
     and 4.4 billion years ago, of low-density rock that solidified on the
     cooling Moon like slag floating on a smelter, and are extremely
     heavily cratered; Tycho, about 82 kilometres across, is one of the
     youngest of the very large lunar craters; Copernicus is an impact
     crater almost 100 kilometres across.
   - OpenStax, Astronomy, "9.3 Impact Craters": a crater is generally 10 to
     15 times the diameter of the rock that made it; explosion craters are
     always essentially circular; a large crater has a flat floor and
     sometimes a central peak; around the rim is an ejecta blanket of rock
     thrown out, and lighter streaks are ejecta splashed out by the impact;
     there are typically 10 times more craters on the highlands than on a
     similar area of maria.
   - NASA, "Tycho crater's central peak": Tycho is about 82 kilometres
     wide and about 110 million years old; its central peak rises about 2
     kilometres above the crater floor.
   - NASA, "Apollo 11 Landing Site 2": Apollo 11 landed at Site 2, in the
     southwestern Mare Tranquillitatis, the Sea of Tranquility.
   - Open University, "The Moon": the paler areas are the highlands, the
     first crust, old, pale and heavily cratered; the darker maria are
     younger, flatter and less cratered, made of basalt lava.
   - BBC Sky at Night Magazine, "Lunar maria guide": the maria are dark
     features with no water in them; the Ocean of Storms is the largest,
     2,568 km across; the Sea of Crises is an isolated oval.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.moonfeatures = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,24,40,0.78)');
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 4095;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'crater', name: 'Crater', short: 'Crater', secret: 'Blasted out by a hit' },
    { id: 'mare', name: 'Mare', short: 'Mare', secret: 'A dark lava plain' },
    { id: 'highland', name: 'Highland', short: 'Highland', secret: 'Pale, old and cratered' }
  ];
  var CARDS = [
    { id: 'tycho', k: 'crater', name: 'Tycho', ask: 'Tycho is a round hollow about 82 kilometres across, with pale streaks spreading out all around it.',
      says: 'Crater! Tycho is about 82 kilometres wide and about 110 million years old, one of the youngest big craters.' },
    { id: 'copernicus', k: 'crater', name: 'Copernicus', ask: 'Copernicus is a great round bowl almost 100 kilometres across, blasted out of the ground.',
      says: 'Crater! Copernicus is an impact crater almost 100 kilometres wide.' },
    { id: 'peak', k: 'crater', name: 'A central peak', ask: 'A mountain stands in the middle of Tycho\u2019s flat floor, about 2 kilometres high.',
      says: 'Crater! Some big craters have a peak in the middle. Tycho\u2019s rises about 2 kilometres above its floor.' },
    { id: 'crash', k: 'crater', name: 'A rock from space', ask: 'A rock from space hits the Moon and blasts out a round hole, 10 to 15 times wider than itself.',
      says: 'Crater! A crater is usually 10 to 15 times wider than the rock that made it.' },
    { id: 'tranquil', k: 'mare', name: 'Sea of Tranquillity', ask: 'Apollo 11, the first Moon landing with people, came down on this dark, flat plain.',
      says: 'Mare! Apollo 11 landed in the Sea of Tranquillity, a dark plain of old lava.' },
    { id: 'storms', k: 'mare', name: 'Ocean of Storms', ask: 'The Ocean of Storms is the biggest dark patch on the Moon, 2,568 kilometres across.',
      says: 'Mare! The Ocean of Storms is the largest mare. There is no water in it, just dark lava rock.' },
    { id: 'crises', k: 'mare', name: 'Sea of Crises', ask: 'The Sea of Crises is a dark, flat oval standing on its own.',
      says: 'Mare! The Sea of Crises is a dark lava plain that stands apart from the others.' },
    { id: 'lava', k: 'mare', name: 'Dark lava rock', ask: 'Dark basalt lava flooded a huge hollow made by a giant hit, then set hard and flat.',
      says: 'Mare! The maria are dark basalt lava that filled huge basins. It stopped flowing about 3.3 billion years ago.' },
    { id: 'pale', k: 'highland', name: 'The pale parts', ask: 'The bright, pale land that covers most of the Moon, all around the dark patches.',
      says: 'Highland! The pale highlands cover most of the Moon. The dark maria cover only 17 per cent.' },
    { id: 'crust', k: 'highland', name: 'The first crust', ask: 'The Moon\u2019s first crust, which set hard on top of the cooling Moon 4.1 to 4.4 billion years ago.',
      says: 'Highland! The highlands are the Moon\u2019s first crust, made 4.1 to 4.4 billion years ago.' },
    { id: 'crowded', k: 'highland', name: 'Crowded with craters', ask: 'Rough land with about ten times as many craters as the same area of dark plain.',
      says: 'Highland! The highlands have about ten times as many craters as the same area of maria.' },
    { id: 'anorth', k: 'highland', name: 'A pale rock', ask: 'A light-coloured rock called anorthosite makes up most of this old, rough land.',
      says: 'Highland! Most of the Moon\u2019s crust is a pale rock called anorthosite.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'word', q: 'What does the word maria mean?',
      opts: ['Seas', 'Mountains', 'Holes'], right: 0,
      why: 'Maria is Latin for seas, but there is no water in them: they are dark lava rock.' },
    { id: 'side', q: 'Where are most of the maria?',
      opts: ['On the side that faces Earth', 'On the far side', 'Around the poles'], right: 0,
      why: 'Most of the maria are on the side of the Moon that faces Earth.' },
    { id: 'made', q: 'What are the maria made of?',
      opts: ['Dark lava rock', 'Dried-up seawater', 'Moon dust and ice'], right: 0,
      why: 'The maria are basalt, lava that flooded huge basins and set hard.' },
    { id: 'more', q: 'Which has more craters on the same area?',
      opts: ['Highlands', 'Maria', 'They have the same'], right: 0,
      why: 'The highlands have about ten times as many craters as the same area of maria.' },
    { id: 'size', q: 'About how wide is a crater, compared with the rock that made it?',
      opts: ['10 to 15 times wider', 'The same size', 'Half as wide'], right: 0,
      why: 'A crater is usually 10 to 15 times wider than the rock that made it.' },
    { id: 'tycho', q: 'About how old is the crater Tycho?',
      opts: ['110 million years', '4.4 billion years', '1,000 years'], right: 0,
      why: 'Tycho is about 110 million years old, one of the youngest big craters on the Moon.' },
    { id: 'apollo', q: 'Where did Apollo 11 land?',
      opts: ['Sea of Tranquillity', 'Ocean of Storms', 'Copernicus'], right: 0,
      why: 'Apollo 11 landed in the southwest of the Sea of Tranquillity.' },
    { id: 'rock', q: 'What is most of the Moon\u2019s crust made of?',
      opts: ['Anorthosite', 'Frozen water', 'Iron and nickel'], right: 0,
      why: 'Most of the Moon\u2019s crust is a pale rock called anorthosite.' }
  ];
  GG.MOON_FEATURE_FACTS = [
    'The dark patches on the Moon are called maria, Latin for seas. One of them is a mare, said MAH-ray.',
    'There is no water in the maria. They are dark basalt, lava that flooded huge hollows made by giant hits.',
    'The maria cover only 17 per cent of the Moon\u2019s surface, mostly on the side that faces Earth.',
    'The lava that made the maria stopped flowing about 3.3 billion years ago.',
    'The pale highlands are the Moon\u2019s first crust, made between 4.1 and 4.4 billion years ago.',
    'Most of the Moon\u2019s crust is a pale rock called anorthosite.',
    'The highlands have about ten times as many craters as the same area of maria.',
    'A crater is made when a rock from space hits the Moon. It is usually 10 to 15 times wider than the rock.',
    'Tycho is about 82 kilometres across and about 110 million years old. Its central peak rises about 2 kilometres above its floor.',
    'Copernicus is a crater almost 100 kilometres across.',
    'Apollo 11, the first Moon landing with people, came down in the Sea of Tranquillity.',
    'The Ocean of Storms is the biggest mare, 2,568 kilometres across.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('moonfeatures', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var GLOW = '#ffd84a';
  /* the close-up window on the left, and the Moon on the right */
  var VX = 24, VY = 54, VW = 164, VH = 266, WX = VX + VW / 2, WY = VY + VH / 2;
  var MX = 298, MY = 194, MR = 86;
  var PALE = '#d4d0c4', GREY = '#a8a498', DARK = '#57554f';
  /* the dark seas on the Moon's near side, as seen from Earth: x, y in
     Moon radii from the middle, then the size of each blob */
  var MARIA = [
    [-0.30, -0.45, 0.27, 0.24], [-0.62, -0.08, 0.22, 0.46], [-0.48, 0.22, 0.16, 0.2], [0.25, -0.42, 0.17, 0.16],
    [0.38, -0.08, 0.2, 0.18], [0.72, -0.28, 0.12, 0.1], [0.62, 0.15, 0.13, 0.15], [0.46, 0.32, 0.09, 0.09],
    [-0.24, 0.36, 0.17, 0.13], [-0.56, 0.4, 0.09, 0.09], [0.0, -0.74, 0.42, 0.06]
  ];
  /* where each card's place is on the Moon, and how big a ring it gets */
  var AT = {
    tycho: [-0.17, 0.72, 0.09], copernicus: [-0.33, -0.17, 0.1], peak: [-0.17, 0.72, 0.09], crash: [0.3, 0.6, 0.07],
    tranquil: [0.38, -0.06, 0.24], storms: [-0.62, -0.05, 0.4], crises: [0.72, -0.28, 0.15], lava: [-0.3, -0.45, 0.3],
    pale: [0.12, 0.55, 0.3], crust: [0.3, 0.52, 0.2], crowded: [0.05, 0.7, 0.18], anorth: [-0.05, 0.5, 0.16]
  };
  /* a crater seen at a slant: a shaded bowl with a pale rim on the lit side */
  function bowl(c, x, y, rx, ry, base) {
    c.fillStyle = 'rgba(255,255,255,0.32)'; ell(c, x + rx * 0.06, y + ry * 0.1, rx * 1.08, ry * 1.12);
    c.fillStyle = 'rgba(0,0,0,0.38)'; ell(c, x, y, rx, ry);
    c.fillStyle = base; ell(c, x + rx * 0.12, y + ry * 0.14, rx * 0.84, ry * 0.8);
  }
  /* a crater seen from straight above */
  function pit(c, x, y, r, base) { bowl(c, x, y, r, r, base); }
  /* a little scatter of craters, the same every time (from a fixed seed) */
  function scatter(c, n, seed, x0, y0, w, h, rmax, base) {
    var s = seed;
    function rnd() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    for (var i = 0; i < n; i++) { var r = 2 + rnd() * rmax; pit(c, x0 + rnd() * w, y0 + rnd() * h, r, base); }
  }
  /* the sky over a close-up seen at a slant, with Earth in it */
  function sky(c, hz, earth) {
    rect(c, '#05070e', VX, VY, VW, hz - VY);
    c.fillStyle = '#e8ecf4';
    for (var i = 0; i < 9; i++) circ(c, VX + 12 + (i * 47) % (VW - 20), VY + 8 + (i * 29) % Math.max(10, hz - VY - 14), 1.1);
    if (earth) { c.fillStyle = '#3a7ac8'; circ(c, VX + 126, VY + 30, 13); c.fillStyle = '#5aa05a'; ell(c, VX + 122, VY + 27, 6, 4); c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, VX + 130, VY + 35, 6, 2); }
  }

  /* ---------- the twelve close-ups, each moving a little with t ---------- */
  var PICS = {
    tycho: function (c, t) {
      var i, a;
      rect(c, GREY, VX, VY, VW, VH);
      scatter(c, 14, 7, VX, VY, VW, VH, 6, GREY);
      nib(c, 'rgba(250,250,240,0.55)', 4);
      for (i = 0; i < 12; i++) { a = i * TAU / 12 + 0.2; sline(c, WX + Math.cos(a) * 60, WY + Math.sin(a) * 60, WX + Math.cos(a) * 150, WY + Math.sin(a) * 150); }
      c.fillStyle = 'rgba(250,250,240,0.4)'; circ(c, WX, WY, 74);
      pit(c, WX, WY, 54, '#8a867c');
      c.fillStyle = '#b8b4a8'; circ(c, WX + 6, WY + 8, 8 + Math.sin(t * 2) * 0.5);
    },
    copernicus: function (c, t) {
      var i;
      rect(c, GREY, VX, VY, VW, VH);
      scatter(c, 18, 11, VX, VY, VW, VH, 5, GREY);
      c.fillStyle = 'rgba(250,250,240,0.3)'; circ(c, WX, WY, 76);
      pit(c, WX, WY, 64, '#8e8a80');
      nib(c, 'rgba(60,56,50,0.4)', 2);
      for (i = 1; i < 4; i++) { c.beginPath(); c.arc(WX + 4, WY + 5, 58 - i * 9, 0, TAU); c.stroke(); }
      c.fillStyle = '#c0bcb0';
      for (i = 0; i < 3; i++) circ(c, WX + 2 + i * 7, WY + 8 - (i % 2) * 6, 5 + Math.sin(t * 2 + i) * 0.4);
    },
    peak: function (c, t) {
      var hz = 132;
      sky(c, hz, false);
      rect(c, GREY, VX, hz, VW, VY + VH - hz);
      scatter(c, 6, 5, VX, hz + 6, VW, 40, 4, GREY);
      bowl(c, WX, 232, 76, 40, '#8a867c');
      c.fillStyle = '#c4c0b2'; poly(c, [WX - 22, 244, WX - 4, 196, WX + 6, 204, WX + 24, 244]);
      c.fillStyle = 'rgba(0,0,0,0.25)'; poly(c, [WX + 6, 204, WX + 24, 244, WX + 4, 244]);
      var e = (Math.sin(t * 2) + 1) / 2;
      nib(c, '#ffe08a', 2.5); c.lineCap = 'round';
      sline(c, WX + 40, 244, WX + 40, 198); sline(c, WX + 34, 204 + e, WX + 40, 198); sline(c, WX + 46, 204 + e, WX + 40, 198);
      cfont(c, '900 15px Nunito, sans-serif'); c.fillStyle = '#ffe08a'; c.fillText('2 km', WX + 40, 184, 60);
    },
    crash: function (c, t, play) {
      var hz = 120, f = play ? clamp(t / 0.9, 0, 1) : 0.45, hit = play && t > 0.9, k = play ? ease(clamp((t - 0.9) / 0.8, 0, 1)) : 0, i;
      sky(c, hz, false);
      rect(c, GREY, VX, hz, VW, VY + VH - hz);
      scatter(c, 7, 3, VX, hz + 8, VW, 120, 4, GREY);
      if (!hit) {
        var rx = VX + 20 + f * (WX - VX - 20), ry = VY + 10 + f * (236 - VY - 10);
        nib(c, 'rgba(255,200,120,0.6)', 5); c.lineCap = 'round'; sline(c, rx - 30, ry - 46, rx, ry);
        c.fillStyle = '#6a5a4a'; circ(c, rx, ry, 7);
      } else {
        bowl(c, WX, 236, 12 + 64 * k, 4 + 26 * k, '#8a867c');
        c.fillStyle = 'rgba(255,240,180,' + (0.8 * (1 - k)) + ')'; circ(c, WX, 230, 20 + 40 * k);
        c.fillStyle = '#8a8478';
        for (i = 0; i < 10; i++) { var a = Math.PI + i * Math.PI / 9; circ(c, WX + Math.cos(a) * (20 + 70 * k), 232 + Math.sin(a) * (10 + 60 * k) + 30 * k * k, 3); }
      }
    },
    tranquil: function (c, t) {
      var hz = 118, i;
      sky(c, hz, true);
      rect(c, DARK, VX, hz, VW, VY + VH - hz);
      scatter(c, 5, 9, VX, hz + 10, VW, 150, 4, DARK);
      /* the lander: a gold base on four legs and a grey cabin on top */
      var x = WX - 6, y = 228;
      nib(c, '#c8c4b8', 2.5);
      sline(c, x - 18, y, x - 32, y + 26); sline(c, x + 18, y, x + 32, y + 26); sline(c, x - 8, y + 4, x - 12, y + 28); sline(c, x + 8, y + 4, x + 12, y + 28);
      rect(c, '#d8a830', x - 20, y - 10, 40, 18);
      c.fillStyle = '#b8b8bc'; poly(c, [x - 14, y - 10, x - 10, y - 32, x + 12, y - 32, x + 16, y - 10]);
      c.fillStyle = '#2a2a34'; ell(c, x - 2, y - 22, 5, 4);
      /* footprints leading away */
      c.fillStyle = 'rgba(30,30,30,0.5)';
      for (i = 0; i < 6; i++) ell(c, x + 30 + i * 9, y + 34 + i * 6 + (i % 2) * 4, 2.6, 1.6);
      nib(c, '#e8e4d8', 1.5); sline(c, x + 92, y + 70, x + 92, y + 30 + Math.sin(t * 1.5) * 0.3);
    },
    storms: function (c, t) {
      var hz = 128;
      sky(c, hz, false);
      var g = c.createLinearGradient(0, hz, 0, VY + VH);
      g.addColorStop(0, '#6a6862'); g.addColorStop(1, '#4a4844');
      c.fillStyle = g; c.fillRect(VX, hz, VW, VY + VH - hz);
      scatter(c, 6, 13, VX, hz + 30, VW, 130, 3, DARK);
      var s = 1 + Math.sin(t * 1.6) * 0.02;
      nib(c, '#ffe08a', 2.5); c.lineCap = 'round';
      sline(c, VX + 14, 158, VX + VW - 14, 158);
      sline(c, VX + 14, 158, VX + 22, 152); sline(c, VX + 14, 158, VX + 22, 164);
      sline(c, VX + VW - 14, 158, VX + VW - 22, 152); sline(c, VX + VW - 14, 158, VX + VW - 22, 164);
      c.save(); c.translate(WX, 182); c.scale(s, s);
      cfont(c, '900 16px Nunito, sans-serif'); c.fillStyle = '#ffe08a'; c.fillText('2,568 km', 0, 0, VW - 20);
      c.restore();
    },
    crises: function (c, t) {
      rect(c, PALE, VX, VY, VW, VH);
      scatter(c, 30, 17, VX, VY, VW, VH, 7, PALE);
      c.fillStyle = DARK; ell(c, WX, WY, 60 + Math.sin(t * 1.4) * 0.6, 46);
      c.fillStyle = 'rgba(0,0,0,0.12)'; ell(c, WX + 6, WY + 6, 50, 38);
      scatter(c, 3, 23, WX - 40, WY - 26, 80, 50, 3, DARK);
    },
    lava: function (c, t, play) {
      var f = play ? ease(clamp((t - 0.2) / 1.6, 0, 1)) : 0.35, cool = play ? clamp((t - 1.6) / 1.2, 0, 1) : 0, i;
      rect(c, '#05070e', VX, VY, VW, VH);
      /* a cut through the ground: a great bowl in the pale crust */
      rect(c, PALE, VX, 150, VW, VY + VH - 150);
      c.fillStyle = '#05070e'; c.beginPath(); c.moveTo(VX, 150); c.lineTo(VX + 16, 150); c.quadraticCurveTo(WX, 290, VX + VW - 16, 150); c.lineTo(VX + VW, 150); c.lineTo(VX + VW, 140); c.lineTo(VX, 140); c.fill();
      c.save(); c.beginPath(); c.moveTo(VX + 16, 150); c.quadraticCurveTo(WX, 290, VX + VW - 16, 150); c.clip();
      var top = 222 - 68 * f, r = Math.round(230 - 150 * cool), g = Math.round(110 - 30 * cool), b = Math.round(40 + 40 * cool);
      rect(c, 'rgb(' + r + ',' + g + ',' + b + ')', VX, top, VW, 200);
      c.restore();
      /* the lava rising up a crack from below */
      nib(c, 'rgb(' + r + ',' + g + ',' + b + ')', 6); c.lineCap = 'round';
      c.beginPath(); c.moveTo(WX + 4, VY + VH); c.lineTo(WX - 6, 270); c.lineTo(WX + 6, 246); c.lineTo(WX, 220); c.stroke();
      c.fillStyle = 'rgba(0,0,0,0.12)';
      for (i = 0; i < 5; i++) circ(c, VX + 20 + i * 32, 296 + (i % 2) * 10, 6);
    },
    pale: function (c, t) {
      rect(c, PALE, VX, VY, VW, VH);
      scatter(c, 40, 29, VX, VY, VW, VH, 9, PALE);
      c.fillStyle = DARK; ell(c, VX + VW, VY + VH, 70, 60);
      c.fillStyle = 'rgba(255,255,240,' + (0.12 + 0.06 * Math.sin(t * 1.6)) + ')'; c.fillRect(VX, VY, VW, VH);
    },
    crust: function (c, t) {
      var bob = Math.sin(t * 1.6) * 2, i;
      rect(c, '#05070e', VX, VY, VW, 70);
      var g = c.createLinearGradient(0, 170, 0, VY + VH);
      g.addColorStop(0, '#e86a20'); g.addColorStop(1, '#a8301a');
      c.fillStyle = g; c.fillRect(VX, 160, VW, VY + VH - 160);
      c.fillStyle = 'rgba(255,220,120,0.7)';
      for (i = 0; i < 6; i++) circ(c, VX + 14 + i * 27, 220 + ((i * 37 + t * 30) % 90), 4);
      /* the pale crust floating on top, cratered */
      c.save(); c.translate(0, bob);
      c.fillStyle = PALE; poly(c, [VX, 124, VX + VW, 124, VX + VW, 176, VX + VW * 0.7, 182, VX + VW * 0.35, 176, VX, 182]);
      scatter(c, 9, 31, VX + 6, 126, VW - 12, 10, 4, PALE);
      c.restore();
    },
    crowded: function (c, t, play) {
      rect(c, PALE, VX, VY, VW, VH);
      scatter(c, 20, 41, VX, VY, VW, VH, 12, PALE);
      var n = play ? Math.floor(clamp(t / 2, 0, 1) * 40) : 20;
      scatter(c, n, 43, VX, VY, VW, VH, 6, PALE);
    },
    anorth: function (c, t) {
      var i, s;
      rect(c, '#2a2430', VX, VY, VW, VH);
      rect(c, '#4a3a2a', VX + 20, 250, VW - 40, 14);
      c.fillStyle = '#ece8de'; poly(c, [WX - 52, 246, WX - 44, 196, WX - 10, 176, WX + 34, 184, WX + 54, 216, WX + 46, 246]);
      c.fillStyle = 'rgba(0,0,0,0.12)'; poly(c, [WX + 10, 246, WX + 34, 184, WX + 54, 216, WX + 46, 246]);
      for (i = 0; i < 14; i++) {
        s = (Math.sin(t * 3 + i * 1.7) + 1) / 2;
        c.fillStyle = 'rgba(255,255,255,' + (0.35 + 0.6 * s) + ')';
        circ(c, WX - 36 + (i * 23) % 80, 196 + (i * 17) % 44, 1.4 + s);
      }
      rect(c, '#f4eed8', WX - 52, 278, 104, 24);
      cfont(c, '800 15px Nunito, sans-serif'); c.fillStyle = '#3a2a1a'; c.fillText('anorthosite', WX, 290, 98);
    }
  };

  /* the still parts, painted once (for each screen sharpness): space, the
     close-up window's frame and the Moon with its seas and craters */
  function paintBack(c) {
    var g = c.createLinearGradient(0, TOP, 0, BOT), i, m;
    g.addColorStop(0, '#0c1020'); g.addColorStop(1, '#1a2038');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    var sd = 61;
    function rnd() { sd = (sd * 9301 + 49297) % 233280; return sd / 233280; }
    c.fillStyle = '#e8ecf4';
    for (i = 0; i < 40; i++) circ(c, 200 + rnd() * 206, TOP + 4 + rnd() * (BOT - TOP - 8), (i % 3) ? 0.9 : 1.5);
    rect(c, '#3a4258', VX - 6, VY - 6, VW + 12, VH + 12);
    var h = c.createRadialGradient(MX - 24, MY - 24, 8, MX, MY, MR);
    h.addColorStop(0, '#e6e2d6'); h.addColorStop(1, '#b4b0a4');
    c.fillStyle = 'rgba(200,210,255,0.08)'; circ(c, MX, MY, MR + 8);
    c.fillStyle = h; circ(c, MX, MY, MR);
    c.save(); c.beginPath(); c.arc(MX, MY, MR, 0, TAU); c.clip();
    c.fillStyle = 'rgba(80,78,72,0.82)';
    for (i = 0; i < MARIA.length; i++) { m = MARIA[i]; ell(c, MX + m[0] * MR, MY + m[1] * MR, m[2] * MR, m[3] * MR); }
    scatter(c, 40, 53, MX - MR, MY + MR * 0.2, MR * 2, MR * 0.8, 2.4, '#c8c4b8');
    /* Tycho, bright with its rays */
    nib(c, 'rgba(255,255,250,0.4)', 1.2);
    for (i = 0; i < 10; i++) { var a = i * TAU / 10 + 0.3; sline(c, MX - 0.17 * MR, MY + 0.72 * MR, MX - 0.17 * MR + Math.cos(a) * 26, MY + 0.72 * MR + Math.sin(a) * 26); }
    pit(c, MX - 0.17 * MR, MY + 0.72 * MR, 4, '#d8d4c8');
    pit(c, MX - 0.33 * MR, MY - 0.17 * MR, 4.5, '#c8c4b8');
    c.restore();
  }
  var MF;
  function back(c) {
    var S = GG.cardStore('screen-moonfeatures'), d = MF._dpr || 1;
    if (S.key !== d) {
      if (S.cv) { S.cv.width = S.cv.height = 1; }
      var cv = document.createElement('canvas');
      cv.width = Math.round((R - L) * d); cv.height = Math.round((BOT - TOP) * d);
      var x = cv.getContext('2d'); x.scale(d, d); x.translate(-L, -TOP); paintBack(x);
      S.cv = cv; S.key = d;
    }
    c.drawImage(S.cv, L, TOP, R - L, BOT - TOP);
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#1a1e2e', '#c8ccd8', true);
    back(c);
    var e = play ? ease(clamp((t - 0.3) / 1.2, 0, 1)) : 0;
    c.save(); c.beginPath(); c.rect(VX, VY, VW, VH); c.clip();
    PICS[C.id](c, play ? t : 0.8, play);
    c.restore();
    if (play && e > 0) {
      var p = AT[C.id], x = MX + p[0] * MR, y = MY + p[1] * MR, r = p[2] * MR + 4 + Math.sin(t * 4) * 1.5;
      c.save(); c.globalAlpha = e;
      c.fillStyle = 'rgba(255,216,74,0.12)';
      poly(c, [VX + VW, VY, x, y - r, x, y + r, VX + VW, VY + VH]);
      nib(c, 'rgba(255,216,74,0.7)', 1.5); sline(c, VX + VW, VY, x, y - r); sline(c, VX + VW, VY + VH, x, y + r);
      nib(c, GLOW, 3); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
      c.restore();
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, kindOf(C.k).name.toLowerCase(), MX, 306);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: each kind's own little picture */
  function icon(c, id, x, y) {
    c.save();
    if (id === 'crater') { rect(c, GREY, x - 16, y - 16, 32, 32); pit(c, x, y, 11, '#8a867c'); }
    else if (id === 'mare') { rect(c, PALE, x - 16, y - 16, 32, 32); c.fillStyle = DARK; ell(c, x, y, 13, 10); }
    else { rect(c, PALE, x - 16, y - 16, 32, 32); pit(c, x - 7, y - 6, 5, PALE); pit(c, x + 7, y + 2, 6, PALE); pit(c, x - 4, y + 9, 3.5, PALE); }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which part of the Moon?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  MF = GG.MoonFeatures = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 135, 1180, 300, 5, true, 2); },
    labelOf: function () { return ['MOON MAP', 'moon map']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find each place on the Moon' : 'Tap to look at today\u2019s Moon cards';
    },

    /* ---------- in the world ---------- */
    /* a moon map on a stand: a pale Moon with its dark seas. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#1a2038'; c.fillRect(-16, -38, 32, 26);
        c.fillStyle = '#d8d4c8'; c.beginPath(); c.arc(0, -25, 11, 0, Math.PI * 2); c.fill();
        c.fillStyle = 'rgba(80,78,72,0.85)';
        c.beginPath(); c.ellipse(-4, -29, 4, 3, 0, 0, Math.PI * 2); c.ellipse(4, -26, 3, 3, 0, 0, Math.PI * 2); c.ellipse(-6, -23, 2.5, 4, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#f4f0e4'; c.beginPath(); c.arc(-2, -17, 1.4, 0, Math.PI * 2); c.fill();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'mf-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(MF, {
    key: 'moonfeatures', pre: 'mf', per: PER_DAY, order: order, qs: QS, facts: GG.MOON_FEATURE_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'A crater is a round hollow blasted out by a rock from space. A mare (say MAH-ray) is a dark, flat plain of old lava. The highlands are the pale, old, cratered land. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it a crater, a mare or a highland?';
    },
    run: 'Watch the Moon\u2026', more: 'And a question about the Moon:',
    at: 'the moon map'
  });
  GG.tableBase(MF, { key: 'moonfeatures', pre: 'mf', hint: 'Near here there is a moon map. Is each place on the Moon a crater, a mare or a highland?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
