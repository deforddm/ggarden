/* Guin's Garden - v1.225: Perching, swimming or walking feet?

   A bird foot board: on the left, a bird where it lives, like a robin on
   a twig, a duck on a pond or a heron in the mud; on the right, one of
   its feet, big, seen from above. Each day three cards come up, one at a
   time, out of twelve, and she says what the bird's feet are made for:
   perching, swimming or walking on soft ground. Then the foot shows it:
   its toes close round a twig, it paddles through the water, or it
   presses into the mud, sand or snow and spreads out.
   Every fact was checked (December 2026):
   - Paul R. Ehrlich, David S. Dobkin and Darryl Wheye, "Feet", an essay
     from The Birder's Handbook (1988) kept by Stanford University: the
     perching birds (Passeriformes) have four separate toes, three
     directed forward and one backward, and their independent, very
     flexible toes help them grasp perches; birds that swim generally
     have webbing between their toes so the feet can be used to paddle;
     lobes rather than webbing are found on the toes of some birds such
     as American coots; birds of prey have powerful feet with strong,
     sharp, highly curved claws; woodpeckers have two toes pointed
     forward and two backward; owls can turn their fourth (outer) toe
     forward or backward; jacanas have extremely long toes that spread
     their weight.
   - Meghan McCarthy McPhaul, "Bird Feet", The Outside Story, Northern
     Woodlands (19 June 2017): when a songbird lands on a perch its ankles
     flex, and tendons pull the toes closed round the perch; they stay
     locked until the bird takes off; ducks, geese, loons and gulls have
     fully webbed feet, ducks and geese with webbing between the three
     front toes; grebes' front toes are lobed, and the lobes spread out as
     they paddle or dive and contract as the foot moves forward; herons,
     like plovers, have partially webbed feet that help them avoid sinking
     in sand and mud; in winter grouse grow fringe-like projections along
     the front toes, something like a snowshoe; woodpeckers have two toes
     forward and two back (zygodactyl).
   - Alexis Amador and Jessica Niccum, "Bird Dactyly", Evolutionary
     Developmental Biology (LibreTexts), 10.2: three toes in front and one
     behind is the most common arrangement; webbed toes occur in swimming
     birds like ducks.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.birdfeet = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,40,24,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4605;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'perch', name: 'Perching', short: 'Perching', secret: 'Grips a twig' },
    { id: 'swim', name: 'Swimming', short: 'Swimming', secret: 'Paddles water' },
    { id: 'walk', name: 'Walking', short: 'Walking', secret: 'Soft-ground feet' }
  ];
  var CARDS = [
    { id: 'robin', k: 'perch', name: 'A robin', ask: 'A robin standing on a thin twig.',
      says: 'Perching! Three toes point forward and one points back, so its foot wraps right round the twig.' },
    { id: 'landing', k: 'perch', name: 'A songbird landing', ask: 'A little songbird landing on a branch and bending its legs.',
      says: 'Perching! As it bends its legs, tendons pull its toes shut round the branch, and they stay locked until it takes off.' },
    { id: 'sparrow', k: 'perch', name: 'A sparrow on a wire', ask: 'A sparrow holding on to a thin wire.',
      says: 'Perching! Its four separate toes bend easily, so they can grip something as thin as a wire.' },
    { id: 'chickadee', k: 'perch', name: 'A chickadee', ask: 'A chickadee holding on to a plant stem.',
      says: 'Perching! Like other songbirds, it has three toes in front and one behind for holding on.' },
    { id: 'duck', k: 'swim', name: 'A duck', ask: 'A duck paddling across a pond.',
      says: 'Swimming! Skin joins its three front toes into a web, which pushes the water like a paddle.' },
    { id: 'loon', k: 'swim', name: 'A loon', ask: 'A loon floating low on a lake.',
      says: 'Swimming! A loon has fully webbed feet for paddling, and it is a strong swimmer.' },
    { id: 'gull', k: 'swim', name: 'A gull', ask: 'A gull floating on the sea.',
      says: 'Swimming! Gulls have webbed feet too, so they can paddle on the water.' },
    { id: 'grebe', k: 'swim', name: 'A grebe', ask: 'A grebe diving under a lake.',
      says: 'Swimming! Its toes have flat lobes instead of webs. They spread as it paddles and fold as its foot comes forward.' },
    { id: 'jacana', k: 'walk', name: 'A jacana', ask: 'A jacana stepping across floating lily pads.',
      says: 'Walking! Its extremely long toes spread its weight, so it can walk on floating leaves.' },
    { id: 'heron', k: 'walk', name: 'A heron', ask: 'A heron standing in soft mud at the edge of a pond.',
      says: 'Walking! Its toes are partly webbed, which helps it keep from sinking in the mud.' },
    { id: 'plover', k: 'walk', name: 'A plover', ask: 'A plover running along a sandy beach.',
      says: 'Walking! Like a heron, it has partly webbed toes that help it keep from sinking in the sand.' },
    { id: 'grouse', k: 'walk', name: 'A grouse in snow', ask: 'A ruffed grouse walking over deep winter snow.',
      says: 'Walking! In winter it grows a fringe along its toes, like a snowshoe for walking on snow.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'toes', q: 'How do most perching birds\u2019 toes point?',
      opts: ['Three forward, one back', 'Two forward and two back', 'All four forward'], right: 0,
      why: 'Most perching birds have three toes pointing forward and one pointing back.' },
    { id: 'web', q: 'What joins a duck\u2019s front toes together?',
      opts: ['Skin, like a web', 'Feathers', 'A hard shell'], right: 0,
      why: 'Skin joins a duck\u2019s three front toes into a web, which it uses like a paddle.' },
    { id: 'lobes', q: 'What does a grebe have on its toes instead of webs?',
      opts: ['Lobes', 'Claws', 'Feathers'], right: 0,
      why: 'A grebe has flat lobes along its toes. They spread out as it paddles.' },
    { id: 'lock', q: 'What pulls a perching bird\u2019s toes shut round a branch?',
      opts: ['Tendons in its legs', 'Its wing feathers', 'Its beak'], right: 0,
      why: 'When it bends its legs, tendons pull its toes shut, and they stay locked until it takes off.' },
    { id: 'wood', q: 'How do a woodpecker\u2019s toes point?',
      opts: ['Two forward, two back', 'Three forward, one back', 'All four back'], right: 0,
      why: 'A woodpecker has two toes pointing forward and two pointing back.' },
    { id: 'jacana', q: 'Which bird walks on floating lily pads on very long toes?',
      opts: ['The jacana', 'The duck', 'The robin'], right: 0,
      why: 'The jacana\u2019s extremely long toes spread its weight, so it can walk on floating plants.' },
    { id: 'snow', q: 'What does a grouse grow on its toes in winter?',
      opts: ['A fringe, like a snowshoe', 'Webs', 'Longer claws'], right: 0,
      why: 'In winter a grouse grows a fringe along its front toes, like a snowshoe.' },
    { id: 'owl', q: 'Which toe can an owl turn forward or back?',
      opts: ['Its outer toe', 'Its middle toe', 'Its inner toe'], right: 0,
      why: 'An owl can turn its outer toe forward or backward.' }
  ];
  GG.BIRDFEET_FACTS = [
    'A bird\u2019s feet show how it lives: on twigs, on the water or on soft ground.',
    'Most perching birds, like robins and sparrows, have three toes pointing forward and one pointing back.',
    'When a perching bird lands and bends its legs, tendons pull its toes shut round the perch. They stay locked until it takes off again.',
    'Birds that swim usually have webbed feet. The webs push against the water like paddles.',
    'Ducks, geese, loons and gulls have webbed feet. Grebes and coots have lobes on their toes instead.',
    'A grebe\u2019s lobes spread out as its foot pushes back through the water, and fold up as the foot comes forward.',
    'Jacanas have extremely long toes that spread their weight, so they can walk on floating plants.',
    'Herons and plovers have toes that are partly webbed, which helps them keep from sinking in mud and sand.',
    'In winter a ruffed grouse grows a fringe along its front toes, like a snowshoe.',
    'Woodpeckers have two toes pointing forward and two pointing back.',
    'An owl can turn its outer toe to point forward or backward.',
    'Hawks and eagles have very strong feet with sharp, curved claws.'
  ];

  /* ---------- the birds, standing at 0, 0 and facing right ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* a bird from its colours and shape: body, belly, wing, head, cap,
     beak [kind, length, colour], neck, leg (length), sw (swimming), s */
  function bird(c, B) {
    var by = B.sw ? -4 : -((B.leg || 8) + 13), hx = 19 + (B.nx || 0), hy = by - 13 - (B.neck || 0);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (!B.sw) {
      nib(c, B.lc || '#a86a3a', B.lw || 2.2);
      sline(c, -3, by + 10, -5, 0); sline(c, 3, by + 10, 3, 0);
      var L = B.toe || 6;
      sline(c, -5, 0, -5 + L, 0); sline(c, -5, 0, -5 - L * 0.5, 0); sline(c, 3, 0, 3 + L, 0); sline(c, 3, 0, 3 - L * 0.5, 0);
    }
    c.fillStyle = B.tail || B.wing;
    c.beginPath(); c.moveTo(-14, by - 4); c.lineTo(-36, by + (B.tt || -2)); c.lineTo(-34, by + (B.tt || -2) + 7); c.lineTo(-14, by + 6); c.closePath(); c.fill();
    if (B.neck) { nib(c, B.nc || B.head, B.nw || 8); c.beginPath(); c.moveTo(12, by - 6); c.quadraticCurveTo(hx - 10, (by + hy) / 2 + 4, hx, hy); c.stroke(); }
    c.fillStyle = B.body; ell(c, 0, by, 22, 13, B.rot || -0.12);
    c.fillStyle = B.belly; ell(c, 7, by + 4, 13, 8, -0.12);
    c.fillStyle = B.wing; ell(c, -5, by - 2, 15, 7.5, -0.2);
    if (B.marks) B.marks(c, by);
    c.fillStyle = B.head; circ(c, hx, hy, B.hr || 9);
    if (B.cap) { c.fillStyle = B.cap; c.beginPath(); c.arc(hx, hy, B.hr || 9, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill(); }
    if (B.cheek) { c.fillStyle = B.cheek; ell(c, hx + 1, hy + 2, 5.5, 3.5); }
    var k = B.beak, bl = k[1], r = B.hr || 9;
    c.fillStyle = k[2];
    if (k[0] === 'duck') { ell(c, hx + r + bl / 2 - 2, hy + 2, bl / 2 + 1, 3.2, 0.12); }
    else { var w = k[0] === 'dagger' ? 2.4 : 3.4; c.beginPath(); c.moveTo(hx + r - 2, hy - w); c.lineTo(hx + r - 2 + bl, hy + 0.5); c.lineTo(hx + r - 2, hy + w); c.closePath(); c.fill(); }
    c.fillStyle = B.eye || '#111111'; circ(c, hx + 3, hy - 2, 1.9);
    c.fillStyle = '#ffffff'; circ(c, hx + 3.6, hy - 2.6, 0.7);
    if (B.more) B.more(c, by, hx, hy);
  }
  var BIRDS = {
    robin: { body: '#6a5a4c', belly: '#e0763a', wing: '#5a4a3e', head: '#33302c', beak: ['cone', 7, '#e8b830'], leg: 8 },
    landing: { body: '#e8c840', belly: '#f4dc70', wing: '#2a2a2a', head: '#e8c840', cap: '#2a2a2a', beak: ['cone', 6, '#e8a060'], leg: 8 },
    sparrow: { body: '#9a7a58', belly: '#d8ccb8', wing: '#7a5a3a', head: '#8a8a8a', cap: '#8a5a3a', beak: ['cone', 6, '#4a4038'], leg: 8,
      marks: function (c, by) { c.fillStyle = '#4a3420'; for (var i = 0; i < 5; i++) ell(c, -12 + i * 4, by - 4 + (i % 2) * 3, 2.4, 1.2, -0.3); } },
    chickadee: { body: '#a0a6ae', belly: '#ecebe6', wing: '#7a8088', head: '#f4f4f0', cap: '#1e1e1e', beak: ['cone', 5, '#2a2a2a'], leg: 8,
      more: function (c, by, hx, hy) { c.fillStyle = '#1e1e1e'; ell(c, hx + 2, hy + 8, 5, 3.5); } },
    duck: { body: '#b8b4aa', belly: '#7a4a2a', wing: '#9a958a', head: '#2a7a4a', beak: ['duck', 13, '#e8c840'], sw: 1, tail: '#2a2a2a',
      more: function (c, by, hx, hy) { nib(c, '#ffffff', 2); c.beginPath(); c.arc(hx - 2, hy + 6, 6, 0.4, Math.PI - 0.6); c.stroke(); } },
    loon: { body: '#1e2226', belly: '#1e2226', wing: '#1e2226', head: '#1e2a2e', beak: ['dagger', 15, '#1a1a1a'], sw: 1, eye: '#c02020',
      marks: function (c, by) { c.fillStyle = '#f0f0f0'; for (var i = 0; i < 6; i++) for (var j = 0; j < 2; j++) c.fillRect(-16 + i * 5 + j * 2, by - 6 + j * 4, 2.2, 2.2); } },
    gull: { body: '#f4f4f4', belly: '#ffffff', wing: '#a8b0b8', head: '#ffffff', beak: ['cone', 11, '#e8c030'], sw: 1, tail: '#2a2a2a' },
    grebe: { body: '#6a5440', belly: '#b07a4a', wing: '#4a3a2c', head: '#3a3028', neck: 6, nc: '#a04a2a', nw: 9, beak: ['dagger', 10, '#e0c040'], sw: 1, eye: '#c03020', hr: 8 },
    jacana: { body: '#7a3424', belly: '#6a2a1c', wing: '#8a4430', head: '#141414', neck: 8, nc: '#141414', beak: ['cone', 9, '#e8d040'], leg: 26, lc: '#7aa04a', toe: 16,
      more: function (c, by, hx, hy) { c.fillStyle = '#e8d040'; ell(c, hx + 6, hy - 7, 3, 4); } },
    heron: { body: '#7a8aa0', belly: '#9aa8ba', wing: '#5a6a80', head: '#e8ecf0', cap: '#2a2a3a', neck: 30, nc: '#8a98ac', nw: 7, beak: ['dagger', 20, '#e8c040'], leg: 40, lc: '#8a7a50', toe: 10, hr: 7, nx: 6 },
    plover: { body: '#8a6a4a', belly: '#ffffff', wing: '#7a5a3c', head: '#8a6a4a', cheek: '#ffffff', beak: ['dagger', 7, '#1a1a1a'], leg: 12, lc: '#c8b088', eye: '#c04020',
      more: function (c, by, hx, hy) { nib(c, '#1a1a1a', 3); c.beginPath(); c.arc(hx - 4, hy + 6, 8, 0.3, 2.6); c.stroke(); c.beginPath(); c.arc(hx - 6, hy + 12, 9, 0.5, 2.4); c.stroke(); } },
    grouse: { body: '#8a6a48', belly: '#c8a878', wing: '#6a4e34', head: '#8a6a48', beak: ['cone', 6, '#4a4038'], leg: 6, tail: '#7a5a3a', tt: -10, lc: '#8a7a6a',
      marks: function (c, by) { c.fillStyle = '#4a3420'; for (var i = 0; i < 7; i++) ell(c, -14 + i * 4.5, by + (i % 3) * 3 - 3, 2, 1.4); },
      more: function (c, by, hx, hy) { c.fillStyle = '#8a6a48'; c.beginPath(); c.moveTo(hx - 6, hy - 6); c.lineTo(hx - 2, hy - 15); c.lineTo(hx + 3, hy - 7); c.closePath(); c.fill(); } }
  };
  /* where each bird is: what it stands on, the colours round it, its size */
  var SCENE = {
    robin: ['twig', 1.9], landing: ['branch', 1.9], sparrow: ['wire', 1.9], chickadee: ['stem', 1.9],
    duck: ['pond', 2], loon: ['lake', 2], gull: ['sea', 2], grebe: ['lake', 2.1],
    jacana: ['pads', 1.45], heron: ['mud', 1.2], plover: ['sand', 2], grouse: ['snow', 1.9]
  };
  function sky(c, top, bot, y1) { var g = c.createLinearGradient(0, 54, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(18, 54, 184, y1 - 54); }
  function paintThing(c, id) {
    var S = SCENE[id], w = S[0], s = S[1], B = BIRDS[id], x = 104, y = 230;
    c.lineCap = 'round';
    if (w === 'twig' || w === 'branch' || w === 'wire' || w === 'stem') {
      sky(c, '#bfe0f4', '#e4f2f8', 302);
      if (w === 'wire') { nib(c, '#4a4a4a', 2.5); sline(c, 18, y + 2, 202, y - 6); }
      else if (w === 'stem') { nib(c, '#5a9a3a', 5); sline(c, 40, 302, 150, y - 30); c.fillStyle = '#6ab04a'; ell(c, 150, 196, 16, 7, -0.8); ell(c, 70, 262, 14, 6, 0.6); y = 238; x = 98; }
      else { nib(c, '#7a5a3a', w === 'branch' ? 9 : 5); sline(c, 18, y + 4, 202, y - 2); nib(c, '#7a5a3a', 3); sline(c, 160, y, 188, y - 26); c.fillStyle = '#6ab04a'; ell(c, 190, y - 30, 9, 5, -0.6); }
    } else if (w === 'pond' || w === 'lake' || w === 'sea') {
      sky(c, w === 'sea' ? '#a8d0ec' : '#c4e2f0', '#e8f4f8', 200);
      c.fillStyle = w === 'sea' ? '#2a6a9a' : w === 'lake' ? '#3a6a88' : '#4a8aa0'; c.fillRect(18, 200, 184, 102);
      y = 204;
    } else if (w === 'pads') {
      rect(c, '#4a7a90', 18, 54, 184, 248);
      c.fillStyle = '#4a9a3a'; [[60, 270, 34], [150, 262, 30], [104, 240, 26], [176, 210, 18], [34, 214, 16]].forEach(function (p) { c.beginPath(); c.moveTo(p[0], p[1]); c.arc(p[0], p[1], p[2], 0.3, TAU - 0.3); c.closePath(); c.fill(); });
      y = 244;
    } else if (w === 'mud') {
      sky(c, '#cfe4ee', '#eef4f2', 250); rect(c, '#7a5a3c', 18, 250, 184, 52);
      c.fillStyle = 'rgba(120,170,200,0.55)'; ell(c, 60, 280, 34, 7); ell(c, 160, 292, 30, 5);
      y = 270;
    } else if (w === 'sand') {
      sky(c, '#bfe0f4', '#eaf4f8', 236); rect(c, '#e8d4a0', 18, 236, 184, 66);
      c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, 40, 244, 30, 3);
      y = 262;
    } else {
      sky(c, '#d8e4ec', '#f4f6f8', 236); rect(c, '#f8fbfc', 18, 236, 184, 66);
      nib(c, '#5a4a3a', 4); sline(c, 180, 54, 176, 240); sline(c, 30, 70, 34, 236);
      c.fillStyle = '#dce6ee'; ell(c, 60, 270, 30, 6); ell(c, 160, 286, 26, 5);
      y = 262;
    }
    c.save(); c.translate(x, y); c.scale(s, s); bird(c, B); c.restore();
    if (w === 'pond' || w === 'lake' || w === 'sea') {
      /* the water over the bird's lower side, with its webbed foot under it */
      c.fillStyle = 'rgba(40,100,140,0.45)'; c.fillRect(18, y - 2, 184, 304 - y);
      nib(c, 'rgba(255,255,255,0.55)', 2); sline(c, 30, y - 2, 70, y - 2); sline(c, 140, y - 2, 196, y - 2);
      c.save(); c.globalAlpha = 0.5; c.translate(x - 4, y + 34); c.rotate(Math.PI / 2); c.scale(0.28, 0.28); foot(c, FOOT[id], 0); c.restore();
    }
  }

  /* ---------- a foot from above, toes up, round 0, 0 ---------- */
  var FOOT = { robin: 'perch', landing: 'perch', sparrow: 'perch', chickadee: 'perch', duck: 'web', loon: 'web', gull: 'web', grebe: 'lobe',
    jacana: 'long', heron: 'semi', plover: 'semi', grouse: 'fringe' };
  var SKIN = { perch: '#c89a6a', web: '#e8963a', lobe: '#6a7a5a', long: '#8aaa5a', semi: '#c8a860', fringe: '#9a8a78' };
  /* where each toe ends: angle and length; k closes them (perching) */
  function toes(type, k) {
    var L = type === 'long' ? 104 : type === 'semi' ? 74 : type === 'perch' ? 58 : 62, H = type === 'long' ? 82 : type === 'web' || type === 'lobe' ? 16 : L * 0.55;
    var f = 1 - 0.5 * (k || 0), T = [];
    [-2.05, -1.5708, -1.09].forEach(function (a) { T.push([Math.cos(a) * L * f, Math.sin(a) * L * f]); });
    T.push([0, H * (1 - 0.55 * (k || 0))]);
    return T;
  }
  /* sp: how far the webs or lobes are spread (1 open, 0.3 folded) */
  function foot(c, type, k, sp) {
    var T = toes(type, k), col = SKIN[type], i, w = type === 'long' ? 5 : type === 'perch' ? 7 : 8;
    sp = sp === undefined ? 1 : sp;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (type === 'web' || type === 'semi') {
      /* the skin between the front toes: all the way out, or only near the foot */
      var m = type === 'web' ? 0.92 : 0.34;
      c.fillStyle = type === 'web' ? 'rgba(232,150,58,0.85)' : 'rgba(200,168,96,0.85)';
      c.beginPath(); c.moveTo(0, 0);
      c.lineTo(T[0][0] * m, T[0][1] * m);
      c.quadraticCurveTo((T[0][0] + T[1][0]) * m * 0.38, (T[0][1] + T[1][1]) * m * 0.38, T[1][0] * m, T[1][1] * m);
      c.quadraticCurveTo((T[1][0] + T[2][0]) * m * 0.38, (T[1][1] + T[2][1]) * m * 0.38, T[2][0] * m, T[2][1] * m);
      c.closePath(); c.fill();
    }
    /* (each part drawn as one path, so a foot is quick to draw every frame) */
    nib(c, col, w); c.beginPath();
    for (i = 0; i < 4; i++) { c.moveTo(0, 0); c.lineTo(T[i][0], T[i][1]); }
    c.stroke();
    var claws = new Path2D(), dots = new Path2D(), flaps = new Path2D(), comb = new Path2D(), j;
    for (i = 0; i < 4; i++) {
      var x = T[i][0], y = T[i][1], d = Math.sqrt(x * x + y * y) || 1, ux = x / d, uy = y / d;
      /* the claw, and the knuckles */
      claws.moveTo(x - uy * 2.5, y + ux * 2.5); claws.lineTo(x + ux * 8, y + uy * 8); claws.lineTo(x + uy * 2.5, y - ux * 2.5); claws.closePath();
      for (j = 1; j < 4; j++) { dots.moveTo(x * j / 4 + w * 0.32, y * j / 4); dots.arc(x * j / 4, y * j / 4, w * 0.32, 0, TAU); }
      if (type === 'lobe' && i < 3) {
        /* round flaps along each front toe */
        for (j = 0; j < 3; j++) { var px = x * (0.3 + j * 0.24), py = y * (0.3 + j * 0.24), rx = 4 + 7 * sp, an = Math.atan2(uy, ux); flaps.moveTo(px + Math.cos(an) * rx, py + Math.sin(an) * rx); flaps.ellipse(px, py, rx, 6, an, 0, TAU); }
      }
      if (type === 'fringe' && i < 3) {
        /* the winter fringe: little combs along both sides of each toe */
        for (j = 0; j < 7; j++) { var qx = x * (0.2 + j * 0.11), qy = y * (0.2 + j * 0.11); comb.moveTo(qx - uy * 4, qy + ux * 4); comb.lineTo(qx - uy * 10, qy + ux * 10); comb.moveTo(qx + uy * 4, qy - ux * 4); comb.lineTo(qx + uy * 10, qy - ux * 10); }
      }
    }
    c.fillStyle = '#3a2a20'; c.fill(claws);
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.fill(dots);
    if (type === 'lobe') { c.fillStyle = 'rgba(106,122,90,0.9)'; c.fill(flaps); }
    if (type === 'fringe') { nib(c, '#cfc4b4', 2); c.stroke(comb); }
    c.fillStyle = col; circ(c, 0, 0, w * 1.1);
  }

  /* the board on the right */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300, MX = 308, MY = 190;
  var GROUND = { jacana: '#3a6a80', heron: '#6a4a30', plover: '#d8c08a', grouse: '#eef4f8' };
  function board(c, C, e, t) {
    var type = FOOT[C.id], s = type === 'long' ? 0.82 : 1;
    /* the board and its dots, painted once; the card's foot, painted once a card */
    GG.dr.still(c, 'screen-birdfeet', 'board', 'dots', BF._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) {
      rect(e2, '#26301f', BX0, BY0, BX1 - BX0, BY1 - BY0);
      e2.fillStyle = 'rgba(255,255,255,0.06)';
      for (var gx = BX0 + 12; gx < BX1; gx += 16) for (var gy = BY0 + 12; gy < BY1; gy += 16) e2.fillRect(gx - 1, gy - 1, 2, 2);
    });
    if (e <= 0) {
      GG.dr.still(c, 'screen-birdfeet', 'foot', C.id, BF._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) { e2.translate(MX, MY); e2.scale(s, s); foot(e2, type, 0); });
      return;
    }
    c.save();
    c.beginPath(); c.rect(BX0, BY0, BX1 - BX0, BY1 - BY0); c.clip();
    if (C.k === 'perch') {
      /* seen from the side: a twig end on, and the toes curling shut round it */
      var a = ease(clamp(e * 3, 0, 1)), k = ease(clamp(e * 2 - 0.5, 0, 1)), r = 34, tx = MX, ty = MY;
      c.globalAlpha = a;
      c.fillStyle = '#8a6a42'; circ(c, tx, ty, r); c.fillStyle = '#b08a5a'; circ(c, tx, ty, r - 6); nib(c, '#9a7a4a', 1.5); c.beginPath(); c.arc(tx, ty, 20, 0, TAU); c.stroke();
      nib(c, '#8a6a42', 1.5); c.beginPath(); c.arc(tx, ty, 9, 0, TAU); c.stroke(); circ(c, tx, ty, 2);
      /* the leg coming down to the top of the twig */
      nib(c, SKIN.perch, 10); c.lineCap = 'round'; sline(c, tx - 8, BY0 + 24, tx - 2, ty - r - 6);
      nib(c, 'rgba(0,0,0,0.15)', 10); c.setLineDash([2, 5]); sline(c, tx - 8, BY0 + 24, tx - 2, ty - r - 6); c.setLineDash([]);
      /* the front toes curl over the far side, the back toe round the near side */
      var R = r + 7, fa = 0.55 + 1.75 * k, ba = 0.45 + 1.35 * k;
      nib(c, '#b0845a', 10); c.beginPath(); c.arc(tx + 3, ty, R, -Math.PI / 2, -Math.PI / 2 + fa * 0.92); c.stroke();
      nib(c, SKIN.perch, 10); c.beginPath(); c.arc(tx, ty, R, -Math.PI / 2, -Math.PI / 2 + fa); c.stroke();
      nib(c, SKIN.perch, 10); c.beginPath(); c.arc(tx, ty, R, -Math.PI / 2 - ba, -Math.PI / 2); c.stroke();
      [[-Math.PI / 2 + fa, 1], [-Math.PI / 2 - ba, -1]].forEach(function (q) {
        var x = tx + Math.cos(q[0]) * R, y = ty + Math.sin(q[0]) * R, ux = -Math.sin(q[0]) * q[1], uy = Math.cos(q[0]) * q[1];
        c.fillStyle = '#3a2a20'; c.beginPath(); c.moveTo(x - uy * 3, y + ux * 3); c.lineTo(x + ux * 10 - Math.cos(q[0]) * 4, y + uy * 10 - Math.sin(q[0]) * 4); c.lineTo(x + uy * 3, y - ux * 3); c.closePath(); c.fill();
      });
      /* once shut, the tendon down the leg glows: locked until it takes off */
      if (k > 0.6) { c.globalAlpha = (k - 0.6) / 0.4; nib(c, GOLD, 3); c.setLineDash([6, 5]); sline(c, tx - 2, BY0 + 26, tx + 3, ty - r - 8); c.setLineDash([]); }
    } else if (C.k === 'swim') {
      /* water fills the board and the foot paddles: back with its webs or lobes open, forward folded */
      c.fillStyle = 'rgba(60,130,180,' + (0.5 * clamp(e * 3, 0, 1)) + ')'; c.fillRect(BX0, BY0, BX1 - BX0, BY1 - BY0);
      var ph = (t * 1.3) % 1, back = ph < 0.55, p = back ? ph / 0.55 : 1 - (ph - 0.55) / 0.45, y = MY - 40 + 70 * ease(p);
      c.save(); c.translate(MX, y); foot(c, type, 0, type === 'lobe' && !back ? 0.25 : 1); c.restore();
      if (back) {
        nib(c, 'rgba(255,255,255,0.75)', 3); c.lineCap = 'round';
        for (var i = 0; i < 3; i++) { var yy = y + 40 + i * 16; c.beginPath(); c.arc(MX, yy, 24 + i * 10, 0.35 * Math.PI, 0.65 * Math.PI); c.stroke(); }
      }
    } else {
      /* soft ground under the foot: it presses in, leaves a print and spreads the weight */
      c.fillStyle = GROUND[C.id]; c.globalAlpha = clamp(e * 3, 0, 1); c.fillRect(BX0, BY0, BX1 - BX0, BY1 - BY0);
      if (C.id === 'jacana') { c.fillStyle = '#4a9a3a'; c.beginPath(); c.moveTo(MX, MY); c.arc(MX, MY, 96, 0.4, TAU - 0.4); c.closePath(); c.fill(); }
      c.globalAlpha = 1;
      var d = ease(clamp(e * 2 - 0.4, 0, 1));
      c.save(); c.translate(MX + 2, MY + 3); c.scale(s, s); c.globalAlpha = 0.35 * d; foot(c, type, 0); c.restore();
      c.save(); c.translate(MX, MY - 10 * (1 - d)); c.scale(s, s); foot(c, type, 0); c.restore();
      if (d > 0.6) {
        c.globalAlpha = (d - 0.6) / 0.4; nib(c, C.id === 'grouse' ? '#c07a2a' : GOLD, 3); c.lineCap = 'round';
        toes(type, 0).forEach(function (q) { var x = MX + q[0] * s, y2 = MY + q[1] * s, l = Math.sqrt(q[0] * q[0] + q[1] * q[1]) || 1, ux = q[0] / l, uy = q[1] / l; sline(c, x + ux * 14, y2 + uy * 14, x + ux * 28, y2 + uy * 28); });
      }
    }
    c.restore();
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  var SAY = { perch: 'toes that grip and lock', swim: 'feet that paddle', walk: 'spreads its weight' };
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#26301f', '#e4ecdc', true);
    GG.dr.backdrop(c, '#eef4e8', '#e0e8d8');
    GG.dr.still(c, 'screen-birdfeet', 'thing', C.id, BF._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C.id); });
    board(c, C, play ? clamp((t - 0.4) / 2.2, 0, 1) : 0, t);
    if (play) GG.dr.lateLabel(c, label, t, SAY[C.k], 110, 318);
    c.restore();
  }

  /* the key at the side: a perching foot on a twig, a webbed foot, a long-toed foot */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#26301f', x - 16, y - 16, 32, 32);
    c.translate(x, y + 5);
    if (id === 'perch') { nib(c, '#8a6a42', 4); sline(c, -14, -4, 14, -4); c.scale(0.24, 0.24); foot(c, 'perch', 0.6); }
    else if (id === 'swim') { c.scale(0.24, 0.24); foot(c, 'web', 0); }
    else { c.translate(0, -1); c.scale(0.2, 0.2); foot(c, 'semi', 0); }
    c.restore();
  }
  var effect = GG.dr.keyFx('Its feet', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var BF = GG.BirdFeet = GG.dr.kit('birdfeet', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = BF.order, cardOf = BF.cardOf, kindOf = BF.kindOf;
  GG.pickTable(BF, {
    key: 'birdfeet', pre: 'bf', per: PER_DAY, order: order, qs: QS, facts: GG.BIRDFEET_FACTS, next: 'nextCard',
    intro: 'A bird\u2019s feet show how it lives. Some grip twigs, some paddle through water, and some spread out to walk on mud, sand, snow or floating leaves.',
    q: 'Are its feet for perching, swimming or walking on soft ground?',
    run: 'Watch its foot\u2026', more: 'And a question about bird feet:',
    at: 'the bird foot board'
  });
  GG.tableBase(BF, { label: ['BIRD FEET', 'bird foot board'], prompt: ['Tap to find out about bird feet', 'Tap to look at today\u2019s bird foot cards'], spot: [152, -1180, -300, 7, true, 2], key: 'birdfeet', pre: 'bf', hint: 'Near here there is a bird foot board. Are each bird\u2019s feet for perching, swimming or walking on soft ground?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a three-toed foot on a twig, on a board on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#26301f'; c.fillRect(-18, -46, 36, 30);
      c.strokeStyle = '#8a6a42'; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-14, -26); c.lineTo(14, -26); c.stroke();
      c.strokeStyle = '#e8963a'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(0, -33); c.lineTo(-7, -42); c.moveTo(0, -33); c.lineTo(0, -44); c.moveTo(0, -33); c.lineTo(7, -42); c.moveTo(0, -33); c.lineTo(0, -24); c.stroke();
    }], draw: ['bf-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
