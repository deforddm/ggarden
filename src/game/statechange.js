/* Guin's Garden - v1.159: Which change of state?

   A little table with a chart of the three states of matter on it: solid,
   liquid and gas, with an arrow each way between them. Each day three
   cards come up, one at a time, out of twelve: candle wax, a snowman in
   the sun, a pond freezing over, wet washing on a line, a steamy mirror.
   She says which change of state it is: melting, freezing, evaporating or
   condensing. Then the chart at the side lights up that arrow.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Everyday examples of changing
     state: solids and liquids": changing state is when a material moves
     from one state of matter to another; melting is a change from solid to
     liquid, and freezing from liquid to solid; melting goes with heating,
     freezing with cooling; candle wax changes from solid to liquid; liquid
     lava changing to solid rock; water changes from solid to liquid at
     0 degrees C; a liquid can flow, has a fixed volume and takes the shape
     of the bottom of its container; a gas has no fixed volume.
   - Oak, KS2 science, "Everyday examples of evaporation and condensation":
     evaporation is a change of state from liquid to gas, condensation from
     gas to liquid; puddles getting smaller and drying up, wet washing
     drying on a line and the water level of ponds going down are
     evaporation; foggy mirrors, windows and glasses, and droplets of water
     on a cold bathroom wall, are condensation: droplets of liquid water
     form when warm air with water vapour in it touches cold glass; heating
     changes a liquid to a gas, cooling a gas to a liquid.
   - Oak, KS2 science, "Changing state: liquid to gas": water in the gas
     state is called water vapour; it is invisible, can flow and fills its
     container; do not say evaporated water has disappeared, as it is
     still there as water vapour; liquids and gases can flow; different
     materials have different melting points.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.statechange = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> 'melt',
   'freeze', 'evap' or 'cond'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var ell = GG.dr.ell0, clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the day and night board */
  var WAIT = 2625;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var KINDS = [
    { id: 'melt', name: 'Melting', secret: 'Solid to liquid, by heating' },
    { id: 'freeze', name: 'Freezing', secret: 'Liquid to solid, by cooling' },
    { id: 'evap', name: 'Evaporating', secret: 'Liquid to gas' },
    { id: 'cond', name: 'Condensing', secret: 'Gas to liquid, by cooling' }
  ];
  var CARDS = [
    { id: 'candle', k: 'melt', name: 'The candle', ask: 'A lit candle, with the hard wax round its wick turning soft and runny.',
      says: 'Melting! Melting is a solid turning into a liquid. The heat of the flame melts the candle wax.' },
    { id: 'snowman', k: 'melt', name: 'The snowman', ask: 'A snowman on a warm, sunny day, slowly shrinking into a puddle.',
      says: 'Melting! The snow is solid water. Above 0\u00b0C it melts into liquid water.' },
    { id: 'drip', k: 'melt', name: 'Drip, drip', ask: 'Icicles on a roof in the morning sun, getting shorter as they drip.',
      says: 'Melting! The sun warms the solid ice, and it melts into drops of liquid water.' },
    { id: 'lava', k: 'freeze', name: 'Lava to rock', ask: 'Red-hot runny lava cooling down and turning into hard, dark rock.',
      says: 'Freezing! Freezing is a liquid turning into a solid as it cools, and lava cooling into rock is one.' },
    { id: 'pond', k: 'freeze', name: 'The pond', ask: 'A pond on a very cold night, its water turning into a sheet of ice.',
      says: 'Freezing! Below 0\u00b0C, liquid water cools and freezes into solid ice.' },
    { id: 'icicles', k: 'freeze', name: 'Icicles growing', ask: 'Water dripping off a roof on a freezing night, the icicles getting longer drop by drop.',
      says: 'Freezing! Each drop of liquid water cools and freezes onto the icicle as solid ice.' },
    { id: 'washing', k: 'evap', name: 'The washing line', ask: 'Wet washing hanging on a line in the sunshine and breeze, slowly drying.',
      says: 'Evaporating! The liquid water in the clothes turns into water vapour, a gas, and goes into the air.' },
    { id: 'puddle', k: 'evap', name: 'The puddle', ask: 'A puddle on the playground after the rain, getting smaller and smaller in the sun.',
      says: 'Evaporating! The water has not disappeared: it is in the air, as invisible water vapour.' },
    { id: 'pondlow', k: 'evap', name: 'The sinking pond', ask: 'A pond in a long, hot summer, its water level slowly going down.',
      says: 'Evaporating! Water from the pond turns into water vapour and goes into the air.' },
    { id: 'mirror', k: 'cond', name: 'The steamy mirror', ask: 'A bathroom mirror going foggy while a hot bath runs.',
      says: 'Condensing! Warm air with water vapour in it touches the cold glass, and tiny droplets of liquid water form.' },
    { id: 'wall', k: 'cond', name: 'The bathroom wall', ask: 'Droplets of water appearing on a cold bathroom wall and trickling down.',
      says: 'Condensing! The water vapour in the warm air cools on the cold wall and turns back into liquid water.' },
    { id: 'glasses', k: 'cond', name: 'The glasses', ask: 'A pair of glasses going foggy when someone comes in from the cold into a warm room.',
      says: 'Condensing! The warm air\u2019s water vapour touches the cold lenses and turns into tiny droplets.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'zero', q: 'At what temperature does ice melt into liquid water?',
      opts: ['0\u00b0C', '100\u00b0C', '37\u00b0C'], right: 0,
      why: 'Water changes from solid to liquid at 0\u00b0C.' },
    { id: 'heat', q: 'What makes a solid melt?',
      opts: ['Heating it', 'Cooling it', 'Shaking it hard'], right: 0,
      why: 'Heating makes a solid melt into a liquid. Cooling makes a liquid freeze into a solid.' },
    { id: 'vapour', q: 'What is water called when it is a gas?',
      opts: ['Water vapour', 'Ice', 'Rain'], right: 0,
      why: 'Water in the gas state is called water vapour. You cannot see it.' },
    { id: 'gone', q: 'A puddle dries up in the sun. Where has its water gone?',
      opts: ['Into the air, as water vapour', 'It has vanished and is gone for ever', 'It has all turned into ice'], right: 0,
      why: 'It is still there, in the air, as invisible water vapour.' },
    { id: 'mirror', q: 'Why does a bathroom mirror steam up?',
      opts: ['Warm, damp air touches the cold glass', 'The mirror is melting', 'The glass is getting wet from inside'], right: 0,
      why: 'Water vapour in the warm air touches the cold glass, and tiny droplets of liquid water form.' },
    { id: 'lava', q: 'Hot liquid lava cools and turns into solid rock. Which change of state is that?',
      opts: ['Freezing (liquid to solid)', 'Melting (solid to liquid)', 'Evaporating (liquid to gas)'], right: 0,
      why: 'Liquid turning into solid is freezing, even when it is red-hot lava.' },
    { id: 'flow', q: 'Which states of matter can flow?',
      opts: ['Liquids and gases', 'Only solids', 'Solids, liquids and gases'], right: 0,
      why: 'Liquids and gases can flow. A solid keeps its shape.' },
    { id: 'points', q: 'Do all materials melt at the same temperature?',
      opts: ['No: each melts at its own temperature', 'Yes: everything melts at 0\u00b0C', 'Yes: everything melts at 100\u00b0C'], right: 0,
      why: 'Different materials have different melting points. Ice melts at 0\u00b0C, and other materials each melt at their own temperature.' }
  ];

  GG.STATECHANGE_FACTS = [
    'Changing state is when a material changes from one state of matter to another: solid, liquid or gas.',
    'Melting is a solid turning into a liquid, like candle wax near a flame. Heating makes things melt.',
    'Freezing is a liquid turning into a solid. Cooling makes things freeze, and red-hot lava cools into solid rock.',
    'Water melts and freezes at 0\u00b0C. Different materials melt at different temperatures.',
    'Evaporating is a liquid turning into a gas. Wet washing dries and puddles shrink as their water evaporates.',
    'Water as a gas is called water vapour. It is invisible, but it is still there in the air.',
    'Condensing is a gas turning into a liquid as it cools.',
    'Mirrors, windows and glasses steam up when warm air with water vapour in it touches the cold glass, and droplets of water form.'
  ];

  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function mix(a, b, f) { var p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), r = function (s) { return Math.round(((p >> s) & 255) + (((q >> s) & 255) - ((p >> s) & 255)) * f); }; return 'rgb(' + r(16) + ',' + r(8) + ',' + r(0) + ')'; }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('statechange-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function sky(c, top, bot) { var g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, top); g.addColorStop(1, bot); rect(c, g, 0, 0, CW, CH); }
  function sun(c, x, y, t) {
    c.fillStyle = 'rgba(255,236,140,0.45)'; circ(c, x, y, 40 + Math.sin(t * 2) * 3);
    c.fillStyle = '#ffe46a'; circ(c, x, y, 26);
  }
  function label(c, text, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = c.measureText(text).width + 16;
    rect(c, 'rgba(255,255,255,0.94)', x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }
  /* wavy lines of water vapour rising, faint: seen only as a hint, since the gas itself is invisible */
  function vapour(c, x, y, n, t, a) {
    if (a <= 0) return;
    nib(c, 'rgba(255,255,255,' + (0.7 * a) + ')', 2.5); c.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var ph = (t * 0.6 + i / n) % 1, bx = x + (i - (n - 1) / 2) * 26, by = y - ph * 70;
      c.globalAlpha = Math.sin(ph * Math.PI);
      pen(c, bx, by); c.quadraticCurveTo(bx + 8, by - 10, bx, by - 20); c.quadraticCurveTo(bx - 8, by - 30, bx, by - 40); c.stroke();
    }
    c.globalAlpha = 1; c.lineCap = 'butt';
  }
  /* fog on glass with droplets: f 0 clear to 1 fogged */
  function fog(c, x, y, w, h, f, seed) {
    if (f <= 0) return;
    rect(c, 'rgba(240,244,248,' + (0.75 * f) + ')', x, y, w, h);
    c.fillStyle = 'rgba(160,190,214,' + f + ')';
    for (var i = 0; i < 40; i++) { if (hz(i, seed) > f) continue; circ(c, x + 6 + hz(i, seed + 1) * (w - 12), y + 6 + hz(i, seed + 2) * (h - 12), 1.5 + hz(i, seed + 3) * 2.5); }
  }
  function roof(c, y) {
    rect(c, '#b05a3a', 0, y - 30, 440, 30);
    nib(c, '#8a4028', 2); for (var x = 0; x < 440; x += 30) sline(c, x, y - 30, x + 15, y);
    rect(c, '#e8dcc8', 0, y, 440, 160);
  }

  /* draws a card's scene; u goes 0 to 1 over the run, then holds */
  function scene(c, C, t, u) {
    var k = ease(u), i, x, y;
    if (C.id === 'candle') {
      rect(c, '#3a3450', 0, 0, CW, CH); rect(c, '#6a5a48', 0, 330, CW, 70);
      var gl = c.createRadialGradient(210, 140, 10, 210, 140, 130); gl.addColorStop(0, 'rgba(255,200,100,0.45)'); gl.addColorStop(1, 'rgba(255,200,100,0)'); rect(c, gl, 60, 0, 300, 300);
      rect(c, '#f4ecd8', 170, 180, 80, 150);
      /* the pool of melted wax round the wick grows, and runs down the side */
      c.fillStyle = '#fff8e8'; ell(c, 210, 182, 40, 10);
      c.fillStyle = '#f8e8b8'; ell(c, 210, 182, 10 + 26 * k, 3 + 5 * k);
      c.fillStyle = '#f4ecd8'; pen(c, 246, 182); c.quadraticCurveTo(252, 200 + 50 * k, 244, 200 + 60 * k); c.quadraticCurveTo(240, 196, 236, 184); shut(c);
      nib(c, '#3a3028', 3); sline(c, 210, 182, 210, 160);
      var fl = 1 + 0.08 * Math.sin(t * 9);
      c.fillStyle = '#ffb030'; ell(c, 210, 140, 9 * fl, 22 * fl); c.fillStyle = '#fff0a0'; ell(c, 210, 146, 4, 10);
    } else if (C.id === 'snowman') {
      sky(c, '#8ac8f0', '#d8eef8'); sun(c, 90, 70, t);
      rect(c, '#9ad06a', 0, 320, CW, 80);
      var s = 1 - 0.55 * k;
      c.fillStyle = 'rgba(140,190,230,0.8)'; ell(c, 210, 326, 40 + 90 * k, 8 + 10 * k);
      c.fillStyle = '#ffffff'; circ(c, 210, 320 - 50 * s, 56 * s); circ(c, 210, 320 - 140 * s, 40 * s);
      c.fillStyle = '#2a2a30'; circ(c, 198, 320 - 148 * s, 4 * s); circ(c, 222, 320 - 148 * s, 4 * s);
      c.fillStyle = '#f08030'; poly(c, [210, 320 - 138 * s, 236, 320 - 134 * s, 210, 320 - 130 * s]);
      rect(c, '#d04a3a', 180, 320 - 108 * s, 60 * s + 1, 10 * s);
    } else if (C.id === 'drip') {
      sky(c, '#f4c890', '#f8ecd8'); sun(c, 470, 90, t);
      roof(c, 150);
      for (i = 0; i < 6; i++) {
        x = 60 + i * 60; var L = (50 + hz(i, 4) * 60) * (1 - 0.6 * k);
        c.fillStyle = '#d8f0fc'; poly(c, [x - 9, 150, x + 9, 150, x, 150 + L]);
        var ph = (t * 1.2 + hz(i, 5)) % 1; c.fillStyle = '#6ab0e0'; ell(c, x, 150 + L + 4 + ph * 140, 3, 5);
      }
      c.fillStyle = 'rgba(106,176,224,0.6)'; ell(c, 200, 330, 60 + 100 * k, 8);
    } else if (C.id === 'lava') {
      sky(c, '#5a4a50', '#a87860');
      c.fillStyle = '#5a4a44'; poly(c, [0, 180, 140, 120, 260, 170, 420, 130, 600, 190, 600, 400, 0, 400]);
      /* the lava's colour cools from glowing orange to dark rock */
      var hot = 1 - k;
      c.fillStyle = mix('#3a3236', '#ff6a1a', hot); pen(c, 0, 250); c.quadraticCurveTo(150, 220, 300, 260); c.quadraticCurveTo(450, 300, 600, 270); c.lineTo(600, 400); c.lineTo(0, 400); shut(c);
      nib(c, mix('#2a2428', '#ffd040', hot), 4);
      for (i = 0; i < 5; i++) { y = 290 + i * 22; pen(c, 0, y); c.quadraticCurveTo(160, y - 16 + i * 3, 330, y + 8); c.quadraticCurveTo(470, y + 22, 600, y); c.stroke(); }
      if (hot > 0.2) { c.fillStyle = 'rgba(255,220,120,' + (hot * 0.6) + ')'; for (i = 0; i < 8; i++) circ(c, hz(i, 6) * 420, 270 + hz(i, 7) * 110, 3 + 3 * Math.sin(t * 4 + i)); }
    } else if (C.id === 'pond') {
      sky(c, '#141a3a', '#2c3a6a');
      c.fillStyle = '#fff'; for (i = 0; i < 30; i++) circ(c, hz(i, 1) * CW, hz(i, 2) * 180, 1 + hz(i, 3));
      rect(c, '#dfe8f0', 0, 240, CW, 160);
      c.fillStyle = '#2a5a8a'; ell(c, 210, 310, 170, 60);
      /* ice spreads in from the edges */
      c.save(); c.beginPath(); c.ellipse(210, 310, 170, 60, 0, 0, TAU); c.clip();
      c.fillStyle = 'rgba(220,240,252,0.92)';
      for (i = 0; i < 16; i++) { var a = i * TAU / 16; ell(c, 210 + Math.cos(a) * 170, 310 + Math.sin(a) * 60, 26 + 150 * k, 6 + 56 * k, a + TAU / 4); }
      c.restore();
      nib(c, 'rgba(255,255,255,' + (0.8 * k) + ')', 2); sline(c, 120, 300, 180, 320); sline(c, 230, 290, 300, 316);
    } else if (C.id === 'icicles') {
      sky(c, '#141a3a', '#2c3a6a');
      c.fillStyle = '#fff'; for (i = 0; i < 30; i++) circ(c, hz(i, 1) * CW, hz(i, 2) * 120, 1 + hz(i, 3));
      roof(c, 150);
      for (i = 0; i < 6; i++) {
        x = 60 + i * 60; var L2 = (20 + hz(i, 4) * 30) * (1 + 1.8 * k);
        c.fillStyle = '#d8f0fc'; poly(c, [x - 8, 150, x + 8, 150, x, 150 + L2]);
        c.fillStyle = 'rgba(255,255,255,0.8)'; poly(c, [x - 3, 152, x, 152, x - 1, 150 + L2 * 0.7]);
        var ph2 = (t * 0.8 + hz(i, 5)) % 1; c.fillStyle = 'rgba(106,176,224,' + (1 - ph2) + ')'; ell(c, x, 150 + L2 - 4 + ph2 * 6, 2.5, 4);
      }
    } else if (C.id === 'washing') {
      sky(c, '#8ac8f0', '#d8eef8'); sun(c, 80, 70, t);
      rect(c, '#9ad06a', 0, 330, CW, 70);
      rect(c, '#8a8a8a', 40, 120, 6, 210); rect(c, '#8a8a8a', 380, 120, 6, 210);
      nib(c, '#6a6a6a', 2); pen(c, 43, 124); c.quadraticCurveTo(213, 150, 383, 124); c.stroke();
      var cols = [['#2a5a9a', '#8ab8ea'], ['#a83a3a', '#f08a8a'], ['#3a8a4a', '#9ad8a0']];
      for (i = 0; i < 3; i++) {
        x = 90 + i * 100; y = 134 + (i === 1 ? 6 : 2); var sw = Math.sin(t * 2 + i) * 4;
        c.fillStyle = mix(cols[i][0], cols[i][1], k);
        poly(c, [x, y, x + 70, y, x + 74 + sw, y + 90, x - 4 + sw, y + 90]);
        rect(c, '#e0c080', x + 8, y - 6, 6, 12); rect(c, '#e0c080', x + 56, y - 6, 6, 12);
        if (k < 0.8) { c.fillStyle = 'rgba(80,140,220,' + (0.8 - k) + ')'; ell(c, x + 20 + sw, y + 100 + ((t * 2 + i) % 1) * 60, 3, 5); }
      }
      vapour(c, 213, 120, 4, t, 0.3 + 0.5 * Math.sin(k * Math.PI));
    } else if (C.id === 'puddle') {
      sky(c, '#8ac8f0', '#d8eef8'); sun(c, 90, 70, t);
      rect(c, '#b8b0a4', 0, 260, CW, 140);
      nib(c, '#a8a094', 2); for (i = 0; i < 6; i++) sline(c, 0, 280 + i * 22, CW, 276 + i * 22);
      var pr = 1 - 0.8 * k;
      c.fillStyle = '#8a8478'; ell(c, 210, 320, 150 * pr + 10, 40 * pr + 4);
      c.fillStyle = '#6aa8d8'; ell(c, 210, 320, 140 * pr, 34 * pr);
      c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, 180, 312, 40 * pr, 6 * pr);
      vapour(c, 210, 290, 4, t, 0.5);
    } else if (C.id === 'pondlow') {
      sky(c, '#f0d090', '#f8ecd0'); sun(c, 470, 70, t);
      rect(c, '#c8b878', 0, 200, CW, 200);
      /* the bank shows a dry, cracked band as the water level drops */
      c.fillStyle = '#9a8460'; ell(c, 210, 300, 190, 80);
      var lv = 1 - 0.45 * k;
      c.fillStyle = '#4a8ab8'; ell(c, 210, 300 + (1 - lv) * 20, 180 * lv, 72 * lv);
      nib(c, '#7a6448', 1.5); for (i = 0; i < 8; i++) { var aa = i * TAU / 8 + 0.3; var r1 = 180 * lv + 6; sline(c, 210 + Math.cos(aa) * r1, 300 + Math.sin(aa) * r1 * 0.44, 210 + Math.cos(aa) * (r1 + 10), 300 + Math.sin(aa) * (r1 + 10) * 0.44); }
      vapour(c, 210, 270, 5, t, 0.5);
    } else if (C.id === 'mirror') {
      rect(c, '#e8f0f4', 0, 0, CW, CH);
      nib(c, '#cfdbe2', 2); for (y = 0; y < CH; y += 40) sline(c, 0, y, CW, y); for (x = 0; x < CW; x += 40) sline(c, x, 0, x, CH);
      rect(c, '#b8c4cc', 110, 50, 200, 230);
      var g2 = c.createLinearGradient(120, 60, 300, 270); g2.addColorStop(0, '#d0e4f0'); g2.addColorStop(1, '#a8c4d8'); rect(c, g2, 120, 60, 180, 210);
      c.fillStyle = 'rgba(255,255,255,0.5)'; poly(c, [140, 80, 180, 80, 140, 140]);
      fog(c, 120, 60, 180, 210, k, 3);
      rect(c, '#ffffff', 60, 320, 300, 60); rect(c, '#c0c8d0', 190, 300, 12, 24);
      vapour(c, 210, 320, 5, t, 0.6);
    } else if (C.id === 'wall') {
      rect(c, '#dfeaf0', 0, 0, CW, CH);
      nib(c, '#bccbd6', 2); for (y = 0; y < CH; y += 50) sline(c, 0, y, CW, y); for (x = 0; x < CW; x += 50) sline(c, x, 0, x, CH);
      c.fillStyle = 'rgba(120,170,210,0.9)';
      for (i = 0; i < 60; i++) {
        if (hz(i, 8) > k) continue;
        x = 20 + hz(i, 9) * 380; y = 30 + hz(i, 10) * 300;
        var run = hz(i, 11) > 0.7 ? ((t * 0.3 + hz(i, 12)) % 1) * 60 * k : 0;
        ell(c, x, y + run, 2.5 + hz(i, 13) * 2, 3.5 + hz(i, 13) * 3);
        if (run > 0) { nib(c, 'rgba(120,170,210,0.5)', 2); sline(c, x, y, x, y + run); }
      }
      vapour(c, 210, 380, 5, t, 0.5);
    } else if (C.id === 'glasses') {
      rect(c, '#f4e4cc', 0, 0, CW, CH);
      rect(c, '#e0b878', 0, 320, CW, 80);
      /* the window behind shows it is cold outside */
      rect(c, '#ffffff', 300, 40, 120, 140); rect(c, '#cfe4f0', 310, 50, 100, 120);
      c.fillStyle = '#ffffff'; for (i = 0; i < 12; i++) circ(c, 310 + hz(i, 1) * 100, 50 + ((hz(i, 2) * 120 + t * 20) % 120), 2.5);
      rect(c, '#ffffff', 310, 150, 100, 20);
      nib(c, '#3a3a48', 6);
      c.beginPath(); c.arc(140, 220, 52, 0, TAU); c.stroke(); c.beginPath(); c.arc(280, 220, 52, 0, TAU); c.stroke();
      pen(c, 192, 214); c.quadraticCurveTo(210, 196, 228, 214); c.stroke();
      sline(c, 88, 210, 40, 196); sline(c, 332, 210, 380, 196);
      for (i = 0; i < 2; i++) { c.save(); c.beginPath(); c.arc(140 + i * 140, 220, 49, 0, TAU); c.clip(); rect(c, 'rgba(200,226,244,0.5)', 80 + i * 140, 160, 120, 120); fog(c, 88 + i * 140, 168, 104, 104, k, 5 + i); c.restore(); }
    }
  }

  /* the chart at the side: solid, liquid and gas, with an arrow each way between them */
  var NODES = { solid: [452, 250], liquid: [505, 140], gas: [558, 250] };
  var ARROWS = { melt: ['solid', 'liquid', -1], freeze: ['liquid', 'solid', 1], evap: ['liquid', 'gas', -1], cond: ['gas', 'liquid', 1] };
  function arrowOf(c, id, hi) {
    var A = ARROWS[id], p = NODES[A[0]], q = NODES[A[1]], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, side = A[2] * 9;
    var x0 = p[0] + ux * 30 - uy * side, y0 = p[1] + uy * 30 + ux * side, x1 = q[0] - ux * 30 - uy * side, y1 = q[1] - uy * 30 + ux * side;
    var col = hi ? '#e08a10' : '#9a948a';
    nib(c, col, hi ? 4 : 2.5); sline(c, x0, y0, x1, y1);
    c.fillStyle = col; poly(c, [x1, y1, x1 - ux * 10 - uy * 6, y1 - uy * 10 + ux * 6, x1 - ux * 10 + uy * 6, y1 - uy * 10 - ux * 6]);
  }
  function node(c, kind, x, y, t) {
    c.fillStyle = '#ffffff'; circ(c, x, y, 26); nib(c, '#b8b0a4', 2); c.beginPath(); c.arc(x, y, 26, 0, TAU); c.stroke();
    if (kind === 'solid') { rect(c, '#a8d8f4', x - 12, y - 12, 24, 24); rect(c, 'rgba(255,255,255,0.7)', x - 9, y - 9, 8, 8); }
    else if (kind === 'liquid') { c.fillStyle = '#4a90d0'; pen(c, x, y - 16); c.quadraticCurveTo(x + 14, y + 2, x + 10, y + 8); c.arc(x, y + 6, 10, 0.2, Math.PI - 0.2); c.quadraticCurveTo(x - 14, y + 2, x, y - 16); c.fill(); }
    else { c.fillStyle = '#9ab0c8'; for (var i = 0; i < 7; i++) circ(c, x + Math.cos(i * 0.9 + t) * 14 * hz(i, 1), y + Math.sin(i * 1.3 + t) * 14 * hz(i, 2), 3); }
  }
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.2) / 0.6), id;
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 82, 170, 252);
    for (id in ARROWS) if (id !== C.k) arrowOf(c, id, false);
    c.globalAlpha = k * (0.4 + 0.6 * e); arrowOf(c, C.k, true); c.globalAlpha = k;
    node(c, 'solid', NODES.solid[0], NODES.solid[1], t); node(c, 'liquid', NODES.liquid[0], NODES.liquid[1], t); node(c, 'gas', NODES.gas[0], NODES.gas[1], t);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText('solid', 452, 292); c.fillText('liquid', 505, 102); c.fillText('gas', 558, 292);
    c.fillText(kindOf(C.k).secret, 505, 318, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var SC = GG.StateChange = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, statechange: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 86, -1180, -300, 5, true, 2); },
    labelOf: function () { return ['CHANGE', 'state changes']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the changes of state' : 'Tap to look at today\u2019s changes of state';
    },

    /* ---------- in the world ---------- */
    /* a little table with an ice cube, a drop and a puff of steam on it. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        rect(c, '#a8d8f4', -17, -21, 7, 7); rect(c, 'rgba(255,255,255,0.7)', -16, -20, 3, 3);
        c.fillStyle = '#4a90d0'; pen(c, 0, -24); c.quadraticCurveTo(4, -18, 3, -16); c.arc(0, -16.5, 3, 0.2, Math.PI - 0.2); c.quadraticCurveTo(-4, -18, 0, -24); c.fill();
        c.fillStyle = '#c0ccd8'; circ(c, 13, -18, 2.5); circ(c, 16, -21, 2); circ(c, 12, -23, 1.8);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('st-stage');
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
      scene(c, C, play ? t : tt, play ? clamp(t / 2.6, 0, 1) : 0.15);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.k;
        rect(c, 'rgba(255,255,255,0.94)', 380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; cfont(c, '800 17px Nunito, sans-serif');
        c.fillText(kindOf(C.k).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      cfont(c, '800 16px Nunito, sans-serif');
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.k; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(SC, {
    key: 'statechange', pre: 'st', per: PER_DAY, order: order, qs: QS, facts: GG.STATECHANGE_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Heating and cooling can change a material from one state to another: solid, liquid or gas. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which change of state is it?';
    },
    run: 'Watch the change\u2026', more: 'And a question about changing state:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the changes of state: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(SC, { key: 'statechange', pre: 'st', hint: 'Near here there is a chart of the states of matter. Which change of state is which?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
