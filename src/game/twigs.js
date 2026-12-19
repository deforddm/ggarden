/* Guin's Garden - v1.52: winter twigs.

   In winter, once she has worked out the leaf under a tree that drops its
   leaves (the leaf detective, leaves.js), a fallen twig lies there too. Its
   buds are the clues: are they in pairs or taking turns, what do they look
   like close up, what is at the tip, and what is the twig itself like. Then
   she works out which tree it came from.

   Every clue and fact here was checked (December 2026):
   - Virginia Tech Dendrology fact sheets: bigleaf maple, vine maple, Oregon
     white (Garry) oak, red alder, black cottonwood, apple, sweet cherry;
     the "MAD Cap Horse" rule for trees with buds in pairs
   - Natural Resources Canada tree fact sheets: bigleaf maple, vine maple,
     Garry oak, red alder, black cottonwood, Pacific willow
   - Oregon State University Trees of the Pacific Northwest: vine maple (twigs
     often end in 2 buds), Garry oak (buds clustered at the tip, star-shaped
     pith), willows (a single caplike scale)
   - North Dakota State University tree handbook: apple (alternate buds)
   - Virginia Cooperative Extension: spurs carry a bud at the end and flower
     buds, often in clusters
   - University of Kentucky Extension FOR-65: opposite and alternate
   - Ohio State Museum of Biological Diversity: leaf scars, lenticels
   - Nebraska Extension: bud scales
   The cherry clues come from sweet cherry, and hold for cherry trees in
   general: buds on spurs, and long lenticels running round the bark.

   Nothing about a spot is saved. What she has worked out lives in
   Save.data.twigs, which an older save does not have yet:
     { seen: { id: n }, read: n, day, done: { spot: id } } */
