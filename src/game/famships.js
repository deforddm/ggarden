/* Guin's Garden - v1.430: Cutty Sark, Fram, Kon-Tiki or SS Great Britain?

   A famous ships board: four famous ships, the Cutty Sark, Fram, the
   Kon-Tiki raft and the SS Great Britain. Each day three cards come up,
   each about one of them, and she says which ship it is about. On the
   board on the right, the card's ship comes to life: the Cutty Sark's
   sails fill as it surges through the waves, the ice closes in round Fram
   and lifts it up, the Kon-Tiki drifts across the Pacific, and the SS
   Great Britain's screw propeller turns under the water.

   Sources (Wikipedia):
   - Cutty Sark: built on the River Leven, Dumbarton, Scotland, in 1869,
     launched on 22 November 1869; one of the last clippers to be built,
     and one of the fastest; later in the trade in wool from Australia;
     under Richard Woodget, her captain from 1885, 73 days back to Britain
     from Australia; top logged speed 17.5 knots; about 3,000 square metres
     of sail; three masts, each in three overlapping sections; in a dry
     dock at Greenwich, raised up so that visitors can pass under the hull;
     the name, from Robert Burns's 1791 poem Tam o' Shanter, cutty meaning
     far too short and sark a chemise; the Suez Canal opened in 1869, a
     shorter way by about 3,300 nautical miles.
   - Fram: designed and built by the shipwright Colin Archer for Fridtjof
     Nansen's Arctic expedition of 1893, launched 26 October 1892; the name
     means Forward; unusually wide and shallow, a shape to let the ice push
     the ship up, so it would float on top of the ice; nearly three years
     in the ice, reaching 85 degrees 57 minutes north; Otto Sverdrup's
     expedition to the Canadian Arctic Archipelago charted more than any
     other Arctic expedition; Roald Amundsen's southern polar expedition of
     1910 to 1912, the first to reach the South Pole; now at the Fram
     Museum in Oslo.
   - Kon-Tiki expedition: from Callao, Peru, on 28 April 1947, led by Thor
     Heyerdahl, a crew of six, five from Norway and Bengt Danielsson from
     Sweden; nine balsa tree trunks lashed together with hemp ropes; about
     6,980 km in 101 days, to Raroia, in the Tuamotus; a documentary film
     won the Academy Award in 1951; the raft is in the Kon-Tiki Museum in
     Oslo.
   - SS Great Britain: designed by Isambard Kingdom Brunel, floated out on
     19 July 1843; the largest passenger ship in the world from 1845 to
     1853; the first ship to combine an iron hull with screw propulsion;
     the first iron steamer to cross the Atlantic, in 1845, from Liverpool
     to New York in 14 days; one square-rigged and five schooner-rigged
     masts, later three square-rigged ones; brought back to Bristol on a
     pontoon in 1970, to the dry dock where she was built, with a glass
     plate across the dock at her waterline to keep her hull.
   (The boats board already has the dhow, the junk, the outrigger and the
   coracle, and the naturalists board names the Beagle, so those are left
   out here.)

   Other files: index.html (#screen-famships), css/style.css (#xh-stage),
   src/data/changelog.js and the notebook's topic list (Rivers and
   oceans, with the boats). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,60,90,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10755;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cut', name: 'Cutty Sark', short: 'Cutty Sark', secret: 'A fast clipper' },
    { id: 'fra', name: 'Fram', short: 'Fram', secret: 'Built for the ice' },
    { id: 'kon', name: 'Kon-Tiki', short: 'Kon-Tiki', secret: 'A balsa raft' },
    { id: 'ssg', name: 'SS Great Britain', short: 'Great Britain', secret: 'Iron and steam' }
  ];
  var CARDS = [
    { id: 'home73', k: 'cut', name: 'Home in 73 days', ask: 'Under one of its captains, this sailing ship once came all the way back to Britain from Australia in just 73 days.',
      says: 'Cutty Sark! Its captain then was Richard Woodget.' },
    { id: 'walkunder', k: 'cut', name: 'Walk under its hull', ask: 'This old sailing ship now sits in a dry dock at Greenwich, raised up so that visitors can walk right under its hull.',
      says: 'Cutty Sark! It was built in Scotland in 1869.' },
    { id: 'shortshirt', k: 'cut', name: 'A short shirt', ask: 'Its name comes from a poem by Robert Burns, and in Scots it means a shirt that is far too short.',
      says: 'Cutty Sark! The poem is called Tam o\u2019 Shanter.' },
    { id: 'forward', k: 'fra', name: 'Forward!', ask: 'Its name is a Norwegian word that means Forward.',
      says: 'Fram! Colin Archer built it for the explorer Fridtjof Nansen.' },
    { id: 'pushedup', k: 'fra', name: 'Pushed up by ice', ask: 'It was built wide and shallow, so that ice pressing on its sides would push it up, and it would float on top.',
      says: 'Fram! It stayed in the Arctic ice for nearly three years.' },
    { id: 'southpole', k: 'fra', name: 'To the South Pole', ask: 'Roald Amundsen took it south for his expedition of 1910 to 1912, the first to reach the South Pole.',
      says: 'Fram! Amundsen, like Nansen, was a Norwegian explorer.' },
    { id: 'ninelogs', k: 'kon', name: 'Nine balsa logs', ask: 'It was made of nine balsa tree trunks, tied together with ropes of hemp.',
      says: 'Kon-Tiki! It was a raft, and six people sailed on it.' },
    { id: 'days101', k: 'kon', name: '101 days at sea', ask: 'In 1947 it sailed and drifted about 6,980 km across the Pacific Ocean, from Peru, in 101 days.',
      says: 'Kon-Tiki! Thor Heyerdahl led the voyage.' },
    { id: 'filmprize', k: 'kon', name: 'A prize-winning film', ask: 'A film of this voyage won an Academy Award in 1951.',
      says: 'Kon-Tiki! The raft itself is in a museum in Oslo.' },
    { id: 'screwprop', k: 'ssg', name: 'A screw propeller', ask: 'It was the first ship to have both an iron hull and a screw propeller to push it along.',
      says: 'SS Great Britain! Isambard Kingdom Brunel designed it.' },
    { id: 'sixmasts', k: 'ssg', name: 'Six masts and steam', ask: 'It was a steamship, but it had six masts for sails as well.',
      says: 'SS Great Britain! Later it was given three masts instead.' },
    { id: 'across14', k: 'ssg', name: 'Across in 14 days', ask: 'In 1845 it became the first iron steamship to cross the Atlantic, taking 14 days.',
      says: 'SS Great Britain! It went from Liverpool to New York.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'cuttyyearq', q: 'In what year was the Cutty Sark built?',
      opts: ['1869', '1769', '1969'], right: 0,
      why: 'It was launched on 22 November 1869, at Dumbarton, in Scotland.' },
    { id: 'cuttywoolq', q: 'What did the Cutty Sark later carry from Australia?',
      opts: ['Wool', 'Gold', 'Coal'], right: 0,
      why: 'It carried wool from Australia.' },
    { id: 'framnameq', q: 'What does the name Fram mean?',
      opts: ['Forward', 'Backward', 'Sideways'], right: 0,
      why: 'Fram means Forward.' },
    { id: 'framiceq', q: 'For about how long did Fram stay in the Arctic ice?',
      opts: ['Nearly three years', 'Three days', 'Three hours'], right: 0,
      why: 'It drifted with the ice for nearly three years.' },
    { id: 'konfromq', q: 'Where did the Kon-Tiki set off from?',
      opts: ['Peru', 'Spain', 'Japan'], right: 0,
      why: 'It left Callao, in Peru, on 28 April 1947.' },
    { id: 'koncrewq', q: 'How many people sailed on the Kon-Tiki?',
      opts: ['Six', 'Two', 'Sixty'], right: 0,
      why: 'It had a crew of six.' },
    { id: 'ssgbrunelq', q: 'Who designed the SS Great Britain?',
      opts: ['Isambard Kingdom Brunel', 'Charles Darwin', 'Isaac Newton'], right: 0,
      why: 'Isambard Kingdom Brunel designed it.' },
    { id: 'ssgbigq', q: 'From 1845 to 1853, the SS Great Britain was the world\u2019s largest what?',
      opts: ['Passenger ship', 'Lighthouse', 'Bridge'], right: 0,
      why: 'It was the largest passenger ship in the world.' }
  ];
  GG.FAMSHIPS_FACTS = [
    'The Cutty Sark was built at Dumbarton, in Scotland, and launched on 22 November 1869.',
    'The Cutty Sark was one of the last clippers to be built, and one of the fastest. Its top logged speed was 17.5 knots.',
    'Each of the Cutty Sark\u2019s three masts is made in three sections, and its sails together cover about 3,000 square metres.',
    'The Suez Canal opened in 1869, the year the Cutty Sark was launched, and made the way by sea from China to Britain about 3,300 nautical miles shorter.',
    'Fram was designed and built by the shipwright Colin Archer for Fridtjof Nansen\u2019s Arctic expedition of 1893.',
    'Fram drifted with the Arctic ice for nearly three years, getting to almost 86\u00b0 north.',
    'Otto Sverdrup took Fram to the Canadian Arctic, and his team mapped more of it than any other Arctic expedition.',
    'Fram is kept as a museum ship at the Fram Museum, in Oslo, Norway.',
    'The Kon-Tiki set off from Callao, in Peru, on 28 April 1947, and ended its voyage at Raroia, in the Tuamotu islands.',
    'Five of the Kon-Tiki\u2019s six crew were from Norway, and one, Bengt Danielsson, was from Sweden.',
    'The SS Great Britain was floated out of its dry dock in Bristol on 19 July 1843.',
    'In 1970 the SS Great Britain came home to Bristol on a huge floating pontoon, and now sits in the dry dock where it was built, with glass across the dock at its waterline.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#7ab8e8', SKY1 = '#d8eefa', SEA = '#3a86b8', SEAD = '#2a6a98', ICE = '#eef6fa', ICED = '#b8d4e2',
    HULL = '#2a2e36', HULLL = '#4a505a', GILT = '#d8b04a', SAIL = '#f4efe2', SAILD = '#d8d0bc', MAST = '#7a5434', WOOD = '#9a6e3e', LOG = '#c8a46a', LOGD = '#8a6a3a',
    ROPE = '#a88a5a', DOCK = '#a8aab0', DOCKD = '#7a7e86', IRON = '#3a3e46', FUN = '#c8a03a';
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
  function sea(c, x, y, w, h, t) {
    backdrop(c, x, y, w, h, SEA, SEAD);
    nib(c, 'rgba(255,255,255,0.4)', 1.2);
    var o = (+t || 0) * 6;
    for (var i = 0; i < 6; i++) { var rx = x + ((i * 47 + o) % Math.max(1, w - 20)) + 8, ry = y + 8 + ((i * 23) % Math.max(1, h - 10)); sline(c, rx, ry, rx + 12, ry); }
  }
  function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.92)'; circ(c, x, y, 8 * s); circ(c, x + 9 * s, y + 2 * s, 6 * s); circ(c, x - 9 * s, y + 2 * s, 6 * s); ell(c, x, y + 5 * s, 16 * s, 4 * s); }
  function sun(c, x, y, r) { c.fillStyle = 'rgba(255,230,120,0.35)'; circ(c, x, y, r * 1.6); c.fillStyle = '#ffd84a'; circ(c, x, y, r); }
  /* a slab of floating ice, its top middle at (x, y), w wide */
  function floe(c, x, y, w, h) {
    c.fillStyle = ICED; poly(c, [[x - w / 2, y + 2], [x + w / 2, y], [x + w / 2 - 4, y + h], [x - w / 2 + 3, y + h]]); c.fill();
    c.fillStyle = ICE; poly(c, [[x - w / 2, y + 2], [x + w / 2, y], [x + w / 2 - 2, y + h * 0.4], [x - w / 2 + 2, y + h * 0.45]]); c.fill();
  }
  /* a little person, standing, feet at (x, y), s big */
  function person(c, x, y, s, col) {
    c.fillStyle = col || '#5a6aa8'; c.beginPath(); c.moveTo(x - 4 * s, y - 2 * s); c.lineTo(x - 3 * s, y - 13 * s); c.lineTo(x + 3 * s, y - 13 * s); c.lineTo(x + 4 * s, y - 2 * s); c.closePath(); c.fill();
    c.fillStyle = '#3a3e4a'; c.fillRect(x - 3 * s, y - 2.5 * s, 2 * s, 2.5 * s); c.fillRect(x + 1 * s, y - 2.5 * s, 2 * s, 2.5 * s);
    c.fillStyle = '#e8b894'; circ(c, x, y - 16 * s, 3 * s);
    c.fillStyle = '#5a3a2a'; c.beginPath(); c.arc(x, y - 16.6 * s, 3.1 * s, Math.PI, TAU); c.fill();
  }
  /* a square sail on a yard, from (x, y) at its top middle, w wide and h tall; fill: how much it billows, 0 to 1 */
  function squareSail(c, x, y, w, h, fill, dir) {
    var b = (0.15 + 0.85 * (fill == null ? 1 : fill)) * w * 0.18 * (dir || 1);
    c.fillStyle = SAIL; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y);
    c.quadraticCurveTo(x + w / 2 + b, y + h / 2, x + w / 2 - w * 0.04, y + h); c.lineTo(x - w / 2 + w * 0.04, y + h); c.quadraticCurveTo(x - w / 2 + b, y + h / 2, x - w / 2, y); c.fill();
    nib(c, SAILD, 0.8); c.stroke();
    nib(c, MAST, 1.2); sline(c, x - w / 2 - 1, y, x + w / 2 + 1, y);
  }
  /* the Cutty Sark from the side, the middle of its waterline at (x, y), s big, sailing right; fill: its sails, 0 to 1 */
  function clipper(c, x, y, s, fill) {
    c.save(); c.translate(x, y); c.scale(s, s);
    /* three masts, each with four square sails, getting smaller as they go up */
    [[-26, 1], [0, 1.08], [24, 0.96]].forEach(function (M) {
      var mx = M[0], k = M[1];
      nib(c, MAST, 1.6); sline(c, mx, -6, mx, -78 * k);
      for (var i = 0; i < 4; i++) { var w = (30 - i * 5) * k, h = (15 - i * 2) * k, top = -16 * k - (i + 1) * 16 * k + 2; squareSail(c, mx, top, w, h, fill, 1); }
    });
    /* the jibs, from the bowsprit to the fore mast */
    c.fillStyle = SAIL; poly(c, [[44, -6], [26, -64], [30, -10]]); c.fill(); poly(c, [[52, -10], [27, -50], [44, -12]]); c.fill();
    nib(c, SAILD, 0.8); sline(c, 44, -6, 26, -64);
    nib(c, MAST, 1.4); sline(c, 34, -7, 58, -12);
    /* the long, slim black hull, with its gold line */
    c.fillStyle = HULL; c.beginPath(); c.moveTo(-48, -10); c.lineTo(40, -10); c.quadraticCurveTo(46, -10, 50, -14); c.lineTo(46, -2); c.quadraticCurveTo(36, 4, 20, 4); c.lineTo(-38, 4); c.quadraticCurveTo(-46, 2, -48, -10); c.fill();
    c.fillStyle = GILT; c.fillRect(-46, -8.6, 88, 1.3);
    c.fillStyle = '#8a3a2a'; c.beginPath(); c.moveTo(-40, 2); c.lineTo(30, 2); c.quadraticCurveTo(20, 4.6, 10, 4.6); c.lineTo(-36, 4.6); c.closePath(); c.fill();
    c.restore();
  }
  /* Fram from the side, the middle of its waterline at (x, y), s big */
  function fram(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    /* three masts with fore-and-aft sails */
    [[-22, 0.9], [0, 1], [20, 0.95]].forEach(function (M) {
      var mx = M[0], k = M[1];
      nib(c, MAST, 1.6); sline(c, mx, -8, mx, -62 * k);
      c.fillStyle = SAIL; poly(c, [[mx + 1, -58 * k], [mx + 1, -14], [mx - 16 * k, -14], [mx - 14 * k, -44 * k]]); c.fill();
      nib(c, SAILD, 0.8); c.stroke();
    });
    nib(c, '#5a5e66', 3); sline(c, -10, -10, -10, -22);
    /* the wide, round-sided hull */
    c.fillStyle = HULL; c.beginPath(); c.moveTo(-36, -12); c.lineTo(34, -12); c.quadraticCurveTo(42, -10, 40, -2); c.quadraticCurveTo(30, 8, 0, 8); c.quadraticCurveTo(-30, 8, -38, -2); c.quadraticCurveTo(-40, -10, -36, -12); c.fill();
    c.fillStyle = '#e8e4da'; c.fillRect(-34, -11, 66, 1.6);
    c.fillStyle = HULLL; ell(c, -4, -5, 26, 1.2);
    c.restore();
  }
  /* the Kon-Tiki raft from the side, the middle of its waterline at (x, y), s big, sailing right */
  function raft(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    /* the sail on its two-legged mast */
    nib(c, MAST, 1.6); sline(c, -6, -6, 2, -52); sline(c, 10, -6, 2, -52);
    c.fillStyle = '#e8dcc0'; c.fillRect(-12, -48, 30, 32); nib(c, '#c8b896', 0.8); c.strokeRect(-12, -48, 30, 32);
    nib(c, MAST, 1.4); sline(c, -14, -48, 20, -48);
    /* the little cabin of bamboo, with its leafy roof */
    c.fillStyle = '#c8a86a'; c.fillRect(-30, -16, 18, 10);
    nib(c, '#a8884a', 0.8); for (var i = -28; i < -12; i += 3) sline(c, i, -16, i, -6);
    c.fillStyle = '#9aa84a'; poly(c, [[-33, -15], [-21, -24], [-9, -15]]); c.fill();
    /* the logs, side by side, their round ends showing */
    c.fillStyle = LOG; GG.roundRect(c, -40, -7, 80, 9, 4.5); c.fill();
    nib(c, ROPE, 1); for (i = -30; i <= 30; i += 15) sline(c, i, -7, i, 2);
    c.fillStyle = LOGD; ell(c, 38, -2.5, 2.2, 4);
    c.restore();
  }
  /* the SS Great Britain from the side, the middle of its waterline at (x, y), s big, steaming right; n masts (6 or 3) */
  function greatBritain(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    /* its six masts, with small sails */
    for (var i = 0; i < 6; i++) {
      var mx = -42 + i * 15 + (i > 1 ? 4 : 0), h = i === 1 ? 54 : 44 - Math.abs(i - 2.5) * 2;
      nib(c, MAST, 1.3); sline(c, mx, -12, mx, -12 - h);
      if (i === 1) { squareSail(c, mx, -12 - h + 6, 18, 9, 0.7, 1); squareSail(c, mx, -12 - h + 18, 22, 11, 0.7, 1); }
      else { c.fillStyle = SAIL; poly(c, [[mx + 1, -12 - h + 4], [mx + 1, -16], [mx - 10, -16]]); c.fill(); nib(c, SAILD, 0.7); c.stroke(); }
    }
    /* its one tall funnel, between the second and third masts */
    c.fillStyle = IRON; c.fillRect(-21, -38, 6, 26); c.fillStyle = FUN; c.fillRect(-21, -38, 6, 3);
    /* the long black iron hull, with a row of little windows */
    c.fillStyle = HULL; c.beginPath(); c.moveTo(-52, -12); c.lineTo(46, -12); c.quadraticCurveTo(54, -12, 56, -16); c.lineTo(52, -2); c.quadraticCurveTo(44, 3, 30, 3); c.lineTo(-44, 3); c.quadraticCurveTo(-52, 1, -52, -12); c.fill();
    c.fillStyle = '#f0ece0'; c.fillRect(-50, -10, 98, 3);
    c.fillStyle = HULL; for (i = -46; i < 46; i += 5) c.fillRect(i, -9.6, 2, 2.2);
    c.fillStyle = GILT; ell(c, 52, -11, 2.4, 1.6);
    c.restore();
  }
  /* a four-bladed screw propeller seen end on, its middle at (x, y), r across, turned by a: broad, curving bronze blades on a round boss */
  function propeller(c, x, y, r, a) {
    for (var i = 0; i < 4; i++) {
      var b = (a || 0) + i * TAU / 4, cs = Math.cos(b), sn = Math.sin(b);
      var P = function (u, v) { return [x + cs * u * r - sn * v * r, y + sn * u * r + cs * v * r]; };
      var p0 = P(0.12, -0.16), p1 = P(0.55, -0.42), p2 = P(0.98, -0.12), p3 = P(0.9, 0.2), p4 = P(0.45, 0.16), p5 = P(0.12, 0.12);
      c.fillStyle = '#a8946a'; c.beginPath(); c.moveTo(p0[0], p0[1]); c.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]); c.quadraticCurveTo(p3[0], p3[1], p4[0], p4[1]); c.quadraticCurveTo(p4[0], p4[1], p5[0], p5[1]); c.closePath(); c.fill();
      nib(c, '#7a6a4a', Math.max(0.8, r * 0.03)); c.stroke();
    }
    c.fillStyle = '#6a5e4a'; circ(c, x, y, r * 0.22);
    c.fillStyle = '#8a7a5a'; circ(c, x - r * 0.05, y - r * 0.05, r * 0.12);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'home73') {
      sky(c, 18, 54, 184, 248); cloud(c, 170, 86, 0.9); sea(c, 18, 200, 184, 102);
      clipper(c, 106, 206, 1.15, 1);
      box(c, '73 days', 110, 242, 96);
      tag(c, 'home in 73 days', 110, 282);
    } else if (id === 'walkunder') {
      sky(c, 18, 54, 184, 248);
      /* the dry dock's walls and floor, the ship raised on its supports */
      c.fillStyle = DOCKD; c.fillRect(18, 170, 184, 132); c.fillStyle = DOCK; c.fillRect(18, 240, 184, 62);
      clipper(c, 108, 196, 1.05, 0.2);
      nib(c, '#5a5e66', 3); for (i = 0; i < 4; i++) sline(c, 62 + i * 26, 201, 56 + i * 30, 242);
      person(c, 74, 250, 1.3, '#c84a5a'); person(c, 128, 252, 1.2, '#5a8a3a');
      tag(c, 'walk under its hull', 110, 282);
    } else if (id === 'shortshirt') {
      backdrop(c, 18, 54, 184, 248, '#f6efe0', '#e6dac4');
      /* a little shirt, far too short */
      c.fillStyle = '#fbf8f0'; poly(c, [[80, 92], [98, 86], [122, 86], [140, 92], [156, 112], [144, 120], [134, 110], [134, 146], [86, 146], [86, 110], [76, 120], [64, 112]]); c.fill();
      nib(c, '#c8bca0', 1.4); c.stroke();
      nib(c, '#c8bca0', 1); for (i = 0; i < 7; i++) { c.beginPath(); c.arc(90 + i * 7, 146, 3.5, 0, Math.PI); c.stroke(); }
      /* an open book of poems */
      c.fillStyle = '#8a4a3a'; poly(c, [[36, 252], [110, 262], [184, 252], [184, 260], [110, 270], [36, 260]]); c.fill();
      c.fillStyle = '#fbf6e8'; poly(c, [[40, 196], [108, 206], [108, 260], [40, 250]]); c.fill(); poly(c, [[112, 206], [180, 196], [180, 250], [112, 260]]); c.fill();
      nib(c, '#a89a80', 1.2); for (i = 0; i < 5; i++) { sline(c, 48, 210 + i * 8, 100, 218 + i * 8); sline(c, 120, 218 + i * 8, 172, 210 + i * 8); }
      tag(c, 'a short shirt', 110, 282);
    } else if (id === 'forward') {
      sky(c, 18, 54, 184, 248); cloud(c, 54, 92, 1.0); sea(c, 18, 212, 184, 90);
      fram(c, 112, 218, 1.6);
      box(c, 'Forward', 140, 96, 110);
      tag(c, 'Forward!', 110, 282);
    } else if (id === 'pushedup') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = ICE; c.fillRect(18, 214, 184, 88);
      fram(c, 110, 200, 1.5);
      floe(c, 44, 196, 52, 22); floe(c, 176, 194, 54, 22); floe(c, 70, 212, 60, 18); floe(c, 152, 212, 60, 18);
      tag(c, 'pushed up by ice', 110, 282);
    } else if (id === 'southpole') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e8f4fa'); sea(c, 18, 220, 184, 82);
      c.fillStyle = ICE; poly(c, [[18, 222], [30, 160], [60, 150], [74, 222]]); c.fill(); poly(c, [[150, 222], [164, 172], [190, 166], [202, 180], [202, 222]]); c.fill();
      c.fillStyle = ICED; poly(c, [[30, 160], [60, 150], [52, 222], [44, 222]]); c.fill();
      fram(c, 108, 226, 1.25);
      box(c, 'South Pole', 110, 96, 124);
      tag(c, 'to the South Pole', 110, 282);
    } else if (id === 'ninelogs') {
      sea(c, 18, 54, 184, 248);
      /* the raft from above: nine logs side by side, tied across with rope */
      for (i = 0; i < 9; i++) { var lx = 40 + i * 16, ly = 84 - (i === 4 ? 10 : Math.abs(i - 4) * 2); c.fillStyle = i % 2 ? LOG : '#d4b27a'; GG.roundRect(c, lx - 7, ly, 14, 170 - (ly - 84) * 2, 7); c.fill(); }
      nib(c, ROPE, 3); [110, 160, 210].forEach(function (ry) { sline(c, 30, ry, 190, ry); });
      tag(c, 'nine balsa logs', 110, 282);
    } else if (id === 'days101') {
      sky(c, 18, 54, 184, 248); sun(c, 166, 92, 14); sea(c, 18, 222, 184, 80);
      raft(c, 108, 226, 1.8);
      box(c, '101 days', 74, 100, 110);
      tag(c, '101 days at sea', 110, 282);
    } else if (id === 'filmprize') {
      backdrop(c, 18, 54, 184, 248, '#2a2e44', '#3a3e5a');
      /* a strip of film, with the raft in its frames, and a gold star */
      c.save(); c.translate(110, 196); c.rotate(-0.18);
      c.fillStyle = '#1a1c24'; c.fillRect(-110, -34, 220, 68);
      c.fillStyle = '#e8e4da'; for (i = -108; i < 110; i += 12) { c.fillRect(i, -30, 6, 5); c.fillRect(i, 25, 6, 5); }
      for (i = -1; i <= 1; i++) { c.save(); c.beginPath(); c.rect(i * 66 - 28, -20, 56, 40); c.clip(); sky(c, i * 66 - 28, -20, 56, 40); sea(c, i * 66 - 28, 6, 56, 14); raft(c, i * 66 - 4 + i * 4, 8, 0.48); c.restore(); }
      c.restore();
      c.fillStyle = GOLD; c.beginPath();
      for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 9 : 22; c.lineTo(160 + Math.cos(a) * rr, 98 + Math.sin(a) * rr); }
      c.closePath(); c.fill();
      tag(c, 'a prize-winning film', 110, 282);
    } else if (id === 'screwprop') {
      sky(c, 18, 54, 184, 60);
      backdrop(c, 18, 114, 184, 188, '#2a7ab0', '#1a4a78');
      /* the stern of the iron hull, and its screw propeller under the water */
      c.fillStyle = HULL; c.beginPath(); c.moveTo(18, 84); c.lineTo(150, 84); c.quadraticCurveTo(170, 120, 150, 164); c.lineTo(18, 176); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(18, 112, 184, 3);
      propeller(c, 112, 210, 56, 0.3);
      c.fillStyle = 'rgba(255,255,255,0.55)'; [[52, 236, 3], [44, 214, 2], [176, 238, 3], [188, 216, 2]].forEach(function (q) { circ(c, q[0], q[1], q[2]); });
      tag(c, 'a screw propeller', 110, 282);
    } else if (id === 'sixmasts') {
      sky(c, 18, 54, 184, 248); cloud(c, 168, 230, 0.9); sea(c, 18, 220, 184, 82);
      greatBritain(c, 106, 222, 1.5);
      tag(c, 'six masts and steam', 110, 282);
    } else if (id === 'across14') {
      sky(c, 18, 54, 184, 248); sea(c, 18, 206, 184, 96);
      greatBritain(c, 106, 210, 1.3);
      box(c, '14 days', 110, 244, 100);
      tag(c, 'across in 14 days', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e3c5a';
  var IX = { cut: 238, fra: 284, kon: 330, ssg: 376 }, IY = 86;
  var WX = { cut: 222, fra: 310, kon: 222, ssg: 310 }, WY = { cut: 140, fra: 140, kon: 206, ssg: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far the Cutty Sark has sailed across, from 0 to 1 */
  function sailing(f) { return clamp(((+f || 0) - 0.02) / 0.9, 0, 1); }
  /* how far the ice has closed in round Fram and lifted it, from 0 to 1 */
  function lifting(f) { return ease(clamp(((+f || 0) - 0.1) / 0.7, 0, 1)); }
  /* how far the Kon-Tiki has drifted across, from 0 to 1 */
  function drifting(f) { return clamp(((+f || 0) - 0.02) / 0.9, 0, 1); }
  /* how far round the screw propeller has turned, in turns */
  function turning(f) { return (+f || 0) * 3; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, u;
    c.lineCap = 'round'; c.lineJoin = 'round';
    sky(c, x, y, WW, WH);
    if (k === 'cut') {
      sea(c, x, y + 44, WW, 18, lit ? f * 4 : 0);
      u = lit ? sailing(f) : 0.5;
      clipper(c, x + 12 + u * 58, y + 48 + Math.sin(u * 9) * 0.8, 0.42, lit ? Math.min(1, u * 2) : 1);
    } else if (k === 'fra') {
      c.fillStyle = ICE; c.fillRect(x, y + 46, WW, 16);
      u = lit ? lifting(f) : 1;
      fram(c, x + 42, y + 48 - u * 4, 0.55);
      floe(c, x - 2 + u * 14, y + 44, 26, 10); floe(c, x + WW + 2 - u * 14, y + 44, 26, 10);
    } else if (k === 'kon') {
      sun(c, x + 66, y + 14, 6); sea(c, x, y + 44, WW, 18, lit ? f * 3 : 0);
      u = lit ? drifting(f) : 0.5;
      raft(c, x + 14 + u * 54, y + 48 + Math.sin(u * 11) * 0.8, 0.5);
    } else {
      backdrop(c, x, y + 22, WW, 40, '#2a7ab0', '#1a4a78');
      c.fillStyle = HULL; c.beginPath(); c.moveTo(x, y + 8); c.lineTo(x + 40, y + 8); c.quadraticCurveTo(x + 50, y + 22, x + 40, y + 40); c.lineTo(x, y + 44); c.closePath(); c.fill();
      u = lit ? turning(f) : 0;
      propeller(c, x + 58, y + 42, 18, u * TAU);
      if (lit) { c.fillStyle = 'rgba(255,255,255,0.55)'; for (var i = 0; i < 4; i++) { var bf = (f * 3 + i / 4) % 1; circ(c, x + 70 + bf * 14, y + 40 - bf * 16 + (i % 2) * 4, 1.4); } }
    }
    c.restore();
  }
  var SAY = { cut: 'all sails full', fra: 'up on the ice', kon: 'across the Pacific', ssg: 'screw turning' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-famships', BG, 0.6, function (e2) {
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
    sky(c, x - 15, y - 15, 30, 30);
    if (k === 'fra') { c.fillStyle = ICE; c.fillRect(x - 15, y + 7, 30, 8); } else sea(c, x - 15, y + 7, 30, 8);
    if (k === 'cut') clipper(c, x - 1, y + 8, 0.2, 1);
    else if (k === 'fra') fram(c, x, y + 8, 0.3);
    else if (k === 'kon') raft(c, x, y + 8, 0.34);
    else greatBritain(c, x - 1, y + 8, 0.24);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which ship is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FamShips = GG.dr.kit('famships', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.sailing = sailing; SET.lifting = lifting; SET.drifting = drifting; SET.turning = turning;
  GG.pickTable(SET, {
    key: 'famships', pre: 'xh', per: PER_DAY, order: order, qs: QS, facts: GG.FAMSHIPS_FACTS, next: 'nextCard',
    intro: 'The Cutty Sark, Fram, the Kon-Tiki and the SS Great Britain are four famous ships.',
    q: 'Which ship is it?',
    run: 'Off to find out\u2026', more: 'And a question about famous ships:',
    at: 'the famous ships board'
  });
  GG.tableBase(SET, { label: ['FAMOUS SHIPS', 'famous ships board'], prompt: ['Tap to look at the famous ships', 'Tap to look at today\u2019s famous ship cards'], spot: [357, 1180, 300, 14, true, 2], key: 'famships', pre: 'xh', hint: 'Near here there is a famous ships board. Is each card about the Cutty Sark, Fram, the Kon-Tiki or the SS Great Britain?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a clipper at sea on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      sky(c, -15, -47, 30, 28); sea(c, -15, -27, 30, 8);
      c.lineCap = 'round'; c.lineJoin = 'round';
      clipper(c, -1, -25, 0.2, 1);
    }], draw: ['xh-stage', GG.dr.scene(SET, 'screen-famships', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
