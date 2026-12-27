/* Guin's Garden - v1.321: Thousand, million, billion or trillion?

   A big numbers board: on the left of the card, a picture of something
   counted or measured in a really big number, like the seconds in a day,
   the miles to the Sun, the stars in our galaxy or the cells in her body,
   with the number written out in digits; on the right, four windows, one
   for each size of number, each a 1 followed by its groups of three
   zeros, where the card's one lights up in gold, a group at a time. Each
   day three cards come up, one at a time, out of twelve, and she reads
   the number and says how big it is: thousands, millions, billions or
   trillions. The place value board goes up to the hundreds, so this
   goes on a long way from there.
   Every fact was checked (December 2026):
   - Cleveland Clinic, "Facts about the heart": "Your heart beats about
     100,000 times per day."
   - NASA Glenn Research Center, "How fast is the speed of light?": "Light
     travels at a constant, finite speed of 186,000 mi/sec."
   - NASA Science, "Sun: facts": "The Sun is about 93 million miles (150
     million kilometers) from Earth"; "it would take 1.3 million Earths to
     fill the Sun's volume"; "A light-year is the distance light travels
     in one year, which equals about 6 trillion miles".
   - NASA Imagine the Universe, "The Milky Way galaxy": "the Milky Way is
     made up of approximately 100 billion stars".
   - United Nations Population Division, "Day of Eight Billion": "On 15
     November 2022, the world's population is projected to reach 8
     billion people".
   - NASA Science, "Earth: facts": Earth formed "about 4.5 billion years
     ago".
   - Sender, Fuchs and Milo (2016), "Revised estimates for the number of
     human and bacteria cells in the body" (US National Library of
     Medicine, PMC4991899): "about 30 trillion human cells".
   - Yale News, "Seeing the forest and the trees, all 3 trillion of them"
     (2 September 2015): "3.04 trillion trees", "roughly 422 trees per
     person".
   - 86,400 seconds in a day and 31,536,000 in 365 days are worked out:
     60 x 60 x 24 and 86,400 x 365.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.bignumbers = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(16,24,44,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7485;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'thou', name: 'Thousand', short: 'Thousand', secret: 'Three zeros' },
    { id: 'mill', name: 'Million', short: 'Million', secret: 'Six zeros' },
    { id: 'bill', name: 'Billion', short: 'Billion', secret: 'Nine zeros' },
    { id: 'trill', name: 'Trillion', short: 'Trillion', secret: 'Twelve zeros' }
  ];
  var ZEROS = { thou: 1, mill: 2, bill: 3, trill: 4 };
  var CARDS = [
    { id: 'day', k: 'thou', name: 'Seconds in a day', ask: 'There are 86,400 seconds in one day.',
      says: 'Thousand! 86,400 is eighty-six thousand, four hundred.' },
    { id: 'heart', k: 'thou', name: 'A busy heart', ask: 'Your heart beats about 100,000 times every day.',
      says: 'Thousand! 100,000 is one hundred thousand.' },
    { id: 'light', k: 'thou', name: 'Light in a second', ask: 'Light travels about 186,000 miles in just one second.',
      says: 'Thousand! 186,000 is one hundred and eighty-six thousand.' },
    { id: 'sun', k: 'mill', name: 'Away to the Sun', ask: 'The Sun is about 93,000,000 miles away from Earth.',
      says: 'Million! 93,000,000 is ninety-three million.' },
    { id: 'fill', k: 'mill', name: 'Earths in the Sun', ask: 'It would take about 1,300,000 Earths to fill up the Sun.',
      says: 'Million! 1,300,000 is one million, three hundred thousand.' },
    { id: 'year', k: 'mill', name: 'Seconds in a year', ask: 'A year of 365 days has 31,536,000 seconds in it.',
      says: 'Million! That is about thirty-one and a half million seconds.' },
    { id: 'stars', k: 'bill', name: 'Stars in our galaxy', ask: 'Our galaxy, the Milky Way, is made of about 100,000,000,000 stars.',
      says: 'Billion! 100,000,000,000 is one hundred billion.' },
    { id: 'people', k: 'bill', name: 'People on Earth', ask: 'In November 2022, the number of people on Earth reached 8,000,000,000.',
      says: 'Billion! 8,000,000,000 is eight billion.' },
    { id: 'age', k: 'bill', name: 'Earth\u2019s age', ask: 'Earth formed about 4,500,000,000 years ago.',
      says: 'Billion! 4,500,000,000 is four and a half billion.' },
    { id: 'cells', k: 'trill', name: 'Cells in your body', ask: 'Your body is made of about 30,000,000,000,000 cells.',
      says: 'Trillion! 30,000,000,000,000 is thirty trillion.' },
    { id: 'trees', k: 'trill', name: 'Trees on our planet', ask: 'A count in 2015 found about 3,000,000,000,000 trees on Earth.',
      says: 'Trillion! 3,000,000,000,000 is three trillion.' },
    { id: 'lyear', k: 'trill', name: 'A light-year', ask: 'In one year, light travels about 6,000,000,000,000 miles.',
      says: 'Trillion! 6,000,000,000,000 is six trillion.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'zeros', q: 'How many zeros are there in one million?',
      opts: ['Six', 'Three', 'Nine'], right: 0,
      why: 'One million is written 1,000,000: a one and six zeros.' },
    { id: 'thousands', q: 'How many thousands make one million?',
      opts: ['One thousand', 'Ten', 'One hundred'], right: 0,
      why: 'A thousand thousands make a million: 1,000 \u00d7 1,000 = 1,000,000.' },
    { id: 'biggest', q: 'Which of these numbers is the biggest?',
      opts: ['One trillion', 'One billion', 'One million'], right: 0,
      why: 'A trillion is a thousand billions, and a billion is a thousand millions.' },
    { id: 'sun', q: 'About how far away from Earth is the Sun?',
      opts: ['93 million miles', '93 miles', '93 thousand miles'], right: 0,
      why: 'The Sun is about 93 million miles from Earth.' },
    { id: 'stars', q: 'About how many stars make up the Milky Way?',
      opts: ['100 billion', '100', '100 thousand'], right: 0,
      why: 'Our best guess is that the Milky Way is made of about 100 billion stars.' },
    { id: 'cells', q: 'About how many cells make up your body?',
      opts: ['30 trillion', '30 million', '30 thousand'], right: 0,
      why: 'Scientists worked out that a body has about 30 trillion cells.' },
    { id: 'day', q: 'How many seconds are there in one day?',
      opts: ['86,400', '1,440', '365'], right: 0,
      why: '60 seconds \u00d7 60 minutes \u00d7 24 hours makes 86,400 seconds in a day.' },
    { id: 'people', q: 'In which year did the number of people on Earth reach 8 billion?',
      opts: ['In 2022', 'In 1492', 'In 1900'], right: 0,
      why: 'The United Nations marked 15 November 2022 as the day it reached 8 billion.' }
  ];
  GG.BIGNUMBERS_FACTS = [
    'A thousand is written 1,000, a million 1,000,000, a billion 1,000,000,000 and a trillion 1,000,000,000,000. Each is a thousand times the one before.',
    'There are 86,400 seconds in a day, and 31,536,000 in a year of 365 days.',
    'Your heart beats about 100,000 times a day.',
    'Light travels about 186,000 miles in a second, and about 6 trillion miles in a year. That distance is called a light-year.',
    'The Sun is about 93 million miles from Earth, and it would take about 1.3 million Earths to fill it up.',
    'Our galaxy, the Milky Way, is made of about 100 billion stars.',
    'Earth formed about 4.5 billion years ago.',
    'The United Nations marked 15 November 2022 as the day the number of people on Earth reached 8 billion.',
    'Your body is made of about 30 trillion cells.',
    'A count in 2015 found about 3 trillion trees on Earth, roughly 422 for every person.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1c2440';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function hash(i, k) { var h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); }
  /* the number itself, on a pale strip so it can always be read */
  function figure(c, txt, y, bg, fg) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = Math.min(176, c.measureText(txt).width + 16);
    c.fillStyle = bg || 'rgba(255,255,255,0.9)'; c.fillRect(110 - w / 2, y - 12, w, 24);
    c.fillStyle = fg || INK; c.fillText(txt, 110, y);
  }
  function earth(c, x, y, r) {
    c.fillStyle = '#3a7ad0'; circ(c, x, y, r);
    if (r < 3) return;
    c.fillStyle = '#5ab04a'; ell(c, x - r * 0.3, y - r * 0.2, r * 0.4, r * 0.3); ell(c, x + r * 0.35, y + r * 0.3, r * 0.3, r * 0.25);
  }
  function sun(c, x, y, r) {
    c.fillStyle = '#ffb02a'; circ(c, x, y, r * 1.12);
    c.fillStyle = '#ffd84a'; circ(c, x, y, r);
  }
  function heart(c, x, y, s, col) {
    c.fillStyle = col;
    c.beginPath(); c.moveTo(x, y + s * 0.9);
    c.bezierCurveTo(x - s * 1.4, y, x - s * 0.9, y - s * 1.1, x, y - s * 0.45);
    c.bezierCurveTo(x + s * 0.9, y - s * 1.1, x + s * 1.4, y, x, y + s * 0.9);
    c.fill();
  }
  function tree(c, x, y, h) {
    c.fillStyle = '#6a4428'; c.fillRect(x - h * 0.06, y - h * 0.35, h * 0.12, h * 0.35);
    c.fillStyle = '#2f8a3e'; circ(c, x, y - h * 0.6, h * 0.32);
    c.fillStyle = '#3fa04e'; circ(c, x - h * 0.12, y - h * 0.7, h * 0.18);
  }
  function person(c, x, y, s, col) {
    c.fillStyle = col; circ(c, x, y - 7 * s, 3 * s);
    c.beginPath(); c.ellipse(x, y + 1 * s, 4 * s, 5.5 * s, 0, Math.PI, TAU); c.fill(); c.fillRect(x - 4 * s, y + 1 * s - 0.5, 8 * s, 2 * s);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { day: '#cfe6f6', heart: '#f8e0e4', light: '#121a30', sun: '#0e1630', fill: '#0e1630', year: '#eef0e2', stars: '#0a0e22', people: '#d8ecf8', age: '#120e1e', cells: '#f4e8f0', trees: '#d4ecd0', lyear: '#0a0e22' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y, a;
    if (id === 'day') {
      /* a clock face with a day's worth of sun and moon around it */
      sun(c, 50, 86, 16); c.fillStyle = '#f4f6fa'; circ(c, 172, 88, 13); c.fillStyle = '#cfe6f6'; circ(c, 178, 84, 11);
      c.fillStyle = '#fffaf0'; circ(c, 110, 170, 62); nib(c, '#3a4a6a', 4); c.beginPath(); c.arc(110, 170, 62, 0, TAU); c.stroke();
      nib(c, '#3a4a6a', 3); for (i = 0; i < 12; i++) { a = i * TAU / 12; sline(c, 110 + Math.cos(a) * 52, 170 + Math.sin(a) * 52, 110 + Math.cos(a) * 58, 170 + Math.sin(a) * 58); }
      nib(c, '#1c2440', 5); sline(c, 110, 170, 110, 132); sline(c, 110, 170, 136, 182);
      nib(c, '#d0402a', 2); sline(c, 110, 170, 82, 128);
      figure(c, '86,400 seconds', 270);
    } else if (id === 'heart') {
      /* a big red heart, and the line a heartbeat makes */
      heart(c, 110, 150, 52, '#d83a4a');
      c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, 86, 128, 12, 8);
      nib(c, '#a02030', 3); c.beginPath(); c.moveTo(26, 226); c.lineTo(70, 226); c.lineTo(80, 206); c.lineTo(92, 246); c.lineTo(104, 214); c.lineTo(112, 226); c.lineTo(194, 226); c.stroke();
      figure(c, '100,000 beats a day', 274);
    } else if (id === 'light') {
      /* a beam of light streaking from a lamp across the dark */
      c.fillStyle = '#f4d040'; poly(c, [40, 150, 200, 110, 200, 190]);
      c.fillStyle = 'rgba(255,246,200,0.8)'; poly(c, [40, 150, 200, 132, 200, 168]);
      c.fillStyle = '#5a6a8a'; c.fillRect(20, 136, 26, 28); c.fillStyle = '#8a9ab8'; c.fillRect(44, 140, 6, 20);
      c.fillStyle = '#fffbe0'; for (i = 0; i < 12; i++) circ(c, 26 + hash(i, 5) * 170, 70 + hash(i, 6) * 30, 1.2);
      figure(c, '186,000 miles a second', 252, 'rgba(255,255,255,0.92)');
    } else if (id === 'sun') {
      /* the Sun at one end and the little Earth far off at the other */
      sun(c, 60, 140, 44);
      earth(c, 176, 214, 7);
      nib(c, '#ffffff', 2); if (c.setLineDash) c.setLineDash([5, 6]); sline(c, 96, 168, 168, 210); if (c.setLineDash) c.setLineDash([]);
      c.fillStyle = '#ffffff'; for (i = 0; i < 14; i++) circ(c, 26 + hash(i, 7) * 170, 60 + hash(i, 8) * 240, 1);
      figure(c, '93,000,000 miles', 272);
    } else if (id === 'fill') {
      /* the Sun, packed full of tiny blue Earths */
      sun(c, 110, 160, 78);
      c.save(); c.beginPath(); c.arc(110, 160, 74, 0, TAU); c.clip();
      for (y = 92; y < 232; y += 9) for (x = 36 + ((y / 9) % 2) * 4.5; x < 186; x += 9) { c.fillStyle = '#3a7ad0'; circ(c, x, y, 3.2); }
      c.restore();
      earth(c, 186, 80, 7);
      figure(c, '1,300,000 Earths', 272);
    } else if (id === 'year') {
      /* a calendar page, every day of the year a little square */
      c.fillStyle = '#ffffff'; c.fillRect(28, 66, 164, 176); c.fillStyle = '#c84a3a'; c.fillRect(28, 66, 164, 18);
      for (i = 0; i < 365; i++) { x = 32 + (i % 21) * 7.6; y = 90 + Math.floor(i / 21) * 8.4; c.fillStyle = i % 7 === 6 ? '#e8a090' : '#b8c4d8'; c.fillRect(x, y, 6, 6.6); }
      figure(c, '31,536,000 seconds', 272);
    } else if (id === 'stars') {
      /* a spiral galaxy, swirling with stars */
      for (i = 0; i < 520; i++) {
        var arm = i % 2, tt = hash(i, 9) * 3.4, rr = 8 + tt * 24, an = tt * 1.9 + arm * Math.PI + (hash(i, 10) - 0.5) * 0.6;
        c.fillStyle = hash(i, 11) < 0.2 ? '#ffd8a0' : '#dce8ff'; circ(c, 110 + Math.cos(an) * rr, 160 + Math.sin(an) * rr * 0.62, hash(i, 12) < 0.1 ? 1.6 : 0.9);
      }
      c.fillStyle = 'rgba(255,240,200,0.85)'; ell(c, 110, 160, 16, 10);
      figure(c, '100,000,000,000 stars', 272);
    } else if (id === 'people') {
      /* the round Earth, with people standing all over the top of it */
      earth(c, 110, 290, 120);
      var cols = ['#d84a4a', '#3a6ad0', '#f0a020', '#6a4ab0', '#2a9a5a', '#e070a0'];
      for (i = 0; i < 40; i++) { a = -Math.PI / 2 + (i / 39 - 0.5) * 1.9; person(c, 110 + Math.cos(a) * 128, 290 + Math.sin(a) * 128, 1, cols[i % 6]); }
      for (i = 0; i < 26; i++) { a = -Math.PI / 2 + (i / 25 - 0.5) * 1.6; person(c, 110 + Math.cos(a) * 146, 290 + Math.sin(a) * 146, 0.9, cols[(i + 3) % 6]); }
      figure(c, '8,000,000,000 people', 84);
    } else if (id === 'age') {
      /* the young Earth, glowing hot, beside the Earth today */
      c.fillStyle = '#c83a1a'; circ(c, 66, 140, 36); c.fillStyle = '#f08a2a'; for (i = 0; i < 9; i++) ell(c, 66 + (hash(i, 13) - 0.5) * 50, 140 + (hash(i, 14) - 0.5) * 50, 7, 4);
      nib(c, '#ffffff', 3); sline(c, 110, 140, 140, 140); c.fillStyle = '#ffffff'; poly(c, [146, 140, 136, 133, 136, 147]);
      earth(c, 172, 140, 24);
      c.fillStyle = '#ffffff'; for (i = 0; i < 12; i++) circ(c, 26 + hash(i, 15) * 170, 64 + hash(i, 16) * 40, 1);
      figure(c, '4,500,000,000 years', 252);
    } else if (id === 'cells') {
      /* a magnifying glass over a hand, showing the tiny cells it is made of */
      c.fillStyle = '#f0c8a8'; poly(c, [40, 302, 56, 190, 72, 186, 74, 240, 84, 150, 100, 150, 100, 230, 110, 140, 126, 142, 124, 232, 136, 156, 150, 160, 146, 302]);
      c.save(); c.beginPath(); c.arc(126, 150, 46, 0, TAU); c.clip();
      c.fillStyle = '#f4d0e0'; c.fillRect(80, 104, 92, 92);
      for (y = 104; y < 200; y += 15) for (x = 80 + ((y / 15) % 2) * 7; x < 176; x += 15) { c.fillStyle = '#e8a8c4'; ell(c, x, y, 6.5, 6); c.fillStyle = '#9a4a7a'; circ(c, x + 1, y, 2); }
      c.restore();
      nib(c, '#5a4030', 6); c.beginPath(); c.arc(126, 150, 46, 0, TAU); c.stroke(); sline(c, 158, 184, 188, 220);
      figure(c, '30,000,000,000,000 cells', 272);
    } else if (id === 'trees') {
      /* a whole hillside of trees, too many to count */
      c.fillStyle = '#a8d4f0'; c.fillRect(18, 54, 184, 70);
      c.fillStyle = '#7ab85a'; poly(c, [18, 140, 70, 110, 130, 126, 202, 104, 202, 302, 18, 302]);
      for (y = 140; y < 250; y += 18) for (x = 24 + ((y / 18) % 2) * 10; x < 200; x += 20) tree(c, x + hash(x, y) * 6, y + hash(y, x) * 6, 26);
      figure(c, '3,000,000,000,000 trees', 274);
    } else if (id === 'lyear') {
      /* light setting off from a star and racing a whole year */
      c.fillStyle = '#ffffff'; for (i = 0; i < 30; i++) circ(c, 26 + hash(i, 17) * 170, 60 + hash(i, 18) * 240, hash(i, 19) < 0.2 ? 1.5 : 0.8);
      sun(c, 40, 150, 18);
      c.fillStyle = 'rgba(255,240,170,0.75)'; poly(c, [58, 146, 196, 140, 196, 160, 58, 154]);
      c.fillStyle = '#ffffff'; c.fillRect(132, 176, 60, 50); c.fillStyle = '#c84a3a'; c.fillRect(132, 176, 60, 12);
      c.fillStyle = INK; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1 year', 162, 208);
      figure(c, '6,000,000,000,000 miles', 268);
    }
    c.restore();
  }

  /* ---------- the board on the right: a 1 and its groups of three zeros ---------- */
  var BG = '#141e34';
  var IX = { thou: 238, mill: 284, bill: 330, trill: 376 }, IY = 86;
  var WX = { thou: 222, mill: 310, bill: 222, trill: 310 }, WY = { thou: 140, mill: 140, bill: 206, trill: 206 }, WW = 84, WH = 62;
  /* a window: the 1 at the left, then up to four tiles of 000, two to a
     row; when lit, the tiles come in one at a time */
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = '#eef2fa'; c.fillRect(x, y, WW, WH);
    var n = ZEROS[k], show = lit ? Math.min(n, Math.floor(t * 1.6) + 1) : n;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = lit ? '#b07a00' : INK; c.fillText('1', x + 7, y + WH / 2);
    for (var i = 0; i < n; i++) {
      var tx = x + 13 + (i % 2) * 36, ty = y + (n > 2 ? 8 + Math.floor(i / 2) * 25 : 20);
      if (i >= show) { c.strokeStyle = '#b8c0d0'; c.lineWidth = 1; c.strokeRect(tx + 0.5, ty + 0.5, 33, 20); continue; }
      c.fillStyle = lit ? GOLD : '#c8d2e6'; c.fillRect(tx, ty, 34, 21);
      c.fillStyle = INK; c.fillText('000', tx + 17, ty + 11);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-bignumbers', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef2fa'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { thou: 'three zeros', mill: 'six zeros', bill: 'nine zeros', trill: 'twelve zeros' };

  /* the key at the side: how many zeros each has */
  function sign(c, k, x, y) {
    c.fillStyle = '#eef2fa'; circ(c, x, y, 15);
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = INK; c.fillText(String(ZEROS[k] * 3), x, y + 1);
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.BigNumbers = GG.dr.kit('bignumbers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'bignumbers', pre: 'bq', per: PER_DAY, order: order, qs: QS, facts: GG.BIGNUMBERS_FACTS, next: 'nextCard',
    intro: 'Some things are so many, or so far, that the number needs a lot of zeros: a thousand has three, a million six, a billion nine and a trillion twelve.',
    q: 'How big is the number on the card?',
    run: 'Count the zeros\u2026', more: 'And a question about big numbers:',
    at: 'the big numbers board'
  });
  GG.tableBase(SET, { label: ['BIG NUMBERS', 'big numbers board'], prompt: ['Tap to look at really big numbers', 'Tap to look at today\u2019s big numbers cards'], spot: [248, -1180, -300, 13, true, 2], key: 'bignumbers', pre: 'bq', hint: 'Near here there is a big numbers board. Is each number in the thousands, millions, billions or trillions?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a 1 and three zeros. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#eef2fa'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.fillRect(-16, -40, 32, 18);
      c.fillStyle = INK; c.fillRect(-12, -36, 2, 10); for (var i = 0; i < 3; i++) { c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.ellipse(-3 + i * 7, -31, 2.4, 4, 0, 0, TAU); c.stroke(); }
    }], draw: ['bq-stage', GG.dr.scene(SET, 'screen-bignumbers', BG, '#eef2fa', '#f6f8fc', '#eef2fa', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
