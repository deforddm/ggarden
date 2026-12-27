/* Guin's Garden - v1.318: Beaver, weaver, caddisfly or termite?

   An animal builders board: on the left of the card, a picture about one
   of four animals that build, like a dam 1,000 feet long, a nest shared
   by 400 birds or a little house of pebbles held with silk; on the right,
   four windows, one for each builder at its work, where the card's one
   lights up in gold. Each day three cards come up, one at a time, out of
   twelve, and she says which the card is about: a beaver, a sociable
   weaver, a caddisfly or a termite. The nests board in the snow and the
   coral reef's builders are about homes, but no table is about animals
   that build.
   Every fact was checked (December 2026):
   - National Park Service, Gates of the Arctic, "Beaver: nature's
     engineer": a beaver needs water deep enough that it does not freeze
     to the bottom in winter, so it builds dams; dams can be up to 1,000
     feet long and 15 to 20 feet high; a lodge is built on a platform of
     sticks, mud and rocks, with two underwater tunnels into it.
   - San Diego Zoo Wildlife Alliance, "Sociable weaver": a nest is home to
     10 to 400 birds, with 5 to 100 nesting chambers; some weigh several
     tons, and some have been lived in for over 100 years; sharp spikes of
     straw guard the entrance tunnels; the birds live in the Kalahari, in
     southern Africa.
   - National Wildlife Federation, "Oh, what a nest!": nests well over 20
     feet across; while the night air outside fell from 63 degrees F to
     freezing, an occupied chamber never fell below 61 degrees.
   - Cornell Lab of Ornithology, All About Birds, "In Africa, sociable
     weavers build a nest of many uses": weaver families by the hundreds;
     the nests stay cool in summer and warm in winter.
   - University of Kentucky Entomology, "Caddisflies": young caddisflies
     live in streams and lakes, many in a protective case of small
     pebbles, twigs or other bits held together with silk from glands near
     the mouth; adults look like moths, with hairy wings and long antennae.
   - Harvard John A. Paulson School of Engineering and Applied Sciences,
     "How termites ventilate" (a study of mounds in India): the mounds act
     like a lung, breathing in and out once a day as they warm up and cool
     down; at night the air moves down the outer channels and then up the
     central core; termites build them with just their bodies, soil and
     saliva.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.animalbuilders = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,22,12,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7395;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'beaver', name: 'Beaver', short: 'Beaver', secret: 'Dams up streams' },
    { id: 'weaver', name: 'Weaver', short: 'Weaver', secret: 'One huge shared nest' },
    { id: 'caddis', name: 'Caddisfly', short: 'Caddisfly', secret: 'A case it carries' },
    { id: 'termite', name: 'Termite', short: 'Termite', secret: 'A mound of soil' }
  ];
  var CARDS = [
    { id: 'long', k: 'beaver', name: '1,000 feet long', ask: 'Its dams can be up to 1,000 feet long and 15 to 20 feet high.',
      says: 'Beaver! Beaver dams can be up to 1,000 feet long.' },
    { id: 'deep', k: 'beaver', name: 'Too deep to freeze', ask: 'It needs its pond deep enough that it never freezes right to the bottom in winter.',
      says: 'Beaver! A beaver\u2019s dam keeps its pond deep, so it never freezes to the bottom.' },
    { id: 'doors', k: 'beaver', name: 'Doors underwater', ask: 'Its home of sticks, mud and rocks has two tunnels into it, both underwater.',
      says: 'Beaver! A beaver lodge has two tunnels in, both underwater.' },
    { id: 'many', k: 'weaver', name: 'Up to 400 birds', ask: 'One nest, high in a tree, can be home to as many as 400 small brown birds.',
      says: 'Weaver! A sociable weaver nest can be home to up to 400 birds.' },
    { id: 'century', k: 'weaver', name: 'Over 100 years', ask: 'Some of these nests in the Kalahari have been lived in for more than 100 years.',
      says: 'Weaver! Some sociable weaver nests have been lived in for over 100 years.' },
    { id: 'warm', k: 'weaver', name: 'Warm when it freezes', ask: 'On a night when the air outside fell to freezing, a chamber inside stayed at 61 \u00b0F or warmer.',
      says: 'Weaver! A sociable weaver nest stays warm inside on a freezing night.' },
    { id: 'stones', k: 'caddis', name: 'Little stone house', ask: 'Its young live in streams and lakes, inside a little tube of tiny pebbles or twigs.',
      says: 'Caddisfly! A young caddisfly lives in a case of pebbles or twigs.' },
    { id: 'silk', k: 'caddis', name: 'Silk from its mouth', ask: 'It holds its little house together with silk from glands near its mouth.',
      says: 'Caddisfly! A young caddisfly holds its case together with silk.' },
    { id: 'moth', k: 'caddis', name: 'Hairy wings later', ask: 'Grown up, it flies away from the water, looking like a moth with hairy wings.',
      says: 'Caddisfly! A grown-up caddisfly looks like a moth with hairy wings.' },
    { id: 'lung', k: 'termite', name: 'Breathes once a day', ask: 'Scientists found its home works like a lung, breathing in and out once a day.',
      says: 'Termite! A termite mound breathes in and out once a day, like a lung.' },
    { id: 'night', k: 'termite', name: 'Down, then up', ask: 'At night, air moves down the tunnels near its outside, then up through the middle.',
      says: 'Termite! At night, air moves down a mound\u2019s outer tunnels, then up its middle.' },
    { id: 'saliva', k: 'termite', name: 'Soil and saliva', ask: 'Tiny builders make it with nothing but their bodies, soil and saliva.',
      says: 'Termite! Termites build their mounds from soil and saliva.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'dam', q: 'Why does a beaver build a dam?',
      opts: ['To make a deep pond', 'To keep its tail warm', 'To dry its fur'], right: 0,
      why: 'A dam makes the water deep enough that the pond does not freeze to the bottom in winter.' },
    { id: 'doors', q: 'Where are the doors into a beaver lodge?',
      opts: ['Underwater', 'On the roof', 'Up a tree'], right: 0,
      why: 'A beaver lodge has two tunnels into it, both under the water.' },
    { id: 'birds', q: 'How many birds can live in one sociable weaver nest?',
      opts: ['Up to 400', 'Just 2', 'About 10,000'], right: 0,
      why: 'One nest can be home to as many as 400 sociable weavers.' },
    { id: 'old', q: 'How long have some sociable weaver nests been lived in?',
      opts: ['Over 100 years', 'One summer', 'A week'], right: 0,
      why: 'Some sociable weaver nests have been lived in for more than 100 years.' },
    { id: 'case', q: 'What does a young caddisfly build around itself?',
      opts: ['A case of pebbles or twigs', 'A web', 'A nest of feathers'], right: 0,
      why: 'A young caddisfly lives in a case of tiny pebbles or twigs, held together with silk.' },
    { id: 'adult', q: 'What does a grown-up caddisfly look like?',
      opts: ['A moth with hairy wings', 'A beetle with a shell', 'A tiny bird'], right: 0,
      why: 'Grown-up caddisflies look like moths, with hairy wings and long antennae.' },
    { id: 'lung', q: 'What did scientists find a termite mound works like?',
      opts: ['A lung', 'A drum', 'A clock'], right: 0,
      why: 'It breathes in and out once a day as it warms up and cools down, like a lung.' },
    { id: 'soil', q: 'What do termites build their mounds from?',
      opts: ['Soil and saliva', 'Snow and ice', 'Leaves and feathers'], right: 0,
      why: 'Termites build their mounds with just their bodies, soil and saliva.' }
  ];
  GG.ANIMALBUILDERS_FACTS = [
    'Beaver dams can be up to 1,000 feet long and 15 to 20 feet high.',
    'A beaver builds a dam to keep its pond deep enough that it never freezes to the bottom in winter.',
    'A beaver lodge is built of sticks, mud and rocks, with two tunnels into it, both underwater.',
    'One sociable weaver nest can be home to as many as 400 birds, with up to 100 nesting chambers.',
    'Some sociable weaver nests have been lived in for more than 100 years, and some weigh several tons.',
    'On a night when the air outside fell to freezing, a chamber inside a sociable weaver nest never fell below 61 \u00b0F.',
    'Sharp spikes of straw guard the tunnels into a sociable weaver nest.',
    'A young caddisfly lives in a stream or lake, in a case of tiny pebbles or twigs that it holds together with silk.',
    'Grown-up caddisflies look like moths, with hairy wings and long antennae.',
    'Scientists from Harvard found that termite mounds in India breathe in and out once a day, like a lung, as they warm up and cool down.',
    'Termites build their mounds with just their bodies, soil and saliva.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var SKY = '#a8d8f0', WATER = '#3a7ab0', DEEP = '#245a88', MUD = '#6a4a2a', STICK = '#8a5a30', GRASS = '#6aa040';
  var SAND = '#e0c890', STRAW = '#c8a860', SOIL = '#b0703a', RIVERBED = '#4a6a5a';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function hash(i, k) { var h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); }
  /* a beaver swimming, seen from the side, facing right */
  function beaver(c, x, y, s) {
    c.fillStyle = '#3a2a1a'; ell(c, x - 15 * s, y + 1 * s, 9 * s, 3 * s);
    c.fillStyle = '#7a4a24'; ell(c, x, y, 13 * s, 6 * s);
    c.fillStyle = '#6a3e1e'; circ(c, x + 12 * s, y - 2 * s, 5 * s);
    c.fillStyle = '#5a341a'; circ(c, x + 9 * s, y - 6 * s, 1.6 * s);
    c.fillStyle = '#111'; circ(c, x + 13 * s, y - 3.5 * s, 1 * s);
    c.fillStyle = '#2a1a10'; circ(c, x + 17 * s, y - 1.5 * s, 1.1 * s);
  }
  /* a pile of sticks */
  function sticks(c, x0, y0, x1, y1, n, k) {
    for (var i = 0; i < n; i++) {
      var a = x0 + hash(i, k) * (x1 - x0), b = y0 + hash(i, k + 1) * (y1 - y0), r = (hash(i, k + 2) - 0.5) * 1.2, l = 10 + hash(i, k + 3) * 14;
      nib(c, i % 3 ? STICK : '#6a4020', 3); sline(c, a - Math.cos(r) * l, b - Math.sin(r) * l, a + Math.cos(r) * l, b + Math.sin(r) * l);
    }
  }
  /* a dam across a stream, seen from the side: sticks and mud, high water on the left */
  function dam(c, x, y, w, h, k) {
    c.fillStyle = MUD; poly(c, [x - w / 2, y, x - w / 2 + h * 0.6, y - h, x + w / 2 - h * 0.6, y - h, x + w / 2, y]);
    sticks(c, x - w / 2 + 6, y - h + 4, x + w / 2 - 6, y - 4, Math.round(w / 5), k || 3);
  }
  /* a lodge: a dome of sticks and mud */
  function lodge(c, x, y, r) {
    c.fillStyle = MUD; c.beginPath(); c.ellipse(x, y, r, r * 0.7, 0, Math.PI, 0); c.fill();
    c.save(); c.beginPath(); c.ellipse(x, y, r, r * 0.7, 0, Math.PI, 0); c.clip();
    sticks(c, x - r, y - r * 0.7, x + r, y, Math.round(r / 2), 7);
    c.restore();
  }
  /* a little brown weaver bird */
  function bird(c, x, y, s, flap) {
    c.fillStyle = '#8a6a4a'; ell(c, x, y, 5 * s, 3.4 * s);
    c.fillStyle = '#6a5038'; circ(c, x + 4 * s, y - 2 * s, 2.6 * s);
    c.fillStyle = '#d8c8a0'; poly(c, [x + 6 * s, y - 2.6 * s, x + 9 * s, y - 1.6 * s, x + 6 * s, y - 0.8 * s]);
    c.fillStyle = '#5a4030'; poly(c, [x - 2 * s, y - 1 * s, x + 2 * s, y - 1 * s, x - 4 * s, y - (flap ? 7 : 3) * s]);
  }
  /* a tree with a giant shared nest like a haystack in its branches */
  function nestTree(c, x, y, s) {
    c.fillStyle = '#6a4a30'; c.fillRect(x - 4 * s, y - 60 * s, 8 * s, 60 * s);
    nib(c, '#6a4a30', 4 * s); sline(c, x, y - 50 * s, x - 34 * s, y - 70 * s); sline(c, x, y - 50 * s, x + 34 * s, y - 72 * s);
    c.fillStyle = '#5a8a3a'; ell(c, x - 30 * s, y - 92 * s, 22 * s, 9 * s); ell(c, x + 30 * s, y - 94 * s, 22 * s, 9 * s); ell(c, x, y - 100 * s, 26 * s, 10 * s);
    c.fillStyle = STRAW; c.beginPath(); c.ellipse(x, y - 74 * s, 46 * s, 16 * s, 0, 0, TAU); c.fill();
    nib(c, '#a88848', 1.2 * s); for (var i = 0; i < 26; i++) { var a = x - 42 * s + hash(i, 20) * 84 * s, b = y - 84 * s + hash(i, 21) * 20 * s; sline(c, a, b, a + 4 * s, b + 6 * s); }
    c.fillStyle = '#3a2a18'; for (i = 0; i < 6; i++) circ(c, x - 32 * s + i * 13 * s, y - 60 * s, 2.4 * s);
  }
  /* a caddisfly case: a tube of little pebbles, with the larva's head and legs out of the front, facing right */
  function caddis(c, x, y, s, twigs) {
    var i;
    if (twigs) { for (i = 0; i < 7; i++) { nib(c, i % 2 ? '#8a6a3a' : '#a07a48', 2.4 * s); sline(c, x - 14 * s, y - 4 * s + i * 1.3 * s, x + 10 * s, y - 4 * s + i * 1.3 * s); } }
    else for (i = 0; i < 14; i++) { c.fillStyle = ['#9a9080', '#b0a490', '#7a7060', '#c0b4a0'][i % 4]; circ(c, x - 12 * s + (i % 7) * 3.6 * s, y - 2 * s + Math.floor(i / 7) * 4 * s, 2.3 * s); }
    c.fillStyle = '#e8d8a8'; circ(c, x + 13 * s, y, 3 * s);
    c.fillStyle = '#4a3a20'; circ(c, x + 15 * s, y - 1 * s, 1.6 * s);
    nib(c, '#8a7a50', 1.2 * s); sline(c, x + 12 * s, y + 2 * s, x + 15 * s, y + 6 * s); sline(c, x + 14 * s, y + 2 * s, x + 18 * s, y + 5 * s);
  }
  /* a grown-up caddisfly: like a moth, wings folded like a roof, long feelers */
  function adult(c, x, y, s) {
    var i;
    nib(c, '#4a3a28', 0.8 * s); for (i = 0; i < 3; i++) { sline(c, x - 2 * s + i * 4 * s, y + 5 * s, x - 4 * s + i * 4 * s, y + 10 * s); }
    nib(c, '#b09068', 0.7 * s); for (i = 0; i < 14; i++) sline(c, x - 17 * s + i * 2 * s, y + 6 * s, x - 18 * s + i * 2 * s, y + 8.5 * s);
    c.fillStyle = '#8a7050'; poly(c, [x - 18 * s, y + 6 * s, x + 4 * s, y - 9 * s, x + 11 * s, y + 6 * s]);
    c.fillStyle = '#a08460'; poly(c, [x - 14 * s, y + 5 * s, x + 4 * s, y - 7 * s, x + 2 * s, y + 5 * s]);
    c.fillStyle = 'rgba(90,70,48,0.5)'; for (i = 0; i < 9; i++) circ(c, x - 12 * s + hash(i, 40) * 18 * s, y - 2 * s + hash(i, 41) * 6 * s, 0.7 * s);
    c.fillStyle = '#5a4630'; circ(c, x + 11 * s, y + 2 * s, 2.6 * s);
    nib(c, '#5a4630', 1 * s); c.beginPath(); c.moveTo(x + 12 * s, y); c.quadraticCurveTo(x + 24 * s, y - 14 * s, x + 34 * s, y - 10 * s); c.stroke();
    c.beginPath(); c.moveTo(x + 12 * s, y); c.quadraticCurveTo(x + 22 * s, y - 18 * s, x + 30 * s, y - 18 * s); c.stroke();
  }
  /* a tall termite mound with chimneys */
  function mound(c, x, y, h, w) {
    c.fillStyle = SOIL; poly(c, [x - w, y, x - w * 0.55, y - h * 0.5, x - w * 0.3, y - h * 0.82, x - w * 0.12, y - h, x + w * 0.12, y - h * 0.94, x + w * 0.32, y - h * 0.7, x + w * 0.6, y - h * 0.42, x + w, y]);
    c.fillStyle = '#c4844a'; poly(c, [x - w * 0.35, y - h * 0.3, x - w * 0.2, y - h * 0.72, x - w * 0.05, y - h * 0.3]);
    c.fillStyle = '#9a5e2e'; poly(c, [x + w * 0.2, y - h * 0.2, x + w * 0.36, y - h * 0.58, x + w * 0.5, y - h * 0.2]);
  }
  /* a soft arrow for moving air */
  function airArrow(c, x0, y0, x1, y1, col) {
    nib(c, col, 3); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * 7, y1 + Math.sin(a) * 7, x1 + Math.cos(a + 2.4) * 7, y1 + Math.sin(a + 2.4) * 7, x1 + Math.cos(a - 2.4) * 7, y1 + Math.sin(a - 2.4) * 7]);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { long: SKY, deep: '#c8dcec', doors: SKY, many: '#f0d8a0', century: '#f0d8a0', warm: '#1a2440', stones: '#5a8aa8', silk: '#5a8aa8', moth: '#a8c8e0', lung: '#f4d8a8', night: '#1a2440', saliva: '#f4d8a8' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (id === 'long') {
      /* a long dam seen from above, curving across a wide valley, with a pond behind it and a ruler */
      c.fillStyle = GRASS; c.fillRect(18, 54, 184, 248);
      c.fillStyle = WATER; poly(c, [18, 70, 202, 70, 202, 196, 150, 186, 110, 182, 70, 186, 18, 196]);
      c.fillStyle = '#5a9ad0'; c.fillRect(100, 200, 20, 102);
      nib(c, MUD, 10); c.beginPath(); c.moveTo(18, 198); c.quadraticCurveTo(110, 176, 202, 198); c.stroke();
      nib(c, STICK, 2); for (i = 0; i < 24; i++) { x = 22 + i * 7.6; y = 198 - Math.sin((x - 18) / 184 * Math.PI) * 11; sline(c, x - 4, y - 3, x + 4, y + 3); }
      nib(c, '#fff8e0', 3); sline(c, 30, 240, 190, 240); sline(c, 30, 232, 30, 248); sline(c, 190, 232, 190, 248);
      c.fillStyle = '#ffffff'; rect(c, 'rgba(30,40,20,0.75)', 60, 256, 100, 26); c.fillStyle = '#fff8e0'; c.fillText('1,000 feet', 110, 269);
      beaver(c, 120, 130, 1.4);
    } else if (id === 'deep') {
      /* a pond cut through in winter: ice on top, deep water below it, and the beaver swimming under the ice by its dam */
      c.fillStyle = '#9aaabb'; c.fillRect(18, 54, 184, 70);
      c.fillStyle = '#ffffff'; for (i = 0; i < 12; i++) circ(c, 24 + hash(i, 42) * 150, 60 + hash(i, 43) * 56, 1.6);
      c.fillStyle = DEEP; c.fillRect(18, 124, 184, 150);
      c.fillStyle = '#f4fbff'; c.fillRect(18, 114, 150, 22);
      nib(c, '#8ab8d8', 2); c.strokeRect(18, 114, 150, 22);
      nib(c, '#b8d8ee', 1.5); sline(c, 30, 122, 60, 128); sline(c, 90, 120, 130, 130); sline(c, 140, 118, 150, 132);
      c.fillStyle = MUD; c.fillRect(18, 274, 184, 28);
      dam(c, 186, 274, 60, 156, 11);
      beaver(c, 90, 200, 1.6);
      nib(c, '#9ac8e8', 2); if (c.setLineDash) c.setLineDash([4, 4]); sline(c, 40, 146, 40, 270); if (c.setLineDash) c.setLineDash([]);
      c.fillStyle = '#9ac8e8'; poly(c, [40, 272, 35, 262, 45, 262]); poly(c, [40, 144, 35, 154, 45, 154]);
    } else if (id === 'doors') {
      /* a lodge cut in half: the dome of sticks above the water, the room inside, and two tunnels opening under the water */
      c.fillStyle = WATER; c.fillRect(18, 170, 184, 132);
      c.fillStyle = MUD; c.fillRect(18, 280, 184, 22);
      c.fillStyle = MUD; poly(c, [36, 280, 60, 150, 110, 108, 160, 150, 184, 280]);
      c.save(); c.beginPath(); c.rect(36, 108, 148, 172); c.clip(); sticks(c, 40, 112, 180, 276, 34, 13); c.restore();
      c.fillStyle = '#3a2818'; ell(c, 110, 160, 34, 18);
      c.fillStyle = '#5a9ad0'; poly(c, [70, 176, 84, 168, 66, 278, 50, 278]); poly(c, [136, 168, 150, 176, 170, 278, 154, 278]);
      beaver(c, 110, 162, 1.1);
      nib(c, 'rgba(255,255,255,0.6)', 2); sline(c, 18, 170, 36, 170); sline(c, 184, 170, 202, 170);
    } else if (id === 'many') {
      /* the giant nest in its tree, with lots of little birds flying in and out of the holes underneath */
      c.fillStyle = SAND; c.fillRect(18, 262, 184, 40);
      nestTree(c, 110, 278, 1.9);
      for (i = 0; i < 16; i++) bird(c, 30 + hash(i, 22) * 160, 150 + hash(i, 23) * 104, 1.1, i % 2);
    } else if (id === 'century') {
      /* the old nest, grey with age, and a calendar of years with 100 on it */
      c.fillStyle = SAND; c.fillRect(18, 262, 184, 40);
      nestTree(c, 110, 300, 1.6);
      c.fillStyle = '#f4f0e0'; c.fillRect(132, 70, 58, 50); c.fillStyle = '#c84a3a'; c.fillRect(132, 70, 58, 12);
      c.fillStyle = '#3a2a1a'; c.fillText('100', 161, 103);
      nib(c, '#3a2a1a', 1.5); c.font = '800 15px Nunito, sans-serif';
    } else if (id === 'warm') {
      /* a freezing night outside, and a cut-away chamber of the nest, warm inside, with birds snuggled together */
      c.fillStyle = '#ffffff'; for (i = 0; i < 16; i++) circ(c, 24 + hash(i, 24) * 172, 60 + hash(i, 25) * 60, 1);
      c.fillStyle = STRAW; ell(c, 110, 190, 88, 60);
      c.fillStyle = '#d89a50'; ell(c, 110, 196, 46, 30);
      c.fillStyle = '#f0b860'; ell(c, 110, 198, 38, 23);
      bird(c, 96, 200, 1.4, false); bird(c, 120, 204, 1.4, false);
      /* thermometers: cold outside, warm inside */
      c.fillStyle = '#f4f4f4'; c.fillRect(30, 100, 10, 60); c.fillStyle = '#4ab8f0'; c.fillRect(32, 146, 6, 14); circ(c, 35, 164, 7);
      c.fillStyle = '#f4f4f4'; c.fillRect(180, 160, 10, 60); c.fillStyle = '#e04a3a'; c.fillRect(182, 172, 6, 48); circ(c, 185, 224, 7);
      c.fillStyle = '#eef6ff'; c.fillText('61 \u00b0F', 160, 270);
      nib(c, '#eef6ff', 1.5); c.fillText('freezing', 54, 86);
    } else if (id === 'stones') {
      /* a stream bed, seen through the water: pebbles, and little cases of pebbles crawling among them */
      c.fillStyle = RIVERBED; c.fillRect(18, 200, 184, 102);
      for (i = 0; i < 26; i++) { c.fillStyle = ['#8a8474', '#a09884', '#6a6458'][i % 3]; ell(c, 24 + hash(i, 26) * 172, 210 + hash(i, 27) * 86, 6 + hash(i, 28) * 6, 4 + hash(i, 29) * 3); }
      caddis(c, 70, 206, 2.6, false); caddis(c, 150, 252, 1.8, true);
      nib(c, 'rgba(255,255,255,0.45)', 2); for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(18, 70 + i * 26); c.quadraticCurveTo(110, 60 + i * 26, 202, 72 + i * 26); c.stroke(); }
    } else if (id === 'silk') {
      /* a close-up: the larva at the open end of its case, laying a thread of silk to stick on one more pebble */
      c.fillStyle = RIVERBED; c.fillRect(18, 250, 184, 52);
      for (i = 0; i < 7; i++) { c.fillStyle = ['#9a9080', '#b0a490', '#7a7060', '#c0b4a0'][i % 4]; circ(c, 36 + i * 15, 214 + (i % 2) * 4, 9); }
      for (i = 0; i < 6; i++) { c.fillStyle = ['#c0b4a0', '#7a7060', '#9a9080'][i % 3]; circ(c, 42 + i * 15, 230 + (i % 2) * 3, 9); }
      c.fillStyle = '#e8d8a8'; circ(c, 148, 222, 13);
      c.fillStyle = '#4a3a20'; circ(c, 156, 218, 4);
      nib(c, '#ffffff', 2); c.beginPath(); c.moveTo(158, 228); c.quadraticCurveTo(178, 236, 182, 252); c.quadraticCurveTo(180, 262, 172, 262); c.stroke();
      c.fillStyle = '#a89c88'; circ(c, 176, 266, 9);
      c.globalAlpha = 0.5; nib(c, '#ffffff', 2); sline(c, 162, 196, 176, 182); sline(c, 168, 204, 186, 196); c.globalAlpha = 1;
    } else if (id === 'moth') {
      /* by the stream at dusk: an empty case on a stone, and the grown-up flying above, like a moth */
      c.fillStyle = WATER; c.fillRect(18, 230, 184, 72);
      c.fillStyle = '#7a7460'; ell(c, 70, 240, 30, 14);
      caddis(c, 70, 228, 1.4, false);
      adult(c, 110, 140, 3);
    } else if (id === 'lung') {
      /* the mound with a pair of lungs drawn faintly inside it, breathing */
      c.fillStyle = '#d8b070'; c.fillRect(18, 262, 184, 40);
      mound(c, 110, 268, 200, 80);
      c.globalAlpha = 0.5; c.fillStyle = '#e07a7a'; ell(c, 90, 190, 20, 36); ell(c, 130, 190, 20, 36); c.globalAlpha = 1;
      nib(c, '#a04a4a', 3); sline(c, 110, 130, 110, 160); sline(c, 110, 160, 96, 170); sline(c, 110, 160, 124, 170);
      c.fillStyle = '#ffd84a'; circ(c, 176, 80, 14);
      c.fillStyle = '#3a2a1a'; c.fillText('once a day', 110, 286);
    } else if (id === 'night') {
      /* the mound at night, cut through: arrows of air going down the outside tunnels and up the middle */
      c.fillStyle = '#ffffff'; for (i = 0; i < 14; i++) circ(c, 24 + hash(i, 30) * 172, 60 + hash(i, 31) * 50, 1);
      c.fillStyle = '#f4f0d8'; circ(c, 176, 80, 11); c.fillStyle = '#1a2440'; circ(c, 181, 77, 9);
      c.fillStyle = '#3a3a30'; c.fillRect(18, 268, 184, 34);
      mound(c, 110, 274, 200, 82);
      c.fillStyle = '#6a3a1a'; c.fillRect(104, 110, 12, 156); c.fillRect(56, 150, 10, 116); c.fillRect(154, 150, 10, 116);
      airArrow(c, 61, 160, 61, 236, '#9ad8ff'); airArrow(c, 159, 160, 159, 236, '#9ad8ff');
      nib(c, '#9ad8ff', 3); sline(c, 61, 250, 104, 256); sline(c, 159, 250, 116, 256);
      airArrow(c, 110, 248, 110, 126, '#ffb070');
    } else if (id === 'saliva') {
      /* close-up: termites carrying little balls of soil and pressing them onto a wall */
      c.fillStyle = SOIL; c.fillRect(18, 54, 80, 248);
      for (i = 0; i < 30; i++) { c.fillStyle = i % 2 ? '#c4844a' : '#9a5e2e'; circ(c, 24 + (i % 5) * 15 + (Math.floor(i / 5) % 2) * 7, 66 + Math.floor(i / 5) * 40, 7); }
      for (i = 0; i < 3; i++) {
        x = 140; y = 110 + i * 70;
        nib(c, '#b89a70', 2); for (var j = 0; j < 3; j++) { sline(c, x - 8 + j * 7, y + 4, x - 14 + j * 9, y + 16); sline(c, x - 8 + j * 7, y - 4, x - 14 + j * 9, y - 16); }
        c.fillStyle = '#f4e8d0'; ell(c, x + 14, y, 16, 9);
        nib(c, '#d8c4a0', 1.2); sline(c, x + 6, y - 8, x + 6, y + 8); sline(c, x + 14, y - 9, x + 14, y + 9); sline(c, x + 22, y - 8, x + 22, y + 8);
        c.fillStyle = '#ead8b8'; ell(c, x - 4, y, 8, 6);
        c.fillStyle = '#d88a40'; circ(c, x - 16, y, 7);
        nib(c, '#a06030', 1.5); sline(c, x - 20, y - 4, x - 28, y - 14); sline(c, x - 20, y + 4, x - 28, y + 14);
        c.fillStyle = '#6a3e1a'; circ(c, x - 28, y, 7);
        nib(c, '#4a2a10', 1); c.beginPath(); c.arc(x - 28, y, 7, 0, TAU); c.stroke();
      }
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, each builder at its work ---------- */
  var BG = '#2a2216';
  var IX = { beaver: 238, weaver: 284, caddis: 330, termite: 376 }, IY = 86;
  var WX = { beaver: 222, weaver: 310, caddis: 222, termite: 310 }, WY = { beaver: 140, weaver: 140, caddis: 206, termite: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t) {
    var f = t == null ? 0 : t, on = t != null, i;
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'beaver') {
      c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = WATER; c.fillRect(x, y + 34, WW, 28);
      dam(c, x + 70, y + WH, 34, 34, 41);
      lodge(c, x + 26, y + 36, 16);
      beaver(c, x + 30 + (on ? ((f * 10) % 30) : 14), y + 48, 0.7);
    } else if (k === 'weaver') {
      c.fillStyle = '#f0d8a0'; c.fillRect(x, y, WW, WH);
      c.fillStyle = SAND; c.fillRect(x, y + 52, WW, 10);
      nestTree(c, x + 42, y + 62, 0.62);
      for (i = 0; i < 4; i++) { var a = (on ? f * 1.2 : 0) + i * 1.6; bird(c, x + 42 + Math.cos(a) * 30, y + 34 + Math.sin(a) * 10, 0.6, on && Math.floor(f * 6 + i) % 2); }
    } else if (k === 'caddis') {
      c.fillStyle = '#5a8aa8'; c.fillRect(x, y, WW, WH);
      c.fillStyle = RIVERBED; c.fillRect(x, y + 40, WW, 22);
      for (i = 0; i < 8; i++) { c.fillStyle = ['#8a8474', '#a09884'][i % 2]; ell(c, x + 6 + i * 10, y + 50 + (i % 3) * 3, 4, 3); }
      caddis(c, x + 20 + (on ? ((f * 6) % 40) : 20), y + 36, 0.9, false);
    } else {
      c.fillStyle = '#f4d8a8'; c.fillRect(x, y, WW, WH);
      c.fillStyle = '#d8b070'; c.fillRect(x, y + 54, WW, 8);
      mound(c, x + 42, y + 58, 52, 26);
      if (on) { var u = (f * 0.6) % 1; c.globalAlpha = 0.9; airArrow(c, x + 20, y + 18 + u * 24, x + 20, y + 26 + u * 24, '#ffffff'); airArrow(c, x + 64, y + 18 + u * 24, x + 64, y + 26 + u * 24, '#ffffff'); airArrow(c, x + 42, y + 50 - u * 30, x + 42, y + 42 - u * 30, '#ffffff'); c.globalAlpha = 1; }
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-animalbuilders', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], null); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6efe0'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { beaver: 'dams up streams', weaver: 'one huge shared nest', caddis: 'a case it carries', termite: 'a mound of soil' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'caddis' ? '#5a8aa8' : k === 'beaver' ? SKY : '#f0d8a0'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'beaver') { c.fillStyle = WATER; c.fillRect(x - 15, y + 2, 30, 13); beaver(c, x - 3, y + 3, 0.75); }
    else if (k === 'weaver') { c.fillStyle = STRAW; ell(c, x, y - 2, 13, 7); bird(c, x - 2, y + 9, 0.8, false); }
    else if (k === 'caddis') caddis(c, x - 2, y + 1, 0.8, false);
    else mound(c, x, y + 14, 26, 13);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.AnimalBuilders = GG.dr.kit('animalbuilders', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'animalbuilders', pre: 'ak', per: PER_DAY, order: order, qs: QS, facts: GG.ANIMALBUILDERS_FACTS, next: 'nextCard',
    intro: 'Some animals are builders: a beaver builds dams, sociable weavers build one huge nest together, a young caddisfly builds a little case, and termites build tall mounds.',
    q: 'Which builder is the card about?',
    run: 'Watch them build\u2026', more: 'And a question about animal builders:',
    at: 'the animal builders board'
  });
  GG.tableBase(SET, { label: ['ANIMAL BUILDERS', 'animal builders board'], prompt: ['Tap to look at animal builders', 'Tap to look at today\u2019s animal builders cards'], spot: [245, 300, -1180, 13, true, 2], key: 'animalbuilders', pre: 'ak', hint: 'Near here there is an animal builders board. Is each card about a beaver, a sociable weaver, a caddisfly or a termite?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a termite mound. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#f4d8a8'; c.fillRect(-18, -46, 36, 30);
      mound(c, 0, -16, 26, 12);
    }], draw: ['ak-stage', GG.dr.scene(SET, 'screen-animalbuilders', BG, '#f6efe0', '#fbf6ea', '#f6efe0', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
