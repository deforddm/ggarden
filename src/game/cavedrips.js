/* Guin's Garden - v1.266: Stalactite, stalagmite or column?

   A cave board: on the left of the card, a picture of something in a
   limestone cave, like a hollow soda straw, a mound where drops land or a
   pillar from floor to ceiling; on the right, a dark board of cave with
   three little signs along the top. Each day three cards come up, one at a
   time, out of twelve, and she says which it is. Then the one hanging from
   the ceiling glows gold while drops fall from its tip, the one on the
   floor glows gold while drops land on it, or the column glows gold from
   top to bottom.
   Every fact was checked (December 2026), all from the US National Park
   Service:
   - "Speleothems (cave formations)" (nps.gov/subjects/caves): stalactites
     range from small, slender soda straws to thick, massive pendants tens
     of feet long and wide; they are usually made of calcite; the word
     stalactite is Greek for "oozing out in drops"; all stalactites begin
     as hollow soda straws; stalagmites are built up by water dripping from
     above, and where the drop hits the floor, carbon dioxide is given off
     and carbonate is left as a mound; stalagmites are usually larger in
     diameter than the stalactites above them; columns are both, together,
     and can be over 65 feet (20 m) in height and diameter.
   - Mammoth Cave National Park, "Stalactites, stalagmites, and cave
     formations": water dissolves the limestone above and leaves calcium
     carbonate on the ceilings and floors below; stalactites hang from the
     ceiling and drip water while they are forming; "stalactites hang TIGHT
     to the ceiling" and "stalagmites push up with all of their MIGHT"; when
     the two meet, a column forms, a post from floor to ceiling; the
     formations took thousands of years to form, and broken ones may take
     centuries to regrow.
   - Great Basin National Park (Lehman Caves, Nevada), "Speleothems (cave
     formations)": the oldest stalagmite tested there is estimated at 2.2
     million years old; size can be misleading: the largest column in the
     cave may be younger than a two-inch soda straw.
   - Oregon Caves National Monument and Preserve, "Speleothems": a column,
     where a stalactite and stalagmite join, is sometimes called a pillar
     or a broomstick.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.cavedrips = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,22,20,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5835;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'tite', name: 'Stalactite', short: 'Stalactite', secret: 'Grows downwards' },
    { id: 'mite', name: 'Stalagmite', short: 'Stalagmite', secret: 'Grows upwards' },
    { id: 'col', name: 'Column', short: 'Column', secret: 'The two joined up' }
  ];
  var CARDS = [
    { id: 'tight', k: 'tite', name: 'Hanging on', ask: 'It hangs tight to the ceiling of a cave, like an icicle.',
      says: 'Stalactite! Stalactites hang tight to the ceiling.' },
    { id: 'straw', k: 'tite', name: 'A soda straw', ask: 'A thin, hollow tube hanging from the ceiling: how every one of these begins.',
      says: 'Stalactite! Every stalactite begins as a hollow soda straw.' },
    { id: 'drops', k: 'tite', name: 'Oozing out in drops', ask: 'Its name comes from the Greek for \u2018oozing out in drops\u2019.',
      says: 'Stalactite! The word stalactite comes from the Greek for \u2018oozing out in drops\u2019.' },
    { id: 'massive', k: 'tite', name: 'Tens of feet long', ask: 'Thick and massive, hanging tens of feet down from the ceiling.',
      says: 'Stalactite! Stalactites can be thick, massive pendants tens of feet long.' },
    { id: 'might', k: 'mite', name: 'With all its might', ask: 'It pushes up from the floor of a cave with all of its might.',
      says: 'Stalagmite! Stalagmites push up from the floor with all of their might.' },
    { id: 'mound', k: 'mite', name: 'Where drops land', ask: 'A mound that builds up on the floor, just where the falling drops land.',
      says: 'Stalagmite! A stalagmite builds up where the drops hit the floor.' },
    { id: 'wider', k: 'mite', name: 'The wider one', ask: 'Usually wider across than the one hanging above it.',
      says: 'Stalagmite! Stalagmites are usually wider than the stalactites above them.' },
    { id: 'old', k: 'mite', name: '2.2 million years', ask: 'One on the floor of Lehman Caves, in Nevada, is about 2.2 million years old.',
      says: 'Stalagmite! The oldest stalagmite tested in Lehman Caves is about 2.2 million years old.' },
    { id: 'meet', k: 'col', name: 'When they meet', ask: 'What forms when one growing down and one growing up at last meet.',
      says: 'Column! When a stalactite and a stalagmite meet, they make a column.' },
    { id: 'post', k: 'col', name: 'Floor to ceiling', ask: 'A stone post that reaches all the way from the floor to the ceiling.',
      says: 'Column! A column reaches from the floor to the ceiling, like a post.' },
    { id: 'broom', k: 'col', name: 'A broomstick', ask: 'Sometimes called a pillar, or even a broomstick.',
      says: 'Column! A column is sometimes called a pillar or a broomstick.' },
    { id: 'giant', k: 'col', name: 'Over 20 metres', ask: 'It can grow over 20 metres (65 feet) tall and just as wide.',
      says: 'Column! Columns can grow over 20 metres tall and wide.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'calcite', q: 'What are most stalactites made of?',
      opts: ['Calcite', 'Pure gold', 'Ice'], right: 0,
      why: 'Stalactites are usually made of calcite, left behind by dripping water.' },
    { id: 'straw', q: 'How does every stalactite begin?',
      opts: ['As a hollow soda straw', 'As a round ball', 'As a flat sheet'], right: 0,
      why: 'All stalactites begin as hollow soda straws.' },
    { id: 'column', q: 'What is a column?',
      opts: ['A stalactite and a stalagmite joined together', 'A stalactite that broke off', 'A stalagmite that fell over'], right: 0,
      why: 'A stalactite and a stalagmite that grew until they met.' },
    { id: 'size', q: 'Is the biggest formation in a cave always the oldest?',
      opts: ['No: size can be misleading', 'Yes, always', 'Only if it is a column'], right: 0,
      why: 'No. In Lehman Caves, the biggest column may be younger than a soda straw just 5 centimetres long.' },
    { id: 'old', q: 'About how old is the oldest stalagmite tested in Lehman Caves, Nevada?',
      opts: ['About 2.2 million years', 'About a hundred and fifty years', 'About 10 years'], right: 0,
      why: 'About 2.2 million years.' },
    { id: 'lava', q: 'Why are there no stalactites in the lava tube on Cloudtop Ridge?',
      opts: ['It is made of lava, not limestone', 'It is much too cold and dark in there for them', 'The bats knock them down'], right: 0,
      why: 'Stalactites form in limestone caves, and the lava tube is made of lava.' },
    { id: 'broken', q: 'How long can a broken cave formation take to grow back?',
      opts: ['Centuries', 'About a week', 'Just a day or two'], right: 0,
      why: 'Broken formations may take centuries to grow back.' },
    { id: 'limestone', q: 'Which rock does the water dissolve before it drips into these caves?',
      opts: ['Limestone', 'Hard granite', 'Lava'], right: 0,
      why: 'Water dissolves the limestone above, then leaves calcite behind in the cave below.' }
  ];
  GG.CAVE_DRIP_FACTS = [
    'Stalactites hang from the ceiling of a cave, like icicles. A way to remember: stalactites hang tight to the ceiling.',
    'Stalagmites build up from the floor, where drops of water land. A way to remember: stalagmites push up with all their might.',
    'When a stalactite and a stalagmite grow until they meet, they make a column that reaches from floor to ceiling.',
    'These shapes grow in limestone caves. Water dissolves the limestone above the cave, then leaves calcite behind, drop by drop, below.',
    'Every stalactite starts as a thin, hollow tube called a soda straw.',
    'The word stalactite comes from the Greek for \u2018oozing out in drops\u2019.',
    'Stalagmites are usually wider than the stalactites above them.',
    'Columns can grow over 20 metres (65 feet) tall and wide.',
    'Size can fool you: in Lehman Caves, in Nevada, the biggest column may be younger than a soda straw only 5 centimetres (2 inches) long.',
    'Cave formations take thousands of years to form, and a broken one may take centuries to grow back.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff';
  var CAVE = '#3a302a', ROCK = '#5a4c42', STONE = '#d8c8a8', STONE2 = '#b8a684', DROP = '#9ad0f0';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), h = 4 + w * 2;
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * h, y1 + Math.sin(a) * h, x1 + Math.cos(a + 2.3) * h, y1 + Math.sin(a + 2.3) * h, x1 + Math.cos(a - 2.3) * h, y1 + Math.sin(a - 2.3) * h]);
  }
  /* a hanging cone from y0 down to its tip at y1 */
  function down(c, x, y0, y1, w, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x - w, y0); c.quadraticCurveTo(x - w * 0.3, y0 + (y1 - y0) * 0.6, x, y1); c.quadraticCurveTo(x + w * 0.3, y0 + (y1 - y0) * 0.6, x + w, y0); c.closePath(); c.fill(); }
  /* a mound from the floor at y0 up to its top at y1 */
  function up(c, x, y0, y1, w, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x - w, y0); c.quadraticCurveTo(x - w * 0.55, y1, x, y1); c.quadraticCurveTo(x + w * 0.55, y1, x + w, y0); c.closePath(); c.fill(); }
  /* a pillar from y0 to y1, narrowest in the middle */
  function pillar(c, x, y0, y1, w, col) { var m = (y0 + y1) / 2; c.fillStyle = col; c.beginPath(); c.moveTo(x - w, y0); c.quadraticCurveTo(x - w * 0.35, m, x - w, y1); c.lineTo(x + w, y1); c.quadraticCurveTo(x + w * 0.35, m, x + w, y0); c.closePath(); c.fill(); }
  function drop(c, x, y, r, col) { c.fillStyle = col || DROP; c.beginPath(); c.moveTo(x, y - r * 1.8); c.quadraticCurveTo(x + r, y - r * 0.3, x + r, y); c.arc(x, y, r, 0, Math.PI); c.quadraticCurveTo(x - r, y - r * 0.3, x, y - r * 1.8); c.fill(); }
  function cave(c, top, bot) {
    rect(c, CAVE, 18, 54, 184, 248);
    if (top) { c.fillStyle = ROCK; c.beginPath(); c.moveTo(18, 54); c.lineTo(202, 54); c.lineTo(202, 76); for (var i = 0; i <= 8; i++) c.lineTo(202 - i * 23, 74 + (i % 2) * 6); c.lineTo(18, 76); c.closePath(); c.fill(); }
    if (bot) { c.fillStyle = ROCK; c.beginPath(); c.moveTo(18, 266); for (var j = 0; j <= 8; j++) c.lineTo(18 + j * 23, 262 + (j % 2) * 5); c.lineTo(202, 266); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill(); }
  }
  function explorer(c, x, y) { c.fillStyle = '#e86a3a'; c.fillRect(x - 3, y - 14, 6, 10); c.fillStyle = '#f0c8a0'; circ(c, x, y - 17, 3); nib(c, '#e86a3a', 2); sline(c, x - 2, y - 4, x - 3, y); sline(c, x + 2, y - 4, x + 3, y); c.fillStyle = '#ffe680'; circ(c, x, y - 20, 1.5); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (id === 'tight') {
      cave(c, true, false);
      down(c, 110, 74, 236, 26, STONE);
      nib(c, STONE2, 2); sline(c, 102, 90, 106, 200);
      words(c, 'hanging on', 110, 282, 16, WHITE);
    } else if (id === 'straw') {
      cave(c, true, false);
      [[60, 150], [86, 196], [112, 130], [138, 178], [164, 160]].forEach(function (s) {
        c.fillStyle = STONE; c.fillRect(s[0] - 4, 74, 8, s[1] - 74);
        c.fillStyle = CAVE; c.fillRect(s[0] - 1.5, 80, 3, s[1] - 80);
        drop(c, s[0], s[1] + 9, 3.5);
      });
      words(c, 'thin and hollow', 110, 282, 16, WHITE);
    } else if (id === 'drops') {
      cave(c, true, false);
      down(c, 110, 74, 170, 20, STONE);
      [190, 218, 248].forEach(function (y) { drop(c, 110, y, 5); });
      words(c, 'drop by drop', 110, 282, 16, WHITE);
    } else if (id === 'massive') {
      cave(c, true, true);
      down(c, 96, 74, 230, 54, STONE);
      down(c, 168, 74, 130, 16, STONE2);
      explorer(c, 164, 262);
      words(c, 'tens of feet', 110, 286, 16, WHITE);
    } else if (id === 'might') {
      cave(c, false, true);
      up(c, 110, 266, 96, 34, STONE);
      [[60, 210], [160, 210], [60, 150], [160, 150]].forEach(function (a) { arrow(c, a[0], a[1], a[0], a[1] - 30, GOLD, 3); });
      words(c, 'pushing up', 110, 286, 16, WHITE);
    } else if (id === 'mound') {
      cave(c, true, true);
      down(c, 110, 74, 96, 10, STONE2);
      [130, 170, 210].forEach(function (y) { drop(c, 110, y, 5); });
      up(c, 110, 266, 228, 40, STONE);
      words(c, 'drops land here', 110, 286, 16, WHITE);
    } else if (id === 'wider') {
      cave(c, true, true);
      down(c, 110, 74, 150, 14, STONE2);
      up(c, 110, 266, 176, 44, STONE);
      nib(c, GOLD, 3); sline(c, 62, 252, 158, 252);
      c.fillStyle = GOLD; poly(c, [58, 252, 66, 246, 66, 258]); poly(c, [162, 252, 154, 246, 154, 258]);
      words(c, 'the wide one', 110, 286, 16, WHITE);
    } else if (id === 'old') {
      cave(c, false, true);
      up(c, 110, 266, 92, 48, STONE);
      /* cut open: rings of growth inside */
      nib(c, STONE2, 2);
      for (var r = 1; r <= 4; r++) { c.beginPath(); c.moveTo(110 - r * 10, 266); c.quadraticCurveTo(110 - r * 5.5, 92 + (5 - r) * 30, 110, 92 + (5 - r) * 30); c.quadraticCurveTo(110 + r * 5.5, 92 + (5 - r) * 30, 110 + r * 10, 266); c.stroke(); }
      words(c, 'very, very old', 110, 286, 16, WHITE);
    } else if (id === 'meet') {
      cave(c, true, true);
      down(c, 110, 74, 156, 22, STONE);
      up(c, 110, 266, 176, 32, STONE);
      arrow(c, 150, 120, 150, 152, GOLD, 3); arrow(c, 150, 220, 150, 186, GOLD, 3);
      words(c, 'nearly touching', 110, 286, 16, WHITE);
    } else if (id === 'post') {
      cave(c, true, true);
      pillar(c, 110, 74, 266, 30, STONE);
      words(c, 'like a post', 110, 286, 16, WHITE);
    } else if (id === 'broom') {
      cave(c, true, true);
      pillar(c, 110, 74, 266, 9, STONE);
      c.fillStyle = STONE; ell(c, 110, 258, 22, 10); ell(c, 110, 80, 18, 8);
      words(c, 'a broomstick', 110, 286, 16, WHITE);
    } else {
      cave(c, true, true);
      pillar(c, 98, 74, 266, 56, STONE);
      explorer(c, 176, 262);
      words(c, 'over 20 m', 110, 286, 16, WHITE);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#1e1814';
  var IX = { tite: 252, mite: 308, col: 364 }, IY = 86;
  var TOP = 150, BOT = 260, XS = { tite: 254, col: 308, mite: 362 };
  function sign(c, k, x, y, col) {
    col = col || '#e8dccc';
    c.fillStyle = col; c.fillRect(x - 12, y - 13, 24, 3); c.fillRect(x - 12, y + 10, 24, 3);
    if (k === 'tite') down(c, x, y - 10, y + 6, 6, col);
    else if (k === 'mite') up(c, x, y + 10, y - 6, 7, col);
    else pillar(c, x, y - 10, y + 10, 6, col);
  }
  function shape(c, k, col) {
    if (k === 'tite') down(c, XS.tite, TOP, 222, 14, col);
    else if (k === 'mite') up(c, XS.mite, BOT, 190, 20, col);
    else pillar(c, XS.col, TOP, BOT, 14, col);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, CDT, 'screen-cavedrips', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#4a3e36'; e2.fillRect(222, 138, 172, TOP - 136); e2.fillRect(222, BOT, 172, 270 - BOT);
      shape(e2, 'tite', '#a89880'); shape(e2, 'mite', '#a89880'); shape(e2, 'col', '#a89880');
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g * (0.75 + 0.25 * Math.sin(t * 4));
    shape(c, k, GOLD);
    c.globalAlpha = g;
    if (k === 'tite' || k === 'mite') {
      /* drops fall from the tip, or land on the mound */
      var x = XS[k], y0 = k === 'tite' ? 228 : TOP + 4, y1 = k === 'tite' ? BOT - 4 : 186;
      for (var i = 0; i < 2; i++) { var u = (t * 0.8 + i / 2) % 1; drop(c, x, y0 + (y1 - y0) * u * u, 3.5, '#bfe6ff'); }
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#efe4d4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { tite: 'hangs from the ceiling', mite: 'builds up from the floor', col: 'joins floor and ceiling' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which is it', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var CDT = GG.CaveDrips = GG.dr.kit('cavedrips', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = CDT.order, cardOf = CDT.cardOf, kindOf = CDT.kindOf;
  GG.pickTable(CDT, {
    key: 'cavedrips', pre: 'cq', per: PER_DAY, order: order, qs: QS, facts: GG.CAVE_DRIP_FACTS, next: 'nextCard',
    intro: 'In a limestone cave, dripping water leaves stone behind, drop by drop. Some shapes hang from the ceiling, some build up from the floor, and some join the two together.',
    q: 'Is it a stalactite, a stalagmite or a column?',
    run: 'Watch the cave\u2026', more: 'And a question about caves:',
    at: 'the cave board'
  });
  GG.tableBase(CDT, { label: ['CAVE', 'cave board'], prompt: ['Tap to find out about the shapes in a cave', 'Tap to look at today\u2019s cave cards'], spot: [193, 1180, -300, 10, true, 2], key: 'cavedrips', pre: 'cq', hint: 'Near here there is a cave board. Is each card a stalactite, a stalagmite or a column?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little cave with a stalactite and a stalagmite on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#d8c8a8';
      c.beginPath(); c.moveTo(-12, -46); c.lineTo(-4, -46); c.lineTo(-8, -30); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(2, -16); c.lineTo(14, -16); c.lineTo(8, -30); c.closePath(); c.fill();
    }], draw: ['cq-stage', GG.dr.scene(CDT, 'screen-cavedrips', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
