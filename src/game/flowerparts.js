/* Guin's Garden - v1.265: Petal, stamen or pistil?

   A flower board: on the left of the card, a picture of something about
   one part of a flower, like a bee landing, a dusty anther or seeds in the
   ovary; on the right, a dark board with a flower cut in half and three
   little signs along the top. Each day three cards come up, one at a time,
   out of twelve, and she says which part of the flower it is about. Then
   the petals of the cut flower glow gold, its stamens glow gold while
   specks of pollen float off them, or its pistil glows gold while a seed
   swells in the ovary.
   Every fact was checked (December 2026):
   - University of Florida IFAS Extension, Gardening Solutions, "Parts of a
     flower": flowers are made up of four basic parts, the pistil, stamens,
     sepals and petals; the colour of flowers usually comes from the sepals
     and petals; sepals surround the bud, protecting it as it develops; the
     brightly coloured, leaf-like petals attract pollinators, and some even
     have ultraviolet markings to direct pollinators into the flower; the
     pistil is sometimes called the female part, as it includes the ovary
     where seeds develop; a sticky stigma catches pollen, and a stalk-like
     style holds it up in the air; the ovary sits at the base of the style;
     most flowers have only one pistil; some scientists call the stamen the
     male part; it is made up of the anther, which produces pollen, and the
     filament, which holds the anther in place; most flowers have more than
     one stamen.
   - US National Park Service, Rocky Mountain National Park, "Wildflower
     anatomy": petal size, shape and colour attract pollinators and serve as
     landing pads; hovering hummingbirds seek out red tubular flowers; a
     stamen is a stem-like filament supporting an anther, where pollen is
     made; the stigma is sticky, fuzzy, lobed or star-shaped; fertilisation
     happens when pollen grows a tube down the style and the cells join in
     the ovary; when fertilised, the ova produce seeds.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.flowerparts = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,20,36,0.82)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5805;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pet', name: 'Petal', short: 'Petal', secret: 'Draws in pollinators' },
    { id: 'sta', name: 'Stamen', short: 'Stamen', secret: 'Makes the pollen' },
    { id: 'pis', name: 'Pistil', short: 'Pistil', secret: 'Where seeds develop' }
  ];
  var CARDS = [
    { id: 'colour', k: 'pet', name: 'Bright colours', ask: 'Bright, leaf-like parts that open out round the middle of the flower.',
      says: 'Petal! Bright petals open round the middle of a flower and draw in pollinators.' },
    { id: 'landing', k: 'pet', name: 'A landing pad', ask: 'A landing pad for a bee coming to the flower.',
      says: 'Petal! Petals draw in pollinators, and give them somewhere to land.' },
    { id: 'lines', k: 'pet', name: 'Hidden markings', ask: 'Some have markings that only show in ultraviolet light, guiding bees in.',
      says: 'Petal! Some petals have ultraviolet markings that guide pollinators into the flower.' },
    { id: 'tube', k: 'pet', name: 'A red tube', ask: 'Red, and shaped like a tube, for a hovering hummingbird.',
      says: 'Petal! Hovering hummingbirds look for flowers with red, tube-shaped petals.' },
    { id: 'anther', k: 'sta', name: 'The anther', ask: 'Its top part is called the anther.',
      says: 'Stamen! The anther, at the top of a stamen, makes the pollen.' },
    { id: 'filament', k: 'sta', name: 'The filament', ask: 'A thin stalk called the filament holds its anther in place.',
      says: 'Stamen! The filament is the stalk of a stamen, holding up the anther.' },
    { id: 'many', k: 'sta', name: 'More than one', ask: 'Most flowers have more than one of these.',
      says: 'Stamen! Most flowers have more than one stamen.' },
    { id: 'male', k: 'sta', name: 'The male part', ask: 'Some scientists call it the male part of a flower.',
      says: 'Stamen! Some scientists call the stamen the male part of a flower.' },
    { id: 'sticky', k: 'pis', name: 'A sticky top', ask: 'Its sticky top, the stigma, catches the pollen.',
      says: 'Pistil! The sticky stigma, at the top of the pistil, catches pollen.' },
    { id: 'style', k: 'pis', name: 'The style', ask: 'A stalk called the style holds its stigma up in the air.',
      says: 'Pistil! The style is the stalk of the pistil, holding the stigma up.' },
    { id: 'ovary', k: 'pis', name: 'The ovary', ask: 'At its base is the ovary.',
      says: 'Pistil! The ovary, at the base of the pistil, is where the seeds develop.' },
    { id: 'one', k: 'pis', name: 'Only one', ask: 'Most flowers have only one of these, right in the middle.',
      says: 'Pistil! Most flowers have only one pistil.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'sepal', q: 'What do the sepals do while a flower is still a bud?',
      opts: ['Protect it as it grows', 'Make the pollen', 'Catch the rain'], right: 0,
      why: 'Sepals surround the bud, protecting it as it develops.' },
    { id: 'four', q: 'Which are the four basic parts of a flower?',
      opts: ['Pistil, stamens, sepals and petals', 'Roots, stem, leaves and bark', 'Seeds, nuts, cones and spores'], right: 0,
      why: 'Pistil, stamens, sepals and petals.' },
    { id: 'anther', q: 'Which part of a stamen makes the pollen?',
      opts: ['The anther', 'The filament', 'The petal'], right: 0,
      why: 'The anther, held up by the filament.' },
    { id: 'stigma', q: 'Which part catches the pollen?',
      opts: ['The sticky stigma', 'The filament', 'The sepal'], right: 0,
      why: 'The sticky stigma, at the top of the pistil.' },
    { id: 'tube', q: 'How does pollen reach the ovary from the stigma?',
      opts: ['It grows a tube down the style', 'A bee carries it there', 'The wind blows it in'], right: 0,
      why: 'Pollen grows a tube down the style, and the cells join in the ovary.' },
    { id: 'hum', q: 'Which flowers do hovering hummingbirds look for?',
      opts: ['Red flowers shaped like tubes', 'Tiny white flowers', 'Flowers that open only at night'], right: 0,
      why: 'Red, tube-shaped flowers.' },
    { id: 'colour', q: 'Which parts usually give a flower its colour?',
      opts: ['The sepals and petals', 'The roots and stem', 'The stigma and the style'], right: 0,
      why: 'The colour of flowers usually comes from the sepals and petals.' },
    { id: 'seeds', q: 'What do the ova in the ovary become, once pollen reaches them?',
      opts: ['Seeds', 'Petals', 'New pollen'], right: 0,
      why: 'When fertilised, the ova produce seeds.' }
  ];
  GG.FLOWER_PART_FACTS = [
    'A flower has four basic parts: the pistil, the stamens, the sepals and the petals.',
    'Sepals surround a flower bud, protecting it as it develops. Most look like little green leaves, but some are brightly coloured.',
    'Bright petals draw in pollinators and give them somewhere to land. Some even have ultraviolet markings that guide pollinators into the flower.',
    'Hovering hummingbirds look for flowers that are red and shaped like tubes.',
    'A stamen is a thin stalk, the filament, with an anther on top. The anther makes the pollen.',
    'Most flowers have more than one stamen, but only one pistil.',
    'The pistil has three parts: a sticky stigma at the top to catch pollen, a stalk called the style, and the ovary at the bottom.',
    'Some scientists call the stamen the male part of a flower, and the pistil the female part.',
    'Pollen that lands on the stigma grows a tube down the style, to the ovary.',
    'Once pollen reaches them, the ova in the ovary become seeds.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', INK = '#2a1e2e';
  var SKY = '#cfe6f2', PINK = '#f07aa8', PINK2 = '#d85a8a', LEAF = '#5aa04a', ANTH = '#f0c030', PIS = '#7ac05a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), h = 4 + w * 2;
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * h, y1 + Math.sin(a) * h, x1 + Math.cos(a + 2.3) * h, y1 + Math.sin(a + 2.3) * h, x1 + Math.cos(a - 2.3) * h, y1 + Math.sin(a - 2.3) * h]);
  }
  /* a flower seen from the front: five petals round a middle */
  function face(c, x, y, r, col, mid) {
    c.fillStyle = col;
    for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * TAU / 5; ell(c, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.48, r * 0.48); }
    c.fillStyle = mid || ANTH; circ(c, x, y, r * 0.3);
  }
  /* a stamen: a thin filament with an anther on top */
  function stamen(c, x0, y0, x1, y1, col, acol) {
    nib(c, col, 3); sline(c, x0, y0, x1, y1);
    c.fillStyle = acol || ANTH; ell(c, x1, y1, 6, 9);
  }
  /* a pistil: an ovary at the bottom, a style, a stigma on top */
  function pistil(c, x, top, bot, s, col) {
    c.fillStyle = col; ell(c, x, bot - 14 * s, 14 * s, 16 * s);
    nib(c, col, 5 * s); sline(c, x, bot - 26 * s, x, top + 6 * s);
    c.fillStyle = col; ell(c, x, top + 4 * s, 10 * s, 5 * s);
  }
  /* one part of a flower cut in half, side on */
  function part(c, k, x, y, s, col, acol) {
    if (k === 'pet') {
      c.fillStyle = col;
      poly(c, [x - 10 * s, y + 30 * s, x - 70 * s, y - 40 * s, x - 40 * s, y + 34 * s]);
      poly(c, [x + 10 * s, y + 30 * s, x + 70 * s, y - 40 * s, x + 40 * s, y + 34 * s]);
    } else if (k === 'sta') {
      stamen(c, x - 18 * s, y + 28 * s, x - 34 * s, y - 26 * s, col, acol);
      stamen(c, x + 18 * s, y + 28 * s, x + 34 * s, y - 26 * s, col, acol);
    } else pistil(c, x, y - 40 * s, y + 34 * s, s, col);
  }
  /* a flower cut in half, side on: petals, stamens and the pistil */
  function cut(c, x, y, s) {
    part(c, 'pet', x, y, s, PINK);
    c.fillStyle = LEAF; ell(c, x, y + 38 * s, 36 * s, 10 * s);
    part(c, 'sta', x, y, s, '#8ab86a', ANTH);
    part(c, 'pis', x, y, s, PIS);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    rect(c, SKY, 18, 54, 184, 248);
    if (id === 'colour') {
      c.fillStyle = LEAF; for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + Math.PI / 5 + i * TAU / 5; ell(c, 110 + Math.cos(a) * 52, 160 + Math.sin(a) * 52, 14, 14); }
      face(c, 110, 160, 80, PINK);
      words(c, 'bright colours', 110, 282, 16, INK);
    } else if (id === 'landing') {
      face(c, 110, 196, 70, '#f0a040', '#8a5a20');
      /* a bee coming in to land */
      c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, 92, 96, 12, 8); ell(c, 112, 94, 12, 8);
      c.fillStyle = '#f0c030'; ell(c, 102, 108, 16, 10);
      nib(c, '#2a2a2a', 3); sline(c, 98, 99, 98, 117); sline(c, 106, 99, 106, 117);
      c.fillStyle = '#2a2a2a'; circ(c, 118, 106, 5);
      arrow(c, 128, 124, 128, 150, INK, 2);
      words(c, 'a landing pad', 110, 282, 16, INK);
    } else if (id === 'lines') {
      face(c, 110, 160, 80, '#f4e070', '#c09020');
      nib(c, '#7a4ab0', 3);
      for (var j = 0; j < 5; j++) { var b = -Math.PI / 2 + j * TAU / 5; for (var k = -1; k <= 1; k++) sline(c, 110 + Math.cos(b + k * 0.18) * 64, 160 + Math.sin(b + k * 0.18) * 64, 110 + Math.cos(b + k * 0.08) * 30, 160 + Math.sin(b + k * 0.08) * 30); }
      words(c, 'hidden lines', 110, 282, 16, INK);
    } else if (id === 'tube') {
      /* red tube flowers on a stem, and a hummingbird hovering */
      nib(c, LEAF, 4); sline(c, 60, 270, 60, 120);
      c.fillStyle = '#e03030'; [[60, 122], [44, 150], [76, 160]].forEach(function (p) { poly(c, [p[0] - 5, p[1], p[0] + 5, p[1], p[0] + 9, p[1] - 40, p[0] - 9, p[1] - 40]); });
      c.fillStyle = '#3a8a6a'; ell(c, 146, 120, 20, 10);
      c.fillStyle = '#2a6a4a'; poly(c, [160, 118, 184, 112, 162, 126]);
      nib(c, '#2a2a2a', 2); sline(c, 128, 116, 98, 108);
      c.fillStyle = 'rgba(200,230,220,0.7)'; ell(c, 146, 100, 8, 22);
      c.fillStyle = '#2a2a2a'; circ(c, 134, 114, 2);
      words(c, 'for hummingbirds', 110, 282, 15, INK);
    } else if (id === 'anther') {
      stamen(c, 110, 262, 110, 110, '#8ab86a');
      c.fillStyle = ANTH; ell(c, 110, 110, 24, 36);
      c.fillStyle = '#f8e070'; for (var p = 0; p < 12; p++) circ(c, 72 + (p * 37) % 80, 70 + (p * 23) % 40, 3);
      words(c, 'the anther', 110, 282, 16, INK);
    } else if (id === 'filament') {
      stamen(c, 110, 262, 110, 120, '#8ab86a');
      c.fillStyle = ANTH; ell(c, 110, 110, 16, 24);
      arrow(c, 176, 210, 122, 210, INK, 3);
      words(c, 'the stalk', 110, 282, 16, INK);
    } else if (id === 'many') {
      /* a flower from the side, with four stamens round one pistil */
      c.fillStyle = PINK;
      poly(c, [96, 222, 26, 130, 62, 228]); poly(c, [124, 222, 194, 130, 158, 228]);
      c.fillStyle = LEAF; ell(c, 110, 232, 44, 12);
      for (var m = 0; m < 4; m++) stamen(c, 110 + (m - 1.5) * 12, 222, 110 + (m - 1.5) * 30, 140, '#8ab86a');
      pistil(c, 110, 128, 226, 1.3, PIS);
      words(c, 'lots of them', 110, 282, 16, INK);
    } else if (id === 'male') {
      cut(c, 110, 170, 1.3);
      nib(c, INK, 2.5); c.beginPath(); c.arc(66, 136, 18, 0, TAU); c.stroke();
      words(c, 'the male part', 110, 282, 16, INK);
    } else if (id === 'sticky') {
      pistil(c, 110, 80, 250, 2.4, PIS);
      c.fillStyle = '#f0c030'; [[92, 84], [104, 78], [118, 82], [128, 88], [98, 92]].forEach(function (g) { circ(c, g[0], g[1], 4); });
      words(c, 'a sticky top', 110, 282, 16, INK);
    } else if (id === 'style') {
      pistil(c, 110, 80, 250, 2.4, PIS);
      arrow(c, 180, 140, 124, 140, INK, 3);
      words(c, 'holds it up', 110, 282, 16, INK);
    } else if (id === 'ovary') {
      pistil(c, 110, 80, 250, 2.4, PIS);
      /* the ovary cut open, with its seeds inside */
      c.fillStyle = '#e8f4d8'; ell(c, 110, 216, 26, 30);
      c.fillStyle = '#8a6a3a'; [[100, 204], [120, 204], [100, 226], [120, 226], [110, 215]].forEach(function (g) { ell(c, g[0], g[1], 5, 7); });
      words(c, 'cut open', 110, 282, 16, INK);
    } else {
      cut(c, 110, 170, 1.3);
      nib(c, INK, 2.5); c.beginPath(); c.ellipse(110, 166, 24, 58, 0, 0, TAU); c.stroke();
      words(c, 'just one', 110, 282, 16, INK);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#2a1830';
  var IX = { pet: 252, sta: 308, pis: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#ecdcea';
    c.fillStyle = col;
    if (k === 'pet') { c.beginPath(); c.moveTo(x, y + 12); c.quadraticCurveTo(x - 14, y - 4, x, y - 12); c.quadraticCurveTo(x + 14, y - 4, x, y + 12); c.fill(); return; }
    if (k === 'sta') { nib(c, col, 2.5); sline(c, x, y + 12, x, y - 4); ell(c, x, y - 7, 5, 7); return; }
    ell(c, x, y + 6, 8, 7); nib(c, col, 3); sline(c, x, y, x, y - 10); ell(c, x, y - 11, 7, 3);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, FPT, 'screen-flowerparts', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1; cut(e2, CX, CY + 6, 1);
      nib(e2, LEAF, 5); sline(e2, CX, CY + 48, CX, 268);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g * (0.75 + 0.25 * Math.sin(t * 4));
    part(c, k, CX, CY + 6, 1, GOLD, '#fff0a0');
    c.globalAlpha = g;
    if (k === 'sta') {
      /* specks of pollen float up off the anthers */
      for (i = 0; i < 6; i++) { var u = (t * 0.5 + i / 6) % 1, sx = CX + (i % 2 ? 34 : -34) + Math.sin(t * 2 + i) * 8, sy = CY - 20 - u * 40; c.fillStyle = 'rgba(255,230,120,' + (1 - u) + ')'; circ(c, sx, sy, 2.5); }
    } else if (k === 'pis') {
      /* a seed swells in the ovary */
      var s = clamp((t % 3) / 2, 0, 1); c.fillStyle = '#8a5a2a'; ell(c, CX, CY + 26, 3 + s * 5, 4 + s * 6);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#f0e2ee'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { pet: 'draws in pollinators', sta: 'makes the pollen', pis: 'where seeds develop' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which part', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var FPT = GG.FlowerParts = GG.dr.kit('flowerparts', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = FPT.order, cardOf = FPT.cardOf, kindOf = FPT.kindOf;
  GG.pickTable(FPT, {
    key: 'flowerparts', pre: 'fq', per: PER_DAY, order: order, qs: QS, facts: GG.FLOWER_PART_FACTS, next: 'nextCard',
    intro: 'A flower has parts with different jobs. The petals draw in pollinators, the stamens make the pollen, and the pistil in the middle is where the seeds develop.',
    q: 'Is it about the petals, a stamen or the pistil?',
    run: 'Watch the flower\u2026', more: 'And a question about flowers:',
    at: 'the flower board'
  });
  GG.tableBase(FPT, { label: ['FLOWER', 'flower board'], prompt: ['Tap to find out about the parts of a flower', 'Tap to look at today\u2019s flower cards'], spot: [192, -300, -1180, 10, true, 2], key: 'flowerparts', pre: 'fq', hint: 'Near here there is a flower board. Is each card about the petals, a stamen or the pistil?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little flower cut in half on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#f07aa8'; c.beginPath(); c.moveTo(-3, -22); c.lineTo(-14, -40); c.lineTo(-8, -21); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(3, -22); c.lineTo(14, -40); c.lineTo(8, -21); c.closePath(); c.fill();
      c.fillStyle = '#7ac05a'; c.fillRect(-1.5, -40, 3, 18); c.beginPath(); c.ellipse(0, -24, 4, 4, 0, 0, Math.PI * 2); c.fill();
    }], draw: ['fq-stage', GG.dr.scene(FPT, 'screen-flowerparts', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
