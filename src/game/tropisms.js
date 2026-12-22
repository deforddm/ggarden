/* Guin's Garden - v1.222: Light, gravity or touch?

   A turning board: on the left, one plant doing something as it grows,
   like seedlings leaning to a window, a root heading down or a tendril
   curling round a stick; on the right, a dark growing box with a seedling
   in a pot. Each day three cards come up, one at a time, out of twelve,
   and she says what the plant is sensing as it turns: light, gravity or
   touch. Then the seedling in the box shows it: it bends to a lamp, or
   its pot tips over and the shoot turns back up, or a tendril coils round
   a stick.
   Every fact was checked (December 2026):
   - OpenStax, Biology 2e, 30.6 "Plant Sensory Systems and Responses":
     phototropism lets plants grow towards, or even away from, light, and
     is a response to blue wavelengths of light; Charles and Francis Darwin
     first described it as the bending of seedlings toward light, and saw
     that light was perceived by the tip, with a signal travelling to the
     base; the hormone IAA (an auxin) accumulates on the shaded side and
     stem cells elongate under it; gravitropism ensures that roots grow
     into the soil and shoots grow toward sunlight; shoots sprout up and
     roots grow downward; a plant laid on its side in the dark sends shoots
     upward; amyloplasts (statoliths), plastids with starch granules, drop
     to the new bottom cell wall when a plant is tilted, and a few hours
     later the shoot or root grows in the new vertical direction;
     thigmotropism, from the Greek thigma, "touch"; tendrils are very
     touch sensitive, and a light touch makes them coil quickly.
   - Melissa Ha, Maria Morrow and Kammy Algiers, Botany (LibreTexts),
     4.2.1 "Tropisms": the Darwins used grass seedlings, and with an
     opaque cover over the tip phototropism failed to occur; the shoot of a
     pea plant winds around a trellis; morning glory stems that meet a
     wooden stake grow in a tight coil around it; a root that meets an
     obstacle in the soil slips sideways and bends again, making a step.
   - The Sainsbury Laboratory, University of Cambridge, PlantTaskmaster
     "Plant maze": a seedling finds its way through a maze in a box as it
     grows towards light coming from a hole in the top.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.tropisms = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,44,26,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4515;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'light', name: 'Light', short: 'Light', secret: 'Bends to it' },
    { id: 'gravity', name: 'Gravity', short: 'Gravity', secret: 'Down and up' },
    { id: 'touch', name: 'Touch', short: 'Touch', secret: 'Coils round' }
  ];
  var CARDS = [
    { id: 'window', k: 'light', name: 'Beans by a window', ask: 'Bean seedlings on a sunny windowsill, all leaning the same way, towards the glass.',
      says: 'Light! Seedlings on a windowsill bend towards the bright window.' },
    { id: 'maze', k: 'light', name: 'A box with one hole', ask: 'A seedling in a dark box that finds its way round the walls to a single hole at the top.',
      says: 'Light! In the dark box, the seedling grows round the walls to the one hole that lets light in.' },
    { id: 'darwin', k: 'light', name: 'Darwin\u2019s grass', ask: 'Young grass seedlings that Charles Darwin and his son Francis watched bending as they grew.',
      says: 'Light! Charles Darwin and his son Francis watched young grass bend towards the light.' },
    { id: 'tip', k: 'light', name: 'A covered tip', ask: 'A seedling with a tiny cap over its tip, which does not bend at all while the others do.',
      says: 'Light! The tip senses the light. When the Darwins covered the tip, the seedling did not bend.' },
    { id: 'roots', k: 'gravity', name: 'Roots going down', ask: 'The roots of a young plant, heading down into the soil.',
      says: 'Gravity! Roots grow down into the soil, the way gravity pulls.' },
    { id: 'side', k: 'gravity', name: 'A pot on its side', ask: 'A plant left on its side in a dark cupboard, whose shoot turns to point upwards again.',
      says: 'Gravity! Even in the dark, a plant laid on its side sends its shoot back up.' },
    { id: 'sprout', k: 'gravity', name: 'Shoots growing up', ask: 'A new shoot pushing up out of the soil, the opposite way to its roots.',
      says: 'Gravity! Shoots grow up, away from the pull of gravity, and sprout out of the ground.' },
    { id: 'grains', k: 'gravity', name: 'Sinking grains', ask: 'Tiny grains inside some of a plant\u2019s cells, which always sink to the lowest side.',
      says: 'Gravity! Tiny grains of starch sink to the bottom of the cells, showing the plant which way is down.' },
    { id: 'tendril', k: 'touch', name: 'A curling tendril', ask: 'A thin green tendril brushing against a stick.',
      says: 'Touch! A light touch makes a tendril quickly coil round what it touches.' },
    { id: 'pea', k: 'touch', name: 'Peas on a trellis', ask: 'A pea plant climbing up a garden trellis.',
      says: 'Touch! The shoot of a pea plant winds round a trellis as it climbs.' },
    { id: 'glory', k: 'touch', name: 'Morning glory', ask: 'Morning glory stems growing up beside a wooden stake.',
      says: 'Touch! When its stems meet a wooden stake, they grow in a tight coil round it.' },
    { id: 'stone', k: 'touch', name: 'A root meets a stone', ask: 'A root growing down through the soil that bumps into a stone.',
      says: 'Touch! The root slips sideways round the stone, then turns down again, making a step.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'tip', q: 'Which part of a seedling senses the light?',
      opts: ['The tip', 'The roots', 'The seed'], right: 0,
      why: 'The tip of a seedling senses the light. A signal then travels down to where it bends.' },
    { id: 'grains', q: 'What sinks in some of a plant\u2019s cells to show which way is down?',
      opts: ['Grains of starch', 'Drops of water', 'Air bubbles'], right: 0,
      why: 'Grains of starch called statoliths sink to the bottom of special cells, showing which way is down.' },
    { id: 'auxin', q: 'Which plant hormone helps a shoot bend towards the light?',
      opts: ['Auxin', 'Chlorophyll', 'Sugar'], right: 0,
      why: 'Auxin gathers on the shady side of a shoot and makes the cells there grow longer, so it bends.' },
    { id: 'thigma', q: 'What does the Greek word thigma mean?',
      opts: ['Touch', 'Light', 'Water'], right: 0,
      why: 'Thigma means touch, so thigmotropism is growing in answer to touch.' },
    { id: 'down', q: 'Which way do roots usually grow?',
      opts: ['Down into the soil', 'Up to the sky', 'Round in circles'], right: 0,
      why: 'Roots grow down into the soil, and shoots grow up.' },
    { id: 'darwin', q: 'Who first described seedlings bending towards light?',
      opts: ['Charles and Francis Darwin', 'Isaac Newton', 'Marie Curie'], right: 0,
      why: 'Charles Darwin and his son Francis first described seedlings bending towards light.' },
    { id: 'coil', q: 'What does a tendril do when it touches a stick?',
      opts: ['It coils round it', 'It drops off', 'It turns red'], right: 0,
      why: 'A tendril\u2019s tip is very sensitive: even a light touch makes it coil quickly.' },
    { id: 'blue', q: 'Which colour in light makes plants bend towards it?',
      opts: ['Blue', 'Green', 'Yellow'], right: 0,
      why: 'Bending towards light is a response to the blue part of light.' }
  ];
  GG.TROPISM_FACTS = [
    'Plants cannot walk, but they can grow towards or away from things like light, gravity and touch. Turning like this is called a tropism.',
    'Growing towards light is called phototropism. Plants bend towards the blue part of light.',
    'Charles Darwin and his son Francis were the first to describe seedlings bending towards light. They used young grass.',
    'When the Darwins covered the tip of a seedling, it did not bend. The tip senses the light, and a signal travels down to where the bending happens.',
    'A plant hormone called auxin gathers on the shady side of a shoot. It makes the cells there grow longer, so the shoot bends towards the light.',
    'Roots grow down into the soil and shoots grow up. Growing in answer to gravity is called gravitropism.',
    'Tiny grains of starch, called statoliths, sink to the bottom of special cells when a plant is tipped. That is how a plant can tell which way is down.',
    'A few hours after a plant is tipped over, its shoot and root start growing the new way up and down.',
    'Growing in answer to touch is called thigmotropism, from the Greek word thigma, meaning touch.',
    'A tendril\u2019s tip is so sensitive that a light touch makes it coil up quickly.',
    'When a root meets a stone in the soil, it slips sideways round it and turns down again, making a step shape.'
  ];

  /* ---------- the pieces ---------- */
  var GREEN = '#4a9a3a', LEAF = '#5ab84a', ROOT = '#efe2c8', WOOD = '#9a6a3a', GLOW = '#ffd84a';
  function pot(c, x, y, w) {
    c.fillStyle = '#b8643a'; c.beginPath(); c.moveTo(x - w / 2, y + 6); c.lineTo(x + w / 2, y + 6); c.lineTo(x + w * 0.36, y + w * 0.62); c.lineTo(x - w * 0.36, y + w * 0.62); c.closePath(); c.fill();
    rect(c, '#c8744a', x - w / 2 - 4, y, w + 8, 10); rect(c, '#4a3020', x - w / 2, y - 3, w, 4);
  }
  /* two seed leaves at x, y, facing angle a */
  function leaves(c, x, y, a, s) {
    c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = LEAF;
    c.save(); c.rotate(-0.8); ell(c, 0, -s, s * 0.45, s); c.restore();
    c.save(); c.rotate(0.8); ell(c, 0, -s, s * 0.45, s); c.restore();
    c.restore();
  }
  /* a stem from x, y, h long, its tip bent dx across; leaves on top */
  function sprout(c, x, y, h, dx, w, s) {
    var tx = x + dx, ty = y - h + Math.abs(dx) * 0.35;
    nib(c, GREEN, w || 4); c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x, y - h * 0.6, tx, ty); c.stroke();
    leaves(c, tx, ty, Math.atan2(dx, h * 0.4), s || 10);
  }
  function sun(c, x, y, r) {
    nib(c, 'rgba(255,216,74,0.8)', 2);
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; sline(c, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), x + Math.cos(a) * (r + 10), y + Math.sin(a) * (r + 10)); }
    c.fillStyle = GLOW; circ(c, x, y, r);
  }
  function soil(c, y) { rect(c, '#7a5232', 20, y, 180, 300 - y); c.fillStyle = '#6a4428'; for (var i = 0; i < 18; i++) circ(c, 30 + (i * 37) % 166, y + 12 + (i * 53) % (290 - y), 2.5); }
  /* a coil round a stick at x, from y0 to y1 */
  function coil(c, x, y0, y1, r) {
    nib(c, GREEN, 3); c.beginPath();
    for (var y = y0; y <= y1; y += 2) { var xx = x + r * Math.sin((y - y0) * 0.33); if (y === y0) c.moveTo(xx, y); else c.lineTo(xx, y); }
    c.stroke();
  }
  /* each card's picture, painted once */
  var THINGS = {
    window: function (c) {
      rect(c, '#efe6d4', 20, 56, 180, 244);
      rect(c, '#ffffff', 128, 72, 64, 124); rect(c, '#bfe0f4', 134, 78, 52, 112); rect(c, '#ffffff', 158, 78, 4, 112); rect(c, '#ffffff', 134, 132, 52, 4);
      sun(c, 172, 100, 9);
      c.fillStyle = 'rgba(255,240,160,0.35)'; c.beginPath(); c.moveTo(134, 80); c.lineTo(134, 190); c.lineTo(40, 200); c.lineTo(60, 150); c.closePath(); c.fill();
      rect(c, '#c8b090', 26, 200, 172, 10);
      pot(c, 76, 162, 60);
      sprout(c, 62, 162, 62, 22, 3, 8); sprout(c, 76, 162, 70, 26, 3, 9); sprout(c, 90, 162, 60, 22, 3, 8);
    },
    maze: function (c) {
      rect(c, '#a07850', 30, 66, 160, 226); rect(c, '#2e2218', 38, 76, 144, 208);
      rect(c, '#a07850', 38, 226, 104, 8); rect(c, '#a07850', 80, 170, 102, 8); rect(c, '#a07850', 38, 116, 112, 8);
      c.fillStyle = 'rgba(255,230,140,0.25)'; c.fillRect(150, 66, 30, 60);
      rect(c, GLOW, 150, 66, 30, 10);
      pot(c, 64, 260, 30);
      nib(c, GREEN, 4); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
      c.moveTo(64, 258); c.lineTo(64, 246); c.quadraticCurveTo(64, 238, 90, 238); c.lineTo(150, 238); c.quadraticCurveTo(162, 238, 162, 224);
      c.lineTo(162, 196); c.quadraticCurveTo(162, 184, 130, 184); c.lineTo(66, 184); c.quadraticCurveTo(56, 184, 56, 170);
      c.lineTo(56, 146); c.quadraticCurveTo(56, 136, 90, 136); c.lineTo(150, 136); c.quadraticCurveTo(164, 136, 164, 118); c.lineTo(164, 92); c.stroke();
      leaves(c, 164, 92, 0, 9);
      [[110, 238], [110, 184], [110, 136]].forEach(function (p) { c.fillStyle = LEAF; ell(c, p[0], p[1] - 6, 5, 7); });
    },
    darwin: function (c) {
      rect(c, '#eef2e4', 20, 56, 180, 244); sun(c, 46, 96, 14);
      c.fillStyle = 'rgba(255,240,160,0.35)'; c.beginPath(); c.moveTo(46, 96); c.lineTo(200, 200); c.lineTo(200, 260); c.closePath(); c.fill();
      rect(c, '#8a6a4a', 20, 260, 180, 40);
      nib(c, '#6aa84a', 4); c.lineCap = 'round';
      [84, 108, 132, 156, 180].forEach(function (x, i) { var h = 90 + (i % 2) * 14; c.beginPath(); c.moveTo(x, 262); c.quadraticCurveTo(x, 262 - h * 0.7, x - 30, 262 - h); c.stroke(); });
    },
    tip: function (c) {
      rect(c, '#eef2e4', 20, 56, 180, 244); sun(c, 176, 92, 12);
      rect(c, '#8a6a4a', 20, 260, 180, 40);
      nib(c, '#6aa84a', 5); c.lineCap = 'round';
      sline(c, 64, 262, 64, 132);
      c.fillStyle = '#2a2a30'; GG.roundRect(c, 56, 120, 16, 30, 7); c.fill();
      nib(c, '#6aa84a', 5); c.beginPath(); c.moveTo(124, 262); c.quadraticCurveTo(124, 180, 156, 136); c.stroke();
    },
    roots: function (c) {
      rect(c, '#dff0fa', 20, 56, 180, 90); soil(c, 146);
      sprout(c, 110, 146, 60, 0, 4, 12);
      nib(c, ROOT, 4); c.lineCap = 'round'; sline(c, 110, 146, 110, 284);
      nib(c, ROOT, 2);
      for (var i = 0; i < 5; i++) { var y = 170 + i * 22, s = i % 2 ? 1 : -1; c.beginPath(); c.moveTo(110, y); c.quadraticCurveTo(110 + s * 20, y + 4, 110 + s * 30, y + 22); c.stroke(); }
    },
    side: function (c) {
      rect(c, '#1e2436', 20, 56, 180, 244); c.fillStyle = '#e8eef8'; [[40, 80], [90, 70], [150, 90], [180, 74], [60, 120]].forEach(function (p) { circ(c, p[0], p[1], 1.6); });
      c.fillStyle = '#f4ecc0'; circ(c, 168, 120, 14); c.fillStyle = '#1e2436'; circ(c, 162, 116, 13);
      rect(c, '#4a3a30', 20, 254, 180, 46);
      c.save(); c.translate(72, 226); c.rotate(Math.PI / 2); pot(c, 0, -20, 50); c.restore();
      nib(c, GREEN, 4); c.lineCap = 'round'; c.beginPath(); c.moveTo(94, 226); c.quadraticCurveTo(150, 226, 150, 150); c.stroke();
      leaves(c, 150, 150, 0, 10);
    },
    sprout: function (c) {
      rect(c, '#dff0fa', 20, 56, 180, 120); soil(c, 176);
      c.fillStyle = '#c89a5a'; ell(c, 110, 248, 16, 11);
      nib(c, ROOT, 3); c.lineCap = 'round'; c.beginPath(); c.moveTo(104, 256); c.quadraticCurveTo(100, 276, 106, 292); c.stroke();
      nib(c, GREEN, 4); c.beginPath(); c.moveTo(112, 238); c.quadraticCurveTo(116, 200, 110, 150); c.stroke();
      leaves(c, 110, 150, 0, 12);
      nib(c, 'rgba(60,120,40,0.6)', 2); sline(c, 150, 220, 150, 120); sline(c, 150, 120, 142, 132); sline(c, 150, 120, 158, 132);
    },
    grains: function (c) {
      rect(c, '#f2f6ea', 20, 56, 180, 244);
      c.fillStyle = '#d8ecc8'; GG.roundRect(c, 40, 76, 120, 204, 18); c.fill();
      nib(c, '#6a9a4a', 4); GG.roundRect(c, 40, 76, 120, 204, 18); c.stroke();
      c.fillStyle = '#b8d8a0'; circ(c, 100, 120, 16);
      c.fillStyle = '#faf6e6'; nib(c, '#a89a70', 1.5);
      [[64, 262], [82, 264], [100, 263], [118, 264], [136, 262], [74, 250], [92, 251], [110, 250], [128, 250], [100, 200]].forEach(function (p) { c.beginPath(); c.ellipse(p[0], p[1], 8, 6, 0, 0, Math.PI * 2); c.fill(); c.stroke(); });
      nib(c, '#a89a70', 1.5); sline(c, 100, 178, 100, 190);
      nib(c, '#3a6a2a', 3); sline(c, 182, 100, 182, 250); sline(c, 182, 250, 174, 238); sline(c, 182, 250, 190, 238);
    },
    tendril: function (c) {
      rect(c, '#eef4e4', 20, 56, 180, 244); rect(c, '#8a6a4a', 20, 280, 180, 20);
      rect(c, WOOD, 136, 70, 8, 212);
      nib(c, GREEN, 5); c.lineCap = 'round'; sline(c, 70, 282, 70, 90); leaves(c, 70, 92, 0, 12);
      c.fillStyle = LEAF; ell(c, 54, 200, 14, 8); ell(c, 86, 230, 14, 8);
      nib(c, GREEN, 3); c.beginPath(); c.moveTo(70, 160); c.quadraticCurveTo(110, 136, 134, 140); c.stroke();
      coil(c, 140, 140, 210, 9);
    },
    pea: function (c) {
      rect(c, '#eef4e4', 20, 56, 180, 244); rect(c, '#8a6a4a', 20, 280, 180, 20);
      nib(c, WOOD, 3);
      for (var i = -3; i < 5; i++) { sline(c, 30 + i * 40, 280, 110 + i * 40, 70); sline(c, 30 + i * 40, 70, 110 + i * 40, 280); }
      nib(c, GREEN, 4); c.lineCap = 'round'; c.beginPath(); c.moveTo(100, 282);
      for (var y = 282; y >= 90; y -= 4) c.lineTo(100 + 14 * Math.sin(y * 0.06), y);
      c.stroke();
      for (var j = 0; j < 5; j++) { var yy = 250 - j * 36, xx = 100 + 14 * Math.sin(yy * 0.06); c.fillStyle = LEAF; ell(c, xx - 14, yy, 11, 7); ell(c, xx + 14, yy, 11, 7); coil(c, xx + 24, yy - 14, yy + 4, 4); }
      c.fillStyle = '#ffffff'; ell(c, 112, 96, 9, 8); ell(c, 88, 140, 9, 8);
    },
    glory: function (c) {
      rect(c, '#eef4e4', 20, 56, 180, 244); rect(c, '#8a6a4a', 20, 280, 180, 20);
      rect(c, WOOD, 106, 74, 10, 208);
      nib(c, GREEN, 4); c.lineCap = 'round'; c.beginPath();
      for (var y = 282; y >= 96; y -= 2) { var xx = 111 + 12 * Math.sin(y * 0.12); if (y === 282) c.moveTo(xx, y); else c.lineTo(xx, y); }
      c.stroke();
      [[86, 230], [136, 196], [84, 160], [138, 126]].forEach(function (p) { c.fillStyle = LEAF; ell(c, p[0], p[1], 12, 10); });
      c.fillStyle = '#6a5ad0'; c.beginPath(); c.moveTo(111, 108); c.lineTo(86, 86); c.lineTo(136, 86); c.closePath(); c.fill(); circ(c, 111, 86, 25);
      nib(c, '#a89af0', 2); for (var i = 0; i < 5; i++) { var a = i * 1.2566 - 1.5708; sline(c, 111, 86, 111 + Math.cos(a) * 23, 86 + Math.sin(a) * 23); }
      c.fillStyle = '#f4f0ff'; circ(c, 111, 86, 7);
    },
    stone: function (c) {
      rect(c, '#dff0fa', 20, 56, 180, 30); soil(c, 86);
      c.fillStyle = '#9a9aa4'; ell(c, 100, 192, 48, 28); c.fillStyle = '#b4b4be'; ell(c, 92, 184, 26, 12);
      nib(c, ROOT, 5); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
      c.moveTo(80, 86); c.lineTo(80, 158); c.quadraticCurveTo(84, 164, 120, 164); c.quadraticCurveTo(150, 166, 152, 196); c.lineTo(152, 290); c.stroke();
      sprout(c, 80, 86, 24, 0, 4, 8);
    }
  };
  function paintThing(c, id) {
    rect(c, '#fbf8f2', 20, 56, 180, 244);
    nib(c, 'rgba(60,70,80,0.2)', 1.5); c.strokeRect(20, 56, 180, 244);
    c.save(); c.beginPath(); c.rect(20, 56, 180, 244); c.clip(); THINGS[id](c); c.restore();
  }

  /* the growing box: a seedling in a pot, which shows its kind */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300;
  /* a stalk from B along direction D, h long, its last part turning
     towards direction T by g; leaves on top */
  function stalk(c, bx, by, dx, dy, h, tx, ty, g) {
    var cx = bx + dx * h * 0.55, cy = by + dy * h * 0.55, ux = dx + (tx - dx) * g, uy = dy + (ty - dy) * g, n = Math.sqrt(ux * ux + uy * uy) || 1;
    ux /= n; uy /= n;
    var ex = cx + ux * h * 0.5, ey = cy + uy * h * 0.5;
    nib(c, GREEN, 5); c.lineCap = 'round'; c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(cx, cy, ex, ey); c.stroke();
    leaves(c, ex, ey, Math.atan2(ux, -uy), 12);
    return [bx + dx * h * 0.35, by + dy * h * 0.35];
  }
  function grow(c, k, e, t) {
    rect(c, '#1e2a1c', BX0, BY0, BX1 - BX0, BY1 - BY0); rect(c, '#3a2a1e', BX0, 286, BX1 - BX0, 14);
    var f = k === 'gravity' ? ease(clamp(e * 2, 0, 1)) : 0, g = k === 'gravity' ? ease(clamp(e * 2 - 1, 0, 1)) : ease(e), a = f * Math.PI / 2;
    var px = 300 - f * 40, py = 240 + f * 12, sn = Math.sin(a), cs = Math.cos(a);
    /* the pot, tipping over onto its side for gravity */
    c.save(); c.translate(px, py); c.rotate(a); pot(c, 0, 0, 58); c.restore();
    var bx = px + sn * 2, by = py - cs * 2;
    if (k === 'light' && e > 0) {
      c.save(); c.globalAlpha = e; sun(c, 378, 84, 13);
      c.fillStyle = 'rgba(255,230,120,0.16)'; c.beginPath(); c.moveTo(378, 84); c.lineTo(250, 230); c.lineTo(330, 260); c.closePath(); c.fill(); c.restore();
    }
    if (k === 'touch' && e > 0) { c.save(); c.globalAlpha = Math.min(1, e * 3); rect(c, WOOD, 350, 84, 8, 202); c.restore(); }
    var T = k === 'light' ? [0.8, -0.6] : k === 'gravity' ? [0, -1] : [0, -1];
    var S = stalk(c, bx, by, sn, -cs, k === 'gravity' ? 110 : 120, T[0], T[1], k === 'touch' ? 0 : g);
    if (k === 'touch' && e > 0) {
      var r = clamp(e * 2, 0, 1), m = ease(clamp(e * 2 - 1, 0, 1));
      nib(c, GREEN, 3); c.beginPath(); c.moveTo(S[0], S[1]); c.quadraticCurveTo(S[0] + 30, S[1] - 24, S[0] + 52 * r, S[1] - 20 * r); c.stroke();
      if (m > 0) coil(c, 354, S[1] - 20, S[1] - 20 + 70 * m, 8);
    }
    if (k === 'gravity' && g > 0) {
      c.save(); c.globalAlpha = g; nib(c, '#ffffff', 3); c.lineCap = 'round';
      var ay = 96 + (t * 30) % 20; sline(c, 386, ay, 386, ay + 90); sline(c, 386, ay + 90, 376, ay + 78); sline(c, 386, ay + 90, 396, ay + 78); c.restore();
    }
    if (e <= 0) {
      rect(c, '#5a6a50', 352, 70, 40, 40);
      GG.dr.cfont(c, '900 30px Nunito, sans-serif'); c.fillStyle = '#e8f0e0'; c.fillText('?', 372, 91);
    }
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  var SENSE = { light: 'it senses light', gravity: 'it senses gravity', touch: 'it senses touch' };
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#24341e', '#e4ecdc', true);
    GG.dr.backdrop(c, '#eef4e8', '#e0e8d8');
    GG.dr.still(c, 'screen-tropisms', 'thing', C.id, TY._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C.id); });
    grow(c, C.k, play ? clamp((t - 0.4) / 2.2, 0, 1) : 0, t);
    if (play) GG.dr.lateLabel(c, label, t, SENSE[C.k], 110, 318);
    c.restore();
  }

  /* the key at the side: a sun, a down arrow and a coil */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#1e2a1c', x - 16, y - 16, 32, 32);
    if (id === 'light') sun(c, x, y, 6);
    else if (id === 'gravity') { nib(c, '#ffffff', 3); c.lineCap = 'round'; sline(c, x, y - 11, x, y + 10); sline(c, x, y + 10, x - 6, y + 3); sline(c, x, y + 10, x + 6, y + 3); }
    else { rect(c, WOOD, x - 2, y - 13, 4, 26); coil(c, x, y - 10, y + 10, 6); }
    c.restore();
  }
  var effect = GG.dr.keyFx('It senses\u2026', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var TY = GG.Tropisms = GG.dr.kit('tropisms', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = TY.order, cardOf = TY.cardOf, kindOf = TY.kindOf;
  GG.pickTable(TY, {
    key: 'tropisms', pre: 'ty', per: PER_DAY, order: order, qs: QS, facts: GG.TROPISM_FACTS, next: 'nextCard',
    intro: 'Plants cannot walk, but they can turn as they grow. They grow towards or away from light, gravity and touch.',
    q: 'Is the plant sensing light, gravity or touch?',
    run: 'Watch it grow\u2026', more: 'And a question about plants that turn:',
    at: 'the turning board'
  });
  GG.tableBase(TY, { label: ['TURNING', 'turning board'], prompt: ['Tap to find out how plants turn as they grow', 'Tap to look at today\u2019s turning cards'], spot: [149, 300, -1180, 6, true, 2], key: 'tropisms', pre: 'ty', hint: 'Near here there is a turning board. Is each plant sensing light, gravity or touch?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a seedling bending to a little sun, on a board on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1e2a1c'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.arc(11, -39, 4, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#5ab84a'; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath();
      c.moveTo(-8, -18); c.quadraticCurveTo(-8, -30, 2, -34); c.stroke();
      c.fillStyle = '#b8643a'; c.fillRect(-13, -22, 10, 5);
    }], draw: ['ty-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
