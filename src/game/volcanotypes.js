/* Guin's Garden - v1.219: Shield, composite or cinder cone?

   A volcano board: three volcanoes side by side on one stretch of land,
   a broad, low shield volcano, a tall, steep composite volcano and a
   small cinder cone with a bowl on top. Each day three cards come up,
   one at a time, out of twelve, each telling about one kind of volcano,
   and she says which kind it is. Then that volcano lights up and erupts
   in its own way: runny lava pouring far down the shield's long slopes,
   a cloud of ash over the composite volcano, or a fountain of cinders
   falling round the cinder cone.
   Every fact was checked (December 2026):
   - US Geological Survey, "Principal Types of Volcanoes": cinder cones
     are the simplest type of volcano, built from particles and blobs of
     congealed lava ejected from a single vent, which fall as cinders
     around the vent to form a circular or oval cone; most have a
     bowl-shaped crater at the summit; in 1943 a cinder cone started
     growing on a farm near the village of Paricutin in Mexico, and during
     9 years of activity it built a prominent cone and covered about 100
     square miles with ashes; composite volcanoes, sometimes called
     stratovolcanoes, are built of alternating layers of lava flows,
     volcanic ash, cinders, blocks and bombs, and are typically
     steep-sided, symmetrical cones, among them Mount Fuji in Japan and
     Mount Cotopaxi in Ecuador; shield volcanoes have a profile much like
     a warrior's shield and are built almost entirely of fluid lava flows.
   - US National Park Service, "Cinder Cones": cinder cones are more
     technically known as scoria cones, built of scoria, bubbly fragments
     of lava; most are a few hundred feet (100 to 150 m) tall; they are
     generally the product of a single eruptive episode, and half of all
     historic cinder cone eruptions have lasted less than 30 days.
   - US National Park Service, "Composite Volcanoes": a classic composite
     volcano is conical and steeper near the top; composite volcanoes are
     active over long periods (tens to hundreds of thousands of years),
     erupt periodically and have many eruptions, from gentle lava outflows
     to violent blasts.
   - US National Park Service, "Shield Volcanoes": broad volcanoes with
     gentle slopes, shaped somewhat like a warrior's shield lying flat on
     the Earth, built almost entirely of lava flows that were very fluid
     when erupted; most of their eruptions are not explosive; lava flows
     may travel great distances from the vent in channels or lava tubes;
     shield volcanoes are the largest volcanoes on Earth, and Mauna Loa is
     the largest active volcano on the planet.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.volcanotypes = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,34,32,0.78)');
  var rect = GG.dr.rect, nib = GG.dr.nib;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var TAU = Math.PI * 2;
  var WAIT = 4425;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'shield', name: 'Shield volcano', short: 'Shield', secret: 'Broad and gentle' },
    { id: 'composite', name: 'Composite volcano', short: 'Composite', secret: 'Tall, steep cone' },
    { id: 'cinder', name: 'Cinder cone', short: 'Cinder cone', secret: 'Small, bowl on top' }
  ];
  var CARDS = [
    { id: 'warrior', k: 'shield', name: 'Like a shield', ask: 'A broad volcano with gentle slopes, shaped like a warrior\u2019s shield lying flat.',
      says: 'Shield volcano! Shield volcanoes are broad, with gentle slopes, shaped somewhat like a warrior\u2019s shield lying flat on the ground.' },
    { id: 'runny', k: 'shield', name: 'Very runny lava', ask: 'A volcano built almost entirely from very runny lava that flowed out gently.',
      says: 'Shield volcano! It is built almost entirely from lava that was very runny, and most of its eruptions are gentle, not explosive.' },
    { id: 'tubes', k: 'shield', name: 'Lava tubes', ask: 'A volcano whose lava can travel great distances from the vent, in channels or tubes.',
      says: 'Shield volcano! Its runny lava can travel great distances in channels or in lava tubes.' },
    { id: 'biggest', k: 'shield', name: 'The biggest of all', ask: 'The kind of volcano that includes the largest volcanoes on Earth, like Mauna Loa.',
      says: 'Shield volcano! Shield volcanoes are the largest volcanoes on Earth, and Mauna Loa in Hawaii is the largest active volcano on the planet.' },
    { id: 'fuji', k: 'composite', name: 'Steep near the top', ask: 'A tall, cone-shaped volcano that gets steeper near the top, like Mount Fuji in Japan.',
      says: 'Composite volcano! Mount Fuji is a composite volcano, also called a stratovolcano: a big cone that is steeper near its top.' },
    { id: 'many', k: 'composite', name: 'Many eruptions', ask: 'A big volcano that stays active for tens of thousands of years or more, erupting again and again.',
      says: 'Composite volcano! Composite volcanoes are active over tens to hundreds of thousands of years, and erupt many times.' },
    { id: 'blast', k: 'composite', name: 'Gentle or violent', ask: 'A volcano whose eruptions can be anything from gentle flows of lava to violent blasts.',
      says: 'Composite volcano! A composite volcano can ooze lava gently, or erupt in a violent blast.' },
    { id: 'mix', k: 'composite', name: 'Lava, ash and rock', ask: 'A volcano built from lava flows, ash, cinders and lumps of rock thrown out by many eruptions.',
      says: 'Composite volcano! It is built from lava flows, volcanic ash, cinders, and blocks and bombs of rock, from many eruptions.' },
    { id: 'simplest', k: 'cinder', name: 'The simplest kind', ask: 'The simplest type of volcano: a cone of bits of lava thrown out of one vent.',
      says: 'Cinder cone! Cinder cones are the simplest type of volcano, built from bits of lava thrown out of a single vent.' },
    { id: 'farm', k: 'cinder', name: 'Born on a farm', ask: 'A volcano that started growing on a farm in Mexico in 1943.',
      says: 'Cinder cone! Paricutin started growing on a farm in Mexico in 1943. In nine years it built a big cone and covered the land around it with ash.' },
    { id: 'once', k: 'cinder', name: 'Just one eruption', ask: 'A small volcano that is usually made by just one eruption, and then it is finished.',
      says: 'Cinder cone! Most cinder cones come from a single eruption, and half of all the cinder cone eruptions in history lasted less than 30 days.' },
    { id: 'crater', k: 'cinder', name: 'A bowl on top', ask: 'A steep little hill of bubbly bits of lava, usually with a bowl-shaped crater on top.',
      says: 'Cinder cone! Most cinder cones have a bowl-shaped crater at the top, and they are made of bubbly bits of lava called cinders.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'shape', q: 'Why are shield volcanoes called that?',
      opts: ['They look like a warrior\u2019s shield lying flat', 'They protect the land', 'They are made of metal'], right: 0,
      why: 'Shield volcanoes are broad, with gentle slopes, shaped somewhat like a warrior\u2019s shield lying flat on the ground.' },
    { id: 'smallest', q: 'Which kind of volcano is usually the smallest?',
      opts: ['A cinder cone', 'A shield volcano', 'A composite volcano'], right: 0,
      why: 'Most cinder cones are only about 100 to 150 metres tall.' },
    { id: 'largest', q: 'Which kind includes the largest volcanoes on Earth?',
      opts: ['Shield volcanoes', 'Cinder cones', 'Composite volcanoes'], right: 0,
      why: 'Shield volcanoes are the largest volcanoes on Earth, like Mauna Loa in Hawaii.' },
    { id: 'fuji', q: 'What kind of volcano is Mount Fuji in Japan?',
      opts: ['A composite volcano', 'A cinder cone', 'A shield volcano'], right: 0,
      why: 'Mount Fuji is a composite volcano: a big cone that is steeper near its top.' },
    { id: 'scoria', q: 'What is another name for a cinder cone?',
      opts: ['A scoria cone', 'A crater lake', 'A lava tube'], right: 0,
      why: 'Cinder cones are also called scoria cones. Scoria are bubbly bits of lava.' },
    { id: 'strato', q: 'What is another name for a composite volcano?',
      opts: ['A stratovolcano', 'A volcanic island', 'A hot spring'], right: 0,
      why: 'Composite volcanoes are sometimes called stratovolcanoes.' },
    { id: 'paricutin', q: 'Where did the volcano Paricutin start growing in 1943?',
      opts: ['On a farm in Mexico', 'On the sea floor near Hawaii', 'On top of Mount Fuji'], right: 0,
      why: 'Paricutin, a cinder cone, started growing on a farm in Mexico in 1943.' },
    { id: 'lava', q: 'What kind of lava builds shield volcanoes?',
      opts: ['Very runny lava', 'Thick, sticky lava that hardly flows', 'No lava at all, only ash'], right: 0,
      why: 'Shield volcanoes are built almost entirely from lava that was very runny when it erupted.' }
  ];
  GG.VOLCANO_TYPE_FACTS = [
    'Shield volcanoes are broad, with gentle slopes, shaped somewhat like a warrior\u2019s shield lying flat on the ground.',
    'Shield volcanoes are built almost entirely from very runny lava, and most of their eruptions are gentle rather than explosive.',
    'Shield volcanoes are the largest volcanoes on Earth. Mauna Loa in Hawaii is the largest active volcano on the planet.',
    'Composite volcanoes, also called stratovolcanoes, are big cones that get steeper near the top, like Mount Fuji in Japan and Cotopaxi in Ecuador.',
    'Composite volcanoes are built from lava flows, volcanic ash, cinders and blocks of rock, from many eruptions.',
    'A composite volcano can stay active for tens to hundreds of thousands of years, and its eruptions can be gentle or violent.',
    'Cinder cones are the simplest type of volcano. They are built from bubbly bits of lava, called cinders or scoria, thrown out of one vent.',
    'Most cinder cones are about 100 to 150 metres tall, with a bowl-shaped crater at the top.',
    'Most cinder cones come from a single eruption. Half of all the cinder cone eruptions in history lasted less than 30 days.',
    'In 1943 a cinder cone called Paricutin started growing on a farm in Mexico. In nine years it built a big cone and covered the land around it with ash.'
  ];

  /* ---------- the pieces ---------- */
  var GROUND = 284, GLOW = '#f0b030';
  /* each volcano: its outline (x, y pairs from left to right), its middle and its top */
  var SHAPES = {
    shield: { pts: [20, GROUND, 50, 262, 88, 244, 120, 236, 152, 244, 190, 262, 214, GROUND], mx: 117, top: 236, col: '#7a6a5e' },
    composite: { pts: [198, GROUND, 232, 248, 254, 204, 268, 160, 278, 128, 292, 128, 304, 160, 318, 204, 340, 248, 370, GROUND], mx: 286, top: 128, col: '#6e5e66' },
    cinder: { pts: [332, GROUND, 348, 258, 360, 236, 370, 228, 381, 236, 392, 228, 400, 236, 408, 258, 410, GROUND], mx: 381, top: 228, col: '#4e4040' }
  };
  function outline(c, S) {
    var p = S.pts; c.beginPath(); c.moveTo(p[0], p[1]);
    for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.closePath();
  }
  /* the still board: the sky's land, three volcanoes and the ground */
  function paintLand(c) {
    /* two soft clouds in the sky */
    c.fillStyle = 'rgba(255,255,255,0.75)';
    GG.dr.ell(c, 84, 150, 34, 11); GG.dr.ell(c, 106, 142, 22, 10); GG.dr.ell(c, 176, 126, 26, 9);
    for (var k in SHAPES) { var S = SHAPES[k]; c.fillStyle = S.col; outline(c, S); c.fill(); nib(c, 'rgba(40,30,28,0.5)', 1.5); c.stroke(); }
    /* the shield's old lava, dark streaks down its long slopes */
    nib(c, 'rgba(40,30,30,0.35)', 3); c.lineCap = 'round';
    c.beginPath(); c.moveTo(108, 240); c.quadraticCurveTo(78, 256, 46, 274); c.moveTo(130, 240); c.quadraticCurveTo(162, 256, 194, 276); c.stroke();
    /* the composite volcano's snowy top */
    c.fillStyle = '#f4f6fa'; c.beginPath(); c.moveTo(270, 156); c.lineTo(278, 128); c.lineTo(292, 128); c.lineTo(302, 156);
    c.lineTo(294, 148); c.lineTo(286, 160); c.lineTo(278, 148); c.closePath(); c.fill();
    /* the cinder cone's bowl */
    c.fillStyle = '#2e2424'; c.beginPath(); c.moveTo(370, 228); c.quadraticCurveTo(381, 242, 392, 228); c.closePath(); c.fill();
    rect(c, '#8a9a5a', 16, GROUND, 394, 16);
    rect(c, '#6e7e48', 16, GROUND, 394, 3);
  }
  /* lava running down a slope: from the top, out along a curve; f 0 to 1 */
  function flow(c, x0, y0, x1, y1, f, w) {
    nib(c, '#e8502a', w); c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0);
    c.quadraticCurveTo((x0 + x1) / 2, y0 + (y1 - y0) * 0.35, x0 + (x1 - x0) * f, y0 + (y1 - y0) * Math.pow(f, 0.8)); c.stroke();
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#2a2220', '#e8d8c8', true);
    var e = play ? ease(clamp((t - 0.4) / 1.1, 0, 1)) : 0, g = play ? 0.6 + 0.4 * Math.sin(t * 6) : 0, S = SHAPES[C.k], i;
    GG.dr.backdrop(c, '#dce8f4', '#f2e8dc');
    GG.dr.still(c, 'screen-volcanotypes', 'land', '', VT._dpr || 1, 16, 104, 394, 196, paintLand);
    if (e > 0) {
      /* the right volcano glows */
      c.save(); c.globalAlpha = e * g; nib(c, GLOW, 5); c.lineJoin = 'round'; outline(c, S); c.stroke(); c.restore();
      var f = clamp((t - 0.6) / 2.2, 0, 1);
      if (C.k === 'shield') {
        /* runny lava pours far down both gentle slopes */
        c.fillStyle = '#f07030'; circ(c, 120, 237, 5);
        flow(c, 116, 238, 28, 282, f, 5); flow(c, 124, 238, 208, 282, f * 0.9, 5);
      } else if (C.k === 'composite') {
        /* a cloud of ash billows up from the top */
        for (i = 0; i < 7; i++) {
          var a = clamp(f * 1.4 - i * 0.08, 0, 1), r = 8 + a * 14;
          c.fillStyle = 'rgba(96,88,92,' + (0.75 * a) + ')';
          circ(c, 286 + Math.sin(i * 2.1) * a * 26, 122 - a * (16 + i * 6), r);
        }
        flow(c, 284, 132, 260, 204, f * 0.6, 4);
      } else {
        /* a fountain of glowing cinders falls round the cone */
        for (i = 0; i < 9; i++) {
          var p = (t * 0.9 + i / 9) % 1, side = i % 2 ? 1 : -1, sx = 381 + side * (4 + (i % 4) * 5) * p * 2.2, sy = 228 - 70 * p + 90 * p * p;
          c.fillStyle = p < 0.5 ? '#f0a020' : '#c04a20'; circ(c, sx, Math.min(sy, GROUND - 2), 3);
        }
      }
    }
    if (play) GG.dr.lateLabel(c, label, t, 'the ' + VT.kindOf(C.k).name.toLowerCase(), clamp(S.mx, 96, 330), 314);
    c.restore();
  }

  /* the key at the side: a little drawing of each kind */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#eef2f6', x - 16, y - 16, 32, 32);
    c.fillStyle = SHAPES[id].col; c.beginPath();
    if (id === 'shield') { c.moveTo(x - 15, y + 12); c.quadraticCurveTo(x, y - 6, x + 15, y + 12); }
    else if (id === 'composite') { c.moveTo(x - 14, y + 12); c.lineTo(x - 3, y - 12); c.lineTo(x + 3, y - 12); c.lineTo(x + 14, y + 12); }
    else { c.moveTo(x - 10, y + 12); c.lineTo(x - 4, y); c.quadraticCurveTo(x, y + 4, x + 4, y); c.lineTo(x + 10, y + 12); }
    c.closePath(); c.fill();
    c.restore();
  }
  var effect = GG.dr.keyFx('Which kind?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var VT = GG.VolcanoTypes = GG.dr.kit('volcanotypes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = VT.order, cardOf = VT.cardOf, kindOf = VT.kindOf;
  GG.pickTable(VT, {
    key: 'volcanotypes', pre: 'vt', per: PER_DAY, order: order, qs: QS, facts: GG.VOLCANO_TYPE_FACTS, next: 'nextCard',
    intro: 'Volcanoes come in different shapes. Shield volcanoes are broad and low, composite volcanoes are tall, steep cones, and cinder cones are small hills with a bowl on top.',
    q: 'Is it a shield volcano, a composite volcano or a cinder cone?',
    run: 'Watch the volcano\u2026', more: 'And a question about volcanoes:',
    at: 'the volcano board'
  });
  GG.tableBase(VT, { label: ['VOLCANOES', 'volcano board'], prompt: ['Tap to find out about kinds of volcano', 'Tap to look at today\u2019s volcano cards'], spot: [146, -1180, -300, 6, true, 2], key: 'volcanotypes', pre: 'vt', hint: 'Near here there is a volcano board. Is each one a shield volcano, a composite volcano or a cinder cone?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* three little volcanoes on a board on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#dce8f4'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#7a6a5e'; c.beginPath(); c.moveTo(-17, -17); c.quadraticCurveTo(-11, -26, -4, -17); c.fill();
      c.fillStyle = '#6e5e66'; c.beginPath(); c.moveTo(-6, -17); c.lineTo(1, -40); c.lineTo(3, -40); c.lineTo(10, -17); c.fill();
      c.fillStyle = '#4e4040'; c.beginPath(); c.moveTo(9, -17); c.lineTo(13, -24); c.lineTo(17, -17); c.fill();
      c.fillStyle = '#e8502a'; c.fillRect(1, -44, 2, 3);
    }], draw: ['vt-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
