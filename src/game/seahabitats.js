/* Guin's Garden - v1.313: Kelp, seagrass, mangrove or coral reef?

   A sea habitat board: on the left of the card, a picture about one of
   four places full of life along the coasts, like trees standing on
   stilts in the tide, flowers under the sea, little gas-filled floats or
   see-through builders full of colour; on the right, four windows into
   the sea, one for each place, where the card's place lights up in gold
   and moves. Each day three cards come up, one at a time, out of twelve,
   and she says which place the card is about: a kelp forest, a seagrass
   meadow, a mangrove forest or a coral reef. The coral reef table tells
   three kinds of reef apart and the wetland table four kinds of wetland,
   but no table tells these four apart.
   Every fact was checked (December 2026):
   - NOAA National Marine Sanctuaries, "What is kelp?": kelp are large
     brown algae, not plants, anchored to rocky seafloors by root-like
     holdfasts, with flexible stipes, leaf-like blades and gas-filled
     bladders (pneumatocysts) that keep the blades up in the water; giant
     kelp can grow up to 2 feet in a single day.
   - NOAA National Ocean Service, "What is a kelp forest?": large brown
     algae in cool, shallow water close to the shore; cold, nutrient-rich
     waters; along much of the west coast of North America.
   - Smithsonian Ocean, "Seagrass and seagrass beds": more closely related
     to flowering plants on land than to seaweeds; roots, stems and leaves,
     flowers and seeds; roots and rhizomes (thicker horizontal stems) in
     the seafloor; male flowers release pollen into the water, carried by
     currents to female flowers; some meadows large enough to be seen from
     space; one acre can sequester 740 pounds of carbon a year; about 72
     species.
   - NOAA National Ocean Service, "What is a mangrove forest?": trees and
     shrubs of the coastal intertidal zone, about 80 species, only at
     tropical and subtropical latitudes near the equator; a dense tangle of
     prop roots, like stilts, to handle the daily rise and fall of tides;
     most are flooded at least twice a day; they stabilise the coastline.
   - National Park Service, "Mangroves": the long roots hold sediments in
     place, slow the water, prevent erosion and protect coasts from waves
     and storms.
   - US EPA, "Basic information about coral reefs": coral is a colonial
     animal; a stony coral colony is hundreds of thousands of polyps that
     build a hard calcium carbonate structure; the polyps are transparent,
     and microscopic algae (zooxanthellae) living in them give a coral its
     colour; an estimated 25 per cent of all marine life, including over
     4,000 fish species, depends on reefs at some point in its life.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.seahabitats = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(8,40,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7245;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'kelp', name: 'Kelp forest', short: 'Kelp forest', secret: 'Giant brown algae' },
    { id: 'grass', name: 'Seagrass meadow', short: 'Seagrass', secret: 'Flowering plants' },
    { id: 'mangrove', name: 'Mangrove forest', short: 'Mangroves', secret: 'Trees on prop roots' },
    { id: 'coral', name: 'Coral reef', short: 'Coral reef', secret: 'Built by polyps' }
  ];
  var CARDS = [
    { id: 'twofeet', k: 'kelp', name: 'Two feet in a day', ask: 'Its biggest kind can grow up to 2 feet (60 cm) in a single day.',
      says: 'Kelp forest! Giant kelp can grow 2 feet in a day.' },
    { id: 'floats', k: 'kelp', name: 'Floats full of gas', ask: 'Little floats full of gas hold its long blades up in the water.',
      says: 'Kelp forest! Gas-filled floats keep kelp blades up.' },
    { id: 'holdfast', k: 'kelp', name: 'A grip on the rocks', ask: 'Grips like roots, called holdfasts, anchor it to rocks on the seafloor, in cold water near the shore.',
      says: 'Kelp forest! Holdfasts anchor kelp to the rocks.' },
    { id: 'flowers', k: 'grass', name: 'Flowers in the sea', ask: 'It is made of flowering plants that grow flowers and seeds under the sea.',
      says: 'Seagrass meadow! Seagrasses are flowering plants.' },
    { id: 'pollen', k: 'grass', name: 'Pollen on currents', ask: 'Its flowers let their pollen go into the water, and currents carry it to other flowers.',
      says: 'Seagrass meadow! Currents carry seagrass pollen.' },
    { id: 'rhizome', k: 'grass', name: 'Stems in the sand', ask: 'Thick stems that grow sideways, called rhizomes, spread through the sand of the seafloor.',
      says: 'Seagrass meadow! Seagrass rhizomes spread under the sand.' },
    { id: 'stilts', k: 'mangrove', name: 'Trees on stilts', ask: 'Its trees stand on a tangle of roots, as if they were on stilts.',
      says: 'Mangrove forest! Mangroves stand on prop roots.' },
    { id: 'twice', k: 'mangrove', name: 'Flooded twice a day', ask: 'The tide floods most of it at least twice a day, then drains away again.',
      says: 'Mangrove forest! Most mangroves are flooded twice a day.' },
    { id: 'shield', k: 'mangrove', name: 'Roots against storms', ask: 'Its long tree roots hold the mud in place and slow the water, so waves and storms wear the coast away less.',
      says: 'Mangrove forest! Mangrove roots protect the coast.' },
    { id: 'builders', k: 'coral', name: 'Built by animals', ask: 'It is built by tiny animals called polyps, hundreds of thousands of them together.',
      says: 'Coral reef! Coral reefs are built by tiny polyps.' },
    { id: 'colour', k: 'coral', name: 'Colour from inside', ask: 'Its builders are see-through. Tiny algae living inside them give them their colours.',
      says: 'Coral reef! Algae inside the polyps give corals their colours.' },
    { id: 'quarter', k: 'coral', name: 'Quarter of sea life', ask: 'About a quarter of all the life in the sea needs it at some time in its life.',
      says: 'Coral reef! A quarter of all sea life needs coral reefs.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'kelp', q: 'What is kelp?',
      opts: ['Giant brown algae', 'A kind of tall tree', 'A kind of coral'], right: 0,
      why: 'Kelp are large brown algae, not plants.' },
    { id: 'grow', q: 'How fast can giant kelp grow?',
      opts: ['Up to 2 feet in a day', 'An inch a year', 'A foot a month'], right: 0,
      why: 'Giant kelp can grow up to 2 feet (60 cm) in a single day.' },
    { id: 'what', q: 'What are seagrasses?',
      opts: ['Flowering plants', 'Seaweeds', 'Animals'], right: 0,
      why: 'Seagrasses are flowering plants, more closely related to the plants on land than to seaweeds.' },
    { id: 'pollen', q: 'How does seagrass pollen reach other flowers?',
      opts: ['Currents carry it', 'Bees carry it', 'Birds carry it'], right: 0,
      why: 'Seagrass flowers let their pollen go into the water, and currents carry it to other flowers.' },
    { id: 'roots', q: 'What do mangrove trees stand on?',
      opts: ['Prop roots', 'Floating leaves', 'Sand dunes'], right: 0,
      why: 'Mangrove trees stand on a tangle of prop roots, like stilts, as the tide rises and falls.' },
    { id: 'tide', q: 'How often does the tide flood most mangroves?',
      opts: ['At least twice a day', 'Once a year', 'Never'], right: 0,
      why: 'Most mangroves are flooded by the tide at least twice a day.' },
    { id: 'colour', q: 'What gives corals their colours?',
      opts: ['Tiny algae inside them', 'Sunlight on the water', 'The colour of the sand'], right: 0,
      why: 'Coral polyps are see-through. Tiny algae living inside them give them their colours.' },
    { id: 'quarter', q: 'How much of the life in the sea needs coral reefs at some time?',
      opts: ['About a quarter', 'Hardly any of it', 'All of it'], right: 0,
      why: 'About a quarter of all the life in the sea depends on coral reefs at some time in its life.' }
  ];
  GG.SEAHABITAT_FACTS = [
    'Kelp are large brown algae, not plants. Grips like roots, called holdfasts, anchor them to rocky seafloors, and floats full of gas keep their blades up in the water.',
    'Giant kelp can grow up to 2 feet (60 cm) in a single day. Kelp forests grow in cold water full of nutrients, close to the shore, along much of the west coast of North America.',
    'Seagrasses are not seaweeds. They are flowering plants, more closely related to the plants on land, with roots, stems and leaves, flowers and seeds.',
    'Seagrass flowers let their pollen go into the water, and currents carry it to other flowers. Some seagrass meadows are big enough to be seen from space.',
    'There are about 72 kinds of seagrass. One acre of seagrass can take up 740 pounds of carbon in a year.',
    'Mangroves are trees and shrubs that live where the tide comes and goes. There are about 80 kinds, and they grow only in the tropics and subtropics, near the equator.',
    'Mangrove trees stand on a tangle of prop roots, like stilts, so they can live with the tide rising and falling. Most mangroves are flooded at least twice a day.',
    'The long roots of mangroves hold mud in place, slow the water and help protect the coast from waves and storms.',
    'Corals are animals. A stony coral colony is made of hundreds of thousands of tiny polyps, which build hard skeletons of calcium carbonate.',
    'Coral polyps are see-through. Tiny algae called zooxanthellae live inside them and give them their colours.',
    'About a quarter of all the life in the sea depends on coral reefs at some time in its life, including more than 4,000 kinds of fish.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var SEA = '#1a6a8a', SEA2 = '#2a8aa8', SAND = '#e8d4a0';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  /* one kelp: a holdfast on the rock, a long stipe swaying up, blades with round floats */
  function kelp(c, x, y, h, sw, s) {
    s = s || 1;
    c.fillStyle = '#5a3a1a'; ell(c, x, y, 7 * s, 3 * s);
    nib(c, '#7a5a1a', 3 * s);
    c.beginPath(); c.moveTo(x, y);
    var top = y - h, bx = x + sw;
    c.bezierCurveTo(x - 8 * s, y - h * 0.35, bx + 8 * s, y - h * 0.7, bx, top); c.stroke();
    for (var i = 1; i < 6; i++) {
      var u = i / 6, px = x + (bx - x) * u + Math.sin(u * 5) * 4 * s, py = y - h * u, dir = i % 2 ? 1 : -1;
      c.fillStyle = '#a08a2a'; c.beginPath(); c.ellipse(px + dir * 9 * s, py - 2 * s, 9 * s, 3.2 * s, dir * 0.5, 0, TAU); c.fill();
      c.fillStyle = '#c0a83a'; circ(c, px + dir * 2 * s, py, 2.4 * s);
    }
  }
  /* a clump of seagrass blades */
  function grassClump(c, x, y, h, sw, s) {
    s = s || 1;
    nib(c, '#3aa050', 3 * s);
    for (var i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(x + i * 4 * s, y); c.quadraticCurveTo(x + i * 6 * s + sw * 0.5, y - h * 0.6, x + i * 7 * s + sw, y - h * (0.8 + (i % 2 ? 0.15 : 0))); c.stroke();
    }
  }
  /* a mangrove tree on prop roots, with the waterline at wl */
  function mangrove(c, x, y, s, wl) {
    var i;
    nib(c, '#6a4a2a', 3 * s);
    for (i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(x + i * 2 * s, y - 26 * s); c.quadraticCurveTo(x + i * 6 * s, y - 16 * s, x + i * 9 * s, y); c.stroke(); }
    c.fillStyle = '#6a4a2a'; c.fillRect(x - 3 * s, y - 48 * s, 6 * s, 24 * s);
    c.fillStyle = '#2a7a3a'; circ(c, x, y - 58 * s, 20 * s); circ(c, x - 16 * s, y - 50 * s, 13 * s); circ(c, x + 16 * s, y - 50 * s, 13 * s);
    c.fillStyle = '#3a9a4a'; circ(c, x - 6 * s, y - 64 * s, 10 * s);
    if (wl) { c.fillStyle = 'rgba(42,138,168,0.55)'; c.fillRect(x - 34 * s, wl, 68 * s, y - wl); }
  }
  /* a branching coral */
  function coral(c, x, y, s, col) {
    nib(c, col, 5 * s);
    var br = function (x0, y0, a, l, d) {
      var x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l;
      sline(c, x0, y0, x1, y1);
      if (d > 0) { br(x1, y1, a - 0.45, l * 0.72, d - 1); br(x1, y1, a + 0.45, l * 0.72, d - 1); }
    };
    br(x, y, -Math.PI / 2, 16 * s, 2);
  }
  function brain(c, x, y, r, col) {
    c.fillStyle = col; c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.closePath(); c.fill();
    nib(c, 'rgba(0,0,0,0.18)', 1.5);
    for (var i = 1; i < 4; i++) { c.beginPath(); c.arc(x, y, r * i / 4, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); }
  }
  function fish(c, x, y, s, col) {
    c.fillStyle = col; ell(c, x, y, 8 * s, 4 * s);
    poly(c, [x + 7 * s, y, x + 13 * s, y - 4 * s, x + 13 * s, y + 4 * s]);
    c.fillStyle = '#1a1a22'; circ(c, x - 4 * s, y - 1 * s, 1.2 * s);
  }
  function bubbles(c, x, y, n) {
    nib(c, 'rgba(255,255,255,0.6)', 1.5);
    for (var i = 0; i < n; i++) { c.beginPath(); c.arc(x + (i % 2) * 5, y - i * 9, 2 + (i % 3), 0, TAU); c.stroke(); }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { twofeet: '#14425a', floats: '#14425a', holdfast: '#103a4a', flowers: '#2a8aa8', pollen: '#2a8aa8', rhizome: '#2a8aa8', 
    stilts: '#9ad0e8', twice: '#9ad0e8', shield: '#5a6a7a', builders: '#1a7aa0', colour: '#1a7aa0', quarter: '#1a7aa0' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (id === 'twofeet') {
      /* one giant kelp beside a measure: a 2-foot step marked in gold */
      c.fillStyle = '#4a4a52'; c.fillRect(18, 284, 184, 18);
      kelp(c, 80, 286, 220, 6, 1.1);
      rect(c, '#f2e8c8', 150, 90, 18, 196);
      nib(c, '#3a3020', 1.5); for (i = 0; i <= 8; i++) sline(c, 150, 90 + i * 24.5, 160, 90 + i * 24.5);
      c.fillStyle = 'rgba(255,216,74,0.6)'; c.fillRect(150, 90, 18, 24.5);
      nib(c, GOLD, 3); sline(c, 128, 90, 146, 90); sline(c, 128, 114, 146, 114); sline(c, 137, 90, 137, 114);
      c.fillStyle = '#f4f8fa'; c.fillText('1 day', 176, 74);
    } else if (id === 'floats') {
      /* close up: a blade and the round float at its base, with gas inside */
      nib(c, '#7a5a1a', 6); c.beginPath(); c.moveTo(50, 302); c.quadraticCurveTo(70, 220, 96, 170); c.stroke();
      c.fillStyle = '#c0a83a'; circ(c, 104, 160, 22);
      c.fillStyle = 'rgba(255,255,255,0.35)'; circ(c, 98, 152, 8);
      c.fillStyle = '#a08a2a'; c.beginPath(); c.moveTo(120, 146); c.quadraticCurveTo(180, 80, 200, 64); c.quadraticCurveTo(170, 120, 126, 168); c.closePath(); c.fill();
      bubbles(c, 108, 120, 5);
    } else if (id === 'holdfast') {
      /* the holdfast gripping a rock, cold water above */
      c.fillStyle = '#5a5a62'; poly(c, [18, 302, 18, 240, 70, 214, 130, 222, 202, 250, 202, 302]);
      nib(c, '#7a5a1a', 4);
      for (i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(110, 190); c.quadraticCurveTo(110 + i * 8, 204, 110 + i * 12, 222 + Math.abs(i) * 2); c.stroke(); }
      nib(c, '#7a5a1a', 6); c.beginPath(); c.moveTo(110, 192); c.quadraticCurveTo(100, 130, 116, 54); c.stroke();
      c.fillStyle = '#a08a2a'; c.beginPath(); c.ellipse(126, 120, 14, 5, 0.5, 0, TAU); c.fill(); c.beginPath(); c.ellipse(96, 90, 14, 5, -0.5, 0, TAU); c.fill();
      /* a thermometer: cold */
      rect(c, '#f4f8fa', 162, 70, 14, 90); c.fillStyle = '#4a8ad8'; c.fillRect(166, 130, 6, 28); circ(c, 169, 162, 9);
    } else if (id === 'flowers') {
      /* seagrass with little flowers, on a sandy floor */
      c.fillStyle = SAND; c.fillRect(18, 268, 184, 34);
      for (i = 0; i < 7; i++) grassClump(c, 32 + i * 26, 270, 120 + (i % 3) * 20, (i % 2 ? 8 : -6), 1);
      c.fillStyle = '#f4f0d0'; [[60, 190], [112, 176], [164, 196]].forEach(function (p) { for (var j = 0; j < 5; j++) circ(c, p[0] + Math.cos(j * TAU / 5) * 4, p[1] + Math.sin(j * TAU / 5) * 4, 3); c.fillStyle = '#ffd84a'; circ(c, p[0], p[1], 2.5); c.fillStyle = '#f4f0d0'; });
    } else if (id === 'pollen') {
      /* a flower letting pollen go, drifting on the current to another */
      c.fillStyle = SAND; c.fillRect(18, 268, 184, 34);
      grassClump(c, 50, 270, 140, 6, 1); grassClump(c, 170, 270, 130, -4, 1);
      nib(c, 'rgba(255,255,255,0.4)', 2); for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(60, 120 + i * 30); c.bezierCurveTo(100, 100 + i * 30, 120, 150 + i * 30, 160, 130 + i * 30); c.stroke(); }
      c.fillStyle = '#ffe890'; for (i = 0; i < 14; i++) circ(c, 66 + i * 7, 150 + Math.sin(i * 0.9) * 14, 2.4);
      c.fillStyle = '#f4f0d0'; circ(c, 58, 146, 6); circ(c, 166, 156, 6);
    } else if (id === 'rhizome') {
      /* cut through the seafloor: thick stems running sideways under the sand, roots down, blades up */
      c.fillStyle = '#d8c48a'; c.fillRect(18, 170, 184, 132);
      nib(c, '#c8a060', 7); sline(c, 18, 210, 202, 214);
      for (i = 0; i < 5; i++) {
        x = 34 + i * 38;
        nib(c, '#a08050', 2); for (var j = -1; j <= 1; j++) sline(c, x, 212, x + j * 8, 240);
        grassClump(c, x, 172, 90, (i % 2 ? 6 : -6), 0.8);
        nib(c, '#3aa050', 3); sline(c, x, 172, x, 210);
      }
    } else if (id === 'stilts') {
      c.fillStyle = SEA2; c.fillRect(18, 232, 184, 70);
      c.fillStyle = '#7a6a4a'; c.fillRect(18, 286, 184, 16);
      mangrove(c, 110, 286, 2.2, 0);
      c.fillStyle = 'rgba(42,138,168,0.45)'; c.fillRect(18, 232, 184, 54);
    } else if (id === 'twice') {
      /* the tide coming in and going out twice: a clock face with two high tides */
      c.fillStyle = '#7a6a4a'; c.fillRect(18, 270, 184, 32);
      mangrove(c, 64, 272, 1.4, 238);
      c.fillStyle = '#f4f8fa'; circ(c, 156, 150, 34); nib(c, '#3a4a5a', 3); c.beginPath(); c.arc(156, 150, 34, 0, TAU); c.stroke();
      nib(c, '#3a4a5a', 3); sline(c, 156, 150, 156, 126); sline(c, 156, 150, 174, 150);
      c.fillStyle = SEA2; circ(c, 156, 112, 6); circ(c, 156, 188, 6);
      nib(c, SEA2, 3); for (i = 0; i < 2; i++) { c.beginPath(); c.moveTo(120 + i * 40, 230); c.quadraticCurveTo(130 + i * 40, 222, 140 + i * 40, 230); c.stroke(); }
    } else if (id === 'shield') {
      /* a storm out at sea, its waves slowed by the mangroves before the shore */
      c.fillStyle = '#3a4a5a'; c.fillRect(18, 54, 184, 90);
      c.fillStyle = '#6a7a8a'; ell(c, 60, 86, 40, 16); ell(c, 120, 80, 50, 20); ell(c, 180, 92, 34, 14);
      c.fillStyle = SEA; c.fillRect(18, 220, 184, 82);
      nib(c, '#e8f4fa', 3); for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(150 + i * 12, 210 + i * 6); c.quadraticCurveTo(168 + i * 12, 196 + i * 6, 188 + i * 12, 214 + i * 6); c.stroke(); }
      c.fillStyle = '#c8b080'; c.fillRect(18, 276, 50, 26);
      mangrove(c, 80, 280, 1.2, 0); mangrove(c, 118, 284, 1.0, 0);
      c.fillStyle = 'rgba(26,106,138,0.55)'; c.fillRect(60, 248, 142, 36);
      nib(c, '#e8f4fa', 1.5); c.beginPath(); c.moveTo(40, 250); c.quadraticCurveTo(46, 247, 52, 250); c.stroke();
    } else if (id === 'builders') {
      /* through a lens: coral polyps, each with a ring of little arms */
      c.fillStyle = '#e8a080'; circ(c, 110, 170, 80);
      c.save(); c.beginPath(); c.arc(110, 170, 78, 0, TAU); c.clip();
      for (i = 0; i < 9; i++) {
        x = 54 + (i % 3) * 56; y = 116 + Math.floor(i / 3) * 54;
        c.fillStyle = '#f8c8a8'; circ(c, x, y, 12);
        nib(c, '#f8d8c0', 3); for (var a = 0; a < 8; a++) { var an = a * TAU / 8; sline(c, x + Math.cos(an) * 10, y + Math.sin(an) * 10, x + Math.cos(an) * 20, y + Math.sin(an) * 20); }
        c.fillStyle = '#c86a50'; circ(c, x, y, 4);
      }
      c.restore();
      nib(c, '#c8ccd4', 6); c.beginPath(); c.arc(110, 170, 80, 0, TAU); c.stroke();
    } else if (id === 'colour') {
      /* a see-through polyp, and the tiny green-brown algae inside it */
      c.fillStyle = 'rgba(240,250,255,0.35)';
      c.beginPath(); c.moveTo(80, 280); c.lineTo(80, 160); c.quadraticCurveTo(110, 140, 140, 160); c.lineTo(140, 280); c.closePath(); c.fill();
      nib(c, 'rgba(240,250,255,0.7)', 2.5); c.stroke();
      nib(c, 'rgba(240,250,255,0.8)', 4); for (i = 0; i < 7; i++) { var ang = Math.PI + i * Math.PI / 6; sline(c, 110 + Math.cos(ang) * 28, 156 + Math.sin(ang) * 8, 110 + Math.cos(ang) * 50, 110 + Math.sin(ang) * 30); }
      c.fillStyle = '#8a7a2a'; for (i = 0; i < 26; i++) circ(c, 88 + ((i * 23) % 46), 176 + ((i * 37) % 96), 3);
      coral(c, 40, 292, 1.2, '#f08a3a'); coral(c, 180, 292, 1.2, '#a05ad0');
    } else if (id === 'quarter') {
      /* a busy reef: corals and fish of many kinds */
      c.fillStyle = SAND; c.fillRect(18, 272, 184, 30);
      coral(c, 50, 274, 1.6, '#e86a8a'); brain(c, 110, 274, 22, '#d8a040'); coral(c, 168, 274, 1.8, '#a05ad0');
      var FC = ['#ffb020', '#30c0f0', '#ff6a4a', '#f0f04a', '#6af0a0', '#ff8ad0'];
      for (i = 0; i < 10; i++) fish(c, 34 + ((i * 53) % 160), 90 + ((i * 31) % 120), 1 + (i % 3) * 0.2, FC[i % 6]);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows into the sea ---------- */
  var BG = '#0a2a34';
  var IX = { kelp: 238, grass: 284, mangrove: 330, coral: 376 }, IY = 86;
  var WX = { kelp: 222, grass: 310, mangrove: 222, coral: 310 }, WY = { kelp: 140, grass: 140, mangrove: 206, coral: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t) {
    var sw = t == null ? 0 : Math.sin(t * 2) * 4;
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'mangrove') {
      c.fillStyle = '#9ad0e8'; c.fillRect(x, y, WW, WH);
      c.fillStyle = '#7a6a4a'; c.fillRect(x, y + WH - 8, WW, 8);
      mangrove(c, x + 30, y + WH - 8, 0.62, 0); mangrove(c, x + 62, y + WH - 6, 0.5, 0);
      c.fillStyle = 'rgba(42,138,168,0.55)'; c.fillRect(x, y + WH - 20, WW, 12);
    } else {
      c.fillStyle = k === 'kelp' ? '#14425a' : SEA2; c.fillRect(x, y, WW, WH);
      if (k === 'kelp') { c.fillStyle = '#4a4a52'; c.fillRect(x, y + WH - 6, WW, 6); for (var i = 0; i < 3; i++) kelp(c, x + 16 + i * 26, y + WH - 5, 56, (i % 2 ? 5 : -4) + sw, 0.5); }
      else if (k === 'grass') { c.fillStyle = SAND; c.fillRect(x, y + WH - 8, WW, 8); for (i = 0; i < 5; i++) grassClump(c, x + 10 + i * 16, y + WH - 7, 40, (i % 2 ? 4 : -3) + sw, 0.5); }
      else { c.fillStyle = SAND; c.fillRect(x, y + WH - 8, WW, 8); coral(c, x + 18, y + WH - 7, 0.9, '#e86a8a'); brain(c, x + 44, y + WH - 7, 11, '#d8a040'); coral(c, x + 68, y + WH - 7, 1.0, '#a05ad0'); fish(c, x + 40 + sw * 2, y + 18, 0.8, '#ffb020'); }
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-seahabitats', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef8f8'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { kelp: 'giant brown algae', grass: 'flowering plants', mangrove: 'trees on prop roots', coral: 'built by polyps' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'mangrove' ? '#9ad0e8' : (k === 'kelp' ? '#14425a' : SEA2); circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'kelp') kelp(c, x, y + 14, 26, 2, 0.4);
    else if (k === 'grass') { c.fillStyle = SAND; c.fillRect(x - 15, y + 9, 30, 6); grassClump(c, x, y + 10, 22, 2, 0.5); }
    else if (k === 'mangrove') { mangrove(c, x, y + 12, 0.4, 0); c.fillStyle = 'rgba(42,138,168,0.6)'; c.fillRect(x - 15, y + 6, 30, 9); }
    else { c.fillStyle = SAND; c.fillRect(x - 15, y + 10, 30, 5); coral(c, x, y + 11, 0.7, '#e86a8a'); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SeaHabitats = GG.dr.kit('seahabitats', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'seahabitats', pre: 'hb', per: PER_DAY, order: order, qs: QS, facts: GG.SEAHABITAT_FACTS, next: 'nextCard',
    intro: 'Four kinds of place along the coasts are full of life: kelp forests of giant algae, seagrass meadows of flowering plants, mangrove forests of trees in the tide, and coral reefs built by tiny animals.',
    q: 'Which place is the card about?',
    run: 'Watch the windows\u2026', more: 'And a question about these places:',
    at: 'the sea habitat board'
  });
  GG.tableBase(SET, { label: ['COASTS', 'sea habitat board'], prompt: ['Tap to look at life along the coasts', 'Tap to look at today\u2019s sea habitat cards'], spot: [240, -300, -1180, 13, true, 2], key: 'seahabitats', pre: 'hb', hint: 'Near here there is a sea habitat board. Is each card about a kelp forest, a seagrass meadow, a mangrove forest or a coral reef?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little sea-blue board on a stand, with a coral. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SEA2; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = SAND; c.fillRect(-18, -20, 36, 4);
      coral(c, 0, -19, 0.8, '#e86a8a');
    }], draw: ['hb-stage', GG.dr.scene(SET, 'screen-seahabitats', BG, '#eef8f8', '#f4fafa', '#eef8f8', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
