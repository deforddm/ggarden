/* Guin's Garden - v1.231: Length, mass or volume?

   A measuring board: on the left, a thing and what we want to know about
   it, like how long a skipping rope is, how heavy a brick is or how much
   water a bucket holds; on the right, a dark board with three little tools
   along the top: a ruler, a weight and a measuring jug. Each day three
   cards come up, one at a time, out of twelve, and she says what is being
   measured: its length, its mass or its volume. Then the right tool
   measures it on the board, and its units are named.
   Every fact was checked (December 2026):
   - NIST Office of Weights and Measures, SI Units: Length: the metre is
     the SI unit of length; 10 millimetres make 1 centimetre.
   - NIST, SI Units: Mass: the mass of a body is a measure of how much
     matter it contains; the SI unit of mass is the kilogram; 1,000 grams
     make a kilogram; weight is the force of gravity on a body, and in
     everyday speech weight is often used to mean mass.
   - NIST, SI Units: Volume: volume is the measure of the 3-dimensional
     space taken up by matter, or enclosed by a surface; the litre (L) is a
     special name for the cubic decimetre, and a capital L is the preferred
     symbol; 1,000 millilitres make a litre; an eye drop bottle holds 15
     millilitres.
   - The other things are everyday measuring jobs: a skipping rope, a
     doorway, a running track, a pencil, a brick, a backpack, a puppy at the
     vet, a parcel, a bucket, a watering can and a fish tank.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.measures = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,34,30,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4785;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'len', name: 'Length', short: 'Length', secret: 'In metres' },
    { id: 'mass', name: 'Mass', short: 'Mass', secret: 'In kilograms' },
    { id: 'vol', name: 'Volume', short: 'Volume', secret: 'In litres' }
  ];
  /* u: the unit the board shows it in */
  var CARDS = [
    { id: 'rope', k: 'len', u: 'metres', name: 'A skipping rope', ask: 'How long a skipping rope is, from one handle to the other.',
      says: 'Length! How long something is, measured in metres.' },
    { id: 'door', k: 'len', u: 'metres', name: 'A doorway', ask: 'How tall a doorway is, from the floor to the top.',
      says: 'Length! How tall something is is a length too, measured in metres.' },
    { id: 'track', k: 'len', u: 'metres', name: 'A running track', ask: 'How far it is once round a running track.',
      says: 'Length! How far is a length too. Long ways are measured in metres or kilometres.' },
    { id: 'pencil', k: 'len', u: 'centimetres', name: 'A pencil', ask: 'How long a pencil is.',
      says: 'Length! Small lengths are measured in centimetres, and 10 millimetres make 1 centimetre.' },
    { id: 'brick', k: 'mass', u: 'kilograms', name: 'A brick', ask: 'How heavy a brick is.',
      says: 'Mass! How much matter something holds, measured in kilograms.' },
    { id: 'backpack', k: 'mass', u: 'kilograms', name: 'A backpack', ask: 'How heavy a backpack is before a long walk.',
      says: 'Mass! People often say weight when they mean mass, and both are about how heavy it is.' },
    { id: 'puppy', k: 'mass', u: 'kilograms', name: 'A puppy at the vet', ask: 'How heavy a puppy is, on the scales at the vet.',
      says: 'Mass! A vet weighs a puppy to see how much it has grown, in kilograms.' },
    { id: 'parcel', k: 'mass', u: 'grams', name: 'A small parcel', ask: 'How heavy a small parcel is, at the post office.',
      says: 'Mass! Light things are measured in grams, and 1,000 grams make 1 kilogram.' },
    { id: 'bucket', k: 'vol', u: 'litres', name: 'A bucket', ask: 'How much water a bucket holds.',
      says: 'Volume! How much space there is inside something, measured in litres.' },
    { id: 'can', k: 'vol', u: 'litres', name: 'A watering can', ask: 'How much water a watering can holds.',
      says: 'Volume! The short way to write litres is a capital L.' },
    { id: 'tank', k: 'vol', u: 'litres', name: 'A fish tank', ask: 'How much water a fish tank holds.',
      says: 'Volume! Volume is the space something takes up, or the space inside it.' },
    { id: 'drops', k: 'vol', u: 'millilitres', name: 'Eye drops', ask: 'How much a little bottle of eye drops holds.',
      says: 'Volume! Small volumes are measured in millilitres. An eye drop bottle holds 15 millilitres.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'kg', q: 'Which unit measures mass?',
      opts: ['The kilogram', 'The metre', 'The millilitre'], right: 0,
      why: 'Mass is measured in kilograms. Metres measure length, and millilitres measure volume.' },
    { id: 'grams', q: 'How many grams make a kilogram?',
      opts: ['1,000', '100', '10,000'], right: 0,
      why: '1,000 grams make 1 kilogram.' },
    { id: 'ml', q: 'How many millilitres make a litre?',
      opts: ['1,000', '100', '10,000'], right: 0,
      why: '1,000 millilitres make 1 litre.' },
    { id: 'mm', q: 'How many millimetres make a centimetre?',
      opts: ['10', '100', '1,000'], right: 0,
      why: '10 millimetres make 1 centimetre.' },
    { id: 'volume', q: 'What does volume measure?',
      opts: ['The space something takes up', 'How heavy it is', 'How long it is'], right: 0,
      why: 'Volume is the space something takes up, or the space inside it.' },
    { id: 'weight', q: 'What is weight?',
      opts: ['The pull of gravity on something', 'How much it holds', 'How long it is'], right: 0,
      why: 'Weight is the pull of gravity on something. In everyday talk, people often say weight when they mean mass.' },
    { id: 'symbol', q: 'What is the short way to write litre?',
      opts: ['L', 'm', 'kg'], right: 0,
      why: 'A capital L stands for litre. m is for metre and kg for kilogram.' },
    { id: 'drops', q: 'A little bottle of eye drops holds 15 of what?',
      opts: ['Millilitres', 'Litres', 'Kilograms'], right: 0,
      why: 'It holds 15 millilitres. A litre is 1,000 millilitres, far more.' }
  ];
  GG.MEASURE_FACTS = [
    'Length is how long something is. It is measured in metres, or in centimetres and millimetres for small things.',
    '10 millimetres make 1 centimetre.',
    'Mass is how much matter something holds. It is measured in kilograms, or in grams for light things.',
    '1,000 grams make 1 kilogram.',
    'Weight is the pull of gravity on something. In everyday talk, people often say weight when they mean mass.',
    'Volume is the space something takes up, or the space inside it. It is measured in litres.',
    '1,000 millilitres make 1 litre.',
    'The short way to write litre is a capital L.',
    'A little bottle of eye drops holds 15 millilitres.'
  ];

  /* ---------- the things on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function bucket(c, x, y, w, h, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w * 0.38, y + h); c.lineTo(x - w * 0.38, y + h); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x - w / 2, y, w, 6);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var x = 110, y = 178, i;
    if (id === 'rope') {
      rect(c, '#cfe8f6', 18, 54, 184, 248); rect(c, '#8ab86a', 18, 250, 184, 52);
      nib(c, '#e8508a', 5); c.beginPath(); c.moveTo(40, 120); c.bezierCurveTo(70, 300, 150, 300, 180, 120); c.stroke();
      [[40, 120], [180, 120]].forEach(function (p) { rect(c, '#f0b030', p[0] - 7, p[1] - 34, 14, 36); });
    } else if (id === 'door') {
      rect(c, '#e8dcc8', 18, 54, 184, 248); rect(c, '#b89870', 18, 284, 184, 18);
      rect(c, '#6a4a2a', 58, 70, 104, 216); rect(c, '#8a5a32', 66, 78, 88, 208);
      c.fillStyle = '#f0c040'; circ(c, 140, 186, 6);
    } else if (id === 'track') {
      rect(c, '#7ab85a', 18, 54, 184, 248);
      nib(c, '#c8603a', 26); c.beginPath(); c.ellipse(x, y, 66, 100, 0, 0, TAU); c.stroke();
      nib(c, '#ffffff', 1.5); c.beginPath(); c.ellipse(x, y, 58, 92, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(x, y, 74, 108, 0, 0, TAU); c.stroke();
      rect(c, '#ffffff', x + 52, y - 3, 30, 6);
    } else if (id === 'pencil') {
      rect(c, '#f2ece0', 18, 54, 184, 248);
      c.save(); c.translate(x, y); c.rotate(-0.4);
      rect(c, '#f2c230', -80, -12, 130, 24); rect(c, '#e88aa0', -96, -12, 16, 24); rect(c, '#c0c0c8', -84, -12, 6, 24);
      c.fillStyle = '#e8c89a'; c.beginPath(); c.moveTo(50, -12); c.lineTo(84, 0); c.lineTo(50, 12); c.closePath(); c.fill();
      c.fillStyle = '#3a3a3a'; c.beginPath(); c.moveTo(74, -4); c.lineTo(84, 0); c.lineTo(74, 4); c.closePath(); c.fill();
      c.restore();
    } else if (id === 'brick') {
      rect(c, '#dfe6ea', 18, 54, 184, 248);
      c.fillStyle = 'rgba(0,0,0,0.15)'; ell(c, x, 238, 80, 10);
      rect(c, '#b8502e', 34, 150, 152, 80); rect(c, '#d06a42', 34, 150, 152, 14);
      c.fillStyle = '#8a3a20'; [[66, 190], [110, 190], [154, 190]].forEach(function (p) { ell(c, p[0], p[1], 12, 8); });
    } else if (id === 'backpack') {
      rect(c, '#d8ecd0', 18, 54, 184, 248);
      c.fillStyle = '#2e7ab8'; c.beginPath(); c.moveTo(56, 110); c.quadraticCurveTo(x, 70, 164, 110); c.lineTo(170, 270); c.lineTo(50, 270); c.closePath(); c.fill();
      rect(c, '#2464a0', 70, 190, 80, 56); nib(c, '#1a4a78', 4); c.beginPath(); c.arc(x, 96, 22, Math.PI, TAU); c.stroke();
      rect(c, '#f0c040', 104, 210, 12, 6);
    } else if (id === 'puppy') {
      rect(c, '#eef2f6', 18, 54, 184, 248);
      rect(c, '#b8c0c8', 30, 236, 160, 20); rect(c, '#8a9098', 92, 256, 36, 30);
      c.fillStyle = '#c89a5a'; ell(c, x, 206, 46, 30); ell(c, x + 40, 176, 26, 24);
      c.fillStyle = '#8a5a2a'; ell(c, x + 54, 170, 8, 16, 0.4); ell(c, x + 26, 166, 8, 16, -0.4);
      c.fillStyle = '#2a2a2a'; circ(c, x + 46, 172, 3); circ(c, x + 58, 182, 4);
      nib(c, '#c89a5a', 8); sline(c, x - 44, 200, x - 64, 180);
    } else if (id === 'parcel') {
      rect(c, '#f0e6d6', 18, 54, 184, 248);
      rect(c, '#b8c0c8', 34, 240, 152, 16); rect(c, '#8a9098', 96, 256, 28, 30);
      rect(c, '#c8a06a', 60, 170, 100, 70); nib(c, '#f4ecd8', 4); sline(c, 110, 170, 110, 240); sline(c, 60, 205, 160, 205);
      rect(c, '#ffffff', 72, 180, 28, 18);
    } else if (id === 'bucket') {
      rect(c, '#d6ecf4', 18, 54, 184, 248);
      nib(c, '#6a6e74', 3); c.beginPath(); c.arc(x, 140, 56, Math.PI, TAU); c.stroke();
      bucket(c, x, 140, 120, 120, '#e04a3a');
      c.fillStyle = '#6ab0e8'; ell(c, x, 146, 56, 10);
    } else if (id === 'can') {
      rect(c, '#e0f0d8', 18, 54, 184, 248);
      rect(c, '#3a9a5a', 50, 150, 100, 100);
      nib(c, '#3a9a5a', 10); c.beginPath(); c.moveTo(146, 200); c.lineTo(188, 130); c.stroke();
      c.fillStyle = '#2a7a4a'; c.beginPath(); c.ellipse(190, 126, 12, 6, -0.9, 0, TAU); c.fill();
      nib(c, '#2a7a4a', 8); c.beginPath(); c.arc(100, 150, 40, Math.PI, TAU); c.stroke();
    } else if (id === 'tank') {
      rect(c, '#efe6da', 18, 54, 184, 248); rect(c, '#8a6a4a', 24, 250, 172, 12);
      c.fillStyle = 'rgba(110,190,230,0.75)'; c.fillRect(34, 120, 152, 130);
      nib(c, '#5a7a8a', 4); c.strokeRect(34, 104, 152, 146);
      c.fillStyle = '#f08a30'; ell(c, 90, 180, 16, 9); c.beginPath(); c.moveTo(74, 180); c.lineTo(62, 172); c.lineTo(62, 188); c.closePath(); c.fill();
      nib(c, '#3a9a4a', 4); sline(c, 160, 250, 156, 200); sline(c, 168, 250, 172, 210);
    } else {
      rect(c, '#f2eef6', 18, 54, 184, 248);
      rect(c, '#ffffff', 82, 150, 56, 100); rect(c, '#6ab0e8', 82, 196, 56, 54);
      c.fillStyle = '#3a6ac8'; c.beginPath(); c.moveTo(92, 150); c.lineTo(128, 150); c.lineTo(118, 112); c.lineTo(102, 112); c.closePath(); c.fill();
      rect(c, '#3a6ac8', 104, 92, 12, 22);
      nib(c, 'rgba(60,60,80,0.4)', 2); c.strokeRect(82, 150, 56, 100);
      c.fillStyle = '#3a6ac8'; ell(c, 110, 282, 4, 6);
    }
  }

  /* ---------- the board on the right ---------- */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300, MX = 308, BG = '#18221e';
  var IX = { len: 252, mass: 308, vol: 364 }, IY = 86;
  /* the three tools, small: a ruler, a weight, a jug */
  function tool(c, k, x, y, s, col) {
    c.fillStyle = col || '#d8e4de'; nib(c, col || '#d8e4de', 1.5);
    if (k === 'len') {
      c.fillRect(x - s, y - s * 0.3, s * 2, s * 0.6);
      nib(c, BG, 1.2); for (var i = 1; i < 6; i++) sline(c, x - s + i * s / 3, y - s * 0.3, x - s + i * s / 3, y - (i % 3 ? 0 : 0.1) * s);
    } else if (k === 'mass') {
      c.beginPath(); c.moveTo(x - s * 0.55, y - s * 0.4); c.lineTo(x + s * 0.55, y - s * 0.4); c.lineTo(x + s * 0.8, y + s * 0.7); c.lineTo(x - s * 0.8, y + s * 0.7); c.closePath(); c.fill();
      nib(c, col || '#d8e4de', s * 0.18); c.beginPath(); c.arc(x, y - s * 0.6, s * 0.3, 0, TAU); c.stroke();
    } else {
      nib(c, col || '#d8e4de', s * 0.16); c.beginPath(); c.moveTo(x - s * 0.6, y - s * 0.7); c.lineTo(x - s * 0.5, y + s * 0.8); c.lineTo(x + s * 0.5, y + s * 0.8); c.lineTo(x + s * 0.6, y - s * 0.7); c.stroke();
      c.globalAlpha *= 0.6; c.fillRect(x - s * 0.5, y + s * 0.1, s, s * 0.7); c.globalAlpha /= 0.6;
    }
  }
  function board(c, C, e, t) {
    GG.dr.still(c, 'screen-measures', 'board', 'signs', MS._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) {
      rect(e2, BG, BX0, BY0, BX1 - BX0, BY1 - BY0);
      e2.fillStyle = 'rgba(255,255,255,0.07)'; e2.fillRect(BX0 + 10, IY - 24, BX1 - BX0 - 20, 48);
      e2.globalAlpha = 0.6; KINDS.forEach(function (K) { tool(e2, K.id, IX[K.id], IY, 14); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.6, 0, 1)), d = clamp((e - 0.45) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = clamp(e * 2.5, 0, 1); c.lineCap = 'round';
    if (k === 'len') {
      /* a ruler, and a gold bar growing along it */
      rect(c, '#e8c070', 232, 186, 152, 34);
      nib(c, '#5a3a10', 1.5);
      for (var i = 0; i <= 30; i++) { var tx = 236 + i * 4.8; sline(c, tx, 186, tx, 186 + (i % 10 === 0 ? 14 : i % 5 === 0 ? 10 : 6)); }
      rect(c, GOLD, 236, 160, 144 * g, 12);
      nib(c, '#5a3a10', 2); c.strokeRect(232, 186, 152, 34);
    } else if (k === 'mass') {
      /* scales, the dial turning */
      rect(c, '#c8d0d8', 250, 236, 116, 14); rect(c, '#9aa2aa', 296, 186, 24, 52);
      c.fillStyle = '#f4f6f8'; circ(c, MX, 186, 40);
      nib(c, '#3a4048', 3); c.beginPath(); c.arc(MX, 186, 40, 0, TAU); c.stroke();
      nib(c, '#3a4048', 2); for (var j = 0; j < 12; j++) { var a = j * TAU / 12; sline(c, MX + Math.cos(a) * 32, 186 + Math.sin(a) * 32, MX + Math.cos(a) * 38, 186 + Math.sin(a) * 38); }
      var na = -Math.PI / 2 + g * 2.2 + Math.sin(t * 6) * 0.04 * (1 - d);
      nib(c, '#d0403a', 3.5); sline(c, MX, 186, MX + Math.cos(na) * 30, 186 + Math.sin(na) * 30);
      c.fillStyle = '#3a4048'; circ(c, MX, 186, 4);
    } else {
      /* a measuring jug filling up */
      var top = 140, bot = 250, fy = bot - (bot - top - 12) * g;
      c.fillStyle = 'rgba(110,180,240,0.8)'; c.fillRect(266, fy, 84, bot - fy);
      nib(c, '#e8f0f4', 4); c.beginPath(); c.moveTo(262, top); c.lineTo(266, bot); c.lineTo(350, bot); c.lineTo(354, top); c.stroke();
      nib(c, '#e8f0f4', 2); for (var m = 1; m < 5; m++) { var my = bot - m * 22; sline(c, 266, my, 280, my); }
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText('in ' + C.u, MX, 282);
    c.fillStyle = '#cfe0d8'; c.fillText(kindOf(k).name.toLowerCase(), MX, 128);
    c.globalAlpha = 1;
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  var SAY = { len: 'how long it is', mass: 'how heavy it is', vol: 'how much it holds' };
  function scene(c, C, t, play) {
    GG.dr.frame(c, BG, '#e0e8e4', true);
    GG.dr.backdrop(c, '#f2f6f4', '#e2ebe6');
    GG.dr.still(c, 'screen-measures', 'thing', C.id, MS._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C.id); });
    board(c, C, play ? clamp((t - 0.4) / 2.2, 0, 1) : 0, t);
    if (play) GG.dr.lateLabel(c, label, t, SAY[C.k], 110, 318);
    c.restore();
  }

  /* the key at the side: the three tools */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    tool(c, id, x, y, 11);
  }
  var effect = GG.dr.keyFx('What it measures', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var MS = GG.Measures = GG.dr.kit('measures', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = MS.order, cardOf = MS.cardOf, kindOf = MS.kindOf;
  GG.pickTable(MS, {
    key: 'measures', pre: 'ms', per: PER_DAY, order: order, qs: QS, facts: GG.MEASURE_FACTS, next: 'nextCard',
    intro: 'We measure things in different ways. Length is how long something is, in metres. Mass is how heavy it is, in kilograms. Volume is how much space it takes up or holds, in litres.',
    q: 'Is it about length, mass or volume?',
    run: 'Watch it measured\u2026', more: 'And a question about measuring:',
    at: 'the measuring board'
  });
  GG.tableBase(MS, { label: ['MEASURE', 'measuring board'], prompt: ['Tap to find out about length, mass and volume', 'Tap to look at today\u2019s measuring cards'], spot: [158, -1180, -300, 7, true, 2], key: 'measures', pre: 'ms', hint: 'Near here there is a measuring board. Is each one about length, mass or volume?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with a ruler and a jug, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#e8c070'; c.fillRect(-15, -42, 30, 7);
      c.fillStyle = 'rgba(110,180,240,0.9)'; c.fillRect(-6, -30, 12, 10);
      c.strokeStyle = '#e8f0f4'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-8, -33); c.lineTo(-7, -20); c.lineTo(7, -20); c.lineTo(8, -33); c.stroke();
    }], draw: ['ms-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
