/* Guin's Garden - v1.262: Bark, sapwood or heartwood?

   A trunk board: on the left of the card, a picture of something about one
   layer of a tree trunk, like rain running off it, water rising to the
   leaves or the strong dead middle that holds the tree up; on the right, a
   dark board with a slice of trunk and three little signs along the top.
   Each day three cards come up, one at a time, out of twelve, and she says
   which layer it is about. Then the bark round the slice glows gold, the
   pale sapwood glows gold while drops of water rise beside it, or the
   heartwood in the middle glows gold, ring by ring.
   Every fact was checked (December 2026):
   - USDA Forest Service, "Anatomy of a tree": the outer bark is the tree's
     protection from the outside world, continually renewed from within;
     the inner bark (phloem) is the pipeline through which food passes to
     the rest of the tree, and lives for only a short time, then dies and
     turns to cork to become part of the protective outer bark; the cambium
     is the growing part of the trunk and every year makes new bark and new
     wood; sapwood is new wood, the tree's pipeline for water moving up to
     the leaves, and as newer rings form its cells lose their vitality and
     turn to heartwood; heartwood is the central, supporting pillar of the
     tree.
   - Arbor Day Foundation, "Anatomy of a tree": the outer bark helps keep
     out moisture in the rain and stops the tree losing moisture when the
     air is dry; although dead, heartwood will not decay or lose strength
     while the outer layers are intact; it is in many ways as strong as
     steel, and a vertical piece 12 inches long and 1 by 2 inches across
     can support a weight of twenty tons.
   - Iowa State University Extension, "Tree anatomy 101": the outer bark
     is dead phloem cells pushed outward and shed by the tree over time;
     the phloem carries sugars; sapwood is the living xylem, actively
     carrying water, and the number of living rings varies from one to 20
     depending on the species; heartwood is old xylem that is no longer
     living, which still gives strength and resists infection.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.trunklayers = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(34,26,18,0.82)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5715;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bark', name: 'Bark', short: 'Bark', secret: 'The outside layer' },
    { id: 'sap', name: 'Sapwood', short: 'Sapwood', secret: 'Carries water up' },
    { id: 'heart', name: 'Heartwood', short: 'Heartwood', secret: 'The middle wood' }
  ];
  var CARDS = [
    { id: 'shield', k: 'bark', name: 'Keeps the world out', ask: 'The outside layer that is the tree\u2019s protection from the outside world.',
      says: 'Bark! The outer bark is the tree\u2019s protection from the outside world.' },
    { id: 'rain', k: 'bark', name: 'Rain and dry air', ask: 'The layer that keeps out the rain, and stops the tree drying out when the air is dry.',
      says: 'Bark! The outer bark keeps out the rain, and stops the tree losing water when the air is dry.' },
    { id: 'sugar', k: 'bark', name: 'Sugars on the move', ask: 'The layer with a thin living part on its inside that carries sugars round the tree.',
      says: 'Bark! The inner bark carries sugars round the tree.' },
    { id: 'cork', k: 'bark', name: 'It turns to cork', ask: 'Its inside lives only a short time, then dies and turns to cork on the outside.',
      says: 'Bark! The inner bark lives only a short time, then dies and turns to cork, part of the outer bark.' },
    { id: 'up', k: 'sap', name: 'Water going up', ask: 'The tree\u2019s pipeline for water moving up to the leaves.',
      says: 'Sapwood! Sapwood is the tree\u2019s pipeline for water moving up to the leaves.' },
    { id: 'new', k: 'sap', name: 'The new wood', ask: 'The young wood of the newest rings, near the outside of the trunk.',
      says: 'Sapwood! Sapwood is the new wood, in the newest rings.' },
    { id: 'living', k: 'sap', name: 'One to 20 rings', ask: 'The living wood, from one to 20 rings thick, depending on the kind of tree.',
      says: 'Sapwood! Sapwood is the living wood, from one to 20 rings thick depending on the kind of tree.' },
    { id: 'ageing', k: 'sap', name: 'Slowly changing', ask: 'The wood whose cells slowly stop living as newer rings grow outside it.',
      says: 'Sapwood! As new rings grow, the older sapwood stops living and becomes heartwood.' },
    { id: 'pillar', k: 'heart', name: 'The middle pillar', ask: 'The central, supporting pillar of the tree.',
      says: 'Heartwood! Heartwood is the central, supporting pillar of the tree.' },
    { id: 'dead', k: 'heart', name: 'Dead but strong', ask: 'The wood that is dead, but does not rot or grow weaker while the layers round it are whole.',
      says: 'Heartwood! Although dead, heartwood does not decay or lose strength while the outer layers are whole.' },
    { id: 'steel', k: 'heart', name: 'As strong as steel', ask: 'The wood that is, in many ways, as strong as steel.',
      says: 'Heartwood! Heartwood is in many ways as strong as steel.' },
    { id: 'tons', k: 'heart', name: 'Twenty tons', ask: 'A piece of it 12 inches long and 1 inch by 2 inches across, standing on end, can hold up twenty tons.',
      says: 'Heartwood! A small upright piece of heartwood can support twenty tons.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'up', q: 'Which way does water travel in the sapwood?',
      opts: ['Up to the leaves', 'Down to the roots', 'Round and round'], right: 0,
      why: 'Sapwood is the tree\u2019s pipeline for water moving up to the leaves.' },
    { id: 'cork', q: 'What does the inner bark turn into when it dies?',
      opts: ['Cork', 'Sapwood', 'Leaves'], right: 0,
      why: 'It turns to cork and becomes part of the outer bark.' },
    { id: 'cambium', q: 'Which layer is the growing part of the trunk, making new bark and new wood each year?',
      opts: ['The cambium', 'The heartwood', 'The outer bark'], right: 0,
      why: 'The cambium, between the bark and the wood.' },
    { id: 'alive', q: 'Is heartwood living or dead?',
      opts: ['Dead', 'Living', 'Half and half'], right: 0,
      why: 'It is dead, but it does not decay or lose strength while the outer layers are whole.' },
    { id: 'keeps', q: 'What does the outer bark keep out?',
      opts: ['The rain', 'The sunlight', 'The air'], right: 0,
      why: 'It keeps out the rain, and stops the tree drying out when the air is dry.' },
    { id: 'sugars', q: 'What does the inner bark carry round the tree?',
      opts: ['Sugars', 'Stones', 'Sand'], right: 0,
      why: 'Sugars, to the rest of the tree.' },
    { id: 'steel', q: 'How strong is heartwood, in many ways?',
      opts: ['As strong as steel', 'As weak as paper', 'As soft as wool'], right: 0,
      why: 'In many ways as strong as steel.' },
    { id: 'rings', q: 'How thick can the sapwood be?',
      opts: ['One to 20 rings', 'Always one ring', 'Half the tree'], right: 0,
      why: 'From one to 20 rings, depending on the kind of tree.' }
  ];
  GG.TRUNK_LAYER_FACTS = [
    'A tree trunk grows in layers. From the outside in: the outer bark, the inner bark, a growing layer called the cambium, the sapwood and the heartwood.',
    'The outer bark is the tree\u2019s protection from the outside world. It keeps out the rain, and stops the tree losing water when the air is dry.',
    'The outer bark is made of dead cells that are pushed outward and slowly shed by the tree.',
    'The inner bark carries sugars round the tree. It lives only a short time, then dies and turns to cork, becoming part of the outer bark.',
    'The cambium is the growing part of the trunk. Every year it makes new bark on its outside and new wood on its inside.',
    'Sapwood is new wood, the tree\u2019s pipeline for water moving up to the leaves. It can be from one to 20 rings thick, depending on the kind of tree.',
    'As newer rings grow, the older sapwood slowly stops living and becomes heartwood.',
    'Heartwood is the central, supporting pillar of the tree. Although dead, it does not decay or lose strength while the outer layers are whole.',
    'Heartwood is in many ways as strong as steel: an upright piece 12 inches long and 1 inch by 2 inches across can support twenty tons.',
    'Heartwood also helps the tree to resist infection.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', INK = '#2a1e12';
  var BARK = '#5a3e26', BARK2 = '#7a5838', INNER = '#c09060', SAP = '#f0dca8', HEART = '#a8643a', SKY = '#bcdcf0';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* a slice of trunk: bark, inner bark, sapwood with its rings, heartwood with its rings; hl lights one layer gold */
  function slice(c, x, y, r, hl) {
    c.fillStyle = hl === 'bark' ? GOLD : BARK; circ(c, x, y, r);
    c.fillStyle = INNER; circ(c, x, y, r * 0.86);
    c.fillStyle = hl === 'sap' ? '#ffe680' : SAP; circ(c, x, y, r * 0.8);
    c.fillStyle = hl === 'heart' ? '#f0b030' : HEART; circ(c, x, y, r * 0.48);
    nib(c, 'rgba(90,60,30,0.45)', 1.5);
    [0.7, 0.6, 0.38, 0.27, 0.16].forEach(function (k) { c.beginPath(); c.arc(x, y, r * k, 0, TAU); c.stroke(); });
  }
  /* an upright length of trunk, cut open down the middle to show its layers */
  function cutTrunk(c, x, top, bot, w, hl) {
    var h = bot - top;
    rect(c, hl === 'bark' ? GOLD : BARK, x - w / 2, top, w, h);
    rect(c, INNER, x - w * 0.43, top, w * 0.86, h);
    rect(c, hl === 'sap' ? '#ffe680' : SAP, x - w * 0.4, top, w * 0.8, h);
    rect(c, hl === 'heart' ? '#f0b030' : HEART, x - w * 0.24, top, w * 0.48, h);
  }
  function barkLines(c, x, top, bot, w) {
    nib(c, BARK2, 2);
    for (var i = 0; i < 6; i++) { var bx = x - w / 2 + 6 + i * (w - 12) / 5; c.beginPath(); c.moveTo(bx, top); c.quadraticCurveTo(bx + (i % 2 ? 5 : -5), (top + bot) / 2, bx, bot); c.stroke(); }
  }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), h = 4 + w * 2;
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * h, y1 + Math.sin(a) * h, x1 + Math.cos(a + 2.3) * h, y1 + Math.sin(a + 2.3) * h, x1 + Math.cos(a - 2.3) * h, y1 + Math.sin(a - 2.3) * h]);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    rect(c, SKY, 18, 54, 184, 248);
    rect(c, '#8ab86a', 18, 262, 184, 40);
    if (id === 'shield') {
      rect(c, BARK, 76, 54, 68, 216); barkLines(c, 110, 54, 270, 68);
      /* wind and a beetle bouncing off the bark */
      nib(c, WHITE, 2.5); arrow(c, 24, 110, 66, 116, WHITE, 2.5); arrow(c, 66, 140, 30, 154, WHITE, 2.5);
      c.fillStyle = '#2a2a2a'; ell(c, 172, 170, 10, 7); nib(c, '#2a2a2a', 1.5); sline(c, 164, 164, 158, 158); sline(c, 164, 176, 158, 182);
      arrow(c, 150, 186, 180, 206, '#2a2a2a', 2);
      words(c, 'protection', 110, 282, 16, INK);
    } else if (id === 'rain') {
      rect(c, BARK, 76, 54, 68, 216); barkLines(c, 110, 54, 270, 68);
      c.fillStyle = '#3a7ad0';
      for (var i = 0; i < 9; i++) { var rx = 30 + (i * 37) % 160, ry = 70 + (i * 53) % 150; if (rx > 70 && rx < 150) rx = rx < 110 ? 62 : 158; ell(c, rx, ry, 3, 6); }
      c.fillStyle = 'rgba(80,140,220,0.85)'; ell(c, 76, 200, 4, 8); ell(c, 144, 150, 4, 8);
      words(c, 'keeps rain out', 110, 282, 16, INK);
    } else if (id === 'sugar') {
      cutTrunk(c, 110, 54, 270, 110, null);
      /* gold specks of sugar moving down the thin inner bark */
      c.fillStyle = GOLD; for (var j = 0; j < 6; j++) { circ(c, 110 - 110 * 0.415, 76 + j * 32, 3.5); circ(c, 110 + 110 * 0.415, 92 + j * 32, 3.5); }
      arrow(c, 34, 120, 34, 170, WHITE, 2.5);
      words(c, 'sugars', 110, 282, 16, INK);
    } else if (id === 'cork') {
      rect(c, BARK, 30, 54, 60, 216); barkLines(c, 60, 54, 270, 60);
      /* a cork, like one from a bottle */
      c.fillStyle = '#c89a68'; poly(c, [124, 140, 176, 140, 170, 210, 130, 210]);
      c.fillStyle = 'rgba(90,60,30,0.5)'; circ(c, 140, 160, 2); circ(c, 158, 176, 2.5); circ(c, 146, 192, 2); circ(c, 162, 152, 2);
      c.fillStyle = '#b08458'; ell(c, 150, 140, 26, 7);
      words(c, 'cork', 150, 236, 16, INK);
    } else if (id === 'up') {
      /* leaves at the top of the trunk */
      cutTrunk(c, 110, 108, 270, 110, null);
      c.fillStyle = '#4e9a46'; ell(c, 68, 100, 42, 24); ell(c, 152, 100, 42, 24); ell(c, 110, 86, 50, 24);
      arrow(c, 110 - 110 * 0.32, 246, 110 - 110 * 0.32, 128, '#2a6ad0', 3.5); arrow(c, 110 + 110 * 0.32, 246, 110 + 110 * 0.32, 128, '#2a6ad0', 3.5);
      words(c, 'to the leaves', 110, 282, 16, INK);
    } else if (id === 'new' || id === 'living' || id === 'ageing') {
      slice(c, 110, 158, 82, null);
      if (id === 'new') { nib(c, GOLD, 4); c.beginPath(); c.arc(110, 158, 82 * 0.75, 0, TAU); c.stroke(); words(c, 'new wood', 110, 282, 16, INK); }
      else if (id === 'living') { words(c, '1 to 20 rings', 110, 282, 16, INK); nib(c, INK, 2); sline(c, 110 + 82 * 0.5, 158, 110 + 82 * 0.8, 158); sline(c, 110 + 82 * 0.5, 150, 110 + 82 * 0.5, 166); sline(c, 110 + 82 * 0.8, 150, 110 + 82 * 0.8, 166); }
      else { arrow(c, 110 + 82 * 0.66, 158 - 30, 110 + 82 * 0.32, 158 - 10, INK, 3); words(c, 'slowly changes', 110, 282, 16, INK); }
    } else if (id === 'pillar') {
      cutTrunk(c, 110, 54, 270, 110, null);
      nib(c, GOLD, 3); c.strokeRect(110 - 110 * 0.24, 58, 110 * 0.48, 208);
      words(c, 'the pillar', 110, 282, 16, INK);
    } else if (id === 'dead') {
      slice(c, 110, 158, 82, null);
      words(c, 'no rot', 110, 158, 16, WHITE);
      words(c, 'strong inside', 110, 282, 16, INK);
    } else if (id === 'steel') {
      /* a steel beam beside a block of the middle wood */
      rect(c, '#9aa4b0', 34, 100, 18, 140); rect(c, '#9aa4b0', 24, 100, 38, 12); rect(c, '#9aa4b0', 24, 228, 38, 12);
      rect(c, HEART, 120, 100, 56, 140); nib(c, 'rgba(60,30,10,0.4)', 1.5); for (var k = 0; k < 4; k++) sline(c, 128 + k * 13, 104, 128 + k * 13, 236);
      words(c, '=', 90, 170, 30, INK);
      words(c, 'steel', 43, 252, 15, INK); words(c, 'wood', 148, 252, 15, INK);
    } else {
      /* a small upright piece holding up a huge weight */
      rect(c, HEART, 98, 196, 24, 66);
      c.fillStyle = '#4a4e58'; poly(c, [56, 196, 164, 196, 150, 110, 70, 110]);
      words(c, '20 tons', 110, 156, 18, WHITE);
      words(c, 'a small piece', 110, 282, 16, INK);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, R = 62, BG = '#241c14';
  var IX = { bark: 252, sap: 308, heart: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#e0d8cc';
    if (k === 'bark') { nib(c, col, 5); c.beginPath(); c.arc(x, y, 10, 0, TAU); c.stroke(); return; }
    nib(c, col, 1.5); c.beginPath(); c.arc(x, y, 12, 0, TAU); c.stroke();
    if (k === 'sap') {
      /* a drop of water */
      c.fillStyle = col; c.beginPath(); c.moveTo(x, y - 8); c.quadraticCurveTo(x + 6, y, x + 5, y + 3); c.arc(x, y + 3, 5, 0, Math.PI); c.quadraticCurveTo(x - 6, y, x, y - 8); c.fill(); return;
    }
    c.fillStyle = col; circ(c, x, y, 7);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, TNT, 'screen-trunklayers', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1; slice(e2, CX, CY, R, null);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g * (0.7 + 0.3 * Math.sin(t * 4));
    if (k === 'bark') {
      /* the bark round the slice glows gold */
      nib(c, GOLD, R * 0.14); c.beginPath(); c.arc(CX, CY, R * 0.93, 0, TAU); c.stroke();
    } else if (k === 'sap') {
      /* the sapwood glows gold, and drops of water rise beside it */
      nib(c, '#ffe680', R * 0.3); c.beginPath(); c.arc(CX, CY, R * 0.64, 0, TAU); c.stroke();
      c.globalAlpha = g;
      for (i = 0; i < 3; i++) {
        var u = (t * 0.6 + i / 3) % 1, dy = CY + 50 - u * 100;
        c.fillStyle = 'rgba(90,160,240,' + (1 - Math.abs(u - 0.5) * 2) + ')'; ell(c, CX + R + 20, dy, 4, 6);
      }
    } else {
      /* the heartwood in the middle glows gold, ring by ring */
      var n = Math.min(4, Math.floor(t * 2) + 1);
      c.fillStyle = 'rgba(255,200,60,0.55)'; circ(c, CX, CY, R * 0.48);
      nib(c, GOLD, 2.5);
      [0.16, 0.27, 0.38, 0.48].slice(0, n).forEach(function (kk) { c.beginPath(); c.arc(CX, CY, R * kk, 0, TAU); c.stroke(); });
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#e4dccc'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { bark: 'the outside layer', sap: 'carries water up', heart: 'the strong middle' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which layer', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var TNT = GG.TrunkLayers = GG.dr.kit('trunklayers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = TNT.order, cardOf = TNT.cardOf, kindOf = TNT.kindOf;
  GG.pickTable(TNT, {
    key: 'trunklayers', pre: 'tn', per: PER_DAY, order: order, qs: QS, facts: GG.TRUNK_LAYER_FACTS, next: 'nextCard',
    intro: 'A tree trunk grows in layers. The bark is the outside layer, the sapwood carries water up to the leaves, and the heartwood is the strong, dead middle that holds the tree up.',
    q: 'Is it about the bark, the sapwood or the heartwood?',
    run: 'Watch the slice of trunk\u2026', more: 'And a question about tree trunks:',
    at: 'the trunk board'
  });
  GG.tableBase(TNT, { label: ['TRUNK', 'trunk board'], prompt: ['Tap to find out about the layers of a tree trunk', 'Tap to look at today\u2019s trunk cards'], spot: [189, 1180, 300, 10, true, 2], key: 'trunklayers', pre: 'tn', hint: 'Near here there is a trunk board. Is each card about the bark, the sapwood or the heartwood?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little slice of trunk on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = BARK; c.beginPath(); c.arc(0, -31, 11, 0, Math.PI * 2); c.fill();
      c.fillStyle = SAP; c.beginPath(); c.arc(0, -31, 8.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = HEART; c.beginPath(); c.arc(0, -31, 5, 0, Math.PI * 2); c.fill();
    }], draw: ['tn-stage', GG.dr.scene(TNT, 'screen-trunklayers', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
