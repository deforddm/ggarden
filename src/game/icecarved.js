/* Guin's Garden - v1.271: Cirque, horn or arête?

   An ice-carved mountain board: on the left of the card, a picture of
   something about one of the shapes glaciers carve high in the mountains,
   like a hollow with a little lake in it, a peak as sharp as a pyramid, or
   a ridge as jagged as a saw blade; on the right, a board with mountains
   and three little signs along the top. Each day three cards come up, one
   at a time, out of twelve, and she says which it is. Then that shape is
   drawn in gold on the mountains, with the ice that carved it moving down
   beside it.
   Every fact was checked (December 2026):
   - National Park Service, Glacier National Park, "Glacial geology":
     cirques are round, steep-sided valleys carved by the head of a
     glacier, and many in the park still hold glaciers, snowfields or lakes
     (small alpine lakes often called tarns); Piegan Glacier sits in a
     cirque on Piegan Peak; horns are peaks scraped nearly vertical by
     glaciers on three or more sides, like Reynolds Mountain, Flinsch Peak
     and the Little Matterhorn; saw-toothed arêtes, like the Garden Wall,
     mark places where two glaciers carved each side of a ridge; glaciers
     scour valleys into a U shape; a smaller glacier can leave a hanging
     valley that ends in mid-air (Bird Woman Falls); a moraine is a
     sharp-edged ridge of loose rock, sand and silt dumped by the ice;
     paternoster lakes are a string of lakes, named for rosary beads;
     glaciers shaped long, deep lakes like Lake McDonald.
   - National Park Service, "Nunataks, arêtes, and horns": an arête is a
     thin, jagged crest that separates, or once separated, two glaciers
     side by side, looking like serrated knives or saw blades, with low
     points called cols that act as spillways for the ice; horns are
     pointed peaks bounded on at least three sides by glaciers, with flat
     faces and sharp edges that give them a pyramid shape; nunataks are
     rocky islands surrounded by flowing glacier ice; all three come from
     places where several glaciers flow.
   - National Park Service, Glacier Bay, "Anatomy of a glacier": ice
     excavates the bedrock, forming bowl-shaped cirques.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.icecarved = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,28,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var words = GG.dr.words, arrow = GG.dr.arrowP;
  var WAIT = 5985;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cirque', name: 'Cirque', short: 'Cirque', secret: 'A rounded hollow' },
    { id: 'horn', name: 'Horn', short: 'Horn', secret: 'A sharp point' },
    { id: 'arete', name: 'Ar\u00eate', short: 'Ar\u00eate', secret: 'A jagged ridge' }
  ];
  var CARDS = [
    { id: 'round', k: 'cirque', name: 'A round hollow', ask: 'A round, steep-sided hollow high on a mountain, carved by the top end of a glacier.',
      says: 'Cirque! A cirque is a round, steep-sided hollow carved by the head of a glacier.' },
    { id: 'dug', k: 'cirque', name: 'Scooped out', ask: 'Ice digging into the bedrock, high up on a mountain, scooped out this hollow.',
      says: 'Cirque! Ice digs into the bedrock and scoops out a cirque.' },
    { id: 'tarn', k: 'cirque', name: 'A tarn inside', ask: 'Many of these hold a small mountain lake, often called a tarn.',
      says: 'Cirque! Many cirques hold a small lake called a tarn.' },
    { id: 'piegan', k: 'cirque', name: 'Piegan Glacier', ask: 'Piegan Glacier, in Glacier National Park, still sits in one of these on Piegan Peak.',
      says: 'Cirque! Piegan Glacier still sits in its cirque on Piegan Peak.' },
    { id: 'sides', k: 'horn', name: 'Three sides or more', ask: 'Scraped nearly straight up and down by glaciers on three or more sides.',
      says: 'Horn! A horn was carved by glaciers on three or more sides.' },
    { id: 'pyramid', k: 'horn', name: 'A pyramid shape', ask: 'Flat faces and sharp edges, which give it the shape of a pyramid.',
      says: 'Horn! A horn\u2019s flat faces and sharp edges give it a pyramid shape.' },
    { id: 'reynolds', k: 'horn', name: 'Reynolds Mountain', ask: 'Reynolds Mountain, in Glacier National Park, with its nearly vertical top.',
      says: 'Horn! Reynolds Mountain is a horn in Glacier National Park.' },
    { id: 'flinsch', k: 'horn', name: 'Flinsch Peak', ask: 'Flinsch Peak, in Glacier National Park, carved by ice on its sides.',
      says: 'Horn! Flinsch Peak is a horn in Glacier National Park.' },
    { id: 'two', k: 'arete', name: 'Between two glaciers', ask: 'A thin crest of rock that separated two glaciers side by side, each carving away at it.',
      says: 'Ar\u00eate! An ar\u00eate is a thin crest between two glaciers side by side.' },
    { id: 'saw', k: 'arete', name: 'Saw blades', ask: 'A long top as jagged as a saw blade or a knife with teeth.',
      says: 'Ar\u00eate! An ar\u00eate is as jagged as a saw blade.' },
    { id: 'garden', k: 'arete', name: 'The Garden Wall', ask: 'The Garden Wall, in Glacier National Park, carved on both sides by ice.',
      says: 'Ar\u00eate! The Garden Wall is an ar\u00eate in Glacier National Park.' },
    { id: 'cols', k: 'arete', name: 'Dips called cols', ask: 'Along its top are low dips called cols, where ice once spilled over.',
      says: 'Ar\u00eate! The low dips along an ar\u00eate, called cols, were spillways for the ice.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'tarn', q: 'What is a small mountain lake in a cirque often called?',
      opts: ['A tarn', 'A geyser', 'An ocean'], right: 0,
      why: 'Small alpine lakes like these are often called tarns.' },
    { id: 'beads', q: 'What are a string of lakes down a glacier valley called?',
      opts: ['Paternoster lakes', 'Salt lakes', 'Oxbow lakes'], right: 0,
      why: 'They are called paternoster lakes, as they look like the beads of a rosary.' },
    { id: 'hanging', q: 'What is a hanging valley?',
      opts: ['A high valley left by a smaller glacier, ending in mid-air', 'A valley full of hanging plants', 'A cave under a waterfall'], right: 0,
      why: 'A smaller glacier can leave a high valley that ends in mid-air, like the one Bird Woman Falls pours from.' },
    { id: 'moraine', q: 'What does a glacier leave where it dumps the rock it carries?',
      opts: ['A moraine', 'A crater', 'A coral reef'], right: 0,
      why: 'It leaves a moraine: a sharp-edged ridge of loose rock, sand and silt.' },
    { id: 'nunatak', q: 'What is a nunatak?',
      opts: ['A rocky island with glacier ice flowing all round it', 'A kind of snow boot', 'A fish that lives under ice'], right: 0,
      why: 'A nunatak is a rocky island surrounded by flowing glacier ice.' },
    { id: 'cols', q: 'What are the low dips along the top of an ar\u00eate called?',
      opts: ['Cols', 'Peaks', 'Tarns'], right: 0,
      why: 'They are called cols, and they were spillways for the ice.' },
    { id: 'where', q: 'Where do ar\u00eates and horns form?',
      opts: ['Where several glaciers flow', 'In deserts, where the wind blows the sand into heaps', 'Inside caves'], right: 0,
      why: 'Ar\u00eates and horns come from glaciers wearing rock away where several glaciers flow.' },
    { id: 'lakes', q: 'What shaped long, deep lakes like Lake McDonald, in Glacier National Park?',
      opts: ['Glaciers', 'Volcanoes', 'Rivers of lava'], right: 0,
      why: 'Glaciers shaped long, deep lakes like Lake McDonald and St. Mary Lake.' }
  ];
  GG.ICE_CARVED_FACTS = [
    'A cirque is a round, steep-sided hollow carved by the head of a glacier. Many still hold a glacier, a snowfield or a small lake called a tarn.',
    'A horn is a pointed peak with glaciers on at least three sides. Its flat faces and sharp edges give it a pyramid shape.',
    'An ar\u00eate is a thin, jagged crest between two glaciers side by side, like a saw blade. The Garden Wall in Glacier National Park is one.',
    'Low dips along an ar\u00eate, called cols, were spillways for the ice.',
    'Reynolds Mountain, Flinsch Peak and the Little Matterhorn are horns in Glacier National Park.',
    'Glaciers carve valleys into a U shape, broad at the bottom and sheer on the sides.',
    'A smaller glacier can leave a hanging valley that ends in mid-air. Bird Woman Falls, in Glacier National Park, pours from one.',
    'Where a glacier dumps the rock, sand and silt it carries, it leaves a sharp-edged ridge called a moraine.',
    'A string of lakes down a glacier valley is called paternoster lakes, as they look like the beads of a rosary.',
    'A nunatak is a rocky island with glacier ice flowing all round it.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff';
  var SKY = '#a8cce8', ROCK = '#8a8478', ROCK2 = '#6a645a', SNOW = '#f4f8fc', ICE = '#cfe6f4', LAKE = '#3a8ac8', GRASS = '#568442';
  function sky(c) { rect(c, SKY, 18, 54, 184, 248); }
  /* a mountain side with a round hollow scooped out of it */
  function hollow(c, inside) {
    sky(c);
    c.fillStyle = ROCK; poly(c, [[18, 302], [18, 120], [70, 70], [150, 76], [202, 130], [202, 302]]);
    c.fillStyle = SNOW; poly(c, [[60, 80], [70, 70], [150, 76], [162, 88], [140, 92], [110, 84], [80, 92]]);
    c.fillStyle = ROCK2; c.beginPath(); c.moveTo(48, 230); c.bezierCurveTo(44, 130, 176, 130, 172, 230); c.closePath(); c.fill();
    /* a snowfield on its floor, so it reads as a bowl and not a cave mouth */
    if (inside) inside(); else { c.fillStyle = SNOW; c.beginPath(); c.moveTo(54, 230); c.bezierCurveTo(70, 200, 150, 200, 166, 230); c.closePath(); c.fill(); }
    c.fillStyle = GRASS; poly(c, [[18, 262], [202, 262], [202, 302], [18, 302]]);
  }
  function peak(c, x, top, w, base) {
    c.fillStyle = ROCK; poly(c, [[x, top], [x + w, base], [x - w, base]]);
    c.fillStyle = ROCK2; poly(c, [[x, top], [x + w, base], [x + w * 0.25, base]]);
    c.fillStyle = SNOW; poly(c, [[x, top], [x + w * 0.22, top + (base - top) * 0.22], [x - w * 0.22, top + (base - top) * 0.22]]);
  }
  function ridge(c, y, jag) {
    c.fillStyle = ROCK; c.beginPath(); c.moveTo(18, 302); c.lineTo(18, y + 20);
    for (var x = 18, i = 0; x <= 202; x += 14, i++) c.lineTo(x, y + (i % 2 ? jag : 0) + ((i * 37) % 9));
    c.lineTo(202, 302); c.closePath(); c.fill();
  }
  function iceFlow(c, x0, y0, x1, y1) { c.fillStyle = ICE; poly(c, [[x0 - 14, y0], [x0 + 14, y0], [x1 + 22, y1], [x1 - 22, y1]]); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var X = 110;
    if (id === 'round') {
      hollow(c);
      nib(c, GOLD, 3); c.beginPath(); c.moveTo(48, 230); c.bezierCurveTo(44, 130, 176, 130, 172, 230); c.stroke();
      words(c, 'high on a mountain', X, 282, 15, WHITE);
    } else if (id === 'dug') {
      hollow(c, function () { c.fillStyle = ICE; c.beginPath(); c.moveTo(56, 228); c.bezierCurveTo(54, 146, 166, 146, 164, 228); c.closePath(); c.fill(); arrow(c, 110, 160, 110, 214, '#5a7a9a', 3); });
      words(c, 'ice digging in', X, 282, 15, WHITE);
    } else if (id === 'tarn') {
      hollow(c, function () { c.fillStyle = LAKE; ell(c, 110, 226, 46, 12); c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, 98, 223, 16, 3); });
      words(c, 'a little lake', X, 282, 15, WHITE);
    } else if (id === 'piegan') {
      hollow(c, function () { c.fillStyle = ICE; c.beginPath(); c.moveTo(60, 228); c.bezierCurveTo(60, 168, 160, 168, 160, 228); c.closePath(); c.fill(); nib(c, '#9ac0dc', 2); sline(c, 84, 200, 98, 214); sline(c, 120, 196, 132, 212); });
      words(c, 'still icy', X, 282, 15, WHITE);
    } else if (id === 'sides') {
      sky(c);
      peak(c, X, 80, 80, 262);
      iceFlow(c, 50, 200, 24, 262); iceFlow(c, 170, 200, 196, 262); c.fillStyle = ICE; ell(c, X, 256, 40, 10);
      arrow(c, 66, 214, 40, 250, '#5a7a9a', 3); arrow(c, 154, 214, 180, 250, '#5a7a9a', 3);
      rect(c, GRASS, 18, 262, 184, 40);
      words(c, 'ice all round', X, 282, 15, WHITE);
    } else if (id === 'pyramid') {
      sky(c);
      peak(c, X, 76, 84, 262);
      nib(c, GOLD, 3); sline(c, X, 76, X + 21, 262); sline(c, X, 76, X - 84, 262); sline(c, X, 76, X + 84, 262);
      rect(c, GRASS, 18, 262, 184, 40);
      words(c, 'flat faces', X, 282, 15, WHITE);
    } else if (id === 'reynolds') {
      sky(c);
      peak(c, 76, 150, 60, 262); peak(c, 126, 84, 56, 262);
      rect(c, GRASS, 18, 262, 184, 40);
      words(c, 'nearly vertical', X, 282, 15, WHITE);
    } else if (id === 'flinsch') {
      sky(c);
      c.fillStyle = ICE; poly(c, [[18, 210], [202, 210], [202, 262], [18, 262]]);
      peak(c, X, 92, 52, 236);
      arrow(c, 40, 226, 66, 226, '#5a7a9a', 3); arrow(c, 180, 226, 154, 226, '#5a7a9a', 3); arrow(c, X, 252, X, 240, '#5a7a9a', 3);
      rect(c, GRASS, 18, 262, 184, 40);
      words(c, 'Glacier National Park', X, 282, 15, WHITE);
    } else if (id === 'two') {
      sky(c);
      ridge(c, 110, 22);
      iceFlow(c, 50, 150, 40, 262); iceFlow(c, 170, 150, 180, 262);
      arrow(c, 50, 170, 44, 236, '#5a7a9a', 3); arrow(c, 170, 170, 176, 236, '#5a7a9a', 3);
      words(c, 'ice on each side', X, 282, 15, '#1c3a5a');
    } else if (id === 'saw') {
      sky(c);
      ridge(c, 120, 34);
      c.fillStyle = '#c8ccd0'; poly(c, [[30, 236], [190, 236], [190, 256], [30, 256]]);
      c.fillStyle = '#c8ccd0'; for (var s = 30; s < 190; s += 16) poly(c, [[s, 236], [s + 8, 224], [s + 16, 236]]);
      words(c, 'teeth like a saw', X, 282, 15, WHITE);
    } else if (id === 'garden') {
      sky(c);
      ridge(c, 104, 26);
      c.fillStyle = GRASS; poly(c, [[18, 230], [202, 220], [202, 302], [18, 302]]);
      c.fillStyle = '#4a7a3a'; [40, 70, 150, 180].forEach(function (x) { poly(c, [[x, 238], [x - 7, 252], [x + 7, 252]]); });
      words(c, 'Glacier National Park', X, 282, 15, WHITE);
    } else {
      sky(c);
      ridge(c, 120, 20);
      c.fillStyle = SKY; poly(c, [[88, 118], [110, 150], [132, 118]]);
      c.fillStyle = ICE; poly(c, [[96, 128], [124, 128], [118, 146], [102, 146]]);
      arrow(c, 110, 132, 110, 190, '#5a7a9a', 3);
      words(c, 'a low dip', X, 282, 15, WHITE);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 206, BG = '#24324a';
  var IX = { cirque: 252, horn: 308, arete: 364 }, IY = 86;
  function sign(c, k, x, y) {
    c.fillStyle = '#dde6f0'; circ(c, x, y, 11);
    nib(c, '#3a4a60', 2.2);
    if (k === 'cirque') { c.beginPath(); c.arc(x, y - 1, 7, 0.1, Math.PI - 0.1); c.stroke(); c.fillStyle = LAKE; ell(c, x, y + 4, 4, 1.6); }
    else if (k === 'horn') { c.fillStyle = '#3a4a60'; poly(c, [[x, y - 8], [x + 7, y + 6], [x - 7, y + 6]]); }
    else { c.beginPath(); c.moveTo(x - 9, y + 3); c.lineTo(x - 5, y - 4); c.lineTo(x - 2, y + 1); c.lineTo(x + 1, y - 5); c.lineTo(x + 4, y); c.lineTo(x + 8, y - 4); c.stroke(); }
  }
  /* the three shapes on the board, from left to right */
  var CIRQ = [258, 236], HORN = [310, 150], RIDGE = [[332, 196], [342, 182], [350, 192], [358, 178], [366, 190], [374, 176], [384, 188], [394, 180]];
  function board(c, C, e, t) {
    GG.dr.signs(c, ICT, 'screen-icecarved', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.save(); e2.beginPath(); e2.rect(222, 136, 172, 136); e2.clip();
      e2.fillStyle = '#a8cce8'; e2.fillRect(222, 136, 172, 136);
      e2.fillStyle = '#8a8478'; poly(e2, [[222, 272], [222, 200], [262, 176], [290, 190], [310, 150], [330, 196]].concat(RIDGE).concat([[394, 272]]));
      e2.fillStyle = '#6a645a'; e2.beginPath(); e2.moveTo(234, 248); e2.bezierCurveTo(232, 206, 284, 206, 282, 248); e2.closePath(); e2.fill();
      e2.fillStyle = '#f4f8fc'; poly(e2, [[310, 150], [316, 164], [304, 164]]);
      e2.fillStyle = GRASS; e2.fillRect(222, 256, 172, 16);
      e2.restore();
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 15, 0, TAU); c.stroke();
    /* the chosen shape in gold, with ice moving down beside it */
    c.globalAlpha = g;
    c.save(); c.beginPath(); c.rect(222, 136, 172, 136); c.clip();
    var m = (t * 0.6) % 1;
    nib(c, GOLD, 4);
    if (k === 'cirque') {
      c.beginPath(); c.moveTo(234, 248); c.bezierCurveTo(232, 206, 284, 206, 282, 248); c.stroke();
      c.fillStyle = 'rgba(255,216,74,0.45)'; ell(c, 258, 244, 18, 5);
      c.fillStyle = 'rgba(207,230,244,0.9)'; circ(c, 258, 214 + m * 26, 4);
    } else if (k === 'horn') {
      sline(c, 310, 150, 290, 190); sline(c, 310, 150, 330, 196); sline(c, 310, 150, 314, 200);
      c.fillStyle = 'rgba(207,230,244,0.9)'; circ(c, 296 - m * 12, 176 + m * 30, 4); circ(c, 324 + m * 12, 178 + m * 30, 4);
    } else {
      c.beginPath(); c.moveTo(RIDGE[0][0], RIDGE[0][1]); for (var i = 1; i < RIDGE.length; i++) c.lineTo(RIDGE[i][0], RIDGE[i][1]); c.stroke();
      c.fillStyle = 'rgba(207,230,244,0.9)'; circ(c, 350, 196 + m * 40, 4); circ(c, 378, 194 + m * 40, 4);
    }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#e4e2f4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { cirque: 'a rounded hollow', horn: 'a sharp point', arete: 'a jagged ridge' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which shape', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var ICT = GG.IceCarved = GG.dr.kit('icecarved', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = ICT.order, cardOf = ICT.cardOf, kindOf = ICT.kindOf;
  GG.pickTable(ICT, {
    key: 'icecarved', pre: 'gq', per: PER_DAY, order: order, qs: QS, facts: GG.ICE_CARVED_FACTS, next: 'nextCard',
    intro: 'High in the mountains, glaciers carve the rock into shapes. A cirque is a rounded hollow, a horn is a sharp, pointed peak, and an ar\u00eate is a thin, jagged ridge between two glaciers.',
    q: 'Is it a cirque, a horn or an ar\u00eate?',
    run: 'Watch the ice\u2026', more: 'And a question about glaciers:',
    at: 'the mountain board'
  });
  GG.tableBase(ICT, { label: ['MOUNTAINS', 'mountain board'], prompt: ['Tap to find out about cirques, horns and ar\u00eates', 'Tap to look at today\u2019s mountain cards'], spot: [198, -300, -1180, 11, true, 2], key: 'icecarved', pre: 'gq', hint: 'Near here there is a mountain board. Is each card about a cirque, a horn or an ar\u00eate?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little sharp peak and a jagged ridge on a board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#a8cce8'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#8a8478'; c.beginPath(); c.moveTo(-18, -16); c.lineTo(-18, -26); c.lineTo(-6, -42); c.lineTo(2, -26); c.lineTo(6, -32); c.lineTo(10, -27); c.lineTo(14, -33); c.lineTo(18, -28); c.lineTo(18, -16); c.closePath(); c.fill();
      c.fillStyle = '#f4f8fc'; c.beginPath(); c.moveTo(-6, -42); c.lineTo(-3, -37); c.lineTo(-9, -37); c.closePath(); c.fill();
    }], draw: ['gq-stage', GG.dr.scene(ICT, 'screen-icecarved', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
