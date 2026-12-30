/* The open world: hills, meadow, garden, woods, orchard, a pond,
   a stream that becomes a river, an estuary, a beach and the sea. */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* v1.83.1: prop types whose drawing keeps a picture of its own, warmed on the title */
  var OWN_PICS = { rockSpot: 1, leafSpot: 1, trackMud: 1 };

  var CELL = 160, COLS = 50, ROWS = 26;
  /* H hill  M meadow  G garden  F forest  O orchard  P pond bank
     T tundra  A taiga  N mountain  D desert  R rainforest  L forest glade
     B scablands  V oak savanna  W marsh  Y bamboo  C cherry  E bird town
     K farmyard  Q Dog's Paradise
     The sea is in the south-east, so wet air comes off it, crosses the
     rainforest, climbs the mountains and drops its rain on the way up.
     What is left is dry, which is why the desert sits behind the ridge. */
  var MAP = [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TTTTAAAATTTTTTAAAATTTTTAAAAAAAATTTTAAAAAAAAAAAATTT',
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
    'AAAAAAAAAAAAAAAANNNNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
    'AABBBBBBBBDDDDHHNNNNHHHHHMMMMFFFFFFFFFFFFFFFFFFFFF',
    'ABBBBBBBBBDDDDDHNNNNHHHHHMMMMFFFFFFFFFFFFFFFFFFFFF',
    'BBBBBBBBBBDDDDDDNNNNHHHHMMEEEMFFFFFFFFFFFFFFFFFFFF',
    'BBBBBBBBBBDDDDDNNNNNHHHMMMEEEMFFFFFFLLFFFFFFFFFFFF',
    'BBBBBBBBBBDDDDDNNNNNHHMMMMMYYYMFFFFLLLLFFFFFFRRRRR',
    'BBBBBBBBBBDDDDDNNNNHQQQQQMMYYYMMFFFLLLFFFFFFRRRRRR',
    'BBBBBBBBBBDDDDDNNNNHQQQQQMMYYYGGOOOOOFFFFFFFRRRRRR',
    'BBBBBBBBBBDDDDNNNNNHQQQQQMGGGGGGOOOOOOFFFFFFRRRRRR',
    'BBBBBBBBBBDDDDNNNNNHPPMMMMGGGGGGGOOOOOOFFFFFRRRRRR',
    'VBBBBBBBBBDDDDNNNNHHPPPMMMGGGGGGGOOOOOOFFFFFRRRRRR',
    'VVBBBBBBBBDDDDNNNNHHPPPPMMGGGGGGGOOOOOCCCFFFRRRRRR',
    'VVVBBBBBBBDDDNNNNNHHPPPPPMMGGGGGGOOOOMCCCMMFRRRRRR',
    'VVVVBBBBBBDDDNNNNNHMPPPPPMMMGGGGMMMMMMCCCMMMMRRRRR',
    'VVVVVBBBBBDDDNNNNHHMPPPPMMKKKKMMMMMMMMMMMMMMMMMRRR',
    'VVVVVVBBBBDDDNNNNHHMPPPMMMKKKKMMMMMMMMMMMMMMMMMMMM',
    'VVVVVVVBBBDDNNNNNHWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMM',
    'VVVVVVVVBBDDNNNNHHWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMM',
    'VVVVVVVVVBDDNNNNHMWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMM',
    'VVVVVVVVVVDDNNNNHMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
    'VVVVVVVVVVDDNNNHHMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM'
  ];
  var LETTER = { M: 'meadow', G: 'garden', F: 'forest', P: 'pond', H: 'hill', O: 'orchard',
    T: 'tundra', A: 'taiga', N: 'mountain', D: 'desert', R: 'rainforest', L: 'glade',
    B: 'badlands', V: 'savanna', W: 'swamp', Y: 'bamboo', C: 'cherry',
    E: 'birdtown', K: 'farmyard', Q: 'dogpark' };

  /* water kinds */
  var NONE = 0, POND = 1, STREAM = 2, RIVER = 3, ESTUARY = 4, SEA = 5, TIDEPOOL = 6, MARSH = 7;
  /* the shallow and deep colour of each kind of water, by its number above
     (no colours of its own for the pond: it takes the plain ones) */
  var WATER_PLAIN = [[118, 214, 230], [50, 152, 206]];
  var WATER_RGB = [WATER_PLAIN, WATER_PLAIN,
    [[150, 232, 240], [80, 186, 222]],    // stream
    [[118, 214, 232], [48, 142, 196]],    // river
    [[138, 214, 204], [46, 130, 160]],    // estuary
    [[112, 226, 232], [28, 116, 196]],    // sea
    [[140, 232, 226], [60, 178, 196]],    // tidepools
    [[126, 160, 108], [54, 92, 70]]];     // the marsh, tea-dark
  /* v1.56.1: the eight cells round a cell, across and then down */
  var NB_X = [1, -1, 0, 0, 1, 1, -1, -1], NB_Y = [0, 0, 1, -1, 1, -1, 1, -1];
  /* and the weights for softening the depth over the 5 x 5 cells round one */
  var SOFT_W = [1, 2, 3, 2, 1];

  /* v1.20: a sunnier, more saturated set (David: "more bright, more
     vibrant, more fun"), each place still itself - the desert dry, the
     tundra cool, the woods deep. */
  var GROUND = {
    meadow: ['#7fd354', '#76ca4c', '#89dc5e'],
    garden: ['#8ade5e', '#80d555', '#95e56a'],
    forest: ['#45a04e', '#3d9646', '#4faa57'],
    pond: ['#8cd872', '#83cf6a', '#96e07c'],
    hill: ['#cdd08c', '#c3c682', '#d7d998'],
    orchard: ['#97d95a', '#8ed052', '#a2e166'],
    riverbank: ['#6fcf6a', '#66c562', '#79d873'],
    beach: ['#f8e6b0', '#f2dea2', '#fcedc0'],
    shore: ['#c6c0ac', '#bab39f', '#d0cab8'],
    desert: ['#e2c189', '#d9b77d', '#e9cb96'],
    mountain: ['#a5a096', '#9c978d', '#aeaa9f'],
    taiga: ['#548a4a', '#4c8043', '#5e9553'],
    tundra: ['#a2ae88', '#99a57f', '#acb792'],
    rainforest: ['#3c8240', '#36793a', '#458c48'],
    glade: ['#b8c864', '#aebf5b', '#c2d06f'],
    /* pale loess over dark basalt - the flood country */
    badlands: ['#bda985', '#b29e7b', '#c7b491'],
    /* cured bunchgrass gold, and the gaps between the bunches are the point */
    savanna: ['#dfbe72', '#d4b267', '#e7c880'],
    /* wet organic mud at the walkable edge of the water */
    swamp: ['#687e4b', '#607445', '#728855'],
    bamboo: ['#88ad55', '#80a44d', '#92b660'],
    cherry: ['#9edc6a', '#95d362', '#a8e374'],
    birdtown: ['#7fd354', '#76ca4c', '#89dc5e'],
    /* trodden dirt and dropped straw */
    farmyard: ['#cdb780', '#c3ad75', '#d6c28c'],
    /* a mown lawn, a shade brighter than the meadow round it */
    dogpark: ['#86dc58', '#7dd350', '#90e362'],
    /* the Mesa's flat top: bunchgrass going gold, with a spring green in it */
    mesa: ['#c8c07a', '#bdb46e', '#d3cb88']
  };

  var GROUND_RGB = {};
  Object.keys(GROUND).forEach(function (k) {
    GROUND_RGB[k] = GROUND[k].map(function (h) {
      var v = parseInt(h.slice(1), 16);
      return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
    });
  });

  /* The three shades above are a fine speckle, close enough together to read
     as texture. These are the big blotches painted over them: the drifts of
     straw between the sagebrush, the lichen heath on the tundra, the patch of
     alpine turf between two slabs of talus. Real ground is a patchwork, and
     one flat colour per place looks like a bedsheet. Each entry is
     [colour, blob size in pixels, how much of the ground it covers, seed]. */
  var PATCH = {
    desert: [[189, 160, 104, 78, 0.60, 61], [181, 144, 79, 48, 0.76, 67], [142, 143, 110, 96, 0.86, 71]],
    mountain: [[110, 140, 85, 86, 0.62, 73], [125, 132, 103, 56, 0.74, 79], [182, 178, 166, 48, 0.84, 83]],
    taiga: [[92, 74, 51, 72, 0.66, 89], [125, 145, 80, 50, 0.76, 97], [138, 154, 76, 98, 0.90, 101]],
    tundra: [[196, 203, 189, 88, 0.60, 103], [116, 112, 74, 64, 0.72, 109],
             [214, 211, 194, 46, 0.84, 107], [150, 158, 96, 104, 0.92, 113]],
    rainforest: [[47, 74, 40, 78, 0.60, 127], [87, 133, 60, 48, 0.74, 131], [58, 45, 34, 52, 0.90, 137]],
    glade: [[111, 155, 61, 86, 0.56, 139], [127, 168, 74, 48, 0.72, 149], [90, 70, 48, 50, 0.92, 151]],
    badlands: [[74, 76, 80, 82, 0.62, 157], [189, 160, 104, 54, 0.74, 163], [110, 112, 86, 46, 0.86, 167]],
    savanna: [[155, 164, 94, 84, 0.62, 173], [168, 149, 92, 54, 0.74, 179], [141, 123, 78, 46, 0.84, 181]],
    swamp: [[62, 74, 51, 70, 0.58, 191], [140, 160, 78, 48, 0.72, 193], [111, 106, 82, 58, 0.84, 197]],
    bamboo: [[92, 112, 60, 74, 0.60, 199], [196, 186, 126, 52, 0.78, 211]],
    cherry: [[236, 206, 214, 60, 0.74, 223], [150, 180, 96, 82, 0.60, 227]],
    farmyard: [[150, 168, 92, 68, 0.58, 229], [142, 124, 86, 48, 0.80, 233]],
    /* worn patches where the dogs always run the same way round */
    dogpark: [[176, 164, 116, 54, 0.80, 241], [128, 192, 88, 80, 0.62, 251]]
  };

  /* v1.20: the blotches get the same lift as the ground under them -
     a touch more colour and light, so they read as sunny patches rather
     than stains */
  Object.keys(PATCH).forEach(function (k) {
    PATCH[k].forEach(function (q) {
      var m = (q[0] + q[1] + q[2]) / 3;
      for (var i = 0; i < 3; i++) q[i] = Math.max(0, Math.min(255, Math.round(m + (q[i] - m) * 1.3 + 8)));
    });
  });

  var POND_E = { cx: 3820, cy: 2980, rx: 460, ry: 300 };

  /* The Cattail Marsh's open water. A marsh is not one pond: it is a lot of
     small dark leads between the stands of cattail, and you fish from the
     edges of them. (v1.15 - Guin: "I cant fish in the marsh". She could not,
     because v1.14 built the marsh as land and forgot to put any water in it.) */
  var MARSH_POOLS = [
    { x: 3090, y: 3470, rx: 150, ry: 72 },
    { x: 3420, y: 3540, rx: 200, ry: 92 },
    { x: 3790, y: 3480, rx: 150, ry: 76 },
    { x: 4000, y: 3650, rx: 118, ry: 62 },
    { x: 3260, y: 3740, rx: 136, ry: 56 },
    { x: 3640, y: 3740, rx: 170, ry: 62 }
  ];

  /* the stream grows into a river and then opens into the estuary */
  var FLOW = [
    { x: 3720,  y: 1220,  w: 13, kind: STREAM },
    { x: 3900,  y: 1520,  w: 15, kind: STREAM },
    { x: 4100,  y: 1840,  w: 17, kind: STREAM },
    { x: 4260,  y: 2170, w: 20, kind: STREAM },
    { x: 4380,  y: 2520, w: 24, kind: STREAM },
    { x: 4570,  y: 2820, w: 31, kind: RIVER },
    { x: 4900,  y: 2990, w: 42, kind: RIVER },
    { x: 5280,  y: 3110, w: 52, kind: RIVER },
    { x: 5650,  y: 3190, w: 64, kind: RIVER },
    { x: 5990,  y: 3290, w: 82, kind: RIVER },
    { x: 6270,  y: 3480, w: 125, kind: ESTUARY },
    { x: 6490,  y: 3730, w: 180, kind: ESTUARY },
    { x: 6670,  y: 3870, w: 245, kind: ESTUARY }
  ];

  /* the sea fills everything below this line */
  function shoreY(x) {
    var u = x - 3200;
    var y = 4010 - (u / 4800) * 760
      + Math.sin(u * 0.0022) * 52
      + Math.sin(u * 0.0071 + 1.2) * 22;
    /* West of the river mouth the coast swings away south, so the dry side of
       the mountains never touches the sea. A desert with a beach would be a lie. */
    var w = (4200 - x) / 900;
    if (w > 0) y += w * w * 1400;
    return y;
  }

  /* [x, height above the tide line, rx, ry] - always on the shelf, never in the sea */
  var TIDEPOOLS = (function () {
    var defs = [
      [6960, 132, 62, 40], [7120, 214, 46, 32], [7320, 118, 74, 44],
      [7530, 196, 52, 36], [7720, 126, 64, 42], [7190, 322, 44, 30],
      [7470, 306, 50, 34]
    ];
    var out = [], i, d;
    for (i = 0; i < defs.length; i++) {
      d = defs[i];
      out.push({ x: d[0], y: shoreY(d[0]) - d[1], rx: d[2], ry: d[3] });
    }
    return out;
  })();

  var SHELF = { x0: 6820, x1: 8000, pad: 210 };

  /* The Mesa (v1.20 - Guin: "Mesa"). A table of dark basalt standing up out
     of the Scablands, the way the Ice Age Floods left flat-topped hills all
     over the Columbia Basin. The top is an ellipse; its south side is a
     cliff face you see from below; a switchback trail climbs the east end.
     Everything about it is worked out from these numbers. */
  var MESA = { cx: 880, cy: 2330, rx: 290, ry: 170, face: 66 };
  function mesaU(x) { return (x - MESA.cx) / MESA.rx; }
  function mesaV(x, y) {
    var u = (x - MESA.cx) / MESA.rx, v = (y - MESA.cy) / MESA.ry;
    return u * u + v * v;
  }
  function mesaEdge(x) {           // the south rim, where the cliff face starts
    var u = mesaU(x);
    return MESA.cy + MESA.ry * Math.sqrt(Math.max(0, 1 - u * u));
  }
  function mesaFaceH(x) {          // how tall the face is here (lower at the ends)
    var u = mesaU(x);
    return MESA.face * (0.3 + 0.7 * Math.sqrt(Math.max(0, 1 - u * u)));
  }
  /* the trail: a foot on the flat, a turn half way up the face, a top */
  var MESA_TRAIL = (function () {
    var x0 = MESA.cx + 175, x1 = MESA.cx + 235, x2 = MESA.cx + 150;
    return [
      { x: x0, y: mesaEdge(x0) + mesaFaceH(x0) + 26 },
      { x: x1, y: mesaEdge(x1) + mesaFaceH(x1) * 0.5 },
      { x: x2, y: mesaEdge(x2) - 32 }
    ];
  })();
  function segDist(px, py, a, b) {
    var dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy;
    var t = L ? GG.clamp(((px - a.x) * dx + (py - a.y) * dy) / L, 0, 1) : 0;
    var qx = a.x + dx * t - px, qy = a.y + dy * t - py;
    return Math.sqrt(qx * qx + qy * qy);
  }
  function onMesaTrail(x, y) {
    return segDist(x, y, MESA_TRAIL[0], MESA_TRAIL[1]) < 17 || segDist(x, y, MESA_TRAIL[1], MESA_TRAIL[2]) < 17;
  }
  function inMesaTop(x, y) { return mesaV(x, y) <= 1; }
  /* the whole footprint: the top, the rim, the face and the rubble below it */
  function inMesaFoot(x, y) {
    if (mesaV(x, y) < 1.5) return true;   // squared: about 1.22 radii out
    var u = mesaU(x);
    return Math.abs(u) < 1.05 && y > MESA.cy && y < mesaEdge(x) + mesaFaceH(x) + 40;
  }

  /* The footbridge near Shell Beach. It crosses the water where the river
     opens out into Gull Inlet, so she can walk over instead of all the way
     round - and she can fish off the side of it. Everything about it is
     worked out from these five numbers. */
  var BRIDGE = {
    x: 6057, y: 3343,        // mid-channel, where the river meets the beach
    ang: 2.167,              // square across the current, in radians
    len: 258,                // end to end, with a landing on the sand each side
    w: 34                    // how wide the deck is
  };
  BRIDGE.dx = Math.cos(BRIDGE.ang); BRIDGE.dy = Math.sin(BRIDGE.ang);
  BRIDGE.ax = BRIDGE.x - BRIDGE.dx * BRIDGE.len / 2;
  BRIDGE.ay = BRIDGE.y - BRIDGE.dy * BRIDGE.len / 2;
  BRIDGE.bx = BRIDGE.x + BRIDGE.dx * BRIDGE.len / 2;
  BRIDGE.by = BRIDGE.y + BRIDGE.dy * BRIDGE.len / 2;

  /* Things that are part of the ground rather than standing on it. They are
     painted before anything that walks, and never sorted by depth. */
  var FLAT = { lilypad: 1, wetrock: 1, pebbles: 1, kelp: 1, soilCrust: 1, snowPatch: 1,
    duckweed: 1, petalDrift: 1, scabPothole: 1, currentRipple: 1, acorns: 1,
    tennisBall: 1, dogBowl: 1, boneToy: 1, dipDeck: 1, trackMud: 1, rockSpot: 1, leafSpot: 1,
    floralclock: 1 };   // v1.416.1: the floral clock's bed lies flat on the grass, under her feet

  var MS = 8;   // water mask resolution, in pixels

  /* Props that stand tall enough to hide what is just behind (north of) them. */
  var TALL = { tree: 1, pine: 1, willow: 1, appleTree: 1, blackSpruce: 1, subalpineFir: 1,
    mossyTrunk: 1, cherryTree: 1, bamboo: 1, basaltColumn: 1, garryOak: 1, oakSnag: 1, snag: 1,
    vineMaple: 1, krummholz: 1, cliffOak: 1 };
  /* how far a tall prop's crown spreads to each side, in units of its r */
  var WIDE = { garryOak: 1.7, basaltColumn: 1.7, cherryTree: 1.5, willow: 1.3, mossyTrunk: 1.0 };
  /* Small non-solid scenery that may be cleared away from round a plant to pick. */
  var DECO = { flower: 1, tulip: 1, grassTuft: 1, mushroom: 1, fireweed: 1, woodSorrel: 1,
    swordFern: 1, mossCampion: 1, pearly: 1, bracken: 1, heather: 1, lupine: 1, pasque: 1,
    balsamroot: 1, bunchgrass: 1 };

  /* The standing props are kept in columns this wide, each in y order, so a
     frame only looks at the few columns on screen and binary-searches to
     the rows it needs instead of walking all fifteen thousand props. */
  var PCOL = 256;
  /* How far a prop's paint reaches from its base (x, y), measured over every
     prop type: up to ~202 px above it (the tallest trees), ~45 below and
     ~109 to the side. So a prop whose base is up to 215 px BELOW the bottom
     of the screen can still reach up into it, and one more than 55 px above
     the top cannot. */
  var CULL_UP = 55, CULL_DOWN = 215, CULL_SIDE = 120;
  /* the collision grid, 200 px squares, numbered rather than keyed by string */
  var GS = 200, GPAD = 2, GCOLS = Math.ceil(COLS * CELL / GS) + GPAD * 2;
  function gkey(gx, gy) { return (gy + GPAD) * GCOLS + (gx + GPAD); }
  /* v1.48.1: the props sorted into squares CS across, for the builders
     that hunt for a clear patch of ground (mud for tracks, rocks, leaves).
     Each of them used to file every prop in the world under a key made of
     words, which is slow to make and slow to look up; numbers are quick.
     The props come back in exactly the same order as before. */
  function propBuckets(props, CS) {
    /* v1.70.1: the squares over the world (and two more all round) are a
       plain list, not a Map; anything further out still goes in a Map. The
       lists and the order of the props in them are exactly as before. */
    var PAD = 2, BW = Math.ceil(COLS * CELL / CS) + PAD * 2, BH = Math.ceil(ROWS * CELL / CS) + PAD * 2;
    var A = new Array(BW * BH), X = null, OFF = 512, M = 4096, floor = Math.floor, i, L;
    function at(a, b) {
      var u = a + PAD, v = b + PAD;
      if (u >= 0 && u < BW && v >= 0 && v < BH) return A[v * BW + u];
      return X ? X.get((a + OFF) * M + (b + OFF)) : undefined;
    }
    for (i = 0; i < props.length; i++) {
      var q = props[i], ga = floor(q.x / CS), gb = floor(q.y / CS), u = ga + PAD, v = gb + PAD;
      if (u >= 0 && u < BW && v >= 0 && v < BH) {
        L = A[v * BW + u];
        if (!L) A[v * BW + u] = L = [];
      } else {
        if (!X) X = new Map();
        var k = (ga + OFF) * M + (gb + OFF);
        L = X.get(k);
        if (!L) X.set(k, L = []);
      }
      L.push(q);
    }
    var get = function (x, y) {
      var r = [], gx = floor(x / CS), gy = floor(y / CS);
      for (var a = gx - 1; a <= gx + 1; a++) for (var b = gy - 1; b <= gy + 1; b++) {
        var L = at(a, b);
        if (L) for (var j = 0; j < L.length; j++) r.push(L[j]);
      }
      return r;
    };
    /* v1.52.1: the same props, as the up to nine lists they sit in, without
       copying them into a new list each time (the list it gives is reused) */
    var LS = [];
    get.lists = function (x, y) {
      var gx = floor(x / CS), gy = floor(y / CS);
      LS.length = 0;
      for (var a = gx - 1; a <= gx + 1; a++) for (var b = gy - 1; b <= gy + 1; b++) {
        var L = at(a, b);
        if (L) LS.push(L);
      }
      return LS;
    };
    /* the lists holding every prop with x0 <= x <= x1 and y0 <= y <= y1
       (and others round them) */
    get.box = function (x0, y0, x1, y1) {
      var ga = floor(x0 / CS), gb = floor(x1 / CS), ha = floor(y0 / CS), hb = floor(y1 / CS);
      LS.length = 0;
      for (var a = ga; a <= gb; a++) for (var b = ha; b <= hb; b++) {
        var L = at(a, b);
        if (L) LS.push(L);
      }
      return LS;
    };
    /* the biggest solid prop, for working out how far one can reach */
    var rmax = 0;
    for (i = 0; i < props.length; i++) if (props[i].solid && props[i].r > rmax) rmax = props[i].r;
    get.rmax = rmax;
    return get;
  }
  /* the ground is sampled every GSTEP px (GPADC extra cells round each
     chunk so the smoothing at its edges matches the next chunk) */
  var GSTEP = 8, GPADC = 2, GRAIN = 0;
  /* how many ground chunks to keep painted (each is 400x400) */
  var CHUNK_CAP = 40;

  function lowerBound(a, v) {
    var lo = 0, hi = a.length;
    while (lo < hi) { var m = (lo + hi) >> 1; if (a[m] < v) lo = m + 1; else hi = m; }
    return lo;
  }

  var World = GG.World = {
    CELL: CELL, COLS: COLS, ROWS: ROWS,
    W: COLS * CELL, H: ROWS * CELL,
    HOUSE: { x: 4720, y: 2440, w: 150 },
    DOOR: { x: 4720, y: 2446 },
    KIND: { NONE: NONE, POND: POND, STREAM: STREAM, RIVER: RIVER, ESTUARY: ESTUARY, SEA: SEA, TIDEPOOL: TIDEPOOL, MARSH: MARSH },
    marshPools: MARSH_POOLS,
    props: [], solids: [], hive: null, grid: {}, gridN: [], chunks: null,
    caveMouth: null, bootBrush: null,
    telescopes: [],      // v1.21: where she can look up at the night sky
    board: null,         // v1.22: the Favour Board by the cottage
    mothSheet: null,     // v1.26: the white sheet by the creek, for moths at night
    beeHotel: null,      // v1.29: the bee hotel at the corner of her front garden
    dipDeck: null,       // v1.30: the pond-dipping platform on the Lily Pond
    CHUNK: 400,
    pond: POND_E,
    flow: FLOW,
    tidepools: TIDEPOOLS,
    bridge: BRIDGE,

    /* Is this point on the footbridge deck? Walking on it is the whole
       point, so it beats the deep water underneath. */
    onBridge: function (x, y, pad) {
      var B = BRIDGE;
      var ox = x - B.x, oy = y - B.y;
      var along = ox * B.dx + oy * B.dy;
      var across = -ox * B.dy + oy * B.dx;
      var p = pad || 0;
      return Math.abs(along) <= B.len / 2 + p && Math.abs(across) <= B.w / 2 + p;
    },
    /* v1.30: is this point on the pond-dipping platform? A negative pad
       keeps her that far in from its edges. */
    onDeck: function (x, y, pad) {
      var D = this.dipDeck;
      if (!D) return false;
      var p = pad || 0;
      return x >= D.x0 - p && x <= D.x1 + p && y >= D.y0 - p && y <= D.y1 + p;
    },

    /* ---------- water ---------- */
    _kindAtRaw: function (x, y) {
      var i;
      // tidepools first - they sit close to the tide line and must win it
      for (i = 0; i < TIDEPOOLS.length; i++) {
        var p = TIDEPOOLS[i];
        var ex = (x - p.x) / p.rx, ey = (y - p.y) / p.ry;
        var e2 = ex * ex + ey * ey;
        /* the wobble below is never more than 1.15, so past that nothing
           can be inside - skip the noise (an exact shortcut, same mask) */
        if (e2 >= 1.15) continue;
        var wb = 1 + (GG.noise2(x / 40, y / 40, 19) - 0.5) * 0.3;
        if (e2 < wb) return TIDEPOOL;
      }
      // stream / river / estuary
      var best = 1e9, bestKind = NONE;
      for (i = 0; i < FLOW.length - 1; i++) {
        var a = FLOW[i], b = FLOW[i + 1];
        var vx = b.x - a.x, vy = b.y - a.y;
        var t = ((x - a.x) * vx + (y - a.y) * vy) / (vx * vx + vy * vy);
        t = t < 0 ? 0 : (t > 1 ? 1 : t);
        var px = a.x + vx * t, py = a.y + vy * t;
        var d = Math.sqrt((x - px) * (x - px) + (y - py) * (y - py));
        var w = a.w + (b.w - a.w) * t;
        /* The wobble can widen the channel by at most 17%. If even that
           could not beat what is already found (or get below zero, which is
           all the answer cares about), the noise cannot change anything. */
        if (d - w * 1.17 >= Math.min(best, 0)) continue;
        w *= 1 + (GG.noise2(x / 70, y / 70, 11) - 0.5) * 0.34;
        if (d - w < best) { best = d - w; bestKind = (t > 0.5 ? b.kind : a.kind); }
      }
      if (best < 0) return bestKind;
      // the pond
      var dx = (x - POND_E.cx) / POND_E.rx, dy = (y - POND_E.cy) / POND_E.ry;
      var pd2 = dx * dx + dy * dy;
      if (pd2 < 1.08) {
        var wob = 1 + (GG.noise2(x / 90, y / 90, 3) - 0.5) * 0.16;
        if (pd2 < wob) return POND;
      }
      // the marsh leads, with ragged reedy edges
      for (i = 0; i < MARSH_POOLS.length; i++) {
        var m = MARSH_POOLS[i];
        var mx = (x - m.x) / m.rx, my = (y - m.y) / m.ry;
        var m2 = mx * mx + my * my;
        if (m2 >= 1.21) continue;
        var mw = 1 + (GG.noise2(x / 46, y / 46, 29) - 0.5) * 0.42;
        if (m2 < mw) return MARSH;
      }
      // and the sea fills everything below the tide line
      if (y > shoreY(x)) return SEA;
      return NONE;
    },

    /* v1.32.1: the same answer as _kindAtRaw for every cell of the mask, but
       quicker. Each row of cells only asks about the tidepools, bits of stream,
       pond and marsh pools that could reach it, and each of those only within
       its own reach from side to side. Everything left out is something
       _kindAtRaw would have skipped anyway, and the order is the same, so the
       mask comes out exactly as before. */
    _fillMask: function (kind, mw, mh) {
      var x, y, i, n, row = 0;
      var sy = new Float64Array(mw);
      for (x = 0; x < mw; x++) sy[x] = shoreY(x * MS + MS / 2);
      /* v1.70.1: a plain cell is the sea below the tide line and land above
         it. Going down the rows, a cell only ever turns from land to sea, so
         one row of plain cells is kept and the cells whose tide line the row
         has just passed are turned; each row starts as a copy of it, and
         only the stretches that the water can reach are worked out. */
      var base = new Uint8Array(mw), byShore = [], turned = 0;
      for (x = 0; x < mw; x++) byShore.push(x);
      byShore.sort(function (a, b) { var p = sy[a] === sy[a] ? sy[a] : Infinity, q = sy[b] === sy[b] ? sy[b] : Infinity; return p - q || a - b; });
      var tp = [], sg = [], mp = [], span = [], sp = new Int32Array(2 * (TIDEPOOLS.length + FLOW.length + MARSH_POOLS.length + 2));
      /* v1.70.1: the same wobble, each kept by its own noise that remembers
         the square it used last; along a row the cells, 8 px apart, mostly
         fall in the square before, so its corners are not worked out again.
         Every value is exactly what GG.noise2 gives. */
      var nTide = GG.noiseCache(19), nFlow = GG.noiseCache(11), nPond = GG.noiseCache(3), nMarsh = GG.noiseCache(29);
      for (y = 0; y < mh; y++) {
        var cy = y * MS + MS / 2;
        tp.length = 0; sg.length = 0; mp.length = 0;
        for (i = 0; i < TIDEPOOLS.length; i++) {
          var p = TIDEPOOLS[i];
          if (Math.abs(cy - p.y) < p.ry * 1.08 + 1) tp.push(p, p.x - p.rx * 1.08 - 1, p.x + p.rx * 1.08 + 1);
        }
        for (i = 0; i < FLOW.length - 1; i++) {
          var a = FLOW[i], b = FLOW[i + 1], reach = Math.max(a.w, b.w) * 1.17 + 1;
          if (cy < Math.min(a.y, b.y) - reach || cy > Math.max(a.y, b.y) + reach) continue;
          sg.push(a, b, Math.min(a.x, b.x) - reach, Math.max(a.x, b.x) + reach);
        }
        var pondRow = Math.abs(cy - POND_E.cy) < POND_E.ry * 1.04 + 1;
        var px0 = POND_E.cx - POND_E.rx * 1.04 - 1, px1 = POND_E.cx + POND_E.rx * 1.04 + 1;
        for (i = 0; i < MARSH_POOLS.length; i++) {
          var m = MARSH_POOLS[i];
          if (Math.abs(cy - m.y) < m.ry * 1.1 + 1) mp.push(m, m.x - m.rx * 1.1 - 1, m.x + m.rx * 1.1 + 1);
        }
        row = y * mw;
        /* v1.53.1: the stretches of this row that any tidepool, bit of
           stream, the pond or a marsh pool can reach, in cells, a cell wider
           each side to be safe and merged where they overlap. Every cell
           outside them would skip all of those checks anyway, so it is the
           sea below the tide line or plain land, set straight away. */
        span.length = 0;
        for (n = 0; n < tp.length; n += 3) span.push(tp[n + 1], tp[n + 2]);
        for (n = 0; n < sg.length; n += 4) span.push(sg[n + 2], sg[n + 3]);
        if (pondRow) span.push(px0, px1);
        for (n = 0; n < mp.length; n += 3) span.push(mp[n + 1], mp[n + 2]);
        var ns = 0;
        for (n = 0; n < span.length; n += 2) {
          var lo = Math.floor((span[n] - MS / 2) / MS) - 1, hi = Math.ceil((span[n + 1] - MS / 2) / MS) + 1;
          if (lo < 0) lo = 0;
          if (hi > mw - 1) hi = mw - 1;
          if (hi < lo) continue;
          /* insertion into the sorted, merged list in sp */
          var j = ns;
          while (j > 0 && sp[j * 2 - 2] > lo) { sp[j * 2] = sp[j * 2 - 2]; sp[j * 2 + 1] = sp[j * 2 - 1]; j--; }
          sp[j * 2] = lo; sp[j * 2 + 1] = hi; ns++;
        }
        var nm = 0;
        for (n = 0; n < ns; n++) {
          if (nm > 0 && sp[n * 2] <= sp[nm * 2 - 1] + 1) { if (sp[n * 2 + 1] > sp[nm * 2 - 1]) sp[nm * 2 - 1] = sp[n * 2 + 1]; }
          else { sp[nm * 2] = sp[n * 2]; sp[nm * 2 + 1] = sp[n * 2 + 1]; nm++; }
        }
        while (turned < mw && sy[byShore[turned]] < cy) base[byShore[turned++]] = SEA;
        kind.set(base, row);
        for (var si = 0; si < nm; si++) for (x = sp[si * 2]; x <= sp[si * 2 + 1]; x++) {
          var cx = x * MS + MS / 2, k = -1;
          /* tidepools first, as in _kindAtRaw */
          for (n = 0; n < tp.length; n += 3) {
            if (cx < tp[n + 1] || cx > tp[n + 2]) continue;
            var q = tp[n], ex = (cx - q.x) / q.rx, ey = (cy - q.y) / q.ry, e2 = ex * ex + ey * ey;
            if (e2 >= 1.15) continue;
            if (e2 < 1 + (nTide(cx / 40, cy / 40) - 0.5) * 0.3) { k = TIDEPOOL; break; }
          }
          if (k < 0) {
            /* v1.55.1: the wobble depends only on the spot, so it is worked
               out once here, the first time a stream needs it, not again
               for every stretch of stream that passes near */
            var best = 1e9, bestKind = NONE, sw = 0;
            for (n = 0; n < sg.length; n += 4) {
              if (cx < sg[n + 2] || cx > sg[n + 3]) continue;
              var A = sg[n], B = sg[n + 1];
              var vx = B.x - A.x, vy = B.y - A.y;
              var t = ((cx - A.x) * vx + (cy - A.y) * vy) / (vx * vx + vy * vy);
              t = t < 0 ? 0 : (t > 1 ? 1 : t);
              var qx = A.x + vx * t, qy = A.y + vy * t;
              var d = Math.sqrt((cx - qx) * (cx - qx) + (cy - qy) * (cy - qy));
              var w = A.w + (B.w - A.w) * t;
              if (d - w * 1.17 >= Math.min(best, 0)) continue;
              if (sw === 0) sw = 1 + (nFlow(cx / 70, cy / 70) - 0.5) * 0.34;
              w *= sw;
              if (d - w < best) { best = d - w; bestKind = (t > 0.5 ? B.kind : A.kind); }
            }
            if (best < 0) k = bestKind;
          }
          if (k < 0 && pondRow && cx >= px0 && cx <= px1) {
            var dx = (cx - POND_E.cx) / POND_E.rx, dy = (cy - POND_E.cy) / POND_E.ry, pd2 = dx * dx + dy * dy;
            if (pd2 < 1.08 && pd2 < 1 + (nPond(cx / 90, cy / 90) - 0.5) * 0.16) k = POND;
          }
          if (k < 0) {
            for (n = 0; n < mp.length; n += 3) {
              if (cx < mp[n + 1] || cx > mp[n + 2]) continue;
              var M = mp[n], mx = (cx - M.x) / M.rx, my = (cy - M.y) / M.ry, m2 = mx * mx + my * my;
              if (m2 >= 1.21) continue;
              if (m2 < 1 + (nMarsh(cx / 46, cy / 46) - 0.5) * 0.42) { k = MARSH; break; }
            }
          }
          if (k < 0) k = cy > sy[x] ? SEA : NONE;
          kind[row + x] = k;
        }
      }
    },

    buildWater: function () {
      var mw = this.MW = Math.ceil(this.W / MS), mh = this.MH = Math.ceil(this.H / MS);
      var kind = this.mask = new Uint8Array(mw * mh);
      var x, y, i;
      this._fillMask(kind, mw, mh);
      /* v1.53.1: a diagonal step here costs 2, the same as one step across
         and one down, so every distance is just the cells across plus the
         cells up or down to the nearest matching cell. That can be worked
         out in two easy goes: along each row both ways, then down and back
         up the columns, a row at a time. Each go is one simple sweep, and
         the distances come out exactly as before. */
      /* v1.55.1: which kinds of water each row holds, one bit for each */
      var rowBits = new Uint8Array(mh);
      for (y = 0, i = 0; y < mh; y++) {
        var bits = 0;
        for (x = 0; x < mw; x++, i++) bits |= 1 << kind[i];
        rowBits[y] = bits;
      }
      function chamfer(test) {
        var d = new Uint16Array(mw * mh);
        var BIG = 9999, T = new Uint16Array(8), n = d.length, ci, v, run, end, want = 0;
        /* asked once for each of the eight kinds, not once for every cell */
        for (ci = 0; ci < 8; ci++) { T[ci] = test(ci) ? 0 : BIG; if (!T[ci]) want |= 1 << ci; }
        /* v1.55.1: a row with none of the wanted kinds comes out of both row
           goes all BIG, so it is simply filled; and the column goes need
           not start above the first row with one, or below the last, as
           nothing there can change. The distances are exactly as before. */
        var first = -1, last = -1;
        for (var row = 0, ry = 0; row < n; row += mw, ry++) {
          end = row + mw;
          if (!(rowBits[ry] & want)) { d.fill(BIG, row, end); continue; }
          if (first < 0) first = ry;
          last = ry;
          for (run = BIG, ci = row; ci < end; ci++) {
            v = T[kind[ci]];
            if (run + 1 < v) v = run + 1;
            d[ci] = run = v;
          }
          for (run = BIG, ci = end - 1; ci >= row; ci--) {
            v = d[ci];
            if (run + 1 < v) v = run + 1;
            d[ci] = run = v;
          }
        }
        if (first < 0) return d;
        for (ci = (first + 1) * mw; ci < n; ci++) { v = d[ci - mw] + 1; if (v < d[ci]) d[ci] = v; }
        for (ci = last * mw - 1; ci >= 0; ci--) { v = d[ci + mw] + 1; if (v < d[ci]) d[ci] = v; }
        return d;
      }
      this.dShore = chamfer(function (k) { return k === NONE; });          // water: how deep
      this.dSea = chamfer(function (k) { return k === SEA || k === ESTUARY; });
      this.dRiver = chamfer(function (k) { return k === STREAM || k === RIVER; });
      this.dPool = chamfer(function (k) { return k === TIDEPOOL; });
      this._buildSoftBox();
    },
    /* v1.51.1: biomeAt looks up the place again at a point up to 97 px away
       (the wobble), and keeps that answer only when it is a plain place from
       the map, a pond or the marsh. So in a 32 px square whose squares up to
       four away all lie in the same map place, with no pond or marsh water
       in any of them, the wobbled answer is always that place or one biomeAt
       throws away: the answer is the plain one, with no wobble to work out.
       _softMemo holds, for each square, that place (an index into
       _softNames) or 1 where the wobble must be worked out. */
    _buildSoftBox: function () {
      var SG = 32, per = CELL / SG, SC = this._softCols = Math.ceil(this.W / SG), SR = this._softRows = Math.ceil(this.H / SG);
      var memo = this._softMemo = new Uint8Array(SC * SR);
      var names = this._softNames = [null, null], codes = {}, sx, sy, r, c, i, v;
      /* the map places, as numbers */
      var code = new Uint8Array(COLS * ROWS);
      for (r = 0; r < ROWS; r++) {
        for (c = 0; c < COLS; c++) {
          var L = MAP[r][c];
          if (!codes[L]) { codes[L] = names.length; names.push(LETTER[L]); }
          code[r * COLS + c] = codes[L];
        }
      }
      /* the map columns and rows that the squares four either way reach */
      var c0 = new Int16Array(SC), c1 = new Int16Array(SC), r0 = new Int16Array(SR), r1 = new Int16Array(SR);
      for (sx = 0; sx < SC; sx++) { c0[sx] = Math.min(COLS - 1, Math.floor(Math.max(0, sx - 4) / per)); c1[sx] = Math.min(COLS - 1, Math.floor(Math.min(SC - 1, sx + 4) / per)); }
      for (sy = 0; sy < SR; sy++) { r0[sy] = Math.min(ROWS - 1, Math.floor(Math.max(0, sy - 4) / per)); r1[sy] = Math.min(ROWS - 1, Math.floor(Math.min(SR - 1, sy + 4) / per)); }
      /* along each map row: the one place across each square's reach, or 1 */
      var hu = new Uint8Array(ROWS * SC);
      for (r = 0; r < ROWS; r++) {
        for (sx = 0; sx < SC; sx++) {
          v = code[r * COLS + c0[sx]];
          for (c = c0[sx] + 1; c <= c1[sx]; c++) if (code[r * COLS + c] !== v) { v = 1; break; }
          hu[r * SC + sx] = v;
        }
      }
      /* down: rows of squares that reach the same map rows come out the same,
         so each is worked out once and copied */
      var line = new Uint8Array(SC), lastA = -1, lastB = -1;
      for (sy = 0; sy < SR; sy++) {
        if (r0[sy] !== lastA || r1[sy] !== lastB) {
          lastA = r0[sy]; lastB = r1[sy];
          for (sx = 0; sx < SC; sx++) {
            v = hu[lastA * SC + sx];
            for (r = lastA + 1; r <= lastB && v > 1; r++) if (hu[r * SC + sx] !== v) v = 1;
            line[sx] = v;
          }
        }
        memo.set(line, sy * SC);
      }
      /* pond and marsh water is only ever put down inside the pond's and the
         marsh pools' own boxes (_fillMask), so only those are looked through;
         a square with some in it, and every square four round it, is out */
      var M = this.mask, mw = this.MW, mh = this.MH, mper = SG / MS, done = new Uint8Array(SC * SR), k, a, b;
      var boxes = [POND_E.cx, POND_E.cy, POND_E.rx * 1.04 + 1, POND_E.ry * 1.04 + 1];
      for (i = 0; i < MARSH_POOLS.length; i++) {
        var mq = MARSH_POOLS[i];
        boxes.push(mq.x, mq.y, mq.rx * 1.1 + 1, mq.ry * 1.1 + 1);
      }
      for (i = 0; i < boxes.length; i += 4) {
        var x0 = Math.max(0, Math.floor((boxes[i] - boxes[i + 2]) / MS) - 1), x1 = Math.min(mw - 1, Math.ceil((boxes[i] + boxes[i + 2]) / MS) + 1);
        var y0 = Math.max(0, Math.floor((boxes[i + 1] - boxes[i + 3]) / MS) - 1), y1 = Math.min(mh - 1, Math.ceil((boxes[i + 1] + boxes[i + 3]) / MS) + 1);
        for (var my = y0; my <= y1; my++) {
          for (var mx = x0; mx <= x1; mx++) {
            k = M[my * mw + mx];
            if (k !== POND && k !== MARSH) continue;
            sx = Math.min(SC - 1, (mx / mper) | 0); sy = Math.min(SR - 1, (my / mper) | 0);
            /* the rest of this square's cells on this row need no look */
            var to = (sx + 1) * mper - 1;
            if (!done[sy * SC + sx]) {
              done[sy * SC + sx] = 1;
              a = Math.max(0, sx - 4); b = Math.min(SC - 1, sx + 4) + 1;
              for (var ry = Math.max(0, sy - 4); ry <= Math.min(SR - 1, sy + 4); ry++) memo.fill(1, ry * SC + a, ry * SC + b);
            }
            if (to > mx) mx = to;
          }
        }
      }
    },
    _softAt: function (sx, sy) { return this._softMemo[sy * this._softCols + sx]; },

    maskIndex: function (x, y) {
      var mx = (x / MS) | 0, my = (y / MS) | 0;
      if (mx < 0) mx = 0; if (my < 0) my = 0;
      if (mx >= this.MW) mx = this.MW - 1;
      if (my >= this.MH) my = this.MH - 1;
      return my * this.MW + mx;
    },
    waterKind: function (x, y) { return this.mask[this.maskIndex(x, y)]; },
    isWater: function (x, y) { return this.mask[this.maskIndex(x, y)] !== NONE; },
    /* The stream and the tidepools are shallow enough to paddle through.
       Everything else is over her wellies. */
    isDeepWater: function (x, y) {
      var k = this.mask[this.maskIndex(x, y)];
      return k !== NONE && k !== TIDEPOOL && k !== STREAM;
    },
    /* 0 at the edge, 1 well out in the middle */
    waterDepth: function (x, y) {
      var i = this.maskIndex(x, y);
      if (this.mask[i] === NONE) return -1;
      return Math.min(1, this.dShore[i] / 9);
    },
    shoreY: shoreY,

    /* ---------- biomes ---------- */
    biomeLetter: function (x, y) {
      var cx = GG.clamp(Math.floor(x / CELL), 0, COLS - 1);
      var cy = GG.clamp(Math.floor(y / CELL), 0, ROWS - 1);
      return MAP[cy][cx];
    },
    biomeRaw: function (x, y) {
      var i = this.maskIndex(x, y);
      if (this.mask[i] !== NONE) {
        if (this.mask[i] === TIDEPOOL) return 'shore';
        if (this.mask[i] === SEA || this.mask[i] === ESTUARY) return 'beach';
        if (this.mask[i] === POND) return 'pond';
        if (this.mask[i] === MARSH) return 'swamp';
        return 'riverbank';
      }
      /* The inland edges of the sand and the rock wander about a bit, so the
         shore does not end in a ruler-straight line. The water edge itself
         stays exact. */
      /* v1.51.1: the wobble is under 10 either way, so well away from the
         sea, the pools and the river it cannot change the answer, and the
         noise is only worked out near them */
      var wob = 0;
      if (!(this.dSea[i] >= 40 && this.dPool[i] >= 18 && this.dRiver[i] >= 22)) wob = (GG.noise2(x / 78, y / 78, 31) - 0.5) * 20;
      if (x > SHELF.x0 - 120 && this.dSea[i] < 30 + wob) return 'shore';
      if (this.dPool[i] < 13 + wob * 0.5) return 'shore';
      if (this.dSea[i] < 26 + wob) return 'beach';
      if (this.dRiver[i] < 15 + wob * 0.7) return 'riverbank';
      if (inMesaTop(x, y)) return 'mesa';
      return LETTER[this.biomeLetter(x, y)];
    },
    biomeAt: function (x, y) {
      // the water-led biomes must not wobble, or the sand walks into the sea
      var hard = this.biomeRaw(x, y);
      if (hard === 'beach' || hard === 'shore' || hard === 'riverbank' || hard === 'pond' || hard === 'mesa') return hard;
      /* v1.51.1: the wobble only after that, so the sea, the beach and the
         river skip its four noise sums; and none at all where it cannot
         change the answer (see _buildSoftBox) */
      if (this._softMemo) {
        var sx = (x / 32) | 0, sy = (y / 32) | 0, SC = this._softCols;
        if (sx < 0) sx = 0; else if (sx >= SC) sx = SC - 1;
        if (sy < 0) sy = 0; else if (sy >= this._softRows) sy = this._softRows - 1;
        var sv = this._softMemo[sy * SC + sx];
        if (sv > 1 && this._softNames[sv] === hard) return hard;
      }
      var wx = x + (GG.noise2(x / 110, y / 110, 7) - 0.5) * 150 + (GG.noise2(x / 34, y / 34, 17) - 0.5) * 44;
      var wy = y + (GG.noise2(x / 110, y / 110, 13) - 0.5) * 150 + (GG.noise2(x / 34, y / 34, 23) - 0.5) * 44;
      var soft = this.biomeRaw(wx, wy);
      if (soft === 'beach' || soft === 'shore' || soft === 'riverbank' || soft === 'mesa') return hard;
      return soft;
    },

    placeName: function (x, y) {
      var k = this.waterKind(x, y);
      if (k === SEA) return 'The Open Sea';
      if (k === ESTUARY) return 'Gull Inlet';
      if (k === RIVER) return 'Winding River';
      if (k === STREAM) return 'Pebble Stream';
      if (k === TIDEPOOL) return 'The Tidepools';
      if (k === POND) return 'Lily Pond';
      if (k === MARSH) return 'Cattail Marsh';
      if (inMesaFoot(x, y) || onMesaTrail(x, y)) return 'The Mesa';
      return {
        meadow: 'Sunny Meadow', garden: 'Flower Garden', forest: 'Whispering Woods',
        pond: 'Lily Pond', hill: 'Pebble Hills', orchard: 'Apple Orchard',
        riverbank: 'Riverbank', beach: 'Shell Beach', shore: 'The Tidepools',
        desert: 'Sagebrush Desert', mountain: 'Cloudtop Ridge', taiga: 'Spruce Taiga',
        tundra: 'Lichen Tundra', rainforest: 'Mossy Rainforest', glade: 'Golden Glade',
        badlands: 'The Scablands', savanna: 'Oak Savanna', swamp: 'Cattail Marsh',
        bamboo: 'Bamboo Grove', cherry: 'Cherry Grove', birdtown: 'Bird Town',
        farmyard: 'The Farmyard', dogpark: 'Dog’s Paradise', mesa: 'The Mesa'
      }[this.biomeRaw(x, y)];
    },

    /* ---------- building ---------- */
    build: function () {
      this._bioMemo = null;   // v1.47.1: the painted places are worked out afresh for a new world
      this.buildWater();
      this.props = []; this.solids = []; this.gridN = []; this._colliders = []; this._solidStale = false;
      var rnd = GG.mulberry32(20260912);
      var self = this;

      var skipAdd = false, inMain = false;
      function add(type, x, y, r, solid, rad, extra) {
        var p = { type: type, x: x, y: y, r: r, seed: rnd(), solid: !!solid, rad: rad || 0 };
        if (skipAdd) return p;
        /* The scattered things (not the hand-placed ones) do not go down
           on top of a solid thing already there: two trees growing out of
           one trunk looks broken. The dice are still rolled, so nothing
           else on the map moves. */
        if (inMain && p.solid && self.blocked(x, y, p.rad * 0.6)) return p;
        if (extra) for (var k in extra) p[k] = extra[k];
        self.props.push(p);
        if (p.solid) self._addSolid(p);
        return p;
      }

      var HOUSE = this.HOUSE;
      function nearHouse(x, y, pad) {
        return Math.abs(x - HOUSE.x) < HOUSE.w * 0.7 + (pad || 0) &&
               y > HOUSE.y - HOUSE.w * 1.3 - (pad || 0) && y < HOUSE.y + 60 + (pad || 0);
      }

      var FLOWER_COLS = ['#ff8fb0', '#ffd45c', '#c39bff', '#ff9a5c', '#fff0a8', '#8fd8ff', '#ff6f91'];

      inMain = true;
      for (var i = 0; i < 28000; i++) {
        var x = rnd() * this.W, y = rnd() * this.H;
        if (this.isWater(x, y)) continue;
        if (nearHouse(x, y, 40)) continue;
        if (this.onBridge(x, y, 26)) continue;
        var b = this.biomeAt(x, y);
        /* Dog's Paradise (v1.18) was meadow before it was a park. It still
           rolls the meadow's dice, so nothing anywhere else on the map moves,
           but it keeps none of what it rolls: the park is laid out by hand
           further down. */
        skipAdd = b === 'dogpark';
        if (skipAdd) b = 'meadow';
        /* the Mesa (v1.20) was Scablands before: same dice, nothing kept */
        if (b === 'mesa' || mesaV(x, y) < 3.4 || inMesaFoot(x, y)) { skipAdd = true; if (b === 'mesa') b = 'badlands'; }
        var v = rnd();

        if (b === 'forest') {
          if (v < 0.125) add('tree', x, y, 34 + rnd() * 16, true, 14);
          else if (v < 0.185) add('pine', x, y, 40 + rnd() * 18, true, 12);
          else if (v < 0.235) add('bush', x, y, 22 + rnd() * 8, true, 13);
          else if (v < 0.325) add('mushroom', x, y, 12 + rnd() * 5);
          else if (v < 0.355) add('log', x, y, 22 + rnd() * 8, true, 18);
          else if (v < 0.385) add('stump', x, y, 18 + rnd() * 5, true, 14);
          else if (v < 0.78) add('grassTuft', x, y, 14 + rnd() * 7);
          else if (v < 0.86) add('flower', x, y, 10 + rnd() * 4, false, 0, { col: '#e9e2ff' });
        } else if (b === 'orchard') {
          if (v < 0.10) add('appleTree', x, y, 46 + rnd() * 14, true, 15);
          /* the berry rows at the ends of the orchard, and the low patch */
          else if (v < 0.20) add('berryBush', x, y, 22 + rnd() * 7, true, 13);
          else if (v < 0.215) add('fruitPatch', x, y, 17 + rnd() * 5);
          else if (v < 0.62) add('grassTuft', x, y, 13 + rnd() * 6);
          else if (v < 0.72) add('flower', x, y, 11 + rnd() * 4, false, 0, { col: GG.pick(FLOWER_COLS) });
        } else if (b === 'garden') {
          if (v < 0.035) add('tree', x, y, 38 + rnd() * 10, true, 14);
          else if (v < 0.07) add('bush', x, y, 20 + rnd() * 6, true, 12);
          else if (v < 0.42) add('tulip', x, y, 12 + rnd() * 5, false, 0, { col: GG.pick(FLOWER_COLS) });
          else if (v < 0.72) add('flower', x, y, 12 + rnd() * 5, false, 0, { col: GG.pick(FLOWER_COLS) });
          else if (v < 0.92) add('grassTuft', x, y, 12 + rnd() * 6);
        } else if (b === 'meadow') {
          if (v < 0.018) add('tree', x, y, 40 + rnd() * 16, true, 14);
          else if (v < 0.035) add('bush', x, y, 20 + rnd() * 7, true, 12);
          else if (v < 0.26) add('flower', x, y, 11 + rnd() * 5, false, 0, { col: GG.pick(FLOWER_COLS) });
          else if (v < 0.80) add('grassTuft', x, y, 13 + rnd() * 8);
        } else if (b === 'hill') {
          if (v < 0.12) add('rock', x, y, 16 + rnd() * 18, true, 15);
          /* the hills are where the wild fruit grows, so there is plenty of it */
          else if (v < 0.25) add('wildBush', x, y, 19 + rnd() * 6, true, 11);
          else if (v < 0.265) add('bush', x, y, 18 + rnd() * 6, true, 11);
          else if (v < 0.55) add('grassTuft', x, y, 10 + rnd() * 5);
          else if (v < 0.62) add('flower', x, y, 9 + rnd() * 3, false, 0, { col: '#ffe9a8' });
        } else if (b === 'pond') {
          var d = this.dShore[this.maskIndex(x, y)];
          if (v < 0.06) add('rock', x, y, 14 + rnd() * 10, true, 13);
          else if (v < 0.30) add('reed', x, y, 15 + rnd() * 7);
          else if (v < 0.70) add('grassTuft', x, y, 13 + rnd() * 6);
          else if (v < 0.78) add('flower', x, y, 10 + rnd() * 4, false, 0, { col: '#c6e9ff' });
        } else if (b === 'riverbank') {
          if (v < 0.05) add('willow', x, y, 46 + rnd() * 16, true, 15);
          else if (v < 0.10) add('bush', x, y, 20 + rnd() * 8, true, 12);
          else if (v < 0.20) add('rock', x, y, 12 + rnd() * 10, true, 12);
          else if (v < 0.46) add('reed', x, y, 16 + rnd() * 8);
          else if (v < 0.82) add('grassTuft', x, y, 13 + rnd() * 7);
          else if (v < 0.90) add('flower', x, y, 10 + rnd() * 4, false, 0, { col: '#fff0a8' });
        } else if (b === 'beach') {
          if (v < 0.030) add('palmGrass', x, y, 20 + rnd() * 10);
          else if (v < 0.055) add('driftwood', x, y, 22 + rnd() * 12, true, 16);
          else if (v < 0.085) add('shellProp', x, y, 9 + rnd() * 5);
          else if (v < 0.100) add('rock', x, y, 12 + rnd() * 8, true, 12);
          else if (v < 0.30) add('pebbles', x, y, 10 + rnd() * 6);
        } else if (b === 'shore') {
          if (v < 0.16) add('rock', x, y, 14 + rnd() * 16, true, 14);
          else if (v < 0.26) add('pebbles', x, y, 11 + rnd() * 7);
          else if (v < 0.34) add('shellProp', x, y, 9 + rnd() * 5);
          else if (v < 0.44) add('kelp', x, y, 16 + rnd() * 8);

        /* ---- the dry side of the mountains: cold shrub-steppe, not the Sahara ---- */
        } else if (b === 'desert') {
          if (v < 0.075) add('sagebrush', x, y, 26 + rnd() * 12, true, 13);
          else if (v < 0.110) add('rabbitbrush', x, y, 22 + rnd() * 8, true, 12);
          else if (v < 0.132) add('basalt', x, y, 20 + rnd() * 18, true, 16);
          else if (v < 0.150) add('pricklyPear', x, y, 15 + rnd() * 6, true, 13);
          else if (v < 0.180) add('balsamroot', x, y, 16 + rnd() * 6);
          else if (v < 0.40) add('bunchgrass', x, y, 15 + rnd() * 8);
          else if (v < 0.46) add('soilCrust', x, y, 16 + rnd() * 12);

        /* ---- up the ridge: talus, snowfields and the little alpine gardens ---- */
        } else if (b === 'mountain') {
          if (v < 0.085) add('talus', x, y, 18 + rnd() * 20, true, 17);
          else if (v < 0.135) add('subalpineFir', x, y, 44 + rnd() * 22, true, 11);
          else if (v < 0.155) add('krummholz', x, y, 22 + rnd() * 9, true, 15);
          else if (v < 0.195) add('heather', x, y, 15 + rnd() * 6);
          else if (v < 0.230) add('lupine', x, y, 17 + rnd() * 6);
          else if (v < 0.255) add('pasque', x, y, 15 + rnd() * 5);
          else if (v < 0.280) add('snowPatch', x, y, 26 + rnd() * 22);
          else if (v < 0.42) add('grassTuft', x, y, 10 + rnd() * 5);

        /* ---- the boreal forest: black spruce, moss hummocks and old burns ---- */
        } else if (b === 'taiga') {
          if (v < 0.105) add('blackSpruce', x, y, 48 + rnd() * 22, true, 12);
          else if (v < 0.130) add('snag', x, y, 44 + rnd() * 18, true, 11);
          else if (v < 0.155) add('deadfall', x, y, 24 + rnd() * 10, true, 18);
          else if (v < 0.190) add('labradorTea', x, y, 19 + rnd() * 6, true, 11);
          else if (v < 0.215) add('fireweed', x, y, 20 + rnd() * 7);
          else if (v < 0.34) add('mossHummock', x, y, 16 + rnd() * 10);
          else if (v < 0.48) add('grassTuft', x, y, 12 + rnd() * 6);

        /* ---- past the last tree: lichen, cushions and a willow you step over ---- */
        } else if (b === 'tundra') {
          if (v < 0.030) add('erratic', x, y, 22 + rnd() * 18, true, 18);
          else if (v < 0.085) add('arcticWillow', x, y, 15 + rnd() * 6);
          else if (v < 0.140) add('mossCampion', x, y, 12 + rnd() * 5);
          else if (v < 0.205) add('dryas', x, y, 13 + rnd() * 5);
          else if (v < 0.38) add('cottonGrass', x, y, 16 + rnd() * 7);
          else if (v < 0.58) add('reindeerLichen', x, y, 13 + rnd() * 7);

        /* ---- the wet side: every horizontal thing is furred with moss ---- */
        } else if (b === 'rainforest') {
          if (v < 0.042) add('mossyTrunk', x, y, 52 + rnd() * 26, true, 19);
          else if (v < 0.070) add('nurseLog', x, y, 28 + rnd() * 12, true, 20);
          else if (v < 0.098) add('vineMaple', x, y, 34 + rnd() * 14, true, 13);
          else if (v < 0.112) add('devilsClub', x, y, 22 + rnd() * 8, true, 12);
          else if (v < 0.30) add('swordFern', x, y, 20 + rnd() * 9);
          else if (v < 0.46) add('woodSorrel', x, y, 13 + rnd() * 6);
          else if (v < 0.50) add('mushroom', x, y, 12 + rnd() * 5);

        /* ---- the flood country: bare basalt, and ripples the size of dunes ---- */
        } else if (b === 'badlands') {
          if (v < 0.020) add('basaltColumn', x, y, 44 + rnd() * 16, true, 20);
          else if (v < 0.034) add('erratic', x, y, 24 + rnd() * 16, true, 18);
          else if (v < 0.058) add('scabRubble', x, y, 24 + rnd() * 12);
          else if (v < 0.072) add('currentRipple', x, y, 38 + rnd() * 17);
          else if (v < 0.086) add('scabPothole', x, y, 30 + rnd() * 16);
          else if (v < 0.120) add('sagebrush', x, y, 24 + rnd() * 10, true, 13);
          else if (v < 0.38) add('bunchgrass', x, y, 14 + rnd() * 8);
          else if (v < 0.47) add('soilCrust', x, y, 16 + rnd() * 12);

        /* ---- oak savanna: each tree throws its own island of shade ---- */
        } else if (b === 'savanna') {
          if (v < 0.022) add('garryOak', x, y, 45 + rnd() * 15, true, 17);
          else if (v < 0.034) add('cliffOak', x, y, 24 + rnd() * 12, true, 14);
          else if (v < 0.042) add('oakSnag', x, y, 38 + rnd() * 12, true, 12);
          else if (v < 0.066) add('acorns', x, y, 12 + rnd() * 6);
          else if (v < 0.080) add('oakGall', x, y, 16 + rnd() * 8);
          else if (v < 0.44) add('bunchgrass', x, y, 15 + rnd() * 9);
          else if (v < 0.50) add('flower', x, y, 10 + rnd() * 4, false, 0, { col: '#b9a6ff' });

        /* ---- the marsh: flat straps and round pencils, and everything doubled ---- */
        } else if (b === 'swamp') {
          if (v < 0.016) add('muskratLodge', x, y, 38 + rnd() * 12, true, 22);
          else if (v < 0.034) add('sunkLog', x, y, 30 + rnd() * 12, true, 20);
          else if (v < 0.044) add('boardwalk', x, y, 40 + rnd() * 15);
          else if (v < 0.115) add('duckweed', x, y, 28 + rnd() * 16);
          else if (v < 0.32) add('cattail', x, y, 28 + rnd() * 12);
          else if (v < 0.47) add('bulrush', x, y, 26 + rnd() * 12);
          else if (v < 0.62) add('reed', x, y, 16 + rnd() * 8);
          else if (v < 0.74) add('grassTuft', x, y, 13 + rnd() * 6);

        /* ---- a planted grove that got away from somebody ---- */
        } else if (b === 'bamboo') {
          if (v < 0.155) add('bamboo', x, y, 40 + rnd() * 15, true, 10);
          else if (v < 0.40) add('bambooShoot', x, y, 18 + rnd() * 8);
          else if (v < 0.60) add('grassTuft', x, y, 12 + rnd() * 6);

        /* ---- the cherry grove ---- */
        } else if (b === 'cherry') {
          if (v < 0.115) add('cherryTree', x, y, 44 + rnd() * 14, true, 15);
          else if (v < 0.185) add('petalDrift', x, y, 30 + rnd() * 14);
          else if (v < 0.60) add('grassTuft', x, y, 13 + rnd() * 6);
          else if (v < 0.72) add('flower', x, y, 11 + rnd() * 4, false, 0, { col: '#ffd6e4' });

        /* ---- bird town: boxes people put up, and the birds that use them ---- */
        } else if (b === 'birdtown') {
          if (v < 0.034) add('nestBox', x, y, 22 + rnd() * 8, true, 11);
          else if (v < 0.048) add('birdBath', x, y, 24 + rnd() * 8, true, 13);
          else if (v < 0.064) add('feederPole', x, y, 28 + rnd() * 10, true, 11);
          else if (v < 0.185) add('flower', x, y, 11 + rnd() * 5, false, 0, { col: '#8fd8ff' });
          else if (v < 0.72) add('grassTuft', x, y, 13 + rnd() * 7);

        /* ---- the farmyard ---- */
        } else if (b === 'farmyard') {
          if (v < 0.016) add('coop', x, y, 38 + rnd() * 12, true, 20);
          else if (v < 0.036) add('strawBale', x, y, 22 + rnd() * 8, true, 14);
          else if (v < 0.050) add('trough', x, y, 26 + rnd() * 8, true, 15);
          else if (v < 0.082) add('farmFence', x, y, 30 + rnd() * 10, true, 16);
          else if (v < 0.50) add('grassTuft', x, y, 11 + rnd() * 5);

        /* ---- the bright hole in the dark ceiling ---- */
        } else if (b === 'glade') {
          if (v < 0.014) add('fallenLog', x, y, 30 + rnd() * 12, true, 21);
          else if (v < 0.040) add('sunStump', x, y, 20 + rnd() * 6, true, 15);
          else if (v < 0.115) add('fireweed', x, y, 21 + rnd() * 7);
          else if (v < 0.175) add('pearly', x, y, 15 + rnd() * 6);
          else if (v < 0.245) add('bracken', x, y, 24 + rnd() * 9);
          else if (v < 0.285) add('thimbleberry', x, y, 21 + rnd() * 7, true, 12);
          else if (v < 0.70) add('grassTuft', x, y, 15 + rnd() * 8);
          else if (v < 0.80) add('flower', x, y, 11 + rnd() * 4, false, 0, { col: '#fff0a8' });
        }
      }
      /* (If the last square rolled happened to be in the dog park, this used
         to stay on and silently throw away everything placed below.) */
      skipAdd = false; inMain = false;
      /* the marsh's lodges, logs and boardwalks belong in the water */
      this._settleMarsh();

      // lily pads on the pond
      for (var j = 0; j < 34; j++) {
        var a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * 0.85;
        var lx = POND_E.cx + Math.cos(a) * POND_E.rx * rr;
        var ly = POND_E.cy + Math.sin(a) * POND_E.ry * rr;
        if (this.waterKind(lx, ly) === POND) add('lilypad', lx, ly, 20 + rnd() * 12);
      }
      // stepping stones and a few rocks in the stream
      for (var k2 = 0; k2 < 90; k2++) {
        var f = FLOW[Math.floor(rnd() * 5)];
        var sx = f.x + (rnd() - 0.5) * 120, sy = f.y + (rnd() - 0.5) * 120;
        if (this.waterKind(sx, sy) === STREAM) add('wetrock', sx, sy, 8 + rnd() * 7);
      }

      // the house and its garden
      for (var f2 = -3; f2 <= 3; f2++) {
        if (Math.abs(f2) < 1) continue;
        add('fence', HOUSE.x + f2 * 46, HOUSE.y + 66, 22, true, 16);
      }
      add('flower', HOUSE.x - 96, HOUSE.y - 10, 14, false, 0, { col: '#ff8fb0' });
      add('flower', HOUSE.x + 96, HOUSE.y - 10, 14, false, 0, { col: '#ffd45c' });
      this.hive = add('beehive', HOUSE.x + 150, HOUSE.y - 40, 26, true, 14);
      /* clear of the fence, so the rail does not run through the post */
      add('sign', HOUSE.x - 170, HOUSE.y + 56, 26, false, 0, { label: 'Home' });
      /* (v1.348.1) a sundial just outside the garden gate, left of the way
         out: set down without rolling the dice (as the house is), so nothing
         else on the map moves; its shadow is drawn live (propart.js,
         GG.Sundial) */
      this.sundial = { type: 'sundial', x: HOUSE.x - 45, y: HOUSE.y + 120, r: 20, seed: 0.5, solid: true, rad: 11 };
      self.props.push(this.sundial); self._addSolid(this.sundial);
      /* (v1.353.1) and, after the power board, a little wind turbine on a
         pole outside the fence, right of the gate, set down the same way;
         its blades turn live (GG.WindTurbine, GG.FX.turbineA) */
      this.turbine = { type: 'windturbine', x: HOUSE.x + 118, y: HOUSE.y + 122, r: 24, seed: 0.5, solid: true, rad: 6 };
      self.props.push(this.turbine); self._addSolid(this.turbine);
      /* (v1.375.1) and, after the prairie or steppe board, a little town of
         three prairie dogs on their mounds, further out to the right of
         the gate, set down the same way and not solid; the flowers and
         tufts that grew just where their mounds are go, so none sprouts
         through a mound (GG.PrairieDogs, GG.FX.pdClock) */
      this.prairiedogs = { type: 'prairiedogs', x: HOUSE.x + 172, y: HOUSE.y + 196, r: 20, seed: 0.5, solid: false, rad: 0 };
      self.props.push(this.prairiedogs);
      /* (v1.409.1) and, after the speed units board, a cup anemometer on a
         pole outside the fence, left of the gate, set down the same way;
         its cups spin live in the same wind as the turbine (GG.Anemometer,
         GG.FX.anemoA) */
      this.anemometer = { type: 'anemometer', x: HOUSE.x - 130, y: HOUSE.y + 124, r: 22, seed: 0.5, solid: true, rad: 5 };
      self.props.push(this.anemometer); self._addSolid(this.anemometer);
      /* (v1.416.1) and, after the naturalists board, a floral clock: a
         round bed of flowers on the grass, down from the gate and to the
         right of the way out, set down the same way and flat, so not
         solid; its hands show the time (GG.FloralClock). The flowers and
         tufts that grew just where the bed is go, below */
      this.floralclock = { type: 'floralclock', x: HOUSE.x + 70, y: HOUSE.y + 206, r: 34, seed: 0.5, solid: false, rad: 0 };
      self.props.push(this.floralclock);
      /* (v1.426.1) and, after the kites board, the post her diamond kite
         flies from, down from the gate and to the left of the way out, set
         down the same way; the kite flies live over the garden
         (GG.Kite, GG.FX.drawKite) */
      this.kitepost = { type: 'kitepost', x: HOUSE.x - 90, y: HOUSE.y + 210, r: 16, seed: 0.5, solid: true, rad: 4 };
      self.props.push(this.kitepost); self._addSolid(this.kitepost);
      /* (v1.446.1) and, after the batteries board, a solar lamp on a little
         stake outside the fence, to the right of the gate, past the wind
         turbine, set down the same way; it lights itself when it is dark
         (GG.SolarLamp, GG.FX.drawLights) */
      this.solarlamp = { type: 'solarlamp', x: HOUSE.x + 215, y: HOUSE.y + 120, r: 12, seed: 0.5, solid: true, rad: 3 };
      self.props.push(this.solarlamp); self._addSolid(this.solarlamp);

      add('sign', 4180, 1660, 26, false, 0, { label: 'Meadow' });
      add('sign', 5400, 1860, 26, false, 0, { label: 'Woods' });
      add('sign', 4250, 2860, 26, false, 0, { label: 'Pond' });
      add('sign', 5480, 2240, 26, false, 0, { label: 'Orchard' });
      add('sign', 3620, 1520, 26, false, 0, { label: 'Hills' });
      add('sign', 4430, 2250, 26, false, 0, { label: 'Stream' });
      add('sign', 5500, 2960, 26, false, 0, { label: 'River' });
      add('sign', 6350, 3360, 26, false, 0, { label: 'Inlet' });
      add('sign', 5860, 3470, 26, false, 0, { label: 'Beach' });
      /* the six new places */
      add('sign', 2030, 2000, 26, false, 0, { label: 'Desert' });
      add('sign', 2780, 2330, 26, false, 0, { label: 'Ridge' });
      add('sign', 4880, 760, 26, false, 0, { label: 'Taiga' });
      add('sign', 4880, 250, 26, false, 0, { label: 'Tundra' });
      add('sign', 5810, 1640, 26, false, 0, { label: 'Glade' });
      add('sign', 7410, 2420, 26, false, 0, { label: 'Rainforest' });
      add('sign', BRIDGE.bx - BRIDGE.dy * 34, BRIDGE.by + BRIDGE.dx * 34, 26, false, 0, { label: 'Footbridge' });
      add('sign', 7200, 3160, 26, false, 0, { label: 'Tidepools' });
      /* the seven places from v1.14 */
      // duckweed rafts floating on the marsh leads (after everything else, so
      // the rest of the map's random layout is exactly what it was)
      for (var k3 = 0; k3 < 60; k3++) {
        var mp = MARSH_POOLS[Math.floor(rnd() * MARSH_POOLS.length)];
        var ma = rnd() * Math.PI * 2, mr = Math.sqrt(rnd()) * 0.8;
        var dxw = mp.x + Math.cos(ma) * mp.rx * mr, dyw = mp.y + Math.sin(ma) * mp.ry * mr;
        if (this.waterKind(dxw, dyw) === MARSH) add('duckweed', dxw, dyw, 22 + rnd() * 14);
      }
      skipAdd = false;
      /* The lava tube, and the boot brush that opens it. */
      this.caveMouth = add('caveMouth', 2480, 2180, 52, true, 30);
      this.bootBrush = add('bootBrush', 2578, 2246, 24, false, 0, {});
      add('sign', 2352, 2250, 26, false, 0, { label: 'Lava Tube' });
      add('sign', 620, 1900, 26, false, 0, { label: 'Scablands' });
      add('sign', 640, 3820, 26, false, 0, { label: 'Oak Savanna' });
      add('sign', 3250, 3392, 26, false, 0, { label: 'Cattail Marsh' });
      add('sign', 4460, 1780, 26, false, 0, { label: 'Bamboo' });
      add('sign', 6260, 2760, 26, false, 0, { label: 'Cherry Grove' });
      add('sign', 4380, 1420, 26, false, 0, { label: 'Bird Town' });
      add('sign', 4420, 3180, 26, false, 0, { label: 'Farmyard' });

      /* v1.18, last of all so everything above keeps exactly the place and
         the look it had: Dog's Paradise, and the new things to pick. */
      this.buildDogPark(add);
      this.buildBirdTown(add);
      this.buildMesa(add);
      this._clearSigns();
      this.plantPickables(add);
      this._lookAlikes();
      this._clearAroundPickables();
      this.buildTelescopes(add);   // v1.21, last of all, so nothing else moves
      this.buildMothSheet();       // v1.26, after that, and it rolls no dice
      this.buildBeeHotel();        // v1.29, and it rolls no dice either
      this.buildDipDeck();         // v1.30, last, and no dice
      this.buildTrackMud();        // v1.32, after that, and no dice either
      this.buildRockSpots();       // v1.33, after that, and no dice either
      this.buildLeafSpots();       // v1.34, after that, and no dice either
      /* v1.66.1: the collision lists made afresh once, if clearing grass
         away above left them as they were */
      if (this._solidStale) this._rebuildSolids();

      /* (v1.375.1) the flowers, tufts and reeds that grew just where the
         prairie dogs' mounds are go, once everything has been set down */
      var PDT = this.prairiedogs, FCL = this.floralclock, SLP = this.solarlamp;
      for (var q = this.props.length - 1; PDT && q >= 0; q--) {
        var o = this.props[q];
        if (!o.solid && (o.type === 'flower' || o.type === 'grassTuft' || o.type === 'reed') && Math.abs(o.x - PDT.x) < 46 && Math.abs(o.y - PDT.y) < 24) this.props.splice(q, 1);
        /* (v1.416.1) and those where the floral clock's bed is */
        else if (FCL && !o.solid && (o.type === 'flower' || o.type === 'grassTuft' || o.type === 'reed') && Math.abs(o.x - FCL.x) < 48 && Math.abs(o.y - FCL.y) < 28) this.props.splice(q, 1);
        /* (v1.446.1) and those just where the solar lamp stands, so none hides it */
        else if (SLP && !o.solid && (o.type === 'flower' || o.type === 'grassTuft' || o.type === 'reed') && Math.abs(o.x - SLP.x) < 26 && o.y > SLP.y - 10 && o.y < SLP.y + 34) this.props.splice(q, 1);
      }
      this.props.push({ type: 'house', x: HOUSE.x, y: HOUSE.y, r: HOUSE.w, seed: 0.5, solid: false });
      this.chunks = null;
      this.reindex();
    },

    /* the solid props go into a 200 px grid for the collision test
       (blocked() is called thousands of times a frame). v1.50.1: the second
       grid with a string for every key, kept only for friends.js, has gone:
       friends.js asks solidCell for the very same lists. */
    _addSolid: function (p) {
      this.solids.push(p);
      var gx = Math.floor(p.x / GS), gy = Math.floor(p.y / GS);
      var n = gkey(gx, gy);
      (this.gridN[n] = this.gridN[n] || []).push(p);
    },
    /* the solid things filed in one 200 px square of the grid, or null */
    solidCell: function (gx, gy) {
      if (gx + GPAD < 0 || gx + GPAD >= GCOLS || gy + GPAD < 0) return null;
      return this.gridN[gkey(gx, gy)] || null;
    },
    /* rebuild the collision lists from this.props (after props are taken out) */
    _rebuildSolids: function () {
      this._solidStale = false;
      this.solids = []; this.gridN = [];
      for (var i = 0; i < this.props.length; i++) if (this.props[i].solid) this._addSolid(this.props[i]);
      var C = this._colliders || [];
      for (var j = 0; j < C.length; j++) this._addSolid(C[j]);
    },

    /* Sort the props by y and file them for drawing: the flat ones (painted
       with the ground) in one list, the standing ones in PCOL-wide columns.
       Called at the end of build(); call it again if props are ever added,
       removed or moved afterwards. */
    reindex: function () {
      this.props.sort(function (p, q) { return p.y - q.y; });
      var flat = [], cols = [], i, p, c;
      for (i = 0; i < this.props.length; i++) {
        p = this.props[i];
        if (FLAT[p.type] === 1) { flat.push(p); continue; }
        c = Math.max(0, Math.floor(p.x / PCOL));
        (cols[c] = cols[c] || []).push(p);
      }
      var colY = [];
      for (c = 0; c < cols.length; c++) {
        if (!cols[c]) continue;
        colY[c] = new Float64Array(cols[c].length);
        for (i = 0; i < cols[c].length; i++) colY[c][i] = cols[c][i].y;
      }
      var flatY = new Float64Array(flat.length);
      for (i = 0; i < flat.length; i++) flatY[i] = flat[i].y;
      this._pflat = flat; this._pflatY = flatY;
      this._pcols = cols; this._pcolY = colY;
      this._pcount = this.props.length;
    },

    /* ---------- Dog's Paradise (v1.18) ----------
       David: "add an area similar to bird town called Dog's Paradise". It
       is an off-leash dog park on the lawn west of the Flower Garden: an
       agility course in the middle, kennels to flop in, benches for the
       grown-ups, water bowls, and balls and bones dropped all over. */
    DOGPARK: { x0: 3200, y0: 1760, x1: 4000, y1: 2240, cx: 3600, cy: 2000 },
    buildDogPark: function (add) {
      var self = this, R = GG.mulberry32(20260922);
      var P = this.DOGPARK;
      function inPark(x, y, pad) {
        return !self.isWater(x, y) && self.biomeAt(x, y) === 'dogpark' &&
          self.biomeAt(x - pad, y) === 'dogpark' && self.biomeAt(x + pad, y) === 'dogpark' &&
          self.biomeAt(x, y - pad * 0.6) === 'dogpark' && self.biomeAt(x, y + pad * 0.6) === 'dogpark';
      }
      function put(type, x, y, r, solid, rad, extra) {
        if (self.isWater(x, y)) return null;
        if (solid && self.blocked(x, y, rad + 4)) return null;
        return add(type, x, y, r, solid, rad, extra);
      }
      /* the agility course: three jumps in a row, the weave poles, a tunnel */
      put('dogJump', 3470, 1930, 24, true, 9);
      put('dogJump', 3560, 1930, 24, true, 9);
      put('dogJump', 3650, 1930, 24, true, 9);
      put('dogWeave', 3780, 1950, 24, true, 10);
      put('dogTunnel', 3440, 2060, 28, true, 18);
      /* two kennels, with a bowl of water by each */
      put('dogHouse', 3300, 1860, 26, true, 18);
      put('dogBowl', 3342, 1880, 10);
      put('dogHouse', 3880, 1850, 26, true, 18);
      put('dogBowl', 3838, 1872, 10);
      /* benches for the grown-ups along the bottom, and a bowl between */
      put('parkBench', 3560, 2160, 24, true, 15);
      put('parkBench', 3760, 2150, 24, true, 15);
      put('dogBowl', 3660, 2168, 10);
      put('hydrant', 3700, 2060, 14, true, 7);
      put('hydrant', 3290, 2150, 14, true, 7);
      /* shade trees at the corners */
      put('tree', 3240, 1790, 40, true, 14);
      put('tree', 3930, 2200, 38, true, 14);
      put('tree', 3250, 2220, 36, true, 14);
      /* the sign at the path in from the garden */
      add('sign', 3960, 2080, 26, false, 0, { label: 'Dog’s Paradise' });
      /* then the lawn itself, and everything the dogs have dropped on it */
      var i, x, y, n;
      for (i = 0, n = 0; i < 900 && n < 90; i++) {
        x = P.x0 + R() * (P.x1 - P.x0); y = P.y0 + R() * (P.y1 - P.y0);
        if (!inPark(x, y, 4)) continue;
        n++;
        if (n % 7 === 0) add('flower', x, y, 10 + R() * 4, false, 0, { col: R() < 0.5 ? '#fff0a8' : '#ffffff' });
        else add('grassTuft', x, y, 12 + R() * 6);
      }
      for (i = 0, n = 0; i < 600 && n < 16; i++) {
        x = P.x0 + R() * (P.x1 - P.x0); y = P.y0 + R() * (P.y1 - P.y0);
        if (!inPark(x, y, 20) || this.blocked(x, y, 10)) continue;
        n++;
        if (n % 3 === 0) add('boneToy', x, y, 9, false, 0, { col: ['#f4f0e0', '#e0604a', '#5aa8e0'][n % 3] });
        else add('tennisBall', x, y, 4 + R() * 0.8);
      }
    },

    /* ---------- tidying after the scatter ---------- */

    /* take props out of the world, then rebuild the collision grid */
    /* v1.66.1: most of what is cleared away is grass and flowers, which are
       not in the collision lists at all, so those lists only need making
       again when something solid goes. Once the world is built they are
       made afresh anyway (build, below), so every answer, and their final
       order, is exactly what it was. */
    _removeProps: function (dead) {
      if (!dead.size) return;
      this.props = this.props.filter(function (p) { return !dead.has(p); });
      var solid = false;
      dead.forEach(function (p) { if (p.solid) solid = true; });
      if (solid) this._rebuildSolids();
      else this._solidStale = true;
    },

    /* The muskrat lodges, the sunk logs and the boardwalks were scattered
       over the marsh's dry mud with everything else, which is not where any
       of them live. Each is moved to the nearest bit of marsh-pool edge,
       with its foot just in the water. */
    _settleMarsh: function () {
      var self = this, MK = { muskratLodge: 1, sunkLog: 1, boardwalk: 1 };
      var list = this.props.filter(function (p) { return MK[p.type] === 1; });
      var placed = [], moved = new Set();
      function wet(x, y) { return self.waterKind(x, y) === MARSH; }
      function edgeDepth(x, y) {
        var i = self.maskIndex(x, y);
        return self.mask[i] === MARSH ? self.dShore[i] : -1;
      }
      function clear(p, x, y) {
        for (var k = 0; k < placed.length; k++) {
          if (Math.hypot(placed[k].x - x, placed[k].y - y) < (p.type === 'boardwalk' ? 170 : 115)) return false;
        }
        /* v1.32.1: only the solid things in the squares round here, not all of them */
        var gx = Math.floor(x / SB), gy = Math.floor(y / SB);
        for (var a = gx - 1; a <= gx + 1; a++) for (var b = gy - 1; b <= gy + 1; b++) {
          var S = sBin.get((a + 512) * 4096 + (b + 512));   // v1.50.1: a number for a key, not a new string
          if (!S) continue;
          for (var j = 0; j < S.length; j++) {
            var q = S[j];
            if (q === p || moved.has(q) || Math.abs(q.x - x) > 120 || Math.abs(q.y - y) > 120) continue;
            var dx = q.x - x, dy = (q.y - y) * 1.55, rr = q.rad + (p.rad || 20) + 6;
            if (dx * dx + dy * dy < rr * rr) return false;
          }
        }
        return true;
      }
      /* the solid things, sorted into squares bigger than the 120 px reach above
         (none of them move while this runs: the ones that do are skipped) */
      var SB = 128, sBin = new Map();
      self.solids.forEach(function (q) {
        var key = (Math.floor(q.x / SB) + 512) * 4096 + (Math.floor(q.y / SB) + 512), L = sBin.get(key);
        if (L) L.push(q); else sBin.set(key, [q]);
      });
      function fits(p, x, y, relaxed) {
        var d = edgeDepth(x, y);
        if (d < 1 || d > (relaxed ? 4 : 2)) return false;
        if (p.type === 'boardwalk') {
          /* standing out from the north bank, both posts in the water */
          var hw = p.r * 1.5;
          if (!wet(x - hw * 0.8, y) || !wet(x + hw * 0.76, y)) return false;
          if (self.isWater(x, y - p.r * 0.9) && !relaxed) return false;
        } else if (p.type === 'sunkLog') {
          /* the far end under the water, the near end up on the bank */
          var flip = (((p.seed * 7) % 1) > 0.5) ? -1 : 1;
          if (!wet(x + flip * p.r * 0.9, y)) return false;
          if (!relaxed && wet(x - flip * p.r * 1.1, y - 8)) return false;
        } else if (!relaxed && !self.isWater(x, y + p.r * 0.3)) {
          return false;
        }
        return clear(p, x, y);
      }
      /* v1.62.1: the 8 px steps out to 900 px each way, nearest first (and,
         at the same distance, in the order the old row-by-row search met
         them), so the first spot that fits is the very one that search
         kept, and nothing farther needs testing */
      var OFF = self._marshOffsets || (self._marshOffsets = (function () {
        /* sorted by counting: a step of (4u, 4v) px is (u*u + v*v) * 16 px
           squared away, so each whole u*u + v*v is one bucket, filled in
           row-by-row order */
        var N = 226, M = 2 * 225 * 225 + 1, cnt = new Int32Array(M + 1), o = new Int16Array(N * N * 2), iy, ix, u, v, k;
        for (iy = 0; iy < N; iy++) for (ix = 0; ix < N; ix++) { u = 2 * ix - 225; v = 2 * iy - 225; cnt[u * u + v * v + 1]++; }
        for (k = 1; k <= M; k++) cnt[k] += cnt[k - 1];
        for (iy = 0; iy < N; iy++) for (ix = 0; ix < N; ix++) {
          u = 2 * ix - 225; v = 2 * iy - 225;
          k = cnt[u * u + v * v]++;
          o[2 * k] = -900 + ix * 8; o[2 * k + 1] = -900 + iy * 8;
        }
        return o;
      })());
      list.forEach(function (p) {
        var best = null, pass;
        for (pass = 0; pass < 2 && !best; pass++) {
          for (var k = 0; k < OFF.length; k += 2) {
            if (fits(p, p.x + OFF[k], p.y + OFF[k + 1], pass === 1)) { best = [p.x + OFF[k], p.y + OFF[k + 1]]; break; }
          }
        }
        if (!best) return;
        p.x = best[0]; p.y = best[1];
        moved.add(p);
        placed.push(p);
        if (p.type === 'boardwalk') {
          /* It is not something you walk under: posts along the deck stop
             her at the bank, where she stands behind the blind. */
          var hw2 = p.r * 1.5;
          for (var k = -3; k <= 3; k++) {
            self._colliders.push({ type: 'boardwalkPost', x: p.x + k * hw2 / 3.2, y: p.y - p.r * 0.3,
              r: p.r * 0.3, seed: 0, solid: true, rad: p.r * 0.26 });
          }
        }
      });
      this._rebuildSolids();
    },

    /* A signpost with a tree right in front of it (south of it, so drawn
       over it) cannot be read. Those trees go. */
    _clearSigns: function () {
      var signs = this.props.filter(function (p) { return p.type === 'sign'; });
      var dead = new Set();
      this.props.forEach(function (q) {
        if (TALL[q.type] !== 1) return;
        /* the wide crowns reach further sideways than 70 px (v1.54.1: worked
           out once for each tree, not once for each sign) */
        var reach = Math.max(70, q.r * (WIDE[q.type] || 1.1) + 30);
        for (var i = 0; i < signs.length; i++) {
          var s = signs[i], dy = q.y - s.y;
          if (dy > 0 && dy < 150 && Math.abs(q.x - s.x) < reach) { dead.add(q); return; }
        }
      });
      this._removeProps(dead);
    },

    /* Is this a good place for something to pick? Not right by a signpost,
       and not tucked in behind a tree's canopy where she cannot see it. */
    _pickSpotOk: function (x, y) {
      var S = this._signList, T = this._tallGrid, i;
      for (i = 0; i < S.length; i++) {
        if (Math.abs(S[i].x - x) < 45 && Math.abs(S[i].y - y) < 45 &&
            Math.hypot(S[i].x - x, S[i].y - y) < 45) return false;
      }
      var gx = Math.floor(x / GS), gy = Math.floor(y / GS);
      for (var ax = -1; ax <= 1; ax++) {
        for (var ay = 0; ay <= 1; ay++) {
          var L = T[gkey(gx + ax, gy + ay)];
          if (!L) continue;
          for (i = 0; i < L.length; i++) {
            var q = L[i], dy = q.y - y;
            if (dy >= 0 && dy <= 140 && Math.abs(q.x - x) < q.r * 1.2) return false;
          }
        }
      }
      return true;
    },
    _prepPickSpots: function () {
      var T = [], S = [];
      this.props.forEach(function (q) {
        if (q.type === 'sign') S.push(q);
        if (TALL[q.type] === 1) { var n = gkey(Math.floor(q.x / GS), Math.floor(q.y / GS)); (T[n] = T[n] || []).push(q); }
      });
      this._tallGrid = T; this._signList = S;
    },

    /* Scenery that looks just like a plant she can pick, but is not, is a
       trap for a small child: she walks up, and nothing happens. So a few
       of those (about one in four, spread out) become real ones, and the
       rest are swapped for something that looks different. */
    _lookAlikes: function () {
      var self = this, planted = this.pickables || [];
      var TO = { fireweed: 'fireweed', lupine: 'lupine', balsamroot: 'arrowleaf_balsamroot', thimbleberry: 'thimbleberry' };
      var REST = { fireweed: { glade: 'bracken', taiga: 'grassTuft' }, lupine: 'heather', balsamroot: 'bunchgrass', thimbleberry: 'bush' };
      var got = {}, seen = {};
      var F = GG.FRUIT_BY_ID || {};
      this.props.forEach(function (p) {
        if (p.type === 'tulip') { p.type = 'flower'; return; }     // the garden's are plain flowers now
        var id = TO[p.type];
        if (!id) return;
        var def = F[id], biome = self.biomeAt(p.x, p.y), key = id + '@' + biome;
        seen[key] = (seen[key] || 0) + 1;
        var ok = def && GG.fruitGrowsIn && GG.fruitGrowsIn(def, biome) &&
          seen[key] % 4 === 1 && (got[key] || 0) < 5 && self._pickSpotOk(p.x, p.y);
        if (ok) {
          for (var k = 0; k < planted.length; k++) {
            if (Math.hypot(planted[k].x - p.x, (planted[k].y - p.y) * 1.3) < 90) { ok = false; break; }
          }
        }
        if (ok) {
          var flower = def.on === 'flower';
          p.type = flower ? 'pickFlower' : 'wildBerry';
          p.r = flower ? GG.clamp(p.r, 18, 23) : GG.clamp(p.r, 20, 24);
          p.pick = id; p.biome = biome;
          got[key] = (got[key] || 0) + 1;
          planted.push(p);
          return;
        }
        var r = REST[p.type];
        p.type = typeof r === 'string' ? r : (r[biome] || 'grassTuft');
      });
      this.pickables = planted;
    },

    /* and clear the grass and little flowers off each plant to pick, and out
       of the way in front of it, so it stands clear and easy to see */
    _clearAroundPickables: function () {
      var P = this.pickables || [], G = [], i;
      for (i = 0; i < P.length; i++) {
        var n = gkey(Math.floor(P[i].x / GS), Math.floor(P[i].y / GS));
        (G[n] = G[n] || []).push(P[i]);
      }
      var dead = new Set();
      this.props.forEach(function (q) {
        if (DECO[q.type] !== 1 || q.solid || q.pick) return;
        var gx = Math.floor(q.x / GS), gy = Math.floor(q.y / GS);
        for (var ax = -1; ax <= 1; ax++) for (var ay = -1; ay <= 1; ay++) {
          var L = G[gkey(gx + ax, gy + ay)];
          if (!L) continue;
          for (var k = 0; k < L.length; k++) {
            var pk = L[k], dx = (q.x - pk.x) / (pk.r * 1.1), dy = q.y - pk.y;
            dy /= dy > 0 ? pk.r * 1.5 : pk.r * 1.1;
            if (dx * dx + dy * dy < 1) { dead.add(q); return; }
          }
        }
      });
      this._removeProps(dead);
    },

    /* ---------- Bird Town ----------
       It was a meadow with one nest box, one bath and three feeders in it.
       Now the bath is in the middle of the green, with nest boxes and feeder
       poles round it and flowers for the insects the birds eat. */
    BIRDTOWN: { cx: 4380, cy: 1340, sign: { x: 4380, y: 1420 } },
    buildBirdTown: function (add) {
      var self = this, B = this.BIRDTOWN, SG = B.sign, placed = [];
      function ok(x, y, pad, edge) {
        var bm = self.biomeAt(x, y);
        return !self.isWater(x, y) && !self.isWater(x, y - 30) &&
          (bm === 'birdtown' || (edge && bm === 'meadow')) &&
          Math.hypot(x - SG.x, y - SG.y) > pad && self.dRiver[self.maskIndex(x, y)] > 8;
      }
      function put(type, x, y, r, solid, rad, extra, edge) {
        if (!ok(x, y, 70, edge)) return null;
        if (solid && self.blocked(x, y, rad + 16)) return null;
        var p = add(type, x, y, r, solid, rad, extra);
        placed.push(p);
        return p;
      }
      put('birdBath', B.cx, B.cy, 30, true, 14);
      /* a ring of nest boxes and feeder poles round the bath */
      var n = 10;
      for (var i = 0; i < n; i++) {
        var a = -Math.PI / 2 + i * Math.PI * 2 / n + 0.16;
        var x = B.cx + Math.cos(a) * 175, y = B.cy + Math.sin(a) * 84;
        /* the ring may lean out onto the meadow at the edge of the green */
        if (i % 2) put('feederPole', x, y, 32, true, 11, null, true);
        else put('nestBox', x, y, 26, true, 11, null, true);
      }
      /* two more boxes on the far side of the signpost */
      put('nestBox', B.cx - 150, B.cy + 190, 26, true, 11);
      put('nestBox', B.cx + 140, B.cy + 200, 26, true, 11);
      /* flowers round the bath */
      var cols = ['#8fd8ff', '#ff8fb0', '#ffd45c', '#c39bff', '#fff0a8', '#8fd8ff'];
      for (var j = 0; j < 9; j++) {
        var b2 = j * Math.PI * 2 / 9 + 0.3;
        var fx = B.cx + Math.cos(b2) * 66, fy = B.cy + 4 + Math.sin(b2) * 36;
        put('flower', fx, fy, 12, false, 0, { col: cols[j % cols.length] }, true);
      }
      /* and nothing scattered earlier left standing in the middle of them */
      var dead = new Set();
      /* v1.54.1: a box round all of them, 44 px wider each side; nothing
         outside it is close enough to any of them to be cleared */
      var bx0 = Infinity, bx1 = -Infinity, by0 = Infinity, by1 = -Infinity;
      placed.forEach(function (pk) {
        if (pk.x < bx0) bx0 = pk.x; if (pk.x > bx1) bx1 = pk.x;
        if (pk.y < by0) by0 = pk.y; if (pk.y > by1) by1 = pk.y;
      });
      bx0 -= 44; bx1 += 44; by0 -= 44; by1 += 44;
      this.props.forEach(function (q) {
        if (q.x < bx0 || q.x > bx1 || q.y < by0 || q.y > by1) return;
        if (!(DECO[q.type] === 1 || q.type === 'nestBox' || q.type === 'birdBath' || q.type === 'feederPole')) return;
        if (placed.indexOf(q) >= 0) return;
        for (var k = 0; k < placed.length; k++) {
          var pk = placed[k];
          if (Math.hypot(q.x - pk.x, q.y - pk.y) < (pk.solid ? 44 : 18)) { dead.add(q); return; }
        }
      });
      this._removeProps(dead);
    },

    /* ---------- the new things to pick (v1.18) ----------
       Each vegetable, wild berry and flower is planted where it really
       grows, a few of each, and the plant knows what it carries from the
       start (p.pick). The fruit trees and the grape vine go into the orchard
       with the others instead. */
    plantPickables: function (add) {
      var self = this, R = GG.mulberry32(20260918);
      var LET = {};
      Object.keys(LETTER).forEach(function (k) { LET[LETTER[k]] = k; });
      var cells = {};
      for (var ry = 0; ry < ROWS; ry++) {
        for (var cx = 0; cx < COLS; cx++) {
          var L = MAP[ry][cx];
          (cells[L] = cells[L] || []).push([cx, ry]);
        }
      }
      var HOUSE = this.HOUSE;
      var planted = [];
      this._prepPickSpots();
      /* how many of each, per place */
      var COUNT = { veg: 2, berry: 3, fruit: 3, flower: 3 };
      function spot(biome, rad, gap) {
        var list = cells[LET[biome]];
        if (!list) return null;
        for (var a = 0; a < (rad >= 40 ? 4000 : 1500); a++) {
          var c0 = list[Math.floor(R() * list.length)];
          var x = (c0[0] + R()) * CELL, y = (c0[1] + R()) * CELL;
          if (x < 60 || y < 80 || x > self.W - 60 || y > self.H - 60) continue;
          if (self.isWater(x, y) || self.onBridge(x, y, 30)) continue;
          /* v1.69.1: the quicker tests first. Each spot still takes the
             same three random numbers and must pass every test, so every
             plant is exactly where it was */
          if (Math.abs(x - HOUSE.x) < HOUSE.w * 0.8 && y > HOUSE.y - HOUSE.w * 1.4 && y < HOUSE.y + 110) continue;
          if (self.blocked(x, y, rad + 10)) continue;
          if (self.biomeAt(x, y) !== biome) continue;
          if (rad >= 40 && self.solidWithin(x, y, 72)) continue;
          if (!self._pickSpotOk(x, y)) continue;
          var ok = true;
          for (var k = 0; k < planted.length; k++) {
            var q = planted[k];
            var dx = q.x - x, dy = (q.y - y) * 1.3;
            if (dx * dx + dy * dy < gap * gap) { ok = false; break; }
          }
          if (ok) return { x: x, y: y };
        }
        return null;
      }
      GG.FRUITS.forEach(function (def) {
        if (!def.autoDecor || def.bedOnly) return;   // v1.25: bed-only flowers grow only in her own beds
        var type = def.on === 'veg' ? 'vegPatch' : (def.on === 'flower' ? 'pickFlower'
          : ((def.on === 'wild' || def.on === 'low') ? 'wildBerry' : null));
        if (!type) return;
        var wheres = Array.isArray(def.where) ? def.where : [def.where];
        wheres.forEach(function (w) {
          var n = COUNT[def.kind] || 2;
          for (var i = 0; i < n; i++) {
            var r = type === 'pickFlower' ? 18 + R() * 4 : (def.on === 'low' ? 17 + R() * 4 : 20 + R() * 4);
            var solid = type === 'wildBerry' && def.on === 'wild';
            /* a bush needs room round it: jammed against a trunk it looks
               wrong and it walls in whoever is at the foot of the tree */
            var at = spot(w, solid ? 40 : (type === 'pickFlower' ? 20 : 16), type === 'vegPatch' ? 58 : 70);
            if (!at) break;
            var p = add(type, at.x, at.y, r, solid, solid ? 11 : 0, { pick: def.id, biome: w });
            planted.push(p);
          }
        });
      });
      this.pickables = planted;
    },

    /* is any solid thing's centre within d of (x, y)? */
    solidWithin: function (x, y, d) {
      for (var gx = -1; gx <= 1; gx++) {
        for (var gy = -1; gy <= 1; gy++) {
          var list = this.gridN[gkey(Math.floor(x / GS) + gx, Math.floor(y / GS) + gy)];
          if (!list) continue;
          for (var i = 0; i < list.length; i++) {
            if (Math.hypot(list[i].x - x, list[i].y - y) < d) return true;
          }
        }
      }
      return false;
    },

    /* ---------- the Mesa (v1.20) ---------- */
    MESA: MESA,
    MESA_TRAIL: MESA_TRAIL,
    inMesaTop: inMesaTop,
    onMesaTrail: onMesaTrail,
    /* The cliff is solid, and so is a band just inside the rim: she walks
       the top well back from the edge, which is the rule on any real cliff
       (the National Park Service says six feet). Only the trail goes up. */
    mesaBlocked: function (x, y, rad) {
      if (onMesaTrail(x, y)) return false;
      var v = mesaV(x, y);
      if (v <= 0.86) return false;
      var u = mesaU(x);
      if (Math.abs(u) < 1 && y > MESA.cy && y > mesaEdge(x) - 10 &&
          y < mesaEdge(x) + mesaFaceH(x) + rad * 0.5 + 4) return true;
      return v < 1.32;
    },
    /* v1.21: two telescopes. One in the cottage garden, between the cottage
       and the beehive, and one on top of the Mesa, a long walk from any
       lamp, where the sky is properly dark. Each is set down on the first
       clear spot of a short list, and anything small standing right on top
       of it is cleared away. */
    buildTelescopes: function (add) {
      var self = this, H = this.HOUSE, M = MESA;
      this.telescopes = [];
      function place(site, spots) {
        var at = null;
        for (var i = 0; i < spots.length && !at; i++) {
          var s = spots[i], ok = !self.blocked(s[0], s[1], 20) && !self.isWater(s[0], s[1]);
          /* and she must be able to stand just in front of it */
          if (ok && self.blocked(s[0], s[1] + 26, 9)) ok = false;
          if (ok) self.props.forEach(function (q) {
            if (ok && (q.type === 'sign' || q.pick) && Math.hypot(q.x - s[0], q.y - s[1]) < 44) ok = false;
          });
          if (ok) at = s;
        }
        if (!at) at = spots[0];
        var dead = new Set();
        self.props.forEach(function (q) {
          if (q.solid || q.type === 'sign' || q.pick || q.type === 'house') return;
          if (Math.abs(q.x - at[0]) < 26 && q.y > at[1] - 14 && q.y < at[1] + 40) dead.add(q);
        });
        if (dead.size) self._removeProps(dead);
        if (site === 'board') { self.board = add('noticeboard', at[0], at[1], 30, true, 11, {}); return; }
        var p = add('telescope', at[0], at[1], 26, true, 9, { site: site });
        self.telescopes.push(p);
      }
      place('home', [[H.x + 185, H.y + 22], [H.x + 195, H.y + 44], [H.x + 210, H.y + 64], [H.x + 230, H.y + 30]]);
      /* v1.22: the Favour Board, further along the same side, in the gap
         between two yard slots (F2 ends at x 4990, F3 starts at 5025) */
      place('board', [[H.x + 288, H.y + 115], [H.x + 292, H.y + 108], [H.x + 296, H.y + 100], [H.x + 300, H.y + 92]]);
      place('mesa', [[M.cx + 30, M.cy - 10], [M.cx - 30, M.cy + 10], [M.cx + 70, M.cy + 20], [M.cx - 80, M.cy - 30], [M.cx, M.cy + 50], [M.cx + 110, M.cy - 20]]);
    },
    /* v1.26: the moth sheet. A white sheet hung between two poles on the
       grass between the cottage garden and the creek, with a lantern to hang
       beside it after dark - which is how people really look for moths.
       It takes no random numbers, so nothing else in the world moves; the
       grass and reeds standing where it goes are cleared away. */
    buildMothSheet: function () {
      var self = this, spots = [[4450, 2405], [4440, 2400], [4460, 2396], [4430, 2412], [4470, 2392]];
      var at = null;
      for (var i = 0; i < spots.length && !at; i++) {
        var s = spots[i], ok = !this.blocked(s[0], s[1], 30) && !this.isWater(s[0] - 36, s[1]) && !this.isWater(s[0] + 36, s[1]);
        if (ok && (this.blocked(s[0] - 34, s[1], 4) || this.blocked(s[0] + 34, s[1], 4))) ok = false;
        if (ok && this.blocked(s[0], s[1] + 30, 9)) ok = false;
        if (ok) this.props.forEach(function (q) {
          if (ok && (q.type === 'sign' || q.pick) && Math.abs(q.x - s[0]) < 46 && q.y > s[1] - 24 && q.y < s[1] + 44) ok = false;
        });
        if (ok) at = s;
      }
      if (!at) at = spots[0];
      var dead = new Set();
      this.props.forEach(function (q) {
        if (q.solid || q.type === 'sign' || q.pick || q.type === 'house') return;
        if (Math.abs(q.x - at[0]) < 44 && q.y > at[1] - 18 && q.y < at[1] + 44) dead.add(q);
      });
      if (dead.size) this._removeProps(dead);
      var p = { type: 'mothSheet', x: at[0], y: at[1], r: 34, seed: 0.41, solid: true, rad: 16 };
      this.props.push(p);
      this._addSolid(p);
      /* and the two poles, so she walks round the ends and not through them */
      for (var k = -1; k <= 1; k += 2) {
        var post = { type: 'sheetPole', x: at[0] + k * 32, y: at[1], r: 4, seed: 0, solid: true, rad: 4 };
        this._colliders.push(post);
        this._addSolid(post);
      }
      this.mothSheet = p;
    },
    /* v1.29: the bee hotel. A little wooden house on a post, out past the
       right-hand end of her garden fence, facing the morning sun the way bee
       hotels should. It takes no random numbers either, so nothing else in
       the world moves; the flowers and grass standing where it goes, and on
       the patch in front where she stands to look, are cleared away. */
    buildBeeHotel: function () {
      var spots = [[4952, 2506], [4958, 2500], [4946, 2512], [4966, 2508], [4940, 2500]];
      var at = null;
      for (var i = 0; i < spots.length && !at; i++) {
        var s = spots[i], ok = !this.blocked(s[0], s[1], 24) && !this.isWater(s[0], s[1]);
        if (ok && this.blocked(s[0], s[1] + 24, 9)) ok = false;
        if (ok) this.props.forEach(function (q) {
          if (ok && (q.type === 'sign' || q.pick) && Math.abs(q.x - s[0]) < 30 && q.y > s[1] - 20 && q.y < s[1] + 40) ok = false;
        });
        if (ok) at = s;
      }
      if (!at) at = spots[0];
      var dead = new Set();
      this.props.forEach(function (q) {
        if (q.solid || q.type === 'sign' || q.pick || q.type === 'house') return;
        if (Math.abs(q.x - at[0]) < 30 && q.y > at[1] - 14 && q.y < at[1] + 40) dead.add(q);
      });
      if (dead.size) this._removeProps(dead);
      var p = { type: 'beeHotel', x: at[0], y: at[1], r: 20, seed: 0.3, solid: true, rad: 6 };
      this.props.push(p);
      this._addSolid(p);
      this.beeHotel = p;
    },
    /* v1.30: the pond-dipping platform. A little wooden deck that runs out
       from the east shore of the Lily Pond over the shallows, the way
       nature reserves build them, so she can dip a net with dry feet. It
       takes no random numbers, so nothing else in the world moves; the lily
       pads, reeds and grass where it goes, and on the patch of shore she
       walks onto it from, are cleared away. */
    buildDipDeck: function () {
      var self = this, rows = [2945, 2937, 2953, 2929, 2961, 2921, 2969];
      var LEN = 104, OVER = 10, HALFW = 26, LAND = 40;
      var at = null;
      for (var i = 0; i < rows.length && !at; i++) {
        var yc = rows[i], xe = -1, x;
        /* the shore: the first dry ground east of the middle of the pond */
        for (x = POND_E.cx + POND_E.rx - 120; x < POND_E.cx + POND_E.rx + 120; x += 2) {
          if (this.waterKind(x, yc) === POND && !this.isWater(x + 2, yc)) { xe = x + 2; break; }
        }
        if (xe < 0) continue;
        var ok = true, yy;
        /* the deck itself is over the pond, all of it */
        for (x = xe - LEN; x <= xe - 6 && ok; x += 4) {
          for (yy = yc - HALFW; yy <= yc + HALFW && ok; yy += 4) if (this.waterKind(x, yy) !== POND) ok = false;
        }
        /* and the patch she walks onto it from is dry and open */
        for (x = xe + 6; x <= xe + LAND && ok; x += 4) {
          for (yy = yc - HALFW + 4; yy <= yc + HALFW - 4 && ok; yy += 4) if (this.isWater(x, yy) || this.blocked(x, yy, 6)) ok = false;
        }
        if (ok) this.props.forEach(function (q) {
          if (!ok) return;
          var inside = q.x > xe - LEN - 8 && q.x < xe + LAND + 6 && q.y > yc - HALFW - 10 && q.y < yc + HALFW + 14;
          if (inside && (q.solid || q.pick || q.type === 'sign')) ok = false;
        });
        if (ok) at = { xe: xe, yc: yc };
      }
      if (!at) return;   // never seen; then there is simply no platform
      var x0 = at.xe - LEN, x1 = at.xe + OVER, y0 = at.yc - HALFW, y1 = at.yc + HALFW;
      var dead = new Set();
      this.props.forEach(function (q) {
        if (q.solid || q.type === 'sign' || q.pick || q.type === 'house') return;
        /* a lily pad reaches out as far as it is wide */
        var rx = q.type === 'lilypad' || q.type === 'duckweed' ? (q.r || 0) + 4 : 0, ry = rx * 0.7;
        if (q.x + rx > x0 - 10 && q.x - rx < at.xe + LAND + 6 && q.y + ry > y0 - 10 && q.y - ry < y1 + 16) dead.add(q);
      });
      if (dead.size) this._removeProps(dead);
      var cx = (x0 + x1) / 2;
      var p = { type: 'dipDeck', x: cx, y: at.yc, r: 30, seed: 0.37, solid: false, rad: 0,
        x0: x0, x1: x1, y0: y0, y1: y1, xe: at.xe, cx: cx, cy: at.yc };
      this.props.push(p);
      /* the rail along the front (south) side stands up, so it is drawn in
         among her and the animals and passes in front of her feet */
      this.props.push({ type: 'dipRail', x: cx, y: y1 + 1, r: 30, seed: 0.37, solid: false, rad: 0, deck: p });
      /* and a little sign on the shore beside it */
      var sx = at.xe + 30, sy = y0 - 12;
      if (!this.isWater(sx, sy) && !this.blocked(sx, sy, 4)) {
        this.props.push({ type: 'sign', x: sx, y: sy, r: 22, seed: 0.5, solid: false, rad: 0, label: 'Pond Dipping' });
      }
      this.dipDeck = p;
    },
    /* v1.32: patches of soft mud, and of soft sand in the desert, where the
       animals leave their tracks. About two in each kind of place, more
       beside the ponds, the river and the marsh, never closer together than
       a short walk. It takes no random numbers: the spots are tried in an
       order made from their own position, so nothing else in the world
       moves. The grass and flowers standing on a patch are cleared away;
       anything solid, a sign, a thing to pick or a building rules a spot
       out. */
    buildTrackMud: function () {
      var self = this, PL = GG.TRACK_PLACES;
      this.trackMud = [];
      if (!PL) return;
      var RX = 56, RY = 25, CS = 200, GAP = 430;
      var CAP = { water: 7, garden: 2, orchard: 2, meadow: 3, hill: 2, desert: 2, forest: 3, taiga: 2, mountain: 2,
        farmyard: 1, dogpark: 1 };
      var got = {}, out = this.trackMud;
      var propsNear = propBuckets(this.props, CS);   // v1.48.1
      /* where to look for water round a patch: two rings of eight, the outer one turned half a step */
      var RING = [];
      for (var ri = 0; ri < 8; ri++) for (var rr = 0; rr < 2; rr++) {
        var ra = (ri + rr * 0.5) / 8 * Math.PI * 2, RR = rr ? 92 : 70;
        RING.push(Math.cos(ra) * (RX + RR - 40), Math.sin(ra) * (RY + RR - 40));
      }
      function poolOf(x, y, bm) {
        var near = null;
        for (var i = 0; i < RING.length; i += 2) {
          var k = self.waterKind(x + RING[i], y + RING[i + 1]);
          if (k === SEA || k === ESTUARY || k === TIDEPOOL) return null;
          if (k === POND || k === STREAM || k === RIVER || k === MARSH) near = 'water';
        }
        if (near) return near;
        if (bm === undefined) bm = self.biomeAt(x, y);
        if (!PL[bm]) return null;
        /* v1.62.1: a place that has all its patches already cannot take
           this one whatever its edges are, so they are not looked at */
        if ((got[bm] || 0) >= (CAP[bm] || 0)) return null;
        /* all of it in the one place */
        if (self.biomeAt(x - RX, y) !== bm || self.biomeAt(x + RX, y) !== bm || self.biomeAt(x, y - RY) !== bm || self.biomeAt(x, y + RY) !== bm) return null;
        return bm;
      }
      /* v1.52.1: every test is still made, and a spot fits only if it passes
         them all, so the answers are the same; the cheapest go first */
      var spec = [self.mothSheet, self.beeHotel, self.dipDeck, self.HOUSE];
      var BX = Math.max(RX + propsNear.rmax * 0.7, RX + 18) + 1, BY = Math.max(RY * 0.3 + propsNear.rmax * 2.3, RY + 22) + 1;
      function fits(x, y) {
        var i, j, k;
        for (i = 0; i < spec.length; i++) if (spec[i] && Math.hypot(spec[i].x - x, spec[i].y - y) < 260) return false;
        /* dry ground all over, and a little round it */
        for (i = -2; i <= 2; i++) for (j = -1; j <= 1; j++) {
          if (self.isWater(x + i * (RX + 14) / 2, y + j * (RY + 12))) return false;
        }
        /* only the props that could fail one of the tests below: a solid
           one reaching in front, or any one on the patch itself */
        var LS = propsNear.box(x - BX, y - RY - 30, x + BX, y + BY);
        for (k = 0; k < LS.length; k++) {
          var L = LS[k];
          for (i = 0; i < L.length; i++) {
            var q = L[i];
            /* a tree or bush in front would hide the tracks behind its leaves */
            if (q.solid && q.y > y && Math.abs(q.x - x) < RX + q.r * 0.7 &&
                q.y - q.r * (q.r >= 30 ? 2.3 : 1.3) < y + RY * 0.3) return false;
            if (Math.abs(q.x - x) > RX + 18 || q.y < y - RY - 30 || q.y > y + RY + 22) continue;
            if (q.solid || q.pick || q.type === 'sign' || q.type === 'house' || FLAT[q.type] === 1 || q.type === 'dipRail') return false;
          }
        }
        for (i = -2; i <= 2; i++) for (j = -1; j <= 1; j++) {
          if (self.blocked(x + i * RX / 2, y + j * RY * 0.7, 6)) return false;
        }
        /* room to stand beside it, one side or the other */
        if (self.blocked(x - RX - 16, y + 4, 8) && self.blocked(x + RX + 16, y + 4, 8)) return false;
        return true;
      }
      var STEP = 70, cand = [];
      for (var gx = 1; gx * STEP < this.W - STEP; gx++) {
        for (var gy = 1; gy * STEP < this.H - STEP; gy++) {
          cand.push([gx, gy, GG.hash2(gx, gy, 9321)]);
        }
      }
      cand.sort(function (a, b) { return a[2] - b[2]; });
      var FINE = { garden: [] }, F = 35;
      function tryAt(x, y, seed, gap, only, look) {
        var g2 = gap * gap;
        for (var m = 0; m < out.length; m++) {
          var ex = out[m].x - x, ey = (out[m].y - y) * 1.2;
          if (ex * ex + ey * ey < g2) return false;
        }
        var bm = self.biomeAt(x, y);
        /* a busy little place: keep the closer spots round here for later */
        if (look && FINE[bm] && !self.isWater(x, y)) {
          var cx = Math.round(x / F), cy = Math.round(y / F);
          for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) FINE[bm].push((cx + a) + ',' + (cy + b));
        }
        /* nothing left to fill here: skip the looking */
        if ((got.water || 0) >= CAP.water && (got[bm] || 0) >= (CAP[bm] || 0)) return false;
        var pool = poolOf(x, y, bm);
        if (!pool || (only && pool !== only) || (got[pool] || 0) >= (CAP[pool] || 0)) return false;
        if (!fits(x, y)) return false;
        got[pool] = (got[pool] || 0) + 1;
        out.push({ type: 'trackMud', x: Math.round(x), y: Math.round(y), r: RX, rx: RX, ry: RY, seed: seed,
          solid: false, rad: 0, pool: pool, sand: pool === 'desert', tIdx: out.length });
        return true;
      }
      for (var n = 0; n < cand.length; n++) {
        tryAt(cand[n][0] * STEP + (GG.hash2(cand[n][0], cand[n][1], 9322) - 0.5) * STEP * 0.8,
          cand[n][1] * STEP + (GG.hash2(cand[n][0], cand[n][1], 9323) - 0.5) * STEP * 0.8, cand[n][2], GAP, null, true);
      }
      /* the garden is small and busy: look closer there, so it gets one too */
      Object.keys(FINE).forEach(function (want) {
        if (got[want]) return;
        var seen = {}, fine = [];
        FINE[want].forEach(function (key) {
          if (seen[key]) return;
          seen[key] = 1;
          var c = key.split(','), fx = +c[0], fy = +c[1];
          if (fx < 2 || fy < 2 || fx * F >= self.W - F || fy * F >= self.H - F) return;
          fine.push([fx, fy, GG.hash2(fx, fy, 9324)]);
        });
        fine.sort(function (a, b) { return a[2] - b[2]; });
        for (var f = 0; f < fine.length && !got[want]; f++) tryAt(fine[f][0] * F, fine[f][1] * F, fine[f][2], 360, want);
      });
      /* the grass and flowers standing on each patch go */
      var dead = new Set();
      out.forEach(function (p) {
        propsNear(p.x, p.y).forEach(function (q) {
          if (q.solid || q.pick || q.type === 'sign' || q.type === 'house' || FLAT[q.type] === 1) return;
          var dx = (q.x - p.x) / (RX + 22), dy = (q.y - p.y) / (RY + 20);
          if (dx * dx + dy * dy < 1) dead.add(q);
        });
      });
      if (dead.size) this._removeProps(dead);
      out.forEach(function (p) { self.props.push(p); });
    },
    /* v1.33: the spots where an interesting rock lies waiting each day, in
       the rocky places of the island: the riverbank, the beach and the
       tidepools, the hills and the ridge, the tundra, the Scablands, the
       desert and the Mesa. Like the track patches, it takes no random
       numbers, so nothing else in the world moves, and the grass and flowers
       on a spot are cleared away. */
    buildRockSpots: function () {
      var self = this, PL = GG.ROCK_PLACES;
      this.rockSpots = [];
      if (!PL) return;
      var R = 15, CS = 200, GAP = 300;
      var CAP = { riverbank: 2, beach: 2, shore: 1, hill: 2, mountain: 2, tundra: 1, badlands: 2, desert: 3, mesa: 1 };
      var got = {}, out = this.rockSpots;
      var propsNear = propBuckets(this.props, CS);   // v1.48.1
      function poolOf(x, y) {
        var bm = self.biomeAt(x, y);
        if (!PL[bm]) return null;
        /* v1.62.1: a full place cannot take it, whatever its edges are */
        if ((got[bm] || 0) >= CAP[bm]) return null;
        var d = R + 22;
        if (self.biomeAt(x - d, y) !== bm || self.biomeAt(x + d, y) !== bm || self.biomeAt(x, y - d) !== bm || self.biomeAt(x, y + d) !== bm) return null;
        return bm;
      }
      var spec = [self.mothSheet, self.beeHotel, self.dipDeck, self.HOUSE];
      /* how far a prop can be and still fail a test below: a solid one in
         front, a track patch nearby, or any one on the spot itself */
      var mrx = 0, mry = 0;
      (this.trackMud || []).forEach(function (q) { if (q.rx > mrx) mrx = q.rx; if (q.ry > mry) mry = q.ry; });
      var BX = Math.max(R + propsNear.rmax * 0.7, mrx + 120, R + 26) + 1;
      var BY0 = Math.max(mry + 90, R + 30) + 1, BY = Math.max(R + propsNear.rmax * 2.3, mry + 90, R + 22) + 1;
      function fits(x, y) {
        var i, j, k;
        /* v1.52.1: the cheapest tests first; it must still pass them all */
        for (i = 0; i < spec.length; i++) if (spec[i] && Math.hypot(spec[i].x - x, spec[i].y - y) < 220) return false;
        /* dry and open ground all round it */
        for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) {
          if (self.isWater(x + i * (R + 16), y + j * (R + 10))) return false;
        }
        var LS = propsNear.box(x - BX, y - BY0, x + BX, y + BY);
        for (k = 0; k < LS.length; k++) {
          var L = LS[k];
          for (i = 0; i < L.length; i++) {
            var q = L[i];
            /* a tree or bush in front would hide it */
            if (q.solid && q.y > y && Math.abs(q.x - x) < R + q.r * 0.7 &&
                q.y - q.r * (q.r >= 30 ? 2.3 : 1.3) < y + R) return false;
            if (q.type === 'trackMud' && Math.abs(q.x - x) < q.rx + 120 && Math.abs(q.y - y) < q.ry + 90) return false;
            if (Math.abs(q.x - x) > R + 26 || q.y < y - R - 30 || q.y > y + R + 22) continue;
            if (q.solid || q.pick || q.type === 'sign' || q.type === 'house' || FLAT[q.type] === 1 || q.type === 'dipRail') return false;
          }
        }
        for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) {
          if (self.blocked(x + i * R, y + j * R * 0.7, 6)) return false;
        }
        /* room to stand beside it, one side or the other */
        if (self.blocked(x - R - 22, y + 4, 8) && self.blocked(x + R + 22, y + 4, 8)) return false;
        return true;
      }
      var STEP = 60, cand = [];
      for (var gx = 1; gx * STEP < this.W - STEP; gx++) {
        for (var gy = 1; gy * STEP < this.H - STEP; gy++) {
          cand.push([gx, gy, GG.hash2(gx, gy, 9331)]);
        }
      }
      cand.sort(function (a, b) { return a[2] - b[2]; });
      var g2 = GAP * GAP, left = 0;
      for (var pk in CAP) left += CAP[pk];
      /* v1.52.1: once every place has all the spots it can take, no later
         candidate can be used, so the looking stops there */
      for (var n = 0; n < cand.length && left > 0; n++) {
        var x = cand[n][0] * STEP + (GG.hash2(cand[n][0], cand[n][1], 9332) - 0.5) * STEP * 0.8;
        var y = cand[n][1] * STEP + (GG.hash2(cand[n][0], cand[n][1], 9333) - 0.5) * STEP * 0.8;
        var far = true;
        for (var m = 0; m < out.length; m++) {
          var ex = out[m].x - x, ey = (out[m].y - y) * 1.2;
          if (ex * ex + ey * ey < g2) { far = false; break; }
        }
        if (!far || x < 140 || y < 140 || x > this.W - 140 || y > this.H - 140) continue;
        var pool = poolOf(x, y);
        if (!pool || (got[pool] || 0) >= CAP[pool]) continue;
        if (!fits(x, y)) continue;
        got[pool] = (got[pool] || 0) + 1;
        left--;
        out.push({ type: 'rockSpot', x: Math.round(x), y: Math.round(y), r: R, seed: cand[n][2],
          solid: false, rad: 0, pool: pool, rIdx: out.length });
      }
      /* the grass and flowers standing on each spot go */
      var dead = new Set();
      out.forEach(function (p) {
        propsNear(p.x, p.y).forEach(function (q) {
          if (q.solid || q.pick || q.type === 'sign' || q.type === 'house' || FLAT[q.type] === 1) return;
          var dx = (q.x - p.x) / (R + 16), dy = (q.y - p.y) / (R + 12);
          if (dx * dx + dy * dy < 1) dead.add(q);
        });
      });
      if (dead.size) this._removeProps(dead);
      out.forEach(function (p) { self.props.push(p); });
    },
    /* v1.34: the spots where a fallen leaf lies under a tree each day, for
       the leaf detective. A spot keeps its tree for good, and the tree
       decides the leaf. Like the rocks, it takes no random numbers, so
       nothing else in the world moves. The grass and flowers on a spot are
       cleared away. */
    buildLeafSpots: function () {
      var self = this, TR = GG.LEAF_TREES, CAP = GG.LEAF_CAP;
      this.leafSpots = [];
      if (!TR || !CAP) return;
      var R = 12, CS = 200, GAP = 380, out = this.leafSpots, got = {}, kth = {};
      var SHARE = { cliffOak: 'garryOak', krummholz: 'subalpineFir' };
      var propsNear = propBuckets(this.props, CS);   // v1.48.1
      var spec = [this.mothSheet, this.beeHotel, this.dipDeck, this.HOUSE].concat(this.rockSpots || []);
      function fits(x, y, tree) {
        var i, j;
        if (x < 140 || y < 140 || x > self.W - 140 || y > self.H - 140) return false;
        /* v1.52.1: the cheapest tests first; a spot must still pass them all */
        for (i = 0; i < spec.length; i++) if (spec[i] && Math.hypot(spec[i].x - x, spec[i].y - y) < 180) return false;
        for (i = 0; i < out.length; i++) {
          var ex0 = out[i].x - x, ey0 = (out[i].y - y) * 1.2;
          if (ex0 * ex0 + ey0 * ey0 < GAP * GAP) return false;
        }
        for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) {
          if (self.isWater(x + i * (R + 14), y + j * (R + 8))) return false;
        }
        var LS = propsNear.lists(x, y);
        for (var k = 0; k < LS.length; k++) {
          var L = LS[k];
          for (i = 0; i < L.length; i++) {
            var q = L[i];
            if (q === tree) continue;
            /* a tree or bush in front would hide it */
            if (q.solid && q.y > y && Math.abs(q.x - x) < R + q.r * 0.7 &&
                q.y - q.r * (q.r >= 30 ? 2.3 : 1.3) < y + R) return false;
            if (q.pick && Math.hypot(q.x - x, (q.y - y) * 1.15) < 96) return false;
            if (q.type === 'trackMud' && Math.abs(q.x - x) < q.rx + 90 && Math.abs(q.y - y) < q.ry + 70) return false;
            if (Math.abs(q.x - x) > R + 26 || q.y < y - R - 30 || q.y > y + R + 22) continue;
            if (q.solid || q.pick || q.type === 'sign' || q.type === 'house' || FLAT[q.type] === 1 || q.type === 'dipRail') return false;
          }
        }
        for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) {
          if (self.blocked(x + i * R, y + j * R * 0.7, 6)) return false;
        }
        if (self.onBridge && self.onBridge(x, y, 30)) return false;
        /* room to stand beside it, one side or the other */
        if ((self.blocked(x - R - 22, y + 4, 8) || self.isWater(x - R - 22, y + 4)) &&
            (self.blocked(x + R + 22, y + 4, 8) || self.isWater(x + R + 22, y + 4))) return false;
        return true;
      }
      /* v1.52.1: once every kind of tree has all the spots it can take, no
         later tree can get one, so the looking stops there */
      var left = 0;
      for (var ck0 in CAP) if (!SHARE[ck0]) left += CAP[ck0];
      for (var n = 0; n < this.props.length && left > 0; n++) {
        var q = this.props[n], kinds = TR[q.type];
        if (!kinds || !kinds.length) continue;
        var ck = SHARE[q.type] || q.type;
        if ((got[ck] || 0) >= (CAP[ck] || 0)) continue;
        var bm = this.biomeAt(q.x, q.y);
        if (bm === 'mesa' || bm === 'dogpark') continue;
        /* in front of the trunk; well clear of an apple tree, whose apples
           she picks standing close by */
        var off = (q.rad || 8) + (q.type === 'appleTree' ? 64 : 16);
        var side = GG.hash2(Math.round(q.x), Math.round(q.y), 9441) < 0.5 ? 1 : -1;
        var tries = [[side * off * 0.35, off], [-side * off * 0.35, off], [0, off + 14]], at = null;
        for (var t = 0; t < tries.length && !at; t++) {
          var x = Math.round(q.x + tries[t][0]), y = Math.round(q.y + tries[t][1]);
          if (fits(x, y, q)) at = { x: x, y: y };
        }
        if (!at) continue;
        got[ck] = (got[ck] || 0) + 1;
        left--;
        var k = kth[q.type] = (kth[q.type] || 0);
        kth[q.type]++;
        out.push({ type: 'leafSpot', x: at.x, y: at.y, r: R, seed: GG.hash2(at.x, at.y, 9442), solid: false, rad: 0,
          tree: q.type, tx: q.x, ty: q.y, sp: kinds[k % kinds.length], pool: bm, lIdx: out.length });
      }
      var dead = new Set();
      out.forEach(function (p) {
        propsNear(p.x, p.y).forEach(function (q) {
          if (q.solid || q.pick || q.type === 'sign' || q.type === 'house' || FLAT[q.type] === 1) return;
          var dx = (q.x - p.x) / (R + 14), dy = (q.y - p.y) / (R + 10);
          if (dx * dx + dy * dy < 1) dead.add(q);
        });
      });
      if (dead.size) this._removeProps(dead);
      out.forEach(function (p) { self.props.push(p); });
    },
    /* is she standing in front of this thing (a telescope, the board)? */
    standingAt: function (p, x, y, reach) {
      return Math.abs(p.x - x) < (reach || 46) && y - p.y > -30 && y - p.y < (reach || 46) + 6 &&
        Math.hypot(p.x - x, p.y - y) < (reach || 46) + 8;
    },
    /* the telescope she is standing at, if any */
    telescopeNear: function (x, y, reach) {
      for (var i = 0; i < this.telescopes.length; i++) {
        var p = this.telescopes[i];
        if (Math.abs(p.x - x) < (reach || 46) && y - p.y > -30 && y - p.y < (reach || 46) + 6 &&
            Math.hypot(p.x - x, p.y - y) < (reach || 46) + 8) return p;
      }
      return null;
    },

    buildMesa: function (add) {
      var self = this, R = GG.mulberry32(20260926), M = MESA;
      var placed = [];
      function clearOf(x, y, gap) {
        for (var i = 0; i < placed.length; i++) {
          if (Math.hypot(placed[i].x - x, (placed[i].y - y) * 1.3) < gap) return false;
        }
        return true;
      }
      function onTop(maxV, gap, tries) {
        for (var a = 0; a < (tries || 300); a++) {
          var ang = R() * Math.PI * 2, rr = Math.sqrt(R()) * Math.sqrt(maxV);
          var x = M.cx + Math.cos(ang) * M.rx * rr, y = M.cy + Math.sin(ang) * M.ry * rr;
          if (onMesaTrail(x, y) || segDist(x, y, MESA_TRAIL[1], MESA_TRAIL[2]) < 34) continue;
          if (!clearOf(x, y, gap)) continue;
          return { x: x, y: y };
        }
        return null;
      }
      var i, at;
      /* granite boulders the ice sheet left on top (true of Steamboat Rock) */
      for (i = 0; i < 3; i++) {
        at = onTop(0.6, 90); if (!at) break;
        placed.push(add('erratic', at.x, at.y, 22 + R() * 10, true, 17));
      }
      for (i = 0; i < 9; i++) {
        at = onTop(0.72, 64); if (!at) break;
        placed.push(add('sagebrush', at.x, at.y, 24 + R() * 10, true, 12));
      }
      for (i = 0; i < 4; i++) {
        at = onTop(0.72, 60); if (!at) break;
        placed.push(add('rabbitbrush', at.x, at.y, 20 + R() * 8, true, 11));
      }
      /* flowers to pick: balsamroot and bitterroot */
      [['arrowleaf_balsamroot', 2], ['bitterroot', 3]].forEach(function (pp) {
        for (var k = 0; k < pp[1]; k++) {
          var q = onTop(0.7, 58); if (!q) break;
          placed.push(add('pickFlower', q.x, q.y, 18 + R() * 3, false, 0, { pick: pp[0], biome: 'mesa' }));
        }
      });
      for (i = 0; i < 8; i++) {
        at = onTop(0.8, 40); if (!at) break;
        placed.push(add('balsamroot', at.x, at.y, 15 + R() * 5));
      }
      for (i = 0, at = null; i < 46; i++) {
        at = onTop(0.84, 22, 40); if (!at) continue;
        placed.push(add('bunchgrass', at.x, at.y, 13 + R() * 7));
      }
      /* the rubble fallen off the face, along its foot */
      for (i = 0; i < 16; i++) {
        var tx = M.cx - M.rx * 0.92 + R() * M.rx * 1.84;
        var ty = mesaEdge(tx) + mesaFaceH(tx) + 8 + R() * 22;
        if (onMesaTrail(tx, ty) || segDist(tx, ty, MESA_TRAIL[0], MESA_TRAIL[1]) < 40) continue;
        add('talus', tx, ty, 12 + R() * 10, false, 0);
      }
      var T0 = MESA_TRAIL[0];
      add('sign', T0.x - 56, T0.y + 12, 26, false, 0, { label: 'The Mesa' });
      add('sign', M.cx - 40, M.cy - 40, 26, false, 0, { label: 'Lookout' });
      void self;
    },
    /* Paint the cliff face, its rim and the trail into a ground chunk, so
       the whole mesa costs nothing a frame. World units, chunk-local. */
    _paintMesa: function (c, cx, cy) {
      var C = this.CHUNK, M = MESA;
      var bx0 = M.cx - M.rx - 70, bx1 = M.cx + M.rx + 70, by0 = M.cy - M.ry - 60, by1 = M.cy + M.ry + M.face + 90;
      if (cx * C > bx1 || (cx + 1) * C < bx0 || cy * C > by1 || (cy + 1) * C < by0) return;
      var R = GG.mulberry32(4242), x, i;
      c.save();
      c.translate(-cx * C, -cy * C);
      c.beginPath(); c.rect(cx * C, cy * C, C, C); c.clip();
      function ellipsePath(k) {
        c.beginPath(); c.ellipse(M.cx, M.cy, M.rx * k, M.ry * k, 0, 0, Math.PI * 2);
      }
      /* the drop round the north side: a shadow falling away from the rim */
      var sh = c.createRadialGradient(M.cx, M.cy, M.ry * 0.95, M.cx, M.cy, M.ry * 1.25);
      c.save(); c.scale(M.rx / M.ry, 1);
      c.restore();
      c.fillStyle = 'rgba(48,38,30,0.16)';
      ellipsePath(1.16); c.fill();
      c.fillStyle = 'rgba(48,38,30,0.12)';
      ellipsePath(1.08); c.fill();
      /* repaint the top over the shadow in its own grass colours */
      c.save();
      ellipsePath(1); c.clip();
      var g = c.createLinearGradient(0, M.cy - M.ry, 0, M.cy + M.ry);
      g.addColorStop(0, 'rgba(214,206,140,0.55)'); g.addColorStop(1, 'rgba(186,176,104,0.35)');
      rect(c, g, M.cx - M.rx, M.cy - M.ry, M.rx * 2, M.ry * 2);
      /* tufts of grass and a few sage-grey shrubs painted into the top */
      for (i = 0; i < 260; i++) {
        var a = R() * Math.PI * 2, rr = Math.sqrt(R());
        var px = M.cx + Math.cos(a) * M.rx * rr, py = M.cy + Math.sin(a) * M.ry * rr;
        c.strokeStyle = R() < 0.5 ? 'rgba(150,140,76,0.55)' : 'rgba(206,196,120,0.7)';
        c.lineWidth = 1.1;
        sline(c, px, py, px - 2 + R() * 4, py - 4 - R() * 4);
      }
      c.restore();
      /* the caprock rim all the way round */
      c.lineWidth = 7; c.strokeStyle = '#46423f';
      ellipsePath(1); c.stroke();
      c.lineWidth = 2; c.strokeStyle = 'rgba(160,150,120,0.8)';
      ellipsePath(0.975); c.stroke();
      /* the south face: the part you see from down on the flat */
      var x0 = M.cx - M.rx + 1, x1 = M.cx + M.rx - 1, step = 4;
      pen(c, x0, mesaEdge(x0));
      for (x = x0; x <= x1; x += step) c.lineTo(x, mesaEdge(x));
      for (x = x1; x >= x0; x -= step) c.lineTo(x, mesaEdge(x) + mesaFaceH(x));
      c.closePath();
      c.save();
      c.clip();
      c.fillStyle = '#4a4440';
      c.fillRect(x0, M.cy, x1 - x0, M.ry + M.face + 10);
      for (x = x0; x <= x1; x += 3) {
        var e = mesaEdge(x), h = mesaFaceH(x);
        /* caprock band */
        rect(c, '#3b3a3d', x, e, 3.2, h * 0.16);
        /* the colonnade: tall six-sided columns, catching the sun on one side */
        c.fillStyle = (Math.floor(x / 7) % 2) ? '#57504a' : '#4a4440';
        c.fillRect(x, e + h * 0.16, 3.2, h * 0.42);
        /* a rusty weathered stripe and a yellow-brown one */
        rect(c, '#8a5a3c', x, e + h * 0.58, 3.2, h * 0.07);
        rect(c, '#5e5550', x, e + h * 0.65, 3.2, h * 0.2);
        rect(c, '#a07a4a', x, e + h * 0.85, 3.2, h * 0.05);
        rect(c, '#4f4843', x, e + h * 0.9, 3.2, h * 0.1 + 1);
      }
      /* column joints */
      nib(c, 'rgba(30,26,24,0.55)', 1);
      for (x = x0 + 3; x <= x1; x += 7) {
        var e2 = mesaEdge(x), h2 = mesaFaceH(x);
        sline(c, x, e2 + h2 * 0.17, x + (R() - 0.5), e2 + h2 * 0.57);
      }
      /* the jumbled entablature: short broken joints every which way */
      c.strokeStyle = 'rgba(34,30,27,0.5)';
      for (i = 0; i < 180; i++) {
        var jx = x0 + R() * (x1 - x0), je = mesaEdge(jx), jh = mesaFaceH(jx);
        var jy = je + jh * (0.66 + R() * 0.18), ja = R() * Math.PI, jl = 2 + R() * 4;
        sline(c, jx, jy, jx + Math.cos(ja) * jl, jy + Math.sin(ja) * jl);
      }
      /* sunlight across the top of the face, shade at its foot */
      var fg = c.createLinearGradient(0, M.cy + M.ry * 0.3, 0, M.cy + M.ry + M.face);
      fg.addColorStop(0, 'rgba(255,236,190,0.16)'); fg.addColorStop(1, 'rgba(20,14,10,0.18)');
      rect(c, fg, x0, M.cy, x1 - x0, M.ry + M.face + 10);
      c.restore();
      /* the talus apron along the foot */
      for (i = 0; i < 420; i++) {
        var tx = x0 + R() * (x1 - x0), tb = mesaEdge(tx) + mesaFaceH(tx);
        var ty = tb + Math.pow(R(), 1.8) * 30 - 2;
        c.fillStyle = R() < 0.5 ? '#6f6660' : '#85796e';
        c.beginPath(); c.ellipse(tx, ty, 1.5 + R() * 2.6, 1 + R() * 1.6, 0, 0, Math.PI * 2); c.fill();
      }
      /* the trail: packed tan earth edged with stones, with steps up the face */
      var T = MESA_TRAIL;
      c.lineCap = 'round'; c.lineJoin = 'round';
      nib(c, '#8f7a58', 30);
      pen(c, T[0].x, T[0].y); c.lineTo(T[1].x, T[1].y); c.lineTo(T[2].x, T[2].y); c.stroke();
      nib(c, '#cdb88c', 24);
      pen(c, T[0].x, T[0].y); c.lineTo(T[1].x, T[1].y); c.lineTo(T[2].x, T[2].y); c.stroke();
      nib(c, 'rgba(120,98,66,0.55)', 1.6);
      for (var sgi = 0; sgi < 2; sgi++) {
        var A = T[sgi], B = T[sgi + 1], L = Math.hypot(B.x - A.x, B.y - A.y);
        var ux = (B.x - A.x) / L, uy = (B.y - A.y) / L;
        for (var d = 9; d < L - 4; d += 9) {
          var mx = A.x + ux * d, my = A.y + uy * d;
          sline(c, mx - uy * 10, my + ux * 10, mx + uy * 10, my - ux * 10);
        }
        for (d = 5; d < L; d += 11) {
          c.fillStyle = '#7d7266';
          c.beginPath(); c.ellipse(A.x + ux * d - uy * 14, A.y + uy * d + ux * 14, 2.4, 1.6, 0, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.ellipse(A.x + ux * d + uy * 14, A.y + uy * d - ux * 14, 2.4, 1.6, 0, 0, Math.PI * 2); c.fill();
        }
      }
      c.restore();
    },

    /* ---------- collision ---------- */
    blocked: function (x, y, rad) {
      if (x < 24 || y < 40 || x > this.W - 24 || y > this.H - 24) return true;
      if (this.isDeepWater(x, y) && !this.onBridge(x, y, 6) && !this.onDeck(x, y, -5)) return true;   // the stream and the pools are waded, not blocked
      var H = this.HOUSE;
      if (x > H.x - H.w / 2 - rad && x < H.x + H.w / 2 + rad &&
          y > H.y - H.w * 0.72 - rad && y < H.y + 3) return true;   // to the very front of the wall, so she is never hidden behind it
      if (GG.Yard && GG.Yard.blocked(x, y, rad)) return true;   // v1.20: the habitats out in the yard (src/game/yard.js)
      if (x > 520 && x < 1240 && y > 2100 && y < 2640 && this.mesaBlocked(x, y, rad || 0)) return true;
      var G = this.gridN, cx = Math.floor(x / GS), cy = Math.floor(y / GS);
      for (var gx = -1; gx <= 1; gx++) {
        for (var gy = -1; gy <= 1; gy++) {
          var list = G[gkey(cx + gx, cy + gy)];
          if (!list) continue;
          for (var i = 0; i < list.length; i++) {
            var p = list[i];
            var dx = x - p.x, dy = (y - p.y) * 1.55;
            var rr = p.rad + rad;
            if (dx * dx + dy * dy < rr * rr) return true;
          }
        }
      }
      return false;
    },

    /* ---------- painting the ground ---------- */
    waterRGB: function (kind, depth) {
      /* v1.20: clearer, brighter water - turquoise shallows over a deep
         blue, the marsh still tea-dark (v1.56.1: the colours are kept in
         WATER_RGB, not made afresh for every cell) */
      var P = (kind >= 0 && kind < 8 && WATER_RGB[kind]) || WATER_RGB[0], shallow = P[0], deep = P[1];
      var t = GG.clamp(depth, 0, 1);
      return [shallow[0] + (deep[0] - shallow[0]) * t,
              shallow[1] + (deep[1] - shallow[1]) * t,
              shallow[2] + (deep[2] - shallow[2]) * t];
    },

    waterColour: function (kind, depth) {
      var c = this.waterRGB(kind, depth);
      return 'rgb(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ')';
    },

    /* The biome of every GSTEP-sized cell of a chunk (plus a margin of GPADC
       cells all round), worked out once and shared by the ground colour and
       the blotches. */
    /* v1.77.1: rows y0 to y1 of it (all of them if not given) into out */
    _bioGrid: function (cx, cy, out, y0, y1) {
      var C = this.CHUNK, n = C / GSTEP + GPADC * 2;
      if (!out) out = new Array(n * n);
      if (y0 === undefined) { y0 = 0; y1 = n; }
      /* v1.47.1: the answer at every sample is kept, one byte each, for the
         whole visit. It never changes, so a chunk painted again when she
         walks back - and the strip each chunk shares with the next - is
         looked up instead of worked out afresh (about a fifth of the cost
         of painting a chunk). Every answer is exactly what it was. */
      if (!this._bioMemo) {
        this._bioCols = Math.ceil(this.W / GSTEP) + GPADC * 2 + 1;
        this._bioRows = Math.ceil(this.H / GSTEP) + GPADC * 2 + 1;
        this._bioMemo = new Uint8Array(this._bioCols * this._bioRows);
        this._bioNames = [null]; this._bioCodes = {};
      }
      var M = this._bioMemo, NM = this._bioNames, CD = this._bioCodes, cols = this._bioCols, rows = this._bioRows;
      var g0x = cx * C / GSTEP, g0y = cy * C / GSTEP;
      for (var y = y0; y < y1; y++) {
        var gy = g0y + y, inY = gy >= 0 && gy < rows;
        for (var x = 0; x < n; x++) {
          var gx = g0x + x, idx = inY && gx >= 0 && gx < cols ? gy * cols + gx : -1, code = idx >= 0 ? M[idx] : 0;
          if (code) { out[y * n + x] = NM[code]; continue; }
          var b = this._paintBiome(cx * C + (x - GPADC) * GSTEP + GSTEP / 2,
                                   cy * C + (y - GPADC) * GSTEP + GSTEP / 2);
          out[y * n + x] = b;
          if (idx < 0) continue;
          code = CD[b];
          if (!code && NM.length < 255) { code = NM.length; NM.push(b); CD[b] = code; }
          if (code) M[idx] = code;
        }
      }
      return out;
    },
    /* biomeAt, for painting only: where the beach's wobbly inland edge dips
       and leaves a little pocket of riverbank or meadow with sand all round
       it (there was one by the Footbridge sign), paint it as sand. The
       props were placed with biomeAt itself, so nothing moves. */
    _paintBiome: function (x, y) {
      var b = this.biomeAt(x, y);
      if (b === 'beach' || b === 'shore' || this.mask[this.maskIndex(x, y)] !== NONE) return b;
      if (this.dSea[this.maskIndex(x, y)] > 40) return b;
      var R = 40, sand = 0;
      if (this.biomeAt(x - R, y) === 'beach') sand++;
      if (this.biomeAt(x + R, y) === 'beach') sand++;
      if (this.biomeAt(x, y - R) === 'beach') sand++;
      if (sand >= 2 && this.biomeAt(x, y + R) === 'beach') sand++;
      return sand >= 4 || (sand === 3 && this.dSea[this.maskIndex(x, y)] < 30) ? 'beach' : b;
    },

    /* ---------- v1.20 ground art ----------
       The ground used to be painted at one canvas pixel per world pixel and
       then blown up three times on a phone, so every edge went soft and the
       grass was a mosaic of hard 8 px squares. Now each chunk is painted at
       the screen's own resolution (capped, see _groundScale), the blotches
       and the water are real curves traced round the samples (marching
       squares, below) instead of blurred squares, and the grass is little
       stamped tufts, pebbles, straw and sand grains in each place's own
       colours. It is all still painted once per chunk, never per frame. */

    /* How many canvas pixels to paint per world pixel: the screen's scale,
       capped at 2.5 (a 400 px chunk is then 1000 x 1000, about 4 MB). */
    _groundScale: function () {
      var d = Math.min(window.devicePixelRatio || 1, 2);
      var s = d * ((GG.view && GG.view.zoom) || 1);
      return GG.clamp(Math.round(s * 4) / 4, 1, 2.5);
    },
    /* keep the painted chunks under about 56 MB whatever the scale */
    _chunkCap: function () {
      var s = this._gs || 1, bytes = 4 * (this.CHUNK * s) * (this.CHUNK * s);
      return GG.clamp(Math.floor(56e6 / bytes), 12, CHUNK_CAP);
    },

    /* Marching squares. V is an n x n lattice of numbers, point (i, j) sits
       at (ox + i*step, oy + j*step). Adds to c's current path the region
       where V > iso, as one polygon per lattice square (whole squares are
       merged into runs), so a single fill() paints it with clean,
       anti-aliased curves and no seams. If seg is an array, the boundary
       is pushed onto it as x1, y1, x2, y2 quadruples, for stroking. */
    _march: function (c, V, n, step, ox, oy, iso, seg) {
      var i, j, run, a, b, d, e, code, m, k, px = this._mpx || (this._mpx = new Float32Array(16)),
          py = this._mpy || (this._mpy = new Float32Array(16)), cr = this._mcr || (this._mcr = new Uint8Array(16));
      var cvx = [0, 1, 1, 0], cvy = [0, 0, 1, 1], val = [0, 0, 0, 0];
      for (j = 0; j < n - 1; j++) {
        run = -1;
        for (i = 0; i < n - 1; i++) {
          a = V[j * n + i] - iso; b = V[j * n + i + 1] - iso;
          d = V[(j + 1) * n + i + 1] - iso; e = V[(j + 1) * n + i] - iso;
          code = (a > 0 ? 8 : 0) | (b > 0 ? 4 : 0) | (d > 0 ? 2 : 0) | (e > 0 ? 1 : 0);
          if (code === 15) { if (run < 0) run = i; continue; }
          if (run >= 0) { c.rect(ox + run * step, oy + j * step, (i - run) * step, step); run = -1; }
          if (code === 0) continue;
          val[0] = a; val[1] = b; val[2] = d; val[3] = e;
          m = 0;
          for (k = 0; k < 4; k++) {
            var v0 = val[k], v1 = val[(k + 1) & 3];
            var x0 = cvx[k], y0 = cvy[k], x1 = cvx[(k + 1) & 3], y1 = cvy[(k + 1) & 3];
            if (v0 > 0) { px[m] = x0; py[m] = y0; cr[m] = 0; m++; }
            if ((v0 > 0) !== (v1 > 0)) {
              var f = v0 / (v0 - v1);
              px[m] = x0 + (x1 - x0) * f; py[m] = y0 + (y1 - y0) * f; cr[m] = 1; m++;
            }
          }
          var bx = ox + i * step, by = oy + j * step;
          c.moveTo(bx + px[0] * step, by + py[0] * step);
          for (k = 1; k < m; k++) c.lineTo(bx + px[k] * step, by + py[k] * step);
          c.closePath();
          if (seg) {
            for (k = 0; k < m; k++) {
              var k2 = (k + 1) % m;
              if (cr[k] && cr[k2]) seg.push(bx + px[k] * step, by + py[k] * step, bx + px[k2] * step, by + py[k2] * step);
            }
          }
        }
        if (run >= 0) c.rect(ox + run * step, oy + j * step, (n - 1 - run) * step, step);
      }
    },
    _segPath: function (c, seg) {
      c.beginPath();
      for (var i = 0; i < seg.length; i += 4) { c.moveTo(seg[i], seg[i + 1]); c.lineTo(seg[i + 2], seg[i + 3]); }
    },

    /* The big blotches of the newer places - drifts of straw between the
       sagebrush, lichen heath on the tundra, a patch of alpine turf between
       two slabs of talus - traced as curves round the samples. A place's
       first blotch wins where two overlap, so they are laid last first. */
    /* v1.44.1: the patches are painted in two goes (half the layers on one
       frame, the rest on the next), in the same order as before, so the
       ground looks exactly the same. It was the heaviest of a chunk's steps.
       part: undefined = all at once; 0 = the first half; 1 = the rest.
       v1.73.1: in four goes: any part paints the next quarter.
       v1.74.1: any part paints the next layer that shows.
       Returns true when every layer is painted. */
    _blotch: function (c, cx, cy, bio, J, part) {
      var C = this.CHUNK, PS = GSTEP, pad = GPADC;
      var n = C / PS + pad * 2, x, y;
      var B = J && J.blot;
      if (!B) {
        var seen = {}, list = [], todo = [];
        for (x = 0; x < bio.length; x++) if (PATCH[bio[x]] && !seen[bio[x]]) { seen[bio[x]] = 1; list.push(bio[x]); }
        if (!list.length) return true;
        for (var b0 = 0; b0 < list.length; b0++) for (var q0 = PATCH[list[b0]].length - 1; q0 >= 0; q0--) todo.push([list[b0], q0]);
        var JX = new Float32Array(n * n), JY = new Float32Array(n * n), NJX = GG.noiseCache(53), NJY = GG.noiseCache(59);
        for (y = 0; y < n; y++) {
          for (x = 0; x < n; x++) {
            var wx = cx * C + (x - pad) * PS + PS / 2, wy = cy * C + (y - pad) * PS + PS / 2;
            /* a wobble on the sample point, so a patch ends in a crumbly line */
            JX[y * n + x] = wx + (NJX(wx / 11, wy / 11) - 0.5) * 26;
            JY[y * n + x] = wy + (NJY(wx / 11, wy / 11) - 0.5) * 26;
          }
        }
        B = { V: new Float32Array(n * n), JX: JX, JY: JY, todo: todo, i: 0 };
        if (J) J.blot = B;
      }
      var V = B.V, todoL = B.todo;
      var o = -pad * PS + PS / 2;
      /* v1.74.1: a step at a time, each go paints one layer that shows
         in this chunk (skipping the ones that do not), in the same order as
         before. Before, a go painted a quarter of the layers, and two big
         ones together could take a frame on their own. */
      c.save();
      c.globalAlpha = 0.8;
      for (; B.i < todoL.length; B.i++) {
        if (!this._blotLayer(V, B, bio, n, todoL[B.i])) continue;
        c.beginPath();
        this._march(c, V, n, PS, o, o, 0, null);
        c.fillStyle = this._blotCol(todoL[B.i]);
        c.fill();
        if (part !== undefined) { B.i++; break; }
      }
      c.restore();
      if (B.i < todoL.length) return false;
      if (J) J.blot = null;
      return true;
    },
    /* one patch layer's samples: true if any of it shows in this chunk */
    _blotLayer: function (V, B, bio, n, td) {
      var bn = td[0], L = PATCH[bn][td[1]], any = false, NL = GG.noiseCache(L[5]);
      for (var y = 0; y < n * n; y++) {
        if (bio[y] !== bn) { V[y] = -0.3; continue; }
        V[y] = NL(B.JX[y] / L[3], B.JY[y] / L[3]) - L[4];
        if (V[y] > 0) any = true;
      }
      return any;
    },
    _blotCol: function (td) { var L = PATCH[td[0]][td[1]]; return 'rgb(' + L[0] + ',' + L[1] + ',' + L[2] + ')'; },
    /* draw (with P, a function) on the top (h = 0) or bottom (h = 1) half of
       a chunk's canvas only, through a clip on whole rows of pixels */
    _drawHalf: function (c, P, h) {
      var S = this._gs, side = Math.ceil(this.CHUNK * S), mid = side >> 1;
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.beginPath(); c.rect(0, h ? mid : 0, side, h ? side - mid : mid); c.clip();
      c.setTransform(S, 0, 0, S, 0, 0);
      P(c);
      c.restore();
    },

    /* ---- the stamps: tufts of grass, grains of sand, pebbles, straw ---- */
    /* per place: [style, grid spacing, how many cells get one (0-1)] */
    _STAMP: {
      meadow: ['grass', 12, 0.46], garden: ['grass', 12, 0.44], pond: ['grass', 12, 0.42],
      orchard: ['grass', 12, 0.44], riverbank: ['grass', 12, 0.46], cherry: ['grass', 12, 0.42],
      birdtown: ['grass', 12, 0.44], dogpark: ['lawn', 12, 0.4], glade: ['grass', 13, 0.46],
      bamboo: ['grass', 13, 0.45], forest: ['litter', 13, 0.6], rainforest: ['litter', 12, 0.66],
      taiga: ['litter', 13, 0.6], hill: ['dry', 13, 0.55], savanna: ['dry', 12, 0.6],
      farmyard: ['straw', 13, 0.55], beach: ['sand', 14, 0.55], desert: ['sand', 13, 0.6],
      mountain: ['stone', 15, 0.42], badlands: ['stone', 15, 0.42], shore: ['stone', 14, 0.4],
      tundra: ['lichen', 13, 0.55], swamp: ['mud', 13, 0.55], mesa: ['dry', 13, 0.55]
    },
    _stamps: function (bioName) {
      var S = this._gs, key = bioName;
      var cache = this._stampCache || (this._stampCache = {});
      if (cache[key]) return cache[key];
      var st = this._STAMP[bioName];
      if (!st) return (cache[key] = null);
      var pal = GROUND[bioName] || GROUND.meadow;
      var out = [], rnd = GG.mulberry32(9151 + bioName.length * 131 + bioName.charCodeAt(0));
      for (var v = 0; v < 6; v++) out.push(this._makeStamp(st[0], pal, v, rnd, S));
      return (cache[key] = out);
    },
    _makeStamp: function (style, pal, v, rnd, S) {
      var W = 16, H = 14;
      var cv = document.createElement('canvas');
      cv.width = Math.ceil(W * S); cv.height = Math.ceil(H * S);
      var g = cv.getContext('2d');
      g.setTransform(S, 0, 0, S, 0, 0);
      g.lineCap = 'round';
      var dark = GG.shade(pal[1], -0.2), deep = GG.shade(pal[1], -0.32), lite = GG.shade(pal[2], 0.2);
      var bx = W / 2, by = H - 1.5, i, n, a;
      function blade(x0, lean, h, w, col) {
        nib(g, col, w);
        pen(g, x0, by);
        g.quadraticCurveTo(x0 + lean * 0.3, by - h * 0.6, x0 + lean, by - h); g.stroke();
      }
      function dot(x, y, r, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
      if (style === 'grass' || style === 'lawn' || style === 'dry') {
        dark = GG.shade(pal[1], -0.13); lite = GG.shade(pal[2], 0.22);
        if (v === 5 && style !== 'lawn') {
          /* a scatter of tiny light flecks - sun on the blades */
          for (i = 0; i < 4; i++) dot(3 + rnd() * 10, 4 + rnd() * 8, 0.6 + rnd() * 0.4, lite);
        } else {
          n = style === 'lawn' ? 3 : 3 + (v % 3);
          var hh = style === 'lawn' ? 4.5 : (style === 'dry' ? 7.5 : 6.5);
          for (i = 0; i < n; i++) {
            a = (i - (n - 1) / 2);
            blade(bx + a * 1.6, a * 1.9 + (rnd() - 0.5) * 1.2, hh * (0.7 + rnd() * 0.4), 1.15, style === 'dry' ? GG.shade(pal[1], -0.16) : dark);
          }
          blade(bx + 0.6, 1.2 + (rnd() - 0.5), hh * 0.8, 1, lite);
        }
      } else if (style === 'litter') {
        if (v < 3) {
          n = 3 + v;
          for (i = 0; i < n; i++) blade(bx + (i - n / 2) * 1.5, (i - n / 2) * 1.6, 5.5 + rnd() * 2, 1.1, i === 1 ? lite : dark);
        } else {
          /* a fallen leaf or two, and moss */
          var lc = v === 3 ? '#b88a3e' : (v === 4 ? '#8a6a36' : GG.shade(pal[2], 0.12));
          g.fillStyle = lc;
          g.save(); g.translate(bx, by - 4); g.rotate(rnd() * 3);
          g.beginPath(); g.ellipse(0, 0, 2.8, 1.4, 0, 0, Math.PI * 2); g.fill();
          g.restore();
          dot(bx + 4, by - 2, 1.1, deep); dot(bx - 3.5, by - 1, 0.9, lite);
        }
      } else if (style === 'straw') {
        for (i = 0; i < 3; i++) {
          nib(g, i ? '#e8cf86' : '#b6964e', 0.9);
          var sx = bx + (rnd() - 0.5) * 8, sy = by - 2 - rnd() * 6, an = rnd() * 3;
          sline(g, sx - Math.cos(an) * 3, sy - Math.sin(an) * 3, sx + Math.cos(an) * 3, sy + Math.sin(an) * 3);
        }
        if (v > 3) blade(bx, 1, 5, 1.1, '#7fa24c');
      } else if (style === 'sand') {
        for (i = 0; i < 5; i++) dot(2 + rnd() * 12, 3 + rnd() * 9, 0.45 + rnd() * 0.4, i % 2 ? GG.shade(pal[1], -0.16) : lite);
        if (v === 4) {
          /* a little wind ripple */
          nib(g, GG.shade(pal[1], -0.1), 0.9);
          pen(g, 2, by - 3); g.quadraticCurveTo(bx, by - 6, W - 2, by - 3); g.stroke();
          g.strokeStyle = lite; pen(g, 3, by - 4.2); g.quadraticCurveTo(bx, by - 7.2, W - 3, by - 4.2); g.stroke();
        }
      } else if (style === 'stone') {
        n = v < 3 ? 1 : 2;
        for (i = 0; i < n; i++) {
          var rx = 1.6 + rnd() * 1.6, px = bx + (rnd() - 0.5) * 8, py = by - 2 - rnd() * 4;
          g.fillStyle = GG.shade(pal[1], -0.28); g.beginPath(); g.ellipse(px, py + 0.6, rx, rx * 0.7, 0, 0, Math.PI * 2); g.fill();
          g.fillStyle = GG.shade(pal[2], 0.06); g.beginPath(); g.ellipse(px, py, rx, rx * 0.66, 0, 0, Math.PI * 2); g.fill();
          g.fillStyle = GG.shade(pal[2], 0.3); g.beginPath(); g.ellipse(px - rx * 0.25, py - rx * 0.25, rx * 0.45, rx * 0.28, 0, 0, Math.PI * 2); g.fill();
        }
        if (v === 5) for (i = 0; i < 4; i++) dot(2 + rnd() * 12, 4 + rnd() * 8, 0.5, GG.shade(pal[1], -0.2));
      } else if (style === 'lichen') {
        if (v < 3) {
          for (i = 0; i < 5; i++) dot(3 + rnd() * 10, 5 + rnd() * 7, 0.7 + rnd() * 0.6, i % 2 ? '#eef3e4' : '#cfdcb4');
        } else {
          for (i = 0; i < 3; i++) blade(bx + (i - 1) * 1.6, (i - 1) * 1.8, 5 + rnd() * 1.5, 1.05, i === 1 ? lite : dark);
        }
      } else if (style === 'mud') {
        if (v < 3) {
          for (i = 0; i < 3; i++) blade(bx + (i - 1) * 1.6, (i - 1) * 1.6, 6, 1.1, i === 1 ? '#9cbc5a' : GG.shade(pal[1], -0.2));
        } else {
          dot(bx, by - 3, 1.8, 'rgba(160,200,190,0.35)');
          dot(bx - 0.5, by - 3.5, 0.6, 'rgba(255,255,255,0.6)');
          dot(bx + 4, by - 1, 1, GG.shade(pal[1], -0.25));
        }
      }
      cv._w = W; cv._h = H;
      return cv;
    },

    /* a soft round spot of warm light, for the sun through the leaves */
    _dappleSprite: function () {
      if (this._dapple && this._dappleS === this._gs) return this._dapple;
      var S = this._gs, R = 32;
      var cv = document.createElement('canvas');
      cv.width = cv.height = Math.ceil(R * 2 * S);
      var g = cv.getContext('2d');
      var gr = g.createRadialGradient(cv.width / 2, cv.height / 2, 0, cv.width / 2, cv.height / 2, cv.width / 2);
      gr.addColorStop(0, 'rgba(255,248,190,0.62)');
      gr.addColorStop(0.55, 'rgba(255,244,170,0.34)');
      gr.addColorStop(1, 'rgba(255,240,160,0)');
      rect(g, gr, 0, 0, cv.width, cv.height);
      this._dapple = cv; this._dappleS = S;
      return cv;
    },

    /* The painted ground is cached a chunk at a time. Only the most
       recently used chunks are kept (a Map remembers the order they were
       put in, so the first key is always the stalest one). A chunk pushed
       out gives its canvas to the next one painted - making a fresh
       1000 x 1000 canvas costs more than painting it. */
    chunkCanvas: function (cx, cy) {
      var key = cy * 1000 + cx;
      var M = this.chunks || (this.chunks = new Map());
      var hit = M.get(key);
      if (hit) {
        M.delete(key); M.set(key, hit);
        return hit;
      }
      var J = this._job;
      if (!J || J.key !== key) J = this._chunkJob(cx, cy);
      else this._job = null;
      while (!J.done) this._chunkStep(J);
      this._keepChunk(key, J.cv);
      return J.cv;
    },
    _keepChunk: function (key, cv) {
      var M = this.chunks || (this.chunks = new Map());   // v1.49.1: the title may paint the first one
      M.set(key, cv);
      while (M.size > this._chunkCap()) {
        var old = M.keys().next().value;
        this._spare = M.get(old);
        M.delete(old);
      }
    },
    /* v1.44.1: a canvas does not really paint what it is told straight
       away. It writes the orders down and carries them all out the first
       time its picture is needed - for a chunk of ground, the frame that
       scrolls it onto the screen, which then had to paint the whole chunk
       at once and stuttered. Looking at the chunk after each of its eight
       steps (drawing it into a tiny picture that is thrown away at once)
       makes the canvas carry out that step now, so the work really is
       spread over eight frames. */
    _settle: function (cv) {
      var s = this._settleCv || (this._settleCv = document.createElement('canvas'));
      s.width = 1; s.height = 1;
      s.getContext('2d').drawImage(cv, 0, 0, 1, 1, 0, 0, 1, 1);   // one pixel of it is enough
      s.width = 1;   // let go of it, so the next step does not have to copy the chunk
    },
    hasChunk: function (cx, cy) { return !!(this.chunks && this.chunks.has(cy * 1000 + cx)); },

    /* the screen's scale changed (a new zoom, a phone turned round): the
       chunks, stamps and sprites painted for the old one are thrown away */
    _checkScale: function () {
      var s = this._groundScale();
      if (s !== this._gs) {
        this._gs = s;
        if (this.chunks) this.chunks.clear();
        this._stampCache = null;
        this._spare = null;
        this._job = null;
      }
    },

    /* Paint a bit of a ground chunk that is not on screen yet but is about
       to be - the next row or column the way she is walking - so the frame
       that scrolls it in does not have to paint it. A chunk is painted in
       eight steps over eight frames (v1.20), so no single frame pays for a
       whole one. Call it once a frame from the main loop when there is time
       to spare. Returns true if it painted anything. */
    prewarm: function (cam, vw, vh, dirx, diry) {
      this._checkScale();
      if (this._job) {
        var J = this._job;
        this._chunkStep(J);
        if (J.cv) this._settle(J.cv);
        if (J.done) { this._job = null; if (!this.hasChunk(J.cx, J.cy)) this._keepChunk(J.key, J.cv); }
        return true;
      }
      var C = this.CHUNK;
      var x0 = Math.floor(cam.x / C), x1 = Math.floor((cam.x + vw) / C);
      var y0 = Math.floor(cam.y / C), y1 = Math.floor((cam.y + vh) / C);
      /* anything on screen first (normally already there), then one ring out,
         the side she is heading for first */
      var sx = dirx > 0 ? 1 : (dirx < 0 ? -1 : 0), sy = diry > 0 ? 1 : (diry < 0 ? -1 : 0);
      var cand = [], cx, cy;
      for (cy = y0 - 1; cy <= y1 + 1; cy++) {
        for (cx = x0 - 1; cx <= x1 + 1; cx++) {
          if (cx < 0 || cy < 0 || cx * C >= this.W || cy * C >= this.H) continue;
          var on = cx >= x0 && cx <= x1 && cy >= y0 && cy <= y1;
          var ahead = (sx && (sx > 0 ? cx > x1 : cx < x0)) || (sy && (sy > 0 ? cy > y1 : cy < y0));
          if (this.hasChunk(cx, cy)) {
            /* v1.74.1: a chunk already painted ahead of her counts as just
               used, so painting the next one pushes out one behind her
               instead (it could push out the one she was about to reach) */
            if (ahead && !on) { var kk = cy * 1000 + cx, kv = this.chunks.get(kk); this.chunks.delete(kk); this.chunks.set(kk, kv); }
            continue;
          }
          /* v1.74.1: and, among the ones ahead, the one the screen will
             reach soonest at this speed goes first (then the nearest), not
             simply the top left one: on a long walk two chunks were still
             being painted when she got to them, because the one she was
             heading straight for was last in the queue */
          var gx = Math.max(0, cx * C - (cam.x + vw), cam.x - (cx * C + C)), gy = Math.max(0, cy * C - (cam.y + vh), cam.y - (cy * C + C));
          var tx = gx === 0 ? 0 : ((dirx > 0 && cx > x1) || (dirx < 0 && cx < x0) ? gx / Math.abs(dirx) : 1e9);
          var ty = gy === 0 ? 0 : ((diry > 0 && cy > y1) || (diry < 0 && cy < y0) ? gy / Math.abs(diry) : 1e9);
          cand.push({ cx: cx, cy: cy, s: on ? 0 : (ahead ? 1 : 2), t: Math.max(tx, ty), d: gx + gy });
        }
      }
      if (!cand.length) return false;
      cand.sort(function (a, b) { return (a.s - b.s) || (a.t - b.t) || (a.d - b.d); });
      /* never let prewarming push out a chunk that is on screen */
      if (cand[0].s === 2 && this.chunks && this.chunks.size >= this._chunkCap()) return false;
      if (cand[0].s === 0) { this.chunkCanvas(cand[0].cx, cand[0].cy); return true; }
      this._job = this._chunkJob(cand[0].cx, cand[0].cy);
      this._chunkStep(this._job);
      return true;
    },


    /* v1.49.1: while the title is showing, paint the ground she will see
       first, one step a frame, nearest the middle of the screen first, and
       then the ring round it. The title has time to spare, so the first
       moments in the garden no longer have to paint it all at once.
       Returns false when there is nothing left to paint. */
    warmAhead: function (cam, vw, vh) {
      this._checkScale();
      var J = this._job;
      if (J) {
        this._chunkStep(J);
        if (J.cv) this._settle(J.cv);
        if (J.done) { this._job = null; if (!this.hasChunk(J.cx, J.cy)) this._keepChunk(J.key, J.cv); }
        return true;
      }
      var C = this.CHUNK, mx = (cam.x + vw / 2) / C - 0.5, my = (cam.y + vh / 2) / C - 0.5;
      var x0 = Math.floor(cam.x / C) - 1, x1 = Math.floor((cam.x + vw) / C) + 1;
      var y0 = Math.floor(cam.y / C) - 1, y1 = Math.floor((cam.y + vh) / C) + 1;
      var best = null, bd = 1e9;
      for (var cy = y0; cy <= y1; cy++) {
        for (var cx = x0; cx <= x1; cx++) {
          if (cx < 0 || cy < 0 || cx * C >= this.W || cy * C >= this.H || this.hasChunk(cx, cy)) continue;
          var d = (cx - mx) * (cx - mx) + (cy - my) * (cy - my);
          if (d < bd) { bd = d; best = [cx, cy]; }
        }
      }
      if (!best || (this.chunks && this.chunks.size >= this._chunkCap())) return false;
      this._job = this._chunkJob(best[0], best[1]);
      this._chunkStep(this._job);
      return true;
    },

    /* v1.61.1: once the ground is warm, the title goes on to make the
       pictures of the plants and stones she will see first, a few a frame
       (only while the frame has room for new pictures, and never painting
       one the slow way), by drawing them onto a tiny scratch canvas at the
       garden's own scale. The first frames in the garden then stamp them
       instead of painting each one by hand. Returns false when done. */
    warmSprites: function (cam, vw, vh, sc) {
      if (!GG.isStamped || !GG.stampRoom || !(sc > 0)) return false;
      var S = this._ws;
      if (!S || S.sc !== sc || S.x !== cam.x || S.y !== cam.y || S.props !== this.props) {
        if (this._pcount !== this.props.length) this.reindex();
        var all = this.sortedProps(cam, vw, vh).slice();
        this._flatVisible(cam, vw, vh, all);
        var list = [];
        /* v1.64.1: and the garden's own plants to pick (plantart.js), which
           keep a picture each */
        var spr = GG.isSprited || function () { return false; };
        /* v1.77.1: and the trees, willows, pines, logs, stumps and
           mushrooms, which share pictures of their own (propart.js) */
        var shr = GG.isCachedProp || function () { return false; };
        /* v1.83.1: and the spots where she finds a rock, a leaf or tracks,
           which each keep a picture of their own (rocks.js, leaves.js,
           tracks.js) */
        for (var i = 0; i < all.length; i++) if ((GG.isStamped(all[i].type) || spr(all[i].type) || shr(all[i].type) || OWN_PICS[all[i].type]) && GG.Props[all[i].type]) list.push(all[i]);
        var cv = document.createElement('canvas');
        cv.width = cv.height = 2;
        S = this._ws = { sc: sc, x: cam.x, y: cam.y, props: this.props, list: list, i: 0, c: cv.getContext('2d') };
      }
      if (S.i >= S.list.length) return false;
      var c = S.c, t0 = performance.now(), P = GG.Props;
      c.setTransform(sc, 0, 0, sc, 0, 0);
      /* two new pictures a frame at most, and a few milliseconds, so the
         title itself never stutters; it keeps the rest of the room */
      while (S.i < S.list.length && GG.stampRoom() > 8 && performance.now() - t0 < 4) {
        var p = S.list[S.i++];
        /* a plant's own picture: only while its store has room to keep it */
        if (GG.isSprited && GG.isSprited(p.type) && !(GG.spriteRoom && GG.spriteRoom() > 4)) continue;
        P[p.type](c, p.x - cam.x, p.y - cam.y, p.r, 0, p.seed, p.col || p.label, p);
      }
      return true;
    },

    /* the whole chunk at once (tests and tools use this) */
    _paintChunk: function (cx, cy) {
      var J = this._chunkJob(cx, cy);
      while (!J.done) this._chunkStep(J);
      return J.cv;
    },
    _chunkJob: function (cx, cy) {
      if (!this._gs) this._checkScale();
      return { cx: cx, cy: cy, key: cy * 1000 + cx, step: 0, done: false, cv: null, c: null, bio: null, n: 0 };
    },
    _chunkStep: function (J) {
      var C = this.CHUNK, S = this._gs, cx = J.cx, cy = J.cy;
      var x, y, wx, wy, k, c, n, bio;
      if (J.step === 0) {
        var cv = this._spare, side = Math.ceil(C * S);
        this._spare = null;
        if (!cv || cv.width !== side) { cv = document.createElement('canvas'); cv.width = side; cv.height = side; }
        c = cv.getContext('2d');
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
        c.clearRect(0, 0, side, side);
        c.setTransform(S, 0, 0, S, 0, 0);
        J.cv = cv; J.c = c;
        J.step = 1;
        return;
      }
      if (J.step === 1) {

        /* The ground colour, one sample per GSTEP cell, blown up smoothly, so
           the edge between two places blends over a few pixels. A slow swell
           of light and shade across the land keeps a big meadow from looking
           like a bedsheet. The damp sand at the water's edge goes in here too. */
        /* v1.77.1: the places under the top half of the samples here, and
           under the bottom half on a step of their own after the top half's
           colours (working them all out at once was the heaviest step left) */
        n = J.n = C / GSTEP + GPADC * 2;
        J.bio = this._bioGrid(cx, cy, new Array(n * n), 0, n >> 1);
        J.glay = document.createElement('canvas');
        J.glay.width = n; J.glay.height = n;
        J.gimg = J.glay.getContext('2d').createImageData(n, n);
        J.step = 2;
        return;
      }
      c = J.c; bio = J.bio; n = J.n;
      if (J.step === 21) {
        this._bioGrid(cx, cy, bio, n >> 1, n);
        J.step = 3;
        return;
      }
      if (J.step === 2 || J.step === 3) {
        /* the colour samples, half the rows on each step */
        var gp = J.gimg.data, half = n >> 1, NSH = GG.noiseCache(21), NLF = GG.noiseCache(29), NDM = GG.noiseCache(41);
        for (y = J.step === 2 ? 0 : half; y < (J.step === 2 ? half : n); y++) {
          for (x = 0; x < n; x++) {
            k = y * n + x;
            wx = cx * C + (x - GPADC) * GSTEP + GSTEP / 2;
            wy = cy * C + (y - GPADC) * GSTEP + GSTEP / 2;
            var pal = GROUND_RGB[bio[k]] || GROUND_RGB.meadow;
            /* the three shades, blended smoothly (dark - mid - light) rather
               than stepped, so the mottle never shows the sample squares */
            var sh3 = GG.clamp((NSH(wx / 30, wy / 30) - 0.5) * 2.6, -1, 1);
            var pa = pal[0], pb = sh3 < 0 ? pal[1] : pal[2], at = sh3 < 0 ? -sh3 : sh3;
            var lift = (NLF(wx / 150, wy / 150) - 0.5) * 18;
            var r0 = pa[0] + (pb[0] - pa[0]) * at + lift, g0 = pa[1] + (pb[1] - pa[1]) * at + lift,
                b0 = pa[2] + (pb[2] - pa[2]) * at + lift * 0.6;
            var mi = this.maskIndex(wx, wy);
            if (this.mask[mi] === NONE) {
              var damp = (NDM(wx / 30, wy / 30) - 0.5) * 3.4;
              /* shaded in over a couple of cells, not stepped */
              var wet = Math.max(GG.clamp((5.5 + damp - this.dSea[mi]) / 2.5, 0, 1),
                                 GG.clamp((3.5 + damp - this.dPool[mi]) / 2, 0, 1)) * 0.55;
              if (wet > 0) { r0 += (214 - r0) * wet; g0 += (190 - g0) * wet; b0 += (140 - b0) * wet; }
            }
            var o4 = k * 4;
            gp[o4] = r0; gp[o4 + 1] = g0; gp[o4 + 2] = b0; gp[o4 + 3] = 255;
          }
        }
        if (J.step === 2) { J.step = 21; return; }
        J.glay.getContext('2d').putImageData(J.gimg, 0, 0);
        J.gimg = null;
        /* v1.74.1: the colours are blown up smoothly onto the chunk in two
           halves, top then bottom, on two frames: the smooth blow-up of a
           whole chunk was the heaviest single thing a step did */
        J.blow = function (g) {
          g.imageSmoothingEnabled = true;
          g.imageSmoothingQuality = 'high';
          g.drawImage(J.glay, 0, 0, n, n, -GPADC * GSTEP, -GPADC * GSTEP, n * GSTEP, n * GSTEP);
        };
        this._drawHalf(c, J.blow, 0);
        J.step = 31;
        return;
      }
      if (J.step === 31) {
        this._drawHalf(c, J.blow, 1);
        J.glay = J.blow = null;
        c.imageSmoothingEnabled = true;
        c.imageSmoothingQuality = 'high';
        J.step = 4;
        return;
      }
      var gx, gy, h, px2, py2;
      if (J.step === 4) {
        /* the patches, half the layers a go (v1.44.1) */
        if (!this._blotch(c, cx, cy, bio, J, J.blot ? 1 : 0)) return;
        /* sun through the leaves: soft warm spots on the woodland floor */
        var WOODS = { forest: 1, rainforest: 1, glade: 1, taiga: 1, bamboo: 1, cherry: 1, orchard: 1 };
        var dsp = null;
        var D = 70, dx0 = Math.floor((cx * C - 40) / D), dx1 = Math.floor((cx * C + C + 40) / D);
        var dy0 = Math.floor((cy * C - 40) / D), dy1 = Math.floor((cy * C + C + 40) / D);
        for (gy = dy0; gy <= dy1; gy++) {
          for (gx = dx0; gx <= dx1; gx++) {
            h = GG.hash2(gx, gy, 811);
            if (h > 0.55) continue;
            px2 = gx * D + GG.hash2(gx, gy, 812) * D; py2 = gy * D + GG.hash2(gx, gy, 813) * D;
            var bb = this._bioAtGrid(bio, n, cx, cy, px2, py2);
            if (!WOODS[bb] || this.isWater(px2, py2)) continue;
            dsp = dsp || this._dappleSprite();
            var rr = 16 + h * 34, ws = bb === 'glade' ? 1.25 : 1;
            c.globalAlpha = (bb === 'glade' ? 0.7 : 0.5) * (0.6 + GG.hash2(gx, gy, 814) * 0.4);
            c.drawImage(dsp, px2 - cx * C - rr * ws, py2 - cy * C - rr * 0.62, rr * 2 * ws, rr * 1.24);
          }
        }
        c.globalAlpha = 1;
        J.step = 5;
        return;
      }
      if (J.step === 5 || J.step === 6) {
        /* tufts, grains, pebbles and straw, one stamp per grid cell, the
           top half of the chunk on one step and the bottom on the next */
        var sc = J.sc || (J.sc = {});
        var G0 = 12, M0 = 10;
        var gyA = Math.floor((cy * C - M0) / G0), gyB = Math.floor((cy * C + C + M0) / G0);
        var mid = (gyA + gyB) >> 1;
        var fromY = J.step === 5 ? gyA : mid + 1, toY = J.step === 5 ? mid : gyB;
        var M = this.mask;
        for (gy = fromY; gy <= toY; gy++) {
          for (gx = Math.floor((cx * C - M0) / G0); gx <= Math.floor((cx * C + C + M0) / G0); gx++) {
            h = GG.hash2(gx, gy, 903);
            if (h > 0.66) continue;
            px2 = (gx + 0.15 + GG.hash2(gx, gy, 901) * 0.7) * G0;
            py2 = (gy + 0.15 + GG.hash2(gx, gy, 902) * 0.7) * G0;
            var b2 = this._bioAtGrid(bio, n, cx, cy, px2, py2);
            var st = this._STAMP[b2];
            if (!st || h > st[2]) continue;
            /* keep the stamps off the water and its very edge */
            var mk = this.maskIndex(px2, py2);
            if (M[mk] !== NONE || M[this.maskIndex(px2, py2 + 6)] !== NONE ||
                M[this.maskIndex(px2 - 6, py2)] !== NONE || M[this.maskIndex(px2 + 6, py2)] !== NONE) continue;
            if ((st[0] === 'grass' || st[0] === 'lawn') && (this.dSea[mk] <= 5 || this.dPool[mk] <= 3)) continue;
            var set = sc[b2] || (sc[b2] = this._stamps(b2));
            if (!set) continue;
            var spr = set[(GG.hash2(gx, gy, 904) * set.length) | 0];
            c.drawImage(spr, px2 - cx * C - spr._w / 2, py2 - cy * C - spr._h, spr._w, spr._h);
          }
        }
        J.step++;
        return;
      }
      /* v1.73.1: the water in two goes: its sums on this step (which cells
         are water, their colours, the outline) and its drawing on the next,
         so a chunk of river or sea no longer costs one frame both */
      if (J.step === 7) {
        this._paintMesa(c, cx, cy);
        J.wp = this._waterPrep(cx, cy);
        J.step = 8;
        if (J.wp) return;
      }
      if (J.wp) this._waterDraw(c, J.wp);
      J.step = 8; J.done = true; J.c = null; J.bio = null; J.sc = null; J.wp = null;
    },
    /* the biome at a world point, read from the chunk's own sample grid */
    _bioAtGrid: function (bio, n, cx, cy, x, y) {
      var C = this.CHUNK;
      var ix = Math.floor((x - cx * C) / GSTEP) + GPADC, iy = Math.floor((y - cy * C) / GSTEP) + GPADC;
      if (ix < 0 || iy < 0 || ix >= n || iy >= n) return this._paintBiome(x, y);
      return bio[iy * n + ix];
    },

    /* The water, traced as curves round the mask: a damp dark line on the
       bank, the water itself (its colours blown up smoothly underneath a
       crisp outline), a pale shallow band just inside the edge, and a thin
       line of foam where it meets the land. */
    _paintWater: function (c, cx, cy) {
      var P = this._waterPrep(cx, cy);
      if (P) this._waterDraw(c, P);
    },
    /* the sums for the water of a chunk (null if it has none) */
    _waterPrep: function (cx, cy) {
      var C = this.CHUNK, pad = 3, x, y, i;
      var mw = Math.ceil(C / MS) + pad * 2, mh = mw, N = mw * mh;
      var KIND = new Uint8Array(N), any = false;
      for (y = 0; y < mh; y++) {
        for (x = 0; x < mw; x++) {
          var wx = cx * C + (x - pad) * MS + MS / 2, wy = cy * C + (y - pad) * MS + MS / 2;
          var kk = (wx < 0 || wy < 0 || wx >= this.W || wy >= this.H) ? NONE : this.mask[this.maskIndex(wx, wy)];
          KIND[y * mw + x] = kk;
          if (kk !== NONE && x >= pad - 1 && y >= pad - 1 && x <= mw - pad && y <= mh - pad) any = true;
        }
      }
      if (!any) return null;
      /* colours, bled one cell out onto the land so the smooth blow-up never
         fades to nothing inside the outline */
      var lay = document.createElement('canvas'), MW = this.MW, MH = this.MH, DS = this.dShore;
      lay.width = mw; lay.height = mh;
      var lc = lay.getContext('2d');
      var img = lc.createImageData(mw, mh), px = img.data;
      for (y = 0; y < mh; y++) {
        for (x = 0; x < mw; x++) {
          i = y * mw + x;
          var k = KIND[i];
          if (k === NONE) continue;
          var wx2 = cx * C + (x - pad) * MS + MS / 2, wy2 = cy * C + (y - pad) * MS + MS / 2;
          var idx = this.maskIndex(wx2, wy2);
          /* the depth, softened over a few cells: the raw distance steps a
             whole cell at a time and drew straight lines across the sea */
          var ds = 0, dw = 0, qx, qy, qw;
          var my0 = (idx / MW) | 0, mx0 = idx - my0 * MW;
          if (mx0 >= 2 && mx0 < MW - 2 && my0 >= 2 && my0 < MH - 2) {
            /* v1.56.1: well inside the map, the 25 cells are read straight
               from the list; the sums are whole numbers, so they come out
               exactly as before */
            for (qy = 0; qy < 5; qy++) {
              var row = idx + (qy - 2) * MW, wq = SOFT_W[qy];
              for (qx = 0; qx < 5; qx++) { qw = SOFT_W[qx] * wq; ds += DS[row + qx - 2] * qw; dw += qw; }
            }
          } else {
            for (qy = -2; qy <= 2; qy++) {
              for (qx = -2; qx <= 2; qx++) {
                qw = (3 - Math.abs(qx)) * (3 - Math.abs(qy));
                ds += this.dShore[this.maskIndex(wx2 + qx * MS, wy2 + qy * MS)] * qw; dw += qw;
              }
            }
          }
          var rgb = this.waterRGB(k, Math.min(1, ds / dw / 10));
          if (this.dShore[idx] <= 1) {
            rgb[0] += (255 - rgb[0]) * 0.22; rgb[1] += (255 - rgb[1]) * 0.22; rgb[2] += (255 - rgb[2]) * 0.22;
          }
          px[i * 4] = rgb[0]; px[i * 4 + 1] = rgb[1]; px[i * 4 + 2] = rgb[2]; px[i * 4 + 3] = 255;
        }
      }
      for (y = 0; y < mh; y++) {
        for (x = 0; x < mw; x++) {
          i = y * mw + x;
          if (KIND[i] !== NONE) continue;
          for (var q = 0; q < 8; q++) {
            var ax = x + NB_X[q], ay = y + NB_Y[q];
            if (ax < 0 || ay < 0 || ax >= mw || ay >= mh) continue;
            var j = ay * mw + ax;
            if (KIND[j] === NONE) continue;
            px[i * 4] = px[j * 4]; px[i * 4 + 1] = px[j * 4 + 1]; px[i * 4 + 2] = px[j * 4 + 2]; px[i * 4 + 3] = 255;
            break;
          }
        }
      }
      lc.putImageData(img, 0, 0);

      /* the outline: wetness blurred a little so the banks run in curves,
         but never so much that a thin trickle or a tiny pool vanishes */
      var V = new Float32Array(N), MV = new Float32Array(N);
      for (y = 0; y < mh; y++) {
        for (x = 0; x < mw; x++) {
          var s = 0, wsum = 0;
          for (var dy = -1; dy <= 1; dy++) {
            for (var dx = -1; dx <= 1; dx++) {
              var xx = x + dx, yy = y + dy;
              if (xx < 0 || yy < 0 || xx >= mw || yy >= mh) continue;
              var w = (dx ? 1 : 2) * (dy ? 1 : 2);
              wsum += w;
              var kd = KIND[yy * mw + xx];
              if (kd !== NONE) { s += w; if (kd === MARSH) MV[y * mw + x] += w; }
            }
          }
          i = y * mw + x;
          V[i] = Math.max(s / wsum, KIND[i] !== NONE ? 0.6 : 0);
          MV[i] = s ? MV[i] / s : 0;
        }
      }
      var o = -pad * MS + MS / 2, seg = [];
      this._march(new Path2D(), V, mw, MS, o, o, 0.5, seg);
      var water = new Path2D();
      /* the same outline again as a Path2D, to clip to */
      this._march(water, V, mw, MS, o, o, 0.5, null);
      return { lay: lay, mw: mw, mh: mh, pad: pad, o: o, seg: seg, water: water, MV: MV };
    },
    /* and its drawing, from those sums */
    _waterDraw: function (c, P) {
      var lay = P.lay, mw = P.mw, mh = P.mh, pad = P.pad, o = P.o, seg = P.seg, water = P.water, MV = P.MV, i;

      c.lineCap = 'round'; c.lineJoin = 'round';
      /* the damp bank */
      this._segPath(c, seg);
      nib(c, 'rgba(70,64,30,0.20)', 7); c.stroke();
      /* the water */
      c.save();
      c.clip(water);
      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = 'high';
      c.drawImage(lay, 0, 0, mw, mh, -pad * MS, -pad * MS, mw * MS, mh * MS);
      /* the foam line (a quieter, greener edge on the marsh's still water) */
      var sa = [], sm = [];
      for (i = 0; i < seg.length; i += 4) {
        var mxs = Math.round(((seg[i] + seg[i + 2]) / 2 - o) / MS), mys = Math.round(((seg[i + 1] + seg[i + 3]) / 2 - o) / MS);
        var mv = MV[GG.clamp(mys, 0, mh - 1) * mw + GG.clamp(mxs, 0, mw - 1)];
        (mv > 0.5 ? sm : sa).push(seg[i], seg[i + 1], seg[i + 2], seg[i + 3]);
      }
      this._segPath(c, sa);
      nib(c, 'rgba(235,255,250,0.22)', 12); c.stroke();
      c.restore();
      this._segPath(c, sa);
      nib(c, 'rgba(255,255,255,0.72)', 2); c.stroke();
      if (sm.length) {
        this._segPath(c, sm);
        nib(c, 'rgba(200,225,170,0.4)', 1.6); c.stroke();
      }
    },

    drawGround: function (c, cam, vw, vh) {
      this._checkScale();
      var C = this.CHUNK;
      var x0 = Math.floor(cam.x / C), x1 = Math.floor((cam.x + vw) / C);
      var y0 = Math.floor(cam.y / C), y1 = Math.floor((cam.y + vh) / C);
      for (var cy = y0; cy <= y1; cy++) {
        for (var cx = x0; cx <= x1; cx++) {
          if (cx < 0 || cy < 0 || cx * C >= this.W || cy * C >= this.H) continue;
          /* one pixel of overlap, so a chunk edge that lands between two
             screen pixels never shows a hairline of the dark canvas behind */
          c.drawImage(this.chunkCanvas(cx, cy), cx * C - cam.x, cy * C - cam.y, C + 1, C + 1);
        }
      }
    },

    /* sparkles, currents and surf, drawn live on top of the water (v1.20:
       sun glints that twinkle, soft swells, and foam that laps in and out
       along the sea's edge) */
    drawWater: function (c, cam, t, vw, vh) {
      var step = 26;
      var x0 = Math.floor(cam.x / step) * step, y0 = Math.floor(cam.y / step) * step;
      var dS = this.dShore, M = this.mask;
      c.save();
      c.lineCap = 'round';
      /* strokes of one look are gathered into one path each */
      var glint = this._glintPts || (this._glintPts = []), ng = 0;
      var ICE = GG.IcePond && GG.IcePond.w ? GG.IcePond : null;   // v1.42: no ripples on the ice
      c.beginPath();
      var nWave = 0;
      for (var pass = 0; pass < 2; pass++) {
        if (pass === 1) {
          if (nWave) { nib(c, 'rgba(255,255,255,0.30)', 2); c.stroke(); }
          c.beginPath(); nWave = 0;
        }
        for (var y = y0; y < cam.y + vh + step; y += step) {
          for (var x = x0; x < cam.x + vw + step; x += step) {
            var i = this.maskIndex(x, y);
            var k = M[i];
            if (k === NONE) continue;
            if (ICE && k === POND && ICE.isIce(x, y)) continue;
            var sx = x - cam.x, sy = y - cam.y;
            var h = GG.hash2(x / step | 0, y / step | 0, 5);
            var edge = dS[i];
            if (pass === 0) {
              /* swells and current lines, all white, all one stroke */
              if (k === SEA || k === ESTUARY) {
                if (edge > 3 && h > 0.7) {
                  var off = Math.sin(t * 0.8 + h * 9) * 7, lift = Math.sin(t * 1.3 + h * 5) * 1.2;
                  c.moveTo(sx - 10 + off, sy + lift);
                  c.quadraticCurveTo(sx + off, sy - 4 + lift, sx + 10 + off, sy + lift);
                  nWave++;
                }
              } else if (k === RIVER || k === STREAM) {
                if (h > 0.5) {
                  var slide = ((t * 34 + h * 200) % 90) - 45;
                  c.moveTo(sx - 7 + slide * 0.55, sy - 5 + slide * 0.42);
                  c.lineTo(sx + 5 + slide * 0.55, sy + 3 + slide * 0.42);
                  nWave++;
                }
              } else if (k === POND || k === TIDEPOOL || k === MARSH) {
                if (h > (k === MARSH ? 0.84 : 0.68)) {
                  var o2 = Math.sin(t * 0.9 + h * 9) * 6;
                  c.moveTo(sx - 8 + o2, sy);
                  c.quadraticCurveTo(sx + o2, sy - 3.2, sx + 8 + o2, sy);
                  nWave++;
                }
              }
              /* a glint of sun: a little star that flashes now and then */
              if (k !== MARSH && edge > 1 && h < 0.3) {
                var ph = Math.sin(t * 1.7 + h * 61);
                if (ph > 0.55 && ng < 60) {
                  glint[ng++] = sx + (h * 97 % 1) * 14 - 7;
                  glint[ng++] = sy + (h * 53 % 1) * 12 - 6;
                  glint[ng++] = (ph - 0.55) / 0.45;
                }
              }
            } else if (k === SEA || k === ESTUARY) {
              /* foam that washes up the sand and slides back */
              if (edge <= 2.5) {
                var gx = dS[this.maskIndex(x + 8, y)] - dS[this.maskIndex(x - 8, y)];
                var gy = dS[this.maskIndex(x, y + 8)] - dS[this.maskIndex(x, y - 8)];
                var gl = Math.sqrt(gx * gx + gy * gy) || 1;
                gx /= gl; gy /= gl;   /* points out to sea */
                var wash = Math.sin(t * 1.1 + x * 0.006 + y * 0.004);
                var ox = sx - gx * (3 + wash * 4), oy = sy - gy * (3 + wash * 4);
                c.moveTo(ox + gy * 13, oy - gx * 13);
                c.quadraticCurveTo(ox - gx * 2.5, oy - gy * 2.5, ox - gy * 13, oy + gx * 13);
                nWave++;
              }
            }
          }
        }
      }
      if (nWave) {
        var f = 0.5 + 0.5 * Math.sin(t * 1.1);
        nib(c, 'rgba(255,255,255,' + (0.45 + 0.3 * f).toFixed(2) + ')', 2.6); c.stroke();
      }
      /* the glints, on top */
      if (ng) {
        c.fillStyle = '#ffffff';
        for (var g = 0; g < ng; g += 3) {
          var gxs = glint[g], gys = glint[g + 1], a = glint[g + 2], r = 1.2 + a * 3.2;
          c.globalAlpha = 0.35 + a * 0.6;
          pen(c, gxs, gys - r); c.quadraticCurveTo(gxs, gys, gxs + r, gys);
          c.quadraticCurveTo(gxs, gys, gxs, gys + r); c.quadraticCurveTo(gxs, gys, gxs - r, gys);
          c.quadraticCurveTo(gxs, gys, gxs, gys - r);
          c.fill();
        }
        c.globalAlpha = 1;
      }
      c.restore();
    },

    /* The footbridge. Drawn after the water and before anything that walks,
       so Guin and her friends cross on top of it. */
    drawBridge: function (c, cam, t) {
      var B = BRIDGE;
      var mx = B.x - cam.x, my = B.y - cam.y;
      if (mx < -B.len || my < -B.len || mx > GG.view.w + B.len || my > GG.view.h + B.len) return;
      c.save();
      c.translate(mx, my);
      c.rotate(B.ang);
      var L = B.len, W = B.w;

      /* the shadow it casts on the water */
      c.fillStyle = 'rgba(20,40,60,0.22)';
      c.fillRect(-L / 2 + 3, -W / 2 + 5, L, W);

      /* the two stringers under the planks */
      c.fillStyle = '#6b4a2c';
      c.fillRect(-L / 2, -W / 2 - 1, L, W + 2);

      /* the planks, laid across */
      var planks = Math.round(L / 9);
      for (var i = 0; i < planks; i++) {
        var px = -L / 2 + (i + 0.06) * (L / planks);
        var shade = (i % 3 === 0) ? '#a07a4c' : (i % 3 === 1 ? '#b08a58' : '#97713f');
        c.fillStyle = shade;
        c.fillRect(px, -W / 2 + 1, L / planks - 1.4, W - 2);
      }
      /* the worn line down the middle where everybody walks */
      c.fillStyle = 'rgba(255,240,210,0.10)';
      c.fillRect(-L / 2, -3.5, L, 7);

      /* the rails, one each side, with posts */
      [-1, 1].forEach(function (side) {
        var ry = side * (W / 2 + 1);
        c.fillStyle = '#5c3f26';
        c.fillRect(-L / 2, ry - 2, L, 4);
        c.fillStyle = '#8a6438';
        c.fillRect(-L / 2, ry - 8.5, L, 3.2);
        for (var k = 0; k <= 7; k++) {
          var qx = -L / 2 + k * (L / 7);
          c.fillStyle = '#6b4a2c';
          c.fillRect(qx - 2, ry - 9.5, 4, 11);
        }
      });

      /* a plank or two missing a nail, for character */
      nib(c, 'rgba(70,45,25,0.5)', 0.8);
      sline(c, -L * 0.18, -W / 2 + 2, -L * 0.18, W / 2 - 2);
      sline(c, L * 0.27, -W / 2 + 2, L * 0.27, W / 2 - 2);
      c.restore();
    },

    /* Paint the props of one layer: 'flat' (the ones that lie on the
       ground), 'sorted' (the standing ones, in y order) or, with no layer,
       all of them in y order. */
    drawProps: function (c, cam, vw, vh, t, layer) {
      if (this._pcount !== this.props.length) this.reindex();
      var P = GG.Props, i, p, fn;
      if (layer !== 'flat') {
        var list = this.sortedProps(cam, vw, vh);
        if (layer !== 'sorted') {
          /* everything: fold the flat ones in, then one sort */
          list = list.slice();
          this._flatVisible(cam, vw, vh, list);
        }
        list.sort(function (a, b) { return a.y - b.y; });
        for (i = 0; i < list.length; i++) {
          p = list[i]; fn = P[p.type];
          if (fn) fn(c, p.x - cam.x, p.y - cam.y, p.r, t, p.seed, p.col || p.label, p);
        }
        return;
      }
      var F = this._pflat, FY = this._pflatY;
      var x0 = cam.x - CULL_SIDE, x1 = cam.x + vw + CULL_SIDE, y1 = cam.y + vh + CULL_DOWN;
      for (i = lowerBound(FY, cam.y - CULL_UP); i < F.length; i++) {
        p = F[i];
        if (p.y > y1) break;
        if (p.x < x0 || p.x > x1) continue;
        fn = P[p.type];
        if (fn) fn(c, p.x - cam.x, p.y - cam.y, p.r, t, p.seed, p.col || p.label, p);
      }
    },
    _flatVisible: function (cam, vw, vh, out) {
      var F = this._pflat, FY = this._pflatY;
      var x0 = cam.x - CULL_SIDE, x1 = cam.x + vw + CULL_SIDE, y1 = cam.y + vh + CULL_DOWN;
      for (var i = lowerBound(FY, cam.y - CULL_UP); i < F.length; i++) {
        var p = F[i];
        if (p.y > y1) break;
        if (p.x >= x0 && p.x <= x1) out.push(p);
      }
      return out;
    },

    /* The standing props that can show on screen, for the caller to sort
       in among Guin and the animals. Each column comes out in y order; the
       columns are not merged, so sort by y before drawing. The array is
       reused from frame to frame - copy it if you need to keep it. */
    sortedProps: function (cam, vw, vh) {
      if (this._pcount !== this.props.length) this.reindex();
      /* v1.47.1: filled in place, and only cut to length at the end, so
         the list keeps its room from one frame to the next (emptying it
         first threw that room away, to be made again every frame) */
      var out = this._pout || (this._pout = []), n = 0;
      var x0 = cam.x - CULL_SIDE, x1 = cam.x + vw + CULL_SIDE;
      var y0 = cam.y - CULL_UP, y1 = cam.y + vh + CULL_DOWN;
      var cols = this._pcols, colY = this._pcolY;
      var c0 = Math.max(0, Math.floor(x0 / PCOL)), c1 = Math.min(cols.length - 1, Math.floor(x1 / PCOL));
      for (var c = c0; c <= c1; c++) {
        var L = cols[c];
        if (!L) continue;
        for (var i = lowerBound(colY[c], y0); i < L.length; i++) {
          var p = L[i];
          if (p.y > y1) break;
          if (p.x < x0 || p.x > x1) continue;
          out[n++] = p;
        }
      }
      if (out.length !== n) out.length = n;
      return out;
    }
  };
})(window.GG = window.GG || {});
