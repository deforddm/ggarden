/* Guin's Garden - v1.272: Plateau, mesa or butte?

   A flat top board: on the left of the card, a picture of something about
   one of the three sizes of high, flat-topped land, like a huge high land
   a river has cut a canyon into, a hill as flat as a table, or a tall,
   narrow tower of rock; on the right, a board with the three side by side
   and three little signs along the top. Each day three cards come up, one
   at a time, out of twelve, and she says which it is. Then that one glows
   gold, with its hard cap of rock, while rain wears at its sides and bits
   of rock tumble down to its foot.
   Every fact was checked (December 2026):
   - National Park Service, "Plateaus and Mesas" (National Natural
     Landmarks): plateaus are large, elevated, flat areas that extend for
     many miles above the surrounding land, with a steep slope or vertical
     cliffs on at least one side; they form by plate collisions, magma
     upwelling, lava and erosion; mesas (Spanish for tables) are wide,
     isolated, flat-topped mountains or hills with steep sides; both are
     topped with a hard, durable caprock; significant erosion can carve a
     plateau into smaller units called mesas; mesas are most often found
     in Colorado, New Mexico, Utah and Arizona.
   - National Park Service, "Arid and semi-arid region landforms": mesas
     are broad flat-topped mountains with at least one steep side; buttes
     are smaller flat-topped mountains or hills with steep slopes on all
     sides; spires are slender columns of rock left as a butte wears away.
   - National Geographic Education, "Butte": buttes are tall, flat-topped,
     steep-sided towers of rock, once part of mesas or plateaus; most
     geographers say a butte is taller than it is wide, and a mesa a much
     larger, slightly less high feature; streams slowly cut through a mesa
     or plateau; the hard top layer, caprock, protects the softer rock
     beneath; buttes slowly become slender spires; fallen debris is called
     scree or talus; Monument Valley, in Utah and Arizona, has the most
     famous collection of buttes in the world; the Mittens are a pair of
     buttes there, each a thick tower with a thin spire beside it.
   - EBSCO Research Starters, "Mesa (geology)": mesa is Spanish for table;
     buttes are usually taller than wide, mesas usually wider than tall;
     the largest mesa is Grand Mesa in Colorado, about 40 miles (64 km)
     long, with a cap of basalt.
   - EBSCO Research Starters, "Plateau (geography)": the Tibetan Plateau is
     the world's largest and highest, nicknamed the roof of the world;
     most volcanic plateaus form when lava breaks through cracks in the
     ground and spreads out; the Colorado River formed the Grand Canyon,
     cutting into the Colorado Plateau.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.flattops = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,26,20,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var words = GG.dr.words, arrow = GG.dr.arrowP;
  var WAIT = 6015;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'plateau', name: 'Plateau', short: 'Plateau', secret: 'Huge, high and flat' },
    { id: 'mesa', name: 'Mesa', short: 'Mesa', secret: 'A wide table' },
    { id: 'butte', name: 'Butte', short: 'Butte', secret: 'A tall tower' }
  ];
  var CARDS = [
    { id: 'many', k: 'plateau', name: 'Many miles', ask: 'High, flat land stretching for many miles, with a steep slope or cliffs on at least one side.',
      says: 'Plateau! A plateau is high, flat land stretching for many miles.' },
    { id: 'roof', k: 'plateau', name: 'Roof of the world', ask: 'The largest and highest one in the world, in Asia, nicknamed the roof of the world.',
      says: 'Plateau! The Tibetan Plateau is the largest and highest in the world.' },
    { id: 'lava', k: 'plateau', name: 'Layers of lava', ask: 'Runny lava broke out of cracks in the ground again and again, and spread out into high, flat land.',
      says: 'Plateau! Lava spreading out from cracks in the ground can build a plateau.' },
    { id: 'canyon', k: 'plateau', name: 'Cut by a river', ask: 'The Colorado River cut the Grand Canyon down into this huge area of high, flat land.',
      says: 'Plateau! The Colorado River cut the Grand Canyon into the Colorado Plateau.' },
    { id: 'table', k: 'mesa', name: 'Spanish for table', ask: 'Its name is the Spanish word for a table: a wide hill, flat on top, with steep sides.',
      says: 'Mesa! Mesa is the Spanish word for table.' },
    { id: 'wider', k: 'mesa', name: 'Wider than tall', ask: 'A flat-topped hill, standing on its own, that is wider than it is tall.',
      says: 'Mesa! A mesa is usually wider than it is tall.' },
    { id: 'biggest', k: 'mesa', name: 'Biggest in the world', ask: 'The largest of its kind in the world, in Colorado: about 64 km long, with a cap of hard basalt.',
      says: 'Mesa! Grand Mesa, in Colorado, is the largest mesa in the world.' },
    { id: 'pieces', k: 'mesa', name: 'Broken off', ask: 'Streams cut a huge area of high, flat land into smaller pieces, and this is one of the big, wide pieces left.',
      says: 'Mesa! Wearing away can carve a plateau into smaller pieces called mesas.' },
    { id: 'taller', k: 'butte', name: 'Taller than wide', ask: 'A flat-topped tower of rock, standing on its own, that is taller than it is wide.',
      says: 'Butte! A butte is usually taller than it is wide.' },
    { id: 'mittens', k: 'butte', name: 'The Mittens', ask: 'A pair of them in Monument Valley, each a thick tower with a thin spire beside it, like a giant pair of mittens.',
      says: 'Butte! The Mittens are a pair of buttes in Monument Valley.' },
    { id: 'spire', k: 'butte', name: 'Becoming a spire', ask: 'Wind and rain wear it thinner and thinner, until it is only a slender spire.',
      says: 'Butte! Wind and rain slowly wear a butte into a slender spire.' },
    { id: 'allround', k: 'butte', name: 'Steep all round', ask: 'A small hill with a flat top and steep slopes on every side.',
      says: 'Butte! A butte is small, with steep slopes on all sides.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'caprock', q: 'What is the hard layer on top of mesas and buttes called?',
      opts: ['Caprock', 'Topsoil', 'Moss'], right: 0,
      why: 'Caprock is a hard top layer that wears away slowly and protects the softer rock beneath it.' },
    { id: 'talus', q: 'What is the pile of broken rock at the foot of a butte called?',
      opts: ['Talus or scree', 'Lava', 'Sand dunes'], right: 0,
      why: 'Bits of rock that fall down the sides of a butte are called talus or scree.' },
    { id: 'monument', q: 'Where is the most famous group of buttes in the world?',
      opts: ['Monument Valley', 'The Sahara', 'Antarctica'], right: 0,
      why: 'Monument Valley, in Utah and Arizona, has the most famous group of buttes in the world.' },
    { id: 'tibet', q: 'Which is the largest and highest plateau in the world?',
      opts: ['The Tibetan Plateau', 'The Colorado Plateau', 'The Grand Canyon'], right: 0,
      why: 'The Tibetan Plateau, in Asia, is the largest and highest, nicknamed the roof of the world.' },
    { id: 'word', q: 'What does the Spanish word mesa mean?',
      opts: ['Table', 'Tower', 'Mountain'], right: 0,
      why: 'Mesa is the Spanish word for table, as a mesa is flat on top like one.' },
    /* (v1.273.1) in place of where mesas are found: the garden's own Mesa
       (v1.20) is wider than it is tall, with steep sides and a flat top */
    { id: 'garden', q: 'The Mesa in this garden is wider than it is tall, with a flat top and steep sides. Which is it?',
      opts: ['A mesa', 'A butte', 'A plateau'], right: 0,
      why: 'Wide, flat on top and steep at the sides, it is a mesa, just as its name says.' },
    { id: 'carved', q: 'What carved mesas and buttes out of high, flat land?',
      opts: ['Water and wind wearing it away', 'Earthquakes', 'Animals digging'], right: 0,
      why: 'Streams, rain and wind slowly wore away the softer rock, leaving the parts under hard caprock standing.' },
    { id: 'spire', q: 'What does a butte slowly become as wind and rain wear it away?',
      opts: ['A slender spire', 'A wide, flat plateau', 'A volcano'], right: 0,
      why: 'A butte slowly becomes a slender spire, until even its caprock wears away.' }
  ];
  GG.FLAT_TOP_FACTS = [
    'A plateau is high, flat land that stretches for many miles above the land around it, with a steep slope or cliffs on at least one side.',
    'Mesa is the Spanish word for table. A mesa is a wide, flat-topped hill or mountain with steep sides.',
    'A butte is a smaller flat-topped hill with steep slopes on all sides. Most geographers say a butte is taller than it is wide, and a mesa wider than it is tall.',
    'Mesas and buttes are topped with caprock, a hard layer that wears away slowly and protects the softer rock beneath it.',
    'Wearing away by water and wind can carve a plateau into smaller pieces called mesas, and mesas into buttes.',
    'A butte slowly becomes a slender spire, until even its caprock wears away. The bits of rock that fall are called talus or scree.',
    'The Tibetan Plateau, in Asia, is the largest and highest plateau in the world, nicknamed the roof of the world.',
    'Grand Mesa, in Colorado, is the largest mesa in the world: about 64 km long, with a cap of basalt.',
    'Monument Valley, in Utah and Arizona, has the most famous group of buttes in the world, among them a pair called the Mittens.',
    'The Colorado River cut the Grand Canyon down into the Colorado Plateau.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff';
  var SKY = '#a8d0ea', ROCK = '#c2683e', ROCK2 = '#9a4c2c', CAP = '#6e3420', LINE = 'rgba(255,220,180,0.35)', GROUND = '#7a5232', SAND = '#dcae70';
  function sky(c) { rect(c, SKY, 18, 54, 184, 248); }
  function ground(c, y) { rect(c, SAND, 18, y || 250, 184, 302 - (y || 250)); rect(c, GROUND, 18, 266, 184, 36); }
  /* high, flat-topped land from x0 to x1, its top at y, standing on the
     ground at y 262: steep sides, a dark band of hard caprock on top, and
     pale lines for the layers of rock beneath */
  function flatTop(c, x0, x1, y, cap) {
    var s = Math.max(4, Math.min(12, (262 - y) * 0.08));
    c.fillStyle = ROCK; poly(c, [[x0 - s, 262], [x0, y], [x1, y], [x1 + s, 262]]);
    c.fillStyle = ROCK2; poly(c, [[x1 - 2, y], [x1, y], [x1 + s, 262], [x1 + s - 10, 262]]);
    c.fillStyle = CAP; poly(c, [[x0, y], [x1, y], [x1 + 1, y + (cap || 10)], [x0 - 1, y + (cap || 10)]]);
    nib(c, LINE, 1.5);
    for (var ly = y + (cap || 10) + 14; ly < 258; ly += 14) sline(c, x0 + (ly - y) * s / (262 - y) + 2, ly, x1 - 2, ly);
  }
  function talus(c, x, w) { c.fillStyle = ROCK2; for (var i = 0; i < 7; i++) circ(c, x - w / 2 + i * w / 6, 260 - (i % 2) * 3, 3); }
  function rain(c, x0, x1) { nib(c, 'rgba(60,90,130,0.7)', 1.6); for (var i = 0; i < 6; i++) { var x = x0 + i * (x1 - x0) / 5; sline(c, x, 70 + (i % 2) * 14, x - 6, 92 + (i % 2) * 14); } }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var X = 110;
    if (id === 'many') {
      sky(c); ground(c);
      flatTop(c, 18, 156, 132, 10);
      arrow(c, 70, 118, 24, 118, GOLD, 3); arrow(c, 104, 118, 150, 118, GOLD, 3);
      words(c, 'miles and miles', X, 282, 15, WHITE);
    } else if (id === 'roof') {
      sky(c); ground(c);
      flatTop(c, 18, 202, 150, 8);
      c.fillStyle = '#8a8478'; poly(c, [[40, 150], [62, 104], [84, 150]]); poly(c, [[110, 150], [138, 96], [166, 150]]);
      c.fillStyle = '#f4f8fc'; poly(c, [[62, 104], [68, 116], [56, 116]]); poly(c, [[138, 96], [145, 110], [131, 110]]);
      words(c, 'the largest and highest', X, 282, 15, WHITE);
    } else if (id === 'lava') {
      sky(c); ground(c);
      c.fillStyle = '#4a4440'; poly(c, [[18, 262], [18, 150], [202, 150], [202, 262]]);
      nib(c, '#6a625a', 2); [176, 202, 228].forEach(function (y) { sline(c, 18, y, 202, y); });
      c.fillStyle = '#e8601c'; poly(c, [[100, 150], [124, 150], [176, 142], [190, 150], [202, 150], [202, 144], [150, 136], [112, 142]]);
      c.fillStyle = '#ffb030'; poly(c, [[106, 150], [118, 150], [116, 156], [108, 156]]);
      words(c, 'lava, again and again', X, 282, 15, WHITE);
    } else if (id === 'canyon') {
      sky(c); ground(c);
      flatTop(c, 18, 202, 126, 10);
      c.fillStyle = SKY; poly(c, [[78, 126], [142, 126], [130, 180], [122, 220], [98, 220], [90, 180]]);
      c.fillStyle = ROCK2; poly(c, [[90, 180], [98, 220], [104, 220], [96, 180]]);
      c.fillStyle = '#3a7ac0'; poly(c, [[96, 214], [124, 214], [122, 222], [98, 222]]);
      c.fillStyle = ROCK; poly(c, [[78, 222], [142, 222], [142, 262], [78, 262]]);
      words(c, 'the Grand Canyon', X, 282, 15, WHITE);
    } else if (id === 'table') {
      sky(c); ground(c);
      flatTop(c, 30, 140, 168, 10);
      nib(c, '#5a3a20', 4); c.fillStyle = '#8a5a30'; c.fillRect(150, 218, 44, 6); sline(c, 156, 224, 156, 252); sline(c, 188, 224, 188, 252);
      words(c, 'like a table', X, 282, 15, WHITE);
    } else if (id === 'wider') {
      sky(c); ground(c);
      flatTop(c, 40, 180, 186, 10);
      arrow(c, 106, 168, 44, 168, GOLD, 3); arrow(c, 114, 168, 176, 168, GOLD, 3);
      nib(c, GOLD, 3); arrow(c, 192, 214, 192, 190, GOLD, 3); arrow(c, 192, 236, 192, 258, GOLD, 3);
      words(c, 'wide and flat', X, 282, 15, WHITE);
    } else if (id === 'biggest') {
      sky(c); ground(c);
      flatTop(c, 26, 194, 156, 16);
      c.fillStyle = '#3a3634'; poly(c, [[26, 156], [194, 156], [195, 172], [25, 172]]);
      words(c, 'about 64 km long', X, 282, 15, WHITE);
    } else if (id === 'pieces') {
      sky(c); ground(c);
      flatTop(c, 18, 82, 150, 10); flatTop(c, 112, 202, 150, 10);
      c.fillStyle = '#3a7ac0'; poly(c, [[88, 262], [106, 262], [100, 252], [94, 252]]);
      nib(c, '#3a7ac0', 3); sline(c, 97, 160, 97, 250);
      words(c, 'cut off by streams', X, 282, 15, WHITE);
    } else if (id === 'taller') {
      sky(c); ground(c);
      flatTop(c, 86, 134, 96, 10);
      arrow(c, 110, 84, 90, 84, GOLD, 3); arrow(c, 110, 84, 130, 84, GOLD, 3);
      arrow(c, 160, 160, 160, 100, GOLD, 3); arrow(c, 160, 196, 160, 256, GOLD, 3);
      words(c, 'tall and narrow', X, 282, 15, WHITE);
    } else if (id === 'mittens') {
      sky(c); ground(c);
      flatTop(c, 36, 74, 126, 8); c.fillStyle = ROCK; poly(c, [[78, 262], [80, 150], [88, 150], [90, 262]]);
      flatTop(c, 120, 158, 120, 8); c.fillStyle = ROCK; poly(c, [[162, 262], [164, 146], [172, 146], [174, 262]]);
      words(c, 'like two mittens', X, 282, 15, WHITE);
    } else if (id === 'spire') {
      sky(c); ground(c); rain(c, 60, 170);
      flatTop(c, 98, 122, 110, 8);
      nib(c, 'rgba(255,255,255,0.7)', 2); c.setLineDash([5, 5]); c.strokeRect(78, 110, 64, 150); c.setLineDash([]);
      talus(c, 110, 90);
      words(c, 'thinner and thinner', X, 282, 15, WHITE);
    } else {
      sky(c); ground(c);
      flatTop(c, 84, 136, 150, 10);
      talus(c, 110, 100);
      words(c, 'steep on every side', X, 282, 15, WHITE);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 206, BG = '#3a2e28';
  var IX = { plateau: 252, mesa: 308, butte: 364 }, IY = 86;
  function sign(c, k, x, y) {
    c.fillStyle = '#f0e2d4'; circ(c, x, y, 11);
    c.fillStyle = '#7a3a24';
    /* the plateau runs out to both sides, cut by a canyon in the middle */
    if (k === 'plateau') { c.save(); c.beginPath(); c.arc(x, y, 11, 0, TAU); c.clip(); poly(c, [[x - 12, y + 12], [x - 12, y - 1], [x - 3, y - 1], [x - 1, y + 5], [x + 1, y + 5], [x + 3, y - 1], [x + 12, y - 1], [x + 12, y + 12]]); c.restore(); }
    else if (k === 'mesa') poly(c, [[x - 7, y + 6], [x - 4, y - 3], [x + 4, y - 3], [x + 7, y + 6]]);
    else poly(c, [[x - 3, y + 7], [x - 2, y - 7], [x + 2, y - 7], [x + 3, y + 7]]);
  }
  /* the three on the board, from left to right: [left, right, top] */
  var SHAPE = { plateau: [214, 262, 170], mesa: [282, 334, 206], butte: [356, 372, 172] };
  function shapeAt(c, S) {
    var s = Math.max(4, Math.min(10, (256 - S[2]) * 0.08));
    c.fillStyle = '#c2683e'; poly(c, [[S[0] - s, 256], [S[0], S[2]], [S[1], S[2]], [S[1] + s, 256]]);
    c.fillStyle = '#6e3420'; poly(c, [[S[0], S[2]], [S[1], S[2]], [S[1] + 1, S[2] + 7], [S[0] - 1, S[2] + 7]]);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, FTT, 'screen-flattops', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.save(); e2.beginPath(); e2.rect(222, 136, 172, 136); e2.clip();
      e2.fillStyle = '#a8d0ea'; e2.fillRect(222, 136, 172, 136);
      e2.fillStyle = '#dcae70'; e2.fillRect(222, 250, 172, 22);
      shapeAt(e2, SHAPE.plateau); shapeAt(e2, SHAPE.mesa); shapeAt(e2, SHAPE.butte);
      e2.restore();
    });
    if (e <= 0) return;
    var k = C.k, S = SHAPE[k], g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 15, 0, TAU); c.stroke();
    /* the chosen one in gold, rain on it and bits of rock tumbling down */
    c.globalAlpha = g;
    c.save(); c.beginPath(); c.rect(222, 136, 172, 136); c.clip();
    var m = (t * 0.6) % 1, s = Math.max(4, Math.min(10, (256 - S[2]) * 0.08)), mx = (S[0] + S[1]) / 2;
    nib(c, GOLD, 4); c.beginPath(); c.moveTo(S[0] - s, 256); c.lineTo(S[0], S[2]); c.lineTo(S[1], S[2]); c.lineTo(S[1] + s, 256); c.stroke();
    nib(c, 'rgba(40,70,110,0.75)', 1.5);
    for (var i = 0; i < 4; i++) { var rx = mx - 18 + i * 12, ry = 140 + ((m + i * 0.27) % 1) * 30; sline(c, rx, ry, rx - 3, ry + 8); }
    c.fillStyle = '#9a4c2c'; circ(c, S[1] + s * 0.4 + 3, S[2] + 14 + m * (240 - S[2]), 3); circ(c, S[0] - s * 0.4 - 3, S[2] + 30 + ((m + 0.5) % 1) * (222 - S[2]), 2.5);
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#f2e6dc'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { plateau: 'huge, high and flat', mesa: 'a wide table', butte: 'a tall tower' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var FTT = GG.FlatTops = GG.dr.kit('flattops', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = FTT.order, cardOf = FTT.cardOf, kindOf = FTT.kindOf;
  GG.pickTable(FTT, {
    key: 'flattops', pre: 'tq', per: PER_DAY, order: order, qs: QS, facts: GG.FLAT_TOP_FACTS, next: 'nextCard',
    intro: 'High, flat-topped land comes in three sizes. A plateau stretches for many miles, a mesa is a flat-topped hill wider than it is tall, and a butte is a flat-topped tower taller than it is wide.',
    q: 'Is it a plateau, a mesa or a butte?',
    run: 'Watch the rain\u2026', more: 'And a question about flat-topped land:',
    at: 'the flat top board'
  });
  GG.tableBase(FTT, { label: ['FLAT TOPS', 'flat top board'], prompt: ['Tap to find out about plateaus, mesas and buttes', 'Tap to look at today\u2019s flat top cards'], spot: [199, 1180, -300, 11, true, 2], key: 'flattops', pre: 'tq', hint: 'Near here there is a flat top board. Is each card about a plateau, a mesa or a butte?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a wide flat-topped hill and a narrow tower on a board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#a8d0ea'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#c2683e'; c.beginPath(); c.moveTo(-17, -16); c.lineTo(-14, -30); c.lineTo(2, -30); c.lineTo(5, -16); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(9, -16); c.lineTo(10, -38); c.lineTo(15, -38); c.lineTo(16, -16); c.closePath(); c.fill();
      c.fillStyle = '#6e3420'; c.fillRect(-14, -30, 16, 3); c.fillRect(10, -38, 5, 3);
    }], draw: ['tq-stage', GG.dr.scene(FTT, 'screen-flattops', BG, '#ece2da', '#f6f0ea', '#ece2da', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
