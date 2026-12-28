/* Guin's Garden - v1.369: Ounce, pound, stone or ton?

   A weights board: on the left of the card, a picture about one of four
   old units for how heavy something is: the ounce (from the Latin for a
   twelfth part, oz from the Italian onza, sixteen to a pound), the pound
   (lb from the Latin libra, a name for money too, fourteen to a stone),
   the stone (named after stones used as weights, its size once changing
   with what was weighed, two to a quarter) or the ton (from the same word
   as the tun, a huge vessel, a British and an American size, twenty
   hundredweight); on the right, four little windows, where the card's
   one lights up in gold and its weight lands on a scale. Each day three
   cards come up, one at a time, out of twelve, and she says which it is.
   The measures boards have length units, body measures and the base units,
   but nothing on the old units of weight.
   Checked (December 2026):
   - The University of Nottingham, Manuscripts and Special Collections,
     "Weights": 16 drams make an ounce and 16 ounces a pound; lb comes
     from libra, the Latin for a pound, also the name of the money; 14
     pounds make a stone, 2 stones a quarter, 4 quarters a hundredweight
     and 20 hundredweight a ton of 2,240 pounds, sometimes called the long
     ton, while the American ton is 2,000 pounds.
   - The Saturday Evening Post, "In a Word: Give an Inch, Take an Ounce"
     (2021), and Merriam-Webster, "7 words based on units of measure":
     inch and ounce both come from the Latin uncia, a twelfth part.
   - Ask Dr. Universe, "Why is there a z in oz?" (2026): medieval Italian
     merchants called it the onza and shortened it to oz; the Roman pound
     was twelve ounces.
   - Wikipedia, "Stone (unit)": 14 pounds, about 6.35 kg; the name comes
     from stones used as weights; its size once varied with the goods and
     the place; the Weights and Measures Act 1985 removed it from the
     units allowed for trade in the UK.
   - Wikipedia, "Tun (unit)": a large vessel for liquids, a word related
     to ton; a full tun weighed about a long ton.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.weightunits = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(56,44,32,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8925;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'oun', name: 'Ounce', short: 'Ounce', secret: 'The smallest here' },
    { id: 'pou', name: 'Pound', short: 'Pound', secret: 'Sixteen ounces' },
    { id: 'sto', name: 'Stone', short: 'Stone', secret: 'Fourteen pounds' },
    { id: 'ton', name: 'Ton', short: 'Ton', secret: 'The biggest here' }
  ];
  var CARDS = [
    { id: 'twelfth', k: 'oun', name: 'A twelfth part', ask: 'Its name comes from the Latin uncia, which meant a twelfth part.',
      says: 'Ounce! The word inch comes from uncia too.' },
    { id: 'onza', k: 'oun', name: 'Italian traders', ask: 'Its short form, oz, comes from onza, the word Italian merchants used for it long ago.',
      says: 'Ounce! The old Roman pound was twelve of these.' },
    { id: 'sixteen', k: 'oun', name: 'Sixteen to a pound', ask: 'Sixteen of them make a pound.',
      says: 'Ounce! Sixteen drams make one of these.' },
    { id: 'libra', k: 'pou', name: 'The Latin libra', ask: 'Its short form, lb, comes from libra, the Latin word for it.',
      says: 'Pound! The Roman one was called the libra.' },
    { id: 'money', k: 'pou', name: 'Money too', ask: 'It shares its name with British money, and its Latin name was used for money too.',
      says: 'Pound! Sixteen ounces make one.' },
    { id: 'fourteen', k: 'pou', name: 'Fourteen in a stone', ask: 'Fourteen of them make a stone.',
      says: 'Pound! It is a little less than half a kilogram.' },
    { id: 'stones', k: 'sto', name: 'Stones as weights', ask: 'Its name comes from real stones that people once used as weights.',
      says: 'Stone! It is fourteen pounds, about 6.35 kilograms.' },
    { id: 'vary', k: 'sto', name: 'It used to vary', ask: 'Long ago, its size changed with what was being weighed, and with the place.',
      says: 'Stone! A law of 1985 stopped it being used to weigh goods for sale.' },
    { id: 'quarter', k: 'sto', name: 'Two make a quarter', ask: 'Two of them make a quarter, and four quarters make a hundredweight.',
      says: 'Stone! It is fourteen pounds.' },
    { id: 'tun', k: 'ton', name: 'A huge vessel', ask: 'Its name comes from the same word as the tun, a huge vessel for liquids.',
      says: 'Ton! A full tun weighed about this much.' },
    { id: 'twosizes', k: 'ton', name: 'Two sizes', ask: 'The British one is 2,240 pounds, but the American one is only 2,000.',
      says: 'Ton! The British one is sometimes called the long ton.' },
    { id: 'twenty', k: 'ton', name: 'Twenty hundredweight', ask: 'Twenty hundredweight make one of these.',
      says: 'Ton! It is the biggest of the four.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'oz16', q: 'How many ounces make a pound?',
      opts: ['Sixteen', 'Twelve', 'Ten'], right: 0,
      why: 'Sixteen ounces make a pound.' },
    { id: 'lb14', q: 'How many pounds make a stone?',
      opts: ['Fourteen', 'Twenty-one', 'Eight'], right: 0,
      why: 'Fourteen pounds make a stone, about 6.35 kilograms.' },
    { id: 'lbfrom', q: 'What does lb, the short form of pound, come from?',
      opts: ['The Latin word libra', 'A Greek word for heavy', 'The English word load'], right: 0,
      why: 'Lb comes from libra, the Latin word for a pound.' },
    { id: 'uncia', q: 'What did the Latin word uncia mean?',
      opts: ['A twelfth part', 'A heavy stone', 'A small coin'], right: 0,
      why: 'Uncia meant a twelfth part. It gave us both ounce and inch.' },
    { id: 'long', q: 'How many pounds are there in a British long ton?',
      opts: ['2,240', '2,000', '1,000'], right: 0,
      why: 'A British long ton is 2,240 pounds. The American ton is 2,000.' },
    { id: 'name', q: 'Where does the name stone come from?',
      opts: ['Stones once used as weights', 'Stepping stones in a river', 'Hailstones'], right: 0,
      why: 'The stone is named after real stones that people used as weights.' },
    { id: 'inch', q: 'Which word comes from uncia, just like ounce?',
      opts: ['Inch', 'Ink', 'Onion'], right: 0,
      why: 'Inch comes from uncia too, as a twelfth of a foot.' },
    { id: 'law', q: 'What did a law of 1985 stop the stone being used for?',
      opts: ['Weighing goods for sale', 'Building walls', 'Weighing letters'], right: 0,
      why: 'The Weights and Measures Act 1985 stopped the stone being used to weigh goods for sale.' }
  ];
  GG.WEIGHTUNITS_FACTS = [
    'Sixteen ounces make a pound, fourteen pounds make a stone, and 2,240 pounds make a British ton.',
    'The ounce takes its name from the Latin uncia, a twelfth part, and so does the inch.',
    'The short form of ounce, oz, comes from onza, the word medieval Italian merchants used.',
    'The short form of pound, lb, comes from libra, the Latin word for a pound.',
    'The old Roman pound was twelve ounces. Today\u2019s pound is sixteen.',
    'A stone is fourteen pounds, about 6.35 kilograms, and it is named after real stones once used as weights.',
    'Long ago, the size of a stone changed with what was being weighed and with the place.',
    'Two stones make a quarter, four quarters make a hundredweight, and twenty hundredweight make a ton.',
    'The British ton of 2,240 pounds is called the long ton. The American ton is 2,000 pounds.',
    'The ton takes its name from the tun, a huge vessel for liquids that weighed about a long ton when full.',
    'In 1985 a British law stopped the stone being used to weigh goods for sale.',
    'Sixteen drams make an ounce.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#382c20', BRASS = '#c8a040', IRON = '#5a5a62';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function word(c, txt, x, y, col, size) {
    c.font = '800 ' + (size || 16) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || '#5a4206'; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  /* a weight with a knob on top, w wide, standing at x,y */
  function weight(c, x, y, w, col) {
    c.fillStyle = col || BRASS;
    c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w * 0.38, y - w * 0.7); c.lineTo(x - w * 0.38, y - w * 0.7); c.closePath(); c.fill();
    circ(c, x, y - w * 0.82, w * 0.16);
  }
  function rock(c, x, y, r, col) { c.fillStyle = col || '#8a8a90'; ell(c, x, y - r * 0.6, r, r * 0.62); c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, x - r * 0.3, y - r * 0.85, r * 0.35, r * 0.16); }
  /* a balance: beam tipped by a, its pans' middles at x -/+ arm */
  function balance(c, x, y, arm, a) {
    nib(c, '#5a4a3a', 3); sline(c, x, y, x, y - 70); rect(c, '#5a4a3a', x - 20, y - 4, 40, 6);
    var lx = x - Math.cos(a) * arm, ly = y - 70 - Math.sin(a) * arm, rx = x + Math.cos(a) * arm, ry = y - 70 + Math.sin(a) * arm;
    sline(c, lx, ly, rx, ry);
    nib(c, '#5a4a3a', 1.2); sline(c, lx, ly, lx - 14, ly + 26); sline(c, lx, ly, lx + 14, ly + 26); sline(c, rx, ry, rx - 14, ry + 26); sline(c, rx, ry, rx + 14, ry + 26);
    c.fillStyle = '#8a7a5a'; ell(c, lx, ly + 27, 18, 3.5); ell(c, rx, ry + 27, 18, 3.5);
    return { lx: lx, ly: ly + 25, rx: rx, ry: ry + 25 };
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#f4ecdc', '#e4d8c0');
    if (id === 'twelfth') {
      /* a round thing cut into twelve, one part gold */
      for (i = 0; i < 12; i++) { c.fillStyle = i === 0 ? '#e8b830' : (i % 2 ? '#d8c8a8' : '#c8b898'); c.beginPath(); c.moveTo(110, 160); c.arc(110, 160, 66, -Math.PI / 2 + i * TAU / 12, -Math.PI / 2 + (i + 1) * TAU / 12); c.closePath(); c.fill(); }
      word(c, 'uncia', 110, 248);
      tag(c, 'a twelfth part', 110, 282);
    } else if (id === 'onza') {
      /* a merchant's scroll */
      c.fillStyle = '#f8f0d8'; rr(c, 40, 110, 140, 100, 6);
      c.fillStyle = '#d8c48e'; ell(c, 40, 160, 8, 50); ell(c, 180, 160, 8, 50);
      word(c, 'onza', 110, 140, '#5a4206', 22); word(c, 'oz', 110, 180, '#8a5a20', 22);
      tag(c, 'Italian traders', 110, 282);
    } else if (id === 'sixteen') {
      for (i = 0; i < 16; i++) weight(c, 40 + (i % 4) * 22, 118 + Math.floor(i / 4) * 30, 14);
      word(c, '=', 136, 160, INK, 22);
      weight(c, 170, 200, 40);
      tag(c, 'sixteen of them', 110, 282);
    } else if (id === 'libra') {
      word(c, 'libra', 110, 120, '#5a4206', 26);
      word(c, 'lb', 110, 170, '#8a5a20', 30);
      weight(c, 110, 248, 40, IRON);
      tag(c, 'from Latin', 110, 282);
    } else if (id === 'money') {
      /* a coin and a note */
      c.fillStyle = '#d8b440'; circ(c, 76, 150, 34); c.fillStyle = '#e8c860'; circ(c, 76, 150, 26);
      c.fillStyle = '#7ab87a'; rr(c, 118, 170, 76, 44, 4); c.fillStyle = '#9ad09a'; rr(c, 124, 176, 64, 32, 3);
      tag(c, 'British money', 110, 282);
    } else if (id === 'fourteen') {
      for (i = 0; i < 14; i++) weight(c, 36 + (i % 7) * 22, 140 + Math.floor(i / 7) * 34, 16, IRON);
      word(c, '=', 110, 196, INK, 22);
      rock(c, 110, 252, 30);
      tag(c, 'fourteen of them', 110, 282);
    } else if (id === 'stones') {
      var b = balance(c, 110, 262, 56, 0);
      rock(c, b.lx, b.ly, 14);
      weight(c, b.rx, b.ry, 22);
      tag(c, 'a weight from long ago', 110, 76);
    } else if (id === 'vary') {
      rock(c, 56, 200, 16); rock(c, 108, 200, 24); rock(c, 166, 200, 20);
      word(c, '?', 56, 150, INK, 26); word(c, '?', 108, 136, INK, 26); word(c, '?', 166, 144, INK, 26);
      tag(c, 'it used to change', 110, 282);
    } else if (id === 'quarter') {
      var q = balance(c, 110, 262, 56, 0);
      rock(c, q.lx - 7, q.ly, 9); rock(c, q.lx + 7, q.ly, 9);
      weight(c, q.rx, q.ry, 26, IRON);
      tag(c, 'two of them', 110, 76);
    } else if (id === 'tun') {
      /* a huge barrel, far bigger than a person */
      c.fillStyle = '#9a6a3a'; ell(c, 96, 170, 62, 84);
      nib(c, '#5a4a3a', 4); for (i = -1; i <= 1; i++) { c.beginPath(); c.ellipse(96, 170 + i * 50, 58 - Math.abs(i) * 8, 8, 0, 0, Math.PI); c.stroke(); }
      c.fillStyle = '#3a6ac8'; circ(c, 178, 228, 6); nib(c, '#3a6ac8', 5); sline(c, 178, 236, 178, 258);
      tag(c, 'a huge vessel', 110, 282);
    } else if (id === 'twosizes') {
      rect(c, '#6a6a72', 36, 120, 70, 110); rect(c, '#8a8a92', 124, 130, 62, 100);
      word(c, '2,240', 71, 175, '#ffffff', 18); word(c, '2,000', 155, 180, '#ffffff', 18);
      tag(c, 'two sizes', 110, 282);
    } else if (id === 'twenty') {
      for (i = 0; i < 20; i++) rect(c, IRON, 30 + (i % 5) * 16, 120 + Math.floor(i / 5) * 18, 12, 12);
      word(c, '=', 124, 156, INK, 22);
      rect(c, '#4a4a52', 140, 120, 50, 70);
      tag(c, 'twenty of them', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#382c20';
  var IX = { oun: 238, pou: 284, sto: 330, ton: 376 }, IY = 86;
  var WX = { oun: 222, pou: 310, sto: 222, ton: 310 }, WY = { oun: 140, pou: 140, sto: 206, ton: 206 }, WW = 84, WH = 62;
  /* how far round a scale's needle swings for each, from 0 to 1: the
     heavier, the further; and where its weight is as it lands, t seconds
     into each 3-second go */
  var SWING = { oun: 0.18, pou: 0.42, sto: 0.68, ton: 0.95 };
  function landing(k, t) {
    var tt = ((t % 3) + 3) % 3, drop = clamp(tt / 0.6, 0, 1), y = drop * drop, after = Math.max(0, tt - 0.6);
    var needle = drop < 1 ? 0 : SWING[k] * (1 - Math.exp(-after * 4) * Math.cos(after * 9));
    return { drop: y, needle: needle };
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#f4ecdc', '#e4d8c0');
    var L = lit ? landing(k, t) : { drop: 1, needle: SWING[k] };
    /* the scale: a dial and a pan on top */
    var cx = x + 42, cy = y + 44;
    c.fillStyle = '#c84040'; rr(c, cx - 20, cy - 10, 40, 26, 4);
    c.fillStyle = '#fbf8f0'; circ(c, cx, cy + 3, 9);
    var a = -Math.PI * 0.75 + L.needle * Math.PI * 1.5;
    nib(c, INK, 1.6); sline(c, cx, cy + 3, cx + Math.cos(a - Math.PI / 2) * 7, cy + 3 + Math.sin(a - Math.PI / 2) * 7);
    rect(c, '#8a8a90', cx - 22, cy - 13, 44, 3);
    var py = cy - 13, fy = y - 14 + (py - (y - 14)) * L.drop;
    if (k === 'oun') weight(c, cx, fy, 9);
    else if (k === 'pou') weight(c, cx, fy, 16, IRON);
    else if (k === 'sto') rock(c, cx, fy, 13);
    else { c.fillStyle = '#4a4a52'; c.fillRect(cx - 18, fy - 22, 36, 22); }
    c.restore();
  }
  var SAY = { oun: 'a little weight', pou: 'a bigger weight', sto: 'heavier still', ton: 'the heaviest' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-weightunits', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], 0, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t, true);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little weight for each, bigger and bigger */
  function sign(c, k, x, y) {
    c.fillStyle = '#f6f0e0'; circ(c, x, y, 15);
    if (k === 'oun') weight(c, x, y + 6, 9, INK);
    else if (k === 'pou') weight(c, x, y + 8, 16, INK);
    else if (k === 'sto') rock(c, x, y + 8, 10, INK);
    else { c.fillStyle = INK; c.fillRect(x - 9, y - 7, 18, 15); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which weight is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.WeightUnits = GG.dr.kit('weightunits', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.landing = landing;
  GG.pickTable(SET, {
    key: 'weightunits', pre: 'qr', per: PER_DAY, order: order, qs: QS, facts: GG.WEIGHTUNITS_FACTS, next: 'nextCard',
    intro: 'Here are four old units for how heavy something is.',
    q: 'Which weight is it?',
    run: 'Off to find out\u2026', more: 'And a question about the old weights:',
    at: 'the weights board'
  });
  GG.tableBase(SET, { label: ['OLD WEIGHTS', 'weights board'], prompt: ['Tap to look at four old units of weight', 'Tap to look at today\u2019s weights cards'], spot: [296, -1180, -300, 14, true, 2], key: 'weightunits', pre: 'qr', hint: 'Near here there is a weights board. Is each card about the ounce, the pound, the stone or the ton?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold weight on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#382c20'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.moveTo(-10, -22); c.lineTo(10, -22); c.lineTo(7, -38); c.lineTo(-7, -38); c.closePath(); c.fill();
      c.beginPath(); c.arc(0, -42, 3.4, 0, Math.PI * 2); c.fill();
    }], draw: ['qr-stage', GG.dr.scene(SET, 'screen-weightunits', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
