/* Guin's Garden - v1.258: Lake, bay or strait?

   A water map board: on the left of the card, a little map of somewhere
   with water and land, like the deep water of Baikal, the Bay of Bengal or
   the narrow water between the Mediterranean and the Atlantic; on the
   right, a dark board with three little signs along the top. Each day
   three cards come up, one at a time, out of twelve, and she says which
   kind of water it is. Then gold ripples spread across a lake with land all
   round it, gold waves roll into a bay from its open side, or a gold boat
   sails through a strait from one sea into the other. It is the water side
   of the island, peninsula and isthmus board.
   Every fact was checked (December 2026):
   - National Geographic Education, encyclopedic entry "Lake": a lake is a
     body of water surrounded by land, and there are millions of them;
     lakes form in pits glaciers carved, in basins made by moving crust (the
     Caspian Sea and Lake Baikal), in volcanic craters (Crater Lake, Oregon,
     formed when the cone of Mount Mazama collapsed), when a river cuts a
     shortcut across a meander in a flood (an oxbow lake), and behind dams
     people build (Lake Mead, behind the Hoover Dam); Lake Baikal, in
     Russia, is the world's deepest lake; the Caspian Sea, in Europe and
     Asia, is the world's largest lake, more than 370,000 square kilometres.
   - National Geographic Education, encyclopedic entry "Bay": a bay is a
     body of water partially surrounded by land; a bay is usually smaller
     and less enclosed than a gulf; its mouth, where it meets the ocean or a
     lake, is usually wider; the Bay of Bengal is the world's largest bay;
     Chesapeake Bay is one of the world's largest rias, the drowned mouth of
     the Susquehanna River; Guanabara Bay, worn into the coast by the
     Atlantic, is Rio de Janeiro's harbour; Georgian Bay is a bay on Lake
     Huron; New York's Upper and Lower Bays are joined by a strait called
     The Narrows.
   - National Geographic Education, encyclopedic entry "Strait": a strait
     is a narrow body of water that connects two larger bodies of water;
     those made by people are usually called canals; the Strait of
     Gibraltar is the only link between the Mediterranean and the Atlantic,
     and it is closing as the African plate slides north; the Bosporus links
     the Black Sea and the Aegean, and separates Europe from Asia; the
     Strait of Magellan, between the southern tip of South America and
     Tierra del Fuego, links the Pacific and the Atlantic; whoever controls
     a strait is likely to control the shipping routes of the whole region.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.watershapes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(14,30,44,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5595;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'lake', name: 'Lake', short: 'Lake', secret: 'Land all round' },
    { id: 'bay', name: 'Bay', short: 'Bay', secret: 'Partly ringed by land' },
    { id: 'strait', name: 'Strait', short: 'Strait', secret: 'Joins two waters' }
  ];
  var CARDS = [
    { id: 'baikal', k: 'lake', name: 'Deep in Russia', ask: 'Baikal, in Russia: water with land all the way round it, the deepest of its kind in the world.',
      says: 'Lake! Lake Baikal, in Russia, is the deepest lake in the world.' },
    { id: 'caspian', k: 'lake', name: 'Called a sea', ask: 'The Caspian Sea, which has land all the way round it and covers more than 370,000 square kilometres.',
      says: 'Lake! In spite of its name, the Caspian Sea is the largest lake in the world.' },
    { id: 'crater', k: 'lake', name: 'In a volcano', ask: 'Water in Oregon that filled the bowl left when the cone of a volcano, Mount Mazama, fell in.',
      says: 'Lake! Crater Lake formed when the cone of Mount Mazama collapsed.' },
    { id: 'oxbow', k: 'lake', name: 'A river\u2019s old bend', ask: 'A curved pool left behind when a river in flood cut a shortcut across one of its loops.',
      says: 'Lake! A river\u2019s cut-off loop is called an oxbow lake.' },
    { id: 'bengal', k: 'bay', name: 'The biggest one', ask: 'The huge stretch of sea east of India, partly wrapped in land, the largest of its kind in the world.',
      says: 'Bay! The Bay of Bengal is the largest bay in the world.' },
    { id: 'ria', k: 'bay', name: 'A drowned river', ask: 'Chesapeake, in the USA, where the sea took over the mouth of a river, leaving water partly wrapped in land.',
      says: 'Bay! Chesapeake Bay is the drowned mouth of the Susquehanna River.' },
    { id: 'harbour', k: 'bay', name: 'Rio\u2019s harbour', ask: 'Guanabara, in Brazil, worn into the coast by the Atlantic, and now the harbour of Rio de Janeiro.',
      says: 'Bay! Guanabara Bay is Rio de Janeiro\u2019s harbour.' },
    { id: 'onlake', k: 'bay', name: 'Opens onto a lake', ask: 'Georgian, in Canada: water partly wrapped in land, whose wide mouth opens onto Lake Huron.',
      says: 'Bay! Georgian Bay opens onto Lake Huron: a bay can open onto a lake as well as the sea.' },
    { id: 'gibraltar', k: 'strait', name: 'The only way in', ask: 'The narrow water that is the only link between the Mediterranean Sea and the Atlantic Ocean.',
      says: 'Strait! The Strait of Gibraltar is the Mediterranean\u2019s only link to the Atlantic.' },
    { id: 'bosporus', k: 'strait', name: 'Europe and Asia', ask: 'The Bosporus, a narrow water that joins the Black Sea to the Aegean and parts Europe from Asia.',
      says: 'Strait! The Bosporus links the Black Sea and the Aegean, between Europe and Asia.' },
    { id: 'magellan', k: 'strait', name: 'Round the south', ask: 'A narrow passage between the tip of South America and Tierra del Fuego, linking the Pacific and the Atlantic.',
      says: 'Strait! The Strait of Magellan links the Pacific and the Atlantic.' },
    { id: 'narrows', k: 'strait', name: 'The Narrows', ask: 'The Narrows in New York, a thin passage joining the Upper Bay to the Lower Bay.',
      says: 'Strait! The Narrows is a strait joining New York\u2019s Upper and Lower Bays.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'what', q: 'What is a strait?',
      opts: ['A narrow water joining two bigger ones', 'Water with land all round it', 'A small, round bay'], right: 0,
      why: 'A strait connects two larger bodies of water.' },
    { id: 'largest', q: 'Which is the largest lake in the world?',
      opts: ['The Caspian Sea', 'Lake Tanganyika', 'Lake Baikal'], right: 0,
      why: 'The Caspian Sea is called a sea, but it is the largest lake.' },
    { id: 'deepest', q: 'Which is the deepest lake in the world?',
      opts: ['Lake Baikal', 'Crater Lake', 'The Caspian Sea'], right: 0,
      why: 'Lake Baikal, in Russia, is the deepest.' },
    { id: 'oxbow', q: 'What makes an oxbow lake?',
      opts: ['A river cutting off a loop', 'A volcano\u2019s cone falling in', 'A glacier melting'], right: 0,
      why: 'In a flood, a river can cut across a loop and leave it behind as a lake.' },
    { id: 'gulf', q: 'How is a bay different from a gulf, usually?',
      opts: ['Smaller and less enclosed', 'Bigger and deeper', 'Always fresh water'], right: 0,
      why: 'A bay is usually smaller and less enclosed than a gulf, with a wider mouth.' },
    { id: 'parts', q: 'Which strait parts Europe from Asia?',
      opts: ['The Bosporus', 'The Narrows', 'The Strait of Magellan'], right: 0,
      why: 'The Bosporus links the Black Sea and the Aegean, between Europe and Asia.' },
    { id: 'gibraltar', q: 'Which two waters does the Strait of Gibraltar link?',
      opts: ['Mediterranean and Atlantic', 'Black Sea and the Aegean Sea', 'Pacific and Atlantic'], right: 0,
      why: 'It is the Mediterranean\u2019s only link to the Atlantic.' },
    { id: 'onlake', q: 'Can a bay open onto a lake?',
      opts: ['Yes, like Georgian Bay', 'No, bays only meet the sea', 'Only in a desert'], right: 0,
      why: 'Georgian Bay opens onto Lake Huron.' }
  ];
  GG.WATER_SHAPE_FACTS = [
    'A lake is a body of water surrounded by land. There are millions of lakes in the world.',
    'A bay is a body of water partly surrounded by land. It is usually smaller and less enclosed than a gulf.',
    'A strait is a narrow body of water that connects two larger bodies of water. One made by people is usually called a canal.',
    'Lake Baikal, in Russia, is the deepest lake in the world, and the Caspian Sea, in Europe and Asia, is the largest.',
    'Lakes form in many ways: in pits carved by glaciers, in basins made by moving rock, in volcanic craters, in a river\u2019s old loops and behind dams.',
    'Crater Lake, in Oregon, formed when the cone of a volcano, Mount Mazama, collapsed.',
    'The Bay of Bengal is the largest bay in the world. Chesapeake Bay is the drowned mouth of a river.',
    'A bay can open onto a lake as well as the sea: Georgian Bay opens onto Lake Huron.',
    'The Strait of Gibraltar is the only link between the Mediterranean and the Atlantic, and it is slowly closing as the African plate slides north.',
    'The Bosporus links the Black Sea and the Aegean, and it parts Europe from Asia.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff';
  var SEA = '#3a7ab8', LAND = '#a8c878', SAND = '#d8c890', INK = '#2a3a2a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* a smooth closed blob through the points */
  function blob(c, pts, col) {
    var n = pts.length / 2, i;
    c.fillStyle = col; c.beginPath();
    c.moveTo((pts[0] + pts[2]) / 2, (pts[1] + pts[3]) / 2);
    for (i = 1; i <= n; i++) {
      var x = pts[(i % n) * 2], y = pts[(i % n) * 2 + 1], nx = pts[((i + 1) % n) * 2], ny = pts[((i + 1) % n) * 2 + 1];
      c.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
    }
    c.closePath(); c.fill();
  }
  function waves(c, x, y, n) {
    nib(c, 'rgba(255,255,255,0.5)', 2);
    for (var i = 0; i < n; i++) { c.beginPath(); c.arc(x + i * 16, y, 6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    if (id === 'baikal' || id === 'caspian' || id === 'oxbow' || id === 'onlake' || id === 'ria' || id === 'harbour') rect(c, LAND, 18, 54, 184, 248);
    else rect(c, SEA, 18, 54, 184, 248);
    if (id === 'baikal') {
      /* a long, thin crescent of deep water */
      c.save(); c.translate(110, 160); c.rotate(0.7);
      c.fillStyle = '#1e4e88'; ell(c, 0, 0, 80, 18); c.fillStyle = LAND; ell(c, 14, -14, 70, 12);
      c.restore();
      words(c, 'the deepest', 110, 270, 17, INK);
    } else if (id === 'caspian') {
      blob(c, [80, 80, 140, 84, 150, 150, 170, 220, 120, 236, 76, 200, 90, 140], SEA);
      waves(c, 92, 160, 3);
      words(c, 'Caspian Sea', 116, 274, 17, INK);
    } else if (id === 'crater') {
      rect(c, '#9ccaee', 18, 54, 184, 248);
      c.fillStyle = '#8a7a6a'; poly(c, [18, 300, 60, 170, 160, 170, 202, 300]);
      c.fillStyle = '#6a5a4a'; poly(c, [60, 170, 76, 160, 144, 160, 160, 170]);
      c.fillStyle = '#2a6ab0'; ell(c, 110, 172, 46, 9);
      c.fillStyle = '#5a8a4a'; ell(c, 100, 172, 8, 4);
      words(c, 'Mount Mazama', 110, 108, 17, INK);
    } else if (id === 'oxbow') {
      /* the river runs straight now; its old loop is left as a pool */
      nib(c, SEA, 16); c.beginPath(); c.moveTo(40, 54); c.bezierCurveTo(70, 120, 60, 200, 52, 302); c.stroke();
      nib(c, SEA, 14); c.beginPath(); c.arc(118, 150, 40, -1.9, 1.6); c.stroke();
      nib(c, 'rgba(255,255,255,0.6)', 2); c.setLineDash([4, 5]); c.beginPath(); c.arc(118, 150, 40, 1.6, 4.4); c.stroke(); c.setLineDash([]);
      words(c, 'the old bend', 132, 270, 17, INK);
    } else if (id === 'bengal') {
      /* land on three sides, the sea open to the south */
      c.fillStyle = LAND; poly(c, [18, 54, 202, 54, 202, 150, 170, 140, 160, 210, 140, 230, 130, 160, 96, 120, 70, 200, 50, 260, 18, 200]);
      waves(c, 86, 246, 4);
      words(c, 'India', 50, 140, 16, INK); words(c, 'the largest', 120, 284, 17, WHITE);
    } else if (id === 'ria') {
      /* the sea reaching up into the land along an old river */
      c.fillStyle = SEA; poly(c, [18, 260, 202, 260, 202, 302, 18, 302]);
      c.fillStyle = SEA; poly(c, [96, 260, 124, 260, 120, 200, 132, 150, 118, 100, 108, 60, 102, 100, 96, 150, 104, 200]);
      nib(c, SEA, 5); sline(c, 120, 200, 160, 180); sline(c, 104, 170, 70, 150); sline(c, 126, 130, 166, 112);
      words(c, 'a drowned river', 110, 282, 16, WHITE);
    } else if (id === 'harbour') {
      blob(c, [40, 160, 80, 110, 140, 110, 176, 150, 170, 220, 130, 240, 120, 302, 100, 302, 90, 240, 50, 220], SEA);
      c.fillStyle = '#e8e0d0'; for (i = 0; i < 6; i++) rect(c, '#e8e0d0', 150 + (i % 3) * 12, 70 + Math.floor(i / 3) * 0 - (i % 2) * 8, 9, 22 + (i % 2) * 8);
      c.fillStyle = WHITE; poly(c, [94, 170, 112, 170, 104, 156]);
      words(c, 'a harbour', 70, 80, 17, INK);
    } else if (id === 'onlake') {
      /* a big lake below, and a bay reaching up from it into the land */
      c.fillStyle = '#4a8ac0'; poly(c, [18, 214, 202, 214, 202, 302, 18, 302]);
      blob(c, [60, 214, 70, 150, 110, 104, 160, 130, 150, 214], '#4a8ac0');
      c.fillStyle = '#4a8ac0'; poly(c, [58, 216, 152, 216, 150, 186, 64, 186]);
      words(c, 'Lake Huron', 110, 270, 17, WHITE);
    } else if (id === 'gibraltar') {
      /* two seas, with a narrow gap between the lands */
      c.fillStyle = LAND; poly(c, [18, 54, 202, 54, 202, 124, 96, 124, 86, 168, 76, 168, 66, 124, 18, 124]);
      c.fillStyle = SAND; poly(c, [18, 302, 202, 302, 202, 236, 96, 236, 86, 184, 76, 184, 66, 236, 18, 236]);
      words(c, 'Atlantic', 40, 200, 15, WHITE); words(c, 'Mediterranean', 148, 200, 15, WHITE);
    } else if (id === 'bosporus') {
      c.fillStyle = LAND; poly(c, [18, 120, 98, 118, 104, 160, 96, 200, 18, 210]);
      c.fillStyle = SAND; poly(c, [202, 120, 116, 118, 122, 160, 114, 200, 202, 210]);
      words(c, 'Black Sea', 110, 86, 16, WHITE); words(c, 'Aegean', 110, 254, 16, WHITE);
      words(c, 'Europe', 52, 164, 15, INK); words(c, 'Asia', 168, 164, 15, INK);
    } else if (id === 'magellan') {
      c.fillStyle = LAND; poly(c, [80, 54, 150, 54, 140, 140, 120, 190, 100, 196, 90, 140]);
      c.fillStyle = LAND; poly(c, [70, 212, 150, 204, 170, 230, 120, 260, 80, 252]);
      words(c, 'Pacific', 50, 170, 15, WHITE); words(c, 'Atlantic', 170, 174, 15, WHITE);
      words(c, 'Tierra del Fuego', 110, 288, 15, WHITE);
    } else {
      /* two bays joined by a narrow neck */
      c.fillStyle = LAND; rect(c, LAND, 18, 54, 54, 248); rect(c, LAND, 148, 54, 54, 248);
      c.fillStyle = SEA; ell(c, 110, 100, 42, 40); ell(c, 110, 250, 42, 40);
      c.fillStyle = LAND; poly(c, [72, 150, 102, 172, 102, 188, 72, 210]); poly(c, [148, 150, 118, 172, 118, 188, 148, 210]);
      words(c, 'Upper Bay', 110, 100, 15, WHITE); words(c, 'Lower Bay', 110, 250, 15, WHITE);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 204, BG = '#122838';
  var IX = { lake: 252, bay: 308, strait: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dce8';
    if (k === 'lake') { nib(c, col, 4); c.beginPath(); c.arc(x, y, 10, 0, TAU); c.stroke(); c.fillStyle = col; circ(c, x, y, 4); return; }
    if (k === 'bay') { nib(c, col, 4); c.beginPath(); c.arc(x, y, 10, 0.6, TAU - 0.6); c.stroke(); return; }
    c.fillStyle = col; circ(c, x - 9, y, 6); circ(c, x + 9, y, 6); c.fillRect(x - 9, y - 1.5, 18, 3);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, WS, 'screen-watershapes', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i, u;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'lake') {
      /* land all the way round, and ripples spreading on the water */
      nib(c, GOLD, 8); c.beginPath(); c.ellipse(CX, CY, 70, 50, 0, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,216,74,0.18)'; c.beginPath(); c.ellipse(CX, CY, 66, 46, 0, 0, TAU); c.fill();
      nib(c, 'rgba(255,216,74,0.7)', 2);
      for (i = 0; i < 3; i++) { u = ((t * 0.5 + i / 3) % 1); c.globalAlpha = g * (1 - u); c.beginPath(); c.ellipse(CX, CY, 6 + u * 54, 4 + u * 36, 0, 0, TAU); c.stroke(); }
    } else if (k === 'bay') {
      /* land on three sides, and waves rolling in from the open side */
      nib(c, GOLD, 8); c.beginPath(); c.moveTo(CX - 70, CY + 60); c.lineTo(CX - 70, CY - 40); c.quadraticCurveTo(CX - 70, CY - 60, CX - 50, CY - 60); c.lineTo(CX + 50, CY - 60); c.quadraticCurveTo(CX + 70, CY - 60, CX + 70, CY - 40); c.lineTo(CX + 70, CY + 60); c.stroke();
      nib(c, 'rgba(255,216,74,0.75)', 2.5);
      for (i = 0; i < 3; i++) { u = ((t * 0.4 + i / 3) % 1); var wy = CY + 56 - u * 96; c.globalAlpha = g * Math.min(1, (1 - u) * 2); c.beginPath(); for (var x = CX - 56; x <= CX + 56; x += 4) { var yy = wy + Math.sin(x * 0.12 + t * 3) * 4; if (x === CX - 56) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke(); }
    } else {
      /* two seas joined by a narrow water, and a boat going through */
      c.fillStyle = 'rgba(255,216,74,0.3)'; c.beginPath(); c.ellipse(CX - 54, CY, 34, 44, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(CX + 54, CY, 34, 44, 0, 0, TAU); c.fill();
      c.fillRect(CX - 24, CY - 7, 48, 14);
      nib(c, GOLD, 3); c.beginPath(); c.ellipse(CX - 54, CY, 34, 44, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(CX + 54, CY, 34, 44, 0, 0, TAU); c.stroke();
      u = ease(((t * 0.3) % 1.2) / 1.2);
      var bx = CX - 64 + u * 128;
      c.globalAlpha = g; c.fillStyle = GOLD; poly(c, [bx - 10, CY - 1, bx + 10, CY - 1, bx + 6, CY + 5, bx - 6, CY + 5]);
      nib(c, GOLD, 2); sline(c, bx, CY - 1, bx, CY - 16); poly(c, [bx + 1, CY - 15, bx + 10, CY - 4, bx + 1, CY - 4]);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { lake: 'land all round', bay: 'partly ringed by land', strait: 'joins two bigger waters' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which water', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var WS = GG.WaterShapes = GG.dr.kit('watershapes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = WS.order, cardOf = WS.cardOf, kindOf = WS.kindOf;
  GG.pickTable(WS, {
    key: 'watershapes', pre: 'ws', per: PER_DAY, order: order, qs: QS, facts: GG.WATER_SHAPE_FACTS, next: 'nextCard',
    intro: 'Water can sit in the land three ways. A lake has land all the way round it, a bay is partly ringed by land, and a strait is a narrow water joining two bigger ones.',
    q: 'Is it a lake, a bay or a strait?',
    run: 'Watch the water\u2026', more: 'And a question about lakes, bays and straits:',
    at: 'the water map board'
  });
  GG.tableBase(WS, { label: ['WATERS', 'water map board'], prompt: ['Tap to find out about lakes, bays and straits', 'Tap to look at today\u2019s water map cards'], spot: [185, 300, -1180, 9, true, 2], key: 'watershapes', pre: 'ws', hint: 'Near here there is a water map board. Is each one a lake, a bay or a strait?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little gold lake in a ring of land on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.ellipse(0, -31, 11, 8, 0, 0, Math.PI * 2); c.stroke();
      c.fillStyle = 'rgba(255,216,74,0.5)'; c.beginPath(); c.ellipse(0, -31, 7, 5, 0, 0, Math.PI * 2); c.fill();
    }], draw: ['ws-stage', GG.dr.scene(WS, 'screen-watershapes', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
