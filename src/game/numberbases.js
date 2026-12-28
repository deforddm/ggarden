/* Guin's Garden - v1.358: Base 2, base 10, base 12 or base 60?

   A number bases board: on the left of the card, a picture about one of
   four ways of counting: base 2 (binary, with only 0 and 1), base 10
   (decimal, the way we count every day), base 12 (in dozens) or base 60
   (in sixties, as we still tell the time); on the right, four little
   windows, where the card's one lights up in gold and comes to life. Each
   day three cards come up, one at a time, out of twelve, and she says
   which it is. The numbers boards have place value, Roman numerals and old
   ways of writing numbers, but none sorts the bases we count in.
   Checked (December 2026):
   - Wikipedia, "Binary number": a way of writing numbers with only two
     symbols, usually 0 and 1; used by almost all modern computers, as two
     states are easy to build into electronic circuits; Gottfried Leibniz is
     credited with inventing the modern binary system; 2 is 10, 3 is 11, 4
     is 100 and 5 is 101; each digit is called a bit, or binary digit.
   - Wikipedia, "Decimal": a numeral system with ten as its base, also
     called base ten, possibly because there are ten fingers on two hands
     and people started counting on their fingers; its digits are 0 to 9;
     the most common decimal system is the Hindu-Arabic numeral system,
     where what each digit is worth depends on its place in the numeral.
   - Wikipedia, "Duodecimal": a positional numeral system with twelve as
     its base; twelve is the smallest number with four factors besides 1
     and itself (2, 3, 4 and 6); twelve is a dozen, and 144 a gross; there
     are 12 inches in an imperial foot and twelve months in a year; using
     the thumb as a pointer, it is possible to count to 12 by touching
     each finger bone.
   - Scientific American, "Why is a minute divided into 60 seconds...?":
     the Babylonians used the sexagesimal (base 60) system they inherited
     from the Sumerians, who developed it around 2000 B.C.; 60 is the
     smallest number divisible by the first six counting numbers, and it
     is also divisible by 10, 12, 15, 20 and 30; it is still used to
     measure angles, geographic coordinates and time; the Egyptians'
     sundials divided the time from sunrise to sunset into 12 parts, which
     may come from counting the finger joints (three on each of four
     fingers) with the thumb.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.numberbases = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(38,32,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8595;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'b2', name: 'Base 2', short: 'Base 2', secret: 'Only 0 and 1' },
    { id: 'b10', name: 'Base 10', short: 'Base 10', secret: 'Ten fingers' },
    { id: 'b12', name: 'Base 12', short: 'Base 12', secret: 'Counting in dozens' },
    { id: 'b60', name: 'Base 60', short: 'Base 60', secret: 'From old Babylon' }
  ];
  var CARDS = [
    { id: 'two', k: 'b2', name: 'Just two digits', ask: 'A way of writing every number with only two digits, 0 and 1.',
      says: 'Base 2! It is called binary.' },
    { id: 'computers', k: 'b2', name: 'Inside computers', ask: 'Almost all computers keep their numbers this way, because a circuit can easily be on or off.',
      says: 'Base 2! Each 0 or 1 is called a bit, short for binary digit.' },
    { id: 'tenistwo', k: 'b2', name: 'Two is written 10', ask: 'Counting this way, 2 is written 10, 3 is 11 and 4 is 100.',
      says: 'Base 2! Each place is worth twice the place on its right.' },
    { id: 'fingers', k: 'b10', name: 'On your fingers', ask: 'The way we count every day, perhaps because people first counted on the fingers of their two hands.',
      says: 'Base 10! It is also called decimal.' },
    { id: 'digits', k: 'b10', name: 'Zero to nine', ask: 'It uses the digits 0, 1, 2, 3, 4, 5, 6, 7, 8 and 9, and after 9 a new place starts.',
      says: 'Base 10! After 9 comes 10: one ten and no ones.' },
    { id: 'place', k: 'b10', name: 'Where it stands', ask: 'A 3 can mean three, thirty or three hundred, by where it stands in the number.',
      says: 'Base 10! Each place is worth ten times the place on its right.' },
    { id: 'dozen', k: 'b12', name: 'A dozen and a gross', ask: 'Twelve is called a dozen, and twelve dozen, which is 144, is called a gross.',
      says: 'Base 12! It is called duodecimal, or dozenal.' },
    { id: 'joints', k: 'b12', name: 'Thumb on the joints', ask: 'Touch each finger joint with your thumb, three on each of four fingers, and you can count to 12 on one hand.',
      says: 'Base 12! Long ago the Egyptians split their daytime into twelve parts.' },
    { id: 'factors', k: 'b12', name: 'Easy to share', ask: 'This number can be shared out equally in twos, threes, fours or sixes.',
      says: 'Base 12! It is the smallest number that 2, 3, 4 and 6 all go into.' },
    { id: 'minute', k: 'b60', name: 'Seconds and minutes', ask: 'There are 60 seconds in a minute, and 60 minutes in an hour.',
      says: 'Base 60! The Babylonians counted in sixties, and we still tell the time that way.' },
    { id: 'map', k: 'b60', name: 'Degrees on a map', ask: 'A place on a map can be given in degrees, minutes and seconds, with 60 minutes in every degree.',
      says: 'Base 60! We still use it for angles and map positions too.' },
    { id: 'shares', k: 'b60', name: 'Shared many ways', ask: 'This number can be shared equally by 1, 2, 3, 4, 5 and 6, and by 10, 12, 15, 20 and 30 too.',
      says: 'Base 60! It is the smallest number that 1 to 6 all go into.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'two', q: 'In binary, how is the number 2 written?',
      opts: ['10', '2', '11'], right: 0,
      why: 'Binary has only 0 and 1, so 2 is written 10: one two and no ones.' },
    { id: 'digits', q: 'How many digits does base 10 use?',
      opts: ['Ten', 'Two', 'Sixty'], right: 0,
      why: 'It uses ten digits, 0 to 9.' },
    { id: 'gross', q: 'What is twelve dozen called?',
      opts: ['A gross', 'A score', 'A ton'], right: 0,
      why: 'Twelve dozen, which is 144, is called a gross.' },
    { id: 'sumer', q: 'Who first worked out counting in sixties?',
      opts: ['The Sumerians', 'The Vikings', 'The Maya'], right: 0,
      why: 'The Sumerians worked it out around 2000 BC, and the Babylonians learnt it from them.' },
    { id: 'bit', q: 'What is a bit?',
      opts: ['One binary digit, a 0 or a 1', 'A small coin', 'A kind of clock'], right: 0,
      why: 'Bit is short for binary digit.' },
    { id: 'tens', q: 'Why might we count in tens?',
      opts: ['We have ten fingers', 'A week has ten days', 'The Moon has ten sides'], right: 0,
      why: 'People may have started counting on the ten fingers of their two hands.' },
    { id: 'today', q: 'Where do we still count in sixties today?',
      opts: ['In telling the time', 'In counting money', 'In spelling words'], right: 0,
      why: 'Seconds, minutes and hours go in sixties. So do angles and map positions.' },
    { id: 'first6', q: 'Which is the smallest number that 1, 2, 3, 4, 5 and 6 all go into?',
      opts: ['60', '12', '10'], right: 0,
      why: 'Sixty is the smallest number the first six counting numbers all go into.' }
  ];
  GG.NUMBERBASES_FACTS = [
    'Binary, or base 2, writes every number with just two digits, 0 and 1. In binary, 2 is 10, 3 is 11 and 4 is 100.',
    'Almost all computers use binary, because a circuit can easily be made to be on or off. Each 0 or 1 is called a bit, short for binary digit.',
    'Gottfried Leibniz is credited with inventing the modern binary system.',
    'Decimal, or base 10, uses ten digits, 0 to 9. People may have started counting in tens on the fingers of their two hands.',
    'In base 10 a digit is worth more or less by where it stands: a 3 can mean three, thirty or three hundred.',
    'Twelve is a dozen, and twelve dozen, 144, is a gross. Twelve is the smallest number that 2, 3, 4 and 6 all go into.',
    'You can count to 12 on one hand, by touching the three joints of each of your four fingers with your thumb.',
    'The Babylonians counted in sixties. They learnt it from the Sumerians, who worked it out around 2000 BC.',
    'We still use sixties for time, angles and map positions: 60 seconds make a minute, and 60 minutes make an hour.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#26203a';
  var PAPER = '#f6f0e0', PAPER2 = '#e8dcc4', SKIN = '#f0c8a0', SKIN2 = '#d8a478', LAMP = '#ffe070', DIM = '#5a5e6a', CLAY = '#c89a64', CLAY2 = '#a87848';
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
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  /* a light: on or off */
  function lamp(c, x, y, r, on) {
    if (on) { c.fillStyle = 'rgba(255,224,112,0.35)'; circ(c, x, y, r * 1.6); }
    c.fillStyle = on ? LAMP : DIM; circ(c, x, y, r);
    c.fillStyle = on ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.18)'; circ(c, x - r * 0.3, y - r * 0.3, r * 0.3);
  }
  /* an open hand, palm towards us, fingers up: x, y the bottom of the palm;
     n how many fingers are up (0 to 5, thumb last); flip for a left hand */
  function hand(c, x, y, s, n, flip, joints) {
    var f = flip ? -1 : 1, i;
    c.fillStyle = SKIN; rr(c, x - 15 * s, y - 30 * s, 30 * s, 30 * s, 8 * s);
    var FX = [-11, -4, 3, 10], FH = [30, 36, 34, 26];
    for (i = 0; i < 4; i++) {
      var up = n == null || i < n, fx = x + f * FX[i] * s - 3 * s, h = up ? FH[i] * s : 9 * s;
      c.fillStyle = SKIN; rr(c, fx, y - 30 * s - h + 3 * s, 6 * s, h, 3 * s);
      if (joints && up) { c.fillStyle = SKIN2; for (var j = 1; j <= 3; j++) ell(c, fx + 3 * s, y - 30 * s - h + 3 * s + h * (j - 0.5) / 3, 2.3 * s, 1 * s); }
    }
    var tu = n == null || n >= 5;
    c.save(); c.translate(x - f * 14 * s, y - 14 * s); c.rotate(f * (tu ? -0.5 : -0.2));
    c.fillStyle = SKIN; rr(c, -3.5 * s, -22 * s, 7 * s, 24 * s, 3.5 * s); c.restore();
    nib(c, SKIN2, 1.2 * s); sline(c, x - 8 * s, y - 10 * s, x + 6 * s, y - 12 * s);
  }
  /* a clock face with 60 little ticks; a the second hand's angle */
  function clock(c, x, y, r, a) {
    c.fillStyle = '#fffaf0'; circ(c, x, y, r);
    nib(c, INK, Math.max(1.5, r * 0.06)); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    for (var i = 0; i < 60; i++) {
      var b = i * TAU / 60, big = i % 5 === 0;
      nib(c, INK, big ? Math.max(1.2, r * 0.04) : Math.max(0.6, r * 0.015));
      sline(c, x + Math.cos(b) * r * (big ? 0.8 : 0.88), y + Math.sin(b) * r * (big ? 0.8 : 0.88), x + Math.cos(b) * r * 0.95, y + Math.sin(b) * r * 0.95);
    }
    nib(c, '#d84a3a', Math.max(1, r * 0.03)); sline(c, x, y, x + Math.cos(a - Math.PI / 2) * r * 0.85, y + Math.sin(a - Math.PI / 2) * r * 0.85);
    c.fillStyle = INK; circ(c, x, y, Math.max(1.5, r * 0.06));
  }
  function marble(c, x, y, r, col) {
    c.fillStyle = col; circ(c, x, y, r);
    c.fillStyle = 'rgba(255,255,255,0.55)'; circ(c, x - r * 0.3, y - r * 0.3, r * 0.35);
  }
  var MCOL = ['#e84a5a', '#3a8ad8', '#4aa84a', '#e8a838', '#9a5ad8', '#3ab8b0'];

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, j;
    if (id === 'two') {
      backdrop(c, 18, 54, 184, 248, '#2a2440', '#3a3460');
      c.fillStyle = PAPER; rr(c, 34, 100, 66, 92, 8); rr(c, 120, 100, 66, 92, 8);
      txt(c, '0', 67, 148, INK, 64); txt(c, '1', 153, 148, INK, 64);
      tag(c, 'two digits', 110, 282);
    } else if (id === 'computers') {
      backdrop(c, 18, 54, 184, 248, '#dfe6f0', '#f4f6fa');
      c.fillStyle = '#3a3e48'; rr(c, 34, 82, 152, 110, 8);
      c.fillStyle = '#0e2a1e'; c.fillRect(42, 90, 136, 94);
      var rows = ['1 0 1 1 0', '0 1 1 0 1', '1 1 0 0 1', '0 0 1 0 1'];
      for (i = 0; i < rows.length; i++) txt(c, rows[i], 110, 106 + i * 21, '#6ae88a', 18);
      rect(c, '#3a3e48', 98, 192, 24, 18); rect(c, '#2a2e38', 70, 208, 80, 8);
      lamp(c, 70, 248, 11, true); lamp(c, 110, 248, 11, false); lamp(c, 150, 248, 11, true);
      tag(c, 'on or off', 110, 282);
    } else if (id === 'tenistwo') {
      backdrop(c, 18, 54, 184, 248, PAPER, PAPER2);
      var L = [['1', '1'], ['2', '10'], ['3', '11'], ['4', '100']];
      for (i = 0; i < L.length; i++) {
        var yy = 92 + i * 44;
        txt(c, L[i][0], 64, yy, '#6a6458', 26); txt(c, '=', 100, yy, '#6a6458', 22); txt(c, L[i][1], 150, yy, i === 1 ? '#d84a3a' : INK, 30);
      }
      tag(c, 'counting up', 110, 282);
    } else if (id === 'fingers') {
      backdrop(c, 18, 54, 184, 248, '#e8f0f8', '#f8f4ec');
      hand(c, 62, 262, 1.5, 5, true); hand(c, 158, 262, 1.5, 5, false);
      tag(c, 'two hands', 110, 82);
    } else if (id === 'digits') {
      backdrop(c, 18, 54, 184, 248, PAPER, PAPER2);
      for (i = 0; i < 10; i++) { var dx = 38 + (i % 5) * 36, dy = 92 + Math.floor(i / 5) * 52; c.fillStyle = '#ffffff'; rr(c, dx - 15, dy - 20, 30, 40, 6); txt(c, String(i), dx, dy, INK, 28); }
      c.fillStyle = GOLD; rr(c, 76, 192, 68, 50, 8); txt(c, '10', 110, 217, INK, 32);
      tag(c, 'then a new place', 110, 282);
    } else if (id === 'place') {
      backdrop(c, 18, 54, 184, 248, PAPER, PAPER2);
      var P = [['3', 0], ['30', 1], ['300', 2]];
      for (i = 0; i < 3; i++) {
        var py = 100 + i * 54, s = P[i][0];
        c.font = '800 38px Nunito, sans-serif'; c.textAlign = 'right'; c.textBaseline = 'middle';
        for (j = 0; j < s.length; j++) { c.fillStyle = j === 0 ? '#d84a3a' : INK; c.fillText(s[j], 166 - (s.length - 1 - j) * 26, py); }
      }
      tag(c, 'where it stands', 110, 282);
    } else if (id === 'dozen') {
      backdrop(c, 18, 54, 184, 248, '#e8f0f8', '#f8f4ec');
      c.fillStyle = '#b07a48'; rr(c, 36, 110, 148, 116, 10); c.fillStyle = '#8a5a30'; rr(c, 42, 116, 136, 104, 8);
      for (i = 0; i < 12; i++) marble(c, 60 + (i % 4) * 33, 136 + Math.floor(i / 4) * 33, 12, MCOL[i % MCOL.length]);
      tag(c, 'twelve of them', 110, 282);
    } else if (id === 'joints') {
      backdrop(c, 18, 54, 184, 248, '#e8f0f8', '#f8f4ec');
      hand(c, 112, 272, 2.1, 4, false, true);
      { var hs = 2.1, jx = 112 - 11 * hs, jtop = 272 - 30 * hs - 30 * hs + 3 * hs; c.fillStyle = '#d84a3a'; circ(c, jx, jtop + 30 * hs / 6, 4.5); }
      tag(c, 'thumb on each joint', 110, 76);
    } else if (id === 'factors') {
      backdrop(c, 18, 54, 184, 248, '#e8f0f8', '#f8f4ec');
      for (i = 0; i < 12; i++) marble(c, 47 + (i % 6) * 25, 104 + Math.floor(i / 6) * 26, 10, MCOL[0]);
      nib(c, '#6a6458', 2); sline(c, 30, 117, 190, 117);
      for (i = 0; i < 12; i++) marble(c, 60 + (i % 4) * 33, 172 + Math.floor(i / 4) * 24, 10, MCOL[1]);
      nib(c, '#6a6458', 2); sline(c, 30, 184, 190, 184); sline(c, 30, 208, 190, 208);
      tag(c, 'shared four ways', 110, 282);
    } else if (id === 'minute') {
      backdrop(c, 18, 54, 184, 248, '#e8f0f8', '#f8f4ec');
      clock(c, 110, 168, 78, 1.1);
      tag(c, 'round the clock', 110, 282);
    } else if (id === 'map') {
      backdrop(c, 18, 54, 184, 248, '#a8d0e8', '#c8e4f4');
      c.fillStyle = '#7ab86a'; ell(c, 80, 140, 44, 30, 0.4); ell(c, 150, 210, 40, 26, -0.3);
      nib(c, 'rgba(255,255,255,0.7)', 1.5); for (i = 0; i < 5; i++) { sline(c, 18, 74 + i * 48, 202, 74 + i * 48); sline(c, 30 + i * 40, 54, 30 + i * 40, 302); }
      c.fillStyle = '#d84a3a'; circ(c, 118, 150, 7); c.fillStyle = '#ffffff'; circ(c, 118, 150, 2.6);
      tag(c, 'on the map', 110, 282);
    } else if (id === 'shares') {
      backdrop(c, 18, 54, 184, 248, '#2a2440', '#3a3460');
      txt(c, '60', 110, 156, GOLD, 64);
      var D = ['1', '2', '3', '4', '5', '6', '10', '12', '15', '20', '30'];
      for (i = 0; i < D.length; i++) { var a = -Math.PI / 2 + i * TAU / D.length; txt(c, D[i], 110 + Math.cos(a) * 76, 160 + Math.sin(a) * 76, '#ffffff', 17); }
      tag(c, 'shared many ways', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#26203a';
  var IX = { b2: 238, b10: 284, b12: 330, b60: 376 }, IY = 86;
  var WX = { b2: 222, b10: 310, b12: 222, b60: 310 }, WY = { b2: 140, b10: 140, b12: 206, b60: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0, i, n;
    if (k === 'b2') {
      backdrop(c, x, y, WW, WH, '#2a2440', '#3a3460');
      n = lit ? Math.floor(tt / 0.7) % 16 : 5;
      for (i = 0; i < 4; i++) lamp(c, x + 15 + i * 18, y + 24, 7, (n >> (3 - i)) & 1);
      txt(c, String(n), x + WW / 2, y + 50, '#ffffff', 16);
    } else if (k === 'b10') {
      backdrop(c, x, y, WW, WH, PAPER, PAPER2);
      n = lit ? Math.floor(tt / 0.5) % 11 : 3;
      for (i = 0; i < 10; i++) { c.fillStyle = i < n ? '#3a8ad8' : 'rgba(58,138,216,0.2)'; circ(c, x + 10 + (i % 5) * 16, y + 16 + Math.floor(i / 5) * 16, 6); }
      txt(c, String(n), x + WW / 2, y + 51, INK, 16);
    } else if (k === 'b12') {
      backdrop(c, x, y, WW, WH, '#e8f0f8', '#f8f4ec');
      hand(c, x + WW / 2, y + WH + 2, 0.62, 4, false, true);
      n = lit ? Math.floor(tt / 0.6) % 12 : 0;
      var fi = Math.floor(n / 3), jo = n % 3, FX = [-11, -4, 3, 10], FH = [30, 36, 34, 26], s = 0.62;
      var fx = x + WW / 2 + FX[fi] * s, top = y + WH + 2 - 30 * s - FH[fi] * s + 3 * s;
      c.fillStyle = '#d84a3a'; circ(c, fx, top + FH[fi] * s * (jo + 0.5) / 3, 2.6);
    } else {
      backdrop(c, x, y, WW, WH, '#e8f0f8', '#f8f4ec');
      clock(c, x + WW / 2, y + WH / 2, 26, lit ? (tt % 60) / 60 * TAU * 6 : 0.6);
    }
    c.restore();
  }
  var SAY = { b2: 'counted in twos', b10: 'counted in tens', b12: 'counted in twelves', b60: 'counted in sixties' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-numberbases', BG, 0.6, function (e2) {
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

  /* the key at the side: a little sign for each, its base as a number */
  var SIGN = { b2: '2', b10: '10', b12: '12', b60: '60' };
  function sign(c, k, x, y) {
    c.fillStyle = PAPER; circ(c, x, y, 15);
    txt(c, SIGN[k], x, y + 1, INK, 15);
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which base is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.NumberBases = GG.dr.kit('numberbases', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'numberbases', pre: 'qc', per: PER_DAY, order: order, qs: QS, facts: GG.NUMBERBASES_FACTS, next: 'nextCard',
    intro: 'Here are four ways of counting, in twos, tens, twelves and sixties.',
    q: 'Which base is it?',
    run: 'Off to find out\u2026', more: 'And a question about counting in bases:',
    at: 'the number bases board'
  });
  GG.tableBase(SET, { label: ['BASES', 'number bases board'], prompt: ['Tap to look at four ways of counting', 'Tap to look at today\u2019s number bases cards'], spot: [285, 1180, 300, 14, true, 2], key: 'numberbases', pre: 'qc', hint: 'Near here there is a number bases board. Is each card about base 2, base 10, base 12 or base 60?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with 0 and 1 on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2a2440'; c.fillRect(-18, -46, 36, 30);
      txt(c, '01', 0, -31, '#6ae88a', 16);
    }], draw: ['qc-stage', GG.dr.scene(SET, 'screen-numberbases', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
