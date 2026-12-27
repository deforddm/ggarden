/* Guin's Garden - v1.314: Arch, hoodoo, natural bridge or slot canyon?

   A red rock board: on the left of the card, a picture about one of four
   shapes that water, ice and time carve in red rock, like a park with
   over 2,000 of one of them, a spire on a freezing night or sunlight
   reaching a canyon floor only at midday; on the right, four windows onto
   red rock country, one for each shape, where the card's shape lights up
   in gold. Each day three cards come up, one at a time, out of twelve,
   and she says which shape the card is about: an arch, a hoodoo, a
   natural bridge or a slot canyon. The erosion table has a sea arch and a
   canyon, but no table tells these four apart.
   Every fact was checked (December 2026):
   - National Park Service, Arches National Park, "Arch quick facts": over
     2,000 arches in the park (some may have fallen and new ones may be
     forming); Landscape Arch has a light opening 306 feet (93.3 m)
     across. "Arch-archtypes": to count as an official arch an opening
     must be at least three feet in one direction; a natural bridge is
     told apart from other arches by standing astride a stream.
   - National Park Service, Bryce Canyon, "Hoodoos": ice and rain are the
     main forces that make them; above and below freezing on over 170
     nights a year; water expands 9% as it freezes, ice wedging the rock
     apart; slightly acidic rain dissolves the calcium carbonate that
     cements the rock; rock breaks down into walls, windows, then single
     hoodoos. "Geologic formations": the largest collection of hoodoos in
     the world, the greatest concentration on Earth in the Bryce
     Amphitheater. "Wall and narrows": erosion follows joints (cracks)
     into narrows and slot canyons; Wall Street is so narrow it gets
     direct sunlight only around midday; flash floods can come even when
     skies are clear and blue, and can knock loose boulders the size of
     cars.
   - National Park Service, Natural Bridges National Monument, "Geologic
     formations": winding streams wore away the thin rock walls between
     their bends, leaving thin natural bridges above the new streambed;
     bridges are carved by running water, arches by seeping moisture and
     frost; new bridges are thick and massive like Kachina Bridge, and
     grow more delicate, like Owachomo, probably the oldest in the park.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.redrocks = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(60,26,14,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7275;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'arch', name: 'Arch', short: 'Arch', secret: 'Opening, no stream' },
    { id: 'hoodoo', name: 'Hoodoo', short: 'Hoodoo', secret: 'A tall rock spire' },
    { id: 'bridge', name: 'Natural bridge', short: 'Bridge', secret: 'Cut by a stream' },
    { id: 'slot', name: 'Slot canyon', short: 'Slot canyon', secret: 'Deep and narrow' }
  ];
  var CARDS = [
    { id: 'many', k: 'arch', name: 'Over 2,000 in a park', ask: 'One national park in Utah has over 2,000 of them.',
      says: 'Arch! Arches National Park has over 2,000 arches.' },
    { id: 'wide', k: 'arch', name: '306 feet across', ask: 'The longest in that park, called Landscape, has an opening 306 feet (93 m) across.',
      says: 'Arch! Landscape Arch has an opening 306 feet across.' },
    { id: 'threefeet', k: 'arch', name: 'At least 3 feet', ask: 'To be counted in its park, its opening must be at least 3 feet across.',
      says: 'Arch! An arch must have an opening of at least 3 feet to be counted.' },
    { id: 'most', k: 'hoodoo', name: 'Most on Earth', ask: 'One canyon in Utah has more of these tall rock spires than anywhere else on Earth.',
      says: 'Hoodoo! Bryce Canyon has the most hoodoos on Earth.' },
    { id: 'nights', k: 'hoodoo', name: 'Freezing nights', ask: 'On over 170 nights a year, water in its cracks freezes and wedges the rock apart.',
      says: 'Hoodoo! Ice wedging on freezing nights carves the hoodoos.' },
    { id: 'stages', k: 'hoodoo', name: 'Walls, then spires', ask: 'A plateau wears into walls, then walls with windows, then a row of tall single spires.',
      says: 'Hoodoo! Walls wear into windows, and windows into hoodoos.' },
    { id: 'stream', k: 'bridge', name: 'Between two bends', ask: 'A winding stream wore through the thin rock wall between two of its bends, leaving rock above.',
      says: 'Natural bridge! Running water carves a natural bridge.' },
    { id: 'young', k: 'bridge', name: 'Thick when young', ask: 'A young one is thick and massive, like Kachina in Utah, with a stream below it.',
      says: 'Natural bridge! Young natural bridges are thick, like Kachina Bridge.' },
    { id: 'old', k: 'bridge', name: 'Thin when old', ask: 'An old one is thin and delicate, like Owachomo, probably the oldest in its park.',
      says: 'Natural bridge! Owachomo Bridge is thin and delicate with age.' },
    { id: 'midday', k: 'slot', name: 'Sun only at midday', ask: 'It is so narrow that sunlight reaches its floor only around midday.',
      says: 'Slot canyon! Slot canyons are so narrow the sun reaches the floor only at midday.' },
    { id: 'bluesky', k: 'slot', name: 'Floods in blue sky', ask: 'A flash flood can rush through it even when the sky above is clear and blue.',
      says: 'Slot canyon! Flash floods can fill a slot canyon under a blue sky.' },
    { id: 'joints', k: 'slot', name: 'Following the cracks', ask: 'It forms where water and ice follow cracks in the rock, called joints, and wear them wider and deeper.',
      says: 'Slot canyon! Slot canyons form along joints, cracks in the rock.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'bridge', q: 'What carves a natural bridge?',
      opts: ['Running water', 'Wind alone', 'Lava'], right: 0,
      why: 'Natural bridges are carved by running water, where a stream wears through a rock wall.' },
    { id: 'arches', q: 'About how many arches are in Arches National Park?',
      opts: ['Over 2,000', 'About twenty', 'Just one'], right: 0,
      why: 'Arches National Park has over 2,000 arches.' },
    { id: 'hoodoos', q: 'Where is the biggest collection of hoodoos?',
      opts: ['Bryce Canyon', 'The Sahara Desert', 'Antarctica'], right: 0,
      why: 'Bryce Canyon, in Utah, has the largest collection of hoodoos in the world.' },
    { id: 'ice', q: 'What wedges the rock of a hoodoo apart on freezing nights?',
      opts: ['Ice', 'Moss', 'Bats'], right: 0,
      why: 'Water in the cracks freezes and grows, wedging the rock apart.' },
    { id: 'midday', q: 'When does sunlight reach the floor of a narrow slot canyon?',
      opts: ['Only around midday', 'All day long', 'Never'], right: 0,
      why: 'Some slot canyons are so narrow that the sun reaches the floor only around midday.' },
    { id: 'flood', q: 'Can a slot canyon flood when the sky above is clear?',
      opts: ['Yes', 'No', 'Only at night'], right: 0,
      why: 'A flash flood from rain far away can rush through a slot canyon even under a clear blue sky.' },
    { id: 'young', q: 'What is a young natural bridge like?',
      opts: ['Thick and massive', 'Thin and delicate', 'Made of ice'], right: 0,
      why: 'Young natural bridges are thick and massive, like Kachina Bridge; old ones are thin, like Owachomo.' },
    { id: 'count', q: 'How wide must an opening be to count as an arch in Arches National Park?',
      opts: ['At least 3 feet', 'At least 300 feet', 'Any size at all'], right: 0,
      why: 'An opening must be at least 3 feet across in one direction to be counted as an arch.' }
  ];
  GG.REDROCK_FACTS = [
    'Arches National Park, in Utah, has over 2,000 arches. Some may have fallen, and new ones may be forming.',
    'Landscape Arch, the longest in Arches National Park, has an opening 306 feet (93 metres) across.',
    'To be counted as an arch in Arches National Park, an opening must be at least 3 feet across in one direction.',
    'Bryce Canyon, in Utah, has the largest collection of hoodoos in the world.',
    'On over 170 nights a year at Bryce Canyon, it goes above and below freezing. Water in the cracks grows by 9% as it freezes, wedging the rock apart.',
    'Rain at Bryce Canyon is slightly acidic, enough to dissolve the calcium carbonate that holds the rock together.',
    'Natural bridges are carved by running water: a winding stream wears through the thin rock wall between two of its bends. Arches are shaped by seeping water and frost.',
    'Young natural bridges are thick and massive, like Kachina Bridge in Utah. Over time they grow thin and delicate, like Owachomo Bridge, probably the oldest in Natural Bridges National Monument.',
    'Slot canyons form where water and ice follow cracks in the rock, called joints. Some are so narrow that sunlight reaches the floor only around midday.',
    'Flash floods can rush through slot canyons even when the sky above is clear and blue, and can knock loose boulders the size of cars.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var ROCK = '#c0582a', ROCK2 = '#9a3e1c', ROCK3 = '#e08a50', SKY = '#8ac8f0', SAND = '#e8b880', WATER = '#4a90c8';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  /* a free-standing arch: legs at x0 and x1 on the ground y, top at y-h, a band t thick */
  function arch(c, x0, x1, y, h, t, col) {
    var cx = (x0 + x1) / 2, rx = (x1 - x0) / 2;
    c.fillStyle = col || ROCK;
    c.beginPath(); c.moveTo(x0 - t, y); c.lineTo(x0 - t, y - h + rx * 0.4);
    c.ellipse(cx, y - h + rx + t * 0.2, rx + t, rx + t, 0, Math.PI, 0);
    c.lineTo(x1 + t, y); c.lineTo(x1, y); c.lineTo(x1, y - h + rx);
    c.ellipse(cx, y - h + rx + t * 0.2, rx, rx, 0, 0, Math.PI, true);
    c.lineTo(x0, y); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x1, y - (h - rx) * 0.9, t, (h - rx) * 0.9);
  }
  /* a hoodoo: a column with bumps and a pale cap */
  function hoodoo(c, x, y, h, w, col) {
    c.fillStyle = col || ROCK3;
    c.beginPath(); c.moveTo(x - w, y);
    var n = 4;
    for (var i = 1; i <= n; i++) { var yy = y - h * i / n; c.quadraticCurveTo(x - w * (i % 2 ? 0.55 : 0.95), yy + h / n / 2, x - w * 0.75, yy); }
    c.lineTo(x + w * 0.75, y - h);
    for (i = n - 1; i >= 0; i--) { yy = y - h * i / n; c.quadraticCurveTo(x + w * (i % 2 ? 0.95 : 0.55), yy - h / n / 2, x + w * (i ? 0.75 : 1), yy); }
    c.closePath(); c.fill();
    c.fillStyle = '#f0e0c0'; ell(c, x, y - h, w * 1.05, w * 0.4);
  }
  /* a sun */
  function sun(c, x, y, r) { c.fillStyle = '#ffd84a'; circ(c, x, y, r); }
  /* a person, for size */
  function person(c, x, y, h) {
    c.fillStyle = '#3a6ad0'; c.fillRect(x - h * 0.12, y - h * 0.78, h * 0.24, h * 0.42);
    c.fillStyle = '#4a3a2a'; c.fillRect(x - h * 0.11, y - h * 0.36, h * 0.09, h * 0.36); c.fillRect(x + h * 0.02, y - h * 0.36, h * 0.09, h * 0.36);
    c.fillStyle = '#f0c8a0'; circ(c, x, y - h * 0.88, h * 0.11);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { many: SKY, wide: SKY, threefeet: SKY, most: '#f4c890', nights: '#101a34', stages: SKY, stream: SKY, young: SKY, old: SKY, midday: '#5a2a14', bluesky: '#5a2a14', joints: '#c87a48' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (id === 'many') {
      /* red rock country dotted with arches, near and far */
      c.fillStyle = SAND; c.fillRect(18, 200, 184, 102);
      arch(c, 40, 70, 212, 40, 8); arch(c, 120, 150, 216, 30, 6); arch(c, 168, 188, 206, 22, 5);
      arch(c, 70, 110, 280, 70, 12); arch(c, 150, 186, 290, 52, 10);
      c.fillStyle = '#4a1e0c'; c.fillText('over 2,000', 110, 88);
    } else if (id === 'wide') {
      /* a very long, thin arch, with its opening measured */
      c.fillStyle = SAND; c.fillRect(18, 250, 184, 52);
      arch(c, 30, 190, 252, 120, 7, ROCK3);
      nib(c, GOLD, 3); sline(c, 30, 262, 190, 262); sline(c, 30, 256, 30, 268); sline(c, 190, 256, 190, 268);
      c.fillStyle = '#4a2a14'; c.fillText('306 ft', 110, 282);
    } else if (id === 'threefeet') {
      /* a small arch beside a person, its opening measured at 3 feet */
      c.fillStyle = SAND; c.fillRect(18, 250, 184, 52);
      c.fillStyle = ROCK2; c.fillRect(18, 150, 184, 100);
      c.fillStyle = SKY; c.beginPath(); c.ellipse(110, 250, 30, 44, 0, Math.PI, 0); c.fill();
      person(c, 170, 250, 58);
      nib(c, GOLD, 3); sline(c, 80, 262, 140, 262); sline(c, 80, 256, 80, 268); sline(c, 140, 256, 140, 268);
      c.fillStyle = '#4a2a14'; c.fillText('3 ft', 110, 282);
    } else if (id === 'most') {
      /* an amphitheatre crowded with spires */
      c.fillStyle = SKY; c.fillRect(18, 54, 184, 70);
      c.fillStyle = '#e8a060'; c.fillRect(18, 120, 184, 182);
      for (var r = 0; r < 3; r++) for (i = 0; i < 9 - r; i++) hoodoo(c, 28 + i * 21 + r * 10, 300 - r * 46, 70 - r * 12, 8 - r, r === 2 ? '#f0b070' : (r ? '#e89a5a' : ROCK3));
    } else if (id === 'nights') {
      /* a hoodoo on a freezing night: the Moon, and ice in a crack */
      c.fillStyle = '#f4f0d8'; circ(c, 160, 90, 18); c.fillStyle = '#101a34'; circ(c, 168, 84, 15);
      c.fillStyle = '#ffffff'; for (i = 0; i < 14; i++) { var hx = Math.sin(i * 12.9898) * 43758.5453, hy = Math.sin(i * 78.233) * 12345.6789; circ(c, 26 + (hx - Math.floor(hx)) * 170, 62 + (hy - Math.floor(hy)) * 80, 1.3); }
      c.fillStyle = '#6a4030'; c.fillRect(18, 270, 184, 32);
      hoodoo(c, 96, 272, 170, 30, '#a0603c');
      nib(c, '#101a34', 3); c.beginPath(); c.moveTo(90, 160); c.lineTo(100, 190); c.lineTo(92, 220); c.stroke();
      nib(c, '#cfefff', 3); c.beginPath(); c.moveTo(91, 166); c.lineTo(99, 190); c.lineTo(93, 214); c.stroke();
      nib(c, '#cfefff', 2); for (i = 0; i < 6; i++) { var a = i * Math.PI / 3; sline(c, 160, 220, 160 + Math.cos(a) * 12, 220 + Math.sin(a) * 12); }
    } else if (id === 'stages') {
      /* a wall, a wall with windows, and single spires, with arrows */
      c.fillStyle = SAND; c.fillRect(18, 250, 184, 52);
      c.fillStyle = ROCK3; c.fillRect(26, 150, 44, 100);
      c.fillStyle = ROCK3; c.fillRect(88, 160, 44, 90); c.fillStyle = SKY; c.beginPath(); c.ellipse(110, 210, 10, 16, 0, 0, TAU); c.fill();
      hoodoo(c, 158, 252, 84, 9); hoodoo(c, 184, 252, 66, 8);
      nib(c, GOLD, 3); sline(c, 72, 120, 84, 120); c.fillStyle = GOLD; poly(c, [84, 114, 92, 120, 84, 126]);
      nib(c, GOLD, 3); sline(c, 134, 120, 146, 120); c.fillStyle = GOLD; poly(c, [146, 114, 154, 120, 146, 126]);
    } else if (id === 'stream') {
      /* a stream bending through a rock wall, with the bridge left above */
      c.fillStyle = ROCK2; c.fillRect(18, 150, 184, 152);
      c.fillStyle = SKY; c.beginPath(); c.ellipse(110, 260, 46, 70, 0, Math.PI, 0); c.fill();
      c.fillStyle = WATER; c.fillRect(18, 262, 184, 20);
      nib(c, 'rgba(255,255,255,0.7)', 2); for (i = 0; i < 5; i++) { c.beginPath(); c.moveTo(26 + i * 38, 272); c.quadraticCurveTo(36 + i * 38, 266, 46 + i * 38, 272); c.stroke(); }
      c.fillStyle = SAND; c.fillRect(18, 282, 184, 20);
    } else if (id === 'young' || id === 'old') {
      /* a thick, massive bridge, or a thin, delicate one, over a stream */
      var th = id === 'young' ? 52 : 12, open = id === 'young' ? 40 : 66;
      c.fillStyle = SAND; c.fillRect(18, 270, 184, 32);
      c.fillStyle = WATER; c.fillRect(18, 262, 184, 12);
      arch(c, 110 - open, 110 + open, 264, open + th + 40, th, id === 'young' ? ROCK2 : ROCK3);
      c.fillStyle = '#4a1e0c'; c.fillText(id === 'young' ? 'young' : 'old', 110, 80);
    } else if (id === 'midday') {
      /* inside a slot canyon: tall curving walls, the Sun right overhead and its light on the floor */
      c.fillStyle = '#ffe9a0'; c.fillRect(100, 54, 20, 248);
      c.fillStyle = 'rgba(255,233,160,0.5)'; c.fillRect(94, 54, 32, 248);
      c.fillStyle = '#7a3a1c'; c.beginPath(); c.moveTo(18, 54); c.bezierCurveTo(90, 120, 70, 200, 96, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = '#8a4422'; c.beginPath(); c.moveTo(202, 54); c.bezierCurveTo(130, 120, 150, 200, 124, 302); c.lineTo(202, 302); c.closePath(); c.fill();
      sun(c, 110, 58, 10);
      c.fillStyle = '#fff4c0'; ell(c, 110, 294, 16, 6);
    } else if (id === 'bluesky') {
      /* a clear blue sky above a slot canyon, and a flood rushing through it */
      c.fillStyle = SKY; c.fillRect(80, 54, 60, 40);
      c.fillStyle = '#7a3a1c'; poly(c, [18, 54, 84, 54, 96, 302, 18, 302]);
      c.fillStyle = '#8a4422'; poly(c, [202, 54, 136, 54, 124, 302, 202, 302]);
      /* muddy flood water filling the floor, foaming as it rushes along */
      c.fillStyle = '#a8763e'; poly(c, [91, 226, 129, 226, 124, 302, 96, 302]);
      c.fillStyle = 'rgba(255,248,230,0.85)'; ell(c, 102, 226, 9, 4); ell(c, 118, 228, 10, 4); ell(c, 110, 222, 6, 3);
      c.fillStyle = 'rgba(255,248,230,0.6)'; for (i = 0; i < 5; i++) circ(c, 98 + i * 6, 212 - (i % 2) * 6, 2);
      nib(c, 'rgba(255,248,230,0.55)', 2); for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(97, 248 + i * 18); c.quadraticCurveTo(104, 244 + i * 18, 110, 248 + i * 18); c.quadraticCurveTo(116, 252 + i * 18, 123, 248 + i * 18); c.stroke(); }
      sun(c, 124, 66, 8);
    } else if (id === 'joints') {
      /* seen from above: a plateau crossed by cracks, one worn into a deep slot */
      nib(c, '#6a3418', 2); for (i = 0; i < 5; i++) sline(c, 30 + i * 40, 54, 20 + i * 42, 302);
      for (i = 0; i < 4; i++) sline(c, 18, 90 + i * 60, 202, 80 + i * 62);
      c.fillStyle = '#3a1a0c'; c.beginPath(); c.moveTo(100, 54); c.quadraticCurveTo(118, 140, 104, 200); c.quadraticCurveTo(94, 250, 112, 302); c.lineTo(124, 302); c.quadraticCurveTo(108, 250, 118, 200); c.quadraticCurveTo(132, 140, 112, 54); c.closePath(); c.fill();
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows onto red rock country ---------- */
  var BG = '#2a140c';
  var IX = { arch: 238, hoodoo: 284, bridge: 330, slot: 376 }, IY = 86;
  var WX = { arch: 222, hoodoo: 310, bridge: 222, slot: 310 }, WY = { arch: 140, hoodoo: 140, bridge: 206, slot: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t) {
    var f = t == null ? 0 : t;
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'slot') {
      c.fillStyle = '#ffe9a0'; c.fillRect(x + 36, y, 12, WH);
      c.fillStyle = '#7a3a1c'; poly(c, [x, y, x + 34, y, x + 30, y + WH, x, y + WH]);
      c.fillStyle = '#8a4422'; poly(c, [x + WW, y, x + 50, y, x + 54, y + WH, x + WW, y + WH]);
    } else {
      c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = SAND; c.fillRect(x, y + WH - 10, WW, 10);
      if (k === 'arch') arch(c, x + 26, x + 58, y + WH - 9, 46, 7);
      else if (k === 'hoodoo') { hoodoo(c, x + 22, y + WH - 9, 40, 7); hoodoo(c, x + 44, y + WH - 9, 50, 8); hoodoo(c, x + 66, y + WH - 9, 34, 6); }
      else {
        c.fillStyle = WATER; c.fillRect(x, y + WH - 14, WW, 6);
        if (t != null) { nib(c, 'rgba(255,255,255,0.8)', 1.5); var u = (f * 20) % 20; for (var i = -1; i < 5; i++) sline(c, x + i * 20 + u, y + WH - 11, x + i * 20 + u + 8, y + WH - 11); }
        arch(c, x + 20, x + 64, y + WH - 12, 44, 9, ROCK2);
      }
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-redrocks', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f8eee8'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { arch: 'opening, no stream', hoodoo: 'a tall rock spire', bridge: 'cut by a stream', slot: 'deep and narrow' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'slot' ? '#7a3a1c' : SKY; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'arch') { c.fillStyle = SAND; c.fillRect(x - 15, y + 9, 30, 6); arch(c, x - 7, x + 7, y + 10, 18, 4); }
    else if (k === 'hoodoo') { c.fillStyle = SAND; c.fillRect(x - 15, y + 9, 30, 6); hoodoo(c, x - 4, y + 10, 18, 4); hoodoo(c, x + 6, y + 10, 13, 3); }
    else if (k === 'bridge') { c.fillStyle = WATER; c.fillRect(x - 15, y + 7, 30, 8); arch(c, x - 8, x + 8, y + 8, 18, 5, ROCK2); }
    else { c.fillStyle = '#ffe9a0'; c.fillRect(x - 3, y - 15, 6, 30); c.fillStyle = '#8a4422'; poly(c, [x + 15, y - 15, x + 4, y - 15, x + 6, y + 15, x + 15, y + 15]); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.RedRocks = GG.dr.kit('redrocks', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'redrocks', pre: 'rw', per: PER_DAY, order: order, qs: QS, facts: GG.REDROCK_FACTS, next: 'nextCard',
    intro: 'Water, ice and time carve red rock into wonderful shapes: arches with an opening, tall spires called hoodoos, natural bridges cut by streams, and slot canyons, deep and narrow.',
    q: 'Which shape is the card about?',
    run: 'Watch the red rocks\u2026', more: 'And a question about red rock shapes:',
    at: 'the red rock board'
  });
  GG.tableBase(SET, { label: ['RED ROCK', 'red rock board'], prompt: ['Tap to look at shapes in red rock', 'Tap to look at today\u2019s red rock cards'], spot: [241, 1180, -300, 13, true, 2], key: 'redrocks', pre: 'rw', hint: 'Near here there is a red rock board. Is each card about an arch, a hoodoo, a natural bridge or a slot canyon?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little red rock board on a stand, with an arch. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SKY; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = SAND; c.fillRect(-18, -20, 36, 4);
      arch(c, -8, 8, -19, 22, 4);
    }], draw: ['rw-stage', GG.dr.scene(SET, 'screen-redrocks', BG, '#f8eee8', '#faf4f0', '#f8eee8', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
