/* Guin's Garden - v1.335: Cubit, hand, foot or pace?

   A body measures board: on the left of the card, a picture about one of
   four old measures of length that people took from their own bodies, like
   an arm from the elbow to the fingertips, the width of a hand, a foot, or
   a pace of two steps; on the right, four windows, one for each, where the
   card's one lights up in gold (an arm is laid along a rod, a horse is
   measured to its shoulders, footprints step along a ruler, a walker paces
   down a road). Each day three cards come up, one at a time, out of
   twelve, and she says which measure it is. The garden has boards for
   length, mass and volume and for millimetres to kilometres; this one is
   about where some measures of length came from. Every fact was checked
   (December 2026):
   - NIST, SI Redefinition, "Meter": early measures were based on the human
     body, the foot, the hand, the fingers, the length of an arm or a
     stride; Egypt's royal cubit, for the most important buildings, was the
     pharaoh's arm from the elbow to the end of the middle finger plus the
     span of his hand; master cubits of granite, divided into smaller
     lengths "reminiscent of centimeters and millimeters"; the pace is one
     left step plus one right step; mille passus, 1,000 paces, gave the
     English word mile, though the Roman mile was shorter than the modern
     one; the yard came not from a pace but, among other things, from the
     length of King Henry I of England's outstretched arm.
   - NIST Handbook 44, Appendix C (2025): 12 inches = 1 foot; 3 feet = 1
     yard; 1 inch = 2.54 cm exactly; 1 foot = 0.3048 m exactly; 1 hand = 4
     inches. NIST, "New Year's Eve 2022 marked retirement of the U.S.
     survey foot": 1 foot = 0.3048 metre exactly, adopted in 1959; the US
     survey foot was deemed obsolete on 1 January 2023.
   - American Museum of Natural History, OLogy, "Measuring horses": horses
     are measured from the ground to the top of the withers, in hands; one
     hand is 4 inches (10 cm), about the width of a fist; a Shire can reach
     19 hands; miniature horses can be as small as 5 hands (20 inches, 51
     cm).
   - Ordnance Survey, "An advanced guide to measuring distance": a pace is
     two steps, and pacing is better than counting steps as it makes the
     counting easier.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.bodymeasures = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,34,24,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7905;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cubit', name: 'Cubit', short: 'Cubit', secret: 'Elbow to fingertip' },
    { id: 'hand', name: 'Hand', short: 'Hand', secret: 'About a fist wide' },
    { id: 'foot', name: 'Foot', short: 'Foot', secret: 'Twelve inches' },
    { id: 'pace', name: 'Pace', short: 'Pace', secret: 'Two steps' }
  ];
  var CARDS = [
    { id: 'arm', k: 'cubit', name: 'Arm and fingers', ask: 'A length measured along the arm, from the elbow to the tip of the middle finger.',
      says: 'Cubit! The ancient Egyptians built with it.' },
    { id: 'pharaoh', k: 'cubit', name: 'The pharaoh\u2019s arm', ask: 'Egypt\u2019s royal measure was based on the pharaoh\u2019s own arm, from his elbow to the end of his middle finger.',
      says: 'Cubit! The royal one was used for the most important buildings.' },
    { id: 'granite', k: 'cubit', name: 'Rods of granite', ask: 'In ancient Egypt, master copies of this measure were made in granite and marked off into smaller lengths.',
      says: 'Cubit! Its smaller marks were a little like our centimetres.' },
    { id: 'shire', k: 'hand', name: 'A Shire at 19', ask: 'A Shire horse can stand 19 of these from the ground to its withers, the top of its shoulders.',
      says: 'Hand! Horses are still measured in hands.' },
    { id: 'fist', k: 'hand', name: 'Four inches', ask: 'A measure 4 inches long, or about 10 cm: about as wide as a fist.',
      says: 'Hand! It is the width of a hand, more or less.' },
    { id: 'mini', k: 'hand', name: 'A tiny horse', ask: 'Miniature horses can be as small as 5 of these: 20 inches, or 51 cm, tall.',
      says: 'Hand! Five times 4 inches makes 20 inches.' },
    { id: 'exact', k: 'foot', name: 'Exactly 0.3048 m', ask: 'Since 1959 this measure has been exactly 0.3048 metres long.',
      says: 'Foot! It is 12 inches, and each inch is 2.54 cm.' },
    { id: 'survey', k: 'foot', name: 'Retired in 2023', ask: 'A very slightly longer version, used to map land in the USA, was retired on 1 January 2023.',
      says: 'Foot! The old one was called the US survey foot.' },
    { id: 'yard', k: 'foot', name: 'Three make a yard', ask: 'Put three of these end to end and you have a yard, 36 inches long.',
      says: 'Foot! Each one is 12 inches.' },
    { id: 'steps', k: 'pace', name: 'Left, then right', ask: 'A step with the left leg, and then a step with the right.',
      says: 'Pace! It is two steps.' },
    { id: 'mille', k: 'pace', name: 'Mille passus', ask: 'A thousand of these, mille passus in Latin, gave the English word mile.',
      says: 'Pace! The Roman mile was a little shorter than ours.' },
    { id: 'walk', k: 'pace', name: 'Counted on a walk', ask: 'Walkers with a map count these, each two steps long, to tell how far they have walked.',
      says: 'Pace! It is easier than counting every single step.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'cubit', q: 'Which part of the arm does a cubit measure?',
      opts: ['From the elbow to the fingertips', 'From the knee to the toes', 'From the nose to the chin'], right: 0,
      why: 'A cubit goes from the elbow to the tip of the middle finger.' },
    { id: 'royal', q: 'Whose arm was Egypt\u2019s royal cubit based on?',
      opts: ['The pharaoh\u2019s', 'A child\u2019s', 'A soldier\u2019s'], right: 0,
      why: 'The royal cubit was based on the pharaoh\u2019s own arm.' },
    { id: 'hand', q: 'How long is one hand?',
      opts: ['4 inches', '1 metre', '12 inches'], right: 0,
      why: 'One hand is 4 inches, about 10 cm.' },
    { id: 'horses', q: 'What are horses still measured in?',
      opts: ['Hands', 'Cubits', 'Miles'], right: 0,
      why: 'Horses are measured in hands, from the ground to the top of the shoulders.' },
    { id: 'inches', q: 'How many inches make a foot?',
      opts: ['12', '100', '4'], right: 0,
      why: 'Twelve inches make one foot.' },
    { id: 'yard', q: 'How many feet make a yard?',
      opts: ['3', '10', '12'], right: 0,
      why: 'Three feet make one yard, and a yard is 36 inches.' },
    { id: 'mile', q: 'Where does the word mile come from?',
      opts: ['A thousand paces in Latin', 'The name of a king', 'A long river'], right: 0,
      why: 'Mille passus, a thousand paces in Latin, gave the English word mile.' },
    { id: 'count', q: 'Why do walkers count paces, not steps?',
      opts: ['It makes counting easier', 'Steps are too long', 'It is quieter for them'], right: 0,
      why: 'Each pace is two steps, so there are half as many to count.' }
  ];
  GG.BODYMEASURES_FACTS = [
    'Long ago, people measured lengths with their own bodies: the foot, the hand, the fingers, the length of an arm or a stride.',
    'A cubit is the length of an arm from the elbow to the tip of the middle finger.',
    'Ancient Egypt\u2019s royal cubit, used for the most important buildings, was the pharaoh\u2019s arm from the elbow to the middle fingertip, and the span of his hand.',
    'Master copies of the royal cubit were made of granite and marked off into smaller lengths, a little like centimetres and millimetres.',
    'Horses are measured in hands, from the ground to the withers, the top of the shoulders. One hand is 4 inches, about 10 cm, about the width of a fist.',
    'A Shire horse can stand 19 hands tall, and a miniature horse can be as small as 5 hands.',
    'Twelve inches make one foot, and three feet make one yard.',
    'Since 1959, one foot has been exactly 0.3048 metres, and one inch exactly 2.54 cm.',
    'The US survey foot, a very slightly longer foot used for mapping land, was retired on 1 January 2023.',
    'The yard did not come from the pace, but partly from the length of King Henry I of England\u2019s outstretched arm.',
    'A pace is one step with the left leg and one with the right.',
    'The Latin mille passus, a thousand paces, gave the English word mile. The Roman mile was a little shorter than ours.',
    'Walkers count paces, two steps each, to tell how far they have gone. It makes the counting easier than counting every step.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SKIN = '#e8b890', SKIN2 = '#c89070', SAND = '#ecd09a', SKY = '#cfe8f6', GRASS = '#8ac060', WOOD = '#c89a5a', INK = '#2a2218', HORSE = '#8a5a34', GRANITE = '#5a5a62';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  /* a forearm lying flat, the elbow at (x, y), the fingertips len to the right */
  function arm(c, x, y, len, band) {
    var s = len / 150;
    c.fillStyle = SKIN; GG.roundRect(c, x - 8 * s, y - 13 * s, 100 * s, 26 * s, 12 * s); c.fill();
    c.fillStyle = SKIN2; circ(c, x - 2 * s, y, 11 * s);
    c.fillStyle = SKIN; GG.roundRect(c, x + 84 * s, y - 15 * s, 34 * s, 30 * s, 10 * s); c.fill();
    for (var i = 0; i < 4; i++) { GG.roundRect(c, x + 110 * s, y - 13 * s + i * 7 * s, (i === 1 ? 40 : i === 0 || i === 2 ? 36 : 30) * s, 6 * s, 3 * s); c.fill(); }
    GG.roundRect(c, x + 96 * s, y - 22 * s, 22 * s, 7 * s, 3.5 * s); c.fill();
    if (band) { c.fillStyle = '#e0b030'; c.fillRect(x + 72 * s, y - 14 * s, 8 * s, 28 * s); }
  }
  /* a horse, standing to the right, its hooves on y; s its size */
  function horse(c, x, y, s, col) {
    c.fillStyle = col || HORSE;
    c.fillRect(x - 30 * s, y - 34 * s, 7 * s, 34 * s); c.fillRect(x - 18 * s, y - 34 * s, 7 * s, 34 * s);
    c.fillRect(x + 16 * s, y - 34 * s, 7 * s, 34 * s); c.fillRect(x + 27 * s, y - 34 * s, 7 * s, 34 * s);
    ell(c, x, y - 44 * s, 40 * s, 17 * s);
    poly(c, [x + 24 * s, y - 52 * s, x + 44 * s, y - 86 * s, x + 56 * s, y - 80 * s, x + 40 * s, y - 46 * s]);
    poly(c, [x + 44 * s, y - 88 * s, x + 66 * s, y - 70 * s, x + 62 * s, y - 64 * s, x + 42 * s, y - 74 * s]);
    poly(c, [x + 44 * s, y - 86 * s, x + 46 * s, y - 96 * s, x + 50 * s, y - 86 * s]);
    c.fillStyle = '#3a2416'; poly(c, [x + 26 * s, y - 56 * s, x + 42 * s, y - 88 * s, x + 46 * s, y - 84 * s, x + 32 * s, y - 54 * s]);
    poly(c, [x - 38 * s, y - 52 * s, x - 50 * s, y - 20 * s, x - 42 * s, y - 22 * s, x - 34 * s, y - 46 * s]);
    c.fillStyle = '#ffffff'; circ(c, x + 52 * s, y - 78 * s, 1.6 * s);
  }
  /* a measuring stick beside a horse, its bar at the withers (wy) */
  function stick(c, x, y, wy, s, reach) {
    rect(c, '#f4e6c8', x - 2.5 * s, wy - 6 * s, 5 * s, y - wy + 6 * s);
    nib(c, INK, 1); for (var k = y - 6 * s; k > wy; k -= 8 * s) sline(c, x - 2.5 * s, k, x + 1 * s, k);
    rect(c, '#e0603a', x - 2.5 * s, wy - 2 * s, reach || 26 * s, 4 * s);
  }
  /* a bare footprint, its heel at (x, y) */
  function footprint(c, x, y, s, left, col) {
    c.fillStyle = col || INK;
    c.beginPath(); c.ellipse(x, y - 14 * s, 7 * s, 15 * s, left ? -0.12 : 0.12, 0, TAU); c.fill();
    var dir = left ? 1 : -1;
    for (var i = 0; i < 5; i++) circ(c, x + dir * (-7 + i * 3.6) * s, y - 33 * s + Math.abs(i - 1) * 1.6 * s, (i === 0 ? 3.2 : 2.4 - i * 0.2) * s);
  }
  function ruler(c, x, y, w, h, n) {
    rect(c, '#f0d070', x, y, w, h);
    nib(c, INK, 1.2); for (var i = 0; i <= n; i++) sline(c, x + i * w / n, y, x + i * w / n, y + (i % 3 ? h * 0.35 : h * 0.6));
    nib(c, 'rgba(0,0,0,0.3)', 1); c.strokeRect(x, y, w, h);
  }
  function pyramid(c, x, y, s) { c.fillStyle = '#e0c080'; poly(c, [x - 50 * s, y, x, y - 46 * s, x + 50 * s, y]); c.fillStyle = '#c8a060'; poly(c, [x, y - 46 * s, x + 50 * s, y, x + 14 * s, y]); }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { arm: '#f6eee0', pharaoh: '#fbe8b0', granite: SAND, shire: SKY, fist: '#f6eee0', mini: SKY, exact: '#f6eee0', survey: SKY, yard: '#f6eee0', steps: SAND, mille: SKY, walk: '#eaf2e0' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'arm') {
      arm(c, 34, 170, 152, false);
      ruler(c, 26, 206, 168, 22, 12);
      nib(c, '#e0603a', 3); sline(c, 30, 140, 186, 140);
      c.fillStyle = '#e0603a'; poly(c, [30, 140, 40, 134, 40, 146]); poly(c, [186, 140, 176, 134, 176, 146]);
    } else if (id === 'pharaoh') {
      pyramid(c, 70, 160, 1.2); pyramid(c, 150, 160, 0.8);
      c.fillStyle = SAND; c.fillRect(18, 160, 184, 142);
      arm(c, 30, 222, 160, true);
      tag(c, 'the royal measure', 110, 286);
    } else if (id === 'granite') {
      c.fillStyle = '#d8b878'; ell(c, 110, 236, 92, 14);
      c.fillStyle = GRANITE; c.fillRect(24, 188, 172, 34);
      c.fillStyle = '#7a7a84'; c.fillRect(24, 188, 172, 8);
      c.fillStyle = 'rgba(255,255,255,0.25)'; for (i = 0; i < 30; i++) circ(c, 28 + (i * 53) % 164, 198 + (i * 17) % 22, 1);
      nib(c, '#e8e0d0', 1.6); for (i = 0; i <= 14; i++) sline(c, 24 + i * 172 / 14, 222, 24 + i * 172 / 14, i % 7 ? 214 : 206);
      tag(c, 'granite', 110, 100);
    } else if (id === 'shire') {
      c.fillStyle = GRASS; c.fillRect(18, 262, 184, 40);
      horse(c, 96, 264, 1.35);
      stick(c, 40, 264, 264 - 63 * 1.35, 1.2, 92);
      tag(c, '193 cm', 110, 86);
    } else if (id === 'fist') {
      /* a fist, seen from the front, and its width marked */
      c.fillStyle = SKIN; GG.roundRect(c, 60, 140, 100, 90, 22); c.fill();
      c.fillStyle = SKIN2; for (i = 1; i < 4; i++) { c.fillRect(60 + i * 25, 144, 2, 36); }
      c.fillStyle = SKIN; GG.roundRect(c, 50, 186, 60, 30, 14); c.fill();
      c.fillStyle = SKIN; c.fillRect(80, 228, 60, 50);
      nib(c, '#e0603a', 3); sline(c, 60, 122, 160, 122);
      c.fillStyle = '#e0603a'; poly(c, [60, 122, 70, 116, 70, 128]); poly(c, [160, 122, 150, 116, 150, 128]);
      tag(c, '4 inches', 110, 90);
    } else if (id === 'mini') {
      c.fillStyle = GRASS; c.fillRect(18, 262, 184, 40);
      horse(c, 110, 264, 0.62, '#c8a070');
      stick(c, 70, 264, 264 - 63 * 0.62, 0.9, 58);
      tag(c, '51 cm', 110, 86);
    } else if (id === 'exact') {
      ruler(c, 30, 170, 156, 40, 12);
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK;
      for (i = 3; i <= 12; i += 3) c.fillText(String(i), 30 + i * 13 - (i === 12 ? 9 : 0), 198);
      tag(c, '0.3048 m', 110, 120);
      tag(c, 'since 1959', 110, 260);
    } else if (id === 'survey') {
      c.fillStyle = GRASS; c.fillRect(18, 230, 184, 72);
      /* a surveyor's instrument on its three legs */
      nib(c, '#7a5a34', 4); sline(c, 110, 170, 80, 262); sline(c, 110, 170, 140, 262); sline(c, 110, 170, 112, 268);
      c.fillStyle = '#e0b030'; c.fillRect(96, 146, 28, 24); c.fillStyle = '#3a4450'; c.fillRect(124, 152, 16, 10); circ(c, 110, 158, 5);
      /* a pole with stripes, far off */
      for (i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#e0403a'; c.fillRect(176, 140 + i * 16, 6, 16); }
      tag(c, '1 January 2023', 110, 90);
    } else if (id === 'yard') {
      ruler(c, 22, 214, 176, 22, 36);
      footprint(c, 50, 206, 1.25, true, '#7a5a3a'); footprint(c, 110, 206, 1.25, false, '#7a5a3a'); footprint(c, 170, 206, 1.25, true, '#7a5a3a');
      tag(c, '36 inches', 110, 100);
    } else if (id === 'steps') {
      footprint(c, 80, 270, 1.4, true); footprint(c, 140, 170, 1.4, false);
      nib(c, '#e0603a', 3); c.setLineDash([6, 6]); sline(c, 40, 274, 40, 120); c.setLineDash([]);
      c.fillStyle = '#e0603a'; poly(c, [40, 112, 33, 124, 47, 124]);
      tag(c, 'left', 80, 104); tag(c, 'right', 150, 284);
    } else if (id === 'mille') {
      c.fillStyle = GRASS; c.fillRect(18, 180, 184, 122);
      c.fillStyle = '#b8b0a0'; poly(c, [90, 180, 130, 180, 200, 302, 20, 302]);
      nib(c, '#8a8478', 1.4); for (i = 0; i < 6; i++) { y = 190 + i * 18; sline(c, 110 - (y - 180) * 0.7, y, 110 + (y - 180) * 0.7, y); }
      /* a stone at the side of the road */
      c.fillStyle = '#d8d0c0'; GG.roundRect(c, 150, 150, 30, 60, 12); c.fill();
      c.fillStyle = INK; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('M', 165, 178);
      tag(c, 'mille passus', 90, 100);
    } else if (id === 'walk') {
      /* a map with a dotted way across it, and a compass */
      c.fillStyle = '#ffffff'; c.fillRect(30, 90, 160, 120);
      c.fillStyle = '#c8e0a8'; c.fillRect(30, 90, 70, 60); c.fillStyle = '#a8d0f0'; ell(c, 150, 170, 28, 16);
      nib(c, '#e0603a', 2.4); c.setLineDash([4, 5]); c.beginPath(); c.moveTo(44, 196); c.quadraticCurveTo(90, 140, 170, 110); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#e8e0d0'; circ(c, 70, 252, 26); c.fillStyle = '#e0403a'; poly(c, [70, 230, 64, 252, 76, 252]); c.fillStyle = '#3a4450'; poly(c, [70, 274, 64, 252, 76, 252]);
      footprint(c, 130, 292, 0.9, true); footprint(c, 158, 272, 0.9, false);
      tag(c, 'counting', 110, 70);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a2218';
  var IX = { cubit: 238, hand: 284, foot: 330, pace: 376 }, IY = 86;
  var WX = { cubit: 222, hand: 310, foot: 222, pace: 310 }, WY = { cubit: 140, hand: 140, foot: 206, pace: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? t : 0, i;
    if (k === 'cubit') {
      c.fillStyle = '#fbe8b0'; c.fillRect(x, y, WW, WH);
      ruler(c, x + 4, y + 40, WW - 8, 10, 7);
      arm(c, x + 10, y + 26, 64, false);
      if (lit) { var m = Math.floor((f * 3) % 8); c.fillStyle = GOLD; c.fillRect(x + 4 + m * (WW - 8) / 7 - 2, y + 50, 4, 8); }
    } else if (k === 'hand') {
      c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = GRASS; c.fillRect(x, y + 54, WW, 8);
      horse(c, x + 50, y + 56, 0.42);
      var wy = y + 56 - 0.42 * 56, top = y + 6;
      stick(c, x + 14, y + 56, lit ? top + (wy - top) * (0.5 - 0.5 * Math.cos(f * 1.6)) : wy, 0.6);
    } else if (k === 'foot') {
      c.fillStyle = '#f6eee0'; c.fillRect(x, y, WW, WH);
      ruler(c, x + 4, y + 46, WW - 8, 10, 12);
      var nshow = lit ? 1 + Math.floor(f * 1.5) % 3 : 3;
      for (i = 0; i < nshow; i++) footprint(c, x + 18 + i * 24, y + 42, 0.62, i % 2 === 0, '#7a5a3a');
    } else {
      c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = '#b8b0a0'; c.fillRect(x, y + 48, WW, 14);
      /* a walker's legs, stepping */
      var px = x + 10 + (lit ? (f * 14) % (WW - 20) : 30), sw = lit ? Math.sin(f * 6) * 0.5 : 0.35;
      nib(c, '#3a5ab0', 4); sline(c, px, y + 30, px + Math.sin(sw) * 20, y + 48); sline(c, px, y + 30, px - Math.sin(sw) * 20, y + 48);
      c.fillStyle = '#e0603a'; c.fillRect(px - 5, y + 14, 10, 17); c.fillStyle = SKIN; circ(c, px, y + 9, 5);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-bodymeasures', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f6eee0'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { cubit: 'an arm along a rod', hand: 'a horse measured', foot: 'twelve inches long', pace: 'step after step' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'hand' || k === 'pace' ? SKY : '#f6eee0'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'cubit') arm(c, x - 13, y, 24, false);
    else if (k === 'hand') { c.fillStyle = SKIN; GG.roundRect(c, x - 8, y - 8, 16, 15, 4); c.fill(); c.fillStyle = SKIN2; c.fillRect(x - 4, y - 8, 1, 6); c.fillRect(x, y - 8, 1, 6); c.fillRect(x + 4, y - 8, 1, 6); }
    else if (k === 'foot') footprint(c, x, y + 11, 0.62, true, '#7a5a3a');
    else { footprint(c, x - 5, y + 12, 0.42, true, '#3a5ab0'); footprint(c, x + 5, y + 2, 0.42, false, '#3a5ab0'); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which measure?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.BodyMeasures = GG.dr.kit('bodymeasures', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'bodymeasures', pre: 'qv', per: PER_DAY, order: order, qs: QS, facts: GG.BODYMEASURES_FACTS, next: 'nextCard',
    intro: 'Here are four old measures of length that people took from their own bodies.',
    q: 'Which measure is it?',
    run: 'Off to find out\u2026', more: 'And a question about body measures:',
    at: 'the body measures board'
  });
  GG.tableBase(SET, { label: ['CUBITS', 'body measures board'], prompt: ['Tap to look at four body measures', 'Tap to look at today\u2019s measure cards'], spot: [262, -1180, 300, 14, true, 2], key: 'bodymeasures', pre: 'qv', hint: 'Near here there is a body measures board. Is each card about a cubit, a hand, a foot or a pace?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a footprint on a ruler. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#f6eee0'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#f0d070'; c.fillRect(-16, -24, 32, 6);
      footprint(c, 0, -26, 0.5, true, '#7a5a3a');
    }], draw: ['qv-stage', GG.dr.scene(SET, 'screen-bodymeasures', BG, '#f6eee0', '#faf6f0', '#f6eee0', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
