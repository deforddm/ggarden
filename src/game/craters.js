/* Guin's Garden - v1.448: Meteor Crater, Vredefort, Lonar or Ries?

   A board of four craters made when a rock from space struck the Earth:
   Meteor Crater in Arizona, the Vredefort crater in South Africa, Lonar
   Lake in India and the Ries crater in Germany. Each day three cards come
   up, each about one of them, and she says which it is about. On the board
   on the right, the card's one comes to life in its little window: a tiny
   astronaut walks down into Meteor Crater, a ring of hills rises one hill
   at a time where the Vredefort crater has worn away, the lake in Lonar
   crater turns from green to pink, or the stone town inside the Ries
   crater twinkles with its tiny diamonds.

   Sources (Wikipedia, Meteor Crater, Vredefort impact structure, Lonar
   Lake and Nordlinger Ries):
   - Meteor Crater, or Barringer Crater: in the desert of northern
     Arizona, about 60 km east of Flagstaff and 29 km west of Winslow,
     made about 50,000 years ago; the mining engineer Daniel M. Barringer
     suspected it was made by an impact, and it is still privately owned
     by the Barringer family; NASA astronauts trained in it to prepare for
     the Apollo missions to the Moon; in 1960 Edward C. T. Chao and Eugene
     Shoemaker identified coesite there;
   - the Vredefort impact structure: in the Free State province of South
     Africa, named after the town of Vredefort near its centre; formed
     2.023 billion years ago; 170 to 300 km across when it was formed; the
     asteroid was estimated (2022) at 20 to 25 km across; the landscape has
     been eroded by 7 to 11 km, and what is left is a partial ring of hills
     70 km across; its central uplift, the Vredefort Dome, was added to the
     UNESCO World Heritage Sites in 2005;
   - Lonar Lake: near Lonar in the Buldhana district of Maharashtra, in
     India; the only terrestrial impact crater formed entirely within
     basalt; 1.8 km across and 150 m deep; a saline and highly alkaline
     lake; in early June 2020 it changed from its green colour to a reddish
     pink within two to three days, and studies suggested that higher
     salinity at low water favoured the growth of Halobacterium; a Ramsar
     site from November 2020;
   - the Ries crater (Nordlinger Ries): in western Bavaria and eastern
     Baden-Wurttemberg, in Germany; its rim about 24 km across; formed
     about 14.8 million years ago; the town of Nordlingen lies inside it,
     about 6 km from its centre, and its stone buildings contain millions
     of tiny diamonds, all less than 0.2 mm across; in 1960 Shoemaker and
     Chao showed it was made by an impact, the key evidence being coesite,
     formed only by the shock pressures of an impact; it is believed to be
     the source of the moldavite tektites found in southern Bohemia and
     Moravia (in the Czech Republic).
   (The meteor board says Meteor Crater is about 1 kilometre across and
   was made by a lump of iron and nickel about 50 metres wide; this board
   keeps to other things about it.)

   Other files: index.html (#screen-craters), css/style.css (#yd-stage),
   src/data/changelog.js and the notebook's topic list (Landscapes, with
   craters). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(84,66,56,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11295;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'met', name: 'Meteor Crater', short: 'Meteor Crater', secret: 'In the Arizona desert' },
    { id: 'vre', name: 'Vredefort', short: 'Vredefort', secret: 'In South Africa' },
    { id: 'lon', name: 'Lonar Lake', short: 'Lonar Lake', secret: 'A lake in India' },
    { id: 'rie', name: 'Ries crater', short: 'Ries crater', secret: 'In Germany' }
  ];
  var CARDS = [
    { id: 'barringer', k: 'met', name: 'Barringer\u2019s crater', ask: 'It is also called Barringer Crater, after a mining engineer who thought a space rock had made it.',
      says: 'Meteor Crater! The Barringer family still owns it today.' },
    { id: 'apollotrain', k: 'met', name: 'Apollo practice', ask: 'NASA astronauts trained inside it, to get ready for the Apollo trips to the Moon.',
      says: 'Meteor Crater! In 1960, coesite was found there: a mineral made only by the huge shock of an impact.' },
    { id: 'arizona50k', k: 'met', name: '50,000 years ago', ask: 'It was made about 50,000 years ago, in the desert of northern Arizona.',
      says: 'Meteor Crater! It lies between the towns of Flagstaff and Winslow.' },
    { id: 'twobillion', k: 'vre', name: 'Two billion years', ask: 'It was made about 2 billion years ago, in what is now South Africa.',
      says: 'Vredefort! The space rock that made it was about 20 to 25 kilometres wide.' },
    { id: 'ringhills', k: 'vre', name: 'A ring of hills', ask: 'It has worn away so much that what is left is part of a ring of hills, 70 kilometres across.',
      says: 'Vredefort! When it was made, it may have been 170 to 300 kilometres across.' },
    { id: 'unesco2005', k: 'vre', name: 'World Heritage 2005', ask: 'Its middle, called the Dome, became a UNESCO World Heritage Site in 2005.',
      says: 'Vredefort! It is named after the town of Vredefort, near its middle.' },
    { id: 'basaltonly', k: 'lon', name: 'All in basalt', ask: 'It is the only impact crater on Earth made entirely in basalt, a dark volcanic rock.',
      says: 'Lonar Lake! It is in the state of Maharashtra, in India.' },
    { id: 'pink2020', k: 'lon', name: 'Pink in 2020', ask: 'In June 2020, its water turned from green to pink in just two or three days.',
      says: 'Lonar Lake! Studies suggest tiny microbes, growing as the water got saltier, turned it pink.' },
    { id: 'saltyalk', k: 'lon', name: 'Salty and alkaline', ask: 'The lake that fills it is salty, and very alkaline.',
      says: 'Lonar Lake! The crater is 1.8 kilometres across and 150 metres deep.' },
    { id: 'towninside', k: 'rie', name: 'A town inside', ask: 'A whole town stands inside it, about 6 kilometres from its middle.',
      says: 'Ries crater! It is 24 kilometres across, and about 14.8 million years old.' },
    { id: 'tinydiamonds', k: 'rie', name: 'Tiny diamonds', ask: 'The stone buildings of the town inside it hold millions of tiny diamonds.',
      says: 'Ries crater! Each of the diamonds is less than 0.2 millimetres across.' },
    { id: 'moldavite', k: 'rie', name: 'Green glass', ask: 'A green glass called moldavite, found in the Czech Republic, is believed to come from it.',
      says: 'Ries crater! In 1960, scientists showed that it was made by an impact.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'ownq', q: 'Who still owns Meteor Crater?',
      opts: ['The Barringer family', 'NASA', 'A museum'], right: 0,
      why: 'Meteor Crater is also called Barringer Crater, and the Barringer family still owns it.' },
    { id: 'trainq', q: 'Who trained inside Meteor Crater, to get ready for trips to the Moon?',
      opts: ['NASA astronauts', 'Mountain climbers', 'Deep-sea divers'], right: 0,
      why: 'NASA astronauts trained in Meteor Crater to get ready for the Apollo trips to the Moon.' },
    { id: 'vageq', q: 'About how long ago was the Vredefort crater made?',
      opts: ['2 billion years', '2 thousand years', '200 years'], right: 0,
      why: 'The Vredefort crater was made about 2 billion years ago.' },
    { id: 'vleftq', q: 'What is left of the Vredefort crater now?',
      opts: ['A ring of hills', 'A deep round lake', 'A tall volcano'], right: 0,
      why: 'The Vredefort crater has worn away so much that what is left is part of a ring of hills, 70 kilometres across.' },
    { id: 'basaltq', q: 'Lonar Lake is the only impact crater on Earth made entirely in which rock?',
      opts: ['Basalt', 'Chalk', 'Marble'], right: 0,
      why: 'Lonar Lake is the only impact crater on Earth made entirely in basalt.' },
    { id: 'pinkq', q: 'What colour did Lonar Lake turn in June 2020?',
      opts: ['Pink', 'Black', 'Gold'], right: 0,
      why: 'In June 2020, Lonar Lake turned from green to pink in two or three days.' },
    { id: 'diamq', q: 'What do the stone buildings of the town inside the Ries crater hold?',
      opts: ['Tiny diamonds', 'Old fossils', 'Gold coins'], right: 0,
      why: 'The stone buildings of the town inside the Ries crater hold millions of tiny diamonds.' },
    { id: 'glassq', q: 'What green glass is believed to come from the Ries crater?',
      opts: ['Moldavite', 'Sea glass', 'Stained glass'], right: 0,
      why: 'Moldavite, a green glass found in the Czech Republic, is believed to come from the Ries crater.' }
  ];
  GG.CRATERS_FACTS = [
    'Meteor Crater, Vredefort, Lonar Lake and the Ries crater were all made when a rock from space struck the Earth.',
    'Meteor Crater is also called Barringer Crater, after the mining engineer who thought a space rock had made it, and the Barringer family still owns it.',
    'NASA astronauts trained in Meteor Crater to get ready for the Apollo trips to the Moon.',
    'Meteor Crater was made about 50,000 years ago, in the desert of northern Arizona.',
    'The Vredefort crater, in South Africa, was made about 2 billion years ago, by a space rock about 20 to 25 kilometres wide.',
    'The Vredefort crater has worn away so much that what is left is part of a ring of hills, 70 kilometres across.',
    'The middle of the Vredefort crater, the Vredefort Dome, became a UNESCO World Heritage Site in 2005.',
    'Lonar Lake, in India, is the only impact crater on Earth made entirely in basalt.',
    'In June 2020, the water of Lonar Lake turned from green to pink in two or three days.',
    'Lonar crater is 1.8 kilometres across and 150 metres deep, and the lake in it is salty and very alkaline.',
    'The Ries crater, in Germany, is 24 kilometres across and about 14.8 million years old, and a town stands inside it.',
    'The stone buildings of the town inside the Ries crater hold millions of tiny diamonds, each less than 0.2 millimetres across.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#7fbce8', SKY1 = '#d4ebf8', SAND0 = '#e8c890', SAND1 = '#d4aa70', RIM = '#e2be86', BOWL0 = '#a87a4a', BOWL1 = '#c89a64',
    GRASS = '#8cc070', GRASSD = '#6aa452', HILL = '#5e9446', HILLL = '#7eb05e', LAKEG = '#5aa88a', LAKEP = '#e889b0',
    BASALT = '#4a4a52', BASALTL = '#6a6a74', STONE = '#d8ccb4', STONED = '#b8aa8e', ROOF = '#b8583e', ROOFD = '#93422e', GLASS = '#5aa83a', GLASSL = '#a8e070';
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
  /* a little steady wobble, the same each time, from a number */
  function jit(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  /* a desert under a blue sky, its ground from gy down */
  function desert(c, x, y, w, h, gy) {
    backdrop(c, x, y, w, gy - y, SKY0, SKY1);
    backdrop(c, x, gy, w, y + h - gy, SAND0, SAND1);
  }
  /* a crater seen from the side and above: a raised rim round a sunken
     bowl, rx by ry, its middle at (x, y); its far wall in shadow, its near
     wall lit, with gullies down the far wall and a flat floor */
  function crater(c, x, y, rx, ry) {
    c.fillStyle = 'rgba(150,110,60,0.35)'; ell(c, x, y + ry * 0.15, rx * 1.32, ry * 1.42);
    c.fillStyle = RIM; ell(c, x, y - ry * 0.1, rx * 1.12, ry * 1.2);
    var g = c.createLinearGradient(0, y - ry, 0, y + ry);
    g.addColorStop(0, '#7a5430'); g.addColorStop(0.55, '#a07444'); g.addColorStop(1, '#d6ae78');
    c.fillStyle = g; ell(c, x, y, rx, ry);
  }
  /* a little astronaut in a white suit, standing at (x, y), s big */
  function astronaut(c, x, y, s, step) {
    c.save(); c.translate(x, y); c.scale(s, s);
    var lg = Math.sin(step || 0) * 2.2;
    c.fillStyle = '#d8dce4'; rr(c, -7, -26, 5, 13, 2); c.fill();
    c.fillStyle = '#ffffff';
    rr(c, -4.6 - lg * 0.3, -9, 4, 9 + lg * 0.2, 1.6); c.fill(); rr(c, 0.6 + lg * 0.3, -9, 4, 9 - lg * 0.2, 1.6); c.fill();
    rr(c, -5, -24, 10, 16, 3.4); c.fill();
    rr(c, -7.6, -22, 3.4, 10, 1.6); c.fill(); rr(c, 4.2, -22, 3.4, 10, 1.6); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 0, -29, 6.4);
    c.fillStyle = '#e0a83a'; rr(c, -4, -32.5, 8.4, 6, 2.6); c.fill();
    c.fillStyle = '#9aa0aa'; c.fillRect(-4.6, -1.2, 4, 1.6); c.fillRect(0.6, -1.2, 4, 1.6);
    c.restore();
  }
  /* a round green hill, w wide and h high, its foot at (x, y) */
  function hill(c, x, y, w, h, col) {
    c.fillStyle = col || HILL;
    c.beginPath(); c.moveTo(x - w / 2, y); c.bezierCurveTo(x - w * 0.36, y - h * 1.32, x + w * 0.36, y - h * 1.32, x + w / 2, y); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.16)';
    c.beginPath(); c.moveTo(x - w * 0.36, y - h * 0.3); c.bezierCurveTo(x - w * 0.3, y - h * 0.95, x - w * 0.05, y - h * 1.02, x + w * 0.05, y - h * 0.96); c.bezierCurveTo(x - w * 0.14, y - h * 0.8, x - w * 0.26, y - h * 0.6, x - w * 0.36, y - h * 0.3); c.closePath(); c.fill();
  }
  /* where the k-th of n hills of a part-ring stands: round from the left,
     over the back, to the right, open at the front */
  function ringSpot(cx, cy, rx, ry, k, n) {
    var a = Math.PI * (0.92 + 1.16 * k / (n - 1));
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  }
  /* a wobbly round shape, rx by ry, its edge nudged in and out a little */
  function blob(c, x, y, rx, ry, seed) {
    c.beginPath();
    for (var i = 0; i <= 24; i++) {
      var a = i / 24 * TAU, k = 1 + (jit(seed + (i % 24) * 1.3) - 0.5) * 0.09, px = x + Math.cos(a) * rx * k, py = y + Math.sin(a) * ry * k;
      if (i) c.lineTo(px, py); else c.moveTo(px, py);
    }
    c.closePath(); c.fill();
  }
  /* a lake in a round crater with wooded sides, its water col */
  function lake(c, x, y, rx, ry, col) {
    c.fillStyle = '#5e7a44'; blob(c, x, y - ry * 0.05, rx * 1.32, ry * 1.42, 3);
    var g = c.createLinearGradient(0, y - ry * 1.4, 0, y + ry);
    g.addColorStop(0, '#3e5a34'); g.addColorStop(1, '#8aa060');
    c.fillStyle = g; blob(c, x, y - ry * 0.1, rx * 1.16, ry * 1.2, 7);
    c.fillStyle = col; blob(c, x, y + ry * 0.12, rx, ry * 0.8, 11);
    c.fillStyle = 'rgba(255,255,255,0.2)'; ell(c, x - rx * 0.3, y - ry * 0.12, rx * 0.36, ry * 0.1);
    c.fillStyle = '#3e6a34';
    for (var i = 0; i < 7; i++) { var a = Math.PI * (1.08 + 0.84 * i / 6); circ(c, x + Math.cos(a) * rx * 1.24, y - ry * 0.08 + Math.sin(a) * ry * 1.3, Math.max(1.2, rx * 0.07)); }
  }
  /* the colour of Lonar's water, from green (0) to pink (1) */
  function lakeCol(p) {
    var a = [0x5a, 0xa8, 0x8a], b = [0xe8, 0x89, 0xb0], q = clamp(+p || 0, 0, 1);
    return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * q); }).join(',') + ')';
  }
  /* a little stone house with a red roof, its foot at (x, y) */
  function house(c, x, y, s, col) {
    c.fillStyle = col || STONE; c.fillRect(x - 7 * s, y - 9 * s, 14 * s, 9 * s);
    c.fillStyle = ROOF; c.beginPath(); c.moveTo(x - 8.5 * s, y - 9 * s); c.lineTo(x, y - 16 * s); c.lineTo(x + 8.5 * s, y - 9 * s); c.closePath(); c.fill();
    c.fillStyle = ROOFD; c.beginPath(); c.moveTo(x, y - 16 * s); c.lineTo(x + 8.5 * s, y - 9 * s); c.lineTo(x + 4 * s, y - 9 * s); c.closePath(); c.fill();
    c.fillStyle = '#7a5a3a'; c.fillRect(x - 1.6 * s, y - 5 * s, 3.2 * s, 5 * s);
  }
  /* a church with a tall stone tower, its foot at (x, y) */
  function church(c, x, y, s) {
    c.fillStyle = STONE; c.fillRect(x - 14 * s, y - 12 * s, 20 * s, 12 * s);
    c.fillStyle = ROOF; c.beginPath(); c.moveTo(x - 15.5 * s, y - 12 * s); c.lineTo(x - 4 * s, y - 20 * s); c.lineTo(x + 7 * s, y - 12 * s); c.closePath(); c.fill();
    c.fillStyle = STONED; c.fillRect(x + 5 * s, y - 34 * s, 8 * s, 34 * s);
    c.fillStyle = STONE; c.fillRect(x + 5.8 * s, y - 33 * s, 6.4 * s, 33 * s);
    c.fillStyle = ROOFD; c.beginPath(); c.moveTo(x + 4.4 * s, y - 34 * s); c.lineTo(x + 9 * s, y - 42 * s); c.lineTo(x + 13.6 * s, y - 34 * s); c.closePath(); c.fill();
    c.fillStyle = '#7a5a3a'; rr(c, x + 7.6 * s, y - 28 * s, 2.8 * s, 5 * s, 1.4 * s); c.fill();
  }
  /* a four-pointed twinkle, r across, a of the way lit */
  function twinkle(c, x, y, r, a) {
    if (a <= 0) return;
    c.save(); c.globalAlpha *= clamp(a, 0, 1); c.fillStyle = '#ffffff';
    c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + r * 0.22, y - r * 0.22); c.lineTo(x + r, y); c.lineTo(x + r * 0.22, y + r * 0.22);
    c.lineTo(x, y + r); c.lineTo(x - r * 0.22, y + r * 0.22); c.lineTo(x - r, y); c.lineTo(x - r * 0.22, y - r * 0.22); c.closePath(); c.fill();
    c.fillStyle = 'rgba(190,235,255,0.9)'; circ(c, x, y, r * 0.18);
    c.restore();
  }
  /* a piece of green moldavite glass, s big, at (x, y): a jagged, ridged
     shard, clear enough for the light to come through */
  function glassLump(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = 'rgba(40,90,30,0.22)'; ell(c, 2, 15, 22, 3.6);
    var P = [[-20, 12], [-16, -2], [-9, -6], [-6, -17], [2, -12], [7, -20], [11, -8], [20, -5], [16, 4], [21, 12], [6, 14], [-6, 13]];
    c.fillStyle = 'rgba(52,130,44,0.88)'; c.beginPath(); P.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.fill();
    c.fillStyle = 'rgba(30,90,30,0.55)';
    c.beginPath(); c.moveTo(2, -12); c.lineTo(11, -8); c.lineTo(16, 4); c.lineTo(21, 12); c.lineTo(6, 14); c.lineTo(4, 2); c.closePath(); c.fill();
    c.fillStyle = 'rgba(170,235,140,0.5)';
    c.beginPath(); c.moveTo(-16, -2); c.lineTo(-9, -6); c.lineTo(-6, -17); c.lineTo(-2, -4); c.lineTo(-12, 4); c.closePath(); c.fill();
    nib(c, 'rgba(20,70,20,0.6)', 0.9);
    c.beginPath(); c.moveTo(-14, 8); c.lineTo(-7, 2); c.moveTo(-3, 10); c.lineTo(1, 0); c.moveTo(9, 8); c.lineTo(12, -2); c.stroke();
    c.restore();
  }
  /* a little space rock: a grey lump, r big */
  function spaceRock(c, x, y, r) {
    c.fillStyle = '#8a8278';
    c.beginPath(); c.moveTo(x - r, y); c.quadraticCurveTo(x - r, y - r * 0.9, x - r * 0.1, y - r); c.quadraticCurveTo(x + r * 0.9, y - r, x + r, y - r * 0.1);
    c.quadraticCurveTo(x + r, y + r * 0.9, x, y + r); c.quadraticCurveTo(x - r * 0.95, y + r * 0.9, x - r, y); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, x - r * 0.3, y - r * 0.35, r * 0.4, r * 0.22);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'barringer') {
      desert(c, 18, 54, 184, 248, 150);
      crater(c, 110, 206, 74, 30);
      box(c, 'Barringer Crater', 110, 96, 172);
      tag(c, 'Barringer\u2019s crater', 110, 282);
    } else if (id === 'apollotrain') {
      desert(c, 18, 54, 184, 248, 150);
      c.fillStyle = 'rgba(255,255,255,0.85)'; circ(c, 160, 90, 14);
      c.fillStyle = SKY1; circ(c, 166, 86, 12);
      crater(c, 110, 210, 80, 32);
      astronaut(c, 96, 220, 1.6, 0.6);
      tag(c, 'Apollo practice', 110, 282);
    } else if (id === 'arizona50k') {
      desert(c, 18, 54, 184, 248, 150);
      crater(c, 110, 206, 74, 30);
      c.fillStyle = '#5e9a4e'; c.fillRect(34, 148, 4, 16); c.fillRect(30, 152, 4, 3); c.fillRect(36, 154, 5, 3);
      box(c, '50,000 years', 110, 96, 150);
      tag(c, '50,000 years ago', 110, 282);
    } else if (id === 'twobillion') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = GRASS; c.fillRect(18, 176, 184, 126);
      c.fillStyle = '#7cb262'; ell(c, 110, 234, 68, 26);
      for (i = 0; i < 7; i++) { var p = ringSpot(110, 232, 78, 40, i, 7); hill(c, p[0], p[1], 38, 20 + jit(i) * 8, i % 2 ? HILLL : HILL); }
      box(c, '2 billion years', 110, 96, 164);
      tag(c, 'two billion years', 110, 282);
    } else if (id === 'ringhills') {
      backdrop(c, 18, 54, 184, 100, SKY0, SKY1);
      c.fillStyle = GRASS; c.fillRect(18, 150, 184, 152);
      nib(c, '#6aa4d0', 4); c.beginPath(); c.moveTo(18, 168); c.quadraticCurveTo(80, 160, 130, 172); c.quadraticCurveTo(170, 180, 202, 170); c.stroke();
      c.fillStyle = '#7cb262'; ell(c, 110, 226, 70, 34);
      for (i = 0; i < 9; i++) { var q = ringSpot(110, 224, 80, 56, i, 9); hill(c, q[0], q[1], 34, 18 + jit(i + 3) * 8, i % 2 ? HILLL : HILL); }
      tag(c, 'a ring of hills', 110, 282);
    } else if (id === 'unesco2005') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = GRASS; c.fillRect(18, 186, 184, 116);
      hill(c, 50, 200, 80, 40, HILL); hill(c, 168, 200, 80, 34, HILLL); hill(c, 110, 204, 90, 26, HILL);
      box(c, 'World Heritage', 110, 96, 156); box(c, '2005', 110, 136, 70);
      tag(c, 'World Heritage 2005', 110, 282);
    } else if (id === 'basaltonly') {
      backdrop(c, 18, 54, 184, 90, SKY0, SKY1);
      c.fillStyle = BASALT; c.fillRect(18, 144, 184, 158);
      c.fillStyle = BASALTL; c.fillRect(18, 144, 184, 8);
      c.fillStyle = '#3c3c44'; c.fillRect(18, 214, 184, 4); c.fillRect(18, 262, 184, 4);
      c.fillStyle = SKY1; c.beginPath(); c.moveTo(40, 144); c.quadraticCurveTo(110, 252, 180, 144); c.closePath(); c.fill();
      c.fillStyle = LAKEG; c.beginPath(); c.moveTo(66, 190); c.quadraticCurveTo(110, 236, 154, 190); c.closePath(); c.fill();
      box(c, 'basalt', 110, 284 - 48, 90);
      tag(c, 'all in basalt', 110, 282);
    } else if (id === 'pink2020') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#7a9a5a'; c.fillRect(18, 160, 184, 142);
      lake(c, 110, 214, 72, 34, LAKEP);
      box(c, 'June 2020', 110, 96, 120);
      tag(c, 'pink in 2020', 110, 282);
    } else if (id === 'saltyalk') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#7a9a5a'; c.fillRect(18, 150, 184, 152);
      lake(c, 110, 206, 76, 40, LAKEG);
      box(c, 'salty', 70, 96, 80); box(c, 'alkaline', 150, 120, 96);
      tag(c, 'salty and alkaline', 110, 282);
    } else if (id === 'towninside') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#9cc47a'; c.beginPath(); c.moveTo(18, 150); c.quadraticCurveTo(110, 120, 202, 150); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = GRASS; c.beginPath(); c.moveTo(18, 176); c.quadraticCurveTo(110, 252, 202, 176); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      [[66, 232, '#e6dcc4'], [88, 238, STONE], [140, 236, '#e0d4bc'], [160, 230, STONE]].forEach(function (h) { house(c, h[0], h[1], 1.4, h[2]); });
      church(c, 112, 242, 1.4);
      tag(c, 'a town inside', 110, 282);
    } else if (id === 'tinydiamonds') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = STONE; c.fillRect(30, 90, 160, 212);
      c.fillStyle = STONED;
      for (i = 0; i < 9; i++) { var yy = 90 + i * 24, off = i % 2 ? 0 : 26; for (var x = 30 - off; x < 190; x += 52) c.fillRect(x, yy, 2, 24); c.fillRect(30, yy, 160, 2); }
      [[60, 124, 7], [128, 112, 9], [92, 178, 8], [160, 160, 6], [70, 234, 6], [140, 224, 8]].forEach(function (s) { twinkle(c, s[0], s[1], s[2], 1); });
      tag(c, 'tiny diamonds', 110, 282);
    } else if (id === 'moldavite') {
      backdrop(c, 18, 54, 184, 248, '#f2ecdc', '#dcd2bc');
      c.fillStyle = '#c8b896'; c.fillRect(18, 236, 184, 66);
      glassLump(c, 110, 204, 2.4);
      box(c, 'moldavite', 110, 96, 120);
      tag(c, 'green glass', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#544238';
  var IX = { met: 238, vre: 284, lon: 330, rie: 376 }, IY = 86;
  var WX = { met: 222, vre: 310, lon: 222, rie: 310 }, WY = { met: 140, vre: 140, lon: 206, rie: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* the astronaut walking down into Meteor Crater: how far along, 0 to 1 */
  function walking(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.1) / 0.6, 0, 1)); }
  /* the ring of hills rising where Vredefort has worn away: how many of
     its seven hills are up */
  function growing(f) { var u = clamp(+f || 0, 0, 1); return Math.min(7, Math.floor(7 * clamp((u - 0.08) / 0.6, 0, 1) + 1e-9)); }
  /* Lonar's lake turning pink: how far, from green (0) to pink (1) */
  function pinking(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.15) / 0.5, 0, 1)); }
  /* the tiny diamonds in the Ries town's stone catching the light: how
     brightly, 0 to 1 */
  function twinkling(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.12) / 0.3, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0.99, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'met') {
      desert(c, x, y, WW, WH, y + 22);
      crater(c, x + 42, y + 42, 32, 13);
      var w = walking(f), ax = x + 14 + w * 26, ay = y + 33 + w * 12;
      astronaut(c, ax, ay, 0.62, lit ? f * 22 : 0);
    } else if (k === 'vre') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      c.fillStyle = GRASS; c.fillRect(x, y + 20, WW, WH - 20);
      var n = growing(f);
      for (i = 0; i < 7; i++) {
        var p = ringSpot(x + 42, y + 44, 32, 16, i, 7), hgt = i < n ? 1 : 0;
        if (hgt) hill(c, p[0], p[1], 15, 9 + jit(i) * 3, i % 2 ? HILLL : HILL);
        else { c.fillStyle = 'rgba(80,120,60,0.35)'; ell(c, p[0], p[1] - 1, 6, 2); }
      }
    } else if (k === 'lon') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      c.fillStyle = '#7a9a5a'; c.fillRect(x, y + 18, WW, WH - 18);
      lake(c, x + 42, y + 40, 26, 12, lakeCol(pinking(f)));
    } else {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      c.fillStyle = '#9cc47a'; c.beginPath(); c.moveTo(x, y + 26); c.quadraticCurveTo(x + 42, y + 14, x + WW, y + 26); c.lineTo(x + WW, y + WH); c.lineTo(x, y + WH); c.closePath(); c.fill();
      c.fillStyle = GRASS; c.beginPath(); c.moveTo(x, y + 36); c.quadraticCurveTo(x + 42, y + 64, x + WW, y + 36); c.lineTo(x + WW, y + WH); c.lineTo(x, y + WH); c.closePath(); c.fill();
      house(c, x + 18, y + 50, 0.8, STONE); house(c, x + 66, y + 49, 0.8, '#e0d4bc');
      church(c, x + 42, y + 54, 0.8);
      var tw = lit ? twinkling(f) : 1;
      [[x + 16, y + 44, 0], [x + 49, y + 33, 1], [x + 64, y + 44, 2], [x + 36, y + 47, 3]].forEach(function (s) {
        c.fillStyle = 'rgba(255,240,170,' + (0.35 * tw) + ')'; circ(c, s[0], s[1], 2.6);
        twinkle(c, s[0], s[1], 4.4 + (lit ? Math.sin(t * 5 + s[2] * 1.7) * 0.8 : 0), tw);
      });
    }
    c.restore();
  }
  var SAY = { met: 'astronauts trained', vre: 'a ring of hills is left', lon: 'its lake turned pink', rie: 'a town stands inside' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-craters', BG, 0.6, function (e2) {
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
    if (k === 'met') { desert(c, x - 15, y - 15, 30, 30, y - 4); crater(c, x, y + 4, 11, 5); }
    else if (k === 'vre') { backdrop(c, x - 15, y - 15, 30, 30, SKY0, SKY1); c.fillStyle = GRASS; c.fillRect(x - 15, y - 5, 30, 20); for (var i = 0; i < 5; i++) { var p = ringSpot(x, y + 5, 11, 5, i, 5); hill(c, p[0], p[1], 7, 5, i % 2 ? HILLL : HILL); } }
    else if (k === 'lon') { backdrop(c, x - 15, y - 15, 30, 30, SKY0, SKY1); c.fillStyle = '#7a9a5a'; c.fillRect(x - 15, y - 5, 30, 20); lake(c, x, y + 4, 9, 4.5, LAKEP); }
    else { backdrop(c, x - 15, y - 15, 30, 30, SKY0, SKY1); c.fillStyle = GRASS; c.fillRect(x - 15, y + 2, 30, 13); house(c, x - 7, y + 8, 0.5, STONE); church(c, x + 3, y + 9, 0.5); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which crater is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Craters = GG.dr.kit('craters', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.walking = walking; SET.growing = growing; SET.pinking = pinking; SET.twinkling = twinkling;
  GG.pickTable(SET, {
    key: 'craters', pre: 'yd', per: PER_DAY, order: order, qs: QS, facts: GG.CRATERS_FACTS, next: 'nextCard',
    intro: 'Meteor Crater, Vredefort, Lonar Lake and the Ries crater were all made when a rock from space struck the Earth.',
    q: 'Which crater is it?',
    run: 'Off to find out\u2026', more: 'And a question about craters:',
    at: 'the craters board'
  });
  GG.tableBase(SET, { label: ['CRATERS', 'craters board'], prompt: ['Tap to look at the craters board', 'Tap to look at today\u2019s craters cards'], spot: [375, 1180, 300, 14, true, 2], key: 'craters', pre: 'yd', hint: 'Near here there is a craters board. Is each card about Meteor Crater, Vredefort, Lonar Lake or the Ries crater?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a crater in a desert on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = SKY1; c.fillRect(-14, -47, 28, 12);
      c.fillStyle = SAND0; c.fillRect(-14, -35, 28, 16);
      c.fillStyle = RIM; ell(c, 0, -28, 11, 5);
      c.fillStyle = BOWL0; ell(c, 0, -27.5, 9, 3.6);
    }], draw: ['yd-stage', GG.dr.scene(SET, 'screen-craters', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
