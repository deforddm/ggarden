/* Guin's Garden - v1.317: Firefly, plankton, mushroom or jellyfish?

   A living light board: on the left of the card, a picture about one of
   four living things that make or carry their own light, like males that
   flash all together, waves that glow blue where they break, or a protein
   that glows green under ultraviolet light; on the right, four windows
   at night, one for each, where the card's glowing thing lights up in
   gold. Each day three cards come up, one at a time, out of twelve, and
   she says which the card is about: a firefly, glowing plankton, a
   glowing mushroom or a jellyfish. Fireflies flit in the garden at night
   and the ocean zones board names glowing deep-sea life, but no table is
   about living light.
   Every fact was checked (December 2026):
   - National Park Service, Great Smoky Mountains, "Synchronous fireflies"
     (Photinus carolinus): 19 kinds of firefly in the park, out of over
     2,000 in the world; males may flash in unison, and the much dimmer
     females, usually on the forest floor, answer in the pauses; flashing
     is for finding a mate; the adult stage lasts just three to four
     weeks.
   - NASA Earth Observatory, "Tracking 'blue tear' blooms": Noctiluca
     scintillans is a single-celled dinoflagellate; a blue glow shows
     especially after boats, waves or swimmers disturb the water; the
     blooms in the East China Sea are called blue tears; satellites can
     spot them because they scatter more red light than other ocean
     microorganisms.
   - US National Science Foundation, "A thousand points of light": the
     glowing fungi give off a yellowish-green light, 24 hours a day, best
     seen at night; some may glow to draw night animals that help spread
     their spores.
   - Nobel Prize in Chemistry 2008, press release: the green fluorescent
     protein, GFP, was first seen in the jellyfish Aequorea victoria in
     1962, and glows bright green under ultraviolet light; it is fixed to
     proteins as a tag, to watch them move; the prize went to Osamu
     Shimomura, Martin Chalfie and Roger Y. Tsien; Tsien made colours
     beyond green, and nerve cells in a mouse brain were tagged with a
     kaleidoscope of colours.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.livinglight = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(12,18,32,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7365;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'firefly', name: 'Firefly', short: 'Firefly', secret: 'A flashing insect' },
    { id: 'plankton', name: 'Plankton', short: 'Plankton', secret: 'Tiny, in the sea' },
    { id: 'mushroom', name: 'Mushroom', short: 'Mushroom', secret: 'A glowing fungus' },
    { id: 'jelly', name: 'Jellyfish', short: 'Jellyfish', secret: 'A glowing protein' }
  ];
  var CARDS = [
    { id: 'unison', k: 'firefly', name: 'Flashing in unison', ask: 'In the Great Smoky Mountains, males of one kind flash all together, in unison.',
      says: 'Firefly! Some fireflies flash in unison.' },
    { id: 'nineteen', k: 'firefly', name: '19 kinds in one park', ask: 'One national park in the mountains has 19 different kinds of these flashing insects.',
      says: 'Firefly! Great Smoky Mountains National Park has 19 kinds of firefly.' },
    { id: 'answer', k: 'firefly', name: 'Answering from below', ask: 'The dimmer females wait on the forest floor and answer the males\u2019 flashes in the pauses.',
      says: 'Firefly! Female fireflies answer the males\u2019 flashes.' },
    { id: 'onecell', k: 'plankton', name: 'Just one cell', ask: 'Each one is just a single cell, drifting in the water near the coast.',
      says: 'Plankton! The glowing plankton Noctiluca is a single cell.' },
    { id: 'stirred', k: 'plankton', name: 'Waves make it glow', ask: 'The sea shines blue where boats, waves or swimmers stir it up.',
      says: 'Plankton! Glowing plankton shines where the water is stirred.' },
    { id: 'tears', k: 'plankton', name: 'Called blue tears', ask: 'Its glowing blooms in the East China Sea are called blue tears, and satellites can spot them.',
      says: 'Plankton! Blooms of glowing plankton are called blue tears.' },
    { id: 'allday', k: 'mushroom', name: 'Lit 24 hours a day', ask: 'Its light shines 24 hours a day, though you can only really see it at night.',
      says: 'Mushroom! Glowing mushrooms shine day and night.' },
    { id: 'spores', k: 'mushroom', name: 'Helpers for spores', ask: 'Its glow may draw night animals that help to spread its spores.',
      says: 'Mushroom! A mushroom\u2019s glow may help spread its spores.' },
    { id: 'green', k: 'mushroom', name: 'Yellow-green light', ask: 'It grows in woods, and its light is a soft yellowish-green.',
      says: 'Mushroom! Glowing mushrooms give a yellowish-green light.' },
    { id: 'uv', k: 'jelly', name: 'Green under UV', ask: 'A protein first found in it, in 1962, glows bright green under ultraviolet light.',
      says: 'Jellyfish! Its protein glows green under ultraviolet light.' },
    { id: 'tag', k: 'jelly', name: 'A tag for cells', ask: 'Scientists fix its green protein to tiny parts of cells, to watch where they go.',
      says: 'Jellyfish! Its green protein is a tag for watching cells.' },
    { id: 'prize', k: 'jelly', name: 'A Nobel Prize, 2008', ask: 'Three scientists won a Nobel Prize in 2008 for their work with its glowing protein.',
      says: 'Jellyfish! Work with its green protein won a Nobel Prize.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'unison', q: 'What do the males of one kind of firefly in the Great Smoky Mountains do?',
      opts: ['Flash all together', 'Hum a tune at sunrise', 'Glow red'], right: 0,
      why: 'Males of one kind of firefly there flash in unison, all together.' },
    { id: 'why', q: 'Why do fireflies flash?',
      opts: ['To find a mate', 'To dry their wings', 'To keep warm'], right: 0,
      why: 'Fireflies flash to find a mate: the males flash, and the females answer.' },
    { id: 'tears', q: 'What are the glowing blooms of plankton in the East China Sea called?',
      opts: ['Blue tears', 'Red rubies', 'Green ghosts'], right: 0,
      why: 'The glowing blooms of the plankton Noctiluca there are called blue tears.' },
    { id: 'stir', q: 'When does glowing sea plankton shine most?',
      opts: ['When the water is stirred', 'At noon', 'When it snows'], right: 0,
      why: 'It shines blue especially where boats, waves or swimmers stir the water.' },
    { id: 'day', q: 'When do glowing mushrooms give off light?',
      opts: ['Day and night', 'Only at midnight', 'Only in summer'], right: 0,
      why: 'They glow 24 hours a day, though the light is easiest to see at night.' },
    { id: 'colour', q: 'What colour is the light of glowing mushrooms?',
      opts: ['Yellowish-green', 'Purple', 'Orange'], right: 0,
      why: 'Glowing mushrooms give off a yellowish-green light.' },
    { id: 'uv', q: 'What colour does the jellyfish protein glow under ultraviolet light?',
      opts: ['Bright green', 'Deep red', 'Pure white'], right: 0,
      why: 'The protein from the jellyfish Aequorea victoria glows bright green under ultraviolet light.' },
    { id: 'prize', q: 'What did three scientists win in 2008 for their work with the glowing jellyfish protein?',
      opts: ['A Nobel Prize', 'An Olympic gold medal', 'A trophy'], right: 0,
      why: 'They shared the Nobel Prize in Chemistry in 2008.' }
  ];
  GG.LIVINGLIGHT_FACTS = [
    'In Great Smoky Mountains National Park, males of one kind of firefly flash in unison, and the dimmer females answer from the forest floor in the pauses.',
    'Great Smoky Mountains National Park has 19 kinds of firefly, out of more than 2,000 kinds in the world.',
    'Fireflies flash to find a mate. A grown-up firefly lives for just three to four weeks.',
    'A glowing plankton called Noctiluca scintillans is just one cell. Its blue glow shows most where boats, waves or swimmers stir the water.',
    'Blooms of glowing plankton in the East China Sea are called blue tears, and satellites can spot them from space.',
    'Glowing mushrooms give off a yellowish-green light 24 hours a day, though it is easiest to see at night.',
    'Some glowing fungi may glow to draw night animals that help spread their spores.',
    'A protein that glows bright green under ultraviolet light was first found in the jellyfish Aequorea victoria, in 1962.',
    'Scientists fix the jellyfish\u2019s green protein to tiny parts of cells, so they can watch where those parts go.',
    'Three scientists won the Nobel Prize in Chemistry in 2008 for their work with the green protein. One of them made new colours from it, and nerve cells in a mouse brain were lit up like a kaleidoscope.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var NIGHT = '#0e1830', FOREST = '#14261c', SEA = '#0c2238', FLY = '#d8ff70', BLUE = '#4ad8ff', FUNGI = '#b8ff6a', GFP = '#5aff8a';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function hash(i, k) { var h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); }
  /* a soft glow: a bright dot with a halo */
  function glow(c, x, y, r, col, a) {
    c.globalAlpha = (a == null ? 1 : a) * 0.3; c.fillStyle = col; circ(c, x, y, r * 2.6);
    c.globalAlpha = (a == null ? 1 : a) * 0.55; circ(c, x, y, r * 1.6);
    c.globalAlpha = a == null ? 1 : a; circ(c, x, y, r);
    c.globalAlpha = 1;
  }
  /* a firefly from the side: dark body, glowing tail end */
  function firefly(c, x, y, s, on) {
    c.fillStyle = 'rgba(220,230,255,0.5)'; ell(c, x - 1 * s, y - 4 * s, 4 * s, 2.4 * s);
    c.fillStyle = '#3a2a1a'; ell(c, x, y, 6 * s, 2.6 * s);
    c.fillStyle = '#e04a3a'; circ(c, x - 6 * s, y - 0.5 * s, 2 * s);
    if (on) glow(c, x + 5 * s, y + 0.5 * s, 2.4 * s, FLY); else { c.fillStyle = '#8a8a50'; circ(c, x + 5 * s, y + 0.5 * s, 2 * s); }
  }
  /* a mushroom with a glowing cap */
  function mushroom(c, x, y, s, a) {
    c.fillStyle = '#e8f0d8'; c.fillRect(x - 2 * s, y - 14 * s, 4 * s, 14 * s);
    c.globalAlpha = 0.35 * (a == null ? 1 : a); c.fillStyle = FUNGI; ell(c, x, y - 15 * s, 18 * s, 11 * s); c.globalAlpha = 1;
    c.fillStyle = FUNGI; c.beginPath(); c.ellipse(x, y - 14 * s, 10 * s, 7 * s, 0, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, x - 3 * s, y - 18 * s, 3 * s, 1.5 * s);
  }
  /* a jellyfish: a bell with a ring of green dots, and trailing arms */
  function jelly(c, x, y, s, ph, bright) {
    c.globalAlpha = 0.5; c.fillStyle = '#cfe8ff'; c.beginPath(); c.ellipse(x, y, 16 * s, 12 * s, 0, Math.PI, 0); c.fill(); c.globalAlpha = 1;
    nib(c, 'rgba(207,232,255,0.6)', Math.max(0.8, s));
    for (var i = 0; i < 7; i++) { var tx = x - 13 * s + i * 4.4 * s; c.beginPath(); c.moveTo(tx, y); c.quadraticCurveTo(tx + Math.sin((ph || 0) + i) * 4 * s, y + 12 * s, tx, y + 24 * s); c.stroke(); }
    for (i = 0; i < 9; i++) { var a = Math.PI + i * Math.PI / 8; glow(c, x + Math.cos(a) * 14 * s, y + Math.sin(a) * 10 * s * 0.2 - 1, Math.max(0.8, 1.2 * s), GFP, bright == null ? 1 : bright); }
  }
  /* a dark tree for a night forest */
  function tree(c, x, y, h, col) {
    c.fillStyle = col || '#0a1610'; poly(c, [x - h * 0.22, y, x, y - h, x + h * 0.22, y]); c.fillRect(x - 2, y, 4, 8);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { unison: NIGHT, nineteen: NIGHT, answer: NIGHT, onecell: '#1a2a3a', stirred: '#0a1428', tears: '#0a1428', allday: '#14261c', spores: FOREST, green: FOREST, uv: '#120c2a', tag: '#101826', prize: '#1a2a4a' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (id === 'unison') {
      /* a dark forest at night, every firefly lit at the same moment */
      for (i = 0; i < 7; i++) tree(c, 24 + i * 30, 300, 120 + hash(i, 1) * 80, '#0a1610');
      for (i = 0; i < 26; i++) glow(c, 26 + hash(i, 2) * 170, 90 + hash(i, 3) * 190, 2.4, FLY);
    } else if (id === 'nineteen') {
      /* a park sign, and fireflies flashing in different patterns */
      for (i = 0; i < 5; i++) tree(c, 30 + i * 44, 300, 110, '#0a1610');
      c.fillStyle = '#7a5a34'; c.fillRect(104, 210, 6, 80); c.fillStyle = '#9a7444'; c.fillRect(62, 170, 90, 46);
      c.fillStyle = '#f4e8c8'; c.fillText('19 kinds', 107, 193);
      var cols = [FLY, '#ffe070', '#a0ff90', '#ffd0a0'];
      for (i = 0; i < 12; i++) { x = 28 + hash(i, 4) * 166; y = 76 + hash(i, 5) * 80; nib(c, cols[i % 4], 2.5); if (i % 3 === 0) glow(c, x, y, 2.4, cols[i % 4]); else if (i % 3 === 1) { c.globalAlpha = 0.6; sline(c, x - 10, y, x + 2, y); c.globalAlpha = 1; glow(c, x + 4, y, 2.2, cols[i % 4]); } else { c.globalAlpha = 0.6; sline(c, x - 8, y - 4, x - 4, y + 3); sline(c, x - 4, y + 3, x, y - 3); c.globalAlpha = 1; glow(c, x + 2, y - 4, 2.2, cols[i % 4]); } }
    } else if (id === 'answer') {
      /* males flashing above, a dimmer female answering from the forest floor */
      c.fillStyle = '#1a2a1a'; c.fillRect(18, 250, 184, 52);
      firefly(c, 60, 110, 2.4, true); firefly(c, 140, 96, 2.4, true); firefly(c, 170, 140, 2.4, true);
      firefly(c, 104, 262, 2.6, false); glow(c, 116, 263, 3, FLY, 0.55);
      nib(c, 'rgba(216,255,112,0.6)', 2); if (c.setLineDash) c.setLineDash([4, 5]);
      c.beginPath(); c.moveTo(112, 250); c.quadraticCurveTo(100, 190, 66, 124); c.stroke(); if (c.setLineDash) c.setLineDash([]);
    } else if (id === 'onecell') {
      /* through a microscope: one round cell, glowing blue at its edge */
      /* through a microscope, in the dark: one round, see-through cell with a short tail, glowing blue at its edge */
      c.fillStyle = '#0a1830'; circ(c, 110, 180, 86);
      c.globalAlpha = 0.25; c.fillStyle = BLUE; circ(c, 104, 176, 58); c.globalAlpha = 1;
      c.fillStyle = 'rgba(160,220,255,0.18)'; circ(c, 104, 176, 46);
      nib(c, 'rgba(120,220,255,0.9)', 2.5); c.beginPath(); c.arc(104, 176, 46, 0, TAU); c.stroke();
      nib(c, '#9ad8f0', 3); c.beginPath(); c.moveTo(140, 206); c.quadraticCurveTo(160, 224, 154, 246); c.stroke();
      c.fillStyle = 'rgba(200,240,255,0.55)'; circ(c, 92, 166, 9);
      nib(c, 'rgba(160,220,255,0.45)', 1.2); for (i = 0; i < 7; i++) { var a = 0.3 + i * 0.75; sline(c, 92 + Math.cos(a) * 10, 166 + Math.sin(a) * 10, 104 + Math.cos(a) * 40, 176 + Math.sin(a) * 40); }
      for (i = 0; i < 14; i++) { var b = i * TAU / 14 + 0.2; glow(c, 104 + Math.cos(b) * 42, 176 + Math.sin(b) * 42, 1.8, BLUE); }
      nib(c, '#2a2a2a', 12); c.beginPath(); c.arc(110, 180, 92, 0, TAU); c.stroke();
    } else if (id === 'stirred') {
      /* a beach at night: the breaking wave and the footprints glow blue */
      c.fillStyle = '#ffffff'; for (i = 0; i < 14; i++) circ(c, 22 + hash(i, 6) * 176, 58 + hash(i, 7) * 60, 1);
      c.fillStyle = '#1a3a5a'; c.fillRect(18, 130, 184, 90);
      c.fillStyle = '#c8b890'; c.fillRect(18, 220, 184, 82);
      nib(c, BLUE, 5); c.beginPath(); c.moveTo(18, 214); c.quadraticCurveTo(60, 196, 110, 212); c.quadraticCurveTo(160, 228, 202, 206); c.stroke();
      c.globalAlpha = 0.35; nib(c, BLUE, 14); c.beginPath(); c.moveTo(18, 214); c.quadraticCurveTo(60, 196, 110, 212); c.quadraticCurveTo(160, 228, 202, 206); c.stroke(); c.globalAlpha = 1;
      c.fillStyle = BLUE; for (i = 0; i < 5; i++) { ell(c, 60 + i * 20 + (i % 2) * 6, 232 + i * 14, 4, 7); }
    } else if (id === 'tears') {
      /* a coast at night seen from above, with patches of glowing blue in the sea, and a satellite */
      c.fillStyle = '#2a3a2a'; poly(c, [18, 54, 120, 54, 96, 150, 120, 220, 70, 302, 18, 302]);
      c.fillStyle = 'rgba(74,216,255,0.6)'; ell(c, 140, 150, 26, 12); ell(c, 120, 240, 20, 10); ell(c, 168, 210, 18, 9);
      c.fillStyle = 'rgba(74,216,255,0.25)'; ell(c, 140, 150, 40, 20); ell(c, 120, 240, 32, 16);
      c.fillStyle = '#c8c8d0'; c.fillRect(160, 74, 14, 9); c.fillStyle = '#4a6ab0'; c.fillRect(142, 76, 16, 5); c.fillRect(176, 76, 16, 5);
    } else if (id === 'allday') {
      /* half day, half night: the same mushrooms, their glow plain only in the dark */
      c.fillStyle = '#9ad4f4'; c.fillRect(18, 54, 92, 248); c.fillStyle = '#4a7a3a'; c.fillRect(18, 250, 92, 52);
      c.fillStyle = '#ffd84a'; circ(c, 50, 90, 14);
      c.fillStyle = '#0e1830'; c.fillRect(110, 54, 92, 248); c.fillStyle = '#14261c'; c.fillRect(110, 250, 92, 52);
      c.fillStyle = '#f4f0d8'; circ(c, 168, 88, 12); c.fillStyle = '#0e1830'; circ(c, 174, 84, 10);
      c.globalAlpha = 0.55; mushroom(c, 64, 262, 2.2, 0.2); c.globalAlpha = 1;
      mushroom(c, 156, 262, 2.2, 1);
    } else if (id === 'spores') {
      /* a glowing mushroom at night, a little beetle drawn to it, spores drifting away on it */
      for (i = 0; i < 4; i++) tree(c, 26 + i * 54, 250, 140, '#0a1610');
      c.fillStyle = '#20342a'; c.fillRect(18, 250, 184, 52);
      mushroom(c, 100, 270, 3, 1);
      nib(c, '#2a1e14', 2); for (i = 0; i < 3; i++) { sline(c, 120 + i * 7, 220, 116 + i * 8, 228); sline(c, 120 + i * 7, 212, 116 + i * 8, 205); }
      c.fillStyle = '#8a5a34'; ell(c, 126, 216, 13, 8); c.fillStyle = '#5a3a20'; circ(c, 112, 216, 6);
      nib(c, '#3a2a1a', 1.2); sline(c, 126, 208, 126, 224);
      nib(c, '#5a3a20', 1.5); sline(c, 108, 213, 100, 206); sline(c, 108, 219, 100, 224);
      c.fillStyle = 'rgba(240,255,200,0.85)'; for (i = 0; i < 10; i++) circ(c, 140 + i * 5 + hash(i, 8) * 6, 200 - i * 12 + hash(i, 9) * 6, 2);
    } else if (id === 'green') {
      /* a clump of glowing mushrooms on a fallen log, and a little yellow-green swatch */
      c.fillStyle = '#3a2a1a'; poly(c, [18, 270, 202, 240, 202, 270, 18, 300]);
      c.globalAlpha = 0.12; c.fillStyle = FUNGI; ell(c, 110, 230, 100, 70); c.globalAlpha = 0.18; ell(c, 110, 240, 70, 44); c.globalAlpha = 1;
      for (i = 0; i < 4; i++) tree(c, 30 + i * 52, 214, 130, '#0a1610');
      c.fillStyle = '#ffffff'; for (i = 0; i < 9; i++) circ(c, 24 + hash(i, 16) * 172, 62 + hash(i, 17) * 30, 1);
      for (i = 0; i < 5; i++) mushroom(c, 50 + i * 28, 268 - i * 5, 1.4 + hash(i, 10) * 0.8, 1);
    } else if (id === 'uv') {
      /* a jellyfish under the purple beam of an ultraviolet lamp, its ring of green glowing */
      c.fillStyle = 'rgba(150,80,255,0.25)'; poly(c, [80, 54, 140, 54, 196, 302, 24, 302]);
      c.fillStyle = '#4a3a6a'; c.fillRect(86, 54, 48, 14);
      jelly(c, 110, 190, 3.2, 0.4, 1);
    } else if (id === 'tag') {
      /* a cell, magnified: tiny parts inside marked with green, a few moving */
      c.fillStyle = '#2a3a4a'; ell(c, 110, 180, 82, 70);
      c.fillStyle = '#3a4a5a'; ell(c, 110, 180, 76, 64);
      c.fillStyle = '#4a5a7a'; circ(c, 120, 176, 22);
      for (i = 0; i < 12; i++) glow(c, 58 + hash(i, 11) * 104, 136 + hash(i, 12) * 88, 2.4, GFP);
      nib(c, 'rgba(90,255,138,0.6)', 1.5); if (c.setLineDash) c.setLineDash([3, 4]);
      c.beginPath(); c.moveTo(70, 150); c.quadraticCurveTo(80, 120, 104, 130); c.stroke(); if (c.setLineDash) c.setLineDash([]);
    } else if (id === 'prize') {
      /* a gold medal with a jellyfish on it, on a ribbon */
      c.fillStyle = '#3a6ad0'; poly(c, [80, 54, 104, 54, 120, 150, 100, 150]); c.fillStyle = '#d04a4a'; poly(c, [140, 54, 116, 54, 100, 150, 120, 150]);
      c.fillStyle = '#c8a030'; circ(c, 110, 200, 58); c.fillStyle = GOLD; circ(c, 110, 200, 50);
      c.fillStyle = '#0c2238'; circ(c, 110, 200, 36);
      jelly(c, 110, 196, 1.4, 0.2, 1);
      c.fillStyle = GOLD; c.fillText('2008', 110, 280);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows at night ---------- */
  var BG = '#0c1420';
  var IX = { firefly: 238, plankton: 284, mushroom: 330, jelly: 376 }, IY = 86;
  var WX = { firefly: 222, plankton: 310, mushroom: 222, jelly: 310 }, WY = { firefly: 140, plankton: 140, mushroom: 206, jelly: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t) {
    var f = t == null ? 0 : t, on = t != null, i, a;
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'firefly') {
      c.fillStyle = NIGHT; c.fillRect(x, y, WW, WH);
      for (i = 0; i < 4; i++) tree(c, x + 6 + i * 24, y + WH, 40 + hash(i, 13) * 16, '#0a1610');
      a = on ? (Math.floor(f * 2) % 2 === 0 ? 1 : 0.15) : 0.7;
      for (i = 0; i < 9; i++) glow(c, x + 8 + hash(i, 14) * 68, y + 8 + hash(i, 15) * 40, 1.6, FLY, a);
    } else if (k === 'plankton') {
      c.fillStyle = '#0a1428'; c.fillRect(x, y, WW, WH);
      c.fillStyle = '#1a3a5a'; c.fillRect(x, y + 20, WW, 30);
      c.fillStyle = '#7a6a4a'; c.fillRect(x, y + 50, WW, 12);
      a = on ? 0.8 + 0.2 * Math.sin(f * 3) : 0.7;
      c.globalAlpha = a * 0.35; nib(c, BLUE, 9); c.beginPath(); c.moveTo(x, y + 48); c.quadraticCurveTo(x + 30, y + 40, x + 50, y + 47); c.quadraticCurveTo(x + 70, y + 52, x + WW, y + 44); c.stroke();
      c.globalAlpha = a; nib(c, BLUE, 3); c.beginPath(); c.moveTo(x, y + 48); c.quadraticCurveTo(x + 30, y + 40, x + 50, y + 47); c.quadraticCurveTo(x + 70, y + 52, x + WW, y + 44); c.stroke(); c.globalAlpha = 1;
    } else if (k === 'mushroom') {
      c.fillStyle = FOREST; c.fillRect(x, y, WW, WH);
      c.fillStyle = '#20342a'; c.fillRect(x, y + WH - 12, WW, 12);
      a = on ? 0.75 + 0.25 * Math.sin(f * 2) : 0.8;
      mushroom(c, x + 26, y + WH - 8, 1.2, a); mushroom(c, x + 46, y + WH - 6, 0.9, a); mushroom(c, x + 62, y + WH - 9, 1.1, a);
    } else {
      c.fillStyle = SEA; c.fillRect(x, y, WW, WH);
      jelly(c, x + 42, y + 22 + (on ? Math.sin(f * 1.6) * 4 : 0), 1.3, f * 2, on ? 1 : 0.7);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-livinglight', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef2fa'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { firefly: 'a flashing insect', plankton: 'tiny, in the sea', mushroom: 'a glowing fungus', jelly: 'a glowing protein' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'mushroom' ? FOREST : k === 'firefly' ? NIGHT : SEA; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'firefly') firefly(c, x, y, 1.5, true);
    else if (k === 'plankton') { c.fillStyle = '#1a3a5a'; c.fillRect(x - 15, y, 30, 15); nib(c, BLUE, 2.5); c.beginPath(); c.moveTo(x - 15, y + 2); c.quadraticCurveTo(x, y - 4, x + 15, y + 2); c.stroke(); }
    else if (k === 'mushroom') mushroom(c, x, y + 10, 1, 1);
    else jelly(c, x, y - 2, 0.62, 0, 1);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.LivingLight = GG.dr.kit('livinglight', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'livinglight', pre: 'll', per: PER_DAY, order: order, qs: QS, facts: GG.LIVINGLIGHT_FACTS, next: 'nextCard',
    intro: 'Some living things make their own light, or carry a protein that glows: fireflies, glowing plankton, glowing mushrooms and a jellyfish.',
    q: 'Which is the card about?',
    run: 'Watch the lights\u2026', more: 'And a question about living light:',
    at: 'the living light board'
  });
  GG.tableBase(SET, { label: ['LIVING LIGHT', 'living light board'], prompt: ['Tap to look at living light', 'Tap to look at today\u2019s living light cards'], spot: [244, -1180, 300, 13, true, 2], key: 'livinglight', pre: 'll', hint: 'Near here there is a living light board. Is each card about a firefly, glowing plankton, a glowing mushroom or a jellyfish?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with fireflies. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = NIGHT; c.fillRect(-18, -46, 36, 30);
      glow(c, -8, -36, 1.6, FLY); glow(c, 6, -30, 1.6, FLY); glow(c, 10, -40, 1.4, FLY); glow(c, -2, -24, 1.4, FLY);
    }], draw: ['ll-stage', GG.dr.scene(SET, 'screen-livinglight', BG, '#eef2fa', '#f6f8fc', '#eef2fa', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
