/* Guin's Garden - v1.230: Half, third or quarter?

   A fractions board: on the left, a thing she knows, cut into equal
   parts with one part lit, like a folded sheet of paper, a clock at
   twenty past or a window with four panes; on the right, a dark board
   with three little pies along the top. Each day three cards come up, one
   at a time, out of twelve, and she says which fraction the lit part is:
   a half, a third or a quarter. Then a big circle on the board is cut into
   that many equal slices, one slice lights up and slides out a little,
   and the fraction is written beside it, its top and bottom numbers named.
   Every fact was checked (December 2026):
   - OpenStax, Prealgebra 2e, 4.1 Visualize Fractions: a fraction is a way
     to represent parts of a whole; the denominator is the number of equal
     parts the whole has been divided into, and the numerator how many
     parts are included; a circle can be divided into three parts of equal
     size; it takes two halves to make a whole, and four fourths make one;
     any number but zero divided by itself is one; equivalent fractions
     have the same value.
   - An hour has 60 minutes, so half an hour is 30 minutes, a third is 20
     and a quarter is 15 (worked out).
   - The other things are everyday shapes, drawn here in equal parts: a
     folded sheet of paper, a domino, a flag with two, three or four equal
     stripes, a traffic light's three lamps, a round spinner in three, a
     window with four panes and a square of four tiles.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.fractions = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(36,28,48,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4755;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'half', name: 'A half', short: 'Half', n: 2, secret: 'Two equal parts' },
    { id: 'third', name: 'A third', short: 'Third', n: 3, secret: 'Three equal parts' },
    { id: 'quarter', name: 'A quarter', short: 'Quarter', n: 4, secret: 'Four equal parts' }
  ];
  var N = { half: 2, third: 3, quarter: 4 };
  var CARDS = [
    { id: 'halfpast', k: 'half', name: 'Half past six', ask: 'A clock at half past six, the time gone since six shaded.',
      says: 'A half! The minute hand has gone half way round: 30 minutes, half of the 60 in an hour.' },
    { id: 'folded', k: 'half', name: 'A folded paper', ask: 'A sheet of paper folded once down the middle, one side coloured.',
      says: 'A half! One fold makes two equal parts, and it takes two halves to make the whole sheet.' },
    { id: 'domino', k: 'half', name: 'A domino', ask: 'A domino, with one of its two squares lit.',
      says: 'A half! A line splits a domino into two equal squares.' },
    { id: 'flag2', k: 'half', name: 'Two stripes', ask: 'A flag with two equal stripes, one of them blue.',
      says: 'A half! The flag is cut into two equal stripes, and one of the two is blue.' },
    { id: 'twenty', k: 'third', name: 'Twenty past', ask: 'A clock at twenty past three, the time gone since three shaded.',
      says: 'A third! 20 minutes is one of three equal parts of an hour, because 3 times 20 is 60.' },
    { id: 'lights', k: 'third', name: 'A traffic light', ask: 'A traffic light, with one of its three lamps lit.',
      says: 'A third! One lamp out of three equal lamps is a third of them.' },
    { id: 'spinner', k: 'third', name: 'A spinner', ask: 'A round spinner cut into three equal parts, one of them yellow.',
      says: 'A third! The circle is cut into three parts of equal size, and one of the three is yellow.' },
    { id: 'flag3', k: 'third', name: 'Three stripes', ask: 'A flag with three equal stripes, one of them red.',
      says: 'A third! Three equal stripes, and the bottom number of the fraction is 3.' },
    { id: 'quarterpast', k: 'quarter', name: 'Quarter past', ask: 'A clock at quarter past nine, the time gone since nine shaded.',
      says: 'A quarter! 15 minutes is one of four equal parts of an hour, because 4 times 15 is 60.' },
    { id: 'window', k: 'quarter', name: 'A window', ask: 'A window with four equal panes, one of them tinted yellow.',
      says: 'A quarter! One pane out of four equal panes. It takes four quarters to make the whole window.' },
    { id: 'tiles', k: 'quarter', name: 'Four tiles', ask: 'A square of four equal tiles, one of them green.',
      says: 'A quarter! The square is cut into four equal tiles, and one of the four is green.' },
    { id: 'flag4', k: 'quarter', name: 'Four stripes', ask: 'A flag with four equal stripes, one of them yellow.',
      says: 'A quarter! Four equal stripes, so each one is a quarter of the flag.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'bottom', q: 'What does the bottom number of a fraction tell you?',
      opts: ['How many equal parts', 'How many are coloured', 'How big the whole is'], right: 0,
      why: 'The bottom number, the denominator, tells how many equal parts the whole is cut into.' },
    { id: 'halves', q: 'How many halves make a whole?',
      opts: ['Two', 'Three', 'Four'], right: 0,
      why: 'It takes two halves to make a whole.' },
    { id: 'quarters', q: 'How many quarters make a whole?',
      opts: ['Four', 'Two', 'Three'], right: 0,
      why: 'It takes four quarters to make a whole.' },
    { id: 'bigger', q: 'Which is bigger, a half or a quarter of the same thing?',
      opts: ['A half', 'A quarter', 'They are the same'], right: 0,
      why: 'A half is bigger. The more equal parts a whole is cut into, the smaller each part is.' },
    { id: 'qhour', q: 'How many minutes are a quarter of an hour?',
      opts: ['15', '30', '20'], right: 0,
      why: 'An hour has 60 minutes, and 4 times 15 is 60, so a quarter of an hour is 15 minutes.' },
    { id: 'thour', q: 'How many minutes are a third of an hour?',
      opts: ['20', '30', '15'], right: 0,
      why: 'An hour has 60 minutes, and 3 times 20 is 60, so a third of an hour is 20 minutes.' },
    { id: 'same', q: 'Two quarters are the same as what?',
      opts: ['A half', 'A third', 'A whole'], right: 0,
      why: 'Two quarters and one half are equivalent fractions: they have the same value.' },
    { id: 'equal', q: 'To make a fraction, the parts must be what?',
      opts: ['Equal', 'Coloured', 'Round'], right: 0,
      why: 'A fraction counts equal parts. The bottom number says how many equal parts there are.' }
  ];
  GG.FRACTION_FACTS = [
    'A fraction shows parts of a whole.',
    'The bottom number of a fraction tells how many equal parts the whole is cut into. It is called the denominator.',
    'The top number of a fraction tells how many of those parts there are. It is called the numerator.',
    'It takes two halves to make a whole.',
    'It takes three thirds to make a whole.',
    'It takes four quarters to make a whole.',
    'Fractions with the same value are called equivalent fractions. Two quarters are the same as one half.',
    'The more equal parts a whole is cut into, the smaller each part is.',
    'An hour has 60 minutes, so half an hour is 30 minutes, a third of an hour is 20 minutes and a quarter of an hour is 15 minutes.'
  ];

  /* ---------- the things on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* a clock face at x, y, radius r, with the minutes gone since the hour shaded */
  function clock(c, x, y, r, mins, hourAt) {
    c.fillStyle = '#ffffff'; circ(c, x, y, r);
    c.fillStyle = 'rgba(255,200,60,0.55)'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r - 4, -Math.PI / 2, -Math.PI / 2 + TAU * mins / 60); c.closePath(); c.fill();
    nib(c, '#3a3a48', 6); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    nib(c, '#3a3a48', 2.5);
    for (var i = 0; i < 12; i++) { var a = i * TAU / 12, L = i % 3 ? 7 : 13; sline(c, x + Math.cos(a) * (r - 4), y + Math.sin(a) * (r - 4), x + Math.cos(a) * (r - 4 - L), y + Math.sin(a) * (r - 4 - L)); }
    var ma = -Math.PI / 2 + TAU * mins / 60, ha = -Math.PI / 2 + TAU * (hourAt + mins / 60) / 12;
    nib(c, '#2a2a38', 7); c.lineCap = 'round'; sline(c, x, y, x + Math.cos(ha) * r * 0.5, y + Math.sin(ha) * r * 0.5);
    nib(c, '#d0403a', 4.5); sline(c, x, y, x + Math.cos(ma) * r * 0.8, y + Math.sin(ma) * r * 0.8);
    c.fillStyle = '#2a2a38'; circ(c, x, y, 6);
  }
  /* a flag of n equal stripes across, stripe lit in col, the rest pale */
  function flag(c, n, col) {
    rect(c, '#bfe0f4', 18, 54, 184, 248); rect(c, '#8ab86a', 18, 262, 184, 40);
    rect(c, '#7a6a5a', 40, 70, 7, 200);
    var x = 47, y = 80, w = 130, h = 90;
    for (var i = 0; i < n; i++) rect(c, i === n - 1 ? col : (i % 2 ? '#f4f0e8' : '#e6e2d8'), x, y + i * h / n, w, h / n);
    nib(c, 'rgba(60,50,40,0.5)', 1.5); for (i = 1; i < n; i++) sline(c, x, y + i * h / n, x + w, y + i * h / n);
    c.strokeRect(x, y, w, h);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var x = 110, y = 178, i;
    if (id === 'halfpast') { rect(c, '#e8e2f4', 18, 54, 184, 248); clock(c, x, y, 74, 30, 6); }
    else if (id === 'twenty') { rect(c, '#e2f0e8', 18, 54, 184, 248); clock(c, x, y, 74, 20, 3); }
    else if (id === 'quarterpast') { rect(c, '#f4ece0', 18, 54, 184, 248); clock(c, x, y, 74, 15, 9); }
    else if (id === 'folded') {
      rect(c, '#dfe8d8', 18, 54, 184, 248);
      c.save(); c.translate(x, y); c.rotate(-0.06);
      rect(c, '#fbfaf4', -70, -90, 140, 180); rect(c, '#f08aa8', 0, -90, 70, 180);
      nib(c, 'rgba(90,80,70,0.55)', 2); c.setLineDash([7, 6]); sline(c, 0, -90, 0, 90); c.setLineDash([]);
      nib(c, 'rgba(90,80,70,0.35)', 1.5); c.strokeRect(-70, -90, 140, 180);
      c.restore();
    } else if (id === 'domino') {
      rect(c, '#2e5a3a', 18, 54, 184, 248);
      c.save(); c.translate(x, y);
      rect(c, '#f8f6ee', -46, -92, 92, 184); rect(c, 'rgba(255,216,74,0.8)', -42, -88, 84, 86);
      nib(c, '#2a2a2a', 3); sline(c, -40, 0, 40, 0);
      c.fillStyle = '#1e1e1e'; [[-22, -66], [22, -66], [0, -45], [-22, -24], [22, -24], [-22, 24], [22, 66], [0, 45]].forEach(function (p) { circ(c, p[0], p[1], 7); });
      nib(c, 'rgba(0,0,0,0.3)', 2); c.strokeRect(-46, -92, 92, 184);
      c.restore();
    } else if (id === 'flag2') flag(c, 2, '#3a7ad0');
    else if (id === 'flag3') flag(c, 3, '#d8403a');
    else if (id === 'flag4') flag(c, 4, '#f0c020');
    else if (id === 'lights') {
      rect(c, '#bfe0f4', 18, 54, 184, 248); rect(c, '#7a8a6a', 18, 270, 184, 32);
      rect(c, '#4a4a52', x - 5, 230, 10, 50);
      rect(c, '#2a2a30', x - 36, 66, 72, 170);
      c.fillStyle = '#5a2a2a'; circ(c, x, 96, 22); c.fillStyle = '#5a4a20'; circ(c, x, 152, 22);
      c.fillStyle = 'rgba(80,220,110,0.35)'; circ(c, x, 208, 30); c.fillStyle = '#5ae07a'; circ(c, x, 208, 22);
    } else if (id === 'spinner') {
      rect(c, '#f0e6f6', 18, 54, 184, 248);
      var cols = ['#ffd84a', '#ffffff', '#e8e4f0'];
      for (i = 0; i < 3; i++) { c.fillStyle = cols[i]; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 76, -Math.PI / 2 + i * TAU / 3, -Math.PI / 2 + (i + 1) * TAU / 3); c.closePath(); c.fill(); }
      nib(c, '#5a4a7a', 3); c.beginPath(); c.arc(x, y, 76, 0, TAU); c.stroke();
      for (i = 0; i < 3; i++) { var a = -Math.PI / 2 + i * TAU / 3; sline(c, x, y, x + Math.cos(a) * 76, y + Math.sin(a) * 76); }
      nib(c, '#3a3a48', 5); sline(c, x, y, x + 30, y - 40); c.fillStyle = '#3a3a48'; circ(c, x, y, 7);
    } else if (id === 'window') {
      rect(c, '#e0d2bc', 18, 54, 184, 248);
      var g = c.createLinearGradient(0, 76, 0, 280); g.addColorStop(0, '#8ec8f0'); g.addColorStop(1, '#d8eefa');
      c.fillStyle = g; c.fillRect(40, 76, 140, 204);
      rect(c, 'rgba(255,216,74,0.55)', x + 4, 76, 66, 98);
      nib(c, '#f8f4ec', 10); c.lineCap = 'butt'; sline(c, x, 76, x, 280); sline(c, 40, 178, 180, 178);
      nib(c, '#f8f4ec', 12); c.strokeRect(40, 76, 140, 204);
    } else {
      rect(c, '#efe8dc', 18, 54, 184, 248);
      var s = 70;
      for (i = 0; i < 4; i++) { var tx = x - s + (i % 2) * s, ty = y - s + Math.floor(i / 2) * s; rect(c, i === 1 ? '#5ab05a' : '#f8f6f0', tx + 3, ty + 3, s - 6, s - 6); }
      nib(c, '#a89a88', 3); c.strokeRect(x - s, y - s, s * 2, s * 2);
    }
  }

  /* ---------- the board on the right ---------- */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300, BG = '#241c30';
  var IX = { half: 252, third: 308, quarter: 364 }, IY = 86, PX = 270, PY = 202, PR = 48;
  /* a pie of n equal slices at x, y, radius r; slice 0 lit, pushed out by p */
  function pie(c, x, y, r, n, lit, p) {
    for (var i = 0; i < n; i++) {
      var a0 = -Math.PI / 2 + i * TAU / n, a1 = a0 + TAU / n, m = (a0 + a1) / 2, o = i === 0 ? p : 0;
      var cx = x + Math.cos(m) * o, cy = y + Math.sin(m) * o;
      c.fillStyle = i === 0 && lit ? GOLD : 'rgba(210,200,240,0.28)';
      c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r, a0, a1); c.closePath(); c.fill();
      nib(c, '#e8e4f4', 2); c.stroke();
    }
  }
  function board(c, C, e, t) {
    GG.dr.still(c, 'screen-fractions', 'board', 'signs', FN._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) {
      rect(e2, BG, BX0, BY0, BX1 - BX0, BY1 - BY0);
      e2.fillStyle = 'rgba(255,255,255,0.07)'; e2.fillRect(BX0 + 10, IY - 24, BX1 - BX0 - 20, 48);
      e2.globalAlpha = 0.6; KINDS.forEach(function (K) { pie(e2, IX[K.id], IY, 14, K.n, false, 0); });
    });
    if (e <= 0) return;
    var k = C.k, n = N[k], g = ease(clamp(e * 2, 0, 1)), d = clamp((e - 0.45) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g; pie(c, PX, PY, PR, n, d > 0, d * (6 + 3 * Math.sin(t * 3)));
    c.globalAlpha = d;
    /* the fraction, one over n, with its two numbers named */
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '900 34px Nunito, sans-serif'; c.fillStyle = GOLD; c.fillText('1', 360, PY - 26);
    nib(c, '#f4f0fa', 3); sline(c, 342, PY, 378, PY);
    c.fillStyle = '#f4f0fa'; c.fillText(String(n), 360, PY + 26);
    c.font = '800 15px Nunito, sans-serif'; c.fillStyle = GOLD; c.fillText('part lit', 308, 132);
    c.fillStyle = '#cfc8e4'; c.fillText(n + ' equal parts', 308, 282);
    c.globalAlpha = 1;
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  var SAY = { half: 'one of two equal parts', third: 'one of three equal parts', quarter: 'one of four equal parts' };
  function scene(c, C, t, play) {
    GG.dr.frame(c, BG, '#e4e0ee', true);
    GG.dr.backdrop(c, '#f4f2f8', '#e6e2ee');
    GG.dr.still(c, 'screen-fractions', 'thing', C.id, FN._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C.id); });
    board(c, C, play ? clamp((t - 0.4) / 2.2, 0, 1) : 0, t);
    if (play) GG.dr.lateLabel(c, label, t, SAY[C.k], 110, 318);
    c.restore();
  }

  /* the key at the side: the three pies */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    pie(c, x, y, 11, N[id], true, 0);
  }
  var effect = GG.dr.keyFx('Its fraction', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var FN = GG.Fractions = GG.dr.kit('fractions', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = FN.order, cardOf = FN.cardOf, kindOf = FN.kindOf;
  GG.pickTable(FN, {
    key: 'fractions', pre: 'fn', per: PER_DAY, order: order, qs: QS, facts: GG.FRACTION_FACTS, next: 'nextCard',
    intro: 'A fraction shows part of a whole that has been cut into equal parts. Cut into two, each part is a half. Into three, a third. Into four, a quarter.',
    q: 'Is the lit part a half, a third or a quarter?',
    run: 'Watch the parts\u2026', more: 'And a question about fractions:',
    at: 'the fractions board'
  });
  GG.tableBase(FN, { label: ['FRACTIONS', 'fractions board'], prompt: ['Tap to find out about halves, thirds and quarters', 'Tap to look at today\u2019s fraction cards'], spot: [157, 1180, -300, 7, true, 2], key: 'fractions', pre: 'fn', hint: 'Near here there is a fractions board. Is each lit part a half, a third or a quarter?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with a pie cut in four, one slice gold, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = 'rgba(210,200,240,0.6)'; c.beginPath(); c.arc(0, -31, 11, 0, TAU); c.fill();
      c.fillStyle = GOLD; c.beginPath(); c.moveTo(0, -31); c.arc(0, -31, 11, -Math.PI / 2, 0); c.closePath(); c.fill();
      c.strokeStyle = '#f4f0fa'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-11, -31); c.lineTo(11, -31); c.moveTo(0, -42); c.lineTo(0, -20); c.stroke();
    }], draw: ['fn-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