(function (GG) {
  'use strict';
  var $ = GG.$;
  var TAU = Math.PI * 2;
  var PAY = 2;   // sparkles, the first time each tree's twig is worked out

  var OPP = ['in pairs (opposite)', 'The buds grow in pairs, one on each side of the twig, opposite each other.'];
  var ALT = ['one at a time (alternate)', 'The buds take turns up the twig: one on this side, then one on that. Never in pairs.'];

  GG.TWIG_KIT = [
    { id: 'pairs', name: 'Pairs?' },
    { id: 'lens', name: 'Hand lens' },
    { id: 'tip', name: 'The tip' },
    { id: 'twig', name: 'The twig' }
  ];

  GG.TWIGS = {
    bigleafMaple: {
      pairs: OPP,
      lens: ['3 or 4 greenish red scales', 'Fat buds, 6 to 9 mm long, wrapped in 3 or 4 greenish red scales.'],
      tip: ['one big blunt end bud', 'One big, blunt bud right at the end of the twig.'],
      twig: ['thick, smooth, reddish brown', 'A thick, smooth twig with no hairs, reddish brown.'],
      tell: 'Buds in pairs, and one big blunt bud at the end of a thick twig.',
      facts: [
        'Under each bud is a leaf scar, where last year\u2019s leaf was joined on. In each one are 5 to 9 tiny dots: the ends of the little pipes that carried water into the leaf.',
        'The bud scales keep the soft new leaves inside safe all winter.',
        'Maples are one of the few kinds of tree with buds in pairs.'
      ],
      alike: ['vineMaple', 'blackCottonwood', 'garryOak'],
      art: { arr: 'opp', tip: 'big', bud: '#b5523a', bud2: '#7f9a4a', len: 10, w: 6.5, twig: '#7a3f2c', th: 7 }
    },
    vineMaple: {
      pairs: OPP,
      lens: ['tiny and red', 'Tiny red buds, only about 3 mm long.'],
      tip: ['two buds side by side', 'No single end bud. The twig ends in two buds, side by side.'],
      twig: ['thin, green, red in the sun', 'A thin, smooth twig, green, often turning red where the sun shines on it.'],
      tell: 'Buds in pairs, and a thin green or red twig that ends in two little buds.',
      facts: [
        'Its buds are tiny: only about 3 mm long.',
        'With two buds at the tip instead of one, its branches split in two again and again, like the letter Y.',
        'Its twigs are green, but often turn red in the sun.'
      ],
      alike: ['bigleafMaple', 'pacificWillow', 'cherry'],
      art: { arr: 'opp', tip: 'pair', bud: '#c43a2e', len: 5, w: 3.4, twig: '#6e9a4a', twig2: '#a8463a', th: 4 }
    },
    garryOak: {
      pairs: ALT,
      lens: ['fuzzy, pale brown', 'The buds are covered in soft hairs, pale brown and fuzzy.'],
      tip: ['a bunch of buds', 'Several buds crowded together at the very tip, like a little bunch.'],
      twig: ['thick, reddish brown to grey', 'A thick twig, reddish brown to grey.'],
      tell: 'A bunch of fuzzy buds crowded together at the tip.',
      facts: [
        'Cut an oak twig across and the soft middle, called the pith, is shaped like a star!',
        'Its buds are covered in soft hairs, like a little fur coat.',
        'Several buds crowd together at the tip of each twig.'
      ],
      alike: ['apple', 'redAlder', 'bigleafMaple'],
      art: { arr: 'alt', tip: 'cluster', bud: '#b89a72', len: 7, w: 5, fuzzy: true, twig: '#7e5a42', th: 6 }
    },
    redAlder: {
      pairs: ALT,
      lens: ['each bud on a stalk', 'Each bud stands up on its own little stalk, like a lollipop.'],
      tip: ['catkins and tiny cones', 'Long, thin catkins already hang near the tip, about 3 cm long, beside last year\u2019s tiny woody cones.'],
      twig: ['three-sided, dotted', 'Roll it in your fingers: a young twig has three sides, like a triangle. It is dotted with lenticels.'],
      tell: 'Buds on little stalks, with catkins and tiny cones on the twig all winter.',
      facts: [
        'Its catkins are already made before winter, and hang on the twig until spring.',
        'Last year\u2019s little woody cones stay on all winter.',
        'A young twig has three sides, like a triangle. Roll one between your fingers to feel it!'
      ],
      alike: ['blackCottonwood', 'pacificWillow', 'garryOak'],
      art: { arr: 'alt', tip: 'catkins', bud: '#7a4a52', len: 7, w: 4, stalk: true, twig: '#6b4a3a', th: 5, dots: 'round' }
    },
    blackCottonwood: {
      pairs: ALT,
      lens: ['long, pointed, gummy', 'Long, sharp-pointed buds, up to 2 cm, orange-brown and gummy with resin.'],
      tip: ['sniff: sweet resin', 'Sniff the big end bud: its resin smells sweet and strong. The side buds lie flat along the twig.'],
      twig: ['olive, ridged when young', 'Greenish brown to olive grey, ridged when it is young, with lenticel dots.'],
      tell: 'Long, pointed, sweet-smelling buds, gummy with resin.',
      facts: [
        'Its buds are the biggest of all these trees: up to 2 cm long.',
        'The resin in its buds smells sweet and strong.',
        'The side buds lie flat along the twig, pointing towards the tip.'
      ],
      alike: ['pacificWillow', 'redAlder', 'bigleafMaple'],
      art: { arr: 'alt', tip: 'pointed', bud: '#c07a2a', len: 17, w: 5, pointed: true, resin: true, flat: true, twig: '#7a7a52', th: 6, dots: 'round' }
    },
    pacificWillow: {
      pairs: ALT,
      lens: ['one cap-like scale', 'Each bud is covered by just one scale, like a little cap.'],
      tip: ['no true end bud', 'No true end bud: the last bud on the twig started out as a side bud.'],
      twig: ['shiny, yellowish, buds flat', 'A shiny twig, yellowish to reddish, with the buds pressed flat against it.'],
      tell: 'Buds pressed flat to a shiny twig, each under a single cap-like scale.',
      facts: [
        'Each bud wears just one scale, like a cap pulled down over it. Many other buds have lots of scales.',
        'The bigger buds are flower buds, ready to open into catkins in spring.',
        'Its twigs are shiny and snap easily.'
      ],
      alike: ['blackCottonwood', 'redAlder', 'cherry'],
      art: { arr: 'alt', tip: 'none', bud: '#b5664a', len: 8, w: 4.2, cap: true, flat: true, twig: '#c9a44a', th: 4, shiny: true }
    },
    apple: {
      pairs: ALT,
      lens: ['plump and grey-hairy', 'Plump, egg-shaped buds with soft grey hairs.'],
      tip: ['short stubby spurs', 'Lots of short, stubby side shoots called spurs, each with a bud at the end.'],
      twig: ['brown to grey, hairy', 'A brown to grey twig. New shoots that grew fast are grey and hairy.'],
      tell: 'Plump, grey-haired buds, and lots of short stubby spurs.',
      facts: [
        'An apple twig has lots of short, stubby shoots called spurs.',
        'Spurs carry the flower buds, so that is where the apples grow.',
        'Its buds and its fast new shoots are covered in soft grey hairs.'
      ],
      alike: ['cherry', 'garryOak', 'pacificWillow'],
      art: { arr: 'alt', tip: 'spurs', bud: '#8a6a5a', len: 6, w: 5, fuzzy: true, twig: '#7a6a60', th: 5, hairy: true }
    },
    cherry: {
      pairs: ALT,
      lens: ['reddish brown', 'Reddish brown buds, up to about 6 mm long.'],
      tip: ['bunches of buds on spurs', 'Short spurs end in a bunch of buds. Most of them are flower buds.'],
      twig: ['long sideways dots', 'Grey-brown bark with long dots running sideways round it, called lenticels.'],
      tell: 'Bunches of buds on short spurs, and long dots running sideways round the bark.',
      facts: [
        'Cherry bark has long dots running sideways round it. They are lenticels, which let air in and out.',
        'Short spurs end in a bunch of buds, and most of them are flower buds for spring.'
      ],
      alike: ['apple', 'redAlder', 'vineMaple'],
      art: { arr: 'alt', tip: 'bunch', bud: '#8a4630', len: 7, w: 4.2, shiny: true, twig: '#7a5a4a', th: 5, dots: 'dash' }
    }
  };
  GG.TWIG_ORDER = ['bigleafMaple', 'vineMaple', 'garryOak', 'redAlder', 'blackCottonwood', 'pacificWillow', 'apple', 'cherry'];
  GG.TWIG_RULES = [
    'Look at where the buds sit. Are they in pairs, opposite each other? Or do they take turns up the twig (alternate)?',
    'Most trees with buds in pairs are maples, ashes, dogwoods, the honeysuckle family or horse chestnuts. Tree scientists remember them as MAD Cap Horse.',
    'Under each bud is a leaf scar, where last year\u2019s leaf was joined on.',
    'Bud scales are tiny tough leaves wrapped round the bud. They keep the soft new leaves and flowers inside safe all winter.',
    'The little dots and dashes on the bark are lenticels. They let air in and out of the twig.',
    'Pick up twigs that have already fallen, and leave the ones on the tree to grow.'
  ];

  function T(id) { return GG.TWIGS[id] || null; }
  function L(id) { return GG.LEAVES ? GG.LEAVES[id] : null; }
  function nm(id) { var R = L(id); return R ? R.name : id; }
  function order() { return GG.TWIG_ORDER.filter(function (id) { return !!T(id) && !!L(id); }); }
  function low(id) {
    var w = nm(id).split(' ');
    if (w[0] !== 'Garry' && w[0] !== 'Pacific') w[0] = w[0].toLowerCase();
    return w.join(' ');
  }
  function aTree(id) { var n = low(id); return (/^[aeiou]/i.test(n) ? 'an ' : 'a ') + n; }
  function lc(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function winter() { return !!(GG.Snow && GG.Snow.season()); }

  /* ---------- the picture of a twig ---------- */
  /* The twig lies from (x0, y0) along to the right, L long. Everything is
     worked out in units of a 300-long twig and scaled. */
  var NODES = [0.2, 0.4, 0.6, 0.79];
  var BUD = 1.75;   // buds drawn bigger than life beside the twig, so they read on a phone
  function twigY(t) { return Math.sin(t * Math.PI * 1.2) * 7 - t * 6; }
  function thick(A, t) { return A.th * 1.45 * (1.25 - t * 0.5); }
  function shade(col, k) { return GG.shade ? GG.shade(col, k) : col; }

  function bud(c, A, x, y, ang, sc, big) {
    var len = A.len * sc * (big || 1), w = A.w * sc * (big || 1);
    c.save();
    c.translate(x, y); c.rotate(ang);
    if (A.stalk) {
      c.strokeStyle = shade(A.twig, -0.1); c.lineWidth = 2.2 * sc; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(5 * sc, 0); c.stroke();
      c.translate(5 * sc, 0);
    }
    /* the bud: rounded at the base, blunt or pointed at the end */
    c.fillStyle = A.bud;
    c.beginPath();
    c.moveTo(0, -w * 0.45);
    if (A.pointed) {
      c.quadraticCurveTo(len * 0.55, -w * 0.6, len, 0);
      c.quadraticCurveTo(len * 0.55, w * 0.6, 0, w * 0.45);
    } else {
      c.bezierCurveTo(len * 0.5, -w * 0.62, len * 1.02, -w * 0.42, len, 0);
      c.bezierCurveTo(len * 1.02, w * 0.42, len * 0.5, w * 0.62, 0, w * 0.45);
    }
    c.closePath(); c.fill();
    if (A.bud2) {
      /* the outer scales a different colour (bigleaf maple's greenish red) */
      c.fillStyle = A.bud2;
      c.beginPath(); c.moveTo(0, -w * 0.45); c.quadraticCurveTo(len * 0.35, -w * 0.5, len * 0.42, 0);
      c.quadraticCurveTo(len * 0.35, w * 0.5, 0, w * 0.45); c.closePath(); c.fill();
    }
    /* the scales: lines across, or one smooth cap with a single seam */
    c.strokeStyle = shade(A.bud, -0.28); c.lineWidth = Math.max(0.6, 0.9 * sc);
    if (A.cap) {
      c.beginPath(); c.moveTo(len * 0.12, -w * 0.2); c.quadraticCurveTo(len * 0.6, -w * 0.05, len * 0.94, 0); c.stroke();
    } else {
      var n = A.pointed ? 4 : 3;
      for (var i = 1; i <= n; i++) {
        var px = len * i / (n + 1.2), hw = w * 0.5 * (1 - Math.pow(px / len, 2) * 0.6);
        c.beginPath(); c.moveTo(px - len * 0.08, -hw); c.quadraticCurveTo(px + len * 0.06, 0, px - len * 0.08, hw); c.stroke();
      }
    }
    if (A.fuzzy) {
      c.fillStyle = 'rgba(248,244,232,0.5)';
      for (var f = 0; f < 14; f++) {
        var fx = len * (0.1 + 0.85 * ((f * 37) % 14) / 14), fy = w * 0.55 * (((f * 53) % 9) / 4.5 - 1);
        c.beginPath(); c.arc(fx, fy * (1 - fx / len * 0.5), Math.max(0.5, 0.75 * sc), 0, TAU); c.fill();
      }
    }
    if (A.resin || A.shiny) {
      c.strokeStyle = A.resin ? 'rgba(255,240,190,0.85)' : 'rgba(255,255,255,0.55)';
      c.lineWidth = Math.max(0.8, 1.3 * sc); c.lineCap = 'round';
      c.beginPath(); c.moveTo(len * 0.25, -w * 0.25); c.quadraticCurveTo(len * 0.55, -w * 0.33, len * 0.78, -w * 0.14); c.stroke();
    }
    c.restore();
  }
  /* the leaf scar just under a side bud */
  function scar(c, A, x, y, side, sc) {
    c.fillStyle = shade(A.twig, 0.35);
    c.beginPath(); c.ellipse(x, y + side * 1.2 * sc, 3.2 * sc, 1.6 * sc, 0, 0, TAU); c.fill();
    if (A.arr === 'opp') {
      c.fillStyle = shade(A.twig, -0.2);
      for (var i = -1; i <= 1; i++) { c.beginPath(); c.arc(x + i * 1.4 * sc, y + side * 1.2 * sc, Math.max(0.4, 0.5 * sc), 0, TAU); c.fill(); }
    }
  }

  function drawTwig(c, id, x0, y0, L, o) {
    var R = T(id);
    if (!R) return;
    var A = R.art, sc = L / 300;
    o = o || {};
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (o.grey) c.globalAlpha = 0.25;
    if (o.shadow) {
      c.save(); c.globalAlpha *= 0.18; c.fillStyle = '#000';
      c.beginPath(); c.ellipse(x0 + L * 0.5, y0 + 16 * sc, L * 0.5, 6 * sc, 0, 0, TAU); c.fill();
      c.restore();
    }
    /* the twig, thick at the broken end and thin at the tip */
    var steps = 24, i, t, px, py;
    c.fillStyle = A.twig;
    c.beginPath();
    for (i = 0; i <= steps; i++) { t = i / steps; c.lineTo(x0 + t * L, y0 + twigY(t) * sc - thick(A, t) * sc * 0.5); }
    for (i = steps; i >= 0; i--) { t = i / steps; c.lineTo(x0 + t * L, y0 + twigY(t) * sc + thick(A, t) * sc * 0.5); }
    c.closePath(); c.fill();
    if (A.twig2) {
      /* the red side, where the sun has been on it */
      c.fillStyle = A.twig2;
      c.beginPath();
      for (i = 0; i <= steps; i++) { t = i / steps; c.lineTo(x0 + t * L, y0 + twigY(t) * sc - thick(A, t) * sc * 0.5); }
      for (i = steps; i >= 0; i--) { t = i / steps; c.lineTo(x0 + t * L, y0 + twigY(t) * sc - thick(A, t) * sc * 0.05); }
      c.closePath(); c.fill();
    }
    /* a shine along the top */
    c.strokeStyle = A.shiny ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.18)';
    c.lineWidth = Math.max(0.7, 1.2 * sc);
    c.beginPath();
    for (i = 1; i < steps; i++) { t = i / steps; c.lineTo(x0 + t * L, y0 + twigY(t) * sc - thick(A, t) * sc * 0.28); }
    c.stroke();
    /* the broken end */
    c.fillStyle = shade(A.twig, 0.4);
    c.beginPath(); c.ellipse(x0, y0 + twigY(0) * sc, 1.6 * sc, thick(A, 0) * sc * 0.5, 0, 0, TAU); c.fill();
    /* lenticels: round dots, or long dashes running round the twig */
    if (A.dots) {
      c.fillStyle = shade(A.twig, 0.42); c.strokeStyle = shade(A.twig, 0.42);
      c.lineWidth = Math.max(0.6, 1 * sc);
      for (i = 0; i < 22; i++) {
        t = 0.04 + 0.9 * ((i * 0.618) % 1);
        px = x0 + t * L; py = y0 + twigY(t) * sc + (((i * 0.37) % 1) - 0.5) * thick(A, t) * sc * 0.6;
        if (A.dots === 'dash') { c.beginPath(); c.moveTo(px, py - 1.6 * sc); c.lineTo(px, py + 1.6 * sc); c.stroke(); }
        else { c.beginPath(); c.arc(px, py, Math.max(0.5, 0.75 * sc), 0, TAU); c.fill(); }
      }
    }
    if (A.hairy) {
      c.strokeStyle = 'rgba(225,222,215,0.65)'; c.lineWidth = Math.max(0.4, 0.6 * sc);
      for (i = 0; i < 70; i++) {
        t = 0.04 + 0.93 * (i / 70);
        px = x0 + t * L; py = y0 + twigY(t) * sc + (i % 2 ? -1 : 1) * thick(A, t) * sc * 0.5;
        c.beginPath(); c.moveTo(px, py); c.lineTo(px + 1.2 * sc, py + (i % 2 ? -1.6 : 1.6) * sc); c.stroke();
      }
    }
    /* spurs: short stubby shoots, with a bud (apple) or a bunch (cherry) */
    if (A.tip === 'spurs' || A.tip === 'bunch') {
      [0.3, 0.68].forEach(function (st, k) {
        var sx = x0 + st * L, sy = y0 + twigY(st) * sc, dir = k ? 1 : -1, sl = 22 * sc;
        c.strokeStyle = shade(A.twig, -0.08); c.lineWidth = A.th * sc * 0.85;
        c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + 4 * sc, sy + dir * sl); c.stroke();
        c.strokeStyle = shade(A.twig, -0.3); c.lineWidth = Math.max(0.5, 0.7 * sc);
        for (var r = 1; r < 4; r++) { c.beginPath(); c.moveTo(sx + r * 1.2 * sc - 2.5 * sc, sy + dir * sl * r / 4); c.lineTo(sx + r * 1.2 * sc + 2.5 * sc, sy + dir * sl * r / 4); c.stroke(); }
        var ex = sx + 4 * sc, ey = sy + dir * sl, ba = dir * Math.PI / 2;
        if (A.tip === 'bunch') { for (var b = -2; b <= 2; b++) bud(c, A, ex, ey, ba + b * 0.42, sc * BUD * 0.8); }
        else bud(c, A, ex, ey, ba, sc * BUD);
      });
    }
    /* the side buds, with their leaf scars */
    var flat = A.flat ? 0.22 : 0.62;
    NODES.forEach(function (nt, k) {
      if ((A.tip === 'spurs' || A.tip === 'bunch') && (k === 1 || k === 2)) return;
      var nx = x0 + nt * L, ny = y0 + twigY(nt) * sc, half = thick(A, nt) * sc * 0.45;
      var sides = A.arr === 'opp' ? [-1, 1] : [k % 2 ? 1 : -1];
      sides.forEach(function (s) {
        scar(c, A, nx - 2.5 * sc, ny + s * half, s, sc * BUD);
        bud(c, A, nx, ny + s * half * 0.8, s * flat, sc * BUD, A.cap && k === 1 ? 1.3 : 1);
      });
    });
    /* the tip */
    var tx = x0 + L, ty = y0 + twigY(1) * sc, bs = sc * BUD;
    if (A.tip === 'big') bud(c, A, tx - 1 * sc, ty, -0.08, bs, 1.6);
    else if (A.tip === 'pair') { bud(c, A, tx - 1 * sc, ty, -0.5, bs, 1.1); bud(c, A, tx - 1 * sc, ty, 0.42, bs, 1.1); }
    else if (A.tip === 'cluster') { for (var q = -2; q <= 2; q++) bud(c, A, tx - 3 * sc + Math.abs(q) * -1.5 * sc, ty, q * 0.36 - 0.05, bs, q === 0 ? 1.25 : 0.95); }
    else if (A.tip === 'pointed') bud(c, A, tx - 1 * sc, ty, -0.06, bs, 1.15);
    else if (A.tip === 'none') {
      /* no true end bud: a small stub, and the last side bud takes its place */
      c.fillStyle = shade(A.twig, -0.25);
      c.beginPath(); c.arc(tx, ty, thick(A, 1) * sc * 0.42, 0, TAU); c.fill();
      bud(c, A, tx - 3 * sc, ty - thick(A, 1) * sc * 0.3, -0.35, bs, 1.05);
    } else if (A.tip === 'catkins') {
      bud(c, A, tx - 1 * sc, ty, -0.1, bs, 1.1);
      /* three catkins hanging down, and two tiny woody cones */
      for (var ck = 0; ck < 3; ck++) {
        var cx = tx - (24 + ck * 9) * sc, cy = y0 + twigY((cx - x0) / L) * sc;
        c.strokeStyle = shade(A.twig, -0.1); c.lineWidth = 1.2 * sc;
        c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + (ck - 1) * 3 * sc, cy + 6 * sc); c.stroke();
        var kx = cx + (ck - 1) * 3 * sc, ky = cy + 6 * sc, kl = (34 - ck * 3) * sc;
        for (var seg = 0; seg < 9; seg++) {
          c.fillStyle = seg % 2 ? '#8a5a3a' : '#a06a44';
          c.beginPath(); c.ellipse(kx + (ck - 1) * seg * 0.6 * sc, ky + seg * kl / 9 + kl / 18, 2.6 * sc * (1 - seg / 22), kl / 16, 0, 0, TAU); c.fill();
        }
      }
      for (var cn = 0; cn < 2; cn++) {
        var nx2 = tx - (62 + cn * 10) * sc, ny2 = y0 + twigY((nx2 - x0) / L) * sc;
        c.strokeStyle = shade(A.twig, -0.1); c.lineWidth = 1.4 * sc;
        c.beginPath(); c.moveTo(nx2, ny2); c.lineTo(nx2 + (cn ? 4 : -4) * sc, ny2 - 9 * sc); c.stroke();
        var cx2 = nx2 + (cn ? 4 : -4) * sc, cy2 = ny2 - 15 * sc;
        c.fillStyle = '#5a3a22';
        c.beginPath(); c.ellipse(cx2, cy2, 4.2 * sc, 6.5 * sc, cn ? 0.2 : -0.2, 0, TAU); c.fill();
        c.strokeStyle = '#3a2414'; c.lineWidth = Math.max(0.5, 0.8 * sc);
        for (var sl2 = -1; sl2 <= 1; sl2++) { c.beginPath(); c.moveTo(cx2 - 4 * sc, cy2 + sl2 * 3 * sc); c.lineTo(cx2 + 4 * sc, cy2 + sl2 * 3 * sc); c.stroke(); }
      }
    } else bud(c, A, tx - 1 * sc, ty, -0.05, bs, 1.1);   // spurs and bunches: an ordinary end bud
    c.restore();
  }
  /* where things are on a twig drawn by drawTwig, for the lens and the tip */
  function nodeAt(id, x0, y0, L, k) {
    var R = T(id), A = R.art, sc = L / 300;
    if ((A.tip === 'spurs' || A.tip === 'bunch') && (k === 1 || k === 2)) k = 0;
    var nt = NODES[k], s = A.arr === 'opp' ? -1 : (k % 2 ? 1 : -1);
    var a = s * (A.flat ? 0.22 : 0.62), bs = sc * BUD, reach = A.len * bs * 0.5 + (A.stalk ? 5 * bs : 0);
    var bx = x0 + nt * L, by = y0 + twigY(nt) * sc + s * thick(A, nt) * sc * 0.45 * 0.8;
    return [bx + Math.cos(a) * reach, by + Math.sin(a) * reach];
  }
  GG.TwigArt = { draw: drawTwig, nodeAt: nodeAt, twigY: twigY };

  var Tw = GG.Twigs = {
    open_: false,
    cur: null,
    view: null,
    hinted: false,

    /* ---------- the saved part ---------- */
    data: function () {
      var d = GG.Save.data;
      if (!d.twigs || typeof d.twigs !== 'object') d.twigs = {};
      var D = d.twigs;
      if (!D.seen || typeof D.seen !== 'object') D.seen = {};
      if (!D.done || typeof D.done !== 'object') D.done = {};
      if (!(D.read >= 0)) D.read = 0;
      return D;
    },
    peek: function () {
      var D = GG.Save.data.twigs;
      return D && typeof D === 'object' && D.seen ? D : null;
    },
    has: function (id) { var D = this.peek(); return !!(D && D.seen[id] > 0); },
    foundCount: function () { var self = this; return order().filter(function (id) { return self.has(id); }).length; },
    kinds: function () { return order(); },
    info: function (id) { return T(id); },

    /* ---------- the spots: the leaf detective's, in winter ---------- */
    twigOf: function (p) { return p && T(p.sp) && L(p.sp) ? p.sp : null; },
    doneToday: function (p) {
      var D = this.peek();
      return !!(D && D.day === GG.Time.day && D.done && D.done[p.lIdx]);
    },
    /* is the twig the thing to pick up at this spot now? Only in winter,
       under a tree that drops its leaves, once the leaf is worked out today */
    takes: function (p) {
      return !!(winter() && this.twigOf(p) && GG.Leaves && GG.Leaves.doneToday(p) && !this.doneToday(p));
    },
    /* is there a twig lying here to draw, worked out or not? */
    lies: function (p) {
      return !!(winter() && this.twigOf(p) && GG.Leaves && GG.Leaves.doneToday(p));
    },
    labelOf: function () { return ['LOOK', 'at the twig']; },
    promptOf: function () { return 'A twig with its winter buds! Tap to work out which tree it came from'; },
    update: function (dt, P) {
      if (this.hinted || this.peek() || !winter() || !GG.Leaves) return;
      var p = GG.Leaves.near(P);
      if (p && this.takes(p) && !GG.UI.anyOpen() && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        this.hinted = true;
        GG.UI.toast('A twig has fallen here too! In winter, the buds tell you which tree it came from. Tap it.', 4600);
      }
    },

    /* ---------- the card ---------- */
    open: function (p) {
      var id = this.twigOf(p);
      if (!id) return;
      var D = this.data();
      if (D.day !== GG.Time.day) { D.day = GG.Time.day; D.done = {}; }
      var R = T(id), alike = (R.alike || []).filter(function (a) { return !!T(a) && !!L(a) && a !== id; });
      var h = GG.hash2(GG.Time.day, p.lIdx, 5403);
      var two = alike.length > 2 ? (h < 0.5 ? alike.slice(0, 2) : [alike[0], alike[2]]) : alike.slice(0, 2);
      var opts = two.slice();
      opts.splice(Math.floor(GG.hash2(GG.Time.day, p.lIdx, 5404) * (opts.length + 1)) % (opts.length + 1), 0, id);
      var solved = !!(D.done[p.lIdx]);
      this.cur = { p: p, id: id, opts: opts, wrong: {}, solved: solved, said: '', fresh: false, used: {}, tool: null };
      this.view = solved ? id : null;
      this.open_ = true;
      this.render();
      GG.UI.open('screen-twigs');
      var body = document.querySelector('#screen-twigs .body');
      if (body) body.scrollTop = 0;
    },
    act: function (p) {
      GG.Input.clearTarget();
      GG.Sfx.click();
      var P = GG.Player;
      if (P) {
        var a = Math.atan2(p.y - P.y, p.x - P.x);
        P.angle = a;
        P.dir = (a > -Math.PI / 4 && a <= Math.PI / 4) ? 'right' : (a > Math.PI / 4 && a <= 3 * Math.PI / 4) ? 'down' :
          (a > -3 * Math.PI / 4 && a <= -Math.PI / 4) ? 'up' : 'left';
      }
      this.open(p);
    },
    close: function () { this.open_ = false; this.cur = null; this.view = null; },
    test: function (tool) {
      var c = this.cur;
      if (!c) return;
      GG.Sfx.click();
      c.tool = tool;
      c.used[tool] = true;
      this.render();
    },
    pick: function (id) {
      var c = this.cur;
      if (!c || c.solved || c.wrong[id]) return;
      if (id !== c.id) {
        c.wrong[id] = true;
        GG.Sfx.click();
        c.said = 'Not ' + aTree(id) + '. How to tell ' + aTree(id) + ' in winter: ' + lc(T(id).tell) + ' Try another part of your kit!';
        this.render();
        return;
      }
      var D = this.data();
      if (D.day !== GG.Time.day) { D.day = GG.Time.day; D.done = {}; }
      c.solved = true;
      D.done[c.p.lIdx] = c.id;
      D.read++;
      var first = !(D.seen[c.id] > 0);
      D.seen[c.id] = (D.seen[c.id] || 0) + 1;
      c.fresh = first;
      if (first) GG.Save.data.sparkles += PAY;
      c.said = 'Yes! It fell from ' + aTree(c.id) + '. ' + (first ? 'Its winter twig is in your Tree Book now. \u2726 +' + PAY : 'You know this twig.');
      this.view = c.id;
      GG.Save.save();
      if (first && GG.Sfx.coin) GG.Sfx.coin(); else GG.Sfx.click();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      this.render();
    },
    show: function (id) {
      if (!this.has(id)) return;
      GG.Sfx.click();
      this.view = id;
      this.render();
      var box = $('tw-info');
      if (box && box.scrollIntoView) { try { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* old browsers */ } }
    },
    render: function () {
      var c = this.cur, self = this;
      if (!this.open_ || !c || !$('screen-twigs')) return;
      var D = this.peek() || this.data(), R = T(c.id);
      this.drawStage($('tw-stage'), c.id, c.tool);
      $('tw-kick').textContent = c.solved ? (c.fresh ? 'New twig for your book!' : 'Twig worked out') : 'A twig in winter';
      $('tw-kick').classList.toggle('new', !!(c.solved && c.fresh));
      $('tw-q').textContent = c.solved ? nm(c.id) : 'Which tree did this twig fall from?';
      $('tw-hint').textContent = c.solved ? R.tell : 'No leaves in winter, so the buds are your clues. Try each part of your kit, then pick the tree.';

      var kl = $('tw-kit');
      kl.innerHTML = '';
      GG.TWIG_KIT.forEach(function (K) {
        var b = GG.el('button', 'btn lf-tool' + (c.tool === K.id ? ' on' : '') + (c.used[K.id] ? ' used' : ''));
        var ic = document.createElement('canvas'); ic.width = 64; ic.height = 64; ic.className = 'lf-ico';
        self.drawIcon(ic, K.id);
        b.appendChild(ic);
        b.appendChild(GG.el('span', 'lf-tname', K.name));
        b.addEventListener('click', function () { self.test(K.id); });
        kl.appendChild(b);
      });
      var nl = $('tw-notes');
      nl.innerHTML = '';
      GG.TWIG_KIT.forEach(function (K) {
        if (!c.used[K.id]) return;
        var li = GG.el('li', c.tool === K.id ? 'on' : '');
        li.appendChild(GG.el('b', null, K.name + ' '));
        li.appendChild(document.createTextNode(R[K.id][1]));
        nl.appendChild(li);
      });
      nl.style.display = nl.children.length ? '' : 'none';

      var acts = $('tw-acts');
      acts.innerHTML = '';
      c.opts.forEach(function (id) {
        var right = c.solved && id === c.id;
        var b = GG.el('button', 'btn lf-pick' + (c.wrong[id] ? ' wrong' : '') + (right ? ' right' : ''));
        if (c.wrong[id] || c.solved) b.disabled = true;
        b.appendChild(GG.el('span', 'lf-who', nm(id)));
        if (c.wrong[id]) b.appendChild(GG.el('span', 'lf-mark', '\u2717'));
        if (right) b.appendChild(GG.el('span', 'lf-mark', '\u2713'));
        b.addEventListener('click', function () { self.pick(id); });
        acts.appendChild(b);
      });
      var say = $('tw-say');
      say.textContent = c.said;
      say.className = c.solved ? 'yes' : (c.said ? 'no' : '');
      say.style.display = c.said ? '' : 'none';
      var back = $('tw-back');
      if (back) back.textContent = c.solved ? 'Keep the twig and go on' : 'Back to the garden';

      var v = this.view, info = $('tw-info');
      if (!v) info.style.display = 'none';
      else {
        var V = T(v), n = D.seen[v] || 0;
        info.style.display = '';
        this.drawPic($('tw-pic'), v, false);
        $('tw-name').textContent = nm(v);
        $('tw-tell').textContent = V.tell;
        this.fillTable($('tw-table'), v);
        var fl = $('tw-facts');
        fl.innerHTML = '';
        V.facts.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
        $('tw-book').textContent = 'Worked out ' + (n === 1 ? 'once' : n + ' times') + '. It is on its tree\u2019s page in your Tree Book.';
      }

      var rl = $('tw-rules');
      if (!rl.children.length) GG.TWIG_RULES.forEach(function (r) { rl.appendChild(GG.el('li', '', r)); });

      var ll = $('tw-kinds'), all = order(), got = 0;
      ll.innerHTML = '';
      all.forEach(function (id) {
        var has = D.seen[id] > 0;
        if (has) got++;
        var row = GG.el('div', 'favrow lfrow twrow' + (has ? ' done' : '') + (v === id ? ' on' : ''));
        var cv = document.createElement('canvas'); cv.width = 112; cv.height = 112;
        self.drawPic(cv, id, !has);
        row.appendChild(cv);
        var tx = GG.el('div', 'grow');
        tx.appendChild(GG.el('div', 'who', has ? (D.seen[id] === 1 ? 'worked out once' : 'worked out ' + D.seen[id] + ' times') : 'not found yet'));
        tx.appendChild(GG.el('div', 'what', has ? nm(id) : '???'));
        tx.appendChild(GG.el('div', 'why', has ? T(id).tell : 'In winter, work out the leaf under its tree, then look for the twig.'));
        row.appendChild(tx);
        row.appendChild(GG.el('div', 'tick', has ? '\u2713' : '?'));
        if (has) row.addEventListener('click', function () { self.show(id); });
        ll.appendChild(row);
      });
      $('tw-count').textContent = got + ' of ' + all.length + ' winter twigs worked out.';
    },
    fillTable: function (box, id) {
      if (!box) return;
      var R = T(id);
      box.innerHTML = '';
      GG.TWIG_KIT.forEach(function (K) {
        var row = GG.el('div', 'rk-trow');
        row.appendChild(GG.el('span', 'rk-tk', K.name));
        row.appendChild(GG.el('span', 'rk-tv', R[K.id][0]));
        box.appendChild(row);
      });
    },

    /* ---------- pictures ---------- */
    paper: function (c, W, H) {
      if (GG.Leaves && GG.Leaves.paper) GG.Leaves.paper(c, W, H);
      else { c.fillStyle = '#f3ead2'; c.fillRect(0, 0, W, H); }
    },
    drawPic: function (cv, id, grey) {
      if (!cv) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      c.save();
      c.translate(W / 2, H / 2); c.rotate(-0.6); c.translate(-W / 2, -H / 2);
      drawTwig(c, id, W * 0.06, H * 0.52, W * 0.86, { grey: grey });
      c.restore();
    },
    drawIcon: function (cv, tool) {
      var c = cv.getContext('2d'), W = cv.width;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, W);
      c.save();
      c.scale(W / 64, W / 64);
      c.lineCap = 'round'; c.lineJoin = 'round';
      if (tool === 'pairs') {
        c.strokeStyle = '#7a4a2c'; c.lineWidth = 4;
        c.beginPath(); c.moveTo(8, 32); c.lineTo(58, 32); c.stroke();
        c.fillStyle = '#b5523a';
        [[20, -1], [20, 1], [42, -1], [42, 1]].forEach(function (q) {
          c.beginPath(); c.ellipse(q[0] + 4, 32 + q[1] * 7, 6, 3.4, q[1] * 0.6, 0, TAU); c.fill();
        });
        c.fillStyle = '#d23a32'; c.font = '900 12px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.beginPath(); c.arc(52, 12, 9, 0, TAU); c.fill();
        c.fillStyle = '#fff'; c.fillText('2', 52, 13);
      } else if (tool === 'lens') {
        c.strokeStyle = '#6b4a2c'; c.lineWidth = 7;
        c.beginPath(); c.moveTo(40, 40); c.lineTo(56, 56); c.stroke();
        c.fillStyle = 'rgba(190,225,240,0.8)'; c.beginPath(); c.arc(27, 27, 17, 0, TAU); c.fill();
        c.fillStyle = '#b5523a'; c.beginPath(); c.ellipse(27, 28, 7, 4.5, -0.5, 0, TAU); c.fill();
        c.strokeStyle = '#4a5560'; c.lineWidth = 5; c.beginPath(); c.arc(27, 27, 17, 0, TAU); c.stroke();
      } else if (tool === 'tip') {
        c.strokeStyle = '#7a5a42'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(4, 44); c.lineTo(34, 36); c.stroke();
        c.fillStyle = '#b89a72';
        [-0.7, -0.25, 0.2, 0.65].forEach(function (a) { c.beginPath(); c.ellipse(34 + Math.cos(a) * 9, 36 + Math.sin(a) * 9, 7, 4, a, 0, TAU); c.fill(); });
        c.strokeStyle = '#3f6fb5'; c.lineWidth = 3.5;
        c.beginPath(); c.moveTo(58, 8); c.lineTo(50, 18); c.moveTo(50, 9); c.lineTo(50, 18); c.lineTo(59, 18); c.stroke();
      } else if (tool === 'twig') {
        c.save(); c.translate(32, 32); c.rotate(-0.5);
        c.fillStyle = '#7a5a4a'; GG.roundRect(c, -28, -7, 56, 14, 7); c.fill();
        c.strokeStyle = '#c9b49a'; c.lineWidth = 2;
        for (var i = -20; i <= 20; i += 8) { c.beginPath(); c.moveTo(i, -4); c.lineTo(i, 4); c.stroke(); }
        c.restore();
      }
      c.restore();
    },
    /* the twig on her notebook page, with whatever part of the kit she is using */
    drawStage: function (cv, id, tool, plain) {
      if (!cv) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height, R = T(id), A = R.art, caption = '';
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      this.paper(c, W, H);
      var x0 = W * 0.08, y0 = H * 0.52, Ln = W * 0.82;
      if (!tool) {
        drawTwig(c, id, x0, y0, Ln, { shadow: true });
        caption = plain ? '' : 'pick something from your kit';
      } else if (tool === 'pairs') {
        drawTwig(c, id, x0, y0, Ln, { shadow: true });
        var sc = Ln / 300;
        c.font = '900 15px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        var num = 0;
        NODES.forEach(function (nt, k) {
          if ((A.tip === 'spurs' || A.tip === 'bunch') && (k === 1 || k === 2)) return;
          var nx = x0 + nt * Ln + A.len * sc * 0.4, ny = y0 + twigY(nt) * sc;
          var sides = A.arr === 'opp' ? [-1, 1] : [k % 2 ? 1 : -1];
          num++;
          sides.forEach(function (s) {
            var my = ny + s * (thick(A, nt) * sc * 0.5 + 34);
            c.fillStyle = A.arr === 'opp' ? '#3f7a3a' : '#d23a32';
            c.beginPath(); c.arc(nx, my, 12, 0, TAU); c.fill();
            c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke();
            c.fillStyle = '#fff'; c.fillText(String(num), nx, my + 1);
          });
          if (A.arr === 'opp') {
            c.strokeStyle = 'rgba(63,122,58,0.7)'; c.lineWidth = 2; c.setLineDash([4, 4]);
            c.beginPath(); c.moveTo(nx, ny - thick(A, nt) * sc * 0.5 - 22); c.lineTo(nx, ny + thick(A, nt) * sc * 0.5 + 22); c.stroke();
            c.setLineDash([]);
          }
        });
        c.textBaseline = 'alphabetic';
        caption = R.pairs[0];
      } else if (tool === 'lens' || tool === 'twig') {
        var Ls = W * 0.46, xs = W * 0.03, ys = H * 0.55, scs = Ls / 300;
        drawTwig(c, id, xs, ys, Ls, {});
        var fp;
        if (tool === 'lens') fp = nodeAt(id, xs, ys, Ls, 1);
        else { var ft = 0.5; fp = [xs + ft * Ls, ys + twigY(ft) * scs]; }
        var lx = W * 0.7, ly = H * 0.47, lr = Math.min(118, H * 0.39), mag = tool === 'lens' ? 4.2 : 4.6;
        c.save();
        c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.clip();
        c.fillStyle = '#efe3c6'; c.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
        c.translate(lx, ly); c.scale(mag, mag); c.translate(-fp[0], -fp[1]);
        drawTwig(c, id, xs, ys, Ls, {});
        c.setTransform(1, 0, 0, 1, 0, 0);
        var g = c.createRadialGradient(lx - lr * 0.4, ly - lr * 0.4, 4, lx, ly, lr);
        g.addColorStop(0, 'rgba(255,255,255,0.28)'); g.addColorStop(0.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(120,150,170,0.25)');
        c.fillStyle = g; c.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
        c.restore();
        c.strokeStyle = 'rgba(74,85,96,0.5)'; c.lineWidth = 1.5; c.setLineDash([4, 4]);
        c.beginPath(); c.arc(fp[0], fp[1], 10, 0, TAU); c.stroke();
        c.beginPath(); c.moveTo(fp[0] + 10, fp[1]); c.lineTo(lx - lr, ly); c.stroke();
        c.setLineDash([]);
        c.strokeStyle = '#6b4a2c'; c.lineWidth = 18; c.lineCap = 'round';
        c.beginPath(); c.moveTo(lx + lr * 0.74, ly + lr * 0.74); c.lineTo(lx + lr * 1.02, ly + lr * 1.02); c.stroke();
        c.strokeStyle = '#4a5560'; c.lineWidth = 10;
        c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.stroke();
        caption = tool === 'lens' ? R.lens[0] : R.twig[0];
      } else if (tool === 'tip') {
        /* the end of the twig, close up */
        var Lt = W * 1.9;
        drawTwig(c, id, W * 0.84 - Lt, H * 0.5 + 0.9 * twigY(1) * -Lt / 300, Lt, {});
        caption = R.tip[0];
      }
      if (caption) {
        c.font = '800 16px system-ui, sans-serif';
        c.textAlign = 'right';
        var tw = c.measureText(caption).width;
        c.fillStyle = 'rgba(243,234,210,0.9)'; c.fillRect(W - 20 - tw, H - 30, tw + 12, 24);
        c.fillStyle = 'rgba(58,44,24,0.85)';
        c.fillText(caption, W - 14, H - 12);
      }
    },

    /* ---------- out in the world, beside the leaf ---------- */
    _pics: new Map(),
    drawSpot: function (c, x, y, p, t) {
      var id = this.twigOf(p);
      if (!id) return;
      var m = GG.matOf ? GG.matOf(c) : null;
      var s = m ? Math.max(Math.sqrt(m.a * m.a + m.b * m.b), Math.sqrt(m.c * m.c + m.d * m.d)) : 1;
      s = Math.round(s * 4) / 4;
      if (!(s >= 0.5 && s <= 8)) s = 1;
      var key = id + '|' + s + '|' + (p.seed > 0.5 ? 1 : 0), e = this._pics.get(key);
      var w = 44, h = 30;
      if (!e) {
        e = document.createElement('canvas');
        e.width = Math.max(1, Math.ceil(w * s)); e.height = Math.max(1, Math.ceil(h * s));
        var g = e.getContext('2d');
        g.setTransform(s, 0, 0, s, 0, 0);
        g.fillStyle = 'rgba(70,50,30,0.14)';
        g.beginPath(); g.ellipse(w / 2, h * 0.62, 18, 5, 0, 0, TAU); g.fill();
        g.translate(w / 2, h / 2); g.rotate(p.seed > 0.5 ? 0.25 : -0.25); g.translate(-w / 2, -h / 2);
        drawTwig(g, id, 4, h * 0.5, 36, {});
        this._pics.set(key, e);
        if (this._pics.size > 32) this._pics.delete(this._pics.keys().next().value);
      }
      var dx = x + (p.seed > 0.5 ? -20 : 20);
      c.drawImage(e, dx - w / 2, y + 6 - h / 2, w, h);
      if (!this.doneToday(p)) {
        var ph = (t || 0) * 1.9 + p.seed * 7, k = 0.5 + 0.5 * Math.sin(ph);
        var sx = dx + 10, sy = y - 4, rr = 2 + k * 4.5;
        c.save();
        c.globalAlpha = 0.35 + k * 0.6;
        c.fillStyle = '#fffbe6';
        c.beginPath();
        c.moveTo(sx, sy - rr); c.lineTo(sx + rr * 0.28, sy - rr * 0.28); c.lineTo(sx + rr, sy); c.lineTo(sx + rr * 0.28, sy + rr * 0.28);
        c.lineTo(sx, sy + rr); c.lineTo(sx - rr * 0.28, sy + rr * 0.28); c.lineTo(sx - rr, sy); c.lineTo(sx - rr * 0.28, sy - rr * 0.28);
        c.closePath(); c.fill();
        c.restore();
      }
    },

    init: function () {
      var self = this;
      document.querySelectorAll('[data-close="screen-twigs"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    }
  };
})(window.GG = window.GG || {});
