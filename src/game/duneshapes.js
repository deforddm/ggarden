/* Guin's Garden - v1.267: Crescent, linear or star dune?

   A dune board: on the left of the card, a picture of a sand dune, like a
   curve with two horns, a long straight ridge or a peak with arms; on the
   right, a sandy board seen from above, with three little signs along the
   top. Each day three cards come up, one at a time, out of twelve, and she
   says which kind of dune it is. Then the wind shows itself: gold arrows
   blow from one side over a gold crescent, from two sides along a gold
   ridge, or from all round a gold star.
   Every fact was checked (December 2026):
   - US Geological Survey, "Deserts: geology and resources", "Types of
     dunes": the crescentic is the most common dune form on Earth and on
     Mars; crescent-shaped mounds are generally wider than long, with the
     slipface on the concave side; they form under winds that blow from one
     direction, and are also known as barchans; some move faster over
     desert surfaces than any other type of dune: a group moved more than
     100 metres a year between 1954 and 1959 in China's Ningxia Province;
     the largest, with crest-to-crest widths of more than 3 kilometres, are
     in China's Taklimakan Desert; linear dunes are straight or slightly
     sinuous ridges much longer than they are wide, may be more than 160
     kilometres long, generally form sets of parallel ridges, can merge into
     Y-shaped dunes, and many form in winds from two directions; star dunes
     are pyramidal mounds with three or more arms radiating from a high
     centre, accumulate where winds blow from many directions, grow upward
     rather than sideways, dominate the Grand Erg Oriental of the Sahara,
     and in China's Badain Jaran Desert are up to 500 metres tall, perhaps
     the tallest dunes on Earth.
   - US National Park Service, Great Sand Dunes National Park and Preserve,
     "Dune types": barchans have a simple arc shape with two arms pointing
     forward, and form where winds blow only one direction and there is
     little or no vegetation; star dunes have three or more arms, formed
     from many wind directions; the Star Dune, visible from the park
     entrance, is the tallest of the park's star dunes; storm winds off the
     mountains sometimes flip the crests of its reversing dunes backward.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.duneshapes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(60,40,20,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5865;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cres', name: 'Crescent', short: 'Crescent', secret: 'Wind from one way' },
    { id: 'lin', name: 'Linear', short: 'Linear', secret: 'Wind from two ways' },
    { id: 'star', name: 'Star', short: 'Star', secret: 'Wind from all round' }
  ];
  var CARDS = [
    { id: 'common', k: 'cres', name: 'Earth and Mars', ask: 'The most common dune shape on Earth, and on Mars too.',
      says: 'Crescent! Crescent dunes are the most common kind on Earth and on Mars.' },
    { id: 'horns', k: 'cres', name: 'Two horns', ask: 'A curve of sand with two horns pointing forward.',
      says: 'Crescent! A crescent dune, or barchan, has two horns that point forward.' },
    { id: 'fast', k: 'cres', name: '100 metres a year', ask: 'Some move faster than any other dunes: a group in China crept more than 100 metres in a year.',
      says: 'Crescent! Some crescent dunes move faster than any other kind.' },
    { id: 'wide', k: 'cres', name: 'Wider than long', ask: 'A mound wider than it is long, with its steep side on the inside of its curve.',
      says: 'Crescent! A crescent dune is wider than it is long.' },
    { id: 'ridge', k: 'lin', name: 'A long ridge', ask: 'A straight ridge of sand, much longer than it is wide.',
      says: 'Linear! A linear dune is a long, straight ridge of sand.' },
    { id: 'km160', k: 'lin', name: 'Over 160 km', ask: 'Some of these sand ridges stretch for more than 160 kilometres.',
      says: 'Linear! Linear dunes can be more than 160 kilometres long.' },
    { id: 'rows', k: 'lin', name: 'Side by side', ask: 'Long ridges lying side by side in rows, with gravel or rock between them.',
      says: 'Linear! Linear dunes often lie in rows, side by side.' },
    { id: 'yshape', k: 'lin', name: 'A Y shape', ask: 'Two long sand ridges that have joined to make a Y.',
      says: 'Linear! Linear dunes can join to make a Y shape.' },
    { id: 'arms', k: 'star', name: 'Three or more arms', ask: 'A peak of sand with three or more arms reaching out from its high middle.',
      says: 'Star! A star dune has three or more arms.' },
    { id: 'tall', k: 'star', name: 'Up to 500 metres', ask: 'In China\u2019s Badain Jaran Desert some are up to 500 metres tall, maybe the tallest dunes on Earth.',
      says: 'Star! Star dunes in the Badain Jaran Desert may be the tallest dunes on Earth.' },
    { id: 'upward', k: 'star', name: 'Growing upwards', ask: 'It grows upwards, taller and taller, rather than out to the sides.',
      says: 'Star! Star dunes grow upwards rather than outwards.' },
    { id: 'erg', k: 'star', name: 'A sea of sand', ask: 'Dunes of this shape fill much of the Grand Erg Oriental, a sea of sand in the Sahara.',
      says: 'Star! Star dunes fill much of the Grand Erg Oriental, in the Sahara.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'wind', q: 'What gives a star dune its arms?',
      opts: ['Wind blowing from many directions', 'Rain falling on its top', 'Animals digging in it'], right: 0,
      why: 'Star dunes form where the wind blows from many directions.' },
    { id: 'grows', q: 'What does a star dune do as it grows?',
      opts: ['Gets taller', 'Gets longer and longer', 'Spreads out flat'], right: 0,
      why: 'Star dunes grow upwards rather than outwards.' },
    { id: 'fastest', q: 'Which kind of dune can move fastest across a desert?',
      opts: ['Some crescent dunes', 'Star dunes, because they are tallest', 'All dunes move at the same speed'], right: 0,
      why: 'Some crescent dunes move faster than any other kind of dune.' },
    { id: 'plants', q: 'Where do crescent dunes, or barchans, form?',
      opts: ['Where the wind blows one way and there are few plants', 'Where it rains every day', 'In thick forests'], right: 0,
      why: 'Where the wind blows from only one direction and there is little or no vegetation.' },
    { id: 'tallest', q: 'Where may the tallest dunes on Earth be?',
      opts: ['The Badain Jaran Desert, in China', 'On a beach', 'In the middle of a forest'], right: 0,
      why: 'Star dunes there are up to 500 metres tall.' },
    { id: 'biggest', q: 'Where are the biggest crescent dunes, more than 3 kilometres from one crest to the next?',
      opts: ['The Taklimakan Desert, in China', 'Under the sea', 'On top of a mountain'], right: 0,
      why: 'The Taklimakan Desert, in China.' },
    { id: 'park', q: 'Which national park in the United States has a tall dune called Star Dune?',
      opts: ['Great Sand Dunes', 'Yellowstone', 'The Everglades, in Florida'], right: 0,
      why: 'Great Sand Dunes National Park, where Star Dune can be seen from the park entrance.' },
    { id: 'flip', q: 'At Great Sand Dunes, what sometimes flips the tops of the dunes backwards?',
      opts: ['Storm winds off the mountains', 'Rivers running uphill', 'Snowploughs clearing the roads'], right: 0,
      why: 'Storm winds blowing off the mountains.' }
  ];
  GG.DUNE_SHAPE_FACTS = [
    'Dunes are shaped by the wind, and which way the wind blows gives a dune its shape.',
    'Crescent dunes, also called barchans, form where the wind blows from one direction. They are the most common dune shape on Earth and on Mars.',
    'A barchan has two horns that point forward, and it forms where there are few or no plants.',
    'Some crescent dunes move faster than any other dunes: a group in China moved more than 100 metres a year.',
    'The biggest crescent dunes, in China\u2019s Taklimakan Desert, are more than 3 kilometres from one crest to the next.',
    'Linear dunes are long, straight ridges of sand, much longer than they are wide. Some stretch for more than 160 kilometres.',
    'Many linear dunes form where the wind blows from two directions, and they often lie in rows, side by side.',
    'Star dunes have three or more arms, made by winds that blow from many directions. They grow upwards rather than outwards.',
    'In China\u2019s Badain Jaran Desert, star dunes are up to 500 metres tall, and may be the tallest dunes on Earth.',
    'At Great Sand Dunes National Park, in Colorado, a tall star dune called Star Dune can be seen from the park entrance.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#4a3018';
  var SAND = '#f0d6a0', SAND2 = '#d8b070', SHADE = '#b88a4a', SKY = '#bfe2f4', MARS = '#d07a4a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), h = 4 + w * 2;
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * h, y1 + Math.sin(a) * h, x1 + Math.cos(a + 2.3) * h, y1 + Math.sin(a + 2.3) * h, x1 + Math.cos(a - 2.3) * h, y1 + Math.sin(a - 2.3) * h]);
  }
  /* seen from above: a crescent, horns pointing to +x (downwind) */
  function crescent(c, x, y, s, col, shade) {
    c.fillStyle = col; c.beginPath();
    c.moveTo(x + 30 * s, y - 34 * s);
    c.quadraticCurveTo(x - 40 * s, y - 30 * s, x - 40 * s, y);
    c.quadraticCurveTo(x - 40 * s, y + 30 * s, x + 30 * s, y + 34 * s);
    c.quadraticCurveTo(x - 6 * s, y + 18 * s, x - 6 * s, y);
    c.quadraticCurveTo(x - 6 * s, y - 18 * s, x + 30 * s, y - 34 * s);
    c.closePath(); c.fill();
    if (shade) { c.fillStyle = shade; c.beginPath(); c.moveTo(x + 22 * s, y - 28 * s); c.quadraticCurveTo(x - 6 * s, y - 16 * s, x - 6 * s, y); c.quadraticCurveTo(x - 6 * s, y + 16 * s, x + 22 * s, y + 28 * s); c.quadraticCurveTo(x - 16 * s, y, x + 22 * s, y - 28 * s); c.fill(); }
  }
  /* seen from above: a long ridge from (x0,y0) to (x1,y1) */
  function ridge(c, x0, y0, x1, y1, w, col, shade) {
    var a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
    c.fillStyle = col; poly(c, [x0, y0, x0 + (x1 - x0) * 0.5 + nx, y0 + (y1 - y0) * 0.5 + ny, x1, y1, x0 + (x1 - x0) * 0.5 - nx, y0 + (y1 - y0) * 0.5 - ny]);
    if (shade) { c.fillStyle = shade; poly(c, [x0, y0, x0 + (x1 - x0) * 0.5 + nx, y0 + (y1 - y0) * 0.5 + ny, x1, y1]); }
  }
  /* seen from above: a star with n arms */
  function star(c, x, y, r, n, col, shade, turn) {
    for (var i = 0; i < n; i++) {
      var a = (turn || -Math.PI / 2) + i * TAU / n + (i % 2 ? 0.25 : 0), L = r * (i % 2 ? 0.8 : 1);
      ridge(c, x, y, x + Math.cos(a) * L, y + Math.sin(a) * L, r * 0.22, col, shade);
    }
    c.fillStyle = shade || col; circ(c, x, y, r * 0.12);
  }
  /* side on: a tall dune of sand, its sides curving in, its shady side to the right */
  function peak(c, x, base, h, w, col, shade) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x - w, base); c.quadraticCurveTo(x - w * 0.5, base - h * 0.3, x, base - h); c.quadraticCurveTo(x + w * 0.4, base - h * 0.25, x + w, base); c.closePath(); c.fill();
    if (shade) { c.fillStyle = shade; c.beginPath(); c.moveTo(x, base - h); c.quadraticCurveTo(x + w * 0.4, base - h * 0.25, x + w, base); c.lineTo(x + w * 0.1, base); c.quadraticCurveTo(x + w * 0.12, base - h * 0.5, x, base - h); c.fill(); }
    nib(c, 'rgba(255,240,210,0.5)', 1.5); for (var i = 1; i <= 3; i++) { var yy = base - h * i * 0.2; c.beginPath(); c.moveTo(x - w * (1 - i * 0.2) * 0.8, yy + 6); c.quadraticCurveTo(x - w * 0.3, yy - 4, x - w * 0.05, yy + 2); c.stroke(); }
  }
  function person(c, x, y) { c.fillStyle = '#3a6ad0'; c.fillRect(x - 2, y - 9, 4, 7); c.fillStyle = '#f0c8a0'; circ(c, x, y - 11, 2); nib(c, '#3a6ad0', 1.5); sline(c, x - 1, y - 2, x - 2, y); sline(c, x + 1, y - 2, x + 2, y); }
  function sand(c) { rect(c, SAND2, 18, 54, 184, 248); c.fillStyle = 'rgba(255,240,210,0.35)'; for (var i = 0; i < 14; i++) ell(c, 30 + (i * 53) % 160, 70 + (i * 37) % 190, 14, 3); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (id === 'common') {
      sand(c); rect(c, MARS, 110, 54, 92, 248);
      crescent(c, 62, 150, 0.8, SAND, SHADE); crescent(c, 156, 150, 0.8, '#e8a070', '#a85a30');
      words(c, 'Earth', 64, 226, 16, INK); words(c, 'Mars', 156, 226, 16, '#ffffff');
      words(c, 'both places', 110, 282, 16, INK);
    } else if (id === 'horns') {
      sand(c); crescent(c, 104, 160, 1.6, SAND, SHADE);
      words(c, 'two horns', 110, 282, 16, INK);
    } else if (id === 'fast') {
      sand(c);
      c.globalAlpha = 0.35; crescent(c, 70, 150, 0.9, SAND, SHADE); c.globalAlpha = 1;
      crescent(c, 140, 150, 0.9, SAND, SHADE);
      arrow(c, 50, 214, 170, 214, INK, 3);
      words(c, 'over 100 m a year', 110, 282, 15, INK);
    } else if (id === 'wide') {
      sand(c); crescent(c, 104, 150, 1.5, SAND, SHADE);
      nib(c, INK, 2.5); sline(c, 172, 96, 172, 204); sline(c, 166, 96, 178, 96); sline(c, 166, 204, 178, 204);
      words(c, 'wide, not long', 110, 282, 16, INK);
    } else if (id === 'ridge') {
      sand(c); ridge(c, 34, 236, 186, 78, 22, SAND, SHADE);
      words(c, 'a long ridge', 110, 282, 16, INK);
    } else if (id === 'km160') {
      sand(c); ridge(c, 30, 160, 190, 160, 16, SAND, SHADE);
      nib(c, INK, 2.5); sline(c, 30, 200, 190, 200); sline(c, 30, 194, 30, 206); sline(c, 190, 194, 190, 206);
      words(c, 'over 160 km', 110, 282, 16, INK);
    } else if (id === 'rows') {
      rect(c, '#a89a8a', 18, 54, 184, 248);
      c.fillStyle = '#8a7c6c'; for (var g = 0; g < 30; g++) circ(c, 26 + (g * 47) % 170, 62 + (g * 31) % 200, 2);
      [60, 100, 140, 180].forEach(function (x) { ridge(c, x - 20, 262, x + 10, 66, 12, SAND, SHADE); });
      words(c, 'side by side', 110, 282, 16, '#ffffff');
    } else if (id === 'yshape') {
      sand(c); ridge(c, 40, 76, 112, 170, 14, SAND, SHADE); ridge(c, 180, 76, 108, 170, 14, SAND, SHADE); ridge(c, 110, 160, 110, 262, 16, SAND, SHADE);
      words(c, 'two become one', 110, 282, 16, INK);
    } else if (id === 'arms') {
      sand(c); star(c, 110, 160, 82, 5, SAND, SHADE);
      words(c, 'arms all round', 110, 282, 16, INK);
    } else if (id === 'tall') {
      rect(c, SKY, 18, 54, 184, 248); rect(c, SAND2, 18, 250, 184, 52);
      peak(c, 104, 252, 176, 84, SAND, SHADE);
      person(c, 182, 252);
      words(c, '500 m tall', 110, 282, 16, INK);
    } else if (id === 'upward') {
      rect(c, SKY, 18, 54, 184, 248); rect(c, SAND2, 18, 250, 184, 52);
      c.globalAlpha = 0.4; peak(c, 110, 252, 100, 70, SAND); c.globalAlpha = 1;
      peak(c, 110, 252, 150, 70, SAND, SHADE);
      arrow(c, 172, 220, 172, 120, INK, 3);
      words(c, 'taller and taller', 110, 282, 15, INK);
    } else {
      sand(c);
      [[54, 96], [120, 84], [176, 120], [70, 176], [144, 186], [100, 236], [180, 238]].forEach(function (p, i) { star(c, p[0], p[1], 28, 3 + (i % 3), SAND, SHADE, i); });
      words(c, 'a sea of sand', 110, 282, 16, INK);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 204, BG = '#6a4a28';
  var IX = { cres: 252, lin: 308, star: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#f4e4c4';
    if (k === 'cres') crescent(c, x - 2, y, 0.32, col);
    else if (k === 'lin') { ridge(c, x - 14, y + 8, x + 14, y - 8, 4, col); }
    else star(c, x, y, 13, 5, col);
  }
  /* the dunes on the board, seen from above */
  function dunes(c, k, col, shade) {
    if (k === 'cres') crescent(c, CX + 6, CY, 0.9, col, shade);
    else if (k === 'lin') { ridge(c, CX - 62, CY + 38, CX + 62, CY - 38, 10, col, shade); }
    else star(c, CX, CY, 52, 5, col, shade);
  }
  var WINDS = { cres: [Math.PI], lin: [Math.PI * 1.05, Math.PI * 0.45], star: [0, 1.25, 2.5, 3.75, 5] };
  function board(c, C, e, t) {
    GG.dr.signs(c, DST, 'screen-duneshapes', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#c8a064'; e2.fillRect(226, 140, 164, 130);
      e2.fillStyle = 'rgba(255,240,210,0.25)'; for (var i = 0; i < 10; i++) ell(e2, 236 + (i * 41) % 150, 150 + (i * 29) % 110, 12, 2.5);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g * (0.8 + 0.2 * Math.sin(t * 4));
    dunes(c, k, GOLD, '#c89a20');
    /* the wind: gold arrows blowing in from where it comes */
    c.globalAlpha = g;
    WINDS[k].forEach(function (a, i) {
      var u = (t * 0.6 + i * 0.37) % 1, R0 = 84 - u * 26, x0 = CX + Math.cos(a) * R0, y0 = CY + Math.sin(a) * R0 * 0.7;
      var x1 = CX + Math.cos(a) * (R0 - 22), y1 = CY + Math.sin(a) * (R0 - 22) * 0.7;
      c.globalAlpha = g * Math.sin(u * Math.PI);
      arrow(c, x0, y0, x1, y1, '#fff6d0', 2.5);
    });
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#fff0d8'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { cres: 'wind from one way', lin: 'wind from two ways', star: 'wind from all round' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which dune', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var DST = GG.DuneShapes = GG.dr.kit('duneshapes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = DST.order, cardOf = DST.cardOf, kindOf = DST.kindOf;
  GG.pickTable(DST, {
    key: 'duneshapes', pre: 'dq', per: PER_DAY, order: order, qs: QS, facts: GG.DUNE_SHAPE_FACTS, next: 'nextCard',
    intro: 'The wind shapes sand into dunes, and which way it blows gives each dune its shape. Crescent dunes, linear dunes and star dunes each grow under a different wind.',
    q: 'Is it a crescent dune, a linear dune or a star dune?',
    run: 'Watch the wind\u2026', more: 'And a question about dunes:',
    at: 'the dune board'
  });
  GG.tableBase(DST, { label: ['DUNES', 'dune board'], prompt: ['Tap to find out how the wind shapes sand dunes', 'Tap to look at today\u2019s dune cards'], spot: [194, -1180, -300, 10, true, 2], key: 'duneshapes', pre: 'dq', hint: 'Near here there is a dune board. Is each card a crescent dune, a linear dune or a star dune?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little crescent dune on a sandy board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#f0d6a0'; c.beginPath(); c.moveTo(8, -40); c.quadraticCurveTo(-12, -38, -12, -31); c.quadraticCurveTo(-12, -24, 8, -22); c.quadraticCurveTo(-3, -26, -3, -31); c.quadraticCurveTo(-3, -36, 8, -40); c.fill();
    }], draw: ['dq-stage', GG.dr.scene(DST, 'screen-duneshapes', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
