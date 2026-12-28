/* Guin's Garden - v1.352: Chondrite, achondrite, iron or stony-iron?

   A meteorites board: on the left of the card, a picture about one of
   four kinds of meteorite: a chondrite (a stony one that never melted,
   full of tiny round grains), an achondrite (a stony one that was melted
   long ago), an iron meteorite (almost all metal) or a stony-iron one
   (about half metal and half rock); on the right, four little slices of
   them, where the card's one lights up in gold and comes to life. Each
   day three cards come up, one at a time, out of twelve, and she says
   which kind it is. The space board says what a meteorite is, and the
   rock boards have rock types, minerals and gems, but nothing sorts the
   meteorites themselves. Checked (December 2026):
   - NASA Astromaterials (ARES), What are meteorites?: three broad groups,
     stony, iron and stony-iron; more than 95% of meteorites seen to fall
     are stony; chondrites are by far the most abundant stony kind, named
     for millimetre-sized round chondrules that formed about 4.5 billion
     years ago and are not found in Earth rocks; achondrites are only a
     few percent of all meteorites, were melted long ago, and most formed
     on asteroids, a small number on Mars and the Moon; stony-irons are
     about half metal and half silicate, less than 2% of known
     meteorites, pallasites (iron-nickel metal round green olivine) and
     mesosiderites; irons are mainly iron and nickel, very dense, nickel
     in every one, samples of the cores of ancient worlds; most meteorites
     come from the asteroid belt between Mars and Jupiter.
   - Natural History Museum, London, Types of meteorites: chondrites over
     4.5 billion years old and never melted; achondrites melted into magma
     at some point, from asteroids, Mars and the Moon; iron meteorites
     thought to be the cores of asteroids that melted early, their
     crystal pattern shown by cutting and etching with acid, formed as
     they cooled at about 1 C every million years; pallasites' olive-green
     olivine embedded in metal; mesosiderites formed when debris from two
     asteroids that collided was mixed together.
   - UCLA Meteorite Gallery, Case 1: pallasites are half metal and half
     olivine, the metal from the top of an asteroid's core and the olivine
     from the bottom of its mantle.
   - American Museum of Natural History, Meteorite classification:
     achondrites include rocks from the Moon, Mars and Vesta.
   - Smithsonian National Museum of Natural History: Allende, which fell
     in 1969, is a carbonaceous chondrite holding some of the oldest matter
     known in our planetary system; more meteorites have been found in
     Antarctica than anywhere else, easy to spot on the ice.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.meteoritekinds = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,26,36,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8415;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cho', name: 'Chondrite', short: 'Chondrite', secret: 'Never been melted' },
    { id: 'ach', name: 'Achondrite', short: 'Achondrite', secret: 'Melted long ago' },
    { id: 'iro', name: 'Iron meteorite', short: 'Iron', secret: 'Almost all metal' },
    { id: 'sti', name: 'Stony-iron', short: 'Stony-iron', secret: 'Half metal, half rock' }
  ];
  var CARDS = [
    { id: 'beads', k: 'cho', name: 'Tiny round grains', ask: 'It is full of tiny round grains called chondrules, each about a millimetre across.',
      says: 'Chondrite! Those little grains are not found in any rock made on Earth.' },
    { id: 'common', k: 'cho', name: 'Most of all', ask: 'Of all the stony meteorites, it is by far the most common kind.',
      says: 'Chondrite! More than 95 in every 100 meteorites seen to fall are stony ones.' },
    { id: 'allende', k: 'cho', name: 'The oldest bits', ask: 'Allende, which fell in 1969, is this kind, and it holds some of the oldest matter known in our Solar System.',
      says: 'Chondrite! It is over 4.5 billion years old and has never been melted.' },
    { id: 'mars', k: 'ach', name: 'From Mars', ask: 'A few of these have come all the way from Mars, and a few from the Moon.',
      says: 'Achondrite! Most of them come from asteroids, though.' },
    { id: 'lava', k: 'ach', name: 'Once lava', ask: 'Its rock was melted into magma long ago, so it has no tiny round grains in it.',
      says: 'Achondrite! Only a few in every hundred meteorites are this kind.' },
    { id: 'vesta', k: 'ach', name: 'From Vesta', ask: 'Some of these come from Vesta, a big asteroid between Mars and Jupiter.',
      says: 'Achondrite! Others are rocks from the Moon and Mars.' },
    { id: 'heavy', k: 'iro', name: 'Two metals', ask: 'It is made almost all of two metals, one of them nickel, so it is very heavy for its size.',
      says: 'Iron meteorite! Every one of them has nickel in it.' },
    { id: 'core', k: 'iro', name: 'Heart of a world', ask: 'It is thought to be a piece of the metal core of an asteroid that melted long ago.',
      says: 'Iron meteorite! Scientists call them samples of the cores of ancient worlds.' },
    { id: 'etch', k: 'iro', name: 'A criss-cross', ask: 'Cut it, polish it and wash it with acid, and a criss-cross pattern of crystals appears.',
      says: 'Iron meteorite! The pattern grew as the metal cooled, about 1 \u00b0C every million years.' },
    { id: 'gems', k: 'sti', name: 'Green crystals', ask: 'Some of these have olive-green crystals set in shiny metal.',
      says: 'Stony-iron! Those are called pallasites, and the green crystals are olivine.' },
    { id: 'mix', k: 'sti', name: 'All mixed up', ask: 'Some formed when the bits of two asteroids that bumped together got mixed up.',
      says: 'Stony-iron! Those are called mesosiderites.' },
    { id: 'edge', k: 'sti', name: 'Core meets rock', ask: 'Its metal came from the top of an asteroid\u2019s core, and its green crystals from just above it.',
      says: 'Stony-iron! Fewer than 2 in every 100 known meteorites are this kind.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'beads', q: 'What are the tiny round grains in a chondrite called?',
      opts: ['Chondrules', 'Crystals of ice', 'Grains of sand'], right: 0,
      why: 'They are called chondrules, and they are not found in rocks made on Earth.' },
    { id: 'stony', q: 'How many of the meteorites seen to fall are stony?',
      opts: ['More than 95 in 100', 'About 10 in 100', 'About half'], right: 0,
      why: 'More than 95 in every 100 meteorites seen to fall are stony.' },
    { id: 'mars', q: 'Which planet have a few achondrites come from?',
      opts: ['Mars', 'Saturn', 'Neptune'], right: 0,
      why: 'A few achondrites come from Mars, and a few from the Moon.' },
    { id: 'nickel', q: 'Which metal is in every iron meteorite, along with iron?',
      opts: ['Nickel', 'Gold', 'Silver'], right: 0,
      why: 'Iron meteorites are made mostly of iron and nickel, and every one has nickel in it.' },
    { id: 'etch', q: 'What appears when an iron meteorite is cut, polished and washed with acid?',
      opts: ['A criss-cross pattern', 'A rainbow', 'Nothing at all'], right: 0,
      why: 'A criss-cross pattern of crystals appears, which grew as the metal cooled.' },
    { id: 'olivine', q: 'What are the green crystals in a pallasite?',
      opts: ['Olivine', 'Emerald', 'Glass'], right: 0,
      why: 'They are crystals of olivine, set in metal.' },
    { id: 'age', q: 'About how old are chondrites?',
      opts: ['Over 4.5 billion years', 'About 4,500 years', 'About 45 years'], right: 0,
      why: 'Chondrites are over 4.5 billion years old.' },
    { id: 'belt', q: 'Where do most meteorites come from?',
      opts: ['The asteroid belt', 'The Moon', 'Comets'], right: 0,
      why: 'Most come from the asteroid belt, between Mars and Jupiter.' }
  ];
  GG.METEORITEKINDS_FACTS = [
    'Meteorites are sorted into three big groups: stony, iron and stony-iron. More than 95 in every 100 meteorites seen to fall are stony.',
    'Chondrites are the most common stony meteorites. They are over 4.5 billion years old and have never been melted.',
    'Chondrites are full of tiny round grains called chondrules, about a millimetre across. They are not found in rocks made on Earth.',
    'Achondrites were melted long ago. Most come from asteroids, but a few come from Mars and the Moon.',
    'Iron meteorites are made mostly of iron and nickel. They are thought to be pieces of the cores of asteroids that melted long ago.',
    'Cut, polish and wash an iron meteorite with acid, and a criss-cross pattern of crystals appears. It grew as the metal cooled, about 1 \u00b0C every million years.',
    'Stony-iron meteorites are about half metal and half rock. Fewer than 2 in every 100 known meteorites are this kind.',
    'Pallasites are stony-iron meteorites with olive-green crystals of olivine set in metal.',
    'Most meteorites come from the asteroid belt, between Mars and Jupiter.',
    'More meteorites have been found in Antarctica than anywhere else on Earth, as they are easy to spot on the ice.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1e1a24';
  var STONE = '#8a8478', STONE_D = '#5e5a52', METAL = '#b8bcc4', METAL_D = '#7a7e88', OLIV = '#8ab43a', CRUST = '#2a2622';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function stars(c, x, y, w, h, n) {
    c.fillStyle = 'rgba(255,255,255,0.8)';
    for (var i = 0; i < n; i++) circ(c, x + rnd(i, 61) * w, y + rnd(i, 62) * h, 0.8 + rnd(i, 63) * 1.2);
  }
  /* a lumpy outline round x, y, r */
  function lump(c, x, y, r, seed, sq) {
    c.beginPath();
    for (var i = 0; i <= 18; i++) { var a = i / 18 * TAU, rr = r * (0.84 + rnd(seed, i % 18) * 0.22); c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * (sq || 0.82)); }
    c.closePath();
  }
  /* a cut, polished slice of each kind, a lumpy disc with its dark crust
     round the edge; t moves the live parts, lit says it is the card's one */
  function slice(c, k, x, y, r, t, lit) {
    var i;
    c.save();
    lump(c, x, y, r, k.length + 3); c.fillStyle = CRUST; c.fill();
    lump(c, x, y, r * 0.9, k.length + 3); c.clip();
    if (k === 'cho') {
      c.fillStyle = STONE; c.fillRect(x - r, y - r, r * 2, r * 2);
      for (i = 0; i < 26; i++) {
        var bx = x + (rnd(i, 1) - 0.5) * r * 1.8, by = y + (rnd(i, 2) - 0.5) * r * 1.5, br = r * (0.06 + rnd(i, 3) * 0.06);
        c.fillStyle = i % 3 ? '#b8ae98' : '#6e685c'; circ(c, bx, by, br);
        if (lit) { c.fillStyle = 'rgba(255,230,150,' + (0.25 + 0.25 * Math.sin(t * 3 + i)) + ')'; circ(c, bx, by, br); }
      }
      c.fillStyle = '#d8d8d0'; for (i = 0; i < 12; i++) circ(c, x + (rnd(i, 4) - 0.5) * r * 1.8, y + (rnd(i, 5) - 0.5) * r * 1.5, r * 0.025);
    } else if (k === 'ach') {
      var g = c.createRadialGradient(x, y, 1, x, y, r);
      g.addColorStop(0, '#a89c88'); g.addColorStop(1, '#7a7064');
      c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
      nib(c, 'rgba(60,52,44,0.6)', 1.2);
      for (i = 0; i < 9; i++) { var ax = x + (rnd(i, 6) - 0.5) * r * 1.6, ay = y + (rnd(i, 7) - 0.5) * r * 1.3; sline(c, ax, ay, ax + r * 0.18, ay + r * 0.06); }
      if (lit) { c.fillStyle = 'rgba(255,120,40,' + (0.18 + 0.16 * Math.sin(t * 2.2)) + ')'; c.fillRect(x - r, y - r, r * 2, r * 2); }
    } else if (k === 'iro') {
      var gm = c.createLinearGradient(x - r, y - r, x + r, y + r);
      gm.addColorStop(0, '#d8dce4'); gm.addColorStop(1, METAL_D);
      c.fillStyle = gm; c.fillRect(x - r, y - r, r * 2, r * 2);
      var e = lit ? clamp(0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 1.6)), 0, 1) : 1;
      nib(c, 'rgba(70,74,84,' + (0.75 * e) + ')', Math.max(1, r * 0.035));
      /* bands of crystal crossing at three angles, 60 degrees apart */
      for (var a3 = 0; a3 < 3; a3++) {
        var an = a3 * Math.PI / 3 + 0.3, ca = Math.cos(an), sa = Math.sin(an);
        for (i = -4; i <= 4; i++) {
          var o = (i + (rnd(i + 9, a3) - 0.5) * 0.5) * r * 0.27;
          sline(c, x - sa * o - ca * r * 1.2, y + ca * o - sa * r * 1.2, x - sa * o + ca * r * 1.2, y + ca * o + sa * r * 1.2);
        }
      }
    } else {
      c.fillStyle = METAL; c.fillRect(x - r, y - r, r * 2, r * 2);
      for (i = 0; i < 9; i++) {
        var gx = x + (rnd(i, 8) - 0.5) * r * 1.5, gy = y + (rnd(i, 9) - 0.5) * r * 1.2, gr = r * (0.14 + rnd(i, 10) * 0.08);
        lump(c, gx, gy, gr, i + 20, 0.9); c.fillStyle = OLIV; c.fill();
        c.fillStyle = 'rgba(255,255,200,' + (lit ? 0.35 + 0.35 * Math.sin(t * 3 + i * 1.7) : 0.3) + ')'; circ(c, gx - gr * 0.3, gy - gr * 0.3, gr * 0.25);
      }
    }
    c.restore();
  }
  /* an asteroid cut in half: a rock mantle round a metal core */
  function cutAsteroid(c, x, y, r, mark) {
    lump(c, x, y, r, 40, 0.9); c.fillStyle = STONE_D; c.fill();
    lump(c, x, y, r * 0.92, 40, 0.9); c.fillStyle = STONE; c.fill();
    c.fillStyle = METAL; circ(c, x, y, r * 0.45);
    c.fillStyle = '#d8dce4'; circ(c, x - r * 0.12, y - r * 0.12, r * 0.18);
    if (mark) { nib(c, GOLD, 4); c.beginPath(); c.arc(x, y, r * 0.5, 0, TAU); c.stroke(); }
  }
  function planet(c, x, y, r, col0, col1) {
    var g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; circ(c, x, y, r);
  }
  function arrow(c, x0, y0, x1, y1, col) {
    nib(c, col, 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col; c.beginPath(); c.moveTo(x1 + Math.cos(a) * 6, y1 + Math.sin(a) * 6);
    c.lineTo(x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10); c.lineTo(x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10); c.closePath(); c.fill();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'beads') {
      backdrop(c, 18, 54, 184, 248, '#e8e4dc', '#c8c2b6');
      slice(c, 'cho', 110, 160, 70, 0, false);
      nib(c, INK, 2); c.beginPath(); c.arc(128, 150, 16, 0, TAU); c.stroke(); sline(c, 140, 162, 158, 184);
      tag(c, 'tiny round grains', 110, 272);
    } else if (id === 'common') {
      backdrop(c, 18, 54, 184, 248, '#e8e4dc', '#c8c2b6');
      for (i = 0; i < 100; i++) { var cx = 34 + (i % 10) * 17, cy = 78 + Math.floor(i / 10) * 17; c.fillStyle = i < 96 ? STONE : METAL_D; circ(c, cx, cy, 6.5); }
      tag(c, 'stony ones, most of all', 110, 272);
    } else if (id === 'allende') {
      backdrop(c, 18, 54, 184, 248, '#e8e4dc', '#c8c2b6');
      c.save(); lump(c, 110, 160, 70, 11); c.fillStyle = '#3a3a3e'; c.fill(); c.clip();
      for (i = 0; i < 9; i++) { c.fillStyle = '#f0ece0'; lump(c, 60 + rnd(i, 13) * 100, 110 + rnd(i, 14) * 100, 6 + rnd(i, 15) * 7, i + 30, 0.8); c.fill(); }
      c.fillStyle = '#8a8a8a'; for (i = 0; i < 30; i++) circ(c, 50 + rnd(i, 16) * 120, 100 + rnd(i, 17) * 120, 2);
      c.restore();
      tag(c, 'fell in 1969', 110, 272);
    } else if (id === 'mars') {
      backdrop(c, 18, 54, 184, 248, '#141428', '#2a2440');
      stars(c, 18, 54, 184, 248, 40);
      planet(c, 56, 104, 30, '#e8866a', '#a8442a');
      planet(c, 166, 236, 26, '#6ab0e8', '#2a5aa8');
      c.fillStyle = '#4a9a4a'; circ(c, 160, 230, 8);
      arrow(c, 84, 128, 140, 206, '#ffd28a');
      c.fillStyle = STONE; lump(c, 112, 166, 8, 9); c.fill();
      tag(c, 'all the way here', 110, 280);
    } else if (id === 'lava') {
      backdrop(c, 18, 54, 184, 248, '#2a1a1a', '#5a2a1a');
      var g = c.createRadialGradient(110, 160, 4, 110, 160, 80);
      g.addColorStop(0, '#ffd060'); g.addColorStop(0.5, '#ff7a2a'); g.addColorStop(1, 'rgba(160,40,20,0)');
      c.fillStyle = g; c.fillRect(18, 54, 184, 248);
      c.fillStyle = 'rgba(80,30,20,0.6)'; for (i = 0; i < 7; i++) { lump(c, 70 + rnd(i, 18) * 80, 120 + rnd(i, 19) * 80, 8 + rnd(i, 20) * 6, i + 50); c.fill(); }
      tag(c, 'glowing hot', 110, 272);
    } else if (id === 'vesta') {
      backdrop(c, 18, 54, 184, 248, '#141428', '#2a2440');
      stars(c, 18, 54, 184, 248, 40);
      lump(c, 110, 150, 62, 70, 0.86); c.fillStyle = '#9a9488'; c.fill();
      c.fillStyle = 'rgba(70,66,60,0.55)'; for (i = 0; i < 6; i++) { c.beginPath(); c.ellipse(76 + rnd(i, 21) * 70, 116 + rnd(i, 22) * 66, 5 + rnd(i, 23) * 8, 4 + rnd(i, 24) * 5, 0, 0, TAU); c.fill(); }
      c.fillStyle = STONE; lump(c, 170, 236, 9, 12); c.fill();
      nib(c, '#ffd28a', 3); c.setLineDash([5, 6]); sline(c, 140, 196, 166, 228); c.setLineDash([]);
      tag(c, 'from a big asteroid', 110, 280);
    } else if (id === 'heavy') {
      backdrop(c, 18, 54, 184, 248, '#e8e4dc', '#c8c2b6');
      /* a see-saw: a small metal lump outweighs a big stone */
      nib(c, '#6a5a4a', 6); sline(c, 40, 196, 180, 160);
      c.fillStyle = '#6a5a4a'; c.beginPath(); c.moveTo(110, 178); c.lineTo(96, 214); c.lineTo(124, 214); c.closePath(); c.fill();
      c.fillStyle = METAL_D; lump(c, 58, 176, 18, 3); c.fill(); c.fillStyle = METAL; lump(c, 56, 174, 14, 3); c.fill();
      c.fillStyle = STONE; lump(c, 156, 140, 30, 5); c.fill();
      tag(c, 'heavy for its size', 110, 272);
    } else if (id === 'core') {
      backdrop(c, 18, 54, 184, 248, '#141428', '#2a2440');
      stars(c, 18, 54, 184, 248, 30);
      cutAsteroid(c, 110, 160, 72, true);
      tag(c, 'from the middle', 110, 272);
    } else if (id === 'etch') {
      backdrop(c, 18, 54, 184, 248, '#e8e4dc', '#c8c2b6');
      slice(c, 'iro', 110, 160, 72, 0, false);
      tag(c, 'criss-cross!', 110, 272);
    } else if (id === 'gems') {
      backdrop(c, 18, 54, 184, 248, '#e8e4dc', '#c8c2b6');
      slice(c, 'sti', 110, 160, 72, 0, false);
      tag(c, 'green in silver', 110, 272);
    } else if (id === 'mix') {
      backdrop(c, 18, 54, 184, 248, '#141428', '#2a2440');
      stars(c, 18, 54, 184, 248, 30);
      lump(c, 70, 120, 34, 80); c.fillStyle = METAL; c.fill();
      lump(c, 148, 128, 30, 81); c.fillStyle = STONE; c.fill();
      for (i = 0; i < 14; i++) { c.fillStyle = i % 2 ? METAL : STONE; lump(c, 70 + rnd(i, 25) * 80, 188 + rnd(i, 26) * 56, 4 + rnd(i, 27) * 6, i + 90); c.fill(); }
      tag(c, 'all mixed up', 110, 280);
    } else if (id === 'edge') {
      backdrop(c, 18, 54, 184, 248, '#141428', '#2a2440');
      stars(c, 18, 54, 184, 248, 30);
      cutAsteroid(c, 110, 156, 72, false);
      c.fillStyle = OLIV; for (i = 0; i < 16; i++) { var a = i / 16 * TAU; circ(c, 110 + Math.cos(a) * 38, 156 + Math.sin(a) * 34, 4); }
      nib(c, GOLD, 3); c.beginPath(); c.ellipse(110, 156, 38, 34, 0, 0, TAU); c.stroke();
      tag(c, 'where they meet', 110, 272);
    }
    c.restore();
  }

  /* ---------- the board on the right: four slices, one for each ---------- */
  var BG = '#1e1a24';
  var IX = { cho: 238, ach: 284, iro: 330, sti: 376 }, IY = 86;
  var WX = { cho: 222, ach: 310, iro: 222, sti: 310 }, WY = { cho: 140, ach: 140, iro: 206, sti: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#e8e4dc', '#c8c2b6');
    slice(c, k, x + WW / 2, y + WH / 2, 26, t, lit);
    c.restore();
  }
  var SAY = { cho: 'full of round grains', ach: 'once melted, like lava', iro: 'metal from a core', sti: 'half metal, half olivine' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-meteoritekinds', BG, 0.6, function (e2) {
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

  /* the key at the side: a little slice of each */
  function sign(c, k, x, y) {
    c.fillStyle = '#e8e4dc'; circ(c, x, y, 15);
    slice(c, k, x, y, 12, 0, false);
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which kind is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.MeteoriteKinds = GG.dr.kit('meteoritekinds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'meteoritekinds', pre: 'kv', per: PER_DAY, order: order, qs: QS, facts: GG.METEORITEKINDS_FACTS, next: 'nextCard',
    intro: 'Here are four kinds of meteorite, the rocks that fall to Earth from space.',
    q: 'Which kind is it?',
    run: 'Off to find out\u2026', more: 'And a question about meteorites:',
    at: 'the meteorites board'
  });
  GG.tableBase(SET, { label: ['METEORITES', 'meteorites board'], prompt: ['Tap to look at the meteorites', 'Tap to look at today\u2019s meteorite cards'], spot: [279, 1180, 300, 14, true, 2], key: 'meteoritekinds', pre: 'kv', hint: 'Near here there is a meteorites board. Is each card about a chondrite, an achondrite, an iron meteorite or a stony-iron?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a cut meteorite on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#e8e4dc'; c.fillRect(-18, -46, 36, 30);
      slice(c, 'sti', 0, -31, 13, 0, false);
    }], draw: ['kv-stage', GG.dr.scene(SET, 'screen-meteoritekinds', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
