/* Guin's Garden - v1.235: Bar chart, line graph or pie chart?

   A charts board: on the left, something someone wants to show with
   numbers, like how tall four friends are, how warm it got through a day
   or how a whole day is shared out; on the right, a dark board with three
   little signs along the top: bars, a line and a pie. Each day three cards
   come up, one at a time, out of twelve, and she says which kind of chart
   suits it best. Then the board draws that chart: bars growing side by
   side, a gold line running from left to right, or a circle filling with
   slices that make the whole.
   Every fact was checked (December 2026):
   - OpenStax, Contemporary Mathematics, 8.2 Visualizing Data: a bar chart
     is a series of rectangles arranged side by side (but not touching),
     the height of each showing the number in its category; a pie chart is
     a circle divided into wedges, one for each category, each wedge's
     share of the circle the share of the data in that category, and the
     shares add up to 100%; beware of upright axes that do not start at
     zero.
   - NCES Kids' Zone, Create a Graph, When to use each graph: line graphs
     track changes over short and long periods of time, and show smaller
     changes better than bar graphs; pie charts are best for comparing
     parts of a whole, and do not show changes over time; bar graphs
     compare things between different groups, or track changes over time
     when the changes are larger.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.charts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,30,40,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4905;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bar', name: 'Bar chart', short: 'Bar chart', secret: 'Compares groups' },
    { id: 'line', name: 'Line graph', short: 'Line graph', secret: 'Change over time' },
    { id: 'pie', name: 'Pie chart', short: 'Pie chart', secret: 'Parts of a whole' }
  ];
  var CARDS = [
    { id: 'friends', k: 'bar', name: 'Four friends', ask: 'How tall four friends are, so you can see who is tallest.',
      says: 'Bar chart! It compares groups side by side: one bar for each friend, its height showing how tall.' },
    { id: 'gauges', k: 'bar', name: 'Rain in four towns', ask: 'How much rain fell in four different towns last year.',
      says: 'Bar chart! Each town gets a bar, and the tallest bar is the wettest town.' },
    { id: 'shelves', k: 'bar', name: 'A bookcase', ask: 'How many books stand on each of four shelves.',
      says: 'Bar chart! One bar for each shelf, standing side by side with gaps between them.' },
    { id: 'racers', k: 'bar', name: 'Four animals', ask: 'How fast a snail, a tortoise, a rabbit and a horse can go.',
      says: 'Bar chart! It compares the four animals, one bar each, so the fastest stands out.' },
    { id: 'warm', k: 'line', name: 'A warm day', ask: 'How warm it got, hour by hour, through one day.',
      says: 'Line graph! It tracks a change over time, and shows even small changes clearly.' },
    { id: 'sunflower', k: 'line', name: 'A sunflower', ask: 'How tall one sunflower grew, week by week, all summer.',
      says: 'Line graph! The line climbs as the sunflower grows, week after week.' },
    { id: 'daylight', k: 'line', name: 'Daylight', ask: 'How long the daylight lasts each month, all year round.',
      says: 'Line graph! It shows the daylight getting longer, then shorter again, across the year.' },
    { id: 'puppy', k: 'line', name: 'A growing puppy', ask: 'A puppy\u2019s mass, weighed every month for its first year.',
      says: 'Line graph! One line follows the same puppy as it grows, month by month.' },
    { id: 'clock', k: 'pie', name: 'A whole day', ask: 'How a whole day is shared out: sleep, school, play and the rest.',
      says: 'Pie chart! The whole circle is the day, and each slice is one part of it.' },
    { id: 'plan', k: 'pie', name: 'A garden plan', ask: 'How a garden is shared out between lawn, flower beds and paths.',
      says: 'Pie chart! The slices are parts of the whole garden, and together they make 100%.' },
    { id: 'marbles', k: 'pie', name: 'A bag of marbles', ask: 'What share of a bag of marbles is each colour.',
      says: 'Pie chart! Each colour gets a slice as big a share of the circle as it is of the bag.' },
    { id: 'jars', k: 'pie', name: 'Pocket money', ask: 'How pocket money is split between saving, spending and giving.',
      says: 'Pie chart! The whole of the money is the circle, cut into three slices.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'pie', q: 'What does a pie chart show?',
      opts: ['Parts of a whole', 'Change over time', 'Which group is tallest'], right: 0,
      why: 'A pie chart shows parts of a whole: each slice is one part.' },
    { id: 'line', q: 'What is a line graph best at showing?',
      opts: ['How something changes over time', 'Parts of a whole', 'A list of names'], right: 0,
      why: 'Line graphs track changes over short and long periods of time.' },
    { id: 'bar', q: 'What is a bar chart best at?',
      opts: ['Comparing different groups', 'Showing parts of a whole circle', 'Showing a map'], right: 0,
      why: 'A bar chart compares groups, one bar for each.' },
    { id: 'whole', q: 'All the slices of a pie chart add up to what?',
      opts: ['100%', '50%', 'Twelve'], right: 0,
      why: 'Together the slices make the whole: 100%.' },
    { id: 'small', q: 'When the changes are small, which shows them better?',
      opts: ['A line graph', 'A pie chart', 'A table of names'], right: 0,
      why: 'When the changes are small, a line graph shows them better than a bar chart.' },
    { id: 'notime', q: 'Which kind of chart does not show changes over time?',
      opts: ['A pie chart', 'A line graph', 'A bar chart'], right: 0,
      why: 'A pie chart shows parts of a whole, not changes over time.' },
    { id: 'height', q: 'In a bar chart, what does each bar\u2019s height show?',
      opts: ['How many are in that group', 'The time of day', 'The colour of the group'], right: 0,
      why: 'Each bar\u2019s height shows how many are in its group.' },
    { id: 'gaps', q: 'In a bar chart, do the bars touch?',
      opts: ['No, there are gaps between them', 'Yes, always', 'They are drawn as circles'], right: 0,
      why: 'A bar chart\u2019s bars stand side by side, with gaps between them.' }
  ];
  GG.CHART_FACTS = [
    'A bar chart compares groups. Each bar stands for one group, and its height shows how many are in it.',
    'The bars of a bar chart stand side by side, with gaps between them.',
    'A pie chart is a circle cut into slices, one slice for each group.',
    'Each slice of a pie chart is as big a share of the circle as its group is of the whole.',
    'All the slices of a pie chart add up to the whole: 100%.',
    'A line graph tracks a change over time, over a short time or a long one.',
    'When the changes are small, a line graph shows them better than a bar chart.',
    'A pie chart shows parts of a whole. It does not show changes over time.',
    'A bar chart can track changes over time too, when the changes are large.',
    'Look at where a chart\u2019s upright scale starts. If it does not start at zero, small differences can look big.'
  ];

  /* ---------- the things on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function child(c, x, h, col) {
    /* a child seen from the front, h tall, standing on y = 270 */
    var y = 270 - h;
    c.fillStyle = '#f0c8a0'; circ(c, x, y + 12, 11);
    rect(c, col, x - 12, y + 24, 24, h * 0.45);
    rect(c, '#3a4a6a', x - 11, y + 24 + h * 0.45, 9, h - 24 - h * 0.45); rect(c, '#3a4a6a', x + 2, y + 24 + h * 0.45, 9, h - 24 - h * 0.45);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i, x;
    if (id === 'friends') {
      rect(c, '#dcecf8', 18, 54, 184, 248); rect(c, '#9ac87a', 18, 270, 184, 32);
      child(c, 48, 120, '#e8508a'); child(c, 88, 150, '#3a8ad0'); child(c, 128, 100, '#f0a030'); child(c, 168, 135, '#5aa04a');
    } else if (id === 'gauges') {
      rect(c, '#cfdce8', 18, 54, 184, 248); rect(c, '#8ab06a', 18, 262, 184, 40);
      c.fillStyle = '#8a9ab0'; for (i = 0; i < 4; i++) ell(c, 50 + i * 40, 64 + (i % 2) * 6, 22, 10);
      nib(c, '#5a8ad0', 2); for (i = 0; i < 14; i++) { x = 30 + (i * 37) % 160; sline(c, x, 80 + (i * 23) % 60, x - 3, 90 + (i * 23) % 60); }
      [0.55, 0.85, 0.3, 0.65].forEach(function (f, j) {
        var gx = 34 + j * 42; rect(c, '#e8f0f8', gx, 160, 24, 100); rect(c, '#5a9ad8', gx + 2, 258 - 96 * f, 20, 96 * f);
        nib(c, '#6a7a8a', 2); c.strokeRect(gx, 160, 24, 100);
      });
    } else if (id === 'shelves') {
      rect(c, '#ece4d6', 18, 54, 184, 248);
      rect(c, '#8a5a2a', 34, 66, 152, 228); rect(c, '#b88a5a', 42, 74, 136, 212);
      var cols = ['#d0402a', '#3a6ac8', '#3a9a5a', '#e8a030', '#8a4ab0'];
      [9, 4, 7, 2].forEach(function (nb, s) {
        var sy = 74 + s * 53; rect(c, '#8a5a2a', 42, sy + 45, 136, 8);
        for (i = 0; i < nb; i++) rect(c, cols[(i + s) % 5], 46 + i * 14, sy + 8 + (i % 3) * 3, 12, 37 - (i % 3) * 3);
      });
    } else if (id === 'racers') {
      /* four lanes: a snail, a tortoise, a rabbit and a horse, all facing right */
      rect(c, '#dcecf8', 18, 54, 184, 248); rect(c, '#9ac87a', 18, 156, 184, 146);
      nib(c, '#ffffff', 2); [196, 228, 260].forEach(function (ly) { sline(c, 18, ly, 202, ly); });
      nib(c, '#ffffff', 4); sline(c, 196, 160, 196, 300);
      c.fillStyle = '#c8b080'; ell(c, 50, 188, 22, 5); nib(c, '#a89060', 2); sline(c, 68, 186, 74, 172); sline(c, 64, 186, 66, 173);
      c.fillStyle = '#b0703a'; circ(c, 44, 176, 12); nib(c, '#7a4a20', 2); c.beginPath(); c.arc(44, 176, 6, 0, 5); c.stroke();
      c.fillStyle = '#7a8a50'; [64, 92].forEach(function (lx) { rect(c, '#7a8a50', lx, 214, 7, 10); }); circ(c, 106, 214, 6);
      c.fillStyle = '#5a7a30'; c.beginPath(); c.ellipse(80, 216, 24, 14, 0, Math.PI, TAU); c.fill(); nib(c, '#3a5a20', 2); c.beginPath(); c.moveTo(66, 216); c.lineTo(72, 206); c.lineTo(88, 206); c.lineTo(94, 216); c.stroke(); sline(c, 80, 202, 80, 216);
      c.fillStyle = '#d8ccc0'; ell(c, 122, 248, 17, 10); circ(c, 140, 240, 8); ell(c, 137, 226, 3, 10, -0.2); ell(c, 143, 227, 3, 10, 0.2);
      c.fillStyle = '#ffffff'; circ(c, 104, 245, 5); c.fillStyle = '#2a2a2e'; circ(c, 143, 238, 1.8);
      c.fillStyle = '#8a5a3a'; ell(c, 162, 276, 24, 10); c.beginPath(); c.moveTo(176, 272); c.lineTo(184, 252); c.lineTo(192, 256); c.lineTo(186, 276); c.closePath(); c.fill(); ell(c, 190, 254, 8, 5, 0.4);
      nib(c, '#6a4228', 3.5); [146, 154, 170, 178].forEach(function (lx) { sline(c, lx, 282, lx, 296); }); sline(c, 139, 272, 132, 286);
      nib(c, '#3a2418', 3); sline(c, 180, 256, 176, 268);
    } else if (id === 'warm') {
      rect(c, '#bfe0f8', 18, 54, 184, 248); rect(c, '#9ac87a', 18, 262, 184, 40);
      c.fillStyle = '#ffd84a'; circ(c, 70, 110, 26);
      nib(c, '#ffd84a', 4); for (i = 0; i < 8; i++) { var an = i * TAU / 8; sline(c, 70 + Math.cos(an) * 34, 110 + Math.sin(an) * 34, 70 + Math.cos(an) * 44, 110 + Math.sin(an) * 44); }
      rect(c, '#f4f4f4', 140, 90, 26, 150); nib(c, '#8a8a8a', 2); c.strokeRect(140, 90, 26, 150);
      rect(c, '#d0302a', 148, 150, 10, 82); c.fillStyle = '#d0302a'; circ(c, 153, 244, 14);
      nib(c, '#6a6a6a', 2); for (i = 0; i < 6; i++) sline(c, 140, 104 + i * 22, 148, 104 + i * 22);
    } else if (id === 'sunflower') {
      rect(c, '#bfe0f8', 18, 54, 184, 248); rect(c, '#8a6a4a', 18, 272, 184, 30);
      nib(c, '#4a8a3a', 6); sline(c, 110, 272, 110, 110);
      c.fillStyle = '#5aa04a'; ell(c, 92, 210, 18, 8, -0.5); ell(c, 128, 180, 18, 8, 0.5);
      c.fillStyle = '#f4c020'; for (i = 0; i < 12; i++) { var a2 = i * TAU / 12; ell(c, 110 + Math.cos(a2) * 24, 96 + Math.sin(a2) * 24, 12, 6, a2); }
      c.fillStyle = '#6a4020'; circ(c, 110, 96, 16);
      rect(c, '#f0e0b0', 168, 70, 22, 202); nib(c, '#8a6a3a', 2); for (i = 0; i < 9; i++) sline(c, 168, 90 + i * 20, 178, 90 + i * 20);
    } else if (id === 'daylight') {
      rect(c, '#f8d8a8', 18, 54, 184, 248);
      c.fillStyle = '#ffd84a'; circ(c, 110, 200, 34);
      rect(c, '#6a9a5a', 18, 200, 184, 102); c.fillStyle = '#5a8a4a'; ell(c, 60, 204, 70, 22); ell(c, 170, 208, 60, 18);
      nib(c, '#ffe890', 3); for (i = 0; i < 7; i++) { var a3 = Math.PI + (i + 0.5) * Math.PI / 7; sline(c, 110 + Math.cos(a3) * 44, 200 + Math.sin(a3) * 44, 110 + Math.cos(a3) * 62, 200 + Math.sin(a3) * 62); }
    } else if (id === 'puppy') {
      rect(c, '#ece4d6', 18, 54, 184, 248);
      rect(c, '#c8c8d0', 50, 236, 120, 16); rect(c, '#9a9aa8', 96, 252, 28, 30); rect(c, '#c8c8d0', 70, 282, 80, 10);
      c.fillStyle = '#c8945a'; ell(c, 110, 210, 36, 20); circ(c, 148, 186, 16); ell(c, 158, 176, 6, 12, 0.4);
      rect(c, '#c8945a', 84, 214, 8, 22); rect(c, '#c8945a', 126, 214, 8, 22); c.fillStyle = '#2a2a2e'; circ(c, 154, 184, 3); circ(c, 162, 190, 3);
    } else if (id === 'clock') {
      rect(c, '#e6e2f0', 18, 54, 184, 248);
      c.fillStyle = '#f8f8fc'; circ(c, 110, 178, 76); nib(c, '#5a5a7a', 6); c.beginPath(); c.arc(110, 178, 76, 0, TAU); c.stroke();
      nib(c, '#5a5a7a', 3); for (i = 0; i < 12; i++) { var a4 = i * TAU / 12; sline(c, 110 + Math.cos(a4) * 62, 178 + Math.sin(a4) * 62, 110 + Math.cos(a4) * 70, 178 + Math.sin(a4) * 70); }
      nib(c, '#2a2a3e', 5); sline(c, 110, 178, 110, 128); nib(c, '#2a2a3e', 4); sline(c, 110, 178, 146, 190);
    } else if (id === 'plan') {
      rect(c, '#d8c8a8', 18, 54, 184, 248);
      rect(c, '#7ab85a', 30, 66, 160, 120); rect(c, '#c86a8a', 30, 196, 72, 94); rect(c, '#e0a040', 118, 196, 72, 94);
      c.fillStyle = '#f8f0f4'; for (i = 0; i < 6; i++) { circ(c, 46 + (i % 3) * 22, 214 + Math.floor(i / 3) * 40, 6); circ(c, 134 + (i % 3) * 22, 214 + Math.floor(i / 3) * 40, 6); }
    } else if (id === 'marbles') {
      rect(c, '#e8e4ec', 18, 54, 184, 248);
      /* a cloth bag, gathered at the neck and tied */
      c.fillStyle = '#d8b890'; ell(c, 110, 210, 72, 66);
      c.beginPath(); c.moveTo(78, 160); c.lineTo(94, 118); c.lineTo(126, 118); c.lineTo(142, 160); c.closePath(); c.fill();
      c.fillStyle = '#c8a878'; c.beginPath(); c.moveTo(86, 104); c.lineTo(134, 104); c.lineTo(124, 122); c.lineTo(96, 122); c.closePath(); c.fill();
      nib(c, '#8a5a2a', 5); sline(c, 94, 124, 126, 124); nib(c, '#8a5a2a', 3); sline(c, 126, 124, 138, 140); sline(c, 126, 124, 142, 130);
      var mc = ['#3a6ac8', '#3a6ac8', '#3a6ac8', '#d0302a', '#d0302a', '#30a050', '#f0c020', '#3a6ac8'];
      for (i = 0; i < 8; i++) { c.fillStyle = mc[i]; circ(c, 40 + i * 20, 288, 9); c.fillStyle = 'rgba(255,255,255,0.6)'; circ(c, 37 + i * 20, 285, 3); }
    } else {
      rect(c, '#e6ece6', 18, 54, 184, 248); rect(c, '#b8a88a', 18, 252, 184, 50);
      [['SAVE', 34], ['SPEND', 84], ['GIVE', 134]].forEach(function (J, j) {
        var h = [110, 70, 40][j];
        c.fillStyle = 'rgba(200,230,250,0.6)'; c.fillRect(J[1], 130, 52, 122); nib(c, '#8aaac0', 3); c.strokeRect(J[1], 130, 52, 122);
        c.fillStyle = '#e8c040'; for (i = 0; i < h / 10; i++) ell(c, J[1] + 26, 246 - i * 10, 18, 5);
      });
    }
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#1e2230';
  var IX = { bar: 252, line: 308, pie: 364 }, IY = 86;
  var BARS = [0.55, 0.9, 0.35, 0.7], LINE = [0.2, 0.3, 0.45, 0.7, 0.85, 0.8, 0.6, 0.4], PIE = [0.4, 0.25, 0.2, 0.15];
  var PCOL = [GOLD, '#f08a5a', '#6ac0e8', '#a0d870'];
  function sign(c, k, x, y, s, col) {
    col = col || '#d8dee8';
    c.fillStyle = col; nib(c, col, 2.5);
    if (k === 'bar') { c.fillRect(x - s, y + s * 0.2, s * 0.5, s * 0.6); c.fillRect(x - s * 0.25, y - s * 0.7, s * 0.5, s * 1.5); c.fillRect(x + s * 0.5, y - s * 0.2, s * 0.5, s); }
    else if (k === 'line') { c.beginPath(); c.moveTo(x - s, y + s * 0.6); c.lineTo(x - s * 0.3, y - s * 0.1); c.lineTo(x + s * 0.2, y + s * 0.3); c.lineTo(x + s, y - s * 0.7); c.stroke(); }
    else { c.beginPath(); c.arc(x, y, s * 0.8, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(x, y); c.arc(x, y, s * 0.8, -Math.PI / 2, 0); c.closePath(); c.fill(); }
  }
  var X0 = 240, X1 = 378, Y0 = 250, Y1 = 150;   // the chart's corner (bottom left) and top
  function board(c, C, e, t) {
    GG.dr.signs(c, CH_, 'screen-charts', BG, 0.6, function (e2) { KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY, 13); }); });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.15) / 0.6, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = clamp(e * 2.5, 0, 1);
    if (k !== 'pie') { nib(c, '#8a94a4', 2); sline(c, X0, Y1 - 10, X0, Y0); sline(c, X0, Y0, X1, Y0); }
    if (k === 'bar') {
      /* four bars growing side by side, with gaps between them */
      for (i = 0; i < 4; i++) { var bh = (Y0 - Y1) * BARS[i] * clamp(g * 1.6 - i * 0.2, 0, 1); rect(c, i === 1 ? GOLD : '#e8c040', X0 + 10 + i * 32, Y0 - bh, 22, bh); }
    } else if (k === 'line') {
      /* a gold line running from left to right, a dot at each step */
      var n = LINE.length, run = g * (n - 1), px = function (j) { return X0 + 8 + j * (X1 - X0 - 16) / (n - 1); }, py = function (j) { return Y0 - (Y0 - Y1) * LINE[j]; };
      nib(c, GOLD, 4); c.beginPath(); c.moveTo(px(0), py(0));
      for (i = 1; i <= Math.floor(run); i++) c.lineTo(px(i), py(i));
      var f = run - Math.floor(run), m = Math.floor(run);
      if (m < n - 1 && f > 0) c.lineTo(px(m) + (px(m + 1) - px(m)) * f, py(m) + (py(m + 1) - py(m)) * f);
      c.stroke(); c.fillStyle = GOLD; for (i = 0; i <= m; i++) circ(c, px(i), py(i), 4);
    } else {
      /* a circle filling with slices, clockwise from the top */
      var a0 = -Math.PI / 2, cx = MX, cy = 200, R = 52, sw = g * TAU;
      for (i = 0; i < 4 && sw > 0; i++) {
        var a1 = Math.min(PIE[i] * TAU, sw);
        c.fillStyle = PCOL[i]; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R, a0, a0 + a1); c.closePath(); c.fill();
        a0 += a1; sw -= a1;
      }
      nib(c, BG, 2); a0 = -Math.PI / 2; for (i = 0; i < 4 && g >= 1; i++) { sline(c, cx, cy, cx + Math.cos(a0) * R, cy + Math.sin(a0) * R); a0 += PIE[i] * TAU; }
      nib(c, '#8a94a4', 2); c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.stroke();
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY2[k], MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { bar: 'compares groups', line: 'change over time', pie: 'parts of a whole' };
  var SAY2 = { bar: 'groups side by side', line: 'change over time', pie: 'the slices make 100%' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y, 10);
  }
  var effect = GG.dr.keyFx('Which chart suits it', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var CH_ = GG.Charts = GG.dr.kit('charts', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = CH_.order, cardOf = CH_.cardOf, kindOf = CH_.kindOf;
  GG.pickTable(CH_, {
    key: 'charts', pre: 'gh', per: PER_DAY, order: order, qs: QS, facts: GG.CHART_FACTS, next: 'nextCard',
    intro: 'A chart shows numbers as a picture. A bar chart compares groups. A line graph shows a change over time. A pie chart shows the parts of a whole.',
    q: 'Which suits it best: a bar chart, a line graph or a pie chart?',
    run: 'Watch the chart drawn\u2026', more: 'And a question about charts:',
    at: 'the charts board'
  });
  GG.tableBase(CH_, { label: ['CHARTS', 'charts board'], prompt: ['Tap to find out about bar charts, line graphs and pie charts', 'Tap to look at today\u2019s charts cards'], spot: [162, -300, -1180, 7, true, 2], key: 'charts', pre: 'gh', hint: 'Near here there is a charts board. Does each one suit a bar chart, a line graph or a pie chart?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with three gold bars, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.fillRect(-12, -30, 6, 10); c.fillRect(-3, -40, 6, 20); c.fillRect(6, -34, 6, 14);
    }], draw: ['gh-stage', GG.dr.scene(CH_, 'screen-charts', BG, '#e2e4ec', '#f2f4f8', '#e2e6ee', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
