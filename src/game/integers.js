/* Guin's Garden - v1.238: Positive, negative or zero?

   A numbers board with a number line standing up the middle, like a
   thermometer: on the left of the card, a picture with a number in it, like
   the top of Mount Everest, a frosty night, a diver under the sea or the
   ground floor button in a lift; on the right, a dark board with three
   little signs along the top. Each day three cards come up, one at a time,
   out of twelve, and she says whether the number is positive, negative or
   zero. Then a gold marker slides from zero up the line, down it, or stays
   on zero, with the number written beside it.
   Every fact was checked (December 2026):
   - OpenStax, Prealgebra, 3.1 Introduction to Integers (LibreTexts copy,
     Part 1): a negative number is a number that is less than 0; a minus
     sign before a number shows that it is negative, and a number with no
     sign is positive; the counting numbers are all positive; zero is
     neither positive nor negative; on a number line positive numbers are to
     the right of zero and negative numbers to the left; the opposite of a
     number is the number the same distance from zero on the other side;
     very cold temperatures are measured in degrees below zero and can be
     described by negative numbers; elevations above sea level are positive
     and below sea level negative; depths below the ocean surface are
     negative too.
   - NOAA National Ocean Service, "What is the highest point on Earth as
     measured from Earth's center?": Mount Everest, 8,848 metres, is the
     highest point above mean sea level (as on the mountain model).
   Each card's number is said on the card itself (25 degrees, floor -2).
   The board's line is drawn upright, like a thermometer, so the positive
   numbers are above zero and the negative ones below. How far the marker
   moves grows with the number but is not to scale (8,848 would not fit).
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.integers = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,40,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4995;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pos', name: 'Positive', short: 'Positive', secret: 'Above zero' },
    { id: 'neg', name: 'Negative', short: 'Negative', secret: 'Below zero' },
    { id: 'zero', name: 'Zero', short: 'Zero', secret: 'Neither' }
  ];
  /* n: the number; show: how it is written */
  var CARDS = [
    { id: 'everest', k: 'pos', n: 8848, show: '8,848', name: 'Mount Everest', ask: 'The top of Mount Everest: 8,848 metres above sea level.',
      says: 'Positive! Heights above sea level are positive numbers. Everest is the highest point above sea level.' },
    { id: 'warm', k: 'pos', n: 25, show: '25', name: 'A warm day', ask: 'A warm summer day: 25 degrees above zero.',
      says: 'Positive! 25 degrees is above zero. A number with no minus sign is positive.' },
    { id: 'flat', k: 'pos', n: 3, show: '3', name: 'Floor 3', ask: 'A flat three floors above the ground floor: floor 3.',
      says: 'Positive! 3 is a counting number, and all the counting numbers are positive.' },
    { id: 'kite', k: 'pos', n: 30, show: '30', name: 'A kite', ask: 'A kite flying 30 metres above the ground.',
      says: 'Positive! Above the ground is above zero, so the kite is at 30.' },
    { id: 'frost', k: 'neg', n: -5, show: '-5', name: 'A frosty night', ask: 'A frosty night: 5 degrees below zero.',
      says: 'Negative! Temperatures below zero are negative numbers. 5 below zero is written -5.' },
    { id: 'diver', k: 'neg', n: -10, show: '-10', name: 'A diver', ask: 'A diver 10 metres below the surface of the sea.',
      says: 'Negative! Depths below the surface of the sea are negative numbers: the diver is at -10.' },
    { id: 'carpark', k: 'neg', n: -2, show: '-2', name: 'A car park', ask: 'A car park two floors under the ground floor: floor -2.',
      says: 'Negative! The minus sign in front of the 2 shows it is below zero.' },
    { id: 'cave', k: 'neg', n: -50, show: '-50', name: 'A cave', ask: 'Explorers in a cave, 50 metres below the ground.',
      says: 'Negative! Below the ground is below zero, so the explorers are at -50.' },
    { id: 'sealevel', k: 'zero', n: 0, show: '0', name: 'The seashore', ask: 'The edge of the sea: sea level, 0 metres.',
      says: 'Zero! Sea level is 0. Heights above it are positive, and depths below it are negative.' },
    { id: 'thermo', k: 'zero', n: 0, show: '0', name: 'A thermometer', ask: 'A thermometer showing exactly 0 degrees.',
      says: 'Zero! Zero is neither positive nor negative. Warmer is above it, and colder is below it.' },
    { id: 'lift', k: 'zero', n: 0, show: '0', name: 'The ground floor', ask: 'The ground floor button in a lift, between the floors above and below: 0.',
      says: 'Zero! The floors above are positive and the floors below are negative. The ground floor is 0.' },
    { id: 'draw', k: 'zero', n: 0, show: '0', name: 'A drawn match', ask: 'A football match that ends 2 goals each: the difference is 0.',
      says: 'Zero! 2 take away 2 is 0, neither positive nor negative.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'neg', q: 'What is a negative number?',
      opts: ['A number less than zero', 'A number bigger than ten', 'Any odd number'], right: 0,
      why: 'A negative number is a number that is less than zero.' },
    { id: 'zero', q: 'Is zero positive or negative?',
      opts: ['Neither', 'Positive', 'Negative'], right: 0,
      why: 'Zero is neither positive nor negative.' },
    { id: 'sign', q: 'How do we show that a number is negative?',
      opts: ['A minus sign in front of it', 'A circle round it', 'It is written in red'], right: 0,
      why: 'A minus sign in front of a number shows that it is negative. A number with no sign is positive.' },
    { id: 'left', q: 'On a number line, where are the negative numbers?',
      opts: ['To the left of zero', 'To the right of zero', 'Above ten'], right: 0,
      why: 'Positive numbers are to the right of zero, and negative numbers are to the left of zero.' },
    { id: 'below', q: 'How is a temperature 5 degrees below zero written?',
      opts: ['-5', '5', '50'], right: 0,
      why: 'Temperatures below zero are negative numbers, so 5 degrees below zero is -5.' },
    { id: 'sea', q: 'Heights above sea level are which kind of number?',
      opts: ['Positive', 'Negative', 'Zero'], right: 0,
      why: 'Heights above sea level are positive, and heights below sea level are negative.' },
    { id: 'depth', q: 'A diver 10 metres below the surface of the sea is at which number?',
      opts: ['-10', '10', '0'], right: 0,
      why: 'Depths below the surface of the sea are negative numbers, so the diver is at -10.' },
    { id: 'opp', q: 'What is the opposite of 4?',
      opts: ['-4', '40', '14'], right: 0,
      why: 'The opposite of a number is the same distance from zero on the other side, so the opposite of 4 is -4.' }
  ];
  GG.INTEGER_FACTS = [
    'A negative number is a number less than zero. A minus sign in front of a number shows that it is negative.',
    'A number with no sign in front of it is positive. The counting numbers 1, 2, 3 and on are all positive.',
    'Zero is neither positive nor negative.',
    'On a number line, positive numbers are to the right of zero and negative numbers are to the left of zero.',
    'The opposite of a number is the number the same distance from zero on the other side, like 3 and -3.',
    'Very cold temperatures are measured in degrees below zero, and can be written as negative numbers.',
    'Heights above sea level are positive numbers, and heights below sea level are negative numbers.',
    'Depths below the surface of the sea are negative numbers too.',
    'Mount Everest is the highest point above sea level, at 8,848 metres: a positive number.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function thermo(c, x, top, bot, lvl, col) {
    rect(c, '#ffffff', x - 9, top, 18, bot - top); nib(c, '#7a8494', 2); c.strokeRect(x - 9, top, 18, bot - top);
    c.fillStyle = '#ffffff'; circ(c, x, bot + 10, 15); c.beginPath(); c.arc(x, bot + 10, 15, 0, TAU); c.stroke();
    c.fillStyle = col; circ(c, x, bot + 10, 11); rect(c, col, x - 5, lvl, 10, bot + 4 - lvl);
    nib(c, '#7a8494', 1.5); for (var y = top + 8; y < bot; y += 12) sline(c, x + 9, y, x + 15, y);
  }
  function building(c, x, w, gy, up, down, lit) {
    var fh = 34, i;
    for (i = -down; i <= up; i++) {
      var y = gy - (i + 1) * fh;
      rect(c, i < 0 ? '#9a9088' : '#d8c8b0', x, y, w, fh);
      nib(c, '#6a6058', 1.5); c.strokeRect(x, y, w, fh);
      for (var j = 0; j < 3; j++) rect(c, i === lit ? '#ffd84a' : (i < 0 ? '#6a625a' : '#8ab0d0'), x + 10 + j * (w - 20) / 3, y + 8, (w - 20) / 3 - 8, fh - 16);
    }
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    if (id === 'everest') {
      rect(c, '#9ccbea', 18, 54, 184, 248);
      c.fillStyle = '#7a8090'; poly(c, [18, 262, 70, 160, 104, 196, 140, 104, 202, 230, 202, 262]);
      c.fillStyle = '#f6f8fc'; poly(c, [140, 104, 124, 134, 134, 128, 142, 140, 152, 126, 160, 134]);
      c.fillStyle = '#f6f8fc'; poly(c, [70, 160, 60, 180, 72, 174, 82, 182]);
      nib(c, '#5a3a20', 2.5); sline(c, 140, 104, 140, 80); c.fillStyle = '#d0302a'; poly(c, [140, 80, 158, 86, 140, 92]);
      rect(c, '#3a7ab8', 18, 262, 184, 40);
      words(c, '8,848 m', 110, 282, 20, '#ffffff');
    } else if (id === 'warm') {
      rect(c, '#bfe2f8', 18, 54, 184, 248); rect(c, '#8ac860', 18, 262, 184, 40);
      c.fillStyle = '#ffcc30'; circ(c, 62, 104, 26); nib(c, '#ffcc30', 4);
      for (i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, 62 + Math.cos(a) * 32, 104 + Math.sin(a) * 32, 62 + Math.cos(a) * 42, 104 + Math.sin(a) * 42); }
      thermo(c, 150, 90, 230, 130, '#e0402a');
      words(c, '25\u00b0', 110, 280, 22, '#2a4a1a');
    } else if (id === 'flat') {
      rect(c, '#cfe6f6', 18, 54, 184, 248); rect(c, '#7aa860', 18, 276, 184, 26);
      building(c, 50, 120, 276, 3, 0, 3);
      words(c, '3', 182, 112, 22, '#2a2a3e');
      rect(c, '#6a4a2a', 100, 252, 20, 24);
    } else if (id === 'kite') {
      rect(c, '#a8d8f4', 18, 54, 184, 248); rect(c, '#7ab860', 18, 272, 184, 30);
      c.fillStyle = '#e8508a'; poly(c, [140, 74, 166, 104, 140, 140, 114, 104]);
      c.fillStyle = '#ffd84a'; poly(c, [140, 74, 166, 104, 140, 104]);
      nib(c, '#5a5a6a', 1.5); c.beginPath(); c.moveTo(140, 140); c.quadraticCurveTo(110, 210, 70, 262); c.stroke();
      c.fillStyle = '#3a6ac8'; circ(c, 66, 252, 7); rect(c, '#3a6ac8', 62, 258, 8, 14);
      words(c, '30 m', 76, 104, 20, '#1a3a5a');
    } else if (id === 'frost') {
      rect(c, '#1c2a4a', 18, 54, 184, 248); rect(c, '#e8f0fa', 18, 262, 184, 40);
      c.fillStyle = '#f4f0d8'; circ(c, 58, 96, 18); c.fillStyle = '#1c2a4a'; circ(c, 66, 90, 16);
      nib(c, '#ffffff', 2); [[100, 90], [176, 120], [52, 190], [120, 210], [170, 230]].forEach(function (p) { for (var k = 0; k < 3; k++) { var b = k * Math.PI / 3; sline(c, p[0] - Math.cos(b) * 7, p[1] - Math.sin(b) * 7, p[0] + Math.cos(b) * 7, p[1] + Math.sin(b) * 7); } });
      thermo(c, 150, 100, 240, 222, '#3a8ae0');
      words(c, '-5\u00b0', 84, 282, 22, '#1c2a4a');
    } else if (id === 'diver') {
      rect(c, '#bfe2f8', 18, 54, 184, 34); rect(c, '#2a7ab8', 18, 88, 184, 214);
      nib(c, '#ffffff', 3); sline(c, 18, 88, 202, 88);
      /* a diver swimming along: fins, legs, wetsuit, air tank, mask */
      c.fillStyle = '#1a1a26'; poly(c, [148, 190, 176, 180, 172, 196]); poly(c, [148, 204, 176, 206, 170, 218]);
      nib(c, '#2a2a3e', 9); sline(c, 124, 194, 150, 192); sline(c, 124, 200, 150, 206);
      c.fillStyle = '#2a2a3e'; ell(c, 98, 197, 30, 11);
      nib(c, '#2a2a3e', 7); sline(c, 80, 202, 52, 212);
      rect(c, '#ffd84a', 82, 177, 40, 10); c.fillStyle = '#ffd84a'; circ(c, 82, 182, 5); circ(c, 122, 182, 5);
      c.fillStyle = '#2a2a3e'; circ(c, 62, 193, 11); rect(c, '#bfe8f8', 50, 187, 11, 9); nib(c, '#ffd84a', 2); c.strokeRect(50, 187, 11, 9);
      c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, 58, 172, 4); circ(c, 62, 156, 3); circ(c, 58, 142, 4); circ(c, 62, 124, 3);
      words(c, '-10 m', 150, 250, 20, '#ffffff');
    } else if (id === 'carpark') {
      rect(c, '#cfe6f6', 18, 54, 184, 108); rect(c, '#8a6a4a', 18, 162, 184, 140);
      building(c, 50, 120, 162, 1, 2, -2);
      nib(c, '#3a2a1a', 3); sline(c, 18, 162, 202, 162);
      rect(c, '#d0302a', 76, 210, 36, 11); rect(c, '#d0302a', 84, 204, 20, 8); c.fillStyle = '#2a2a2a'; circ(c, 84, 222, 4); circ(c, 104, 222, 4);
      words(c, '-2', 186, 213, 20, '#ffffff');
    } else if (id === 'cave') {
      rect(c, '#cfe6f6', 18, 54, 184, 40); rect(c, '#7ab860', 18, 94, 184, 10); rect(c, '#8a6a4a', 18, 104, 184, 198);
      c.fillStyle = '#2a1e16'; ell(c, 110, 236, 76, 40);
      nib(c, '#6a5040', 2); c.setLineDash([5, 5]); sline(c, 110, 104, 110, 196); c.setLineDash([]);
      c.fillStyle = '#f4d040'; circ(c, 96, 232, 5); c.fillStyle = 'rgba(244,208,64,0.25)'; circ(c, 96, 232, 22);
      c.fillStyle = '#d0302a'; circ(c, 96, 244, 6); rect(c, '#d0302a', 92, 250, 8, 14);
      words(c, '-50 m', 150, 150, 20, '#ffffff');
    } else if (id === 'sealevel') {
      rect(c, '#bfe2f8', 18, 54, 184, 248);
      rect(c, '#2a7ab8', 18, 190, 184, 112); c.fillStyle = '#ead8a0'; poly(c, [18, 176, 110, 190, 202, 230, 202, 302, 18, 302]);
      c.fillStyle = '#2a7ab8'; poly(c, [110, 190, 202, 190, 202, 230]);
      nib(c, '#d0302a', 3); c.setLineDash([8, 6]); sline(c, 18, 190, 202, 190); c.setLineDash([]);
      words(c, '0 m', 62, 140, 22, '#1a3a5a');
    } else if (id === 'thermo') {
      rect(c, '#e8eef4', 18, 54, 184, 248);
      thermo(c, 110, 76, 246, 161, '#7a6ae0');
      nib(c, '#2a2a3e', 3); sline(c, 86, 161, 134, 161);
      words(c, '0\u00b0', 160, 161, 22, '#2a2a3e');
    } else if (id === 'lift') {
      rect(c, '#c8ccd4', 18, 54, 184, 248); rect(c, '#9aa0aa', 58, 70, 104, 216); nib(c, '#5a6070', 2); c.strokeRect(58, 70, 104, 216);
      ['3', '2', '1', '0', '-1', '-2'].forEach(function (t, k) { var y = 94 + k * 34; c.fillStyle = t === '0' ? '#ffd84a' : '#e8eaf0'; circ(c, 110, y, 14); nib(c, '#5a6070', 2); c.beginPath(); c.arc(110, y, 14, 0, TAU); c.stroke(); words(c, t, 110, y + 1, 15, '#2a2a3e'); });
    } else {
      /* a scoreboard: 2 goals each */
      rect(c, '#5aa04a', 18, 54, 184, 248);
      rect(c, '#2a2a3e', 34, 96, 152, 96); nib(c, '#e8eaf0', 3); c.strokeRect(34, 96, 152, 96);
      words(c, '2', 74, 146, 44, '#ffd84a'); words(c, '-', 110, 144, 40, '#e8eaf0'); words(c, '2', 146, 146, 44, '#ffd84a');
      nib(c, '#ffffff', 2); sline(c, 110, 210, 110, 302); c.beginPath(); c.arc(110, 270, 26, 0, TAU); c.stroke();
    }
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#1c2230', Y0 = 202;
  var IX = { pos: 252, neg: 308, zero: 364 }, IY = 86;
  function sign(c, k, x, y, s, col) {
    nib(c, col || '#d8dee8', Math.max(2, s * 0.28)); c.lineCap = 'round';
    if (k === 'pos') { sline(c, x - s * 0.7, y, x + s * 0.7, y); sline(c, x, y - s * 0.7, x, y + s * 0.7); }
    else if (k === 'neg') sline(c, x - s * 0.7, y, x + s * 0.7, y);
    else { c.beginPath(); c.ellipse(x, y, s * 0.5, s * 0.7, 0, 0, TAU); c.stroke(); }
  }
  /* how far from zero the marker goes: grows with the number, not to scale */
  function off(n) { return n === 0 ? 0 : (n > 0 ? 1 : -1) * (16 + 40 * Math.min(1, Math.log(1 + Math.abs(n)) / Math.log(10001))); }
  function board(c, C, e, t) {
    GG.dr.signs(c, IG, 'screen-integers', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY, 13); });
      /* the number line, standing up */
      e2.fillStyle = 'rgba(232,160,64,0.22)'; e2.fillRect(MX - 6, 140, 12, Y0 - 140);
      e2.fillStyle = 'rgba(90,160,232,0.22)'; e2.fillRect(MX - 6, Y0, 12, 264 - Y0);
      nib(e2, '#d8dee8', 2); sline(e2, MX, 138, MX, 266);
      nib(e2, '#8a94a4', 1.5); for (var y = 142; y <= 262; y += 10) sline(e2, MX - 5, y, MX + 5, y);
      nib(e2, '#ffffff', 3); sline(e2, MX - 10, Y0, MX + 10, Y0);
      e2.font = '800 15px Nunito, sans-serif'; e2.textAlign = 'right'; e2.textBaseline = 'middle'; e2.fillStyle = '#ffffff'; e2.fillText('0', MX - 16, Y0 + 1);
      sign(e2, 'pos', MX - 22, 148, 6, '#e8a040'); sign(e2, 'neg', MX - 22, 256, 6, '#5aa0e8');
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.15) / 0.6, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    /* the marker slides from zero to the number */
    var y = Y0 - off(C.n) * g;
    c.globalAlpha = clamp(e * 2.5, 0, 1);
    c.fillStyle = GOLD; circ(c, MX, y, 6); poly(c, [MX + 10, y, MX + 22, y - 8, MX + 22, y + 8]);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillStyle = GOLD;
    c.fillText(C.show, MX + 28, y + 1);
    c.textAlign = 'center';
    c.fillText(C.n === 0 ? '0 is neither' : C.show + ' is ' + (C.n > 0 ? 'above' : 'below') + ' zero', MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { pos: 'above zero', neg: 'below zero', zero: 'neither' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y, 10);
  }
  var effect = GG.dr.keyFx('Positive, negative or zero', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var IG = GG.Integers = GG.dr.kit('integers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = IG.order, cardOf = IG.cardOf, kindOf = IG.kindOf;
  GG.pickTable(IG, {
    key: 'integers', pre: 'ig', per: PER_DAY, order: order, qs: QS, facts: GG.INTEGER_FACTS, next: 'nextCard',
    intro: 'Positive numbers are greater than zero. Negative numbers are less than zero, and have a minus sign in front, like -5. Zero is neither positive nor negative.',
    q: 'Is the number positive, negative or zero?',
    run: 'Watch it on the number line\u2026', more: 'And a question about numbers:',
    at: 'the number line board'
  });
  GG.tableBase(IG, { label: ['NUMBER LINE', 'number line board'], prompt: ['Tap to find out about positive and negative numbers', 'Tap to look at today\u2019s number line cards'], spot: [165, 1180, 300, 8, true, 2], key: 'integers', pre: 'ig', hint: 'Near here there is a number line board. Is each number positive, negative or zero?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with an upright number line and a gold marker, on a stand.
       Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#d8dee8'; c.fillRect(-1, -43, 2, 24);
      c.fillRect(-6, -32, 12, 2);
      c.fillStyle = GOLD; c.beginPath(); c.moveTo(3, -38); c.lineTo(10, -42); c.lineTo(10, -34); c.closePath(); c.fill();
    }], draw: ['ig-stage', GG.dr.scene(IG, 'screen-integers', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
