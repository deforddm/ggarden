/* Guin's Garden - v1.339: Black, green, pink or white sand?

   A sand colours board: on the left of the card, a picture about one of
   four colours of sand, black (lava shattered by the sea, and magnetite),
   green (crystals of olivine), pink (tiny red shells from the reef) or
   white (mostly quartz, and sometimes gypsum); on the right, four windows,
   one for each, a little beach of that sand, where the card's one lights
   up in gold and its waves roll in. Each day three cards come up, one at a
   time, out of twelve, and she says which sand it is. The garden has
   boards for sandy coasts, dunes, rocks and minerals, but none for why
   sand comes in colours. Checked (December 2026):
   - National Park Service, "Coastal Sediments: Sand Colors": sand colour
     depends on the parent rock the sediments eroded from, and on
     colour-producing minerals such as hematite (red), limonite (yellow),
     magnetite (black) and olivine (green); when molten lava cools rapidly
     in seawater it shatters, forming the black sand that is washed onto
     the shore; a black sand beach in Hawaii Volcanoes National Park is the
     site of some of the newest land on Earth; white sand beaches are
     typically quartz-rich, and quartz, hard and durable, is often the most
     prevalent mineral in beach sediments; Gulf Islands National Seashore
     (Mississippi and Florida) has brilliant white sands.
   - USGS, "Volcano Watch: Origins of Pu`u Mahana are not crystal clear"
     (2005): Green Sand Beach, just east of South Point; an olivine-rich
     magma produced the cone; as the cone erodes olivine is released, and
     because of its density it gathers at the base of the cone and gives
     the beach its colour. USGS, Volcanoes of Hawaii: Pu`u o Mahana, a
     prehistoric littoral cone of Mauna Loa, is the site of the green sand
     beach, of the shiny green mineral olivine, concentrated by wave
     action.
   - Bermuda Institute of Ocean Sciences, "Our Unique Pink Sand" (2012):
     the red foram Homotrema rubrum grows abundantly on the undersides of
     coral ledges; its tests (shells) of calcium carbonate are washed
     ashore by waves and tides and mix with the pale crushed remains of
     other sea creatures, giving the sand a pink hue; most forams are less
     than 1 mm; more than 4,000 species of forams.
   - National Park Service, White Sands National Park, "Sand": the dunes
     are about 98 percent pure gypsum; gypsum is water soluble, so gypsum
     sand is rare, and dunes of it rarer; 275 square miles of dunes.
   - (and, as the garden's rocks already say from geology.com, magnetite
     is pulled by a magnet)
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.sands = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,36,24,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8025;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'blk', name: 'Black sand', short: 'Black', secret: 'Shattered lava' },
    { id: 'grn', name: 'Green sand', short: 'Green', secret: 'Olivine crystals' },
    { id: 'pnk', name: 'Pink sand', short: 'Pink', secret: 'Tiny red shells' },
    { id: 'wht', name: 'White sand', short: 'White', secret: 'Mostly quartz' }
  ];
  var CARDS = [
    { id: 'meets', k: 'blk', name: 'Lava meets the sea', ask: 'Hot lava pours into the cold sea, cools very fast and shatters into grains.',
      says: 'Black sand! The waves wash the grains up onto the shore.' },
    { id: 'newest', k: 'blk', name: 'The newest land', ask: 'This beach in Hawaii Volcanoes National Park is on some of the newest land on Earth.',
      says: 'Black sand! Lava that met the sea made it.' },
    { id: 'magnet', k: 'blk', name: 'Pulled by a magnet', ask: 'Some of these dark grains are magnetite, and a magnet can pick them up.',
      says: 'Black sand! Magnetite is one of the minerals that make sand dark.' },
    { id: 'shiny', k: 'grn', name: 'Shiny crystals', ask: 'Its grains are bits of a shiny mineral called olivine.',
      says: 'Green sand! Olivine gives it its colour.' },
    { id: 'south', k: 'grn', name: 'Near South Point', ask: 'A famous beach near South Point, on the island of Hawaii, below an old volcanic cone.',
      says: 'Green sand! As the cone wears away, olivine is set free.' },
    { id: 'heavy', k: 'grn', name: 'Left by the waves', ask: 'Its grains are dense, so they gather on the beach as the waves sort the sand.',
      says: 'Green sand! The waves heap up the heavy olivine.' },
    { id: 'ledges', k: 'pnk', name: 'Under the ledges', ask: 'A tiny red creature with a shell grows on the undersides of coral ledges.',
      says: 'Pink sand! The creature is called Homotrema rubrum.' },
    { id: 'bermuda', k: 'pnk', name: 'Bermuda', ask: 'The beaches of Bermuda are famous for sand of this colour.',
      says: 'Pink sand! Tiny red shells mix with paler ones.' },
    { id: 'tiny', k: 'pnk', name: 'Smaller than 1 mm', ask: 'Its red shells are tiny: most forams are smaller than 1 mm.',
      says: 'Pink sand! Waves wash the little red shells ashore.' },
    { id: 'quartz', k: 'wht', name: 'Hard and tough', ask: 'Its grains are quartz, so hard and tough that it lasts when other minerals wear away.',
      says: 'White sand! Quartz is often the commonest mineral on a beach.' },
    { id: 'gulf', k: 'wht', name: 'Gulf Islands', ask: 'Gulf Islands National Seashore, in Mississippi and Florida, is known for its brilliant sand.',
      says: 'White sand! Sand like this is usually mostly quartz.' },
    { id: 'gypsum', k: 'wht', name: 'Sand that dissolves', ask: 'In New Mexico, 275 square miles of dunes are made of gypsum, which dissolves in water.',
      says: 'White sand! Not all of it is quartz: these dunes are gypsum.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'lava', q: 'How does black sand form in Hawaii?',
      opts: ['Hot lava cools fast in the sea and shatters', 'Coal from deep in the cliffs, worn down by waves', 'From trees burnt in forest fires'], right: 0,
      why: 'When hot lava meets the cold sea, it cools very fast and shatters into black grains.' },
    { id: 'olivine', q: 'Which mineral makes green sand green?',
      opts: ['Olivine', 'Feldspar', 'Magnetite'], right: 0,
      why: 'Olivine is a shiny green mineral. Hawaii has a famous beach of it.' },
    { id: 'pink', q: 'What gives Bermuda\u2019s sand its colour?',
      opts: ['Tiny red shells from the reef', 'Red seaweed that dries out in the hot sun', 'Rust from old shipwrecks'], right: 0,
      why: 'The tiny red shells of a foram called Homotrema rubrum mix with paler bits of shell.' },
    { id: 'quartz', q: 'Why is quartz the commonest mineral on many beaches?',
      opts: ['It is hard and tough, so it lasts', 'It is the softest mineral', 'It floats in from space'], right: 0,
      why: 'Quartz is so hard and tough that it is still there when other minerals have worn away.' },
    { id: 'cone', q: 'Where does the olivine on Hawaii\u2019s green beach come from?',
      opts: ['An old cone that is wearing away', 'A river carrying grains from far inland', 'A forest of tall trees'], right: 0,
      why: 'It comes out of an old volcanic cone of Mauna Loa as the cone wears away.' },
    { id: 'magnet', q: 'What can a magnet pick up from some black sand?',
      opts: ['Grains of magnetite', 'Grains of gypsum', 'Grains of coral'], right: 0,
      why: 'Magnetite is a dark mineral that a magnet pulls.' },
    { id: 'gypsum', q: 'What is special about gypsum?',
      opts: ['It dissolves in water', 'It glows in the dark at night', 'It is pulled by a magnet'], right: 0,
      why: 'Gypsum dissolves in water, so dunes of gypsum sand, like those at White Sands, are rare.' },
    { id: 'ledge', q: 'Where do Bermuda\u2019s red forams grow?',
      opts: ['Under coral ledges', 'On sand dunes', 'High up in trees'], right: 0,
      why: 'Homotrema rubrum grows on the undersides of coral ledges.' }
  ];
  GG.SANDS_FACTS = [
    'Sand gets its colour from the rock it was worn from, and from the minerals in it.',
    'When hot lava meets the sea, it cools very fast and shatters into black sand, and the waves wash it onto the shore.',
    'A black sand beach in Hawaii Volcanoes National Park is on some of the newest land on Earth.',
    'Some black sand is the mineral magnetite, which a magnet pulls.',
    'Green sand is made of a shiny green mineral called olivine.',
    'Hawaii\u2019s famous green sand beach is near South Point, below an old cone of Mauna Loa volcano. As the cone wears away, olivine is set free.',
    'Olivine grains are dense, so they gather on the beach while the waves sort the sand.',
    'Bermuda\u2019s pink sand comes from a tiny red creature called Homotrema rubrum, a kind of foram, which grows on the undersides of coral ledges.',
    'Its little shells are made of calcium carbonate. Waves wash them ashore, where they mix with paler bits of other shells and make the sand pink.',
    'Most forams are smaller than 1 mm, and there are more than 4,000 kinds of them in the oceans.',
    'White sand is usually mostly quartz. Quartz is hard and tough, so it lasts, and it is often the commonest mineral on a beach.',
    'Gulf Islands National Seashore, in Mississippi and Florida, is known for its brilliant white sand.',
    'The dunes of White Sands National Park in New Mexico are about 98 percent gypsum. Gypsum dissolves in water, so dunes of it are rare.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2a2418', PAPER = '#f6f4ea', SEA = '#3a8ac8', DEEP = '#2a6aa8', SKY = '#cfe6f6';
  var SAND = { blk: '#34343c', grn: '#6a8a3a', pnk: '#f0b4b0', wht: '#f6f2e6' };
  var GRAIN = { blk: ['#1e1e24', '#4a4a54', '#2a2a30', '#60606a'], grn: ['#5a7a2a', '#7a9a3a', '#8aaa4a', '#4a6a2a'],
    pnk: ['#f8d8d0', '#e06a6a', '#f4c8c0', '#ffffff'], wht: ['#ffffff', '#ece6d6', '#f8f4ea', '#e0dace'] };
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  /* grains scattered over a box, in a sand's own colours */
  function grains(c, k, x, y, w, h, n, r, seed) {
    var cols = GRAIN[k];
    for (var i = 0; i < n; i++) {
      c.fillStyle = cols[i % cols.length];
      c.beginPath(); c.ellipse(x + rnd(i, seed) * w, y + rnd(i, seed + 1) * h, r * (0.7 + rnd(i, seed + 2) * 0.6), r * (0.5 + rnd(i, seed + 3) * 0.4), rnd(i, seed + 4) * 3, 0, TAU); c.fill();
    }
  }
  /* a big grain under the glass, with a shine */
  function bigGrain(c, x, y, r, col, a, glassy) {
    c.fillStyle = col; c.beginPath(); c.ellipse(x, y, r, r * 0.75, a, 0, TAU); c.fill();
    c.fillStyle = glassy ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.3)'; c.beginPath(); c.ellipse(x - r * 0.3, y - r * 0.3, r * 0.3, r * 0.18, a, 0, TAU); c.fill();
  }
  function lens(c, x, y, r) {
    nib(c, '#6a5a3a', 7); c.beginPath(); c.moveTo(x + r * 0.72, y + r * 0.72); c.lineTo(x + r * 1.35, y + r * 1.35); c.stroke();
    nib(c, '#3a3a40', 6); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  }
  /* a little beach: sky, sea with a wave that rolls in, and the sand */
  function beach(c, k, x, y, w, h, t, shore) {
    var sy = y + h * (shore || 0.5);
    c.fillStyle = SKY; c.fillRect(x, y, w, sy - y);
    c.fillStyle = SEA; c.fillRect(x, sy - h * 0.18, w, h * 0.18 + 2);
    c.fillStyle = SAND[k]; c.fillRect(x, sy, w, y + h - sy);
    var f = (t * 0.35) % 1, wy = sy + f * h * 0.12;
    c.fillStyle = 'rgba(255,255,255,' + (0.85 - f * 0.6).toFixed(2) + ')';
    c.beginPath(); c.moveTo(x, wy);
    for (var i = 0; i <= 12; i++) c.lineTo(x + i * w / 12, wy + Math.sin(i * 1.3 + t) * 1.5);
    c.lineTo(x + w, wy - 3); c.lineTo(x, wy - 3); c.closePath(); c.fill();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = PAPER; c.fillRect(18, 54, 184, 248);
    var i;
    if (id === 'meets') {
      /* lava runs down a dark slope into the sea, and steam rises */
      c.fillStyle = SKY; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA; c.fillRect(18, 200, 184, 102);
      c.fillStyle = '#3a3238'; poly(c, [18, 120, 120, 186, 150, 210, 18, 210]);
      nib(c, '#ff7a1a', 8); c.beginPath(); c.moveTo(30, 132); c.quadraticCurveTo(80, 160, 132, 202); c.stroke();
      nib(c, '#ffd040', 3); c.beginPath(); c.moveTo(30, 132); c.quadraticCurveTo(80, 160, 132, 202); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.85)';
      [[140, 186, 14], [152, 166, 11], [136, 150, 9], [160, 140, 8]].forEach(function (p) { circ(c, p[0], p[1], p[2]); });
      /* and a new beach of the grains in front */
      c.fillStyle = SAND.blk; c.beginPath(); c.moveTo(18, 302); c.lineTo(18, 252); c.quadraticCurveTo(110, 236, 202, 256); c.lineTo(202, 302); c.closePath(); c.fill();
      grains(c, 'blk', 24, 252, 172, 46, 70, 2.4, 3);
      tag(c, 'cools fast', 110, 80);
    } else if (id === 'newest') {
      /* a young beach under a volcano, still steaming at the top */
      c.fillStyle = SKY; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#5a4a48'; poly(c, [18, 200, 90, 108, 130, 108, 202, 200]);
      c.fillStyle = '#ff8a3a'; poly(c, [96, 110, 124, 110, 118, 118, 102, 118]);
      c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, 106, 96, 8); circ(c, 116, 86, 6);
      c.fillStyle = SEA; c.fillRect(18, 236, 184, 66);
      beach(c, 'blk', 18, 186, 184, 116, 1.2, 0.12);
      c.fillStyle = SEA; c.fillRect(18, 268, 184, 34);
      grains(c, 'blk', 24, 206, 172, 56, 60, 2.2, 7);
      tag(c, 'Hawaii', 110, 80);
    } else if (id === 'magnet') {
      /* a horseshoe magnet lifts dark grains out of a pile */
      grains(c, 'blk', 30, 214, 160, 44, 90, 3, 11);
      grains(c, 'wht', 30, 214, 160, 44, 40, 3, 12);
      nib(c, '#d8403a', 18); c.beginPath(); c.arc(110, 120, 34, Math.PI, 0); c.stroke();
      c.fillStyle = '#d8403a'; c.fillRect(67, 118, 18, 40); c.fillRect(135, 118, 18, 40);
      c.fillStyle = '#c8ccd4'; c.fillRect(67, 154, 18, 12); c.fillRect(135, 154, 18, 12);
      for (i = 0; i < 16; i++) { c.fillStyle = GRAIN.blk[i % 4]; circ(c, 70 + (i % 4) * 4 + (i > 7 ? 68 : 0), 170 + Math.floor((i % 8) / 4) * 5 + rnd(i, 3) * 3, 2.4); }
      c.fillStyle = GRAIN.blk[1]; circ(c, 78, 192, 2.4); circ(c, 144, 198, 2.4); circ(c, 76, 184, 2.2);
      tag(c, 'magnet', 110, 280);
    } else if (id === 'shiny') {
      /* glassy grains under a magnifying glass */
      grains(c, 'grn', 24, 230, 172, 60, 90, 2.4, 21);
      c.save(); c.beginPath(); c.arc(100, 140, 56, 0, TAU); c.clip();
      c.fillStyle = '#e8f0d8'; c.fillRect(40, 80, 120, 120);
      for (i = 0; i < 9; i++) bigGrain(c, 66 + (i % 3) * 34 + rnd(i, 5) * 8, 108 + Math.floor(i / 3) * 32 + rnd(i, 6) * 6, 14, GRAIN.grn[i % 4], rnd(i, 7) * 3, true);
      c.restore();
      lens(c, 100, 140, 56);
      tag(c, 'magnified', 110, 284);
    } else if (id === 'south') {
      /* a cove at the foot of an old worn cone */
      c.fillStyle = SKY; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#8a6a4a'; poly(c, [18, 110, 60, 96, 110, 104, 160, 130, 202, 150, 202, 230, 18, 230]);
      c.fillStyle = '#a07a52'; poly(c, [40, 120, 70, 108, 100, 114, 150, 140, 120, 200, 50, 200]);
      c.fillStyle = SEA; c.fillRect(18, 250, 184, 52);
      beach(c, 'grn', 18, 196, 184, 106, 2.0, 0.2);
      c.fillStyle = SEA; c.fillRect(18, 262, 184, 40);
      grains(c, 'grn', 24, 220, 172, 36, 50, 2, 23);
      tag(c, 'South Point', 110, 78);
    } else if (id === 'heavy') {
      /* a wave carries light grains off, and the heavy ones stay */
      c.fillStyle = SEA; c.fillRect(18, 54, 184, 110);
      c.fillStyle = DEEP; c.fillRect(18, 54, 184, 30);
      c.fillStyle = 'rgba(255,255,255,0.8)';
      c.beginPath(); c.moveTo(18, 160); for (i = 0; i <= 12; i++) c.lineTo(18 + i * 15.3, 158 + Math.sin(i * 1.4) * 4); c.lineTo(202, 172); c.lineTo(18, 172); c.closePath(); c.fill();
      c.fillStyle = '#e8dcc0'; c.fillRect(18, 168, 184, 134);
      grains(c, 'grn', 24, 190, 172, 90, 150, 3, 31);
      grains(c, 'wht', 30, 110, 150, 40, 22, 2, 32);
      tag(c, 'waves sort the grains', 110, 286);
    } else if (id === 'ledges') {
      /* under the water, a coral ledge, with tiny red dots on its underside */
      c.fillStyle = '#2a7ab0'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#3a8ac0'; c.fillRect(18, 54, 184, 60);
      c.fillStyle = '#d8c8a8'; poly(c, [18, 120, 150, 112, 190, 130, 170, 160, 18, 166]);
      c.fillStyle = '#b8a888'; poly(c, [18, 160, 170, 156, 150, 176, 18, 180]);
      for (i = 0; i < 22; i++) { c.fillStyle = '#e83a3a'; circ(c, 26 + rnd(i, 41) * 140, 170 + rnd(i, 42) * 8, 2.6); }
      c.fillStyle = '#e0d4b8'; c.fillRect(18, 270, 184, 32);
      c.fillStyle = '#c86a9a'; poly(c, [150, 270, 160, 220, 170, 270]); poly(c, [36, 270, 46, 236, 54, 270]);
      tag(c, 'coral ledge', 110, 82);
    } else if (id === 'bermuda') {
      /* a curving beach between rocks */
      c.fillStyle = SKY; c.fillRect(18, 54, 184, 248);
      beach(c, 'pnk', 18, 120, 184, 182, 0.8, 0.3);
      c.fillStyle = '#7a6a5a'; poly(c, [18, 150, 50, 132, 70, 180, 18, 196]); poly(c, [202, 140, 170, 126, 150, 180, 202, 192]);
      grains(c, 'pnk', 24, 210, 172, 80, 120, 2, 51);
      tag(c, 'Bermuda', 110, 80);
    } else if (id === 'tiny') {
      /* a millimetre ruler with a tiny red shell beside it */
      c.fillStyle = '#f0e0b0'; c.fillRect(30, 200, 160, 40);
      nib(c, INK, 1.5);
      for (i = 0; i <= 10; i++) sline(c, 40 + i * 14, 200, 40 + i * 14, i % 5 ? 212 : 220);
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText('0', 40, 230); c.fillText('1 mm', 54, 250);
      c.save(); c.beginPath(); c.arc(110, 120, 52, 0, TAU); c.clip(); c.fillStyle = '#f8ece8'; c.fillRect(50, 60, 120, 120);
      c.fillStyle = '#d8403a'; for (i = 0; i < 7; i++) { var a = i / 7 * TAU; circ(c, 110 + Math.cos(a) * 18, 120 + Math.sin(a) * 18, 12); } circ(c, 110, 120, 14);
      c.fillStyle = '#f07a6a'; for (i = 0; i < 7; i++) { a = i / 7 * TAU + 0.3; circ(c, 110 + Math.cos(a) * 16, 116 + Math.sin(a) * 16, 4); }
      c.restore(); lens(c, 110, 120, 52);
      c.fillStyle = '#d8403a'; circ(c, 49, 196, 3);
      tag(c, 'one shell', 110, 280);
    } else if (id === 'quartz') {
      /* clear rounded grains under the glass */
      grains(c, 'wht', 24, 232, 172, 56, 90, 2.4, 61);
      c.save(); c.beginPath(); c.arc(100, 140, 56, 0, TAU); c.clip();
      c.fillStyle = '#c8b898'; c.fillRect(40, 80, 120, 120);
      for (i = 0; i < 9; i++) bigGrain(c, 66 + (i % 3) * 34 + rnd(i, 65) * 8, 108 + Math.floor(i / 3) * 32 + rnd(i, 66) * 6, 14, GRAIN.wht[i % 4], rnd(i, 67) * 3, true);
      c.restore();
      lens(c, 100, 140, 56);
      tag(c, 'magnified', 110, 284);
    } else if (id === 'gulf') {
      /* a bright beach with low dunes and sea oats */
      c.fillStyle = SKY; c.fillRect(18, 54, 184, 248);
      beach(c, 'wht', 18, 110, 184, 192, 1.6, 0.3);
      c.fillStyle = '#ece6d4'; c.beginPath(); c.ellipse(60, 250, 70, 26, 0, Math.PI, 0); c.fill(); c.beginPath(); c.ellipse(160, 262, 60, 22, 0, Math.PI, 0); c.fill();
      nib(c, '#8a9a4a', 2); for (i = 0; i < 9; i++) { var sx = 30 + i * 18; sline(c, sx, 246 - (i % 3) * 4, sx + 4, 214 - (i % 3) * 6); }
      tag(c, 'Gulf Islands', 110, 80);
    } else if (id === 'gypsum') {
      /* rippled dunes under mountains, and a jar where gypsum dissolves */
      c.fillStyle = SKY; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#9aa0b8'; poly(c, [18, 140, 60, 110, 100, 132, 150, 104, 202, 136, 202, 150, 18, 150]);
      c.fillStyle = '#f8f6f0'; c.fillRect(18, 148, 184, 154);
      c.fillStyle = '#e4e0d8'; c.beginPath(); c.ellipse(70, 200, 80, 24, 0, Math.PI, 0); c.fill(); c.beginPath(); c.ellipse(170, 236, 70, 22, 0, Math.PI, 0); c.fill();
      nib(c, '#d8d2c6', 1.5); for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(24, 250 + i * 8); c.quadraticCurveTo(110, 244 + i * 8, 196, 252 + i * 8); c.stroke(); }
      tag(c, 'New Mexico', 110, 78);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a2418';
  var IX = { blk: 238, grn: 284, pnk: 330, wht: 376 }, IY = 86;
  var WX = { blk: 222, grn: 310, pnk: 222, wht: 310 }, WY = { blk: 140, grn: 140, pnk: 206, wht: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    beach(c, k, x, y, WW, WH, lit ? t * 3 : 0, 0.55);
    if (k === 'blk') { c.fillStyle = '#4a3e40'; poly(c, [x, y + 20, x + 22, y + 8, x + 34, y + 22, x, y + 26]); nib(c, '#ff7a1a', 2.5); sline(c, x + 8, y + 16, x + 30, y + 24); }
    else if (k === 'grn') { c.fillStyle = '#8a6a4a'; poly(c, [x + 40, y + 24, x + 62, y + 6, x + 84, y + 20, x + 84, y + 26]); }
    else if (k === 'pnk') { c.fillStyle = '#7a6a5a'; poly(c, [x, y + 24, x + 12, y + 16, x + 20, y + 26]); c.fillStyle = '#4ab8c8'; c.fillRect(x + 20, y + 22, 64, 6); }
    else { nib(c, '#8a9a4a', 1.5); for (var i = 0; i < 4; i++) sline(c, x + 60 + i * 5, y + 58, x + 62 + i * 5, y + 44); }
    grains(c, k, x + 2, y + 38, WW - 4, 22, 24, 1.6, IX[k]);
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-sands', BG, 0.6, function (e2) {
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
  var SAY = { blk: 'lava meets the sea', grn: 'crystals from a cone', pnk: 'shells from the reef', wht: 'tough little grains' };

  /* the key at the side: a little heap of each sand */
  function sign(c, k, x, y) {
    c.fillStyle = PAPER; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    c.fillStyle = SKY; c.fillRect(x - 15, y - 15, 30, 30);
    c.fillStyle = SAND[k]; c.beginPath(); c.ellipse(x, y + 10, 16, 12, 0, Math.PI, 0); c.fill(); c.fillRect(x - 15, y + 9, 30, 8);
    for (var i = 0; i < 9; i++) { c.fillStyle = GRAIN[k][i % 4]; circ(c, x - 9 + rnd(i, IX[k]) * 18, y + 3 + rnd(i, IX[k] + 1) * 10, 1.4); }
    c.restore();
    nib(c, 'rgba(0,0,0,0.25)', 1); c.beginPath(); c.arc(x, y, 14.5, 0, TAU); c.stroke();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which sand is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Sands = GG.dr.kit('sands', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'sands', pre: 'yq', per: PER_DAY, order: order, qs: QS, facts: GG.SANDS_FACTS, next: 'nextCard',
    intro: 'Here are four colours of sand, each with its own story.',
    q: 'Which sand is it?',
    run: 'Off to find out\u2026', more: 'And a question about sand:',
    at: 'the sand colours board'
  });
  GG.tableBase(SET, { label: ['SAND', 'sand colours board'], prompt: ['Tap to look at four colours of sand', 'Tap to look at today\u2019s sand cards'], spot: [266, -1180, -300, 14, true, 2], key: 'sands', pre: 'yq', hint: 'Near here there is a sand colours board. Is each card about black, green, pink or white sand?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with heaps of sand on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = PAPER; c.fillRect(-18, -46, 36, 30);
      [['#34343c', -10], ['#6a8a3a', -3], ['#f0b4b0', 4], ['#f6f2e6', 11]].forEach(function (p) { c.fillStyle = p[0]; c.beginPath(); c.ellipse(p[1], -20, 5, 6, 0, Math.PI, 0); c.fill(); });
    }], draw: ['yq-stage', GG.dr.scene(SET, 'screen-sands', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
