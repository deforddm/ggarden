/* Guin's Garden - v1.289: Even, multiple of 3, both or neither?

   A Venn diagram board: on the left of the card, something to count, like
   the wheels of a bicycle, the legs of a beetle, the hours in a day or the
   dots on a die; on the right, a dark board with a Venn diagram on it, two
   circles that overlap inside a box: the left one for even numbers, the
   right one for multiples of 3. Each day three cards come up, one at a
   time, out of twelve, and she says where the number goes: in the left
   circle only, in the right circle only, where they overlap, or outside
   both. Then that part of the diagram lights up in gold and the number
   drops into it. It goes with the prime number board (v1.237), which
   sorts numbers by how their tiles can be laid out, and the number
   pattern board (v1.241); neither shows two groups that overlap.
   Every fact was checked (December 2026):
   - MacTutor (University of St Andrews), John Venn, from the Oxford
     Dictionary of National Biography: his "international reputation
     depends upon his 1880 contribution to the use of diagrams" (On the
     Diagrammatic and Mechanical Representation of Propositions and
     Reasonings); the diagrams use overlapping circles; he was a fellow of
     Gonville and Caius College, Cambridge.
   - OpenStax Prealgebra 2e, 2.4 "Find multiples and factors": a number is
     a multiple of n if it is the product of a counting number and n; it
     is divisible by 2 "if the last digit is 0, 2, 4, 6, or 8", by 3 "if
     the sum of the digits is divisible by 3" and by 6 "if divisible by
     both 2 and 3".
   - Online Etymology Dictionary, "tricycle": a three-wheeled vehicle;
     bicycle, 1868, from bi- "two" and Greek kyklos "circle, wheel".
     Merriam-Webster, "unicycle": a vehicle that has a single wheel.
   - InformedHealth.org (IQWiG), "How do our feet work?": "The freely
     movable part of your foot is made up of five toes."
   - Every insect has six legs (the insect body board, v1.200), a
     butterfly has two pairs of wings (the insect group board, v1.285) and
     a seven-spot ladybird has seven black spots (Woodland Trust).
   - A day has 24 hours and an hour 60 minutes (the units of time board,
     v1.261); an ordinary die is numbered 1 to 6 (Wolfram MathWorld,
     "Dice").
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.venn = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, words = GG.dr.words;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6525;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'even', name: 'Even', short: 'Even', secret: 'Left circle only' },
    { id: 'three', name: 'Multiple of 3', short: '3s', secret: 'Right circle only' },
    { id: 'both', name: 'Both', short: 'Both', secret: 'Where they overlap' },
    { id: 'neither', name: 'Neither', short: 'Neither', secret: 'Outside both circles' }
  ];
  /* n: the number the card counts */
  var CARDS = [
    { id: 'bike', k: 'even', n: 2, name: 'Bicycle wheels', ask: 'How many wheels an ordinary bicycle has.',
      says: 'Even! A bicycle has 2 wheels, and 2 is even but not a multiple of 3. Bi means two.' },
    { id: 'wings', k: 'even', n: 4, name: 'Butterfly wings', ask: 'How many wings a butterfly has, counting both pairs.',
      says: 'Even! A butterfly has two pairs of wings, 4 in all, and 4 is not a multiple of 3.' },
    { id: 'toes', k: 'even', n: 10, name: 'Toes on two feet', ask: 'All the toes on both of your feet, counted together.',
      says: 'Even! Each foot has five toes, so two feet have 10, and 10 is not a multiple of 3.' },
    { id: 'trike', k: 'three', n: 3, name: 'Tricycle wheels', ask: 'How many wheels a tricycle has.',
      says: 'Multiple of 3! A tricycle has 3 wheels. Tri means three, and 3 is odd, so it is not even.' },
    { id: 'quarter', k: 'three', n: 15, name: 'A quarter of an hour', ask: 'How many minutes there are in a quarter of an hour.',
      says: 'Multiple of 3! A quarter of an hour is 15 minutes, which is 5 threes, and 15 is odd.' },
    { id: 'die', k: 'three', n: 21, name: 'Every dot on a die', ask: 'All the dots on one ordinary die, added up.',
      says: 'Multiple of 3! 1 + 2 + 3 + 4 + 5 + 6 = 21, which is 7 threes, and 21 is odd.' },
    { id: 'beetle', k: 'both', n: 6, name: 'Legs on a beetle', ask: 'How many legs a beetle walks on.',
      says: 'Both! A beetle is an insect, with 6 legs, and 6 is even and a multiple of 3.' },
    { id: 'clock', k: 'both', n: 12, name: 'Numbers on a clock', ask: 'How many numbers go round an ordinary clock face.',
      says: 'Both! A clock face has 12 numbers, and 12 is even and 4 threes.' },
    { id: 'day', k: 'both', n: 24, name: 'Hours in a day', ask: 'How many hours there are in one whole day and night.',
      says: 'Both! A day has 24 hours, and 24 is even and 8 threes.' },
    { id: 'uni', k: 'neither', n: 1, name: 'A unicycle', ask: 'How many wheels a unicycle has.',
      says: 'Neither! A unicycle has just 1 wheel, and 1 is odd and not a multiple of 3.' },
    { id: 'foot', k: 'neither', n: 5, name: 'Toes on one foot', ask: 'How many toes there are on one foot.',
      says: 'Neither! One foot has 5 toes, and 5 is odd and not a multiple of 3.' },
    { id: 'spots', k: 'neither', n: 7, name: 'Ladybird spots', ask: 'How many black spots a seven-spot ladybird has on its back.',
      says: 'Neither! It has 7 spots, and 7 is odd and not a multiple of 3.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'what', q: 'What does a Venn diagram use to sort things?',
      opts: ['Overlapping circles', 'A row of boxes', 'A ladder of bars'], right: 0,
      why: 'A Venn diagram sorts things with circles that overlap, so a thing can be in one group, both or neither.' },
    { id: 'venn', q: 'Who wrote about these diagrams in 1880?',
      opts: ['John Venn', 'Isaac Newton', 'Ada Lovelace'], right: 0,
      why: 'John Venn, a mathematician at Cambridge, wrote about these diagrams in 1880.' },
    { id: 'overlap', q: 'Where does a number go if it is in both groups?',
      opts: ['Where the circles overlap', 'In just one of the circles', 'Outside both circles'], right: 0,
      why: 'A number in both groups goes in the middle, where the two circles overlap.' },
    { id: 'outside', q: 'Which number goes outside both circles?',
      opts: ['7', '6', '4'], right: 0,
      why: '7 is odd and not a multiple of 3, so it is in neither circle. 4 and 6 are even.' },
    { id: 'twelve', q: 'Where does 12 go?',
      opts: ['Where they overlap', 'Left circle only', 'Right circle only'], right: 0,
      why: '12 is even and a multiple of 3, so it goes where the circles overlap.' },
    { id: 'digits', q: 'Which of these is a multiple of 3?',
      opts: ['21', '22', '25'], right: 0,
      why: 'The digits of 21 add up to 3, so 21 is a multiple of 3. It is 7 threes.' },
    { id: 'six', q: 'A number in the overlap is always a multiple of what?',
      opts: ['6', '5', '4'], right: 0,
      why: 'A number that is a multiple of both 2 and 3 is always a multiple of 6.' },
    { id: 'last', q: 'Which last digit shows that a number is even?',
      opts: ['8', '5', '7'], right: 0,
      why: 'A number is even if its last digit is 0, 2, 4, 6 or 8.' }
  ];
  GG.VENN_FACTS = [
    'A Venn diagram sorts things with circles that overlap. Things in both groups go where the circles overlap, and things in neither go outside them.',
    'John Venn, a mathematician at Cambridge, wrote about these diagrams in 1880.',
    'A number is even, a multiple of 2, if its last digit is 0, 2, 4, 6 or 8.',
    'A number is a multiple of 3 if its digits add up to a multiple of 3, like 21: 2 + 1 = 3.',
    'A number that is a multiple of both 2 and 3 is a multiple of 6, like 6, 12 and 24.',
    'Bi means two and tri means three, so a bicycle has two wheels and a tricycle three. A unicycle has just one.',
    'Each of your feet has five toes.',
    'Every insect has six legs, and a butterfly has two pairs of wings.',
    'A seven-spot ladybird has seven black spots on its red wing cases.'
  ];

  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function wheel(c, x, y, r) {
    nib(c, '#2a2a30', 5); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    nib(c, '#9aa0aa', 1.5); for (var i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, x, y, x + Math.cos(a) * (r - 3), y + Math.sin(a) * (r - 3)); }
    c.fillStyle = '#5a5e66'; circ(c, x, y, 4);
  }
  function foot(c, x, y, s, flip) {
    c.save(); c.translate(x, y); if (flip) c.scale(-1, 1);
    var T = [[-11, -40, 9], [3, -45, 7], [13, -41, 6], [21, -34, 5.5], [27, -25, 5]], i;
    nib(c, '#b07a58', 2.5);
    for (i = 0; i < T.length; i++) { c.fillStyle = '#f0c8a8'; c.beginPath(); c.arc(T[i][0] * s, T[i][1] * s, T[i][2] * s, 0, TAU); c.fill(); c.stroke(); }
    c.beginPath(); c.moveTo(-18 * s, 40 * s); c.quadraticCurveTo(-26 * s, 0, -17 * s, -28 * s); c.quadraticCurveTo(2 * s, -36 * s, 24 * s, -20 * s); c.quadraticCurveTo(27 * s, 10 * s, 14 * s, 44 * s); c.quadraticCurveTo(-2 * s, 56 * s, -18 * s, 40 * s); c.closePath();
    c.fillStyle = '#f0c8a8'; c.fill(); c.stroke();
    for (i = 0; i < T.length; i++) { c.fillStyle = '#f8e2d4'; ell(c, T[i][0] * s, (T[i][1] - T[i][2] * 0.25) * s, T[i][2] * 0.55 * s, T[i][2] * 0.45 * s); }
    c.restore();
  }
  function ladybird(c, x, y, s) {
    c.fillStyle = '#1a1a1a'; ell(c, x, y - 15 * s, 8 * s, 6 * s);
    c.fillStyle = '#ffffff'; circ(c, x - 4 * s, y - 17 * s, 1.6 * s); circ(c, x + 4 * s, y - 17 * s, 1.6 * s);
    c.fillStyle = '#d8281e'; ell(c, x, y + 2 * s, 14 * s, 16 * s);
    nib(c, '#1a1a1a', 1.5 * s); sline(c, x, y - 13 * s, x, y + 18 * s);
    c.fillStyle = '#1a1a1a'; circ(c, x, y - 9 * s, 3 * s);
    var S = [[-7, -3], [7, -3], [-8, 8], [8, 8], [-4, 13], [4, 13]];
    for (var i = 0; i < S.length; i++) circ(c, x + S[i][0] * s, y + S[i][1] * s, 2.6 * s);
  }
  function pips(c, x, y, w, n) {
    var P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[n];
    rect(c, '#fbfaf4', x, y, w, w); nib(c, '#8a8478', 1.5); c.strokeRect(x, y, w, w);
    c.fillStyle = '#2a2a30';
    for (var i = 0; i < P.length; i++) circ(c, x + w / 2 + P[i][0] * w * 0.27, y + w / 2 + P[i][1] * w * 0.27, w * 0.09);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, x, y, a;
    if (id === 'bike' || id === 'trike' || id === 'uni') {
      rect(c, '#cfe8f6', 18, 54, 184, 248); rect(c, '#9ac87a', 18, 250, 184, 52); rect(c, '#b8b2a4', 18, 238, 184, 14);
      if (id === 'bike') {
        wheel(c, 62, 212, 30); wheel(c, 160, 212, 30);
        nib(c, '#c83a3a', 5); c.beginPath(); c.moveTo(62, 212); c.lineTo(96, 212); c.lineTo(84, 168); c.lineTo(62, 212); c.moveTo(96, 212); c.lineTo(140, 170); c.lineTo(84, 168); c.moveTo(140, 170); c.lineTo(160, 212); c.stroke();
        nib(c, '#2a2a30', 4); sline(c, 140, 170, 136, 154); sline(c, 128, 152, 146, 154); sline(c, 84, 168, 82, 158); c.fillStyle = '#2a2a30'; ell(c, 82, 156, 12, 4);
      } else if (id === 'trike') {
        wheel(c, 64, 220, 22); wheel(c, 100, 220, 22); wheel(c, 160, 204, 38);
        nib(c, '#3a6ac8', 5); c.beginPath(); c.moveTo(64, 220); c.lineTo(100, 220); c.moveTo(82, 220); c.lineTo(92, 176); c.lineTo(150, 168); c.lineTo(160, 204); c.stroke();
        nib(c, '#2a2a30', 4); sline(c, 150, 168, 146, 148); sline(c, 136, 146, 156, 148); c.fillStyle = '#2a2a30'; ell(c, 92, 172, 13, 4);
      } else {
        wheel(c, 110, 200, 40);
        nib(c, '#8a3ac8', 5); sline(c, 110, 200, 110, 112);
        c.fillStyle = '#2a2a30'; ell(c, 110, 108, 16, 6);
        nib(c, '#5a5e66', 3); sline(c, 110, 200, 128, 196); sline(c, 110, 200, 92, 204);
      }
    } else if (id === 'wings') {
      rect(c, '#e8f4d8', 18, 54, 184, 248);
      c.fillStyle = '#f4a83a'; c.beginPath(); c.moveTo(110, 160); c.bezierCurveTo(60, 80, 24, 110, 40, 160); c.bezierCurveTo(50, 180, 90, 176, 110, 166); c.fill();
      c.beginPath(); c.moveTo(110, 160); c.bezierCurveTo(160, 80, 196, 110, 180, 160); c.bezierCurveTo(170, 180, 130, 176, 110, 166); c.fill();
      c.fillStyle = '#e8862a'; c.beginPath(); c.moveTo(110, 170); c.bezierCurveTo(70, 180, 50, 230, 80, 244); c.bezierCurveTo(100, 250, 108, 210, 110, 176); c.fill();
      c.beginPath(); c.moveTo(110, 170); c.bezierCurveTo(150, 180, 170, 230, 140, 244); c.bezierCurveTo(120, 250, 112, 210, 110, 176); c.fill();
      c.fillStyle = '#2a2018'; circ(c, 58, 128, 7); circ(c, 162, 128, 7); circ(c, 78, 226, 5); circ(c, 142, 226, 5);
      c.fillStyle = '#3a2a1a'; ell(c, 110, 190, 5, 40); circ(c, 110, 146, 6);
      nib(c, '#3a2a1a', 2); c.beginPath(); c.moveTo(108, 142); c.quadraticCurveTo(98, 118, 92, 112); c.moveTo(112, 142); c.quadraticCurveTo(122, 118, 128, 112); c.stroke();
    } else if (id === 'toes' || id === 'foot') {
      rect(c, '#d8c8b0', 18, 54, 184, 248);
      nib(c, 'rgba(120,96,70,0.25)', 2); for (i = 0; i < 6; i++) sline(c, 18, 90 + i * 40, 202, 90 + i * 40);
      if (id === 'toes') { foot(c, 70, 186, 1.25, true); foot(c, 150, 186, 1.25, false); }
      else foot(c, 110, 186, 1.7, false);
    } else if (id === 'quarter') {
      rect(c, '#efe8dc', 18, 54, 184, 248);
      c.fillStyle = '#fbfaf6'; circ(c, 110, 178, 74); nib(c, '#5a4a3a', 6); c.beginPath(); c.arc(110, 178, 74, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,200,60,0.55)'; c.beginPath(); c.moveTo(110, 178); c.arc(110, 178, 68, -Math.PI / 2, 0); c.closePath(); c.fill();
      nib(c, '#3a3a3a', 1.5); for (i = 0; i < 60; i++) { a = i * TAU / 60; var r0 = i % 5 ? 64 : 58; sline(c, 110 + Math.cos(a) * r0, 178 + Math.sin(a) * r0, 110 + Math.cos(a) * 68, 178 + Math.sin(a) * 68); }
      nib(c, '#2a2a30', 4); sline(c, 110, 178, 110, 124); nib(c, '#c83a3a', 3); sline(c, 110, 178, 166, 178);
      c.fillStyle = '#2a2a30'; circ(c, 110, 178, 5);
    } else if (id === 'clock') {
      rect(c, '#d8e4ec', 18, 54, 184, 248);
      c.fillStyle = '#a8784a'; circ(c, 110, 178, 82); c.fillStyle = '#fbfaf6'; circ(c, 110, 178, 72);
      for (i = 1; i <= 12; i++) { a = i * TAU / 12 - Math.PI / 2; words(c, String(i), 110 + Math.cos(a) * 58, 178 + Math.sin(a) * 58 + 1, 16, '#2a2a30'); }
      nib(c, '#2a2a30', 4); sline(c, 110, 178, 110, 134); sline(c, 110, 178, 136, 192);
      c.fillStyle = '#2a2a30'; circ(c, 110, 178, 5);
    } else if (id === 'die') {
      rect(c, '#2a6a4a', 18, 54, 184, 248);
      var w = 40, X0 = 50, Y0 = 82;
      var NET = [[1, 0, 1], [0, 1, 2], [1, 1, 3], [2, 1, 4], [1, 2, 5], [1, 3, 6]];
      for (i = 0; i < NET.length; i++) pips(c, X0 + NET[i][0] * (w + 2), Y0 + NET[i][1] * (w + 2), w, NET[i][2]);
    } else if (id === 'beetle') {
      rect(c, '#e4dcc4', 18, 54, 184, 248);
      nib(c, '#2a2018', 4);
      var LG = [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]];
      for (i = 0; i < 6; i++) { var sx = LG[i][0], sy = LG[i][1]; c.beginPath(); c.moveTo(110 + sx * 22, 178 + sy * 24); c.lineTo(110 + sx * 52, 168 + sy * 34); c.lineTo(110 + sx * 66, 186 + sy * 46); c.stroke(); }
      c.fillStyle = '#2a5a3a'; ell(c, 110, 188, 34, 50);
      nib(c, '#1a3a24', 2); sline(c, 110, 146, 110, 236);
      c.fillStyle = '#1a2a1e'; ell(c, 110, 136, 20, 14); c.fillStyle = '#2a2018'; ell(c, 110, 118, 12, 9);
      nib(c, '#2a2018', 2.5); c.beginPath(); c.moveTo(104, 112); c.quadraticCurveTo(92, 92, 82, 86); c.moveTo(116, 112); c.quadraticCurveTo(128, 92, 138, 86); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, 98, 168, 8, 18);
    } else if (id === 'day') {
      rect(c, '#9ad0f0', 18, 54, 92, 248); rect(c, '#1a2448', 110, 54, 92, 248);
      c.fillStyle = '#ffd84a'; circ(c, 64, 100, 20); c.fillStyle = '#eef0f8'; circ(c, 156, 100, 16); c.fillStyle = '#1a2448'; circ(c, 163, 95, 13);
      c.fillStyle = '#ffffff'; for (i = 0; i < 8; i++) circ(c, 124 + (i * 29) % 70, 140 + (i * 41) % 140, 1.4);
      c.fillStyle = 'rgba(255,255,255,0.88)'; circ(c, 110, 200, 66);
      nib(c, '#2a2a30', 2.5); for (i = 0; i < 24; i++) { a = i * TAU / 24 - Math.PI / 2; sline(c, 110 + Math.cos(a) * 54, 200 + Math.sin(a) * 54, 110 + Math.cos(a) * 64, 200 + Math.sin(a) * 64); }
      nib(c, '#2a2a30', 3); c.beginPath(); c.arc(110, 200, 66, 0, TAU); c.stroke();
      c.fillStyle = '#ffd84a'; circ(c, 110, 200, 6);
    } else if (id === 'spots') {
      rect(c, '#dfeed0', 18, 54, 184, 248);
      c.fillStyle = '#5aaa3a'; c.beginPath(); c.moveTo(20, 280); c.quadraticCurveTo(60, 90, 196, 80); c.quadraticCurveTo(170, 250, 20, 280); c.fill();
      ladybird(c, 110, 172, 3.4);
    }
    c.restore();
  }

  /* ---------- the board on the right: the Venn diagram ---------- */
  var BG = '#16202c';
  var IX = { even: 238, three: 284, both: 330, neither: 376 }, IY = 86;
  var BX = 222, BY = 140, BW = 172, BH = 128, LX = 284, RX = 332, CY = 202, CR = 48;
  var AT = { even: [256, 206], three: [360, 206], both: [308, 206], neither: [378, 254] };
  /* fill one part of a Venn diagram: two circles (lx, rx, cy, r) in a box */
  function part(c, k, box, lx, rx, cy, r, col) {
    c.save(); c.fillStyle = col;
    if (k === 'both') { c.beginPath(); c.arc(lx, cy, r, 0, TAU); c.clip(); c.beginPath(); c.arc(rx, cy, r, 0, TAU); c.fill(); }
    else {
      c.beginPath();
      if (k === 'neither') { c.rect(box[0], box[1], box[2], box[3]); c.arc(rx, cy, r, 0, TAU, true); c.clip(); c.beginPath(); c.rect(box[0], box[1], box[2], box[3]); c.arc(lx, cy, r, 0, TAU, true); c.fill(); }
      else {
        var a = k === 'even' ? lx : rx, b = k === 'even' ? rx : lx;
        c.rect(box[0], box[1], box[2], box[3]); c.arc(b, cy, r, 0, TAU, true); c.clip();
        c.beginPath(); c.arc(a, cy, r, 0, TAU); c.fill();
      }
    }
    c.restore();
  }
  function venn(c, box, lx, rx, cy, r, w, col) {
    nib(c, col, w); c.strokeRect(box[0], box[1], box[2], box[3]);
    c.beginPath(); c.arc(lx, cy, r, 0, TAU); c.stroke(); c.beginPath(); c.arc(rx, cy, r, 0, TAU); c.stroke();
  }
  function sign(c, k, x, y) {
    c.fillStyle = '#0a1018'; circ(c, x, y, 15);
    var box = [x - 12, y - 9, 24, 18];
    part(c, k, box, x - 4, x + 4, y, 7, '#ffe680');
    venn(c, box, x - 4, x + 4, y, 7, 1.5, '#c4cee4');
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-venn', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#202c3c'; e2.fillRect(BX, BY, BW, BH);
      venn(e2, [BX, BY, BW, BH], LX, RX, CY, CR, 2.5, '#7a8aa8');
      e2.font = '800 15px Nunito, sans-serif'; e2.textAlign = 'center'; e2.textBaseline = 'middle'; e2.fillStyle = '#c4cee4';
      e2.fillText('Even', 246, 152); e2.fillText('3, 6, 9', 370, 152);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.35, 0, 1)), m = ease(clamp((e - 0.35) / 0.3, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = 0.45 * g; part(c, k, [BX, BY, BW, BH], LX, RX, CY, CR, GOLD);
    c.globalAlpha = 1; venn(c, [BX, BY, BW, BH], LX, RX, CY, CR, 2.5, '#9aaac8');
    if (m > 0) {
      var P = AT[k], x = 308 + (P[0] - 308) * m, y = 126 + (P[1] - 126) * m;
      c.fillStyle = GOLD; circ(c, x, y, 14); nib(c, '#3a2a10', 2); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.stroke();
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#2a1e08';
      c.fillText(String(C.n), x, y + 1);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { even: 'In the left circle only', three: 'In the right circle only', both: 'Where the circles overlap', neither: 'Outside both circles' };

  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which part?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Venn = GG.dr.kit('venn', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'venn', pre: 'vn', per: PER_DAY, order: order, qs: QS, facts: GG.VENN_FACTS, next: 'nextCard',
    intro: 'A Venn diagram sorts things with two circles that overlap. Here the left circle is for even numbers and the right one for multiples of 3, like 3, 6 and 9.',
    q: 'Where does this number go?',
    run: 'Watch the Venn diagram\u2026', more: 'And a question about Venn diagrams:',
    at: 'the Venn diagram board'
  });
  GG.tableBase(SET, { label: ['VENN', 'Venn diagram board'], prompt: ['Tap to sort the number', 'Tap to look at today\u2019s Venn cards'], spot: [216, -300, -1180, 13, true, 2], key: 'venn', pre: 'vn', hint: 'Near here there is a Venn diagram board. Is each number even, a multiple of 3, both or neither?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with two overlapping circles on it.
       Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#16202c'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = 'rgba(255,216,74,0.6)'; c.save(); c.beginPath(); c.arc(-4, -31, 9, 0, TAU); c.clip(); c.beginPath(); c.arc(4, -31, 9, 0, TAU); c.fill(); c.restore();
      nib(c, '#e8ecf8', 1.5); c.beginPath(); c.arc(-4, -31, 9, 0, TAU); c.stroke(); c.beginPath(); c.arc(4, -31, 9, 0, TAU); c.stroke();
    }], draw: ['vn-stage', GG.dr.scene(SET, 'screen-venn', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
