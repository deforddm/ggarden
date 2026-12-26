/* Guin's Garden - v1.246: Bacteria, virus or fungus?

   A microscope board: on the left of the card, a picture of something
   that microbes do, like spots on the skin, chickenpox, the bumps on a
   pea plant's roots, athlete's foot or a mushroom on the lawn; on the
   right, a dark board with three little signs along the top, a rod-shaped
   bacterium, a spiky virus and a mushroom. Each day three cards come up,
   one at a time, out of twelve, and she says whether it is bacteria, a
   virus or a fungus. Then a microscope's round view opens on the board:
   bacteria drift by as gold balls, rods and spirals; little gold viruses
   gather on a big host cell; or gold fungus threads branch out and a
   mushroom pushes up.
   Every fact was checked (December 2026):
   - e-Bug (UK Health Security Agency), KS2 Introduction to Microbes,
     complete lesson plan: microbes are tiny living things too small to be
     seen with the naked eye, so we need a microscope to see them; they are
     found almost everywhere on Earth, and all over our skin, mouth, gut
     and hands; fungi are the largest of the three microbes and are
     multi-cellular; bacteria are smaller than fungi but larger than
     viruses; bacteria can be divided by shape into cocci (balls), bacilli
     (rods) and spirals; some bacteria are harmful and cause infection, and
     Staphylococcus (listed under bacteria) living on your skin can give
     you spots; viruses are even smaller than bacteria and can sometimes
     live inside bacteria, cannot survive by themselves and need a host
     cell; some viruses make us sick, and chickenpox and the flu are caused
     by viruses; some fungi are useful and some harmful; fungi can be found
     in the air, on plants and in water; mould is a type of fungus; some
     antibiotics are made by fungi, and Penicillium is used to make
     penicillin, which makes people better, but only from bacterial
     infections; the life cycle of a mushroom (under fungi).
   - NHS, Athlete's foot: athlete's foot is a common fungal infection that
     affects the feet.
   - NHS, Ringworm: ringworm is a common fungal infection; it is not caused
     by worms; the rash is usually ring-shaped.
   - OpenStax, Biology 2e, 22.5 Beneficial Prokaryotes: soil bacteria
     called rhizobia interact with legumes to form nodules, where nitrogen
     fixation happens, so the plant uses nitrogen from the air; peas and
     beans are legumes.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.microbes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,28,30,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5235;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bact', name: 'Bacteria', short: 'Bacteria', secret: 'Balls, rods or spirals' },
    { id: 'virus', name: 'Virus', short: 'Virus', secret: 'Needs a host cell' },
    { id: 'fungus', name: 'Fungus', short: 'Fungus', secret: 'The biggest microbe' }
  ];
  var CARDS = [
    { id: 'spots', k: 'bact', name: 'Spots on the skin', ask: 'A germ living on the skin that can give you spots.',
      says: 'Bacteria! Staphylococcus is a kind of bacteria, and if it lives on your skin it can give you spots.' },
    { id: 'shapes', k: 'bact', name: 'Balls, rods, spirals', ask: 'Tiny living things that come in three shapes: balls, rods and spirals.',
      says: 'Bacteria! Bacteria can be sorted by their shapes: balls, called cocci, rods, called bacilli, and spirals.' },
    { id: 'nodules', k: 'bact', name: 'Bumps on pea roots', ask: 'Soil microbes living in little bumps on the roots of peas and beans, giving the plant nitrogen from the air.',
      says: 'Bacteria! Soil bacteria called rhizobia live in nodules on the roots of peas and beans, and fix nitrogen from the air.' },
    { id: 'cured', k: 'bact', name: 'Cured by penicillin', ask: 'The only kind of germ that the medicine penicillin can make people better from.',
      says: 'Bacteria! Penicillin can make people better, but only from infections caused by bacteria.' },
    { id: 'pox', k: 'virus', name: 'Chickenpox', ask: 'The tiny germ that causes chickenpox.',
      says: 'Virus! Chickenpox is caused by a virus.' },
    { id: 'flu', k: 'virus', name: 'The flu', ask: 'The germ that gives people the flu.',
      says: 'Virus! The flu is caused by viruses.' },
    { id: 'host', k: 'virus', name: 'Needs a host cell', ask: 'A germ that cannot survive by itself and needs a host cell to live in.',
      says: 'Virus! Viruses cannot survive by themselves. They need a host cell.' },
    { id: 'inside', k: 'virus', name: 'The smallest microbe', ask: 'The smallest kind of microbe, so small that it can live inside bacteria.',
      says: 'Virus! Viruses are even smaller than bacteria, and some can live inside them.' },
    { id: 'foot', k: 'fungus', name: 'Athlete\u2019s foot', ask: 'An infection of the feet called athlete\u2019s foot.',
      says: 'Fungus! Athlete\u2019s foot is a common fungal infection that affects the feet.' },
    { id: 'ring', k: 'fungus', name: 'Ringworm', ask: 'A ring-shaped rash called ringworm, which is not a worm at all.',
      says: 'Fungus! Ringworm is a common fungal infection. It is not caused by worms.' },
    { id: 'mould', k: 'fungus', name: 'Penicillin mould', ask: 'The blue-green mould that people use to make the medicine penicillin.',
      says: 'Fungus! Mould is a kind of fungus, and some medicines that fight bacteria, like penicillin, are made by fungi.' },
    { id: 'mushroom', k: 'fungus', name: 'A mushroom', ask: 'A mushroom growing on the lawn.',
      says: 'Fungus! A mushroom is a fungus. Fungi are the largest of the three kinds of microbe, made of many cells.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'small', q: 'Which kind of microbe is the smallest?',
      opts: ['Viruses', 'Bacteria', 'Fungi'], right: 0,
      why: 'Viruses are even smaller than bacteria. Fungi are the largest of the three.' },
    { id: 'big', q: 'Which kind of microbe is the largest?',
      opts: ['Fungi', 'Viruses', 'Bacteria'], right: 0,
      why: 'Fungi are the largest of the three kinds of microbe, and are made of many cells.' },
    { id: 'host', q: 'What does a virus need to survive?',
      opts: ['A host cell', 'Sunlight', 'Soil'], right: 0,
      why: 'Viruses cannot survive by themselves. They need a host cell.' },
    { id: 'pen', q: 'Which infections can penicillin make people better from?',
      opts: ['Bacterial infections', 'Viral infections', 'Every infection'], right: 0,
      why: 'Penicillin can make people better, but only from infections caused by bacteria.' },
    { id: 'ring', q: 'What causes ringworm?',
      opts: ['A fungus', 'A tiny worm', 'A virus'], right: 0,
      why: 'Ringworm is a common fungal infection. It is not caused by worms.' },
    { id: 'shape', q: 'What shapes can bacteria be?',
      opts: ['Balls, rods and spirals', 'Only squares', 'Stars and hearts'], right: 0,
      why: 'Bacteria can be sorted by shape into balls (cocci), rods (bacilli) and spirals.' },
    { id: 'mush', q: 'Which of these is a fungus?',
      opts: ['A mushroom', 'A pea plant', 'A flu germ'], right: 0,
      why: 'A mushroom is a fungus. A pea is a plant, and the flu is caused by viruses.' },
    { id: 'see', q: 'What do we need to see microbes?',
      opts: ['A microscope', 'A magnet', 'A torch'], right: 0,
      why: 'Microbes are too small to see with our eyes alone, so we need a microscope.' }
  ];
  GG.MICROBE_FACTS = [
    'Microbes are living things too small to see with our eyes alone. We need a microscope to see them.',
    'Microbes are found almost everywhere on Earth, all over our skin and hands too.',
    'Fungi are the largest of the three kinds of microbe, and are made of many cells. Bacteria are smaller, and viruses are smaller still.',
    'Viruses cannot survive by themselves. They need a host cell, and some can even live inside bacteria.',
    'Chickenpox and the flu are caused by viruses.',
    'Bacteria can be sorted by shape: balls (cocci), rods (bacilli) and spirals.',
    'Some bacteria are harmful and cause infections. Others help: soil bacteria called rhizobia live in nodules on the roots of peas and beans and fix nitrogen from the air.',
    'Some medicines are made by fungi. Penicillin can make people better, but only from infections caused by bacteria.',
    'Athlete\u2019s foot and ringworm are common fungal infections. Ringworm is not caused by worms.',
    'Fungi can be found in the air, on plants and in water.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* the microbes, drawn the same in the pictures and on the board */
  function rod(c, x, y, l, w, a, col) { c.save(); c.translate(x, y); c.rotate(a || 0); c.fillStyle = col; c.beginPath(); c.arc(-l / 2 + w / 2, 0, w / 2, Math.PI / 2, Math.PI * 1.5); c.arc(l / 2 - w / 2, 0, w / 2, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fill(); c.restore(); }
  function balls(c, x, y, r, col) { c.fillStyle = col; [[0, 0], [2, 0], [1, 1.7], [-1, 1.7], [1, -1.7], [3, 1.7]].forEach(function (p) { circ(c, x + p[0] * r, y + p[1] * r, r * 0.95); }); }
  function spiral(c, x, y, l, a, col, w) { c.save(); c.translate(x, y); c.rotate(a || 0); nib(c, col, w || 4); c.beginPath(); for (var i = 0; i <= 24; i++) { var u = i / 24; c.lineTo(-l / 2 + u * l, Math.sin(u * TAU * 2) * l * 0.12); } c.stroke(); c.restore(); }
  function virus(c, x, y, r, col) {
    nib(c, col, Math.max(1.5, r / 4)); for (var i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * 1.5); }
    c.fillStyle = col; circ(c, x, y, r); for (i = 0; i < 8; i++) { var b = i * TAU / 8; circ(c, x + Math.cos(b) * r * 1.55, y + Math.sin(b) * r * 1.55, Math.max(1, r / 4)); }
  }
  function mushroom(c, x, y, h, col, cap) {
    rect(c, col, x - h * 0.12, y - h * 0.7, h * 0.24, h * 0.7);
    c.fillStyle = cap || col; c.beginPath(); c.arc(x, y - h * 0.68, h * 0.45, Math.PI, 0); c.closePath(); c.fill();
  }
  function face(c, x, y, r) {
    c.fillStyle = '#f2c8a0'; circ(c, x, y, r);
    c.fillStyle = '#6a4a2a'; c.beginPath(); c.arc(x, y - r * 0.15, r * 1.02, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#3a2a20'; circ(c, x - r * 0.35, y, r * 0.08); circ(c, x + r * 0.35, y, r * 0.08);
    nib(c, '#a8604a', 2.5); c.beginPath(); c.arc(x, y + r * 0.3, r * 0.25, 0.2, Math.PI - 0.2); c.stroke();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    rect(c, '#e8eef0', 18, 54, 184, 248);
    if (id === 'spots') {
      face(c, 90, 170, 62);
      c.fillStyle = '#e05a4a'; [[64, 196], [112, 200], [124, 184], [70, 214]].forEach(function (p) { circ(c, p[0], p[1], 4); });
      c.fillStyle = '#ffffff'; circ(c, 160, 106, 34); nib(c, '#5a6a70', 3); c.beginPath(); c.arc(160, 106, 34, 0, TAU); c.stroke();
      balls(c, 148, 100, 6, '#c8a020'); nib(c, '#5a6a70', 2); sline(c, 134, 132, 120, 182);
    } else if (id === 'shapes') {
      c.fillStyle = '#d8e8ec'; circ(c, 110, 170, 88); nib(c, '#8aa0a8', 3); c.beginPath(); c.arc(110, 170, 88, 0, TAU); c.stroke();
      balls(c, 66, 140, 8, '#c8a020'); rod(c, 140, 132, 40, 14, 0.4, '#c8a020'); rod(c, 150, 200, 40, 14, -0.3, '#c8a020'); spiral(c, 80, 214, 56, 0.2, '#c8a020', 5);
    } else if (id === 'nodules') {
      rect(c, '#a8d8f0', 18, 54, 184, 70); rect(c, '#8a6a44', 18, 124, 184, 178);
      nib(c, '#5aa03a', 5); sline(c, 110, 124, 110, 64); c.fillStyle = '#6ab84a'; ell(c, 92, 84, 16, 9); ell(c, 128, 96, 16, 9);
      nib(c, '#e8dcc0', 3); sline(c, 110, 124, 110, 240); sline(c, 110, 150, 70, 210); sline(c, 110, 160, 154, 220); sline(c, 110, 190, 84, 250); sline(c, 110, 200, 140, 260);
      c.fillStyle = '#e8a0a0'; [[86, 186], [72, 206], [134, 190], [150, 214], [96, 236], [130, 246], [110, 220]].forEach(function (p) { circ(c, p[0], p[1], 6); });
    } else if (id === 'cured') {
      rect(c, '#f4f4f4', 40, 110, 70, 120); rect(c, '#3a8ad0', 40, 110, 70, 26); rect(c, '#ffffff', 50, 150, 50, 50);
      rect(c, '#d0302a', 70, 156, 10, 38); rect(c, '#d0302a', 56, 170, 38, 10);
      rect(c, '#8a8e98', 48, 96, 54, 14);
      rod(c, 156, 130, 40, 14, 0.5, '#c8a020'); rod(c, 150, 200, 40, 14, -0.4, '#c8a020');
      nib(c, '#d0302a', 5); sline(c, 126, 104, 186, 226); sline(c, 186, 104, 126, 226);
    } else if (id === 'pox') {
      rect(c, '#c8d8f0', 18, 200, 184, 102); c.fillStyle = '#ffffff'; ell(c, 110, 210, 80, 24);
      face(c, 110, 150, 58);
      c.fillStyle = '#d8504a'; [[80, 130], [140, 128], [90, 170], [134, 172], [110, 120], [70, 160], [150, 156], [102, 186], [124, 140]].forEach(function (p) { circ(c, p[0], p[1], 4); });
    } else if (id === 'flu') {
      rect(c, '#8ac0e0', 40, 150, 120, 80); c.fillStyle = '#5a9ac8'; poly(c, [40, 150, 160, 150, 150, 140, 50, 140]);
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(84, 146); c.quadraticCurveTo(70, 110, 96, 96); c.quadraticCurveTo(118, 110, 116, 146); c.closePath(); c.fill();
      nib(c, '#c8ccd4', 1.5); c.beginPath(); c.moveTo(84, 146); c.quadraticCurveTo(70, 110, 96, 96); c.stroke();
      virus(c, 160, 90, 9, '#c8a020'); virus(c, 176, 120, 6, '#c8a020');
    } else if (id === 'host') {
      c.fillStyle = '#f0d8c8'; circ(c, 110, 170, 70); c.fillStyle = '#c8a0b8'; circ(c, 104, 166, 22);
      [[50, 120], [176, 150], [130, 238], [62, 222], [150, 98]].forEach(function (p) { virus(c, p[0], p[1], 9, '#c8a020'); });
    } else if (id === 'inside') {
      rod(c, 110, 170, 150, 64, -0.3, '#d8c070');
      c.fillStyle = '#b8902a'; [[80, 172], [116, 160], [146, 150], [100, 190]].forEach(function (p) { virus(c, p[0], p[1], 5, '#8a6a1a'); });
    } else if (id === 'foot') {
      c.fillStyle = '#f2c8a0'; c.beginPath(); c.moveTo(60, 280); c.quadraticCurveTo(40, 180, 70, 110); c.quadraticCurveTo(110, 80, 150, 110); c.quadraticCurveTo(170, 180, 150, 280); c.closePath(); c.fill();
      [[68, 104, 13], [94, 90, 11], [116, 88, 10], [136, 94, 9], [152, 106, 8]].forEach(function (t) { circ(c, t[0], t[1] - 8, t[2]); });
      c.fillStyle = 'rgba(220,90,80,0.55)'; ell(c, 104, 118, 30, 10);
    } else if (id === 'ring') {
      c.fillStyle = '#f2c8a0'; c.beginPath(); c.moveTo(18, 120); c.quadraticCurveTo(110, 100, 202, 130); c.lineTo(202, 230); c.quadraticCurveTo(110, 250, 18, 220); c.closePath(); c.fill();
      nib(c, '#d0605a', 7); c.beginPath(); c.arc(110, 172, 32, 0, TAU); c.stroke();
    } else if (id === 'mould') {
      c.fillStyle = '#d8e8ec'; circ(c, 110, 170, 86); nib(c, '#8aa0a8', 3); c.beginPath(); c.arc(110, 170, 86, 0, TAU); c.stroke();
      /* three round, fuzzy patches of blue-green mould, white at their edges */
      [[84, 140, 30], [140, 186, 26], [86, 214, 18]].forEach(function (m) {
        c.fillStyle = '#f4f8f4'; circ(c, m[0], m[1], m[2] + 6);
        c.fillStyle = '#4aa08a'; circ(c, m[0], m[1], m[2]);
        c.fillStyle = '#2a7a6a'; for (i = 0; i < 8; i++) circ(c, m[0] + Math.cos(i * 0.8) * m[2] * 0.5, m[1] + Math.sin(i * 0.8) * m[2] * 0.5, m[2] * 0.18);
      });
    } else {
      rect(c, '#a8d8f0', 18, 54, 184, 140); rect(c, '#6ab84a', 18, 194, 184, 108);
      mushroom(c, 80, 250, 90, '#f4ecdc', '#a8784a'); mushroom(c, 140, 260, 60, '#f4ecdc', '#a8784a');
    }
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, MY = 200, MR = 62, BG = '#182226';
  var IX = { bact: 252, virus: 308, fungus: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dee8';
    if (k === 'bact') rod(c, x, y, 28, 11, -0.4, col);
    else if (k === 'virus') virus(c, x, y, 7, col);
    else mushroom(c, x, y + 12, 26, col);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, MB, 'screen-microbes', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      nib(e2, '#3a4a50', 6); e2.beginPath(); e2.arc(MX, MY, MR + 3, 0, TAU); e2.stroke();
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    /* the microscope's round view */
    c.save(); c.beginPath(); c.arc(MX, MY, MR, 0, TAU); c.clip();
    c.globalAlpha = g; rect(c, '#24363c', MX - MR, MY - MR, MR * 2, MR * 2);
    if (k === 'bact') {
      var B = [[-30, -24, 0], [18, -30, 1], [-8, 8, 2], [30, 14, 1], [-34, 30, 0], [8, 38, 2]];
      for (i = 0; i < B.length; i++) {
        var bx = MX + B[i][0] + Math.sin(t * 0.8 + i) * 4, by = MY + B[i][1] + Math.cos(t * 0.7 + i * 2) * 3;
        if (B[i][2] === 0) balls(c, bx - 6, by - 4, 4, GOLD); else if (B[i][2] === 1) rod(c, bx, by, 26, 9, i + t * 0.3, GOLD); else spiral(c, bx, by, 30, i - t * 0.2, GOLD, 3);
      }
    } else if (k === 'virus') {
      c.fillStyle = '#d8c8c0'; circ(c, MX, MY + 8, 34); c.fillStyle = '#b89aa8'; circ(c, MX - 4, MY + 6, 11);
      for (i = 0; i < 6; i++) {
        var a = i * TAU / 6 + 0.3, h = ease(clamp(g * 1.4 - i * 0.07, 0, 1)), r = 34 + 8 + (1 - h) * 24;
        virus(c, MX + Math.cos(a) * r, MY + 8 + Math.sin(a) * r, 5, GOLD);
      }
    } else {
      /* threads branching up through the soil, then a mushroom */
      rect(c, '#4a3a2a', MX - MR, MY + 20, MR * 2, MR);
      nib(c, GOLD, 2); var p = g;
      for (i = 0; i < 7; i++) {
        var x0 = MX - 48 + i * 16, len = 30 * clamp(p * 1.5 - i * 0.05, 0, 1);
        sline(c, x0, MY + 60, x0 + (i % 2 ? 8 : -8) * len / 30, MY + 60 - len);
        sline(c, x0 + (i % 2 ? 4 : -4) * len / 30, MY + 60 - len / 2, x0 + (i % 2 ? -6 : 6) * len / 30, MY + 60 - len * 0.8);
      }
      var mh = 54 * ease(clamp((p - 0.4) / 0.6, 0, 1));
      if (mh > 2) mushroom(c, MX, MY + 22, mh, GOLD);
    }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { bact: 'balls, rods or spirals', virus: 'needs a host cell', fungus: 'the biggest microbe' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which microbe', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var MB = GG.Microbes = GG.dr.kit('microbes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = MB.order, cardOf = MB.cardOf, kindOf = MB.kindOf;
  GG.pickTable(MB, {
    key: 'microbes', pre: 'mc', per: PER_DAY, order: order, qs: QS, facts: GG.MICROBE_FACTS, next: 'nextCard',
    intro: 'Microbes are living things too small to see without a microscope. Fungi are the biggest of the three kinds, bacteria are smaller, and viruses are smallest of all. Some microbes help us, and some make us ill.',
    q: 'Is it bacteria, a virus or a fungus?',
    run: 'Look down the microscope\u2026', more: 'And a question about microbes:',
    at: 'the microscope board'
  });
  GG.tableBase(MB, { label: ['MICROBES', 'microscope board'], prompt: ['Tap to find out about the tiniest living things', 'Tap to look at today\u2019s microbe cards'], spot: [173, 300, -1180, 8, true, 2], key: 'microbes', pre: 'mc', hint: 'Near here there is a microscope board. Is each one bacteria, a virus or a fungus?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a dark board with a round microscope view, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#24363c'; c.beginPath(); c.arc(0, -31, 11, 0, Math.PI * 2); c.fill();
      c.fillStyle = GOLD; c.fillRect(-6, -34, 7, 3); c.beginPath(); c.arc(4, -27, 2.2, 0, Math.PI * 2); c.fill();
    }], draw: ['mc-stage', GG.dr.scene(MB, 'screen-microbes', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
