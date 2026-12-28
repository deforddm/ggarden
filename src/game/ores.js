/* Guin's Garden - v1.378: Hematite, bauxite, malachite or cassiterite?

   A board of four ores, the rocks and minerals that metals are got from:
   on the left of the card, a picture about one of them: hematite (the
   most important ore of iron; it always leaves a reddish streak; one of
   the commonest minerals on Mars; used as red paint for at least 40,000
   years), bauxite (the main ore of aluminium; a rock that forms in warm,
   wet places, where rain washes much of the rest away; some has tiny round
   grains; making the metal takes a huge amount of electricity), malachite
   (bright green with bands of greens; one of the first ores used for
   copper; made into gems, carvings and paint) or cassiterite (the most
   important source of tin; heavy and hard, so it collects in stream beds
   as stream tin; rare clear crystals sparkle almost like a diamond); on
   the right, four little windows, where the card's one lights up in gold
   and comes to life. Each day three cards come up, one at a time, out of
   twelve, and she says which it is. The rock boards have kinds of rock,
   hardness, lustre and streak, gems, meteorites and the commonest
   minerals in rocks, but none on ores; and the alloys board, just before,
   is made from the metals that come from them.
   Checked (December 2026):
   - Geology.com, hematite: the most important ore of iron; black,
     steel-grey or silver, or red to brown, but its streak is always red
     to reddish brown; the name from the Greek haimatitis, for the colour
     of its powder; used as a pigment for at least 40,000 years, in cave
     paintings too; one of the most abundant minerals in the rocks and
     soils of Mars, and part of why Mars looks red; in 2004 a NASA rover
     found tiny iron-oxide spheres there, nicknamed blueberries.
   - Geology.com, bauxite: the primary ore of aluminium, the source of
     almost all the aluminium ever made; a rock, not a mineral; forms in
     wet tropical or subtropical places, where the soil is leached and rain
     washes much of the rest away; usually white or grey, stained yellow,
     orange, red, pink or brown by iron; Mohs hardness 1 to 3; some has
     tiny round grains called pisolites; Australia, China, Brazil, India
     and Guinea are among the top producers; making aluminium takes a huge
     amount of electricity, so smelters are often where power is cheap.
   - Geology.com, malachite: one of the first ores used to make copper
     metal, less important as a copper ore today; bright green, with
     agate-like banding in shades of green; used for thousands of years as
     a gemstone, for carvings and as a pigment; a green streak; Mohs
     hardness 3.5 to 4.
   - Geology.com, cassiterite: the most important source of tin; reddish
     brown, brown or black; specific gravity 6.8 to 7.1, very heavy for a
     mineral; its hardness and weight let it collect in stream valleys and
     along shores, as stream tin; hardness 6 to 7; rare gem crystals can
     have a fire that rivals a diamond's, cut mostly for collectors and
     museums.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.ores = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(58,42,38,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9195;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'hem', name: 'Hematite', short: 'Hematite', secret: 'Iron ore' },
    { id: 'bau', name: 'Bauxite', short: 'Bauxite', secret: 'Aluminium ore' },
    { id: 'mal', name: 'Malachite', short: 'Malachite', secret: 'Copper ore' },
    { id: 'cas', name: 'Cassiterite', short: 'Cassiterite', secret: 'Tin ore' }
  ];
  var CARDS = [
    { id: 'redstreak', k: 'hem', name: 'Red streak', ask: 'Even when it looks silver or black, it always leaves a reddish streak.',
      says: 'Hematite! Its name comes from an old Greek word for a deep red, the colour of its powder.' },
    { id: 'redplanet', k: 'hem', name: 'Red planet', ask: 'It is one of the commonest minerals on the surface of Mars, and helps make Mars look red.',
      says: 'Hematite! In 2004 a rover on Mars found tiny round balls of iron oxide, nicknamed blueberries.' },
    { id: 'cavepaint', k: 'hem', name: 'Cave paint', ask: 'People have used its red powder as paint for at least 40,000 years, in caves too.',
      says: 'Hematite! It is also the most important ore of iron.' },
    { id: 'rainy', k: 'bau', name: 'Rainy and warm', ask: 'It forms in warm, wet places, where rain washes much of the soil away and leaves aluminium behind.',
      says: 'Bauxite! It is a rock, not a single mineral.' },
    { id: 'pebbly', k: 'bau', name: 'Pebbly grains', ask: 'Some of it is full of tiny round grains, called pisolites, which make it look bumpy.',
      says: 'Bauxite! It is soft, only 1 to 3 on the scale of hardness.' },
    { id: 'power', k: 'bau', name: 'Lots of electricity', ask: 'Making metal from it takes a huge amount of electricity, so the works are often built where power is cheap.',
      says: 'Bauxite! Nearly all the aluminium ever made came from it.' },
    { id: 'swirls', k: 'mal', name: 'Green swirls', ask: 'A bright green mineral with bands of different greens, like swirly stripes.',
      says: 'Malachite! It leaves a green streak too.' },
    { id: 'early', k: 'mal', name: 'An early ore', ask: 'It was one of the first ores people used to make copper.',
      says: 'Malachite! Today it is less used for copper than it was.' },
    { id: 'carvings', k: 'mal', name: 'Green carvings', ask: 'For thousands of years, people have made it into gems, carvings and green paint.',
      says: 'Malachite! It is fairly soft, 3.5 to 4 on the scale of hardness.' },
    { id: 'streamtin', k: 'cas', name: 'Stream tin', ask: 'It is so heavy and hard that it collects in the beds of streams, where miners call it stream tin.',
      says: 'Cassiterite! Most of the world\u2019s tin comes from it.' },
    { id: 'heavy', k: 'cas', name: 'Very heavy', ask: 'A lump of it is about seven times as heavy as the same amount of water.',
      says: 'Cassiterite! It is reddish brown, brown or black.' },
    { id: 'sparkle', k: 'cas', name: 'Diamond sparkle', ask: 'Its rare clear crystals can sparkle with colours, almost as much as a diamond.',
      says: 'Cassiterite! Most of these gems are cut for collectors and museums.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'ironq', q: 'Which metal comes from hematite?',
      opts: ['Iron', 'Gold', 'Tin'], right: 0,
      why: 'Hematite is the most important ore of iron.' },
    { id: 'aluq', q: 'Which metal comes from bauxite?',
      opts: ['Aluminium', 'Copper', 'Silver'], right: 0,
      why: 'Nearly all the aluminium ever made came from bauxite.' },
    { id: 'greenq', q: 'What colour is malachite?',
      opts: ['Green', 'Purple', 'White'], right: 0,
      why: 'Malachite is bright green, with bands of different greens.' },
    { id: 'tinq', q: 'Which metal comes from cassiterite?',
      opts: ['Tin', 'Iron', 'Aluminium'], right: 0,
      why: 'Most of the world\u2019s tin comes from cassiterite.' },
    { id: 'streakq', q: 'What colour streak does hematite leave?',
      opts: ['Reddish', 'Blue', 'Green'], right: 0,
      why: 'Even silver or black hematite leaves a reddish streak.' },
    { id: 'marsq', q: 'Which planet looks red partly because of hematite?',
      opts: ['Mars', 'Venus', 'Jupiter'], right: 0,
      why: 'Hematite is one of the commonest minerals on the surface of Mars.' },
    { id: 'formq', q: 'Where does bauxite form?',
      opts: ['In warm, wet places', 'Under ice sheets', 'At the bottom of the sea'], right: 0,
      why: 'Bauxite forms in warm, wet places, where rain washes much of the soil away.' },
    { id: 'bedq', q: 'Why does cassiterite collect in stream beds?',
      opts: ['It is heavy and hard', 'It floats', 'It is magnetic'], right: 0,
      why: 'Cassiterite is heavy and hard, so streams drop it in their beds.' }
  ];
  GG.ORES_FACTS = [
    'An ore is a rock or mineral that a metal can be got from. Hematite, bauxite, malachite and cassiterite are four of them.',
    'Hematite is the most important ore of iron.',
    'Hematite can look black, steel-grey, silver, red or brown, but it always leaves a reddish streak.',
    'The name hematite comes from an old Greek word for a deep red, the colour of its powder.',
    'People have used hematite as red paint for at least 40,000 years, in cave paintings too.',
    'Hematite is one of the commonest minerals on the surface of Mars, which helps make Mars look red.',
    'Bauxite is the main ore of aluminium, and nearly all the aluminium ever made came from it.',
    'Bauxite is a rock, not a single mineral. It forms in warm, wet places, where rain washes much of the soil away and leaves aluminium behind.',
    'Bauxite is usually white or grey, but iron can stain it yellow, orange, red, pink or brown.',
    'Making aluminium from bauxite takes a huge amount of electricity.',
    'Malachite is a bright green mineral, with bands of different greens.',
    'Malachite was one of the first ores people used to make copper.',
    'Malachite has been made into gems, carvings and green paint for thousands of years.',
    'Cassiterite is the most important ore of tin. It is reddish brown, brown or black.',
    'Cassiterite is so heavy and hard that it collects in stream beds and on beaches, where it is called stream tin.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#3a2a26';
  var HM = '#4a4a52', HM_R = '#b03a2a', BX = '#c8784a', BX_L = '#e8b890', MG = '#2a9a5a', MG_D = '#14663a', MG_L = '#6ad09a', CS = '#5a3a2a', CS_D = '#2e1e16';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function word(c, txt, x, y, col, size) {
    c.font = '800 ' + (size || 16) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  /* a lump of rock: a rounded many-sided blob, s big */
  function lump(c, x, y, s, col, seed) {
    c.fillStyle = col; c.beginPath();
    for (var i = 0; i < 9; i++) { var a = i / 9 * TAU, r = s * (0.82 + 0.18 * Math.sin(i * 2.3 + (seed || 0))); if (i) c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.72); else c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.72); }
    c.closePath(); c.fill();
  }
  /* a slab of malachite with curved bands of green, shifted by p (0 to 1) */
  function bands(c, x, y, rx, ry, p) {
    c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.clip();
    c.fillStyle = MG_D; c.fillRect(x - rx, y - ry, rx * 2, ry * 2);
    for (var i = 9; i >= 0; i--) { var f = (i + (p || 0)) / 9; c.fillStyle = i % 2 ? MG : (i % 3 ? MG_L : MG_D); ell(c, x - rx * 0.35, y + ry * 0.2, rx * 1.4 * f, ry * 1.2 * f, -0.3); }
    c.restore();
  }
  /* a dark cassiterite crystal, s big */
  function tinCrystal(c, x, y, s) {
    poly(c, [x - 10 * s, y, x - 10 * s, y - 14 * s, x, y - 22 * s, x + 10 * s, y - 14 * s, x + 10 * s, y], CS);
    poly(c, [x, y - 22 * s, x + 10 * s, y - 14 * s, x + 10 * s, y, x, y + 4 * s], CS_D);
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x - 7 * s, y - 13 * s, 2 * s, 10 * s);
  }
  function mars(c, x, y, r) {
    c.fillStyle = '#c8583a'; circ(c, x, y, r);
    c.fillStyle = '#a8402a'; ell(c, x - r * 0.3, y - r * 0.1, r * 0.35, r * 0.18, 0.3); ell(c, x + r * 0.35, y + r * 0.35, r * 0.25, r * 0.12, -0.2);
    c.fillStyle = '#f4f0ea'; ell(c, x, y - r * 0.86, r * 0.3, r * 0.1);
    c.fillStyle = 'rgba(255,255,255,0.18)'; circ(c, x - r * 0.35, y - r * 0.35, r * 0.35);
  }
  function sparkle(c, x, y, r, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + r * 0.25, y - r * 0.25); c.lineTo(x + r, y); c.lineTo(x + r * 0.25, y + r * 0.25); c.lineTo(x, y + r); c.lineTo(x - r * 0.25, y + r * 0.25); c.lineTo(x - r, y); c.lineTo(x - r * 0.25, y - r * 0.25); c.closePath(); c.fill();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#f2ece6', '#e6ddd4');
    if (id === 'redstreak') {
      /* a silvery-black lump beside a white tile with a red streak on it */
      c.fillStyle = '#fbf8f2'; c.fillRect(34, 170, 152, 80); nib(c, '#d8cfc4', 2); c.strokeRect(34, 170, 152, 80);
      nib(c, HM_R, 12); sline(c, 56, 214, 160, 206);
      lump(c, 84, 116, 40, HM, 1); c.fillStyle = 'rgba(255,255,255,0.4)'; ell(c, 70, 104, 12, 6, -0.4);
      tag(c, 'red streak', 110, 282);
    } else if (id === 'redplanet') {
      c.fillStyle = '#1a1a2e'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#ffffff'; for (i = 0; i < 18; i++) circ(c, 26 + (i * 53) % 170, 62 + (i * 37) % 200, 1 + (i % 2));
      mars(c, 110, 160, 74);
      tag(c, 'red planet', 110, 282);
    } else if (id === 'cavepaint') {
      /* two deer and rows of dots painted in red-brown on a cave wall */
      backdrop(c, 18, 54, 184, 248, '#c8a47a', '#9a7a56');
      c.fillStyle = 'rgba(176,80,46,0.9)';
      var deer = function (x, y, s) {
        ell(c, x, y, 30 * s, 13 * s);
        c.fillRect(x - 22 * s, y + 6 * s, 5 * s, 26 * s); c.fillRect(x - 10 * s, y + 8 * s, 5 * s, 26 * s); c.fillRect(x + 8 * s, y + 8 * s, 5 * s, 26 * s); c.fillRect(x + 20 * s, y + 6 * s, 5 * s, 26 * s);
        c.beginPath(); c.moveTo(x + 24 * s, y - 6 * s); c.lineTo(x + 38 * s, y - 30 * s); c.lineTo(x + 46 * s, y - 26 * s); c.lineTo(x + 34 * s, y - 2 * s); c.closePath(); c.fill();
        ell(c, x + 44 * s, y - 32 * s, 8 * s, 5 * s, -0.4);
        nib(c, 'rgba(176,80,46,0.9)', 2.4 * s); c.beginPath(); c.moveTo(x + 40 * s, y - 38 * s); c.lineTo(x + 36 * s, y - 54 * s); c.moveTo(x + 37 * s, y - 48 * s); c.lineTo(x + 30 * s, y - 54 * s); c.moveTo(x + 46 * s, y - 38 * s); c.lineTo(x + 50 * s, y - 54 * s); c.moveTo(x + 49 * s, y - 48 * s); c.lineTo(x + 56 * s, y - 54 * s); c.stroke();
      };
      deer(72, 140, 0.8); deer(122, 214, 1);
      c.fillStyle = 'rgba(176,80,46,0.9)'; for (i = 0; i < 7; i++) { circ(c, 132 + (i % 4) * 12, 92 + Math.floor(i / 4) * 12, 3.4); }
      tag(c, 'cave paint', 110, 282);
    } else if (id === 'rainy') {
      /* rain over warm green hills, with red-brown earth showing */
      backdrop(c, 18, 54, 184, 248, '#9ab0c0', '#d8e4ea');
      c.fillStyle = '#7a8a98'; ell(c, 70, 84, 46, 18); ell(c, 130, 80, 50, 20); ell(c, 172, 92, 34, 14);
      nib(c, '#5a8ab8', 2); for (i = 0; i < 16; i++) { var rx = 28 + (i * 23) % 170, ry = 110 + (i * 17) % 50; sline(c, rx, ry, rx - 4, ry + 12); }
      c.fillStyle = BX; c.beginPath(); c.moveTo(18, 304); c.lineTo(18, 210); c.quadraticCurveTo(80, 170, 130, 214); c.quadraticCurveTo(170, 190, 202, 206); c.lineTo(202, 304); c.closePath(); c.fill();
      c.fillStyle = '#4a9a4a'; c.beginPath(); c.moveTo(18, 214); c.quadraticCurveTo(80, 174, 130, 218); c.quadraticCurveTo(170, 194, 202, 210); c.lineTo(202, 222); c.quadraticCurveTo(170, 206, 130, 230); c.quadraticCurveTo(80, 188, 18, 228); c.closePath(); c.fill();
      for (i = 0; i < 4; i++) { var tx = 40 + i * 46; c.fillStyle = '#6a4a2a'; c.fillRect(tx - 2, 196 - (i % 2) * 14, 4, 18); c.fillStyle = '#2e8a3e'; ell(c, tx, 190 - (i % 2) * 14, 12, 9); }
      tag(c, 'rainy and warm', 110, 282);
    } else if (id === 'pebbly') {
      lump(c, 110, 170, 74, BX, 2);
      for (i = 0; i < 26; i++) { var px = 60 + (i * 41) % 102, py = 138 + (i * 29) % 66, pr = 4 + (i % 3) * 2; c.fillStyle = i % 2 ? '#a85a34' : BX_L; circ(c, px, py, pr); c.fillStyle = 'rgba(255,255,255,0.3)'; circ(c, px - pr * 0.3, py - pr * 0.3, pr * 0.3); }
      tag(c, 'pebbly grains', 110, 282);
    } else if (id === 'power') {
      /* a dam, and power lines on a pylon running to a big works with a sign for electricity */
      backdrop(c, 18, 54, 184, 248, '#cfe2f0', '#eef4f8');
      c.fillStyle = '#7a8a98'; c.beginPath(); c.moveTo(18, 140); c.lineTo(70, 140); c.lineTo(78, 240); c.lineTo(18, 240); c.closePath(); c.fill();
      c.fillStyle = '#6aa8d8'; c.fillRect(18, 120, 50, 22);
      c.fillStyle = '#8ab8e0'; c.fillRect(72, 200, 8, 40);
      nib(c, '#5a6470', 3); c.beginPath(); c.moveTo(100, 236); c.lineTo(108, 118); c.lineTo(116, 236); c.moveTo(98, 136); c.lineTo(118, 136); c.moveTo(102, 170); c.lineTo(114, 170); c.stroke();
      nib(c, '#5a6470', 1.4); c.beginPath(); c.moveTo(60, 142); c.quadraticCurveTo(84, 150, 98, 136); c.moveTo(118, 136); c.quadraticCurveTo(140, 150, 150, 170); c.stroke();
      c.fillStyle = '#9aa4ae'; c.fillRect(128, 170, 70, 70); c.fillStyle = '#7a848e'; c.fillRect(128, 170, 70, 10);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.moveTo(166, 186); c.lineTo(152, 210); c.lineTo(162, 210); c.lineTo(156, 232); c.lineTo(174, 202); c.lineTo(164, 202); c.lineTo(170, 186); c.closePath(); c.fill();
      c.fillStyle = '#8a9a6a'; c.fillRect(18, 240, 184, 64);
      tag(c, 'lots of electricity', 110, 282);
    } else if (id === 'swirls') {
      bands(c, 110, 170, 82, 70, 0);
      nib(c, MG_D, 3); c.beginPath(); c.ellipse(110, 170, 82, 70, 0, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, 76, 130, 18, 8, -0.4);
      tag(c, 'green swirls', 110, 282);
    } else if (id === 'early') {
      /* a green lump of malachite beside a little copper bowl */
      bands(c, 70, 160, 44, 34, 0.2);
      c.fillStyle = '#c86a3a'; c.beginPath(); c.moveTo(118, 196); c.quadraticCurveTo(122, 244, 158, 244); c.quadraticCurveTo(194, 244, 198, 196); c.closePath(); c.fill();
      c.fillStyle = '#e08a5a'; ell(c, 158, 196, 40, 9);
      c.fillStyle = '#a8502a'; ell(c, 158, 197, 32, 6);
      c.fillStyle = 'rgba(255,255,255,0.4)'; ell(c, 136, 214, 4, 12, 0.3);
      tag(c, 'an early ore', 110, 282);
    } else if (id === 'carvings') {
      /* a green carved egg, a string of beads and a brush of green paint */
      bands(c, 70, 170, 34, 46, 0.4);
      for (i = 0; i < 9; i++) { var ba = Math.PI * 0.15 + i / 8 * Math.PI * 0.7; bands(c, 150 + Math.cos(ba) * 34, 110 + Math.sin(ba) * 34, 7, 7, i * 0.3); }
      nib(c, '#a07040', 5); sline(c, 120, 250, 178, 196);
      c.fillStyle = '#c8c0b0'; c.fillRect(170, 192, 10, 10);
      c.fillStyle = MG; ell(c, 184, 188, 8, 5, -0.8);
      c.fillStyle = MG; ell(c, 130, 236, 18, 6, -0.3);
      tag(c, 'green carvings', 110, 282);
    } else if (id === 'streamtin') {
      /* a stream, with pale pebbles and dark heavy grains in its bed, and a pan */
      c.fillStyle = '#8ab060'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#7ab8e0'; c.beginPath(); c.moveTo(70, 54); c.quadraticCurveTo(40, 160, 90, 304); c.lineTo(170, 304); c.quadraticCurveTo(120, 160, 150, 54); c.closePath(); c.fill();
      c.fillStyle = '#d8c8a8'; for (i = 0; i < 14; i++) ell(c, 84 + (i * 19) % 60 + (i > 7 ? 6 : 0), 90 + i * 13, 5, 3.4);
      c.fillStyle = CS_D; for (i = 0; i < 22; i++) circ(c, 96 + (i * 13) % 44, 200 + (i * 7) % 60, 2.2);
      nib(c, 'rgba(255,255,255,0.7)', 2); for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(96 + i * 8, 120 + i * 30); c.quadraticCurveTo(104 + i * 8, 116 + i * 30, 112 + i * 8, 120 + i * 30); c.stroke(); }
      c.fillStyle = '#8a8e94'; ell(c, 172, 254, 24, 9); c.fillStyle = '#6a6e74'; ell(c, 172, 252, 18, 6);
      c.fillStyle = CS_D; for (i = 0; i < 6; i++) circ(c, 164 + i * 3, 252 + (i % 2), 1.6);
      tag(c, 'stream tin', 110, 282);
    } else if (id === 'heavy') {
      /* a balance: one dark cube on one side, seven cubes of water on the other */
      nib(c, '#8a6a4a', 4); sline(c, 110, 250, 110, 112); sline(c, 40, 112, 180, 112);
      c.fillStyle = '#8a6a4a'; c.fillRect(84, 248, 52, 8); circ(c, 110, 112, 5);
      nib(c, '#8a6a4a', 2); sline(c, 46, 112, 36, 168); sline(c, 46, 112, 76, 168); sline(c, 174, 112, 144, 168); sline(c, 174, 112, 184, 168);
      c.fillStyle = '#b89a6a'; c.fillRect(28, 166, 56, 5); c.fillRect(136, 166, 56, 5);
      c.fillStyle = CS; c.fillRect(48, 150, 16, 16); c.fillStyle = CS_D; c.fillRect(56, 150, 8, 16);
      c.fillStyle = 'rgba(110,170,230,0.85)';
      for (i = 0; i < 7; i++) { var wx = 138 + (i % 3) * 17, wy = 150 - Math.floor(i / 3) * 17; if (i === 6) wx = 155; c.fillRect(wx, wy, 16, 16); }
      word(c, '1', 56, 196, INK, 20); word(c, '7', 164, 196, INK, 20);
      tag(c, 'very heavy', 110, 282);
    } else if (id === 'sparkle') {
      c.fillStyle = '#2a2230'; c.fillRect(18, 54, 184, 248);
      /* a cut gem, dark brown, with rainbow sparkles */
      poly(c, [70, 150, 150, 150, 168, 170, 110, 240, 52, 170], '#7a4a30');
      poly(c, [70, 150, 150, 150, 136, 170, 84, 170], '#a8704a');
      poly(c, [84, 170, 136, 170, 110, 240], '#5a3422');
      nib(c, 'rgba(255,255,255,0.4)', 1.4); c.beginPath(); c.moveTo(52, 170); c.lineTo(168, 170); c.moveTo(84, 170); c.lineTo(110, 240); c.lineTo(136, 170); c.stroke();
      var cols = ['#ff6a6a', '#ffd84a', '#6ae06a', '#6ab0ff', '#d08aff'];
      for (i = 0; i < 6; i++) sparkle(c, 56 + (i * 37) % 110, 96 + (i * 23) % 50 + (i > 3 ? 120 : 0), 6 + (i % 3) * 2, cols[i % 5]);
      tag(c, 'diamond sparkle', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3a2a26';
  var IX = { hem: 238, bau: 284, mal: 330, cas: 376 }, IY = 86;
  var WX = { hem: 222, bau: 310, mal: 222, cas: 310 }, WY = { hem: 140, bau: 140, mal: 206, cas: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far the red streak has been drawn across the tile, 0 to 1 */
  function streak(t) { return ease(clamp(beat(t) / 0.7, 0, 1)); }
  /* how far the rain has fallen, 0 to 1, again and again */
  function rain(t) { return (beat(t) * 2) % 1; }
  /* how far the green bands have moved, 0 to 1 */
  function swirl(t) { return beat(t); }
  /* how far the dark grains have sunk to the bottom of the water, 0 to 1 */
  function sink(t) { return ease(clamp(beat(t) / 0.8, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#f2ece6', '#e6ddd4');
    var i;
    if (k === 'hem') {
      c.fillStyle = '#fbf8f2'; c.fillRect(x + 8, y + 30, 68, 26);
      var sp = lit ? streak(t) : 0.7;
      nib(c, HM_R, 6); sline(c, x + 16, y + 44, x + 16 + sp * 50, y + 42);
      lump(c, x + 20 + sp * 50, y + 30, 12, HM, 1);
    } else if (k === 'bau') {
      c.fillStyle = BX; c.fillRect(x, y + 42, WW, 20);
      c.fillStyle = '#4a9a4a'; c.fillRect(x, y + 40, WW, 5);
      c.fillStyle = '#7a8a98'; ell(c, x + 30, y + 8, 22, 9); ell(c, x + 58, y + 6, 22, 9);
      nib(c, '#5a8ab8', 2);
      var rp = lit ? rain(t) : 0.4;
      for (i = 0; i < 7; i++) { var ry = y + 14 + ((rp + i * 0.37) % 1) * 24; sline(c, x + 10 + i * 11, ry, x + 8 + i * 11, ry + 6); }
    } else if (k === 'mal') {
      bands(c, x + 42, y + 32, 34, 26, lit ? swirl(t) : 0);
    } else {
      c.fillStyle = '#7ab8e0'; c.fillRect(x, y + 8, WW, 54);
      c.fillStyle = '#c8b898'; c.fillRect(x, y + 54, WW, 8);
      var kp = lit ? sink(t) : 1;
      c.fillStyle = '#e8dcc4'; for (i = 0; i < 4; i++) ell(c, x + 10 + ((i * 20 + (lit ? beat(t) * 60 : 0)) % 80), y + 22 + i * 6, 4, 2.6);
      c.fillStyle = CS_D; for (i = 0; i < 6; i++) circ(c, x + 18 + i * 9, y + 16 + kp * (38 - (i % 2) * 2), 2.4);
    }
    c.restore();
  }
  var SAY = { hem: 'a red streak drawn', bau: 'rain on warm hills', mal: 'green bands swirling', cas: 'heavy grains sinking' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-ores', BG, 0.6, function (e2) {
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

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.fillStyle = '#f2ece6'; circ(c, x, y, 15);
    c.lineCap = 'round';
    if (k === 'hem') { lump(c, x - 3, y - 3, 7, HM, 1); nib(c, HM_R, 3); sline(c, x - 8, y + 8, x + 9, y + 6); }
    else if (k === 'bau') { lump(c, x, y, 10, BX, 2); c.fillStyle = BX_L; circ(c, x - 4, y - 2, 2); circ(c, x + 3, y + 2, 2.4); circ(c, x + 2, y - 4, 1.6); }
    else if (k === 'mal') bands(c, x, y, 11, 9, 0);
    else tinCrystal(c, x, y + 8, 0.6);
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which ore is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Ores = GG.dr.kit('ores', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.streak = streak; SET.rain = rain; SET.swirl = swirl; SET.sink = sink;
  GG.pickTable(SET, {
    key: 'ores', pre: 'ug', per: PER_DAY, order: order, qs: QS, facts: GG.ORES_FACTS, next: 'nextCard',
    intro: 'Here are four ores: the rocks and minerals that metals come from.',
    q: 'Which is it?',
    run: 'Off to find out\u2026', more: 'And a question about ores:',
    at: 'the hematite or bauxite board'
  });
  GG.tableBase(SET, { label: ['HEMATITE OR BAUXITE', 'hematite or bauxite board'], prompt: ['Tap to look at where metals come from', 'Tap to look at today\u2019s hematite or bauxite cards'], spot: [305, 300, -1180, 14, true, 2], key: 'ores', pre: 'ug', hint: 'Near here there is a hematite or bauxite board. Is each card about hematite, bauxite, malachite or cassiterite?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold lump of ore on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#3a2a26'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.moveTo(-11, -22); c.lineTo(-12, -32); c.lineTo(-4, -42); c.lineTo(7, -40); c.lineTo(12, -30); c.lineTo(9, -22); c.closePath(); c.fill();
      c.fillStyle = '#e8b820'; c.beginPath(); c.moveTo(-4, -42); c.lineTo(7, -40); c.lineTo(12, -30); c.lineTo(2, -32); c.closePath(); c.fill();
    }], draw: ['ug-stage', GG.dr.scene(SET, 'screen-ores', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
