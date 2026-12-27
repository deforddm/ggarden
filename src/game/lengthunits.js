/* Guin's Garden - v1.288: mm, cm, m or km?

   A unit of length board: on the left of the card, a picture of something
   to measure, like a ladybird on a leaf, a new pencil, a big swimming pool
   or the long road to the Moon; on the right, a dark board with the four
   units of length in a ladder, from kilometres at the top down to
   millimetres. Each day three cards come up, one at a time, out of
   twelve, and she says which unit fits best: millimetres for very small
   things, centimetres for small things, metres for big things and
   kilometres for long distances. Then that unit's rung of the ladder
   lights up in gold, and the board says how it goes with the next one.
   It goes with the measuring board (v1.231), which asks whether it is a
   length, a mass or a volume, and the instrument board (v1.152), whose rain
   gauge counts in millimetres; neither asks which unit of length to use.
   Every fact was checked (December 2026):
   - NIST, "Metric (SI) Prefixes": kilo means thousand (10 to the 3),
     centi means hundredth (10 to the -2) and milli means thousandth (10
     to the -3).
   - Woodland Trust, "7-spot ladybird": usually about 6 to 8 mm in length,
     with seven black spots on bright red wing cases.
   - Met Office, "How we measure rainfall": a tipping-bucket gauge records
     an event each time a rainfall increment of 0.2 mm has been detected.
   - Bureau of Meteorology (Australia), "Observation of rainfall": the
     measuring cylinder can record up to 25 mm of rain; 1 cm of fresh snow
     is about 1 mm of water, for long-term estimates.
   - Woodland Trust, "English oak": growing up to 20 to 40 m tall.
   - Government of Western Australia (Sport and Recreation), "Sports
     dimensions guide: swimming": standard pools are either 50 m or 25 m in
     length.
   - World Athletics, "Marathon": the distance is 42.195 km, standardised
     in 1921.
   - NASA Science, "Moon facts": the Moon is an average of 384,400 km away.
   - Colorado State University Extension, GardenNotes #214, "Estimating
     Soil Texture": sand is 0.05 to 2.0 mm across (as on the soil jar,
     v1.81).
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.lengthunits = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, words = GG.dr.words;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6495;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'mm', name: 'Millimetres', short: 'mm', secret: 'Very small things' },
    { id: 'cm', name: 'Centimetres', short: 'cm', secret: 'Small things' },
    { id: 'm', name: 'Metres', short: 'm', secret: 'Big things' },
    { id: 'km', name: 'Kilometres', short: 'km', secret: 'Long distances' }
  ];
  var CARDS = [
    { id: 'ladybird', k: 'mm', name: 'Ladybird on a leaf', ask: 'How long a seven-spot ladybird is, from its head to the end of its red wing cases.',
      says: 'Millimetres! A seven-spot ladybird is usually about 6 to 8 millimetres long.' },
    { id: 'rain', k: 'mm', name: 'Rain in the gauge', ask: 'How much rain fell in a rain gauge in one day.',
      says: 'Millimetres! Rain is measured in millimetres, and an automatic rain gauge counts it 0.2 millimetres at a time.' },
    { id: 'sand', k: 'mm', name: 'A grain of sand', ask: 'How wide one grain of sand from the beach is.',
      says: 'Millimetres! A grain of sand is no more than about 2 millimetres across.' },
    { id: 'pencil', k: 'cm', name: 'A new pencil', ask: 'How long a new pencil is, from its point to its end.',
      says: 'Centimetres! A pencil is much longer than a few millimetres, but far shorter than a metre.' },
    { id: 'ruler', k: 'cm', name: 'A school ruler', ask: 'A ruler with the numbers 0 to 30 along its edge.',
      says: 'Centimetres! The numbers on a school ruler like this count centimetres, with 10 millimetres in each one.' },
    { id: 'snow', k: 'cm', name: 'Snow on the lawn', ask: 'How deep last night\u2019s fresh snow lies on the lawn.',
      says: 'Centimetres! About 1 centimetre of fresh snow melts down to about 1 millimetre of water.' },
    { id: 'pool', k: 'm', name: 'A swimming pool', ask: 'How long a big swimming pool is, from one end to the other.',
      says: 'Metres! Standard swimming pools are either 25 or 50 metres long.' },
    { id: 'oak', k: 'm', name: 'A tall oak', ask: 'How tall a big old oak tree in the park is.',
      says: 'Metres! An English oak can grow to between 20 and 40 metres tall.' },
    { id: 'fence', k: 'm', name: 'The garden fence', ask: 'How long the fence along one side of the garden is.',
      says: 'Metres! A garden is too big for centimetres, but far smaller than a kilometre.' },
    { id: 'marathon', k: 'km', name: 'A marathon race', ask: 'How far the runners go in a marathon race.',
      says: 'Kilometres! A marathon is 42.195 kilometres long, a distance fixed in 1921.' },
    { id: 'moon', k: 'km', name: 'Off to the Moon', ask: 'How far away the Moon is from the Earth.',
      says: 'Kilometres! The Moon is on average about 384,400 kilometres away.' },
    { id: 'town', k: 'km', name: 'Over the hills', ask: 'How far it is to drive to a town on the far side of the hills.',
      says: 'Kilometres! A kilometre is 1,000 metres, so long trips by road are measured in kilometres or miles.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'mmcm', q: 'How many millimetres make 1 centimetre?',
      opts: ['10', '100', '1,000'], right: 0,
      why: 'There are 10 millimetres in each centimetre, the smallest marks on a ruler.' },
    { id: 'cmm', q: 'How many centimetres make 1 metre?',
      opts: ['100', '10', '1,000'], right: 0,
      why: 'There are 100 centimetres in a metre, as centi means a hundredth.' },
    { id: 'mkm', q: 'How many metres make 1 kilometre?',
      opts: ['1,000', '100', '10'], right: 0,
      why: 'There are 1,000 metres in a kilometre, as kilo means a thousand.' },
    { id: 'kilo', q: 'What does kilo mean, as in kilometre?',
      opts: ['A thousand', 'A hundred', 'A thousandth'], right: 0,
      why: 'Kilo means a thousand, so a kilometre is 1,000 metres and a kilogram is 1,000 grams.' },
    { id: 'milli', q: 'What does milli mean, as in millimetre?',
      opts: ['A thousandth', 'A hundredth', 'A thousand'], right: 0,
      why: 'Milli means a thousandth, so a millimetre is a thousandth of a metre.' },
    { id: 'marathon', q: 'About how long is a marathon?',
      opts: ['42 kilometres', '42 metres', '4 kilometres'], right: 0,
      why: 'A marathon is 42.195 kilometres long, a distance fixed in 1921.' },
    { id: 'ladybird', q: 'About how long is a seven-spot ladybird?',
      opts: ['7 millimetres', '7 centimetres', '7 metres'], right: 0,
      why: 'A seven-spot ladybird is usually about 6 to 8 millimetres long.' },
    { id: 'moon', q: 'About how far away is the Moon?',
      opts: ['384,400 kilometres', '384 kilometres', '3,844 metres'], right: 0,
      why: 'The Moon is on average about 384,400 kilometres from the Earth.' }
  ];
  GG.LENGTH_UNIT_FACTS = [
    '10 millimetres make 1 centimetre, 100 centimetres make 1 metre, and 1,000 metres make 1 kilometre.',
    'Kilo means a thousand, centi means a hundredth and milli means a thousandth.',
    'A seven-spot ladybird is usually about 6 to 8 millimetres long.',
    'Rain is measured in millimetres. An automatic rain gauge counts it 0.2 millimetres at a time.',
    'About 1 centimetre of fresh snow melts down to about 1 millimetre of water.',
    'Standard swimming pools are either 25 or 50 metres long.',
    'An English oak can grow to between 20 and 40 metres tall.',
    'A marathon is 42.195 kilometres long. The distance was fixed in 1921.',
    'The Moon is on average about 384,400 kilometres from the Earth.'
  ];

  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function ladybird(c, x, y, s) {
    c.fillStyle = '#1a1a1a'; ell(c, x, y - 15 * s, 8 * s, 6 * s);
    c.fillStyle = '#ffffff'; circ(c, x - 4 * s, y - 17 * s, 1.6 * s); circ(c, x + 4 * s, y - 17 * s, 1.6 * s);
    c.fillStyle = '#d8281e'; ell(c, x, y + 2 * s, 14 * s, 16 * s);
    nib(c, '#1a1a1a', 1.5 * s); sline(c, x, y - 13 * s, x, y + 18 * s);
    c.fillStyle = '#1a1a1a'; circ(c, x, y - 9 * s, 3 * s);
    var S = [[-7, -3], [7, -3], [-8, 8], [8, 8], [-4, 13], [4, 13]];
    for (var i = 0; i < S.length; i++) circ(c, x + S[i][0] * s, y + S[i][1] * s, 2.6 * s);
  }
  function tree(c, x, y, h) {
    rect(c, '#6a4a2a', x - h * 0.05, y - h * 0.45, h * 0.1, h * 0.45);
    c.fillStyle = '#3a8a3a'; circ(c, x, y - h * 0.62, h * 0.3); circ(c, x - h * 0.2, y - h * 0.52, h * 0.22); circ(c, x + h * 0.2, y - h * 0.52, h * 0.22);
    c.fillStyle = '#4aa04a'; circ(c, x - h * 0.06, y - h * 0.72, h * 0.18);
  }
  function person(c, x, y, h, col) {
    c.fillStyle = col || '#3a5a9a'; c.beginPath(); c.moveTo(x - h * 0.16, y); c.lineTo(x + h * 0.16, y); c.lineTo(x + h * 0.1, y - h * 0.62); c.lineTo(x - h * 0.1, y - h * 0.62); c.closePath(); c.fill();
    c.fillStyle = '#e8b890'; circ(c, x, y - h * 0.78, h * 0.13);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, x, y, g;
    if (id === 'ladybird') {
      rect(c, '#dfeed0', 18, 54, 184, 248);
      c.fillStyle = '#5aaa3a'; c.beginPath(); c.moveTo(20, 280); c.quadraticCurveTo(60, 90, 196, 80); c.quadraticCurveTo(170, 250, 20, 280); c.fill();
      nib(c, '#3a8a2a', 3); c.beginPath(); c.moveTo(24, 276); c.quadraticCurveTo(110, 170, 190, 86); c.stroke();
      ladybird(c, 112, 166, 2.2);
    } else if (id === 'rain') {
      rect(c, '#cfd8e0', 18, 54, 184, 248);
      nib(c, 'rgba(80,110,150,0.5)', 2); for (i = 0; i < 16; i++) { x = 26 + (i * 47) % 170; y = 60 + (i * 31) % 80; sline(c, x, y, x - 4, y + 12); }
      rect(c, '#6a9a4a', 18, 262, 184, 40);
      c.fillStyle = '#c8ccd4'; c.beginPath(); c.moveTo(66, 140); c.lineTo(154, 140); c.lineTo(126, 176); c.lineTo(94, 176); c.closePath(); c.fill();
      nib(c, '#6a7080', 2.5); c.stroke();
      rect(c, 'rgba(230,240,250,0.85)', 92, 176, 36, 96); nib(c, '#6a7080', 2.5); c.strokeRect(92, 176, 36, 96);
      rect(c, 'rgba(70,150,220,0.75)', 94, 236, 32, 34);
      nib(c, '#2a3a5a', 2); for (i = 0; i < 6; i++) sline(c, 92, 266 - i * 14, 102, 266 - i * 14);
    } else if (id === 'sand') {
      rect(c, '#9ad0f0', 18, 54, 184, 90);
      rect(c, '#2a7ab8', 18, 120, 184, 30);
      rect(c, '#ecd8a0', 18, 150, 184, 152);
      c.fillStyle = '#ffffff'; circ(c, 110, 214, 62);
      c.save(); c.beginPath(); c.arc(110, 214, 58, 0, TAU); c.clip();
      rect(c, '#f4e8c8', 50, 154, 120, 120);
      var SG = ['#e0c080', '#c8a060', '#f0d8a0', '#b89060', '#d8b878'];
      for (i = 0; i < 70; i++) { c.fillStyle = SG[i % 5]; ell(c, 54 + (i * 37) % 112, 160 + (i * 23) % 108, 4 + i % 3, 3 + i % 2, i); }
      c.restore();
      nib(c, '#5a4a3a', 7); c.beginPath(); c.arc(110, 214, 62, 0, TAU); c.stroke();
      nib(c, '#5a4a3a', 9); sline(c, 156, 258, 190, 292);
    } else if (id === 'pencil') {
      rect(c, '#efe8da', 18, 54, 184, 248);
      c.save(); c.translate(110, 178); c.rotate(-0.5);
      rect(c, '#f4c43a', -70, -9, 120, 18); rect(c, '#e0a82a', -70, 3, 120, 6);
      rect(c, '#c8c8d0', 50, -9, 10, 18); rect(c, '#f49ab0', 60, -9, 14, 18);
      c.fillStyle = '#f0d8b0'; c.beginPath(); c.moveTo(-70, -9); c.lineTo(-92, 0); c.lineTo(-70, 9); c.closePath(); c.fill();
      c.fillStyle = '#3a3a3a'; c.beginPath(); c.moveTo(-84, -3); c.lineTo(-92, 0); c.lineTo(-84, 3); c.closePath(); c.fill();
      c.restore();
    } else if (id === 'ruler') {
      rect(c, '#e8eef2', 18, 54, 184, 248);
      c.save(); c.translate(110, 178); c.rotate(-1.15);
      rect(c, '#f8f0c8', -130, -22, 260, 44); nib(c, '#a8964a', 2); c.strokeRect(-130, -22, 260, 44);
      nib(c, '#3a3a2a', 1.5);
      for (i = 0; i <= 60; i++) { x = -120 + i * 4; sline(c, x, -22, x, -22 + (i % 10 === 0 ? 16 : i % 2 ? 6 : 10)); }
      for (i = 0; i <= 3; i++) words(c, String(i * 10), -120 + i * 80, 8, 16, '#3a3a2a');
      c.restore();
    } else if (id === 'snow') {
      rect(c, '#c4d4e4', 18, 54, 184, 248);
      rect(c, '#e8eef6', 18, 196, 184, 106);
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(18, 196); for (i = 0; i <= 8; i++) c.quadraticCurveTo(18 + i * 23 + 11, 188 - (i % 2) * 6, 18 + (i + 1) * 23, 196); c.lineTo(202, 210); c.lineTo(18, 210); c.closePath(); c.fill();
      tree(c, 58, 196, 110);
      c.fillStyle = '#ffffff'; ell(c, 58, 128, 34, 10); ell(c, 50, 104, 24, 8);
      c.fillStyle = '#ffffff'; for (i = 0; i < 18; i++) circ(c, 24 + (i * 41) % 176, 62 + (i * 29) % 120, 2.5);
      nib(c, '#5a6a7a', 2); sline(c, 150, 210, 150, 172); c.fillStyle = '#d84a3a'; c.beginPath(); c.moveTo(150, 172); c.lineTo(172, 180); c.lineTo(150, 188); c.closePath(); c.fill();
    } else if (id === 'pool') {
      rect(c, '#e8e0d0', 18, 54, 184, 248);
      rect(c, '#4aa8e0', 44, 66, 132, 224);
      nib(c, '#ffffff', 2); for (i = 1; i < 5; i++) { x = 44 + i * 26.4; c.setLineDash([6, 5]); sline(c, x, 70, x, 286); } c.setLineDash([]);
      nib(c, '#1a4a7a', 3); for (i = 0; i < 5; i++) { x = 57 + i * 26.4; sline(c, x, 80, x, 96); sline(c, x, 260, x, 276); }
      person(c, 84, 200, 18, '#d84a3a');
    } else if (id === 'oak') {
      g = c.createLinearGradient(0, 54, 0, 250); g.addColorStop(0, '#8ac8ee'); g.addColorStop(1, '#d8eefa'); c.fillStyle = g; c.fillRect(18, 54, 184, 248);
      rect(c, '#6aaa4a', 18, 262, 184, 40);
      tree(c, 100, 266, 200);
      person(c, 170, 266, 26, '#3a5a9a');
    } else if (id === 'fence') {
      rect(c, '#bfe2f4', 18, 54, 184, 248);
      rect(c, '#7ac25a', 18, 190, 184, 112);
      for (i = 0; i < 9; i++) { x = 22 + i * 22; rect(c, '#b88a5a', x, 140, 16, 70); c.fillStyle = '#b88a5a'; c.beginPath(); c.moveTo(x, 140); c.lineTo(x + 8, 130); c.lineTo(x + 16, 140); c.fill(); }
      rect(c, '#9a6a3a', 18, 156, 184, 8); rect(c, '#9a6a3a', 18, 188, 184, 8);
      c.fillStyle = '#f49ac0'; for (i = 0; i < 6; i++) circ(c, 30 + i * 30, 224 + (i % 2) * 14, 5);
    } else if (id === 'marathon') {
      rect(c, '#bfe2f4', 18, 54, 184, 248);
      c.fillStyle = '#8a8e96'; c.beginPath(); c.moveTo(90, 120); c.lineTo(130, 120); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      nib(c, '#ffffff', 3); c.setLineDash([10, 10]); sline(c, 110, 124, 110, 300); c.setLineDash([]);
      rect(c, '#6aaa4a', 18, 110, 184, 12);
      person(c, 80, 260, 50, '#d84a3a'); person(c, 136, 230, 40, '#3a6ac8'); person(c, 104, 196, 30, '#f4b42a');
    } else if (id === 'moon') {
      rect(c, '#0e1428', 18, 54, 184, 248);
      c.fillStyle = '#ffffff'; for (i = 0; i < 20; i++) circ(c, 22 + (i * 53) % 176, 58 + (i * 37) % 240, 1.3);
      c.fillStyle = '#2a7ad8'; circ(c, 60, 240, 34); c.fillStyle = '#4ab04a'; ell(c, 52, 232, 14, 10, 0.4); ell(c, 72, 252, 9, 6);
      c.fillStyle = '#d8d8d0'; circ(c, 162, 92, 18); c.fillStyle = '#b8b8b0'; circ(c, 156, 88, 4); circ(c, 168, 98, 3);
      nib(c, '#ffd84a', 2); c.setLineDash([6, 6]); sline(c, 84, 216, 148, 106); c.setLineDash([]);
    } else if (id === 'town') {
      rect(c, '#bfe2f4', 18, 54, 184, 248);
      c.fillStyle = '#7ab85a'; c.beginPath(); c.moveTo(18, 170); c.quadraticCurveTo(80, 110, 140, 160); c.quadraticCurveTo(170, 130, 202, 150); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = '#d8d0c0'; for (i = 0; i < 4; i++) { rect(c, '#e8dcc8', 150 + i * 11, 132 - (i % 2) * 6, 10, 18); }
      nib(c, '#8a8e96', 10); c.beginPath(); c.moveTo(30, 300); c.quadraticCurveTo(150, 260, 80, 210); c.quadraticCurveTo(30, 175, 156, 152); c.stroke();
      c.fillStyle = '#d84a3a'; c.save(); c.translate(70, 278); c.rotate(-0.3); c.fillRect(-12, -6, 24, 12); c.restore();
    }
    c.restore();
  }

  /* ---------- the board on the right: the ladder of units ---------- */
  var BG = '#16202c';
  var IX = { mm: 238, cm: 284, m: 330, km: 376 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136;
  var ROWS = ['km', 'm', 'cm', 'mm'], RY = { km: 154, m: 186, cm: 218, mm: 250 };
  var BARW = { km: 120, m: 84, cm: 48, mm: 16 };
  function sign(c, k, x, y) {
    c.fillStyle = '#0a1018'; circ(c, x, y, 15);
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#e8ecf8';
    c.fillText(k, x, y + 1);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-lengthunits', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#202c3c'; e2.fillRect(SX, SY, SW, SH);
      ROWS.forEach(function (r) {
        e2.fillStyle = '#34445e'; e2.fillRect(262, RY[r] - 9, BARW[r], 18);
        e2.font = '800 15px Nunito, sans-serif'; e2.textAlign = 'center'; e2.textBaseline = 'middle'; e2.fillStyle = '#9aa8c4'; e2.fillText(r, 240, RY[r] + 1);
      });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    c.fillStyle = GOLD; c.fillRect(262, RY[k] - 9, BARW[k] * g, 18);
    c.globalAlpha = g; nib(c, GOLD, 2.5); c.beginPath(); c.arc(240, RY[k] + 1, 13, 0, TAU); c.stroke();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { mm: '10 mm make 1 cm', cm: '100 cm make 1 m', m: '1,000 m make 1 km', km: '1 km is 1,000 m' };

  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which unit?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.LengthUnits = GG.dr.kit('lengthunits', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'lengthunits', pre: 'lu', per: PER_DAY, order: order, qs: QS, facts: GG.LENGTH_UNIT_FACTS, next: 'nextCard',
    intro: 'Lengths come in four everyday units: millimetres for very small things, centimetres for small things, metres for big things and kilometres for long distances.',
    q: 'Which unit fits best?',
    run: 'Watch the ladder of units\u2026', more: 'And a question about units of length:',
    at: 'the unit of length board'
  });
  GG.tableBase(SET, { label: ['UNITS', 'unit of length board'], prompt: ['Tap to pick the best unit', 'Tap to look at today\u2019s unit cards'], spot: [215, 300, -1180, 13, true, 2], key: 'lengthunits', pre: 'lu', hint: 'Near here there is a unit of length board. Is each thing best measured in millimetres, centimetres, metres or kilometres?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a gold ladder of bars.
       Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#16202c'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.fillRect(-13, -42, 26, 4); c.fillRect(-13, -35, 18, 4); c.fillRect(-13, -28, 10, 4); c.fillRect(-13, -21, 4, 4);
    }], draw: ['lu-stage', GG.dr.scene(SET, 'screen-lengthunits', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
