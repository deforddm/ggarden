/* Guin's Garden - v1.261: Seconds, minutes or hours?

   A clock board: on the left of the card, a picture of something that
   takes a certain time, like light coming from the Moon, sunlight going
   all the way to Neptune or one eruption of Old Faithful, with a stopwatch
   showing the number but not what it counts; on the right, a dark board
   with a clock and three little signs along the top. Each day three cards
   come up, one at a time, out of twelve, and she says whether the number
   counts seconds, minutes or hours. Then a gold second hand races round
   the clock, a gold minute hand sweeps round it, or a gold hour hand turns
   slowly while a gold hourglass runs.
   Every fact was checked (December 2026):
   - Royal Museums Greenwich (Royal Observatory), "How far away is the
     Moon?": it takes about 1.3 seconds for light to travel from the Moon
     to the Earth.
   - US National Weather Service, "Understanding lightning: thunder": the
     sound of thunder takes about 5 seconds to travel a mile, so counting
     the seconds from flash to thunder and dividing by five gives the
     distance in miles; thunder can be heard only about 10 miles from the
     strike.
   - Smithsonian's National Zoo, cheetah: cheetahs can accelerate from
     zero to 72 kilometres an hour in just 2.5 seconds.
   - NASA, "Space station facts and figures": the station travels five
     miles per second and orbits the Earth about every 90 minutes, 16 times
     a day.
   - NASA Science, Earth facts: the Earth completes one rotation every 23.9
     hours, and it takes about eight minutes for light from the Sun to
     reach it. Mars facts: sunlight takes 13 minutes to travel from the Sun
     to Mars. Jupiter facts: sunlight takes 43 minutes to reach Jupiter, and
     one day on Jupiter takes 9.9 hours. Neptune facts: sunlight takes 4
     hours to travel from the Sun to Neptune.
   - National Park Service, Old Faithful Geyser: an eruption lasts 1.5 to 5
     minutes; the average interval between eruptions is about 90 minutes.
   - NOAA National Ocean Service, tides tutorial: high tides occur 12 hours
     and 25 minutes apart; a lunar day is 24 hours and 50 minutes.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.timeunits = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,26,40,0.82)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5685;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sec', name: 'Seconds', short: 'Seconds', secret: 'Less than a minute' },
    { id: 'min', name: 'Minutes', short: 'Minutes', secret: 'Less than an hour' },
    { id: 'hour', name: 'Hours', short: 'Hours', secret: 'An hour or more' }
  ];
  var CARDS = [
    { id: 'moon', k: 'sec', name: 'Light from the Moon', ask: 'Light from the Moon takes about 1.3 of these to reach the Earth.',
      says: 'Seconds! Light from the Moon takes about 1.3 seconds to reach the Earth.' },
    { id: 'thunder', k: 'sec', name: 'A mile of thunder', ask: 'The sound of thunder takes about 5 of these to travel a mile.',
      says: 'Seconds! The sound of thunder takes about 5 seconds to travel a mile.' },
    { id: 'cheetah', k: 'sec', name: 'A cheetah\u2019s start', ask: 'A cheetah can speed up from standing still to 72 kilometres an hour in about 2.5 of these.',
      says: 'Seconds! A cheetah can go from standing still to 72 kilometres an hour in 2.5 seconds.' },
    { id: 'station', k: 'sec', name: 'Five miles in one', ask: 'The space station flies five miles in just one of these.',
      says: 'Seconds! The space station travels five miles every second.' },
    { id: 'sunearth', k: 'min', name: 'Sunlight to Earth', ask: 'Light from the Sun takes about 8 of these to reach the Earth.',
      says: 'Minutes! It takes about eight minutes for light from the Sun to reach the Earth.' },
    { id: 'mars', k: 'min', name: 'Sunlight to Mars', ask: 'Sunlight takes 13 of these to travel from the Sun to Mars.',
      says: 'Minutes! Sunlight takes 13 minutes to travel from the Sun to Mars.' },
    { id: 'jupiter', k: 'min', name: 'Sunlight to Jupiter', ask: 'Sunlight takes 43 of these to travel from the Sun to Jupiter.',
      says: 'Minutes! Sunlight takes 43 minutes to travel from the Sun to Jupiter.' },
    { id: 'geyser', k: 'min', name: 'Old Faithful', ask: 'Each eruption of Old Faithful, a geyser in Yellowstone, lasts 1.5 to 5 of these.',
      says: 'Minutes! An eruption of Old Faithful lasts 1.5 to 5 minutes.' },
    { id: 'spin', k: 'hour', name: 'One spin of Earth', ask: 'The Earth turns once all the way round in 23.9 of these.',
      says: 'Hours! The Earth completes one rotation every 23.9 hours.' },
    { id: 'jupday', k: 'hour', name: 'A day on Jupiter', ask: 'One day on Jupiter, the time it takes to spin round once, is 9.9 of these.',
      says: 'Hours! One day on Jupiter takes 9.9 hours.' },
    { id: 'neptune', k: 'hour', name: 'Sunlight to Neptune', ask: 'Sunlight takes about 4 of these to travel from the Sun to Neptune.',
      says: 'Hours! It takes sunlight about 4 hours to travel from the Sun to Neptune.' },
    { id: 'tides', k: 'hour', name: 'Tide to tide', ask: 'High tides come about twelve and a half of these apart.',
      says: 'Hours! High tides come 12 hours and 25 minutes apart.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'moon', q: 'How long does light from the Moon take to reach the Earth?',
      opts: ['About 1.3 seconds', 'About 1.3 hours', 'About 13 days'], right: 0,
      why: 'Light is so fast that it crosses from the Moon in about 1.3 seconds.' },
    { id: 'thunder', q: 'About how far does the sound of thunder travel in 5 seconds?',
      opts: ['About a mile', 'About 100 miles', 'About an inch'], right: 0,
      why: 'So count the seconds from the flash to the thunder and divide by five, to find how many miles away it is.' },
    { id: 'sun', q: 'About how many minutes does sunlight take to reach the Earth?',
      opts: ['About 8', 'About 80', 'About 800'], right: 0,
      why: 'About eight minutes.' },
    { id: 'jupiter', q: 'How long is one day on Jupiter?',
      opts: ['About 10 hours', 'About 10 years', 'About 10 seconds'], right: 0,
      why: 'Jupiter spins round once in 9.9 hours, faster than any other planet.' },
    { id: 'tides', q: 'How far apart do high tides come?',
      opts: ['12 hours 25 minutes', '25 minutes', '12 days'], right: 0,
      why: 'Because a lunar day is 24 hours and 50 minutes, and most places get two high tides in it.' },
    { id: 'geyser', q: 'How long does one eruption of Old Faithful last?',
      opts: ['1.5 to 5 minutes', '1.5 to 5 seconds', '1.5 to 5 days'], right: 0,
      why: 'Between 1.5 and 5 minutes, about every 90 minutes.' },
    { id: 'sixty', q: 'How many seconds are there in one minute?',
      opts: ['60', '100', '24'], right: 0,
      why: 'Sixty seconds make a minute, and sixty minutes make an hour.' },
    { id: 'neptune', q: 'How long does sunlight take to reach Neptune?',
      opts: ['About 4 hours', 'About 4 seconds', 'About 4 weeks'], right: 0,
      why: 'Neptune is so far away that even light takes about 4 hours.' }
  ];
  GG.TIME_UNIT_FACTS = [
    'There are 60 seconds in a minute and 60 minutes in an hour.',
    'Light from the Moon takes about 1.3 seconds to reach the Earth, and light from the Sun about eight minutes.',
    'Sunlight takes 13 minutes to reach Mars, 43 minutes to reach Jupiter and about 4 hours to reach Neptune.',
    'The sound of thunder takes about 5 seconds to travel a mile, so counting the seconds from a flash to its thunder and dividing by five tells you how many miles away the storm is.',
    'Thunder can be heard only about 10 miles from where the lightning struck.',
    'A cheetah can speed up from standing still to 72 kilometres an hour in just 2.5 seconds.',
    'The space station travels five miles every second, and goes right round the Earth about every 90 minutes, 16 times a day.',
    'Old Faithful, a geyser in Yellowstone, erupts about every 90 minutes, and each eruption lasts 1.5 to 5 minutes.',
    'The Earth turns once every 23.9 hours. A day on Jupiter, the biggest planet, takes only 9.9 hours.',
    'High tides come 12 hours and 25 minutes apart, because a lunar day is 24 hours and 50 minutes long.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SPACE = '#0e1426', WHITE = '#ffffff', INK = '#1a2232';
  var NUM = { moon: '1.3', thunder: '5', cheetah: '2.5', station: '1', sunearth: '8', mars: '13', jupiter: '43', geyser: '1.5 to 5', spin: '23.9', jupday: '9.9', neptune: '4', tides: '12\u00bd' };
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function stars(c, n, seed) {
    var s = seed || 1;
    function R() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    c.fillStyle = 'rgba(255,255,255,0.65)';
    for (var i = 0; i < n; i++) c.fillRect(20 + R() * 180, 56 + R() * 190, 1.5, 1.5);
  }
  /* a stopwatch showing the number, but not what it counts */
  function watch(c, t) {
    var x = 110, y = 262, w = Math.max(70, t.length * 11 + 34);
    c.fillStyle = '#c8ccd6'; rect(c, '#c8ccd6', x - 6, y - 32, 12, 8);
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.ellipse(x, y, w / 2, 24, 0, 0, TAU); c.fill();
    nib(c, '#8a92a4', 3); c.beginPath(); c.ellipse(x, y, w / 2, 24, 0, 0, TAU); c.stroke();
    words(c, t, x, y + 1, 20, INK);
  }
  function sun(c, x, y, r) { c.fillStyle = 'rgba(255,208,74,0.3)'; circ(c, x, y, r * 1.35); c.fillStyle = '#ffd04a'; circ(c, x, y, r); }
  function earth(c, x, y, r) {
    c.fillStyle = '#2f74b8'; circ(c, x, y, r);
    c.fillStyle = '#5fa86a'; ell(c, x - r * 0.3, y - r * 0.2, r * 0.4, r * 0.3); ell(c, x + r * 0.35, y + r * 0.3, r * 0.3, r * 0.22);
  }
  function jup(c, x, y, r) {
    c.fillStyle = '#d8b48a'; circ(c, x, y, r);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = '#b8845a'; c.fillRect(x - r, y - r * 0.45, r * 2, r * 0.2); c.fillRect(x - r, y + r * 0.15, r * 2, r * 0.24);
    c.fillStyle = '#c0503a'; ell(c, x + r * 0.3, y + r * 0.27, r * 0.2, r * 0.11);
    c.restore();
  }
  /* a beam of light from (x0, y) to (x1, y) */
  function beam(c, x0, x1, y) {
    nib(c, 'rgba(255,224,120,0.9)', 3); c.setLineDash([8, 6]); sline(c, x0, y, x1, y); c.setLineDash([]);
    c.fillStyle = 'rgba(255,224,120,0.95)'; poly(c, [x1 + 6, y, x1 - 4, y - 6, x1 - 4, y + 6]);
  }
  /* a curved arrow round a planet, for one spin */
  function spinArrow(c, x, y, r) {
    nib(c, WHITE, 3); c.beginPath(); c.ellipse(x, y, r + 12, (r + 12) * 0.3, 0, 0.3, Math.PI - 0.3); c.stroke();
    var ax = x - (r + 12) * Math.cos(0.3), ay = y + (r + 12) * 0.3 * Math.sin(0.3);
    c.fillStyle = WHITE; poly(c, [ax - 8, ay - 2, ax + 4, ay - 8, ax + 3, ay + 5]);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var ground = id === 'thunder' || id === 'cheetah' || id === 'geyser' || id === 'tides';
    rect(c, ground ? '#6aa8d8' : SPACE, 18, 54, 184, 248);
    if (!ground) stars(c, 20, id.length * 17 + id.charCodeAt(0));
    if (id === 'moon') {
      c.fillStyle = '#dcdcd4'; circ(c, 50, 92, 20); c.fillStyle = '#bcbcb2'; circ(c, 44, 86, 4); circ(c, 56, 98, 3);
      earth(c, 160, 186, 30);
      nib(c, 'rgba(255,255,230,0.8)', 3); c.setLineDash([8, 6]); sline(c, 66, 104, 136, 166); c.setLineDash([]);
      c.fillStyle = 'rgba(255,255,230,0.9)'; poly(c, [142, 172, 128, 166, 136, 158]);
    } else if (id === 'thunder') {
      c.fillStyle = '#5a6272'; ell(c, 70, 90, 46, 22); ell(c, 104, 82, 34, 20);
      c.fillStyle = GOLD; poly(c, [70, 108, 56, 148, 70, 146, 60, 184, 88, 136, 74, 138, 84, 108]);
      rect(c, '#5a9a4a', 18, 210, 184, 92);
      /* rings of sound reaching a listener a mile off */
      nib(c, WHITE, 2.5); for (var i = 0; i < 3; i++) { c.beginPath(); c.arc(64, 196, 30 + i * 18, -0.5, 0.5); c.stroke(); }
      c.fillStyle = INK; circ(c, 170, 172, 8); rect(c, INK, 165, 180, 10, 24);
      nib(c, WHITE, 2); sline(c, 96, 150, 166, 150); sline(c, 96, 144, 96, 156); sline(c, 166, 144, 166, 156);
      words(c, '1 mile', 132, 132, 15, INK);
    } else if (id === 'cheetah') {
      rect(c, '#d8c27a', 18, 196, 184, 106);
      /* a running cheetah, stretched out */
      c.fillStyle = '#e0a848'; ell(c, 112, 166, 42, 13); circ(c, 158, 156, 12);
      nib(c, '#e0a848', 6); sline(c, 80, 172, 56, 190); sline(c, 92, 174, 82, 196); sline(c, 134, 172, 150, 194); sline(c, 142, 170, 170, 186);
      nib(c, '#e0a848', 4); c.beginPath(); c.moveTo(72, 160); c.quadraticCurveTo(46, 150, 34, 166); c.stroke();
      c.fillStyle = INK; circ(c, 104, 162, 2.5); circ(c, 120, 168, 2.5); circ(c, 96, 170, 2.5); circ(c, 162, 153, 2);
      nib(c, 'rgba(255,255,255,0.8)', 2.5); sline(c, 30, 140, 60, 140); sline(c, 24, 152, 50, 152); sline(c, 34, 128, 58, 128);
      words(c, '0 to 72 km/h', 110, 92, 16, INK);
    } else if (id === 'station') {
      c.fillStyle = '#2f74b8'; c.beginPath(); c.arc(110, 380, 200, Math.PI * 1.25, Math.PI * 1.75); c.lineTo(110, 380); c.closePath(); c.fill();
      /* the station: panels either side of a body */
      rect(c, '#c8ccd8', 96, 120, 28, 12); rect(c, '#3a5a9a', 60, 112, 32, 28); rect(c, '#3a5a9a', 128, 112, 32, 28);
      nib(c, WHITE, 2.5); sline(c, 60, 160, 160, 160); c.fillStyle = WHITE; poly(c, [168, 160, 156, 153, 156, 167]);
      words(c, '5 miles', 110, 180, 16, WHITE);
    } else if (id === 'sunearth' || id === 'mars' || id === 'jupiter' || id === 'neptune') {
      sun(c, 40, 150, id === 'neptune' ? 16 : 24);
      var px = id === 'neptune' ? 182 : id === 'jupiter' ? 166 : 160;
      beam(c, id === 'neptune' ? 62 : 70, px - (id === 'jupiter' ? 30 : 20), 150);
      if (id === 'sunearth') earth(c, 160, 150, 16);
      else if (id === 'mars') { c.fillStyle = '#c8603a'; circ(c, 160, 150, 12); c.fillStyle = '#a84a2a'; circ(c, 156, 146, 3); }
      else if (id === 'jupiter') jup(c, 168, 150, 26);
      else { c.fillStyle = '#4a7ad8'; circ(c, 186, 150, 12); }
      words(c, id === 'sunearth' ? 'Sun to Earth' : id === 'mars' ? 'Sun to Mars' : id === 'jupiter' ? 'Sun to Jupiter' : 'Sun to Neptune', 110, 96, 16, WHITE);
    } else if (id === 'geyser') {
      rect(c, '#b8a888', 18, 200, 184, 102);
      /* a tall white plume of water and steam */
      c.fillStyle = 'rgba(255,255,255,0.92)'; poly(c, [100, 200, 120, 200, 132, 120, 88, 120]);
      ell(c, 110, 110, 34, 24); ell(c, 92, 94, 20, 16); ell(c, 128, 92, 22, 16);
      c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, 110, 72, 26, 14);
      words(c, 'Old Faithful', 110, 214, 15, INK);
    } else if (id === 'spin' || id === 'jupday') {
      if (id === 'spin') earth(c, 110, 150, 52); else jup(c, 110, 150, 56);
      spinArrow(c, 110, 150, id === 'spin' ? 52 : 56);
      words(c, id === 'spin' ? 'one spin' : 'one Jupiter day', 110, 80, 16, WHITE);
    } else {
      /* the sea at high tide, then at the next high tide */
      rect(c, '#e0d0a0', 18, 210, 184, 92);
      rect(c, '#2f6ea8', 18, 150, 184, 64);
      nib(c, WHITE, 2); c.setLineDash([6, 5]); sline(c, 18, 150, 202, 150); c.setLineDash([]);
      words(c, 'high tide', 110, 132, 16, INK); words(c, 'to high tide', 110, 178, 16, WHITE);
      c.fillStyle = '#2f6ea8'; ell(c, 110, 214, 92, 6);
    }
    watch(c, NUM[id]);
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, R = 58, BG = '#182032';
  var IX = { sec: 252, min: 308, hour: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dce8';
    if (k === 'hour') {
      /* an hourglass */
      nib(c, col, 2.5); sline(c, x - 9, y - 11, x + 9, y - 11); sline(c, x - 9, y + 11, x + 9, y + 11);
      c.fillStyle = col; poly(c, [x - 7, y - 9, x + 7, y - 9, x, y]); poly(c, [x, y + 2, x + 7, y + 9, x - 7, y + 9]);
      return;
    }
    nib(c, col, 2); c.beginPath(); c.arc(x, y + 1, 10, 0, TAU); c.stroke();
    if (k === 'sec') { c.fillStyle = col; c.fillRect(x - 3, y - 14, 6, 4); nib(c, col, 2); sline(c, x, y + 1, x + 5, y - 6); return; }
    nib(c, col, 2.5); sline(c, x, y + 1, x, y - 7); sline(c, x, y + 1, x + 5, y + 1);
  }
  function face(c) {
    c.fillStyle = '#f2f4f8'; circ(c, CX, CY, R);
    nib(c, '#8a92a4', 3); c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.stroke();
    for (var i = 0; i < 60; i++) {
      var a = i * TAU / 60, r0 = i % 5 ? R - 6 : R - 11;
      nib(c, '#4a5266', i % 5 ? 1.2 : 2.5); sline(c, CX + Math.sin(a) * r0, CY - Math.cos(a) * r0, CX + Math.sin(a) * (R - 3), CY - Math.cos(a) * (R - 3));
    }
  }
  function hand(c, a, len, w, col) { nib(c, col, w); sline(c, CX, CY, CX + Math.sin(a) * len, CY - Math.cos(a) * len); }
  function board(c, C, e, t) {
    GG.dr.signs(c, TUT, 'screen-timeunits', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1; face(e2);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'sec') {
      /* a gold second hand racing round */
      hand(c, t * TAU / 1.5, R - 8, 3, '#d8a020');
    } else if (k === 'min') {
      /* a gold minute hand sweeping round */
      hand(c, t * 0.9, R - 12, 5, '#d8a020');
    } else {
      /* a gold hour hand turning slowly, and a gold hourglass running */
      hand(c, 0.6 + t * 0.25, R - 26, 7, '#d8a020');
      var hx = CX + R + 22, sand = clamp(t / 3, 0, 1);
      nib(c, GOLD, 2.5); sline(c, hx - 10, CY - 22, hx + 10, CY - 22); sline(c, hx - 10, CY + 22, hx + 10, CY + 22);
      nib(c, 'rgba(255,216,74,0.6)', 2); c.beginPath(); c.moveTo(hx - 8, CY - 20); c.lineTo(hx + 8, CY + 20); c.moveTo(hx + 8, CY - 20); c.lineTo(hx - 8, CY + 20); c.stroke();
      c.fillStyle = GOLD; var u = 18 * (1 - sand); if (u > 1) poly(c, [hx - u * 0.4, CY - u, hx + u * 0.4, CY - u, hx, CY]);
      var v = 18 * sand; if (v > 1) poly(c, [hx, CY + 20 - v, hx + v * 0.4, CY + 20, hx - v * 0.4, CY + 20]);
    }
    c.fillStyle = '#4a5266'; circ(c, CX, CY, 4);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { sec: 'less than a minute', min: 'less than an hour', hour: 'an hour or more' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which unit', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var TUT = GG.TimeUnits = GG.dr.kit('timeunits', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = TUT.order, cardOf = TUT.cardOf, kindOf = TUT.kindOf;
  GG.pickTable(TUT, {
    key: 'timeunits', pre: 'tu', per: PER_DAY, order: order, qs: QS, facts: GG.TIME_UNIT_FACTS, next: 'nextCard',
    intro: 'Each card has a stopwatch with a number on it, but not what the number counts. Sixty seconds make a minute, and sixty minutes make an hour.',
    q: 'Does the number count seconds, minutes or hours?',
    run: 'Watch the clock\u2026', more: 'And a question about how long things take:',
    at: 'the clock board'
  });
  GG.tableBase(TUT, { label: ['CLOCK', 'clock board'], prompt: ['Tap to find out how long things take', 'Tap to look at today\u2019s clock cards'], spot: [188, -1180, -300, 9, true, 2], key: 'timeunits', pre: 'tu', hint: 'Near here there is a clock board. Does each card\u2019s number count seconds, minutes or hours?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little clock face on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#f2f4f8'; c.beginPath(); c.arc(0, -31, 11, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#d8a020'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, -31); c.lineTo(0, -39); c.moveTo(0, -31); c.lineTo(6, -31); c.stroke();
    }], draw: ['tu-stage', GG.dr.scene(TUT, 'screen-timeunits', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
