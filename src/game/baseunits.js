/* Guin's Garden - v1.348: Metre, kilogram, second or candela?

   A base units board: on the left of the card, a picture about one of four
   of the units that measures everywhere are built on, and how each was
   first set and is set now: the metre (length), the kilogram (mass), the
   second (time) or the candela (how bright a light looks); on the right,
   four windows, one for each, where the card's one lights up in gold and
   comes to life. Each day three cards come up, one at a time, out of
   twelve, and she says which unit it is. The measures boards have length,
   mass and volume, units of length and temperature scales, but nothing on
   how the units themselves are set. Checked (December 2026):
   - NIST, "Meter": first meant to be one ten-millionth of the distance
     from the North Pole to the equator, on a line through Paris; in 1792
     astronomers set out to survey from Dunkirk, France, to Barcelona,
     Spain; a platinum, then platinum and iridium, prototype bar; since
     1983, the length of the path travelled by light in a vacuum in
     1/299,792,458 of a second; GPS relies on the speed of light.
   - NIST, "Kilogram": defined as the mass of a small polished cylinder,
     cast in 1879 of platinum and iridium, golf-ball-sized, kept in a
     triple-locked vault on the outskirts of Paris, nicknamed Le Grand K;
     many countries kept 1 kg standards; in November 2018 scientists voted
     to redefine it in terms of an invariant of nature, the Planck constant.
   - NIST, "Second" and "SI Units: Time": defined using caesium atoms;
     atomic clocks count 9,192,631,770 microwave oscillations; commercial
     caesium clocks keep time to within 1/3,000,000 of a second a year, and
     experimental clocks ten thousand times more precise still; atoms have
     become our best clocks, after watching the Earth's rotation.
   - NIST, "Candela": the base unit for measuring light as the eye sees
     it; a one-candela source looks as bright as a wax candle; flame was
     our first artificial light; in 1879 Jules Violle heated platinum to
     its melting point; defined with green light (540 x 10^12 hertz), as
     in daytime our eyes are most sensitive to greenish-yellow light, and
     at night, driving, to blue; lightbulbs are rated in lumens.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.baseunits = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(34,30,52,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8295;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'met', name: 'Metre', short: 'Metre', secret: 'Measures length' },
    { id: 'kil', name: 'Kilogram', short: 'Kilogram', secret: 'Measures mass' },
    { id: 'sec', name: 'Second', short: 'Second', secret: 'Measures time' },
    { id: 'can', name: 'Candela', short: 'Candela', secret: 'Measures brightness' }
  ];
  var CARDS = [
    { id: 'pole', k: 'met', name: 'Pole to equator', ask: 'It was first meant to be one ten-millionth of the distance from the North Pole to the equator.',
      says: 'Metre! It was meant to be a measure taken from the Earth itself.' },
    { id: 'survey', k: 'met', name: 'Dunkirk to Barcelona', ask: 'In 1792, two astronomers set out to work it out by surveying from Dunkirk in France to Barcelona in Spain.',
      says: 'Metre! The line they measured ran through Paris.' },
    { id: 'light', k: 'met', name: 'Light in empty space', ask: 'Since 1983, it has been set by how far light travels in empty space in a tiny, exact moment.',
      says: 'Metre! GPS uses the speed of light to work out where you are.' },
    { id: 'bigk', k: 'kil', name: 'The Big K', ask: 'For many years it was set by a small polished cylinder of platinum and iridium, kept in a triple-locked vault near Paris.',
      says: 'Kilogram! People called that cylinder Le Grand K, the Big K.' },
    { id: 'golf', k: 'kil', name: 'Size of a golf ball', ask: 'The metal cylinder that set it was about the size of a golf ball.',
      says: 'Kilogram! The cylinder was made in 1879.' },
    { id: 'planck', k: 'kil', name: 'A rule of nature', ask: 'In 2018, scientists voted to set it by a number from nature, the Planck constant, in place of a metal cylinder.',
      says: 'Kilogram! A number from nature never changes.' },
    { id: 'caesium', k: 'sec', name: 'Ticks of an atom', ask: 'Atomic clocks count 9,192,631,770 tiny waves from caesium atoms to measure one of these.',
      says: 'Second! It is the world\u2019s standard unit of time.' },
    { id: 'drift', k: 'sec', name: 'A tiny drift', ask: 'Caesium clocks you can buy keep time to within a three-millionth of one of these each year.',
      says: 'Second! The best clocks in laboratories are ten thousand times more precise still.' },
    { id: 'earth', k: 'sec', name: 'Watching the Earth', ask: 'People once kept time by watching the Earth turn, but now this is measured with atoms.',
      says: 'Second! Atoms make the best clocks of all.' },
    { id: 'candle', k: 'can', name: 'One wax candle', ask: 'A light of one of these looks about as bright as a wax candle.',
      says: 'Candela! It measures light as our eyes see it.' },
    { id: 'green', k: 'can', name: 'A hue of green', ask: 'It is set using green light, as our eyes are most sensitive to greenish-yellow light in the daytime.',
      says: 'Candela! At night, our eyes are more sensitive to blue light.' },
    { id: 'platinum', k: 'can', name: 'Glowing platinum', ask: 'In 1879, Jules Violle suggested setting it by the glow of platinum heated until it began to melt.',
      says: 'Candela! The very first lights people made were flames.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'bigk', q: 'What was the metal cylinder that set the kilogram nicknamed?',
      opts: ['The Big K', 'The Heavy One', 'Old Iron'], right: 0,
      why: 'It was called Le Grand K, the Big K.' },
    { id: 'pole', q: 'What was the metre first meant to be a part of?',
      opts: ['The distance from the North Pole to the equator', 'The length of a king\u2019s foot', 'The height of a door'], right: 0,
      why: 'It was meant to be one ten-millionth of the distance from the North Pole to the equator.' },
    { id: 'atom', q: 'Which atoms do atomic clocks count to measure a second?',
      opts: ['Caesium', 'Gold', 'Hydrogen'], right: 0,
      why: 'They count 9,192,631,770 tiny waves from caesium atoms.' },
    { id: 'candle', q: 'About how bright does a light of one candela look?',
      opts: ['Like a wax candle', 'Like the Sun', 'Like a lightning bolt'], right: 0,
      why: 'It looks about as bright as a wax candle.' },
    { id: 'green', q: 'Which colour of light are our eyes most sensitive to in the daytime?',
      opts: ['Greenish-yellow', 'Deep red', 'Violet'], right: 0,
      why: 'In the daytime, our eyes are most sensitive to greenish-yellow light.' },
    { id: 'bulb', q: 'How is a lightbulb\u2019s brightness given when you buy one?',
      opts: ['In lumens', 'In kilograms', 'In seconds'], right: 0,
      why: 'Lightbulbs are rated in lumens, not candelas.' },
    { id: 'light', q: 'Since 1983, the metre has been set by the speed of what?',
      opts: ['Light', 'Sound', 'A snail'], right: 0,
      why: 'A metre is the distance light travels in empty space in 1/299,792,458 of a second.' },
    { id: 'vote', q: 'When did scientists vote to stop using a metal cylinder to set the kilogram?',
      opts: ['In 2018', 'In 1066', 'They never did'], right: 0,
      why: 'In 2018 they voted to use the Planck constant, a number from nature.' }
  ];
  GG.BASEUNITS_FACTS = [
    'The metre was first meant to be one ten-millionth of the distance from the North Pole to the equator, along a line through Paris.',
    'In 1792, two astronomers set out to survey the line from Dunkirk in France to Barcelona in Spain, to work out the metre.',
    'Since 1983, a metre has been the distance light travels in empty space in 1/299,792,458 of a second.',
    'For many years, the kilogram was set by a small polished cylinder of platinum and iridium, about the size of a golf ball, kept in a triple-locked vault near Paris.',
    'In 2018, scientists voted to set the kilogram by the Planck constant, a number from nature, in place of a metal cylinder.',
    'A second is the time taken by 9,192,631,770 tiny waves of microwave radiation from caesium atoms. Atomic clocks count them.',
    'Caesium clocks you can buy keep time to within a three-millionth of a second each year.',
    'A light of one candela looks about as bright as a wax candle.',
    'The candela is set using green light, because in the daytime our eyes are most sensitive to greenish-yellow light.',
    'When you buy a lightbulb, its brightness is given in lumens, not candelas.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#221e34', PAPER = '#f4efe2', METAL = '#c8ccd4';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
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
  /* the shining metal cylinder, centre (x, y), r its radius */
  function cylinder(c, x, y, r) {
    var h = r * 2;
    var g = c.createLinearGradient(x - r, 0, x + r, 0);
    g.addColorStop(0, '#8a8e98'); g.addColorStop(0.4, '#f2f4f8'); g.addColorStop(1, '#7a7e88');
    c.fillStyle = g; c.fillRect(x - r, y - h / 2, r * 2, h);
    c.beginPath(); c.ellipse(x, y + h / 2, r, r * 0.3, 0, 0, Math.PI); c.fill();
    c.fillStyle = '#dfe2e8'; c.beginPath(); c.ellipse(x, y - h / 2, r, r * 0.3, 0, 0, TAU); c.fill();
  }
  function bellJar(c, x, y, w, h) {
    c.fillStyle = 'rgba(210,235,245,0.28)'; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h + w / 2); c.arc(x, y - h + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w / 2, y); c.closePath(); c.fill();
    nib(c, 'rgba(230,245,255,0.8)', 2); c.stroke();
    c.fillStyle = '#6a5a4a'; c.fillRect(x - w / 2 - 6, y, w + 12, 7);
  }
  function globe(c, x, y, r) {
    c.fillStyle = '#3a7ac0'; circ(c, x, y, r);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = '#6aac4a';
    c.beginPath(); c.ellipse(x - r * 0.25, y - r * 0.3, r * 0.35, r * 0.25, 0.4, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(x + r * 0.3, y + r * 0.2, r * 0.25, r * 0.38, -0.3, 0, TAU); c.fill();
    c.fillStyle = '#f4f8fc'; c.beginPath(); c.ellipse(x, y - r * 0.95, r * 0.45, r * 0.16, 0, 0, TAU); c.fill();
    c.restore();
  }
  function atom(c, x, y, r, t) {
    nib(c, '#9ad0ff', 2);
    for (var i = 0; i < 3; i++) { c.save(); c.translate(x, y); c.rotate(i * Math.PI / 3); c.beginPath(); c.ellipse(0, 0, r, r * 0.38, 0, 0, TAU); c.stroke(); c.restore(); }
    c.fillStyle = GOLD; circ(c, x, y, r * 0.18);
    for (i = 0; i < 3; i++) { var a = (t || 0) * 2 + i * 2.1, ang = i * Math.PI / 3; var ex = Math.cos(a) * r, ey = Math.sin(a) * r * 0.38; c.fillStyle = '#ffffff'; circ(c, x + ex * Math.cos(ang) - ey * Math.sin(ang), y + ex * Math.sin(ang) + ey * Math.cos(ang), 3); }
  }
  function wave(c, x0, x1, y, amp, per, col, w) {
    nib(c, col, w || 2.5); c.beginPath();
    for (var x = x0; x <= x1; x++) { var yy = y + Math.sin((x - x0) / per * TAU) * amp; if (x === x0) c.moveTo(x, yy); else c.lineTo(x, yy); }
    c.stroke();
  }
  function candle(c, x, y, s, f) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#f6efe0'; c.fillRect(-8, -40, 16, 40);
    c.fillStyle = 'rgba(0,0,0,0.08)'; c.fillRect(3, -40, 5, 40);
    nib(c, '#3a3030', 1.5); sline(c, 0, -40, 0, -45);
    var fl = 1 + 0.08 * Math.sin((f || 0) * 9);
    var g = c.createRadialGradient(0, -52, 0, 0, -52, 24 * fl); g.addColorStop(0, 'rgba(255,220,120,0.55)'); g.addColorStop(1, 'rgba(255,220,120,0)');
    c.fillStyle = g; circ(c, 0, -52, 24 * fl);
    c.fillStyle = '#ffb43a'; c.beginPath(); c.moveTo(0, -64 * fl + 12); c.quadraticCurveTo(7, -50, 0, -44); c.quadraticCurveTo(-7, -50, 0, -64 * fl + 12); c.fill();
    c.fillStyle = '#fff4c0'; c.beginPath(); c.ellipse(0, -49, 2.5, 4.5, 0, 0, TAU); c.fill();
    c.restore();
  }
  function clockFace(c, x, y, r, a) {
    c.fillStyle = PAPER; circ(c, x, y, r); nib(c, '#5a4a3a', 3); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    nib(c, '#5a4a3a', 1.5); for (var i = 0; i < 12; i++) { var b = i * TAU / 12; sline(c, x + Math.cos(b) * r * 0.82, y + Math.sin(b) * r * 0.82, x + Math.cos(b) * r * 0.94, y + Math.sin(b) * r * 0.94); }
    nib(c, '#c0392b', 2); sline(c, x, y, x + Math.cos(a - Math.PI / 2) * r * 0.85, y + Math.sin(a - Math.PI / 2) * r * 0.85);
    c.fillStyle = '#5a4a3a'; circ(c, x, y, 3);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'pole') {
      backdrop(c, 18, 54, 184, 248, '#0e1838', '#24346a');
      c.fillStyle = '#ffffff'; for (i = 0; i < 12; i++) circ(c, 24 + rnd(i, 1) * 176, 60 + rnd(i, 2) * 230, 1);
      globe(c, 110, 172, 76);
      /* the equator, round the front of the globe, and the line from the pole down to it */
      nib(c, 'rgba(255,255,255,0.8)', 2); c.beginPath(); c.ellipse(110, 172, 76, 14, 0, 0, Math.PI); c.stroke();
      nib(c, GOLD, 4); c.beginPath(); c.moveTo(110, 96); c.bezierCurveTo(132, 112, 142, 150, 136, 185); c.stroke();
      c.fillStyle = GOLD; circ(c, 110, 96, 5); circ(c, 136, 185, 5);
      tag(c, 'pole to equator', 110, 276);
    } else if (id === 'survey') {
      /* a coast, and a dashed line of measuring from the north coast to the south */
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#a8d4f0');
      c.fillStyle = '#d8c48a'; poly(c, [40, 70, 150, 64, 190, 110, 170, 190, 182, 250, 120, 262, 60, 240, 50, 170, 30, 120]);
      nib(c, '#7a5a3a', 3); c.setLineDash([8, 6]); sline(c, 102, 74, 118, 248); c.setLineDash([]);
      c.fillStyle = '#c0392b'; circ(c, 102, 74, 6); circ(c, 118, 248, 6);
      c.fillStyle = '#5a3a24'; circ(c, 108, 140, 4);
      tag(c, 'Dunkirk', 110, 96); tag(c, 'Barcelona', 120, 226);
      tag(c, 'one long line', 110, 284);
    } else if (id === 'light') {
      backdrop(c, 18, 54, 184, 248, '#0a0e20', '#14183a');
      c.fillStyle = '#ffe680'; circ(c, 40, 170, 9);
      var lg = c.createLinearGradient(40, 0, 190, 0); lg.addColorStop(0, 'rgba(255,240,170,0.9)'); lg.addColorStop(1, 'rgba(255,240,170,0.2)');
      c.fillStyle = lg; c.fillRect(40, 166, 150, 8);
      nib(c, '#ffffff', 2); sline(c, 40, 130, 40, 210); sline(c, 190, 130, 190, 210);
      tag(c, 'light in empty space', 110, 252);
    } else if (id === 'bigk') {
      backdrop(c, 18, 54, 184, 248, '#3a3a44', '#24242c');
      /* a vault door behind, with three locks */
      c.fillStyle = '#5a5a66'; circ(c, 110, 160, 86); c.fillStyle = '#4a4a54'; circ(c, 110, 160, 70);
      c.fillStyle = GOLD; for (i = 0; i < 3; i++) circ(c, 70 + i * 40, 92, 6);
      bellJar(c, 110, 226, 70, 96);
      cylinder(c, 110, 204, 14);
      c.fillStyle = '#6a5a4a'; c.fillRect(84, 220, 52, 6);
      tag(c, 'triple-locked vault', 110, 274);
    } else if (id === 'golf') {
      backdrop(c, 18, 54, 184, 248, '#e8e2d4', '#cfc6b2');
      cylinder(c, 76, 170, 24);
      c.fillStyle = '#ffffff'; circ(c, 148, 178, 22);
      c.fillStyle = 'rgba(0,0,0,0.12)'; for (i = 0; i < 14; i++) circ(c, 138 + rnd(i, 3) * 22, 166 + rnd(i, 4) * 24, 1.8);
      c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.ellipse(112, 204, 70, 6, 0, 0, TAU); c.fill();
      tag(c, 'about the same size', 110, 266);
    } else if (id === 'planck') {
      backdrop(c, 18, 54, 184, 248, '#26304e', '#3a4a74');
      c.globalAlpha = 0.45; cylinder(c, 70, 150, 20); c.globalAlpha = 1;
      nib(c, '#ff7a6a', 5); sline(c, 46, 126, 94, 174); sline(c, 94, 126, 46, 174);
      c.fillStyle = GOLD; for (i = 0; i < 8; i++) { var a = i * TAU / 8; c.beginPath(); c.moveTo(148, 150); c.lineTo(148 + Math.cos(a) * 34, 150 + Math.sin(a) * 34); c.lineTo(148 + Math.cos(a + 0.3) * 14, 150 + Math.sin(a + 0.3) * 14); c.fill(); }
      c.fillStyle = '#26304e'; circ(c, 148, 150, 16);
      c.font = '800 22px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.fillText('h', 148, 150);
      tag(c, 'a number from nature', 110, 264);
    } else if (id === 'caesium') {
      backdrop(c, 18, 54, 184, 248, '#141a34', '#20284e');
      atom(c, 70, 150, 40, 0.6);
      wave(c, 110, 196, 150, 12, 14, '#ffd84a', 3);
      tag(c, 'tiny waves, counted', 110, 258);
    } else if (id === 'drift') {
      backdrop(c, 18, 54, 184, 248, '#e0e4ea', '#c4ccd6');
      c.fillStyle = '#3a4250'; c.fillRect(36, 110, 148, 90); c.fillStyle = '#10161e'; c.fillRect(48, 124, 124, 40);
      c.font = '800 24px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#7aff9a'; c.fillText('12:00:00', 110, 145);
      c.fillStyle = '#7aa0c8'; for (i = 0; i < 4; i++) circ(c, 60 + i * 20, 184, 5);
      tag(c, 'hardly drifts at all', 110, 252);
    } else if (id === 'earth') {
      backdrop(c, 18, 54, 184, 248, '#0e1838', '#24346a');
      c.fillStyle = '#ffd24a'; circ(c, 40, 92, 14);
      globe(c, 120, 176, 58);
      nib(c, '#ffffff', 3); c.beginPath(); c.arc(120, 176, 74, Math.PI * 1.15, Math.PI * 1.75); c.stroke();
      c.fillStyle = '#ffffff'; var ea = Math.PI * 1.75; poly(c, [120 + Math.cos(ea) * 74 + 8, 176 + Math.sin(ea) * 74 + 2, 120 + Math.cos(ea) * 74 - 4, 176 + Math.sin(ea) * 74 - 8, 120 + Math.cos(ea) * 74 - 4, 176 + Math.sin(ea) * 74 + 8]);
      tag(c, 'the Earth turning', 110, 272);
    } else if (id === 'candle') {
      backdrop(c, 18, 54, 184, 248, '#1a1428', '#2a2240');
      candle(c, 110, 250, 2.2, 0);
      c.fillStyle = '#5a4a3a'; c.fillRect(70, 250, 80, 10);
      tag(c, 'one little flame', 110, 282);
    } else if (id === 'green') {
      backdrop(c, 18, 54, 184, 248, '#e8f4e0', '#cfe6c4');
      /* an eye, with greenish-yellow light coming in */
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(70, 150); c.quadraticCurveTo(110, 110, 150, 150); c.quadraticCurveTo(110, 190, 70, 150); c.fill();
      nib(c, '#3a3a44', 3); c.stroke();
      c.fillStyle = '#5a8a3a'; circ(c, 110, 150, 18); c.fillStyle = '#1a1a20'; circ(c, 110, 150, 8); c.fillStyle = '#ffffff'; circ(c, 114, 145, 3);
      nib(c, '#a8c830', 4); for (i = 0; i < 3; i++) sline(c, 30, 90 + i * 20, 84, 132 + i * 6);
      tag(c, 'greenish-yellow light', 110, 250);
    } else if (id === 'platinum') {
      backdrop(c, 18, 54, 184, 248, '#2a1a14', '#3a2418');
      c.fillStyle = '#6a6a72'; poly(c, [60, 200, 160, 200, 148, 240, 72, 240]);
      var pg = c.createRadialGradient(110, 196, 0, 110, 196, 60); pg.addColorStop(0, 'rgba(255,240,200,1)'); pg.addColorStop(0.3, 'rgba(255,200,110,0.8)'); pg.addColorStop(1, 'rgba(255,150,60,0)');
      c.fillStyle = pg; circ(c, 110, 190, 60);
      c.fillStyle = '#fff6d8'; c.beginPath(); c.ellipse(110, 200, 44, 8, 0, 0, TAU); c.fill();
      tag(c, 'heated until it melts', 110, 272);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#221e34';
  var IX = { met: 238, kil: 284, sec: 330, can: 376 }, IY = 86;
  var WX = { met: 222, kil: 310, sec: 222, can: 310 }, WY = { met: 140, kil: 140, sec: 206, can: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'met') {
      backdrop(c, x, y, WW, WH, '#f4efe2', '#e4dcc8');
      var grow = lit ? 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 1.6)) : 1;
      c.fillStyle = '#e8c060'; c.fillRect(x + 8, y + 26, 68, 12);
      nib(c, '#5a4a2a', 1); for (var i = 0; i <= 10; i++) sline(c, x + 8 + i * 6.8, y + 26, x + 8 + i * 6.8, y + (i % 5 ? 31 : 34));
      c.fillStyle = lit ? GOLD : '#c0392b'; c.fillRect(x + 8, y + 42, 68 * grow, 5);
    } else if (k === 'kil') {
      backdrop(c, x, y, WW, WH, '#e8e2d4', '#cfc6b2');
      var tip = lit ? Math.sin(t * 1.4) * 0.12 : 0;
      c.fillStyle = '#5a4a3a'; c.fillRect(x + 40, y + 20, 4, 34); c.fillRect(x + 28, y + 52, 28, 4);
      c.save(); c.translate(x + 42, y + 20); c.rotate(tip);
      nib(c, '#5a4a3a', 3); sline(c, -28, 0, 28, 0);
      c.fillStyle = '#8a7a5a'; c.fillRect(-34, 10, 14, 3); c.fillRect(20, 10, 14, 3);
      nib(c, '#5a4a3a', 1); sline(c, -27, 0, -27, 10); sline(c, 27, 0, 27, 10);
      cylinder(c, -27, 4, 5);
      c.restore();
    } else if (k === 'sec') {
      backdrop(c, x, y, WW, WH, '#e0e4ea', '#c4ccd6');
      clockFace(c, x + 42, y + 31, 24, lit ? Math.floor(t * 1) * TAU / 60 : 0.5);
    } else {
      backdrop(c, x, y, WW, WH, '#1a1428', '#2a2240');
      candle(c, x + 42, y + 60, 0.7, lit ? t : 0);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-baseunits', BG, 0.6, function (e2) {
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
  var SAY = { met: 'for how long', kil: 'for how heavy', sec: 'for how much time', can: 'for how bright' };

  /* the key at the side: a ruler, a weight, a clock, a candle */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'can' ? '#2a2240' : '#e8e2d4'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'met') { c.fillStyle = '#e8c060'; c.fillRect(x - 12, y - 4, 24, 8); nib(c, '#5a4a2a', 1); for (var i = 0; i < 6; i++) sline(c, x - 10 + i * 4, y - 4, x - 10 + i * 4, y); }
    else if (k === 'kil') cylinder(c, x, y + 1, 7);
    else if (k === 'sec') clockFace(c, x, y, 11, 1.2);
    else candle(c, x, y + 14, 0.4, 0);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which unit is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.BaseUnits = GG.dr.kit('baseunits', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'baseunits', pre: 'jx', per: PER_DAY, order: order, qs: QS, facts: GG.BASEUNITS_FACTS, next: 'nextCard',
    intro: 'Here are four of the units that measuring all over the world is built on.',
    q: 'Which unit is it?',
    run: 'Off to find out\u2026', more: 'And a question about units:',
    at: 'the base units board'
  });
  GG.tableBase(SET, { label: ['UNITS', 'base units board'], prompt: ['Tap to look at the base units', 'Tap to look at today\u2019s unit cards'], spot: [275, 300, -1180, 14, true, 2], key: 'baseunits', pre: 'jx', hint: 'Near here there is a base units board. Is each card about the metre, the kilogram, the second or the candela?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a ruler and a weight on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#e8e2d4'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#e8c060'; c.fillRect(-15, -26, 30, 6);
      cylinder(c, -4, -36, 6);
    }], draw: ['jx-stage', GG.dr.scene(SET, 'screen-baseunits', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
