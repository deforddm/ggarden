/* Guin's Garden - v1.278: Celsius, Fahrenheit or Kelvin?

   A thermometer board: on the left of the card, a picture of something
   hot or cold, like a kettle boiling, ice forming on a pond, or an old
   light bulb glowing; on the right, a dark board with three thermometers
   side by side, one for each scale. Each day three cards come up, one at
   a time, out of twelve. Each card gives a temperature as a bare number,
   and she works out which scale it must be on: Celsius (water freezes at
   0), Fahrenheit (water freezes at 32) or Kelvin (it starts at absolute
   zero). Then that scale's thermometer lights up gold and fills to the
   reading, with water's freezing and boiling points marked on it.
   It goes with the weather gauges (v1.153), which read a thermometer.
   Every fact was checked (December 2026):
   - NIST, "SI units: temperature": on the Celsius scale water freezes at
     0 °C and boils at about 100 °C; a change of one Celsius degree is a
     change of 1 K and of 1.8 Fahrenheit degrees, and 0 °C is 273.15 K;
     0 K is absolute zero, the coldest possible temperature, where even
     atoms would stand perfectly still; water freezes at 32 °F and boils
     at 212 °F; body temperature is about 37 °C, 310 K or 99 °F; room
     temperature about 20 °C, 293 K or 68 °F; a hot day about 30 °C, 303 K
     or 86 °F; a sweltering day about 40 °C, 313 K or 104 °F.
   - NIST, "Redefining the kelvin": the kelvin is named for the British
     physicist Lord Kelvin (1824-1907); the Kelvin scale starts at absolute
     zero, which is -273.15 °C or -459.67 °F; a kelvin is written with no
     degree sign; room temperature is about 294 K; an old incandescent
     bulb's colour temperature is about 3,000 K and daylight lamps about
     5,000 to 5,600 K; Celsius and Fahrenheit are used for most everyday
     measuring, like weather forecasts.
   - American Physical Society, APS News, "May 24, 1686: Birth of Daniel
     Gabriel Fahrenheit": Fahrenheit was born in Danzig (now Gdansk) in
     1686; he made precise thermometers with mercury in place of alcohol,
     and in 1714 made two that gave the same reading; in 1742 the Swedish
     astronomer Anders Celsius proposed a scale from 0 to 100 with 0 for
     boiling and 100 for freezing, which was turned the other way up after
     his death; the United States still uses the Fahrenheit scale.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.tempscales = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,38,54,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var words = GG.dr.words;
  var WAIT = 6195;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'c', name: 'Celsius', short: 'Celsius', secret: 'Water freezes at 0' },
    { id: 'f', name: 'Fahrenheit', short: 'Fahrenheit', secret: 'Water freezes at 32' },
    { id: 'k', name: 'Kelvin', short: 'Kelvin', secret: 'Starts at absolute zero' }
  ];
  /* t: the temperature in degrees Celsius, for the board's thermometer;
     r: the reading as the card gives it */
  var CARDS = [
    { id: 'kettle', k: 'c', t: 100, r: '100', name: 'A kettle boiling', ask: 'Water boiling in a kettle reads about 100 degrees.',
      says: 'Celsius! Water boils at about 100 \u00b0C, which is 212 \u00b0F.' },
    { id: 'person', k: 'c', t: 37, r: '37', name: 'A healthy person', ask: 'The inside of a healthy person\u2019s body is about 37 degrees.',
      says: 'Celsius! A healthy body is about 37 \u00b0C, which is about 99 \u00b0F.' },
    { id: 'room', k: 'c', t: 20, r: '20', name: 'A comfy room', ask: 'A comfortable room indoors is about 20 degrees.',
      says: 'Celsius! Room temperature is about 20 \u00b0C. At 20 \u00b0F the room would be well below freezing.' },
    { id: 'swelter', k: 'c', t: 40, r: '40', name: 'A sweltering day', ask: 'A sweltering, scorching summer day reaches about 40 degrees.',
      says: 'Celsius! A sweltering day is about 40 \u00b0C, or 104 \u00b0F. A day at 40 \u00b0F would be chilly.' },
    { id: 'pond', k: 'f', t: 0, r: '32', name: 'Ice on the pond', ask: 'The water in a pond just starting to freeze into ice is at 32 degrees.',
      says: 'Fahrenheit! Water freezes at 32 \u00b0F, which is 0 \u00b0C.' },
    { id: 'flask', k: 'f', t: 100, r: '212', name: 'A bubbling flask', ask: 'Water boiling hard in a glass flask is at 212 degrees.',
      says: 'Fahrenheit! Water boils at 212 \u00b0F, which is about 100 \u00b0C.' },
    { id: 'park', k: 'f', t: 30, r: '86', name: 'A hot day out', ask: 'A hot summer day in the park reaches about 86 degrees.',
      says: 'Fahrenheit! A hot day is about 86 \u00b0F, which is 30 \u00b0C.' },
    { id: 'forecast', k: 'f', t: 21, r: '', name: 'A weather report', ask: 'The temperatures on a weather report in the United States.',
      says: 'Fahrenheit! The United States still uses the Fahrenheit scale for its weather.' },
    { id: 'coldest', k: 'k', t: -273.15, r: '0', name: 'The coldest possible', ask: 'The coldest temperature there can ever be, where even atoms would stand still, is 0.',
      says: 'Kelvin! 0 K is absolute zero, which is \u2212273.15 \u00b0C.' },
    { id: 'melt', k: 'k', t: 0, r: '273', name: 'Melting ice', ask: 'An ice cube melting into water is at about 273 on this scale.',
      says: 'Kelvin! Ice melts and water freezes at 273.15 K, which is 0 \u00b0C.' },
    { id: 'bulb', k: 'k', t: 2727, r: '3,000', name: 'A light bulb\u2019s glow', ask: 'The colour of an old light bulb\u2019s warm glow is given as about 3,000.',
      says: 'Kelvin! The colour of light is given in kelvins: about 3,000 K for an old bulb, 5,000 or more for a daylight lamp.' },
    { id: 'nodeg', k: 'k', t: 21, r: '294', name: 'No degree sign', ask: 'Written with no degree sign at all, a room here is about 294.',
      says: 'Kelvin! Kelvins are written with no degree sign. A room is about 294 K.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'who', q: 'Who is the Kelvin scale named after?',
      opts: ['Lord Kelvin, a British scientist', 'A Swedish king', 'A mountain called Kelvin'], right: 0,
      why: 'It is named after Lord Kelvin, a British physicist who lived from 1824 to 1907.' },
    { id: 'upside', q: 'When Anders Celsius set out his scale in 1742, where was water\u2019s freezing point?',
      opts: ['At 100', 'At 0', 'At 32'], right: 0,
      why: 'Celsius first put freezing at 100 and boiling at 0. The scale was turned the other way up after he died.' },
    { id: 'abs', q: 'What is absolute zero on the Celsius scale?',
      opts: ['\u2212273.15 \u00b0C', '0 \u00b0C', '\u2212100 \u00b0C'], right: 0,
      why: 'Absolute zero, 0 K, is \u2212273.15 \u00b0C, or \u2212459.67 \u00b0F.' },
    { id: 'step', q: 'How big is a change of one kelvin?',
      opts: ['The same as one Celsius degree', 'The same as one Fahrenheit degree', 'Ten Celsius degrees'], right: 0,
      why: 'A change of one kelvin is the same as one Celsius degree, and 1.8 Fahrenheit degrees.' },
    { id: 'liquid', q: 'Which liquid did Daniel Fahrenheit put in his thermometers?',
      opts: ['Mercury', 'Alcohol', 'Water'], right: 0,
      why: 'Fahrenheit used mercury in place of alcohol, and in 1714 he made two thermometers that gave the same reading.' },
    { id: 'freeze', q: 'At what Fahrenheit temperature does water freeze?',
      opts: ['32 \u00b0F', '0 \u00b0F', '100 \u00b0F'], right: 0,
      why: 'Water freezes at 32 \u00b0F, which is 0 \u00b0C and about 273 K.' },
    { id: 'room', q: 'About what is room temperature on the Celsius scale?',
      opts: ['20 \u00b0C', '60 \u00b0C', '0 \u00b0C'], right: 0,
      why: 'A comfortable room is about 20 \u00b0C, which is 68 \u00b0F and about 293 K.' },
    { id: 'below', q: 'Can anything be colder than 0 K?',
      opts: ['No, it is the coldest possible', 'Yes, ice is colder', 'Yes, snow is colder'], right: 0,
      why: 'Absolute zero, 0 K, is the coldest possible temperature, where even atoms would stand perfectly still.' }
  ];
  GG.TEMP_SCALE_FACTS = [
    'On the Celsius scale, water freezes at 0 \u00b0C and boils at about 100 \u00b0C.',
    'On the Fahrenheit scale, water freezes at 32 \u00b0F and boils at 212 \u00b0F.',
    'The Kelvin scale starts at absolute zero, 0 K, the coldest possible temperature. That is \u2212273.15 \u00b0C, or \u2212459.67 \u00b0F.',
    'Kelvins are written with no degree sign. 0 \u00b0C is 273.15 K.',
    'A change of one kelvin is the same as one Celsius degree, and 1.8 Fahrenheit degrees.',
    'A healthy body is about 37 \u00b0C, which is about 310 K or 99 \u00b0F.',
    'A comfortable room is about 20 \u00b0C, 68 \u00b0F or 293 K. A hot day is about 30 \u00b0C, or 86 \u00b0F.',
    'Daniel Gabriel Fahrenheit, born in 1686, made thermometers with mercury. In 1714 he made two that gave the same reading.',
    'In 1742 the Swedish astronomer Anders Celsius set out his scale from 0 to 100, with boiling at 0 and freezing at 100. It was turned the other way up after he died.',
    'The kelvin is named after Lord Kelvin, a British physicist who lived from 1824 to 1907.',
    'The colour of light is given in kelvins: an old light bulb glows at about 3,000 K, and daylight lamps at about 5,000 to 5,600 K.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', INK = '#2a3040';
  var SKY = '#bfe0f0', RED = '#e04a3a';
  /* a thermometer: a tube from y0 down to its bulb, filled to f (0 to 1) */
  function therm(c, x, y0, h, f, col) {
    c.fillStyle = WHITE; rect(c, WHITE, x - 7, y0, 14, h); circ(c, x, y0 + h + 6, 12);
    nib(c, INK, 2.4); c.beginPath(); c.moveTo(x - 7, y0 + h); c.lineTo(x - 7, y0 + 7); c.arc(x, y0 + 7, 7, Math.PI, 0); c.lineTo(x + 7, y0 + h); c.stroke();
    c.beginPath(); c.arc(x, y0 + h + 6, 12, -1.0, Math.PI + 1.0); c.stroke();
    c.fillStyle = col || RED; circ(c, x, y0 + h + 6, 8); rect(c, col || RED, x - 3, y0 + h * (1 - f), 6, h * f + 6);
    nib(c, INK, 1.6); for (var i = 1; i < 6; i++) sline(c, x + 7, y0 + h * i / 6, x + 12, y0 + h * i / 6);
  }
  function steam(c, x, y, n) {
    nib(c, 'rgba(255,255,255,0.9)', 3);
    for (var i = 0; i < n; i++) { var xx = x + i * 14; c.beginPath(); c.moveTo(xx, y); c.bezierCurveTo(xx - 8, y - 12, xx + 8, y - 22, xx, y - 34); c.stroke(); }
  }
  function sun(c, x, y, r) {
    nib(c, GOLD, 3);
    for (var i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), x + Math.cos(a) * (r + 12), y + Math.sin(a) * (r + 12)); }
    c.fillStyle = GOLD; circ(c, x, y, r);
  }
  function flake(c, x, y, r) {
    nib(c, WHITE, 2);
    for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3; sline(c, x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r); }
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var X = 110, i;
    var bg = { coldest: '#16203a', bulb: '#2a2230', pond: '#d8e6f0', melt: '#d8e6f0', swelter: '#ffe6a8', park: '#bfe0f0' }[id] || SKY;
    rect(c, bg, 18, 54, 184, 248);
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'kettle') {
      rect(c, '#c8a878', 18, 250, 184, 52);
      c.fillStyle = '#c84a3a'; poly(c, [[62, 248], [72, 176], [148, 176], [158, 248]]);
      c.fillStyle = '#a83a2c'; rect(c, '#a83a2c', 84, 166, 52, 12);
      nib(c, '#5a5a66', 7); c.beginPath(); c.arc(110, 170, 32, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      c.fillStyle = '#c84a3a'; poly(c, [[148, 200], [182, 170], [188, 176], [156, 216]]);
      steam(c, 178, 160, 1); steam(c, 96, 152, 2);
    } else if (id === 'person') {
      rect(c, '#8ac06a', 18, 262, 184, 40);
      c.fillStyle = '#5a7ac8'; poly(c, [[76, 262], [84, 170], [136, 170], [144, 262]]);
      c.fillStyle = '#e8b890'; circ(c, X, 140, 26);
      c.fillStyle = INK; circ(c, X - 9, 136, 3); circ(c, X + 9, 136, 3);
      nib(c, INK, 2.4); c.beginPath(); c.arc(X, 146, 9, 0.3, Math.PI - 0.3); c.stroke();
      therm(c, 170, 160, 70, 0.55);
    } else if (id === 'room') {
      rect(c, '#e8dcc8', 18, 54, 184, 248); rect(c, '#b88a5a', 18, 250, 184, 52);
      rect(c, '#9ad0ec', 46, 80, 64, 60); nib(c, WHITE, 4); sline(c, 78, 80, 78, 140); sline(c, 46, 110, 110, 110);
      c.fillStyle = '#6a8ac8'; rect(c, '#6a8ac8', 40, 206, 120, 34); rect(c, '#5a78b4', 40, 186, 120, 24); rect(c, '#5a78b4', 34, 196, 14, 44); rect(c, '#5a78b4', 152, 196, 14, 44);
      therm(c, 176, 90, 60, 0.4);
    } else if (id === 'swelter') {
      rect(c, '#f0c870', 18, 230, 184, 72);
      sun(c, X, 108, 28);
      nib(c, 'rgba(200,120,40,0.6)', 3);
      for (i = 0; i < 4; i++) { var yy = 190 + i * 12; c.beginPath(); c.moveTo(40, yy); for (var xx = 40; xx <= 180; xx += 20) c.quadraticCurveTo(xx + 5, yy - 6, xx + 10, yy); c.stroke(); }
      therm(c, 176, 160, 70, 0.9);
    } else if (id === 'pond') {
      c.fillStyle = '#8ab86a'; rect(c, '#8ab86a', 18, 200, 184, 102);
      c.fillStyle = '#7ab0d8'; ell(c, X, 246, 80, 34);
      c.fillStyle = 'rgba(240,248,255,0.85)'; poly(c, [[48, 240], [80, 222], [116, 230], [100, 250], [62, 256]]); poly(c, [[124, 236], [160, 232], [170, 252], [136, 262]]);
      for (i = 0; i < 6; i++) flake(c, 34 + i * 28, 80 + (i % 3) * 30, 7);
    } else if (id === 'flask') {
      rect(c, '#c8ccd8', 18, 262, 184, 40);
      /* a glass flask on a little stand, bubbling */
      c.fillStyle = 'rgba(200,230,255,0.6)'; poly(c, [[98, 120], [122, 120], [122, 170], [158, 236], [62, 236], [98, 170]]);
      c.fillStyle = '#7ab4e8'; poly(c, [[80, 200], [140, 200], [158, 236], [62, 236]]);
      nib(c, INK, 3); c.beginPath(); c.moveTo(98, 120); c.lineTo(98, 170); c.lineTo(62, 236); c.lineTo(158, 236); c.lineTo(122, 170); c.lineTo(122, 120); c.stroke();
      c.fillStyle = WHITE; for (i = 0; i < 7; i++) circ(c, 84 + (i * 13) % 52, 228 - (i * 7) % 26, 3);
      nib(c, '#5a5a66', 4); sline(c, 70, 246, 150, 246); sline(c, 80, 246, 76, 262); sline(c, 140, 246, 144, 262);
      steam(c, 104, 112, 1);
    } else if (id === 'park') {
      rect(c, '#8ac06a', 18, 240, 184, 62);
      sun(c, 168, 88, 18);
      c.fillStyle = '#6a4a30'; rect(c, '#6a4a30', 54, 170, 12, 74);
      c.fillStyle = '#3c8a34'; circ(c, 60, 150, 34); circ(c, 38, 170, 22); circ(c, 84, 168, 24);
      c.fillStyle = '#a86a3a'; rect(c, '#a86a3a', 112, 222, 70, 8); rect(c, '#a86a3a', 116, 230, 6, 16); rect(c, '#a86a3a', 172, 230, 6, 16); rect(c, '#a86a3a', 112, 206, 70, 6);
    } else if (id === 'forecast') {
      rect(c, '#6a5a4a', 18, 262, 184, 40);
      /* a television showing a weather map, with sun and rain on it */
      rect(c, '#2a2a30', 30, 90, 160, 120); rect(c, '#7ab8e0', 38, 98, 144, 104);
      c.fillStyle = '#8ac06a'; poly(c, [[50, 120], [90, 110], [140, 114], [172, 128], [168, 170], [130, 190], [96, 186], [60, 172], [46, 146]]);
      sun(c, 82, 138, 9);
      c.fillStyle = WHITE; ell(c, 140, 150, 18, 10); ell(c, 128, 154, 12, 8);
      nib(c, '#3a6ac8', 2.4); sline(c, 130, 166, 126, 176); sline(c, 142, 166, 138, 176);
      nib(c, '#2a2a30', 5); sline(c, 90, 210, 80, 240); sline(c, 130, 210, 140, 240);
    } else if (id === 'coldest') {
      /* atoms frozen still, in the dark */
      for (i = 0; i < 12; i++) {
        var ax = 44 + (i % 4) * 44, ay = 100 + Math.floor(i / 4) * 64;
        c.fillStyle = '#8ab8f0'; circ(c, ax, ay, 12); c.fillStyle = '#d8ecff'; circ(c, ax - 4, ay - 4, 4);
      }
      for (i = 0; i < 8; i++) flake(c, 30 + (i * 47) % 160, 70 + (i * 61) % 220, 5);
    } else if (id === 'melt') {
      rect(c, '#c8ccd8', 18, 250, 184, 52);
      c.fillStyle = '#7ab4e8'; ell(c, X, 252, 70, 12);
      c.fillStyle = 'rgba(220,240,255,0.95)'; poly(c, [[70, 244], [72, 170], [148, 166], [152, 242]]);
      nib(c, '#7aa8d0', 3); c.beginPath(); c.moveTo(70, 244); c.lineTo(72, 170); c.lineTo(148, 166); c.lineTo(152, 242); c.stroke();
      c.fillStyle = '#7ab4e8'; for (i = 0; i < 3; i++) { var dx = 84 + i * 26; poly(c, [[dx, 242], [dx - 5, 252], [dx + 5, 252]]); circ(c, dx, 254, 5); }
      c.fillStyle = WHITE; poly(c, [[84, 180], [104, 178], [84, 206]]);
    } else if (id === 'bulb') {
      /* an old bulb glowing warm orange */
      for (i = 4; i >= 1; i--) { c.globalAlpha = 0.12; c.fillStyle = '#ffb04a'; circ(c, X, 150, 30 + i * 18); }
      c.globalAlpha = 1; c.fillStyle = '#ffd890'; circ(c, X, 150, 40);
      rect(c, '#a8a8b0', X - 18, 188, 36, 34); nib(c, '#6a6a74', 3); for (i = 0; i < 4; i++) sline(c, X - 18, 194 + i * 8, X + 18, 194 + i * 8);
      nib(c, '#c86a1a', 3); c.beginPath(); c.moveTo(X - 12, 170); c.lineTo(X - 8, 140); c.lineTo(X - 2, 156); c.lineTo(X + 4, 140); c.lineTo(X + 10, 156); c.lineTo(X + 12, 170); c.stroke();
    } else {
      /* a degree sign, crossed out */
      therm(c, 60, 100, 120, 0.5);
      nib(c, INK, 8); c.beginPath(); c.arc(140, 150, 26, 0, TAU); c.stroke();
      nib(c, RED, 8); sline(c, 104, 194, 176, 106);
    }
    c.restore();
  }

  /* ---------- the board on the right ---------- */
  var BG = '#222a3a';
  var IX = { c: 252, f: 308, k: 364 }, IY = 86;
  var TOP = 150, BOT = 244;
  /* the height on the board's thermometers for a temperature in Celsius:
     absolute zero at the bottom and a little past boiling at the top, with
     the long way down from -40 to absolute zero squeezed into the lowest
     fifth, so freezing and boiling stand well apart */
  function yOf(t) {
    var f = t < -40 ? 0.2 * (t + 273.15) / 233.15 : 0.2 + 0.8 * (t + 40) / 165;
    return BOT - clamp(f, 0, 1) * (BOT - TOP);
  }
  var MARK = { c: ['0', '100'], f: ['32', '212'], k: ['273', '373'] };
  function tube(c, x, f, col) {
    rect(c, '#f4f6ff', x - 6, TOP, 12, BOT - TOP); circ(c, x, BOT + 7, 11);
    c.fillStyle = col; circ(c, x, BOT + 7, 7);
    if (f !== null) rect(c, col, x - 3, f, 6, BOT - f + 4);
  }
  function sign(c, k, x, y) {
    c.fillStyle = '#141a26'; circ(c, x, y, 12);
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(k.toUpperCase(), x, y + 1);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-tempscales', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#141a26'; e2.fillRect(218, 136, 180, 136);
      KINDS.forEach(function (K) { tube(e2, IX[K.id], null, '#c84a3a'); });
      /* water's freezing and boiling points, at the same heights on all three */
      e2.strokeStyle = 'rgba(160,200,255,0.55)'; e2.lineWidth = 1.5; e2.setLineDash([4, 4]);
      [0, 100].forEach(function (t2) { var y = yOf(t2); e2.beginPath(); e2.moveTo(224, y); e2.lineTo(392, y); e2.stroke(); });
      e2.setLineDash([]);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.5, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 16, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    var x = IX[k], yT = yOf(C.t), y = BOT - (BOT - yT) * g;
    nib(c, GOLD, 3); c.strokeRect(x - 8, TOP - 2, 16, BOT - TOP + 2);
    tube(c, x, y, '#e8503a');
    if (C.t > 120 && g > 0.95) { c.fillStyle = GOLD; poly(c, [[x, TOP - 14], [x - 7, TOP - 4], [x + 7, TOP - 4]]); }
    /* that scale's numbers for freezing and boiling, beside its tube */
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textBaseline = 'middle'; c.textAlign = x > 330 ? 'right' : 'left';
    var tx = x > 330 ? x - 12 : x + 12;
    c.fillStyle = '#bfe0ff'; c.fillText(MARK[k][0], tx, yOf(0)); c.fillText(MARK[k][1], tx, yOf(100));
    c.textAlign = 'center';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 282);
    c.fillStyle = '#eef2ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { c: 'water freezes at 0', f: 'water freezes at 32', k: 'starts at absolute zero' };

  /* the key at the side: the three letters */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which scale?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SET = GG.TempScales = GG.dr.kit('tempscales', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'tempscales', pre: 'ts', per: PER_DAY, order: order, qs: QS, facts: GG.TEMP_SCALE_FACTS, next: 'nextCard',
    intro: 'Temperature has three scales. On the Celsius scale water freezes at 0 and boils at 100. On the Fahrenheit scale it freezes at 32 and boils at 212. The Kelvin scale starts at absolute zero, the coldest there can be.',
    q: 'Which scale is the number on: Celsius, Fahrenheit or Kelvin?',
    run: 'Watch the thermometer\u2026', more: 'And a question about temperature:',
    at: 'the thermometer board'
  });
  GG.tableBase(SET, { label: ['THERMOMETERS', 'thermometer board'], prompt: ['Tap to find out about the three temperature scales', 'Tap to look at today\u2019s thermometer cards'], spot: [205, 1180, -300, 11, true, 2], key: 'tempscales', pre: 'ts', hint: 'Near here there is a thermometer board. Is each temperature on the Celsius, the Fahrenheit or the Kelvin scale?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a thermometer on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#222a3a'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#f4f6ff'; c.fillRect(-3, -43, 6, 20); c.fillStyle = '#e8503a'; circ(c, 0, -22, 4); c.fillRect(-1.5, -34, 3, 12);
    }], draw: ['ts-stage', GG.dr.scene(SET, 'screen-tempscales', BG, '#eef2ff', '#f6f8ff', '#eef2ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
