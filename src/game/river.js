/* Guin's Garden - v1.156: A river's journey

   A little table with a long model of a river on it, from a hill at one
   end to the sea at the other. Each day three cards come up, one at a
   time, out of fifteen: each shows a place along a river and says what to
   look for. She says which part of the river it is: the source, a
   tributary, a waterfall, a meander or the mouth. Then the model at the
   side lights up that part, all the way from the hill to the sea.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 geography, "The river's journey": the
     course of a river is the path it takes from its source at the start
     to its mouth at the end; downstream is the direction a river flows,
     towards the mouth; a tributary is a smaller river or stream that joins
     a bigger river; the width and depth of rivers get larger, and the
     river gets faster, as it flows from source to mouth (a misconception
     is that rivers are fast near the source: small rivers are slowed by
     friction with the bed and the banks); rocks in the river usually get
     smaller, and smaller and rounder as they are eroded, downstream;
     waterfalls are usually in the upper course, and meanders and
     floodplains in the middle and lower course; a meander is a bend in
     the river, with erosion on the outside of the bend and deposition on
     the inside; estuaries are found at the mouth; the upper course is
     narrow and shallow with large rocks, the lower course very wide and
     deep with very small sediment.
   - Royal Geographical Society, "Journey of a river" factsheet (KS2):
     the source is the point at which a river starts, and rivers typically
     start on high land; tributaries are small streams that join the
     larger river; a meander is the natural bend in a river, and erosion
     happens on the outside of it, where the water is moving fastest; as
     the river erodes softer rocks, the overhanging hard rock above a
     waterfall eventually collapses; an oxbow lake is a section of a
     meander that becomes cut off from the main river channel; the
     estuary is where the river meets the sea, in the lower course; the
     mouth is the point where the river ends; deposition at the estuary
     or mouth forms deltas.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.river = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'source', 'trib',
   'fall', 'meander' or 'mouth'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var ell = GG.dr.ell0, clamp = GG.dr.clamp, ease = GG.dr.ease, dot = GG.dr.dot;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the senses table */
  var WAIT = 2535;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var PARTS = [
    { id: 'source', name: 'Source', secret: 'Where the river starts' },
    { id: 'trib', name: 'Tributary', secret: 'A stream that joins it' },
    { id: 'fall', name: 'Waterfall', secret: 'High up, over hard rock' },
    { id: 'meander', name: 'Meander', secret: 'A bend, on flatter land' },
    { id: 'mouth', name: 'Mouth', secret: 'Where it reaches the sea' }
  ];
  var CARDS = [
    { id: 'spring', p: 'source', name: 'Bubbling up', ask: 'Water bubbling quietly out of the ground, high on a hillside, where a river begins.',
      says: 'Source! The source is the point where a river starts. Rivers usually start on high land.' },
    { id: 'bog', p: 'source', name: 'The hilltop', ask: 'A soggy hilltop in the rain, with one tiny trickle leaving it to start a long journey to the sea.',
      says: 'Source! It is the very start of the river\u2019s course, high on the hill.' },
    { id: 'first', p: 'source', name: 'The very start', ask: 'A narrow, shallow trickle among big rocks, at the very beginning of a river.',
      says: 'Source! Near its source a river is narrow and shallow, with large rocks in it.' },
    { id: 'joins', p: 'trib', name: 'Joining in', ask: 'A small stream running down to join a bigger river and flow on with it.',
      says: 'Tributary! A tributary is a smaller river or stream that joins a bigger one.' },
    { id: 'meet', p: 'trib', name: 'Where they meet', ask: 'Two rivers meeting: the smaller one, its water a different colour, flowing into the larger one.',
      says: 'Tributary! The smaller river is a tributary of the bigger one.' },
    { id: 'map', p: 'trib', name: 'On the map', ask: 'A map with one long river and lots of little streams flowing into it from each side.',
      says: 'Tributary! Each little stream that joins the main river is a tributary.' },
    { id: 'drop', p: 'fall', name: 'Over the edge', ask: 'The river tumbling over a ledge of hard rock into a deep pool far below.',
      says: 'Waterfall! Waterfalls are usually found in the upper course of a river, high up.' },
    { id: 'gorge', p: 'fall', name: 'High in the hills', ask: 'A narrow river high in the hills, crashing down a steep step of rock in a cloud of spray.',
      says: 'Waterfall! They are usually found in the upper course, where the land is high.' },
    { id: 'ledge', p: 'fall', name: 'Hard and soft rock', ask: 'A cut-away view: a shelf of hard rock hanging out over softer rock, which the water is wearing away underneath.',
      says: 'Waterfall! The water wears away the softer rock, until the hard rock hanging over it collapses.' },
    { id: 'loop', p: 'meander', name: 'The big loop', ask: 'Seen from above: a river swinging back and forth in wide loops across flat green fields.',
      says: 'Meander! A meander is a bend in a river. Meanders are found in the middle and lower course.' },
    { id: 'outside', p: 'meander', name: 'The outside bank', ask: 'The outside of a river bend, where fast water is wearing the bank away into a little cliff.',
      says: 'Meander! On a meander the water flows fastest round the outside of the bend, and wears that bank away.' },
    { id: 'inside', p: 'meander', name: 'The inside beach', ask: 'The inside of a river bend, where slow water is dropping sand and pebbles into a little beach.',
      says: 'Meander! On the inside of the bend the water is slower, and drops the sand and pebbles it was carrying.' },
    { id: 'sea', p: 'mouth', name: 'The end', ask: 'A wide, deep river flowing out into the sea at the end of its journey.',
      says: 'Mouth! The mouth is the point where a river ends, usually at the sea.' },
    { id: 'estuary', p: 'mouth', name: 'Mud and water', ask: 'Very wide water with mudflats at the edges, where the river meets the tides of the sea.',
      says: 'Mouth! This is an estuary. Estuaries are found at a river\u2019s mouth, where it meets the sea.' },
    { id: 'delta', p: 'mouth', name: 'Many channels', ask: 'Seen from above: a river splitting into lots of little channels across a fan of mud and sand at the edge of the sea.',
      says: 'Mouth! This is a delta, made where the river drops the mud and sand it has carried, at its mouth.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'fast', q: 'Where does a river usually flow fastest?',
      opts: ['In its lower course, near the mouth', 'Near its source, high on the hill', 'It flows the same speed all the way'], right: 0,
      why: 'It surprises lots of people: high up, small streams are slowed by rubbing against their beds and banks, so rivers are faster on average lower down.' },
    { id: 'source', q: 'What is the source of a river?',
      opts: ['The point where it starts', 'The point where it ends', 'The deepest part of it'], right: 0,
      why: 'The source is where a river starts, usually on high land. Its mouth is where it ends.' },
    { id: 'trib', q: 'What is a tributary?',
      opts: ['A smaller stream that joins a bigger river', 'A bend in a river', 'A lake left behind by a flood'], right: 0,
      why: 'A tributary is a smaller river or stream that joins a bigger river.' },
    { id: 'rocks', q: 'What happens to rocks as a river carries them downstream?',
      opts: ['They get smaller and rounder', 'They get bigger and sharper', 'They stay just the same'], right: 0,
      why: 'As the river wears them down, they get smaller and rounder.' },
    { id: 'outside', q: 'On a meander, where does the water wear the bank away?',
      opts: ['On the outside of the bend', 'On the inside of the bend', 'Nowhere: the bank never changes'], right: 0,
      why: 'The water is fastest on the outside of the bend and wears that bank away. On the inside it drops sand and pebbles.' },
    { id: 'oxbow', q: 'What is an oxbow lake?',
      opts: ['A loop of a meander, cut off from the river', 'A lake at the very top of a waterfall', 'Where a river first starts'], right: 0,
      why: 'An oxbow lake is a loop of a meander that has been cut off from the main river.' },
    { id: 'upper', q: 'Where are waterfalls usually found?',
      opts: ['In the upper course, high up', 'At the mouth, right beside the sea', 'Only underground'], right: 0,
      why: 'Waterfalls are usually in the upper course of a river, where the land is high.' },
    { id: 'wider', q: 'How does a river change from its source to its mouth?',
      opts: ['It gets wider and deeper', 'It gets narrower and shallower', 'It splits in two at every bend'], right: 0,
      why: 'A river gets wider and deeper as it flows from source to mouth.' }
  ];

  GG.RIVER_FACTS = [
    'A river\u2019s course runs from its source, where it starts, to its mouth, where it ends, usually at the sea.',
    'Tributaries are smaller rivers or streams that join a bigger river.',
    'Rivers get wider and deeper from source to mouth. On average they get faster too, because small streams high up are slowed by rubbing against their beds and banks.',
    'Waterfalls are usually in the upper course. The water wears away softer rock under harder rock, until the overhanging hard rock collapses.',
    'A meander is a bend in a river. The water wears the outside of the bend away, and drops sand and pebbles on the inside.',
    'An oxbow lake is a loop of a meander that has been cut off from the main river.',
    'At a river\u2019s mouth there may be an estuary, where the river meets the sea, or a delta, made from the mud and sand the river drops there.',
    'Rocks carried by a river get smaller and rounder as they go downstream.'
  ];

  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function line(c, x0, y0, x1, y1) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function partOf(id) { for (var i = 0; i < PARTS.length; i++) if (PARTS[i].id === id) return PARTS[i]; return PARTS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('river-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.p === T.p; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  var WATER = '#4a90c8', LIGHT = '#8ac4ea';
  function sky(c, top, bot) { var g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, CW, CH); }
  /* a river along a list of points, w wide at the start and w2 at the end */
  function riverPath(c, P, w, w2, col) {
    c.strokeStyle = col || WATER; c.lineCap = 'round'; c.lineJoin = 'round';
    for (var i = 0; i + 3 < P.length; i += 2) {
      var f = i / Math.max(1, P.length - 4);
      c.lineWidth = w + (w2 - w) * f;
      c.beginPath(); c.moveTo(P[i], P[i + 1]); c.lineTo(P[i + 2], P[i + 3]); c.stroke();
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }
  /* little moving glints on the water */
  function glints(c, P, t, n) {
    c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath();
    for (var k = 0; k < (n || 10); k++) {
      var f = ((t * 0.15 + k / (n || 10)) % 1), seg = Math.floor(f * (P.length / 2 - 1)), u = f * (P.length / 2 - 1) - seg;
      var x = P[seg * 2] + (P[seg * 2 + 2] - P[seg * 2]) * u, y = P[seg * 2 + 1] + (P[seg * 2 + 3] - P[seg * 2 + 1]) * u;
      dot(c, x, y, 3, 1.2);
    }
    c.fill();
  }
  function hills(c, col, y) { c.fillStyle = col; c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(150, y - 70, 300, y - 10); c.quadraticCurveTo(450, y + 40, 600, y - 30); c.lineTo(600, 400); c.lineTo(0, 400); c.closePath(); c.fill(); }
  function rocks(c, n, y0, y1, s) { c.fillStyle = '#8a8a86'; c.beginPath(); for (var i = 0; i < n; i++) dot(c, hz(i, 3) * 600, y0 + hz(i, 4) * (y1 - y0), (6 + hz(i, 5) * 10) * (s || 1), (4 + hz(i, 6) * 6) * (s || 1)); c.fill(); }
  function label(c, text, x, y) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 16;
    c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }
  /* the whole river from hill to sea, small, for the panel: returns where each part is */
  var MAP = { source: [448, 112], fall: [470, 150], trib: [512, 196], meander: [522, 240], mouth: [560, 284] };
  function miniMap(c, t) {
    c.fillStyle = '#9ac46a'; c.fillRect(424, 86, 162, 210);
    c.fillStyle = '#8a7a5a'; poly(c, [424, 86, 520, 86, 470, 160, 424, 180]);
    c.fillStyle = '#a89a78'; poly(c, [430, 92, 480, 92, 454, 124]);
    c.fillStyle = '#4a90c8'; poly(c, [530, 296, 586, 250, 586, 296]);
    var P = [448, 112, 458, 130, 470, 150, 486, 170, 504, 190, 508, 210, 530, 220, 510, 240, 534, 256, 548, 272, 560, 284];
    riverPath(c, P, 2, 7, WATER);
    riverPath(c, [568, 176, 546, 186, 528, 194, 512, 196], 2, 3, WATER);
    glints(c, P, t, 6);
  }
  function ring(c, x, y, r, t) {
    c.strokeStyle = 'rgba(240,160,30,' + (0.6 + 0.4 * Math.sin(t * 4)) + ')'; c.lineWidth = 3; c.setLineDash([7, 5]);
    c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.setLineDash([]);
  }

  /* draws a card's scene */
  function scene(c, C, t) {
    var i, P;
    if (C.id === 'spring') {
      sky(c, '#9ccaee', '#e6f2fa'); hills(c, '#7aae52', 230);
      c.fillStyle = '#6a9a46'; ell(c, 220, 300, 160, 40);
      rocks(c, 8, 260, 330, 1.4);
      c.strokeStyle = 'rgba(120,180,230,0.9)'; c.lineWidth = 2;
      for (i = 0; i < 3; i++) { var rr = ((t * 14 + i * 9) % 26) + 4; c.globalAlpha = 1 - rr / 30; c.beginPath(); c.ellipse(220, 290, rr * 1.6, rr * 0.5, 0, 0, TAU); c.stroke(); }
      c.globalAlpha = 1;
      P = [220, 292, 250, 318, 290, 336, 340, 360, 400, 380, 460, 400];
      riverPath(c, P, 4, 12, WATER); glints(c, P, t, 6);
    } else if (C.id === 'bog') {
      sky(c, '#8a96a6', '#c8ccd2'); c.fillStyle = '#7a8a5a'; c.beginPath(); c.moveTo(0, 220); c.quadraticCurveTo(200, 150, 420, 210); c.lineTo(600, 260); c.lineTo(600, 400); c.lineTo(0, 400); c.closePath(); c.fill();
      c.fillStyle = '#6a7a52'; for (i = 0; i < 8; i++) ell(c, 80 + i * 40, 205 + hz(i, 1) * 20, 22, 8);
      c.fillStyle = 'rgba(120,160,200,0.8)'; for (i = 0; i < 6; i++) ell(c, 100 + i * 50, 215 + hz(i, 2) * 14, 14, 4);
      c.strokeStyle = 'rgba(200,215,235,0.8)'; c.lineWidth = 2; c.beginPath(); for (i = 0; i < 36; i++) { var rx = hz(i, 3) * 600, ry = (hz(i, 4) * 300 + t * 260) % 300; c.moveTo(rx, ry); c.lineTo(rx - 3, ry + 12); } c.stroke();
      P = [250, 222, 300, 250, 340, 290, 380, 330, 420, 370, 450, 400];
      riverPath(c, P, 3, 9, WATER); glints(c, P, t, 5);
    } else if (C.id === 'first') {
      sky(c, '#9ccaee', '#e6f2fa'); c.fillStyle = '#7a8a6a'; c.fillRect(0, 150, 600, 250);
      P = [60, 160, 140, 210, 200, 240, 280, 280, 340, 320, 420, 380];
      riverPath(c, P, 10, 18, WATER); glints(c, P, t, 8);
      c.fillStyle = '#8a8a86'; for (i = 0; i < 9; i++) { var bx = P[(i % 5) * 2] + 24 * (i % 2 ? 1 : -1), by = P[(i % 5) * 2 + 1] + 4; ell(c, bx, by, 20 + hz(i, 1) * 14, 14 + hz(i, 2) * 8); }
      c.fillStyle = '#a8a8a2'; for (i = 0; i < 9; i++) { var bx2 = P[(i % 5) * 2] + 24 * (i % 2 ? 1 : -1), by2 = P[(i % 5) * 2 + 1] + 4; ell(c, bx2 - 4, by2 - 5, 10 + hz(i, 1) * 6, 6); }
    } else if (C.id === 'joins' || C.id === 'meet') {
      sky(c, '#9ccaee', '#e6f2fa'); c.fillStyle = '#7ab84a'; c.fillRect(0, 140, 600, 260);
      P = [0, 300, 120, 300, 240, 310, 360, 320, 480, 330, 600, 340];
      riverPath(c, P, 40, 44, WATER);
      var Q = C.id === 'meet' ? [120, 150, 170, 200, 220, 250, 260, 290, 290, 312] : [90, 150, 150, 200, 190, 240, 230, 280, 250, 308];
      riverPath(c, Q, C.id === 'meet' ? 20 : 10, C.id === 'meet' ? 26 : 14, C.id === 'meet' ? '#8a9a6a' : WATER);
      if (C.id === 'meet') { c.fillStyle = 'rgba(138,154,106,0.7)'; c.beginPath(); for (i = 0; i < 8; i++) dot(c, 300 + i * 20, 316 + Math.sin(i + t) * 4, 16, 6); c.fill(); }
      glints(c, P, t, 10); glints(c, Q, t, 5);
    } else if (C.id === 'map') {
      c.fillStyle = '#f2ecd8'; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = '#d8ccb0'; c.lineWidth = 1; c.beginPath(); for (i = 0; i < 12; i++) { c.moveTo(i * 50, 0); c.lineTo(i * 50, 400); c.moveTo(0, i * 40); c.lineTo(600, i * 40); } c.stroke();
      P = [40, 60, 100, 110, 160, 160, 220, 200, 280, 240, 340, 290, 400, 350];
      riverPath(c, P, 4, 12, '#3a7ac0');
      var T = [[20, 200, 100, 110], [60, 300, 160, 160], [200, 30, 220, 200], [330, 80, 280, 240], [150, 360, 340, 290], [420, 160, 340, 290]];
      for (i = 0; i < T.length; i++) riverPath(c, [T[i][0], T[i][1], (T[i][0] + T[i][2]) / 2 + 10, (T[i][1] + T[i][3]) / 2, T[i][2], T[i][3]], 2, 3, '#5a9ad0');
      c.fillStyle = '#3a7ac0'; ell(c, 420, 370, 40, 26);
    } else if (C.id === 'drop' || C.id === 'gorge') {
      var gz = C.id === 'gorge';
      sky(c, gz ? '#8ab8e0' : '#9ccaee', '#e6f2fa');
      if (gz) { c.fillStyle = '#7a7a72'; poly(c, [0, 0, 130, 0, 150, 120, 140, 400, 0, 400]); poly(c, [600, 0, 310, 0, 290, 120, 300, 400, 600, 400]); }
      else { c.fillStyle = '#7ab84a'; c.fillRect(0, 120, 600, 280); }
      /* the cliff: a lip of hard grey rock over a rough brown face */
      var x0 = gz ? 180 : 160, w = gz ? 80 : 120, L0 = gz ? 140 : 40, R0 = gz ? 300 : 420;
      c.fillStyle = '#7a6a5a'; poly(c, [L0, 150, R0, 150, R0 - 6, 220, R0 + 8, 300, R0, 400, L0, 400, L0 + 8, 300, L0 - 6, 220]);
      c.fillStyle = '#6a5a4c'; c.beginPath(); for (i = 0; i < 10; i++) dot(c, L0 + 20 + hz(i, 1) * (R0 - L0 - 40), 190 + hz(i, 2) * 180, 12 + hz(i, 3) * 10, 6); c.fill();
      c.fillStyle = '#5e5e5a'; poly(c, [L0 - 10, 140, R0 + 10, 140, R0 + 4, 156, L0 + 2, 158]);
      /* the river above, coming to the edge, and the falling water */
      c.fillStyle = WATER; poly(c, [x0 + 10, 80, x0 + w - 10, 80, x0 + w, 142, x0, 142]);
      c.fillStyle = LIGHT; c.beginPath(); c.moveTo(x0, 140); c.quadraticCurveTo(x0 - 6, 150, x0 - 4, 360); c.lineTo(x0 + w + 4, 360); c.quadraticCurveTo(x0 + w + 6, 150, x0 + w, 140); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2; c.beginPath(); for (i = 0; i < 10; i++) { var fx = x0 + 6 + i * (w - 12) / 9, fy = 160 + ((t * 160 + i * 37) % 190); c.moveTo(fx, fy); c.lineTo(fx, fy + 22); } c.stroke();
      c.fillStyle = '#3a78b8'; ell(c, x0 + w / 2, 370, w * 0.9, 24);
      for (i = 0; i < 6; i++) { var sp = (t * 0.7 + i / 6) % 1; c.fillStyle = 'rgba(255,255,255,' + (0.7 * (1 - sp)) + ')'; ell(c, x0 + w / 2 + (i - 2.5) * 18, 360 - sp * 50, 14 + sp * 20, 10 + sp * 10); }
    } else if (C.id === 'ledge') {
      c.fillStyle = '#cfe4f2'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#5a5a5e'; poly(c, [0, 120, 300, 120, 300, 170, 0, 170]);
      c.fillStyle = '#a8845a'; poly(c, [0, 170, 230, 170, 200, 250, 190, 400, 0, 400]);
      c.strokeStyle = 'rgba(80,60,40,0.4)'; c.lineWidth = 2; c.beginPath(); for (i = 0; i < 6; i++) { c.moveTo(0, 190 + i * 34); c.lineTo(200 - i * 2, 190 + i * 34); } c.stroke();
      c.fillStyle = WATER; c.fillRect(0, 90, 300, 30);
      c.fillStyle = LIGHT; c.beginPath(); c.moveTo(300, 92); c.quadraticCurveTo(330, 140, 320, 400); c.lineTo(270, 400); c.quadraticCurveTo(290, 160, 300, 120); c.closePath(); c.fill();
      c.fillStyle = '#3a78b8'; ell(c, 290, 380, 130, 26);
      c.fillStyle = 'rgba(255,255,255,0.8)'; for (i = 0; i < 8; i++) { var sp2 = (t * 0.8 + i / 8) % 1; ell(c, 200 + sp2 * 30 - i * 4, 240 + Math.sin(i * 2 + t * 3) * 20, 4, 4); }
      c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(200, 230); c.lineTo(232, 170); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#3a3a28'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
      c.fillText('hard rock', 20, 145); c.fillText('soft rock', 20, 290);
    } else if (C.id === 'loop') {
      c.fillStyle = '#8ac45a'; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = 'rgba(110,160,70,0.5)'; c.lineWidth = 2; c.beginPath(); for (i = 0; i < 8; i++) { c.moveTo(0, i * 60); c.lineTo(600, i * 60 + 40); } c.stroke();
      P = [];
      for (i = 0; i <= 40; i++) { var u = i / 40; P.push(20 + u * 400, 200 + Math.sin(u * TAU * 2.2) * 110 * Math.sin(u * Math.PI)); }
      riverPath(c, P, 22, 26, WATER); glints(c, P, t, 12);
      c.fillStyle = '#e8d8a0'; for (i = 1; i < 4; i++) { var mx = 20 + (i / 4.4) * 400, my = 200 + Math.sin(i / 4.4 * TAU * 2.2) * 110 * Math.sin(i / 4.4 * Math.PI); ell(c, mx, my + (my > 200 ? -18 : 18), 18, 6); }
    } else if (C.id === 'outside' || C.id === 'inside') {
      sky(c, '#9ccaee', '#e6f2fa');
      c.fillStyle = '#7ab84a'; c.fillRect(0, 130, 600, 270);
      c.fillStyle = WATER; c.beginPath(); c.moveTo(0, 400); c.quadraticCurveTo(120, 160, 600, 170); c.lineTo(600, 260); c.quadraticCurveTo(200, 260, 150, 400); c.closePath(); c.fill();
      /* the outside bank: a little crumbling cliff */
      c.fillStyle = '#8a6a44'; c.beginPath(); c.moveTo(0, 360); c.quadraticCurveTo(110, 145, 600, 150); c.lineTo(600, 170); c.quadraticCurveTo(120, 165, 0, 400); c.closePath(); c.fill();
      /* the inside: a little beach of sand and pebbles */
      c.fillStyle = '#e8d8a0'; c.beginPath(); c.moveTo(150, 400); c.quadraticCurveTo(200, 262, 600, 262); c.lineTo(600, 290); c.quadraticCurveTo(240, 290, 200, 400); c.closePath(); c.fill();
      c.fillStyle = '#a8a29a'; c.beginPath(); for (i = 0; i < 30; i++) dot(c, 200 + hz(i, 1) * 380, 274 + hz(i, 2) * 12, 3, 2); c.fill();
      if (C.id === 'outside') {
        c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 3; c.beginPath();
        for (i = 0; i < 4; i++) { var ax = ((t * 120 + i * 100) % 380), ay = 190 + 24 * Math.sin(ax / 200); c.moveTo(ax, ay); c.lineTo(ax + 40, ay - 6); } c.stroke();
        c.fillStyle = '#8a6a44'; for (i = 0; i < 4; i++) { var cf = (t * 0.6 + i / 4) % 1; ell(c, 120 + i * 60, 170 + cf * 30, 5, 4); }
      } else {
        c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2; c.beginPath();
        for (i = 0; i < 3; i++) { var bx3 = ((t * 30 + i * 120) % 300) + 120, by3 = 248; c.moveTo(bx3, by3); c.lineTo(bx3 + 20, by3 - 2); } c.stroke();
        c.fillStyle = '#c8b880'; for (i = 0; i < 5; i++) { var df = (t * 0.4 + i / 5) % 1; ell(c, 200 + i * 40, 250 + df * 20, 3, 2); }
      }
    } else if (C.id === 'sea') {
      sky(c, '#9ccaee', '#e6f2fa'); c.fillStyle = '#d8c890'; c.fillRect(0, 200, 600, 200);
      c.fillStyle = '#3a78b8'; c.fillRect(340, 160, 260, 240);
      P = [0, 280, 100, 280, 200, 290, 300, 300, 360, 300];
      riverPath(c, P, 60, 80, WATER); glints(c, P, t, 10);
      c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 2; c.beginPath(); for (i = 0; i < 6; i++) { var wy = 190 + i * 34, wx = 380 + ((t * 20 + i * 40) % 200); c.moveTo(wx, wy); c.quadraticCurveTo(wx + 12, wy - 6, wx + 24, wy); } c.stroke();
    } else if (C.id === 'estuary') {
      sky(c, '#a8c8e0', '#e8eef2'); c.fillStyle = '#7aa04a'; c.fillRect(0, 160, 600, 240);
      c.fillStyle = '#8a7a62'; ell(c, 300, 300, 290, 90);
      c.fillStyle = WATER; ell(c, 300, 300, 250, 60); c.fillRect(300, 270, 300, 60);
      c.fillStyle = '#9a8a6e'; ell(c, 200, 300, 60, 12); ell(c, 380, 318, 70, 10);
      c.fillStyle = '#3a78b8'; c.fillRect(520, 160, 80, 240);
      glints(c, [60, 300, 200, 296, 340, 300, 480, 304, 600, 300], t, 12);
    } else if (C.id === 'delta') {
      c.fillStyle = '#3a78b8'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#7ab84a'; poly(c, [0, 0, 600, 0, 600, 80, 0, 120]);
      c.fillStyle = '#d8c890'; c.beginPath(); c.moveTo(220, 100); c.quadraticCurveTo(40, 300, 120, 360); c.quadraticCurveTo(250, 400, 380, 360); c.quadraticCurveTo(460, 300, 300, 100); c.closePath(); c.fill();
      riverPath(c, [260, 0, 260, 60, 260, 110], 26, 22, WATER);
      var ch = [[260, 110, 180, 220, 120, 330], [260, 110, 230, 240, 200, 370], [260, 110, 270, 250, 280, 380], [260, 110, 320, 230, 360, 350], [230, 200, 150, 280, 90, 320]];
      for (i = 0; i < ch.length; i++) riverPath(c, ch[i], 10, 6, WATER);
      glints(c, [260, 0, 260, 110, 230, 240, 200, 370], t, 8);
    }
  }
  /* the model at the side: the whole river, with the part lit up */
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.2) / 0.6), cx = 505, M = MAP[C.p];
    c.save(); c.globalAlpha = k;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(420, 82, 170, 252);
    c.restore();
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    miniMap(c, t);
    if (e > 0) { c.globalAlpha = k * e; ring(c, M[0], M[1], 16, t); }
    c.globalAlpha = k;
    c.fillStyle = '#3a3a28'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(partOf(C.p).secret, cx, 318, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var RV = GG.River = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, river: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, PARTS: PARTS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 83, 300, -1180, 5, true, 2); },
    labelOf: function () { return ['FLOW', 'river model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the river model' : 'Tap to look at today\u2019s river model';
    },

    /* ---------- in the world ---------- */
    /* a little table with a long model river on it, from a hill to the sea. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        c.fillStyle = '#8acb5a'; c.fillRect(-21, -17, 42, 3);
        c.fillStyle = '#8a7a5a'; poly(c, [-21, -14, -21, -26, -12, -20, -6, -14]);
        c.fillStyle = '#a89a78'; poly(c, [-20, -24, -17, -27, -13, -21]);
        c.fillStyle = '#4a90c8'; c.fillRect(14, -17, 7, 3);
        c.strokeStyle = '#4a90c8'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-15, -20); c.quadraticCurveTo(-8, -15, -2, -16); c.quadraticCurveTo(6, -17, 14, -15.5); c.stroke();
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('rv-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        t = GG.dr.run(this, v, now, RUN, HOLD);
        if (t === null) return;
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000, play = t >= 0;
      c.save();
      scene(c, C, play ? t : tt);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; c.font = '800 48px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.p;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(partOf(C.p).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.p; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(RV, {
    key: 'river', pre: 'rv', per: PER_DAY, order: order, qs: QS, facts: GG.RIVER_FACTS, next: 'nextCard',
    right: function (T) { return T.p; },
    choices: function () { return PARTS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'A river flows from its source, high on the land, all the way down to its mouth at the sea. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which part of the river is it?';
    },
    run: 'Watch the river model\u2026', more: 'And a question about rivers:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the river model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(RV, { key: 'river', pre: 'rv', hint: 'Near here there is a river model. Which part of a river is which?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
