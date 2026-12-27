/* Guin's Garden - v1.300: Lustre, streak, cleavage or hardness?

   A mineral test bench: on the left of the card, a picture of a mineral
   being looked at or tested, like a crystal that shines like chrome, a
   line drawn on an unglazed tile, mica peeling into thin sheets or a
   copper coin scratching a stone; on the right, a dark bench with a lump
   of mineral, a white streak tile and a Mohs scale. Each day three cards
   come up, one at a time, out of twelve, and she says which property of
   a mineral the card is about: its lustre (how it shines), its streak
   (the colour of its powder), its cleavage (how it splits) or its
   hardness (what it scratches, and what scratches it). Then that test is
   shown on the bench in gold.
   It goes with the mineral scratch kit (v1.185, soft, medium or hard)
   and the rock shelf (v1.140); neither says how one mineral is told apart
   from another, but for its hardness.
   Every fact was checked (December 2026):
   - Steven Earle, Physical Geology, 2nd edition (BCcampus), 2.6 "Mineral
     Properties": for many minerals colour is simply unreliable; the key
     distinction is between metallic and non-metallic lustres; a shiny,
     reflective non-metallic mineral is glassy, a dull, non-reflective one
     earthy; streak is found by scraping a corner of the sample across a
     streak plate, a piece of unglazed porcelain; Friedrich Mohs listed 10
     reasonably common minerals with a wide range of hardness; a typical
     fingernail is 2.5, a knife blade or a piece of window glass 5.5; the
     micas have cleavage planes parallel to their sheets; feldspar has two
     cleavages at 90 degrees to each other.
   - Johnson, Affolter, Inkenbrandt and Mosher, An Introduction to Geology
     (Salt Lake Community College), 3.6 "Identifying Minerals": metallic
     luster looks like a shiny metal such as chrome, steel, silver or gold;
     a hematite streak is consistently reddish-brown, no matter what the
     specimen looks like; pyrite, commonly named fool's gold, is a brassy
     metallic yellow with a black to greenish-black streak; one perfect
     cleavage, as in mica; galena and halite have three cleavage planes at
     90 degrees (cubic cleavage); a steel pocketknife blade has a hardness
     of 5.5; colour is usually not a definitive property of minerals.
   - The Open University, OpenLearn, "An introduction to minerals and
     rocks under the microscope", 1.3.6 "Hardness": Mohs ranked minerals
     from talc, 1, to diamond, 10; minerals softer than 2.5 can be
     scratched by a fingernail, those softer than 3.5 by a copper coin;
     topaz will scratch quartz but not the other way round.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.mineralprops = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,22,30,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6855;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'lustre', name: 'Lustre', short: 'Lustre', secret: 'How it shines' },
    { id: 'streak', name: 'Streak', short: 'Streak', secret: 'Its powder\u2019s colour' },
    { id: 'cleave', name: 'Cleavage', short: 'Cleavage', secret: 'How it splits' },
    { id: 'hard', name: 'Hardness', short: 'Hardness', secret: 'What it scratches' }
  ];
  var CARDS = [
    { id: 'chrome', k: 'lustre', name: 'Shiny like chrome', ask: 'It shines just like a shiny metal, such as chrome, steel or silver.',
      says: 'Lustre! A mineral that shines like chrome or steel has a metallic lustre.' },
    { id: 'glassy', k: 'lustre', name: 'Glassy and bright', ask: 'It is not a metal, but its surface is shiny and reflects the light like glass.',
      says: 'Lustre! A shiny, reflective mineral that is not a metal has a glassy lustre.' },
    { id: 'earthy', k: 'lustre', name: 'Dull and earthy', ask: 'It is dull all over and does not reflect the light at all.',
      says: 'Lustre! A dull mineral that reflects no light has an earthy lustre.' },
    { id: 'tile', k: 'streak', name: 'An unglazed tile', ask: 'Scrape a corner of the mineral across a plate of unglazed porcelain, and look at the line.',
      says: 'Streak! The colour of the powder left on the streak plate is the mineral\u2019s streak.' },
    { id: 'redbrown', k: 'streak', name: 'Always reddish-brown', ask: 'Hematite can look black, grey or red, but this is always reddish-brown.',
      says: 'Streak! Hematite\u2019s streak is reddish-brown, whatever the piece itself looks like.' },
    { id: 'fools', k: 'streak', name: 'Fool\u2019s gold', ask: 'Fool\u2019s gold looks brassy yellow, but this is black to greenish-black.',
      says: 'Streak! Pyrite, called fool\u2019s gold, leaves a black to greenish-black streak.' },
    { id: 'sheets', k: 'cleave', name: 'Thin sheets', ask: 'Mica peels apart into very thin, flat sheets.',
      says: 'Cleavage! Mica splits easily along one set of flat planes, into thin sheets.' },
    { id: 'cubes', k: 'cleave', name: 'Little cubes', ask: 'Halite and galena break into little cubes, their flat sides at right angles.',
      says: 'Cleavage! Halite and galena split along three sets of planes at 90 degrees, into cubes.' },
    { id: 'faces', k: 'cleave', name: 'Two flat faces', ask: 'Feldspar breaks along two flat faces that meet at a right angle.',
      says: 'Cleavage! Feldspar has two cleavages at 90 degrees to each other.' },
    { id: 'coin', k: 'hard', name: 'A copper coin', ask: 'If a copper coin can scratch the mineral, it is softer than 3.5.',
      says: 'Hardness! A copper coin scratches minerals softer than 3.5 on Mohs scale.' },
    { id: 'knife', k: 'hard', name: 'A steel knife blade', ask: 'A steel pocketknife blade is 5.5, so it scratches only the minerals softer than that.',
      says: 'Hardness! A steel knife blade has a hardness of 5.5, a handy way to test a mineral.' },
    { id: 'ten', k: 'hard', name: 'Ten from talc up', ask: 'Friedrich Mohs put ten minerals in order, from talc at 1 to diamond at 10.',
      says: 'Hardness! Mohs scale ranks minerals by how hard they are, from talc, 1, to diamond, 10.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'plate', q: 'What is a streak plate made of?',
      opts: ['Unglazed porcelain', 'Glass', 'Wood'], right: 0,
      why: 'A streak plate is a piece of unglazed porcelain, rough enough to leave a line of powder.' },
    { id: 'hematite', q: 'Which mineral always leaves a reddish-brown streak?',
      opts: ['Hematite', 'Pyrite', 'Feldspar'], right: 0,
      why: 'Hematite\u2019s streak is reddish-brown, however the piece itself looks.' },
    { id: 'colour', q: 'Why is colour not always a good way to tell minerals apart?',
      opts: ['One mineral can come in many colours', 'Minerals are all grey', 'Colour cannot be seen'], right: 0,
      why: 'For many minerals colour is unreliable, so geologists look at lustre, streak, hardness and cleavage too.' },
    { id: 'mica', q: 'What does mica do when it splits?',
      opts: ['Peels into sheets', 'Breaks into cubes', 'Turns into a liquid'], right: 0,
      why: 'Mica splits along one set of flat planes, so it peels into thin sheets.' },
    { id: 'nail', q: 'How hard is a fingernail on Mohs scale?',
      opts: ['About 2.5', 'About 7', 'About 10'], right: 0,
      why: 'A fingernail is about 2.5, so it scratches only the softest minerals.' },
    { id: 'hardest', q: 'Which of these is the hardest on Mohs scale?',
      opts: ['Diamond', 'Topaz', 'Corundum'], right: 0,
      why: 'Diamond is 10, the top of Mohs scale. Corundum is 9 and topaz 8.' },
    { id: 'fools', q: 'Fool\u2019s gold is another name for which mineral?',
      opts: ['Pyrite', 'Mica', 'Hematite'], right: 0,
      why: 'Pyrite is called fool\u2019s gold because it is a brassy metallic yellow.' },
    { id: 'metal', q: 'A mineral that shines like steel has which kind of lustre?',
      opts: ['Metallic', 'Earthy', 'Glassy'], right: 0,
      why: 'A mineral that shines like chrome, steel, silver or gold has a metallic lustre.' }
  ];
  GG.MINERAL_FACTS = [
    'Geologists tell minerals apart by their properties, like lustre, streak, cleavage and hardness. Colour alone is often not enough.',
    'Lustre is how a mineral shines. It can be metallic, glassy, or dull and earthy.',
    'Streak is the colour of a mineral\u2019s powder, made by scraping it across a plate of unglazed porcelain.',
    'Hematite always leaves a reddish-brown streak, and pyrite, fool\u2019s gold, a black to greenish-black one.',
    'Cleavage is how a mineral splits along flat planes. Mica splits into thin sheets.',
    'Halite and galena have three cleavages at 90 degrees, so they break into cubes. Feldspar has two.',
    'Hardness is how well a mineral stands up to scratching. Mohs scale runs from talc, 1, to diamond, 10.',
    'A fingernail is about 2.5, a copper coin about 3.5, and window glass or a steel knife blade about 5.5.',
    'A harder mineral scratches a softer one: topaz scratches quartz, but not the other way round.'
  ];

  /* ---------- small drawings ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  /* a cube seen from above and to one side: top, left and right faces */
  function cube(c, x, y, s, top, left, right) {
    poly(c, [x, y - s * 0.5, x + s * 0.87, y, x, y + s * 0.5, x - s * 0.87, y], top);
    poly(c, [x - s * 0.87, y, x, y + s * 0.5, x, y + s * 1.5, x - s * 0.87, y + s], left);
    poly(c, [x + s * 0.87, y, x, y + s * 0.5, x, y + s * 1.5, x + s * 0.87, y + s], right);
  }
  function tile(c, x, y, w, h) {
    c.fillStyle = '#f6f2ea'; c.fillRect(x, y, w, h);
    nib(c, 'rgba(120,110,90,0.35)', 1.5); c.strokeRect(x, y, w, h);
  }
  function lump(c, x, y, s, col, hi) {
    poly(c, [x - s, y + s * 0.3, x - s * 0.6, y - s * 0.6, x + s * 0.2, y - s * 0.8, x + s, y - s * 0.2, x + s * 0.8, y + s * 0.6, x - s * 0.2, y + s * 0.8], col);
    if (hi) poly(c, [x - s * 0.6, y - s * 0.6, x + s * 0.2, y - s * 0.8, x + s * 0.1, y - s * 0.3, x - s * 0.5, y - s * 0.1], hi);
  }
  function sparkle(c, x, y, r, col) {
    nib(c, col, 2); sline(c, x - r, y, x + r, y); sline(c, x, y - r, x, y + r);
    nib(c, col, 1.2); sline(c, x - r * 0.55, y - r * 0.55, x + r * 0.55, y + r * 0.55); sline(c, x - r * 0.55, y + r * 0.55, x + r * 0.55, y - r * 0.55);
  }
  function text(c, s, x, y, col, size) {
    c.font = '800 ' + (size || 16) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(s, x, y);
  }
  var LOOK = {
    chrome: '#2a3440', glassy: '#1e2a3a', earthy: '#d8c8a8', tile: '#3a3440', redbrown: '#3e3a4a', fools: '#2a2a36',
    sheets: '#d8d0c0', cubes: '#cfd4d8', faces: '#e8e0d4', coin: '#3a3a44', knife: '#d8dce0', ten: '#2a2834'
  };

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'chrome') {
      /* a cluster of shining metal cubes */
      cube(c, 82, 150, 34, '#e8eef4', '#8a96a2', '#b8c4d0'); cube(c, 140, 176, 28, '#dfe6ee', '#7e8a96', '#aab6c2'); cube(c, 96, 214, 24, '#e4eaf0', '#86929e', '#b0bcc8');
      sparkle(c, 70, 132, 12, '#ffffff'); sparkle(c, 150, 168, 9, '#ffffff'); sparkle(c, 104, 206, 7, '#ffffff');
    } else if (id === 'glassy') {
      /* clear quartz crystals, six-sided, catching the light */
      for (i = 0; i < 3; i++) {
        x = 70 + i * 40; var h = 110 - i * 18, b = 262;
        c.fillStyle = 'rgba(220,236,250,0.55)'; c.beginPath(); c.moveTo(x - 16, b); c.lineTo(x - 16, b - h); c.lineTo(x, b - h - 26); c.lineTo(x + 16, b - h); c.lineTo(x + 16, b); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.65)'; c.beginPath(); c.moveTo(x - 4, b); c.lineTo(x - 4, b - h); c.lineTo(x, b - h - 22); c.lineTo(x + 4, b - h); c.lineTo(x + 4, b); c.closePath(); c.fill();
        nib(c, 'rgba(255,255,255,0.8)', 1.2); c.beginPath(); c.moveTo(x - 16, b - h); c.lineTo(x, b - h - 26); c.lineTo(x + 16, b - h); c.stroke();
      }
      c.fillStyle = '#5a5060'; c.fillRect(18, 262, 184, 40);
      sparkle(c, 112, 140, 12, '#ffffff'); sparkle(c, 66, 178, 8, '#ffffff');
    } else if (id === 'earthy') {
      /* a dull, rough lump with no shine at all */
      lump(c, 110, 182, 66, '#9a6e56');
      poly(c, [70, 150, 120, 130, 150, 160, 96, 176], 'rgba(70,44,30,0.28)');
      poly(c, [100, 200, 160, 186, 150, 222, 112, 232], 'rgba(70,44,30,0.22)');
      nib(c, 'rgba(60,36,24,0.45)', 1.6); sline(c, 72, 196, 104, 188); sline(c, 128, 150, 146, 172); sline(c, 86, 222, 112, 214);
      c.fillStyle = '#5a4a3c'; c.fillRect(18, 262, 184, 40);
    } else if (id === 'tile' || id === 'redbrown' || id === 'fools') {
      tile(c, 34, 166, 152, 100);
      var col = id === 'redbrown' ? '#9a3a22' : id === 'fools' ? '#2a3a2a' : '#7a6a8a';
      nib(c, col, 9); sline(c, 56, 236, 140, 196);
      c.fillStyle = col; for (i = 0; i < 8; i++) circ(c, 60 + i * 11, 234 - i * 5 + (i % 2) * 3, 2.2);
      if (id === 'redbrown') { lump(c, 150, 118, 30, '#5a5e68', '#9aa0aa'); sparkle(c, 140, 102, 6, '#e8ecf2'); }
      else if (id === 'fools') { cube(c, 146, 100, 26, '#f0d878', '#a8902a', '#d0b448'); sparkle(c, 140, 94, 7, '#fff8d8'); }
      else { lump(c, 150, 118, 28, '#8a7aa0', '#b8a8cc'); }
    } else if (id === 'sheets') {
      /* a book of mica, thin sheets peeling off the top */
      for (i = 0; i < 8; i++) poly(c, [50, 230 - i * 6, 160, 222 - i * 6, 172, 236 - i * 6, 62, 244 - i * 6], i % 2 ? '#6a5a3a' : '#8a7a52');
      for (i = 0; i < 3; i++) {
        y = 182 - i * 30;
        poly(c, [54 + i * 6, y + 10, 158 + i * 6, y - 14 - i * 6, 170 + i * 6, y - 2 - i * 6, 66 + i * 6, y + 22], 'rgba(200,180,120,0.8)');
        poly(c, [70 + i * 6, y + 10, 140 + i * 6, y - 6 - i * 4, 146 + i * 6, y - 2 - i * 4, 76 + i * 6, y + 14], 'rgba(255,255,255,0.35)');
      }
    } else if (id === 'cubes') {
      /* a heap of grey metallic cubes, galena */
      cube(c, 76, 200, 22, '#c8ccd2', '#6a7078', '#9aa0a8'); cube(c, 120, 186, 26, '#d0d4da', '#70767e', '#a0a6ae'); cube(c, 150, 220, 18, '#c4c8ce', '#686e76', '#969ca4');
      cube(c, 98, 150, 20, '#ccd0d6', '#6c727a', '#9ca2aa'); cube(c, 60, 240, 14, '#c8ccd2', '#6a7078', '#9aa0a8');
    } else if (id === 'faces') {
      /* a blocky pink feldspar crystal, two flat faces at a right angle */
      poly(c, [60, 130, 130, 110, 168, 140, 98, 160], '#f2c8b0');
      poly(c, [60, 130, 98, 160, 98, 250, 60, 220], '#d89a80');
      poly(c, [98, 160, 168, 140, 168, 230, 98, 250], '#e8b098');
      nib(c, 'rgba(120,60,40,0.5)', 1.5); for (i = 1; i < 4; i++) sline(c, 98 + i * 17, 160 - i * 5, 98 + i * 17, 250 - i * 5);
    } else if (id === 'coin') {
      lump(c, 98, 200, 54, '#d8d0c0', '#f0ece4');
      nib(c, '#8a6a4a', 2.5); sline(c, 78, 196, 118, 210);
      c.fillStyle = '#c87a3a'; circ(c, 150, 140, 30); c.fillStyle = '#e0985a'; circ(c, 150, 140, 23);
      nib(c, '#a85a22', 2); c.beginPath(); c.arc(150, 140, 15, 0, TAU); c.stroke();
    } else if (id === 'knife') {
      lump(c, 92, 222, 50, '#7a8a6a', '#a0b090');
      nib(c, '#4a5a3a', 2.5); sline(c, 70, 220, 112, 236);
      c.save(); c.translate(150, 150); c.rotate(-0.7);
      c.fillStyle = '#c8ccd4'; c.beginPath(); c.moveTo(-60, -9); c.lineTo(20, -9); c.lineTo(20, 9); c.lineTo(-50, 9); c.closePath(); c.fill();
      c.fillStyle = '#e8ecf2'; c.fillRect(-56, -8, 74, 5);
      c.fillStyle = '#8a3a2a'; c.fillRect(20, -11, 54, 22); c.fillStyle = '#c8c8c8'; circ(c, 30, 0, 3); circ(c, 64, 0, 3); c.restore();
    } else if (id === 'ten') {
      /* a ladder of ten little minerals, soft at the bottom, hard at the top */
      for (i = 0; i < 10; i++) {
        y = 280 - i * 22; var w = 96;
        c.fillStyle = 'hsl(' + (40 + i * 26) + ',45%,' + (60 + (i % 2) * 8) + '%)'; c.fillRect(110 - w / 2, y - 16, w, 18);
      }
      text(c, '1', 36, 272, '#fff4c8', 17); text(c, '10', 36, 74, '#fff4c8', 17);
      sparkle(c, 110, 64, 9, '#ffffff');
    }
    c.restore();
  }

  /* ---------- the board on the right: a test bench ---------- */
  var BG = '#1a161e';
  var IX = { lustre: 238, streak: 284, cleave: 330, hard: 376 }, IY = 86;
  var LX = 262, LY = 196;
  function sign(c, k, x, y) {
    c.fillStyle = '#0a080c'; circ(c, x, y, 15);
    if (k === 'lustre') { lump(c, x, y + 2, 8, '#8a96a2', '#d8e0e8'); sparkle(c, x + 6, y - 6, 5, '#ffffff'); }
    else if (k === 'streak') { c.fillStyle = '#f6f2ea'; c.fillRect(x - 10, y - 6, 20, 13); nib(c, '#9a3a22', 3); sline(c, x - 7, y + 3, x + 7, y - 3); }
    else if (k === 'cleave') { c.fillStyle = '#c8b890'; c.fillRect(x - 10, y + 1, 20, 5); c.save(); c.translate(x, y - 3); c.rotate(-0.35); c.fillRect(-9, -2, 18, 4); c.restore(); }
    else { for (var j = 0; j < 5; j++) { c.fillStyle = j === 4 ? '#f4f8ff' : 'rgba(180,170,200,0.55)'; c.fillRect(x - 11 + j * 4.5, y + 6 - j * 3, 3.5, 3 + j * 3); } }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-mineralprops', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#2a2430'; e2.fillRect(218, 236, 180, 36);
      lump(e2, LX, LY, 30, '#7a7480', '#9a94a0');
      tile(e2, 322, 176, 64, 40);
      /* Mohs scale, 1 to 10, along the front of the bench */
      for (var i = 0; i < 10; i++) { e2.fillStyle = 'rgba(200,190,220,' + (0.25 + i * 0.05) + ')'; e2.fillRect(232 + i * 16, 248, 12, 12); }
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g; c.lineCap = 'round';
    if (k === 'lustre') {
      /* the light catches it: a gleam and rays of gold */
      lump(c, LX, LY, 30, '#8a8494', '#e8e2f0');
      sparkle(c, LX - 8, LY - 16, 10 + 3 * Math.sin(t * 4), GOLD);
      nib(c, GOLD, 2.2); for (i = 0; i < 5; i++) { var a = Math.PI * (1.1 + i * 0.2); sline(c, LX + Math.cos(a) * 38, LY + Math.sin(a) * 34, LX + Math.cos(a) * 48, LY + Math.sin(a) * 44); }
    } else if (k === 'streak') {
      /* a line of powder drawn across the tile */
      nib(c, GOLD, 6); sline(c, 330, 206, 330 + 48 * g, 206 - 18 * g);
      nib(c, GOLD, 2); c.strokeRect(321, 175, 66, 42);
    } else if (k === 'cleave') {
      /* the lump splits along a flat plane: the top half lifts away */
      var lift = 12 * g;
      c.fillStyle = BG; c.fillRect(LX - 34, LY - 34, 68, 68);
      c.save(); c.beginPath(); c.rect(LX - 40, LY - 2, 80, 40); c.clip(); lump(c, LX, LY, 30, '#7a7480', '#9a94a0'); c.restore();
      c.save(); c.translate(0, -lift); c.beginPath(); c.rect(LX - 40, LY - 40, 80, 38); c.clip(); lump(c, LX, LY, 30, '#8a8490', '#aaa4b0'); c.restore();
      nib(c, GOLD, 3); sline(c, LX - 32, LY - 2, LX + 32, LY - 2); sline(c, LX - 32, LY - 2 - lift, LX + 32, LY - 2 - lift);
    } else {
      /* along Mohs scale, from 1 to 10 */
      var n = Math.max(1, Math.round(10 * g));
      for (i = 0; i < n; i++) { c.fillStyle = GOLD; c.fillRect(232 + i * 16, 248, 12, 12); }
      nib(c, GOLD, 2.4); c.strokeRect(229, 245, 162, 18);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f4eefa'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { lustre: 'how it shines', streak: 'the powder\u2019s colour', cleave: 'how it splits', hard: 'what it can scratch' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.MineralProps = GG.dr.kit('mineralprops', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'mineralprops', pre: 'mi', per: PER_DAY, order: order, qs: QS, facts: GG.MINERAL_FACTS, next: 'nextCard',
    intro: 'Geologists tell minerals apart by testing them. Lustre is how a mineral shines, streak is the colour of its powder, cleavage is how it splits, and hardness is what it can scratch.',
    q: 'Which test is the card about?',
    run: 'Watch the test\u2026', more: 'And a question about minerals:',
    at: 'the mineral test bench'
  });
  GG.tableBase(SET, { label: ['MINERAL TESTS', 'mineral test bench'], prompt: ['Tap to test some minerals', 'Tap to look at today\u2019s mineral test cards'], spot: [227, 300, -1180, 13, true, 2], key: 'mineralprops', pre: 'mi', hint: 'Near here there is a mineral test bench. Is each card about lustre, streak, cleavage or hardness?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark bench on a stand, with a crystal and a white tile on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1a161e'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#c8ccd2'; c.beginPath(); c.moveTo(-12, -22); c.lineTo(-12, -36); c.lineTo(-7, -42); c.lineTo(-2, -36); c.lineTo(-2, -22); c.closePath(); c.fill();
      c.fillStyle = '#f6f2ea'; c.fillRect(2, -30, 13, 8);
      nib(c, '#9a3a22', 1.6); sline(c, 4, -24, 12, -28);
    }], draw: ['mi-stage', GG.dr.scene(SET, 'screen-mineralprops', BG, '#f4eefa', '#f8f6fc', '#f4eefa', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
