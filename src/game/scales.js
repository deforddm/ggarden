/* Guin's Garden - v1.129: Reading the scales

   A measuring table with a ruler, a thermometer and a force meter on it.
   Each day there are three things to read, one on each: something lying
   along the ruler (sometimes not starting at 0, sometimes on a snapped
   ruler, sometimes so small it is measured in millimetres), a thermometer
   somewhere in the garden, and a force meter with something hanging from
   it. She works out what each small mark is worth, picks the reading from
   three, and then the marks are counted out in steps on the card.

   Every fact was checked (December 2026):
   - Oak National Academy, KS3 science, "Measuring temperature":
     thermometers measure temperature in degrees Celsius (°C); to read a
     glass thermometer accurately your eye needs to be level with the top
     of the coloured liquid; pure ice melts at 0 °C and pure water boils at
     100 °C; the bulb is the part sensitive to temperature; average human
     body temperature 37 °C.
   - Oak, KS2 science, "Thermometers and data loggers": a thermometer
     measures temperature; in the UK we use degrees Celsius.
   - Oak, KS2 science, "Pushes and pulls": force meters, also called
     newton meters, measure the size of a force; forces are measured in
     newtons (N), named after Isaac Newton; inside, a spring stretches.
   - Oak, KS2 maths, "Measuring length and height using cm and mm" and the
     millimetres lessons: there are 10 mm in 1 cm; small objects are
     measured in millimetres.
   - Oak, KS2 maths, "Measure length and height from zero using whole m or
     cm": it is more efficient to start at zero; the length is the
     difference between the numbers at the start and end of the object;
     misconception: reading the number at the end when it does not start
     at zero; a broken ruler with no zero can still be used by finding the
     difference.
   - Oak, KS2 maths, "Become familiar with scales with different
     intervals": intervals are the spaces between given numbers; the scale
     is a number line; and its unit: reading scales marked in different
     intervals uses counting in steps of different sizes.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of nine questions answered (one a day, after the three).
   Saved: Save.data.scales = { days, right (days with all three right),
   best, day, got (that day's answers: puzzle id -> 'a', 'b' or 'c'; 'a'
   is the right one), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the living things table */
  var WAIT = 1725;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = ['ruler', 'thermo', 'force'];

  /* opts[0] is always the right reading; the buttons come in the day's own order */
  var PUZZLES = [
    /* ---- the ruler: lo is the first centimetre on the ruler, span how many it shows ---- */
    { id: 'leaf', kind: 'ruler', name: 'A leaf', thing: 'leaf', lo: 0, span: 12, from: 2, to: 9, sum: '9 \u2212 2 = 7 cm',
      opts: ['7 cm', '9 cm', '11 cm'],
      ask: 'A leaf lies along the ruler, but it does not start at 0. How long is it?',
      says: 'It is 7 centimetres long. The leaf starts at 2 and ends at 9, so its length is the difference: 9 take away 2 is 7.' },
    { id: 'feather', kind: 'ruler', name: 'A feather', thing: 'feather', lo: 0, span: 12, from: 3, to: 11, sum: '11 \u2212 3 = 8 cm',
      opts: ['8 cm', '11 cm', '14 cm'],
      ask: 'A feather lies along the ruler, starting at 3. How long is it?',
      says: 'It is 8 centimetres long. The feather goes from 3 to 11, and the difference between 11 and 3 is 8. The number at its end is not its length, because it did not start at 0.' },
    { id: 'crayon', kind: 'ruler', name: 'A crayon', thing: 'crayon', lo: 3, span: 12, broke: true, from: 4, to: 10, sum: '10 \u2212 4 = 6 cm',
      opts: ['6 cm', '10 cm', '4 cm'],
      ask: 'This ruler has snapped, and its 0 has broken off. Can you still measure the crayon?',
      says: 'Yes: it is 6 centimetres long. With no zero, find the difference between the start and the end: 10 take away 4 is 6.' },
    { id: 'button', kind: 'ruler', name: 'A button', thing: 'button', lo: 0, span: 4, mm: true, from: 0, to: 1.5, sum: '1 cm and 5 mm = 15 mm',
      opts: ['15 mm', '5 mm', '25 mm'],
      ask: 'A button, so small that we measure it in millimetres. The tiny marks are millimetres. How wide is it?',
      says: 'It is 15 millimetres wide. There are 10 millimetres in 1 centimetre, so 1 centimetre and 5 more millimetres make 15 millimetres.' },
    { id: 'shell', kind: 'ruler', name: 'A shell', thing: 'shell', lo: 0, span: 4, mm: true, from: 0, to: 2.3, sum: '2 cm and 3 mm = 23 mm',
      opts: ['23 mm', '32 mm', '20 mm'],
      ask: 'A little shell from the beach. The tiny marks are millimetres. How wide is it?',
      says: 'It is 23 millimetres wide. 2 centimetres is 20 millimetres, and 3 more millimetres make 23.' },
    /* ---- the thermometer: lo and hi are the ends of its scale, step what each small mark is worth ---- */
    { id: 'shed', kind: 'thermo', name: 'The shed wall', scene: 'shed', lo: 0, hi: 20, step: 2, every: 10, val: 14,
      opts: ['14 \u00b0C', '12 \u00b0C', '17 \u00b0C'],
      ask: 'The thermometer on the shed wall. Here each small mark is worth 2 degrees. What does it say?',
      says: 'It says 14 degrees Celsius. From 10, each mark is 2 more: 12, then 14.' },
    { id: 'bowl', kind: 'thermo', name: 'A bowl of water', scene: 'bowl', lo: 0, hi: 50, step: 5, every: 10, val: 35,
      opts: ['35 \u00b0C', '31 \u00b0C', '40 \u00b0C'],
      ask: 'A thermometer in a bowl of warm water. How much is each small mark worth? What does it say?',
      says: 'It says 35 degrees Celsius. There is one mark halfway between 30 and 40, so each mark is worth 5 degrees: 30, then 35.' },
    { id: 'frost', kind: 'thermo', name: 'A frosty morning', scene: 'frost', lo: -10, hi: 10, step: 2, every: 10, val: -4,
      opts: ['\u22124 \u00b0C', '4 \u00b0C', '\u22122 \u00b0C'],
      ask: 'A thermometer out in the garden on a frosty morning. The liquid is below 0. What does it say?',
      says: 'It says minus 4 degrees Celsius. The liquid is two marks below 0, and each mark is worth 2 degrees, so it is 4 degrees below zero.' },
    { id: 'greenhouse', kind: 'thermo', name: 'The greenhouse', scene: 'greenhouse', lo: 10, hi: 30, step: 2, every: 10, val: 26,
      opts: ['26 \u00b0C', '23 \u00b0C', '30 \u00b0C'],
      ask: 'A thermometer in the greenhouse on a sunny day. Each small mark is worth 2 degrees. What does it say?',
      says: 'It says 26 degrees Celsius. Count down from 30 in twos: 28, then 26.' },
    { id: 'tap', kind: 'thermo', name: 'Cold tap water', scene: 'tap', lo: 0, hi: 15, step: 1, every: 5, val: 8,
      opts: ['8 \u00b0C', '12 \u00b0C', '7 \u00b0C'],
      ask: 'A thermometer in a glass of cold water from the tap. Here each small mark is 1 degree. What does it say?',
      says: 'It says 8 degrees Celsius. Count down from 10 in ones: 9, then 8.' },
    /* ---- the force meter: max is the bottom of its scale ---- */
    { id: 'apples', kind: 'force', name: 'A bag of apples', thing: 'apples', max: 10, step: 1, every: 5, val: 7,
      opts: ['7 N', '2 N', '8 N'],
      ask: 'A bag of apples hangs from the force meter. Each small mark is worth 1 newton. What does it show?',
      says: 'It shows 7 newtons. The pointer is 2 marks past 5, and each mark is 1 newton: 6, then 7.' },
    { id: 'bucket', kind: 'force', name: 'A bucket of water', thing: 'bucket', max: 20, step: 2, every: 10, val: 14,
      opts: ['14 N', '12 N', '4 N'],
      ask: 'A bucket of water hangs from the force meter. How much is each small mark worth? What does it show?',
      says: 'It shows 14 newtons. Between 0 and 10 there are 5 spaces, so each mark is worth 2 newtons: 12, then 14.' },
    { id: 'sack', kind: 'force', name: 'A sack of potatoes', thing: 'sack', max: 50, step: 5, every: 10, val: 35,
      opts: ['35 N', '31 N', '40 N'],
      ask: 'A sack of potatoes hangs from a big force meter. How much is each small mark worth? What does it show?',
      says: 'It shows 35 newtons. There is one mark halfway between each pair of numbers, so each mark is worth 5 newtons: 30, then 35.' },
    { id: 'shells', kind: 'force', name: 'A basket of shells', thing: 'basket', max: 10, step: 1, every: 2, val: 3,
      opts: ['3 N', '2 N', '6 N'],
      ask: 'A basket of shells hangs from the force meter. The numbers go up in twos. What does it show?',
      says: 'It shows 3 newtons. The numbers go up in twos, so the mark between 2 and 4 is 3.' },
    { id: 'can', kind: 'force', name: 'A watering can', thing: 'can', max: 20, step: 2, every: 10, val: 6,
      opts: ['6 N', '3 N', '16 N'],
      ask: 'A watering can hangs from the force meter. Each small mark is worth 2 newtons. What does it show?',
      says: 'It shows 6 newtons. Each mark is worth 2 newtons, so count down from 10 in twos: 8, then 6.' }
  ];
  /* the marks are counted out for this long, then the picture holds */
  var RUN = 2.8, HOLD = 2.4;

  var QS = [
    { id: 'unit', q: 'What unit do we use to measure temperature in the UK?',
      opts: ['Degrees Celsius (\u00b0C)', 'Newtons (N)', 'Centimetres (cm)'], right: 0,
      why: 'Thermometers measure temperature in degrees Celsius, written \u00b0C.' },
    { id: 'meter', q: 'What does a force meter measure?',
      opts: ['The size of a force', 'How hot something is', 'How long something is'], right: 0,
      why: 'A force meter, also called a newton meter, measures the size of a force in newtons (N).' },
    { id: 'newton', q: 'Who are newtons named after?',
      opts: ['Isaac Newton', 'A kind of newt', 'A town called Newton'], right: 0,
      why: 'Forces are measured in newtons, named after Isaac Newton.' },
    { id: 'mm', q: 'How many millimetres make 1 centimetre?',
      opts: ['10', '100', '5'], right: 0,
      why: 'There are 10 millimetres in 1 centimetre.' },
    { id: 'eye', q: 'Where should your eye be when you read a glass thermometer?',
      opts: ['Level with the top of the liquid', 'High above it, looking down', 'Down by the bulb'], right: 0,
      why: 'To read a glass thermometer accurately, your eye needs to be level with the top of the coloured liquid.' },
    { id: 'zero', q: 'Your ruler has snapped and its 0 is missing. Can you still measure with it?',
      opts: ['Yes: find the difference', 'No, never', 'Only if it is short'], right: 0,
      why: 'Yes. Find the difference between the numbers at the start and the end of the thing you are measuring.' },
    { id: 'melt', q: 'At what temperature does pure ice melt?',
      opts: ['0 \u00b0C', '10 \u00b0C', '100 \u00b0C'], right: 0,
      why: 'Pure ice melts at 0 \u00b0C, and pure water boils at 100 \u00b0C.' },
    { id: 'spring', q: 'What stretches inside a force meter?',
      opts: ['A spring', 'A rubber band', 'A balloon'], right: 0,
      why: 'Inside a force meter there is a spring. The bigger the pull, the more it stretches.' },
    { id: 'interval', q: 'On a scale, what are the intervals?',
      opts: ['The spaces between the numbers', 'The numbers at each end', 'The colour of the marks'], right: 0,
      why: 'Intervals are the spaces between the numbers on a scale. Count in steps to work out what each one is worth.' }
  ];

  GG.SCALES_FACTS = [
    'Thermometers measure temperature in degrees Celsius, written \u00b0C.',
    'Pure ice melts at 0 \u00b0C and pure water boils at 100 \u00b0C.',
    'To read a glass thermometer, your eye should be level with the top of the coloured liquid.',
    'A force meter, also called a newton meter, measures the size of a force in newtons (N), named after Isaac Newton. Inside, a spring stretches.',
    'There are 10 millimetres in 1 centimetre. Small things are often measured in millimetres.',
    'It is easiest to measure from 0. If something does not start at 0, its length is the difference between the numbers at its start and its end.',
    'Intervals are the spaces between the numbers on a scale. Count in steps to work out what each mark is worth.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function puzzleOf(id) { for (var i = 0; i < PUZZLES.length; i++) if (PUZZLES[i].id === id) return PUZZLES[i]; return null; }
  function numText(v) { return v < 0 ? '\u2212' + (-v) : String(v); }
  /* today's three, in the day's own order: one on each */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('scales-order', PUZZLES.length) : PUZZLES.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var P = PUZZLES[o[i]];
      if (!out.some(function (U) { return U.kind === P.kind; })) out.push(P);
    }
    return out;
  }
  function choicesOf(P) {
    var k = GG.answerOrder ? GG.answerOrder('scales-opt-' + P.id, P.opts.length) : [0, 1, 2];
    return k.map(function (i) { return { id: 'abc'.charAt(i), label: P.opts[i] }; });
  }
  /* the labelled number nearest the reading, and the steps counted from it */
  function steps(P) {
    var base = Math.round(P.val / P.every) * P.every, out = [], s = P.val > base ? P.step : -P.step, v;
    if (Math.abs(P.val - base) === Math.abs(P.val - (base - P.every)) && base > P.val) base -= P.every, s = P.step;
    for (v = base + s; s > 0 ? v <= P.val : v >= P.val; v += s) out.push(v);
    return { base: base, list: out };
  }

  /* ---------------------------- the ruler ---------------------------- */
  var RX0 = 60, RW = 480, RY = 250;
  function rx(P, cm) { return RX0 + (cm - P.lo) * RW / P.span; }
  function drawRulerThing(c, id, x1, x2, y) {
    var w = x2 - x1, i;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    if (id === 'leaf') {
      c.strokeStyle = '#4a7a2a'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(x1, y); c.lineTo(x1 + w * 0.14, y); c.stroke();
      c.fillStyle = '#6aaa3a';
      c.beginPath(); c.moveTo(x1 + w * 0.12, y);
      c.quadraticCurveTo(x1 + w * 0.5, y - w * 0.3, x2, y);
      c.quadraticCurveTo(x1 + w * 0.5, y + w * 0.3, x1 + w * 0.12, y); c.fill();
      c.strokeStyle = '#4a8a2a'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(x1 + w * 0.12, y); c.lineTo(x2 - 4, y); c.stroke();
      for (i = 1; i < 5; i++) { var vx = x1 + w * (0.14 + i * 0.16); c.beginPath(); c.moveTo(vx, y); c.lineTo(vx + w * 0.07, y - w * 0.09); c.moveTo(vx, y); c.lineTo(vx + w * 0.07, y + w * 0.09); c.stroke(); }
    } else if (id === 'feather') {
      c.fillStyle = '#c8bcd8';
      c.beginPath(); c.moveTo(x1 + w * 0.12, y);
      c.quadraticCurveTo(x1 + w * 0.5, y - 64, x2, y - 2);
      c.quadraticCurveTo(x1 + w * 0.5, y + 50, x1 + w * 0.12, y); c.fill();
      c.strokeStyle = '#9a8cb0'; c.lineWidth = 1.4;
      for (i = 1; i < 14; i++) { var fx = x1 + w * (0.12 + i * 0.06), fh = Math.sin(i / 14 * Math.PI); c.beginPath(); c.moveTo(fx, y); c.lineTo(fx + 14, y - 30 * fh); c.moveTo(fx, y); c.lineTo(fx + 12, y + 23 * fh); c.stroke(); }
      c.strokeStyle = '#6a5a80'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(x1, y + 1); c.lineTo(x2, y - 2); c.stroke();
    } else if (id === 'crayon') {
      c.fillStyle = '#3a7ad8'; c.fillRect(x1, y - 11, w - 26, 22);
      c.beginPath(); c.moveTo(x2 - 26, y - 11); c.lineTo(x2, y); c.lineTo(x2 - 26, y + 11); c.fill();
      c.fillStyle = '#f4ecd0'; c.fillRect(x1 + w * 0.1, y - 11, w * 0.62, 22);
      c.fillStyle = '#3a7ad8'; c.fillRect(x1 + w * 0.1, y - 3, w * 0.62, 6);
      c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(x1, y - 10, w - 26, 4);
    } else if (id === 'button') {
      /* the small things sit on the line y, and their ends are halfway up */
      var r = w / 2, cx = x1 + r;
      y -= r;
      c.fillStyle = '#d8584a'; ell(c, cx, y, r, r);
      c.fillStyle = '#c0483c'; ell(c, cx, y, r * 0.78, r * 0.78);
      c.fillStyle = '#f0dcc8'; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (p) { ell(c, cx + p[0] * r * 0.22, y + p[1] * r * 0.22, r * 0.1, r * 0.1); });
    } else if (id === 'shell') {
      var R = w / 2 / Math.cos(Math.PI * 0.08), sx = x1 + w / 2, hy = y;
      c.fillStyle = '#f2c8a0';
      c.beginPath(); c.moveTo(sx, hy);
      c.arc(sx, hy, R, Math.PI * 1.08, Math.PI * 1.92); c.closePath(); c.fill();
      c.strokeStyle = '#c8885a'; c.lineWidth = 2;
      for (i = 0; i <= 8; i++) { var a = Math.PI * (1.1 + i * 0.1); c.beginPath(); c.moveTo(sx, hy); c.lineTo(sx + Math.cos(a) * R * 0.98, hy + Math.sin(a) * R * 0.98); c.stroke(); }
      c.fillStyle = '#e0a878'; c.fillRect(sx - R * 0.16, hy - R * 0.12, R * 0.32, R * 0.12);
      y = hy - R * Math.sin(Math.PI * 0.08);
    }
    c.restore();
    return y;
  }
  function drawRuler(c, P, f) {
    var i, x0 = rx(P, P.lo) - 14, x1 = rx(P, P.lo + P.span) + 14;
    /* the ruler, with a jagged end where it snapped */
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x0 + 4, RY + 4, x1 - x0, 70);
    c.fillStyle = '#f2d98a';
    c.beginPath();
    if (P.broke) { c.moveTo(x0 + 6, RY); for (i = 0; i <= 7; i++) c.lineTo(x0 + (i % 2 ? 0 : 10), RY + i * 10); c.lineTo(x1, RY + 70); c.lineTo(x1, RY); }
    else { c.rect(x0, RY, x1 - x0, 70); }
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x0 + (P.broke ? 10 : 0), RY, x1 - x0 - (P.broke ? 10 : 0), 5);
    c.strokeStyle = '#4a3a1a'; c.fillStyle = '#4a3a1a'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '800 18px Nunito, sans-serif';
    for (i = P.lo * 10; i <= (P.lo + P.span) * 10; i++) {
      var x = rx(P, i / 10), cm = i % 10 === 0, half = i % 5 === 0;
      c.lineWidth = cm ? 2.2 : half ? 1.6 : 1.1;
      c.beginPath(); c.moveTo(x, RY); c.lineTo(x, RY + (cm ? 26 : half ? 18 : 11)); c.stroke();
      if (cm) c.fillText(String(i / 10), x, RY + 44);
    }
    c.font = '800 16px Nunito, sans-serif'; c.fillText('cm', x1 - 22, RY + 60);
    /* the thing, with dotted lines down from each end */
    var a = rx(P, P.from), b = rx(P, P.to), ty = drawRulerThing(c, P.thing, a, b, P.mm ? RY - 12 : 212);
    c.save(); c.setLineDash([4, 4]); c.strokeStyle = 'rgba(90,60,30,0.7)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(a, ty); c.lineTo(a, RY); c.moveTo(b, ty); c.lineTo(b, RY); c.stroke(); c.restore();
    /* counted out: a bracket under the ruler, and the sum */
    if (f > 0) {
      var k = clamp(f / 0.5, 0, 1), m = (a + b) / 2;
      c.strokeStyle = '#c0582a'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(m - (m - a) * k, RY + 82); c.lineTo(m + (b - m) * k, RY + 82); c.stroke();
      if (k >= 1) { c.beginPath(); c.moveTo(a, RY + 74); c.lineTo(a, RY + 90); c.moveTo(b, RY + 74); c.lineTo(b, RY + 90); c.stroke(); }
      if (f > 0.5) {
        c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(clamp(m, 150, 450) - 120, RY + 94, 240, 34);
        c.fillStyle = '#a0461e'; c.font = '800 20px Nunito, sans-serif'; c.fillText(P.sum, clamp(m, 150, 450), RY + 111, 230);
      }
    }
  }

  /* ---------------------------- the thermometer ---------------------------- */
  var TX = 150, TY0 = 70, TY1 = 322;
  function ty(P, v) { return TY1 - (v - P.lo) / (P.hi - P.lo) * (TY1 - TY0); }
  function drawScene(c, id, x, y, w, h) {
    var i;
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    if (id === 'shed') {
      c.fillStyle = '#9ad0f0'; c.fillRect(x, y, w, h);
      c.fillStyle = '#ffe070'; ell(c, x + w - 40, y + 34, 22, 22);
      c.fillStyle = '#8a5a34'; c.fillRect(x + 30, y + 60, w - 60, h - 60);
      c.fillStyle = '#7a4a28'; for (i = 0; i < 8; i++) c.fillRect(x + 30 + i * (w - 60) / 8, y + 60, 2, h - 60);
      c.fillStyle = '#6a3a20'; c.beginPath(); c.moveTo(x + 18, y + 64); c.lineTo(x + w / 2, y + 20); c.lineTo(x + w - 18, y + 64); c.fill();
      c.fillStyle = '#d8eef8'; c.fillRect(x + w - 120, y + 100, 60, 50);
      c.strokeStyle = '#5a3018'; c.lineWidth = 4; c.strokeRect(x + w - 120, y + 100, 60, 50);
      c.beginPath(); c.moveTo(x + w - 90, y + 100); c.lineTo(x + w - 90, y + 150); c.stroke();
      c.fillStyle = '#ffffff'; c.fillRect(x + 64, y + 96, 16, 90); c.fillStyle = '#d8342c'; c.fillRect(x + 70, y + 130, 4, 52); ell(c, x + 72, y + 186, 7, 7);
      c.fillStyle = '#5aa63a'; c.fillRect(x, y + h - 20, w, 20);
    } else if (id === 'bowl') {
      c.fillStyle = '#f4e8d0'; c.fillRect(x, y, w, h);
      c.fillStyle = '#c8b090'; c.fillRect(x, y + h - 60, w, 60);
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x + 40, y + 140); c.quadraticCurveTo(x + w / 2, y + 290, x + w - 40, y + 140); c.fill();
      c.fillStyle = '#7ac0e8'; ell(c, x + w / 2, y + 142, w / 2 - 44, 14);
      c.fillStyle = '#e8e8ee'; ell(c, x + w / 2, y + 140, w / 2 - 40, 6);
      c.fillStyle = '#7ac0e8'; ell(c, x + w / 2, y + 142, w / 2 - 46, 11);
      c.fillStyle = '#ffffff'; c.fillRect(x + w / 2 + 30, y + 40, 14, 110); c.fillStyle = '#d8342c'; c.fillRect(x + w / 2 + 35, y + 80, 4, 66); ell(c, x + w / 2 + 37, y + 148, 7, 7);
    } else if (id === 'frost') {
      c.fillStyle = '#cfe2f2'; c.fillRect(x, y, w, h);
      c.fillStyle = '#f4f8fc'; c.fillRect(x, y + h - 90, w, 90);
      c.strokeStyle = '#e8f0f8'; c.lineWidth = 3;
      for (i = 0; i < 30; i++) { var gx = x + 6 + i * (w - 12) / 29; c.beginPath(); c.moveTo(gx, y + h - 40); c.lineTo(gx + (i % 3 - 1) * 6, y + h - 80 - (i % 4) * 8); c.stroke(); }
      c.fillStyle = '#ffffff';
      for (i = 0; i < 14; i++) { var px = x + 20 + (i * 53) % (w - 40), py = y + 24 + (i * 37) % (h - 140); c.fillRect(px - 5, py - 1, 10, 2); c.fillRect(px - 1, py - 5, 2, 10); }
      c.fillStyle = '#8a6a4a'; c.fillRect(x + w - 90, y + 70, 10, h - 150);
      c.fillStyle = '#ffffff'; c.fillRect(x + w - 92, y + 90, 14, 70); c.fillStyle = '#d8342c'; ell(c, x + w - 85, y + 160, 6, 6);
    } else if (id === 'greenhouse') {
      c.fillStyle = '#bfe6c8'; c.fillRect(x, y, w, h);
      c.fillStyle = '#fff4a0'; ell(c, x + 40, y + 30, 20, 20);
      c.strokeStyle = '#ffffff'; c.lineWidth = 5;
      for (i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(x + i * w / 4, y); c.lineTo(x + i * w / 4, y + h); c.stroke(); }
      c.beginPath(); c.moveTo(x, y + 60); c.lineTo(x + w, y + 60); c.stroke();
      c.fillStyle = '#8a5a3a'; c.fillRect(x + 20, y + h - 40, w - 40, 40);
      for (i = 0; i < 3; i++) {
        var px2 = x + 60 + i * (w - 120) / 2;
        c.strokeStyle = '#3a8a2a'; c.lineWidth = 4; c.beginPath(); c.moveTo(px2, y + h - 40); c.lineTo(px2, y + 90); c.stroke();
        c.fillStyle = '#4a9a3a'; ell(c, px2 - 14, y + 150, 16, 8, 0.4); ell(c, px2 + 14, y + 120, 16, 8, -0.4); ell(c, px2 - 12, y + 200, 16, 8, 0.4);
        c.fillStyle = '#e0402a'; ell(c, px2 + 10, y + 170, 9, 9); ell(c, px2 - 8, y + 230, 8, 8);
      }
    } else if (id === 'tap') {
      c.fillStyle = '#e0ecf4'; c.fillRect(x, y, w, h);
      c.fillStyle = '#b8c8d4'; c.fillRect(x, y + h - 70, w, 70);
      c.fillStyle = '#a8b0b8'; c.fillRect(x + 50, y + 40, 16, 50); c.fillRect(x + 50, y + 40, 80, 16);
      c.fillStyle = '#90989f'; c.fillRect(x + 118, y + 52, 14, 22);
      c.fillStyle = 'rgba(200,230,250,0.6)'; c.fillRect(x + w - 150, y + 120, 80, 112);
      c.fillStyle = 'rgba(120,180,230,0.6)'; c.fillRect(x + w - 146, y + 150, 72, 78);
      c.strokeStyle = '#8aa0b0'; c.lineWidth = 2; c.strokeRect(x + w - 150, y + 120, 80, 112);
      c.fillStyle = '#ffffff'; c.fillRect(x + w - 118, y + 70, 12, 140); c.fillStyle = '#d8342c'; c.fillRect(x + w - 114, y + 180, 4, 26); ell(c, x + w - 112, y + 210, 6, 6);
    }
    c.restore();
  }
  function drawThermo(c, P, f) {
    var i, v;
    /* the board it is fixed to */
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(84, 44, 156, 346);
    c.fillStyle = '#ffffff'; c.fillRect(80, 40, 156, 346);
    c.fillStyle = '#3a3a3a'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('\u00b0C', TX - 36, 58);
    /* the glass tube and its bulb */
    c.fillStyle = '#eef4f8'; c.fillRect(TX - 8, TY0 - 12, 16, TY1 - TY0 + 32);
    c.strokeStyle = '#9aaab4'; c.lineWidth = 2; c.strokeRect(TX - 8, TY0 - 12, 16, TY1 - TY0 + 32);
    c.fillStyle = '#d8342c'; ell(c, TX, 356, 17, 17);
    c.fillRect(TX - 4, ty(P, P.val), 8, 356 - ty(P, P.val));
    c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, TX - 5, 351, 5, 6);
    /* the scale on its right */
    c.strokeStyle = '#2a2a2a'; c.fillStyle = '#2a2a2a'; c.textAlign = 'left';
    for (v = P.lo; v <= P.hi + 0.001; v += P.step) {
      var y = ty(P, v), big = Math.abs(v % P.every) < 0.001;
      c.lineWidth = big ? 2.4 : 1.6;
      c.beginPath(); c.moveTo(TX + 10, y); c.lineTo(TX + (big ? 34 : 22), y); c.stroke();
      if (big) { c.font = '800 19px Nunito, sans-serif'; c.fillText(numText(v), TX + 40, y + 1); }
    }
    /* counted out in steps, on the left of the tube */
    if (f > 0) {
      var S = steps(P), n = S.list.length;
      c.fillStyle = '#c0582a'; c.textAlign = 'right'; c.font = '800 15px Nunito, sans-serif';
      c.strokeStyle = '#c0582a'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(TX - 12, ty(P, S.base)); c.lineTo(TX - 22, ty(P, S.base)); c.stroke();
      for (i = 0; i < n; i++) {
        if (f < (i + 1) / (n + 1)) break;
        var yy = ty(P, S.list[i]);
        c.beginPath(); c.moveTo(TX - 12, yy); c.lineTo(TX - 22, yy); c.stroke();
        c.fillText(numText(S.list[i]), TX - 26, yy + 1);
      }
    }
    /* where it is */
    drawScene(c, P.scene, 270, 48, 310, 264);
    c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.strokeRect(270, 48, 310, 264);
  }

  /* ---------------------------- the force meter ---------------------------- */
  var FX = 150, SY0 = 82, SY1 = 282;
  function sy(P, v) { return SY0 + v / P.max * (SY1 - SY0); }
  function drawHanging(c, id, x, y) {
    var i;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = '#6a6a6a'; c.lineWidth = 2.5;
    if (id === 'apples') {
      c.beginPath(); c.moveTo(x, y); c.lineTo(x - 30, y + 26); c.moveTo(x, y); c.lineTo(x + 30, y + 26); c.stroke();
      [[-22, 40], [0, 36], [22, 40], [-12, 60], [12, 60], [0, 78]].forEach(function (p) {
        c.fillStyle = '#d8342c'; ell(c, x + p[0], y + p[1], 14, 13);
        c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, x + p[0] - 5, y + p[1] - 4, 4, 3);
        c.strokeStyle = '#6a4a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + p[0], y + p[1] - 11); c.lineTo(x + p[0] + 2, y + p[1] - 16); c.stroke();
      });
      c.strokeStyle = 'rgba(250,240,210,0.55)'; c.lineWidth = 1;
      for (i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x + i * 14, y + 24); c.lineTo(x + i * 9, y + 92); c.stroke(); }
    } else if (id === 'bucket') {
      c.beginPath(); c.moveTo(x, y); c.lineTo(x - 30, y + 24); c.moveTo(x, y); c.lineTo(x + 30, y + 24); c.stroke();
      c.fillStyle = '#8a98a8'; c.beginPath(); c.moveTo(x - 32, y + 24); c.lineTo(x + 32, y + 24); c.lineTo(x + 24, y + 86); c.lineTo(x - 24, y + 86); c.fill();
      c.fillStyle = '#5aaee8'; ell(c, x, y + 26, 30, 5);
      c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(x - 26, y + 36, 6, 44);
    } else if (id === 'sack') {
      c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 14); c.stroke();
      c.fillStyle = '#b8935a'; c.beginPath(); c.moveTo(x - 8, y + 14); c.lineTo(x + 8, y + 14); c.quadraticCurveTo(x + 46, y + 50, x + 34, y + 90); c.lineTo(x - 34, y + 90); c.quadraticCurveTo(x - 46, y + 50, x - 8, y + 14); c.fill();
      c.fillStyle = '#8a6a3a'; c.fillRect(x - 10, y + 16, 20, 5);
      c.fillStyle = 'rgba(80,60,30,0.3)'; for (i = 0; i < 4; i++) c.fillRect(x - 28 + i * 16, y + 40, 2, 44);
    } else if (id === 'basket') {
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 40, y + 10, x - 34, y + 40); c.moveTo(x, y); c.quadraticCurveTo(x + 40, y + 10, x + 34, y + 40); c.stroke();
      c.fillStyle = '#f2c8a0'; ell(c, x - 14, y + 38, 10, 8); ell(c, x + 12, y + 36, 9, 8); ell(c, x, y + 40, 8, 7);
      c.fillStyle = '#c8955a'; c.beginPath(); c.moveTo(x - 36, y + 40); c.lineTo(x + 36, y + 40); c.lineTo(x + 28, y + 82); c.lineTo(x - 28, y + 82); c.fill();
      c.strokeStyle = '#9a6a3a'; c.lineWidth = 2;
      for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x - 34 + i * 2, y + 50 + i * 9); c.lineTo(x + 34 - i * 2, y + 50 + i * 9); c.stroke(); }
    } else if (id === 'can') {
      c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 18); c.stroke();
      c.fillStyle = '#4aa05a'; c.fillRect(x - 26, y + 30, 52, 56);
      c.strokeStyle = '#4aa05a'; c.lineWidth = 7; c.beginPath(); c.moveTo(x - 18, y + 30); c.quadraticCurveTo(x, y + 10, x + 18, y + 30); c.stroke();
      c.lineWidth = 8; c.beginPath(); c.moveTo(x + 24, y + 70); c.lineTo(x + 56, y + 40); c.stroke();
      c.fillStyle = '#3a8a4a'; ell(c, x + 58, y + 38, 8, 5, -0.7);
    }
    c.restore();
  }
  /* the meter itself, so the close-up can draw it again, larger */
  function drawMeter(c, P, f) {
    var v, i, py = sy(P, P.val);
    c.strokeStyle = '#5a5a5a'; c.lineWidth = 3;
    c.beginPath(); c.arc(FX, 44, 9, 0, TAU); c.stroke();
    c.fillStyle = '#d0d8e0'; c.fillRect(FX - 28, 56, 56, 240);
    c.fillStyle = '#fbfdff'; c.fillRect(FX - 20, 64, 40, 226);
    /* the spring, stretched down to the pointer */
    c.strokeStyle = '#8a8a8a'; c.lineWidth = 2;
    var top = 66, bot = py - 4, coils = 12;
    c.beginPath(); c.moveTo(FX - 8, top);
    for (i = 1; i <= coils; i++) c.lineTo(FX - 8 + (i % 2 ? 10 : -10) * 0.6, top + (bot - top) * i / coils);
    c.stroke();
    /* the scale */
    c.strokeStyle = '#2a2a2a'; c.fillStyle = '#2a2a2a'; c.textAlign = 'left'; c.textBaseline = 'middle';
    for (v = 0; v <= P.max + 0.001; v += P.step) {
      var y = sy(P, v), big = Math.abs(v % P.every) < 0.001;
      c.lineWidth = big ? 2.4 : 1.6;
      c.beginPath(); c.moveTo(FX + 20, y); c.lineTo(FX + (big ? 2 : 10), y); c.stroke();
      if (big) { c.font = '800 19px Nunito, sans-serif'; c.fillText(String(v), FX + 34, y + 1); }
    }
    c.font = '800 16px Nunito, sans-serif'; c.fillText('N', FX + 34, 62);
    /* the pointer, and the hook under it */
    c.fillStyle = '#d8342c'; c.fillRect(FX - 18, py - 3, 38, 6);
    c.strokeStyle = '#7a7a7a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(FX - 8, py); c.lineTo(FX - 8, 298); c.lineTo(FX, 298); c.lineTo(FX, 304); c.stroke();
    if (f > 0) {
      var S = steps(P), n = S.list.length;
      c.fillStyle = '#c0582a'; c.textAlign = 'right'; c.font = '800 16px Nunito, sans-serif';
      for (i = 0; i < n; i++) {
        if (f < (i + 1) / (n + 1)) break;
        c.fillText(String(S.list[i]), FX - 32, sy(P, S.list[i]) + 1);
      }
    }
  }
  var LX = 440, LY = 176, LR = 118, LZ = 1.8;
  function drawForce(c, P, f) {
    drawMeter(c, P, f);
    drawHanging(c, P.thing, FX, 304);
    /* a closer look at the pointer */
    var py = sy(P, P.val);
    c.save();
    c.beginPath(); c.arc(LX, LY, LR, 0, TAU); c.clip();
    c.fillStyle = '#fbfdff'; c.fillRect(LX - LR, LY - LR, LR * 2, LR * 2);
    c.translate(LX, LY); c.scale(LZ, LZ); c.translate(-(FX + 8), -py);
    drawMeter(c, P, f);
    c.restore();
    c.strokeStyle = '#7a5a3a'; c.lineWidth = 9; c.beginPath(); c.arc(LX, LY, LR, 0, TAU); c.stroke();
    c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(LX + LR * 0.72, LY + LR * 0.72); c.lineTo(LX + LR * 1.02, LY + LR * 1.02); c.stroke(); c.lineCap = 'butt';
  }

  /* ------------------------------------------------------------------ */
  var RS = GG.Scales = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, scales: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PUZZLES: PUZZLES, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, choicesOf: choicesOf, steps: steps,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 56, -1180, -300, 4, true, 2); },
    labelOf: function () { return ['READ', 'measuring table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the measuring table' : 'Tap to look at today\u2019s measuring table';
    },

    /* ---------- in the world ---------- */
    /* a table with a ruler, a thermometer and a force meter on it, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        /* the ruler lying flat */
        c.fillStyle = '#f2d98a'; c.fillRect(-20, -17, 20, 3);
        c.fillStyle = '#4a3a1a'; for (var i = 0; i < 6; i++) c.fillRect(-19 + i * 3.6, -17, 0.6, 1.4);
        /* the thermometer standing up */
        c.fillStyle = '#ffffff'; c.fillRect(4, -32, 5, 18);
        c.fillStyle = '#d8342c'; c.fillRect(6, -24, 1.2, 9); ell(c, 6.6, -15.5, 1.6, 1.6);
        /* the force meter on a little stand */
        c.fillStyle = '#7a7a7a'; c.fillRect(13, -36, 1.4, 22); c.fillRect(13, -36, 7, 1.4);
        c.fillStyle = '#d0d8e0'; c.fillRect(17.5, -34, 4, 11);
        c.fillStyle = '#d8342c'; c.fillRect(17.5, -28, 4, 1);
        c.fillStyle = '#4aa05a'; c.fillRect(17, -21, 5, 4);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('rs-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var P = v.run || (v.stage === 'guess' ? this.nextPuzzle() : null), t = -1;
      if (!P && v.last) P = puzzleOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      var f = t < 0 ? 0 : clamp(t / (RUN * 0.85), 0, 1);
      c.fillStyle = '#e8d4b0'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#d8c098'; for (i = 0; i < 8; i++) c.fillRect(0, 40 + i * 48, CW, 2);
      if (P.kind === 'ruler') drawRuler(c, P, f);
      else if (P.kind === 'thermo') drawThermo(c, P, f);
      else drawForce(c, P, f);
      var G = this.got();
      /* once counted out: the reading, with a tick or a cross */
      if (t >= RUN) {
        var ok = G[P.id] === 'a';
        var bx = P.kind === 'ruler' ? (P.mm ? 460 : 300) : P.kind === 'thermo' ? 425 : 450, by = P.kind === 'ruler' ? (P.mm ? 120 : 98) : P.kind === 'thermo' ? 354 : 344;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(bx - 110, by - 17, 220, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 20px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(P.opts[0] + (ok ? '  \u2713' : '  \u2717'), bx, by, 210);
      }
      /* the three things along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === 'a'; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.2)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(RS, {
    key: 'scales', pre: 'rs', per: PER_DAY, order: order, qs: QS, facts: GG.SCALES_FACTS, next: 'nextPuzzle',
    right: function () { return 'a'; },
    choices: function (P) { return choicesOf(P); },
    ask: function (n, P) {
      return (n === 1 ? 'Before you read a scale, work out what each small mark is worth: count in steps between the numbers. ' : '') +
        'Reading ' + n + ' of 3: ' + P.ask;
    },
    run: 'Counting the marks\u2026', more: 'And a question about measuring:',
    rest: 'Those were today\u2019s three readings. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three readings for today. You read ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the measuring table: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(RS, { key: 'scales', pre: 'rs', hint: 'Near here there is a table with a ruler, a thermometer and a force meter on it. Can you read each one?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
