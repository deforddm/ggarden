/* Guin's Garden - v1.357: Trades, westerlies, polar easterlies or jets?

   A world winds board: on the left of the card, a picture about one of
   four great winds that blow round the whole Earth: the trade winds (from
   the east, near the equator), the westerlies (from the west, across the
   middle latitudes), the polar easterlies (cold winds from the east, near
   the poles) or a jet stream (a narrow band of strong wind, miles up); on
   the right, four little windows, where the card's one lights up in gold
   and comes to life. Each day three cards come up, one at a time, out of
   twelve, and she says which it is. The weather boards have breezes,
   fronts, storms and the layers of the sky, but none has the winds that
   blow round the whole world. Checked (December 2026):
   - NOAA National Ocean Service, "What are the trade winds?": the
     prevailing easterly winds that circle the Earth near the equator,
     blowing from east to west between about 30 degrees north and 30
     degrees south; known to sailors around the world, they helped early
     sailing ships travel from Europe and Africa to the Americas, and
     commercial ships still use "the trades"; near the equator lies the
     Inter-Tropical Convergence Zone, more commonly known as the doldrums.
   - NOAA National Ocean Service, ocean currents tutorial: the trade winds
     meet at the Intertropical Convergence Zone, where the winds are calm.
   - NOAA National Ocean Service, "What are the Roaring Forties?": sailors
     call the latitudes between 40 and 50 degrees south the Roaring
     Forties, with strong westerly winds, stronger in the south where there
     is less land to break the wind; 10 degrees further south are the
     Furious Fifties, and then the Screaming Sixties.
   - University of Hawaii, Exploring Our Fluid Earth, "Wind systems": winds
     are named by the direction from which they blow; between 30 and 60
     degrees north the surface winds blow from the south-west, the
     prevailing westerlies; the polar easterlies are cold surface winds
     that blow from the north-east towards the south-west, beyond about 60
     degrees north; the doldrums are an area of low pressure around the
     equator where winds are calm, and sailing vessels had a difficult time
     crossing the equator.
   - University of British Columbia, ATSC 113, "Global wind circulations":
     the westerlies are stronger in the Southern Hemisphere, since they
     flow mostly over water, and in both hemispheres stronger in winter
     than in summer; the polar cells lie between about 60 degrees and the
     poles.
   - NOAA JetStream, "Global atmospheric circulations": air sinks at the
     poles and flows back outward at the surface as the polar easterlies.
   - Met Office, "Global circulation patterns": the polar cells are the
     smallest and weakest.
   - NOAA SciJinks, "What is the jet stream?": jet streams are narrow bands
     of strong wind that blow from west to east, about five to nine miles
     above the surface; on average about 110 miles per hour, and 250 or
     faster, usually in the polar jet streams in winter; Earth has four
     main jet streams, two polar and two subtropical; they form where warm
     air masses meet cold ones; a plane flying from west to east can
     generally make the trip faster; storms tend to follow the edge of the
     jet stream.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.globalwinds = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,36,56,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8565;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'tra', name: 'Trade winds', short: 'Trade winds', secret: 'Near the equator' },
    { id: 'wes', name: 'Westerlies', short: 'Westerlies', secret: 'In the middle latitudes' },
    { id: 'pol', name: 'Polar easterlies', short: 'Polar easterlies', secret: 'Cold, near the poles' },
    { id: 'jet', name: 'Jet stream', short: 'Jet stream', secret: 'High in the sky' }
  ];
  var CARDS = [
    { id: 'east', k: 'tra', name: 'From the east', ask: 'On both sides of the equator, steady winds blow from the east, towards the west.',
      says: 'Trade winds! They blow between about 30 degrees north and 30 degrees south.' },
    { id: 'ships', k: 'tra', name: 'Across the ocean', ask: 'These steady winds helped early sailing ships cross from Europe and Africa to the Americas.',
      says: 'Trade winds! Ships still use them today, and call them the trades.' },
    { id: 'calm', k: 'tra', name: 'Into the doldrums', ask: 'They blow towards the equator from both sides and meet there, in a calm belt called the doldrums.',
      says: 'Trade winds! In the doldrums, sailing ships had a hard time crossing the equator.' },
    { id: 'southwest', k: 'wes', name: 'From the south-west', ask: 'Between about 30 and 60 degrees north, the winds blow mostly from the south-west.',
      says: 'Westerlies! A wind is named after the direction it blows from.' },
    { id: 'forties', k: 'wes', name: 'Roaring Forties', ask: 'Sailors called the strong winds between 40 and 50 degrees south the Roaring Forties.',
      says: 'Westerlies! Further south come the Furious Fifties and the Screaming Sixties.' },
    { id: 'winter', k: 'wes', name: 'Harder in winter', ask: 'Across the middle latitudes of both halves of the world, these winds blow harder in winter than in summer.',
      says: 'Westerlies! They are stronger in the south, where they blow mostly over water.' },
    { id: 'icy', k: 'pol', name: 'Icy and far north', ask: 'Beyond about 60 degrees north, cold winds blow from the north-east towards the south-west.',
      says: 'Polar easterlies! They blow out from the cold air over the pole.' },
    { id: 'sinking', k: 'pol', name: 'Sinking air', ask: 'Over the poles, cold air sinks, then flows out across the ice as wind from the east.',
      says: 'Polar easterlies! The air goes round in the smallest and weakest of the loops of air.' },
    { id: 'both', k: 'pol', name: 'Top and bottom', ask: 'Near the North Pole and near the South Pole, the winds at the ground blow from the east.',
      says: 'Polar easterlies! They blow from about 60 degrees right to the poles.' },
    { id: 'miles', k: 'jet', name: 'Miles above us', ask: 'A narrow band of strong wind blows about five to nine miles above the ground.',
      says: 'Jet stream! It blows from west to east.' },
    { id: 'speed', k: 'jet', name: '110 miles an hour', ask: 'On average it blows at about 110 miles per hour, and in winter it can reach 250 or more.',
      says: 'Jet stream! The fastest are the polar ones, in winter.' },
    { id: 'plane', k: 'jet', name: 'A quicker flight', ask: 'A plane flying from west to east can often get there sooner by riding along with it.',
      says: 'Jet stream! Storms tend to follow its edge, too.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'name', q: 'How is a wind named?',
      opts: ['By the direction it blows from', 'By the direction it blows to', 'By the day it starts'], right: 0,
      why: 'A wind is named after the direction it blows from, so a westerly blows from the west.' },
    { id: 'trades', q: 'Where do the trade winds blow?',
      opts: ['Near the equator', 'Over the poles', 'Only over mountains'], right: 0,
      why: 'They blow between about 30 degrees north and 30 degrees south of the equator.' },
    { id: 'doldrums', q: 'What is the calm belt near the equator called?',
      opts: ['The doldrums', 'The Roaring Forties', 'The jet stream'], right: 0,
      why: 'The doldrums are a belt where the winds are often calm.' },
    { id: 'forties', q: 'Who named the Roaring Forties?',
      opts: ['Sailors', 'Astronauts', 'Pilots'], right: 0,
      why: 'Sailors named the strong westerly winds between 40 and 50 degrees south.' },
    { id: 'four', q: 'How many main jet streams does Earth have?',
      opts: ['Four', 'Twelve', 'One'], right: 0,
      why: 'There are two polar jet streams and two subtropical ones.' },
    { id: 'way', q: 'Which way do the main jet streams blow?',
      opts: ['From west to east', 'From east to west', 'Straight up'], right: 0,
      why: 'They blow from west to east, all the way round the world.' },
    { id: 'south', q: 'Why are the westerlies stronger in the south?',
      opts: ['They blow mostly over water', 'The Sun is closer', 'There are more trees'], right: 0,
      why: 'With less land in the way, there is less to slow them down.' },
    { id: 'poles', q: 'Where do the polar easterlies come from?',
      opts: ['Cold air sinking over the poles', 'Warm air over deserts', 'Hot springs'], right: 0,
      why: 'Air sinks over the poles and flows out at the ground as the polar easterlies.' }
  ];
  GG.GLOBALWINDS_FACTS = [
    'A wind is named after the direction it blows from. A westerly blows from the west.',
    'The trade winds blow from the east, near the equator, between about 30 degrees north and 30 degrees south.',
    'The trade winds helped early sailing ships travel from Europe and Africa to the Americas, and ships still use the trades today.',
    'Near the equator, the trade winds meet in a calm belt called the doldrums, where sailing ships had a hard time crossing.',
    'The westerlies blow across the middle latitudes, between about 30 and 60 degrees. They blow harder in winter than in summer.',
    'Sailors named the strong westerlies between 40 and 50 degrees south the Roaring Forties. Further south come the Furious Fifties and the Screaming Sixties.',
    'The polar easterlies are cold winds near the poles, where cold air sinks and flows out across the ground.',
    'Jet streams are narrow bands of strong wind about five to nine miles up. They blow from west to east, at about 110 miles per hour on average.',
    'Earth has four main jet streams: two polar jet streams and two subtropical ones. They form where warm air meets cold air.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#142438';
  var SKY0 = '#9ad4f4', SKY1 = '#dff2fc', SEA = '#3a7ac8', SEA2 = '#2a5aa0', LAND = '#6aa85a', ICE = '#eef6fc', WIND = '#ffffff';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function txt(c, s, x, y, col, size) {
    c.font = '800 ' + (size || 15) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(s, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, P, col) { c.fillStyle = col; c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function head(c, x, y, a, h, col) {
    poly(c, [x + Math.cos(a) * h * 0.6, y + Math.sin(a) * h * 0.6, x + Math.cos(a + 2.4) * h, y + Math.sin(a + 2.4) * h, x + Math.cos(a - 2.4) * h, y + Math.sin(a - 2.4) * h], col);
  }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    head(c, x1, y1, Math.atan2(y1 - y0, x1 - x0), (w || 4) * 2.6, col);
  }
  /* a wind streak: a line with a curl at its tail, blowing towards dir (1 right, -1 left) */
  function streak(c, x, y, len, dir, col, w) {
    nib(c, col || WIND, w || 3);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + dir * len, y); c.stroke();
    c.beginPath(); c.arc(x, y - 5, 5, Math.PI / 2, dir > 0 ? Math.PI * 1.6 : -Math.PI * 0.6, dir > 0); c.stroke();
  }
  /* the Earth seen from space: x, y its middle; latitude lines at 0, 30 and 60 degrees */
  function globe(c, x, y, r) {
    c.fillStyle = '#0e1c34'; c.fillRect(x - r - 30, y - r - 30, r * 2 + 60, r * 2 + 60);
    c.fillStyle = 'rgba(255,255,255,0.7)'; for (var i = 0; i < 14; i++) circ(c, x - r - 20 + rnd(i, 1) * (r * 2 + 40), y - r - 20 + rnd(i, 2) * (r * 2 + 40), 0.8 + rnd(i, 3));
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = SEA; c.fillRect(x - r, y - r, r * 2, r * 2);
    c.fillStyle = LAND;
    ell(c, x - r * 0.42, y - r * 0.3, r * 0.3, r * 0.22, 0.4); ell(c, x - r * 0.3, y + r * 0.35, r * 0.16, r * 0.3, 0.2);
    ell(c, x + r * 0.35, y - r * 0.25, r * 0.36, r * 0.2, -0.2); ell(c, x + r * 0.3, y + r * 0.22, r * 0.18, r * 0.26, 0.1);
    c.fillStyle = ICE; c.fillRect(x - r, y - r, r * 2, r * 0.16); c.fillRect(x - r, y + r * 0.84, r * 2, r * 0.16);
    nib(c, 'rgba(255,255,255,0.45)', 1.5);
    [0, 30, 60].forEach(function (lat) {
      var dy = Math.sin(lat * Math.PI / 180) * r;
      sline(c, x - r, y - dy, x + r, y - dy); if (lat) sline(c, x - r, y + dy, x + r, y + dy);
    });
    c.restore();
    nib(c, 'rgba(255,255,255,0.6)', 2); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  }
  function latY(y, r, lat) { return y - Math.sin(lat * Math.PI / 180) * r; }
  /* a sailing ship, side on: x, y its waterline middle; full 0-1 how full its sails are */
  function ship(c, x, y, s, full, dir) {
    var d = dir || 1, f = full == null ? 1 : full;
    poly(c, [x - 26 * s, y - 8 * s, x + 26 * s, y - 8 * s, x + 18 * s, y + 4 * s, x - 20 * s, y + 4 * s], '#7a4a2a');
    rect(c, '#a86a3a', x - 26 * s, y - 10 * s, 52 * s, 3 * s);
    nib(c, '#5a3a20', 2 * s); sline(c, x - 8 * s, y - 10 * s, x - 8 * s, y - 52 * s); sline(c, x + 10 * s, y - 10 * s, x + 10 * s, y - 46 * s);
    c.fillStyle = '#f8f4e8';
    [[-8, 52, 16], [10, 46, 13]].forEach(function (m) {
      var mx = x + m[0] * s, top = y - m[1] * s + 2 * s, w = m[2] * s, b = 7 * s * f * d;
      c.beginPath(); c.moveTo(mx - w, top); c.lineTo(mx + w, top); c.quadraticCurveTo(mx + w + b, top + 16 * s, mx + w, top + 32 * s); c.lineTo(mx - w, top + 32 * s); c.quadraticCurveTo(mx - w + b, top + 16 * s, mx - w, top); c.fill();
    });
    rect(c, '#d84a3a', x - 8 * s, y - 58 * s, 8 * s * d, 5 * s);
  }
  function waves(c, x, y, w, h, n, col) {
    c.fillStyle = col || SEA2;
    for (var i = 0; i < n; i++) { var wx = x + rnd(i, 7) * w, wy = y + rnd(i, 8) * h; ell(c, wx, wy, 10, 2); }
  }
  /* a jet plane, side on, flying right: x, y its middle */
  function plane(c, x, y, s) {
    c.fillStyle = '#f4f6fa'; ell(c, x, y, 26 * s, 5 * s);
    poly(c, [x - 4 * s, y, x + 6 * s, y, x - 8 * s, y + 14 * s, x - 14 * s, y + 14 * s], '#c8d0dc');
    poly(c, [x - 20 * s, y - 2 * s, x - 14 * s, y - 2 * s, x - 22 * s, y - 14 * s, x - 26 * s, y - 14 * s], '#d84a3a');
    c.fillStyle = '#3a6ac8'; for (var i = 0; i < 5; i++) circ(c, x - 8 * s + i * 6 * s, y - 1.5 * s, 1.3 * s);
    c.fillStyle = '#9ab0c8'; ell(c, x + 22 * s, y - 1.5 * s, 4 * s, 2.2 * s);
  }
  /* the jet stream: a wavy ribbon of wind across the sky, its stripes moving on by off */
  function ribbon(c, x0, x1, y, amp, w, off) {
    var i, xx;
    for (var k = 0; k < 3; k++) {
      nib(c, ['rgba(255,255,255,0.55)', 'rgba(180,220,255,0.75)', 'rgba(255,255,255,0.55)'][k], w / 3);
      c.beginPath();
      for (i = 0, xx = x0; xx <= x1; i++, xx += 4) { var yy = y + Math.sin((xx - x0) / 40) * amp + (k - 1) * w / 3; if (i) c.lineTo(xx, yy); else c.moveTo(xx, yy); }
      c.stroke();
    }
    nib(c, 'rgba(255,255,255,0.95)', 2.5);
    for (i = 0; i < 6; i++) { xx = x0 + ((i * 48 + (off || 0)) % (x1 - x0)); var yy2 = y + Math.sin((xx - x0) / 40) * amp; sline(c, xx, yy2, xx + 16, y + Math.sin((xx + 16 - x0) / 40) * amp); }
  }
  function snow(c, x, y, w, h, n, off, dir) {
    c.fillStyle = '#ffffff';
    for (var i = 0; i < n; i++) { var sx = x + ((rnd(i, 1) * w + (off || 0) * (dir || -1) * (30 + rnd(i, 4) * 20)) % w + w) % w, sy = y + (rnd(i, 2) * h + (off || 0) * 12) % h; circ(c, sx, sy, 1.2 + rnd(i, 3) * 1.4); }
  }
  function mountain(c, x, y, w, h, col) {
    poly(c, [x - w / 2, y, x, y - h, x + w / 2, y], col || '#6a7a8a');
    poly(c, [x - w * 0.12, y - h * 0.76, x, y - h, x + w * 0.12, y - h * 0.76, x + w * 0.04, y - h * 0.7, x - w * 0.04, y - h * 0.74], '#ffffff');
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, gx = 110, gy = 170, gr = 82;
    if (id === 'east') {
      globe(c, gx, gy, gr);
      for (i = -1; i <= 1; i += 2) { var ly = latY(gy, gr, 15 * i); arrow(c, gx + 50, ly, gx - 44, ly + i * 4, '#ffd84a', 4); }
      tag(c, 'on both sides', 110, 282);
    } else if (id === 'ships') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      rect(c, SEA, 18, 214, 184, 88); waves(c, 18, 222, 184, 76, 14);
      ship(c, 104, 222, 1.4, 1, -1);
      for (i = 0; i < 3; i++) streak(c, 196, 92 + i * 26, 36, -1, WIND, 3);
      tag(c, 'across the ocean', 110, 282);
    } else if (id === 'calm') {
      backdrop(c, 18, 54, 184, 248, '#f8d890', '#fdf2d0');
      c.fillStyle = '#ffe070'; circ(c, 110, 92, 22); nib(c, '#ffd040', 3); for (i = 0; i < 10; i++) { var a = i * TAU / 10; sline(c, 110 + Math.cos(a) * 28, 92 + Math.sin(a) * 28, 110 + Math.cos(a) * 36, 92 + Math.sin(a) * 36); }
      rect(c, '#5a9ad8', 18, 214, 184, 88);
      nib(c, 'rgba(255,255,255,0.5)', 1.5); for (i = 0; i < 5; i++) sline(c, 30 + i * 36, 236 + (i % 2) * 20, 50 + i * 36, 236 + (i % 2) * 20);
      ship(c, 110, 222, 1.4, 0, 1);
      tag(c, 'hardly a breeze', 110, 282);
    } else if (id === 'southwest') {
      globe(c, gx, gy, gr);
      for (i = 0; i < 3; i++) { var wy = latY(gy, gr, 38 + i * 8); arrow(c, gx - 56 + i * 8, wy + 10, gx + 40 + i * 8, wy - 6, '#ffd84a', 4); }
      tag(c, 'from the south-west', 110, 282);
    } else if (id === 'forties') {
      backdrop(c, 18, 54, 184, 248, '#5a6a80', '#9aa8b8');
      rect(c, '#2a4a78', 18, 200, 184, 102);
      c.fillStyle = '#ffffff';
      for (i = 0; i < 5; i++) { var cx = 30 + i * 40; c.beginPath(); c.moveTo(cx - 20, 206); c.quadraticCurveTo(cx, 182, cx + 20, 206); c.fill(); }
      c.save(); c.translate(110, 214); c.rotate(0.12); ship(c, 0, 0, 1.3, 1, 1); c.restore();
      for (i = 0; i < 3; i++) streak(c, 24, 90 + i * 24, 40, 1, WIND, 3);
      tag(c, '40\u00b0 to 50\u00b0 south', 110, 282);
    } else if (id === 'winter') {
      backdrop(c, 18, 54, 184, 248, '#b8c8dc', '#e8eef6');
      c.fillStyle = '#ffffff'; ell(c, 70, 250, 90, 36); ell(c, 170, 260, 80, 30);
      for (i = 0; i < 3; i++) {
        var tx = 60 + i * 46, ty = 236 + (i % 2) * 8;
        c.save(); c.translate(tx, ty); c.rotate(0.18);
        rect(c, '#6a4a30', -3, -10, 6, 12);
        poly(c, [-16, -10, 16, -10, 0, -52], '#3a7a4a'); poly(c, [-12, -34, 12, -34, 0, -66], '#4a8a5a');
        c.restore();
      }
      snow(c, 18, 60, 184, 160, 30, 0, 1);
      for (i = 0; i < 3; i++) streak(c, 24, 100 + i * 28, 44, 1, '#ffffff', 3);
      tag(c, 'harder in winter', 110, 282);
    } else if (id === 'icy') {
      backdrop(c, 18, 54, 184, 248, '#a8c8e8', '#e0eef8');
      c.fillStyle = ICE; c.fillRect(18, 214, 184, 88);
      c.fillStyle = '#d0e4f4'; ell(c, 70, 220, 60, 10); ell(c, 160, 230, 50, 8);
      snow(c, 18, 60, 184, 150, 26, 0, -1);
      for (i = 0; i < 3; i++) { var sy2 = 96 + i * 30; arrow(c, 190, sy2 - 14, 120, sy2 + 14, '#3a6ac8', 4); }
      tag(c, 'from the north-east', 110, 282);
    } else if (id === 'sinking') {
      globe(c, gx, gy + 40, gr + 20);
      var py = latY(gy + 40, gr + 20, 90);
      arrow(c, 110, 66, 110, py - 6, '#ffd84a', 5);
      arrow(c, 106, py + 14, 50, py + 34, '#ffd84a', 4); arrow(c, 114, py + 14, 170, py + 34, '#ffd84a', 4);
      tag(c, 'sinking at the pole', 110, 282);
    } else if (id === 'both') {
      globe(c, gx, gy, gr);
      for (i = -1; i <= 1; i += 2) { var by2 = latY(gy, gr, 64 * i); arrow(c, gx + 30, by2, gx - 26, by2, '#ffd84a', 4); }
      tag(c, 'north and south', 110, 282);
    } else if (id === 'miles') {
      backdrop(c, 18, 54, 184, 248, '#3a6ab8', '#bfe0f8');
      ribbon(c, 18, 202, 104, 8, 22, 0);
      c.fillStyle = '#ffffff'; ell(c, 60, 214, 26, 10); ell(c, 80, 208, 20, 12); ell(c, 160, 220, 24, 9);
      mountain(c, 70, 270, 120, 64); mountain(c, 160, 270, 100, 50, '#7a8a9a');
      rect(c, LAND, 18, 266, 184, 36);
      tag(c, 'far above us', 110, 156);
    } else if (id === 'speed') {
      backdrop(c, 18, 54, 184, 248, '#3a6ab8', '#bfe0f8');
      ribbon(c, 18, 202, 210, 10, 26, 20);
      txt(c, '110', 110, 112, '#ffffff', 46); txt(c, 'miles an hour', 110, 148, '#ffffff', 16);
      tag(c, 'on average', 110, 282);
    } else if (id === 'plane') {
      backdrop(c, 18, 54, 184, 248, '#3a6ab8', '#bfe0f8');
      ribbon(c, 18, 202, 150, 6, 30, 30);
      plane(c, 110, 146, 1.5);
      arrow(c, 56, 206, 164, 206, '#ffd84a', 4);
      tag(c, 'west to east', 110, 244);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#142438';
  var IX = { tra: 238, wes: 284, pol: 330, jet: 376 }, IY = 86;
  var WX = { tra: 222, wes: 310, pol: 222, jet: 310 }, WY = { tra: 140, wes: 140, pol: 206, jet: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0, i, p;
    if (k === 'tra') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1); rect(c, SEA, x, y + 44, WW, 18);
      p = lit ? (tt * 0.25) % 1 : 0.4;
      ship(c, x + WW + 20 - p * (WW + 40), y + 48, 0.62, 1, -1);
      for (i = 0; i < 2; i++) { var sx = x + WW - ((tt * 40 + i * 44) % (WW + 20)); streak(c, sx, y + 12 + i * 12, 16, -1, WIND, 2); }
    } else if (k === 'wes') {
      backdrop(c, x, y, WW, WH, '#b8c8dc', '#e8eef6'); rect(c, LAND, x, y + 50, WW, 12);
      for (i = 0; i < 2; i++) { var cx = x - 20 + ((tt * 22 + i * 52) % (WW + 40)); c.fillStyle = '#ffffff'; ell(c, cx, y + 18 + i * 14, 14, 6); ell(c, cx + 8, y + 14 + i * 14, 9, 6); }
      for (i = 0; i < 2; i++) { var wx = x - 16 + ((tt * 40 + i * 44) % (WW + 20)); streak(c, wx, y + 40 + i * 6, 16, 1, WIND, 2); }
    } else if (k === 'pol') {
      backdrop(c, x, y, WW, WH, '#a8c8e8', '#e0eef8'); c.fillStyle = ICE; c.fillRect(x, y + 46, WW, 16);
      snow(c, x, y, WW, 46, 16, tt, -1);
      if (lit) for (i = 0; i < 2; i++) { var px = x + WW - ((tt * 46 + i * 44) % (WW + 20)); streak(c, px, y + 16 + i * 16, 16, -1, '#3a6ac8', 2); }
    } else {
      backdrop(c, x, y, WW, WH, '#3a6ab8', '#bfe0f8');
      ribbon(c, x, x + WW, y + 30, 4, 14, tt * 60);
      p = lit ? (tt * 0.35) % 1 : 0.4;
      plane(c, x - 20 + p * (WW + 40), y + 30, 0.55);
    }
    c.restore();
  }
  var SAY = { tra: 'steady, by the equator', wes: 'westerly, in the middle', pol: 'cold, from the poles', jet: 'fast, miles up' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-globalwinds', BG, 0.6, function (e2) {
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

  /* the key at the side: a little sign for each */
  function sign(c, k, x, y) {
    c.fillStyle = SKY1; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'tra') { rect(c, SEA, x - 15, y + 6, 30, 10); ship(c, x + 1, y + 7, 0.3, 1, -1); }
    else if (k === 'wes') { c.fillStyle = '#c8d4e4'; ell(c, x - 2, y - 2, 9, 5); ell(c, x + 4, y - 5, 6, 4); arrow(c, x - 9, y + 7, x + 7, y + 7, '#3a6ac8', 2.4); }
    else if (k === 'pol') { nib(c, '#3a6ac8', 2); for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3; sline(c, x - Math.cos(a) * 9, y - Math.sin(a) * 9, x + Math.cos(a) * 9, y + Math.sin(a) * 9); } }
    else { c.fillStyle = '#3a6ab8'; c.fillRect(x - 15, y - 15, 30, 30); plane(c, x, y, 0.42); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which wind is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.GlobalWinds = GG.dr.kit('globalwinds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'globalwinds', pre: 'qb', per: PER_DAY, order: order, qs: QS, facts: GG.GLOBALWINDS_FACTS, next: 'nextCard',
    intro: 'Here are four great winds that blow round the whole Earth.',
    q: 'Which wind is it?',
    run: 'Off to find out\u2026', more: 'And a question about the world\u2019s winds:',
    at: 'the world winds board'
  });
  GG.tableBase(SET, { label: ['WINDS', 'world winds board'], prompt: ['Tap to look at four great winds', 'Tap to look at today\u2019s world winds cards'], spot: [284, -1180, -300, 14, true, 2], key: 'globalwinds', pre: 'qb', hint: 'Near here there is a world winds board. Is each card about the trade winds, the westerlies, the polar easterlies or a jet stream?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a little Earth on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#0e1c34'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = SEA; circ(c, 0, -31, 12);
      c.fillStyle = LAND; ell(c, -4, -34, 5, 3.5, 0.4); ell(c, 5, -28, 4, 5);
      nib(c, '#ffd84a', 2); sline(c, 8, -31, -8, -31);
    }], draw: ['qb-stage', GG.dr.scene(SET, 'screen-globalwinds', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
