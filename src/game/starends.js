/* Guin's Garden - v1.275: Supernova, neutron star or black hole?

   A big star board: on the left of the card, a picture of what happens at
   the end of a very big star's life, like a star blowing itself apart,
   a spinning beam like a lighthouse, or a ring of glowing gas round a dark
   middle; on the right, a dark board with three little signs along the
   top. Each day three cards come up, one at a time, out of twelve, and
   she says whether it is about a supernova, a neutron star or a black
   hole. Then the board shows it: a big red star bursts in a ring of gold,
   a tiny core spins with two sweeping beams, or a dark hole pulls a gold
   ring of gas round it and bends the light that comes near.
   It goes with the star life board (v1.249), which follows a star like
   the Sun to a white dwarf and ends with the supernova of a big star.
   Every fact was checked (December 2026):
   - NASA Space Place, "What is a supernova?": the biggest explosion that
     humans have ever seen; a star at least five times the Sun's mass goes
     out with a bang when its fuel runs out and its core collapses; a
     supernova can outshine its whole galaxy for a few days or even months;
     about two or three happen each century in galaxies like ours, and
     dust hides many; it usually leaves a very dense core and a cloud of
     hot gas called a nebula, like the Crab Nebula; a star more than about
     10 times the Sun's size may leave a black hole; only massive stars
     make heavy elements like gold, silver and uranium, and supernovas
     spread elements through space.
   - NASA Science (Hubble), "The Crab Nebula": the result of a supernova
     noted by chroniclers on Earth in 1054; it spans about 10 light-years;
     at its centre is a neutron star as massive as the Sun but only the
     size of a small town, which rotates about 30 times each second.
   - NASA Science (Hubble), "Hubble's pulsars": a collapsing star's core
     crushed into neutrons becomes a neutron star; a teaspoon of it would
     weigh 10 million tons; a pulsar's beam sweeps past Earth as it turns,
     like a turning lighthouse; the first was found in 1967 by Jocelyn
     Bell Burnell, a student at the University of Cambridge.
   - NASA Science, "Black holes": gravity near one is so strong that
     nothing, not even light, can escape; the event horizon is a boundary,
     not a solid surface; some are born when massive stars run out of fuel
     and explode in supernovae; they give out no light, so scientists study
     what they do to things around them; Sagittarius A*, at the middle of
     our galaxy, has 4 million times the Sun's mass.
   - NASA JPL Education, "Telescopes get extraordinary view of Milky Way's
     black hole": Sagittarius A* is more than 26,000 light-years away; the
     Event Horizon Telescope joins radio telescopes all over the world into
     a virtual telescope the size of Earth; the first picture of a black
     hole, of M87* in 2019, showed the glowing gas round it.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.starends = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(16,18,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var words = GG.dr.words, arrow = GG.dr.arrowP;
  var WAIT = 6105;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'nova', name: 'Supernova', short: 'Supernova', secret: 'A star blows up' },
    { id: 'neutron', name: 'Neutron star', short: 'Neutron star', secret: 'A tiny, heavy core' },
    { id: 'hole', name: 'Black hole', short: 'Black hole', secret: 'Light can\u2019t get out' }
  ];
  var CARDS = [
    { id: 'bang', k: 'nova', name: 'The biggest bang', ask: 'The biggest kind of explosion people have ever seen: a dying star blowing itself apart.',
      says: 'Supernova! A supernova is a dying star blowing itself apart.' },
    { id: 'bright', k: 'nova', name: 'Outshines a galaxy', ask: 'For a few days, or even months, it can shine brighter than its whole galaxy of stars.',
      says: 'Supernova! A supernova can outshine its whole galaxy for days or even months.' },
    { id: 'y1054', k: 'nova', name: 'Seen in 1054', ask: 'People saw one in the year 1054. What is left of it is now the Crab Nebula.',
      says: 'Supernova! The Crab Nebula is what is left of a supernova seen in 1054.' },
    { id: 'gold', k: 'nova', name: 'Gold from stars', ask: 'It throws gold, silver and uranium out into space. Only very big stars can make them.',
      says: 'Supernova! A supernova spreads the gold and silver a big star made out into space.' },
    { id: 'spoon', k: 'neutron', name: 'A spoonful of star', ask: 'A teaspoon of its stuff would weigh about 10 million tons.',
      says: 'Neutron star! A teaspoon of a neutron star would weigh about 10 million tons.' },
    { id: 'town', k: 'neutron', name: 'A town-sized star', ask: 'As heavy as the Sun, but only about the size of a small town.',
      says: 'Neutron star! It is as heavy as the Sun, but only the size of a small town.' },
    { id: 'beam', k: 'neutron', name: 'A space lighthouse', ask: 'It spins and sweeps its beams past Earth, like a turning lighthouse. These are called pulsars.',
      says: 'Neutron star! A pulsar is a spinning neutron star.' },
    { id: 'spin', k: 'neutron', name: '30 spins a second', ask: 'The one in the middle of the Crab Nebula spins round about 30 times every second.',
      says: 'Neutron star! The neutron star in the Crab Nebula spins about 30 times a second.' },
    { id: 'light', k: 'hole', name: 'Not even light', ask: 'Its pull is so strong that nothing, not even light, can get away from it.',
      says: 'Black hole! Nothing can escape a black hole, not even light.' },
    { id: 'tug', k: 'hole', name: 'Found by its tug', ask: 'It gives out no light, so scientists find it by how it tugs on the stars and gas around it.',
      says: 'Black hole! A black hole is found by what it does to things around it.' },
    { id: 'middle', k: 'hole', name: 'Our galaxy\u2019s middle', ask: 'Sagittarius A*: about four million times the Sun\u2019s mass, in the middle of our galaxy.',
      says: 'Black hole! Sagittarius A* is the black hole in the middle of the Milky Way.' },
    { id: 'photo', k: 'hole', name: 'Pictured in 2019', ask: 'The first picture of one, taken in 2019, showed the glowing gas around it.',
      says: 'Black hole! The first picture of a black hole, M87*, was made in 2019.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'bell', q: 'Who found the first pulsar, in 1967?',
      opts: ['Jocelyn Bell Burnell', 'Galileo Galilei', 'Isaac Newton'], right: 0,
      why: 'Jocelyn Bell Burnell found the first pulsar in 1967, while she was a student at the University of Cambridge.' },
    { id: 'often', q: 'About how many supernovas happen in a galaxy like ours each century?',
      opts: ['Two or three', 'About a thousand', 'None at all'], right: 0,
      why: 'Astronomers think two or three happen each century in a galaxy like ours, though dust hides many of them.' },
    { id: 'crab', q: 'What did the supernova seen in 1054 leave behind?',
      opts: ['The Crab Nebula', 'The Moon', 'Saturn\u2019s rings'], right: 0,
      why: 'It left the Crab Nebula, about 10 light-years across, with a neutron star spinning in its middle.' },
    { id: 'see', q: 'Why can\u2019t we see a black hole itself?',
      opts: ['No light gets out of it', 'It is hidden behind clouds', 'It is much too small to see'], right: 0,
      why: 'Nothing, not even light, can escape a black hole, so it gives out no light for us to see.' },
    { id: 'edge', q: 'What is the edge round a black hole called?',
      opts: ['The event horizon', 'The outer atmosphere', 'The crust'], right: 0,
      why: 'The edge round a black hole is called the event horizon. It is not a solid surface.' },
    { id: 'eht', q: 'The Event Horizon Telescope joins radio telescopes all over the world. About how big does that make it?',
      opts: ['About as big as the Earth', 'About as big as a bus', 'About as big as a football pitch'], right: 0,
      why: 'Working together, they make one telescope about the size of the Earth.' },
    { id: 'gold', q: 'Which heavy elements can only very big stars make?',
      opts: ['Gold, silver and uranium', 'Hydrogen and helium', 'Air and water'], right: 0,
      why: 'Only massive stars make heavy elements like gold, silver and uranium, and supernovas spread them through space.' },
    { id: 'far', q: 'How far away is the black hole in the middle of our galaxy?',
      opts: ['More than 26,000 light-years', 'Just past the Moon', 'Inside the Solar System, near Pluto'], right: 0,
      why: 'Sagittarius A* is more than 26,000 light-years from Earth, in the middle of the Milky Way.' }
  ];
  GG.STAR_END_FACTS = [
    'A supernova is the explosion of a dying star, the biggest kind of explosion people have ever seen.',
    'A supernova can outshine its whole galaxy for a few days or even months.',
    'People saw a supernova in 1054. What is left of it is the Crab Nebula, about 10 light-years across.',
    'Only very big stars make heavy elements like gold, silver and uranium, and supernovas spread them through space.',
    'A star more than about 10 times the size of the Sun may leave a black hole when it explodes.',
    'A teaspoon of neutron star would weigh about 10 million tons.',
    'The neutron star in the Crab Nebula is as heavy as the Sun but only the size of a small town, and it spins about 30 times a second.',
    'A pulsar is a spinning neutron star whose beams sweep past Earth like a turning lighthouse. Jocelyn Bell Burnell found the first in 1967.',
    'Nothing, not even light, can escape a black hole. Its edge is called the event horizon.',
    'Sagittarius A*, the black hole in the middle of our galaxy, has about four million times the Sun\u2019s mass and is more than 26,000 light-years away.',
    'The first picture of a black hole, M87*, was made in 2019 by the Event Horizon Telescope, which joins radio telescopes all over the world.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', SPACE = '#0c1020';
  function ring(c, x, y, r, col, w) { nib(c, col, w); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }
  /* a little scatter of faint stars in the dark */
  function speckle(c, n, seed) {
    c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath();
    for (var i = 0; i < n; i++) { var x = 24 + ((i * 67 + seed * 31) % 172), y = 60 + ((i * 41 + seed * 17) % 236); GG.dr.dot(c, x, y, 1.1, 1.1); }
    c.fill();
  }
  /* a soft glow: rings of fading colour */
  function glow(c, x, y, r, col) {
    for (var i = 4; i >= 1; i--) { c.globalAlpha = 0.12; c.fillStyle = col; circ(c, x, y, r * i / 2); }
    c.globalAlpha = 1;
  }
  function star(c, x, y, r, col, g) { glow(c, x, y, r * (g || 1.6), col); c.fillStyle = col; circ(c, x, y, r); }
  /* a burst: spikes of light round a bright middle */
  function burst(c, x, y, r, col, n) {
    c.fillStyle = col; var P = [];
    for (var i = 0; i < n * 2; i++) { var a = i * Math.PI / n, q = i % 2 ? r * 0.45 : r; P.push([x + q * Math.cos(a), y + q * Math.sin(a)]); }
    poly(c, P);
  }
  /* the Crab Nebula: a reddish cloud of threads */
  function crab(c, x, y, s) {
    c.globalAlpha = 0.55; c.fillStyle = '#4a6ab0'; ell(c, x, y, 62 * s, 44 * s); c.globalAlpha = 1;
    nib(c, '#e86a4a', 2);
    for (var i = 0; i < 14; i++) {
      var a = i * TAU / 14, r0 = 14 * s, r1 = (48 + (i * 7) % 16) * s;
      c.beginPath(); c.moveTo(x + r0 * Math.cos(a), y + r0 * 0.7 * Math.sin(a));
      c.quadraticCurveTo(x + r1 * 0.7 * Math.cos(a + 0.3), y + r1 * 0.5 * Math.sin(a + 0.3), x + r1 * Math.cos(a), y + r1 * 0.7 * Math.sin(a)); c.stroke();
    }
  }
  /* a spiral galaxy seen from above */
  function galaxy(c, x, y, r) {
    glow(c, x, y, r * 0.5, '#d8c8ff');
    nib(c, 'rgba(200,190,255,0.75)', 4);
    for (var arm = 0; arm < 2; arm++) {
      c.beginPath();
      for (var i = 0; i <= 40; i++) { var a = arm * Math.PI + i * 0.11, q = r * i / 40; var px = x + q * Math.cos(a), py = y + q * 0.75 * Math.sin(a); if (i) c.lineTo(px, py); else c.moveTo(px, py); }
      c.stroke();
    }
    c.fillStyle = '#fff4d8'; circ(c, x, y, 6);
  }
  /* a black hole: a dark middle in a glowing ring */
  function hole(c, x, y, r, a) {
    for (var i = 3; i >= 1; i--) { c.globalAlpha = 0.25 * (a || 1); c.fillStyle = '#ff9a3a'; circ(c, x, y, r * (1 + i * 0.25)); }
    c.globalAlpha = a || 1; c.fillStyle = '#ffc860'; circ(c, x, y, r); c.globalAlpha = 1;
    c.fillStyle = '#000000'; circ(c, x, y, r * 0.62);
  }
  var CARDBY = {}; CARDS.forEach(function (C) { CARDBY[C.id] = C; });
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var X = 110, i;
    rect(c, SPACE, 18, 54, 184, 248);
    /* glows stay inside the picture */
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    speckle(c, 26, id.length);
    if (id === 'bang') {
      burst(c, X, 170, 70, '#ff8a3a', 14); burst(c, X, 170, 46, GOLD, 10); star(c, X, 170, 14, '#fffaf0', 2);
    } else if (id === 'bright') {
      galaxy(c, X, 170, 66); star(c, X + 36, 146, 10, '#fffaf0', 3); burst(c, X + 36, 146, 22, 'rgba(255,250,230,0.9)', 8);
    } else if (id === 'y1054') {
      crab(c, X, 160, 1);
      words(c, '1054', X, 262, 18, WHITE);
    } else if (id === 'gold') {
      burst(c, X, 160, 40, '#ff8a3a', 12); star(c, X, 160, 10, '#fffaf0', 2);
      var G = [[54, 96], [168, 104], [44, 224], [176, 220], [110, 250], [84, 82]];
      for (i = 0; i < G.length; i++) { c.fillStyle = i % 2 ? '#d8dce4' : GOLD; poly(c, [[G[i][0], G[i][1] - 9], [G[i][0] + 7, G[i][1]], [G[i][0], G[i][1] + 9], [G[i][0] - 7, G[i][1]]]); }
    } else if (id === 'spoon') {
      /* a teaspoon holding a tiny glowing speck, on a big weight */
      c.fillStyle = '#c8ccd8'; ell(c, X - 18, 130, 26, 15); nib(c, '#c8ccd8', 6); sline(c, X + 6, 132, X + 66, 120);
      star(c, X - 18, 128, 5, '#bfe4ff', 2.4);
      c.fillStyle = '#5a5e6a'; poly(c, [[X - 44, 250], [X - 30, 186], [X + 30, 186], [X + 44, 250]]);
      words(c, '10 million tons', X, 274, 16, WHITE);
    } else if (id === 'town') {
      star(c, 60, 196, 18, '#bfe4ff', 1.8);
      /* a little town, as wide as the star */
      var H = [[96, 30, 18], [118, 40, 16], [138, 24, 20], [160, 36, 16]];
      for (i = 0; i < H.length; i++) { rect(c, '#c8a878', H[i][0], 214 - H[i][1], H[i][2], H[i][1]); c.fillStyle = '#8a4a3a'; poly(c, [[H[i][0] - 2, 214 - H[i][1]], [H[i][0] + H[i][2] / 2, 202 - H[i][1]], [H[i][0] + H[i][2] + 2, 214 - H[i][1]]]); }
      nib(c, '#6a8a5a', 3); sline(c, 30, 216, 190, 216);
    } else if (id === 'beam') {
      c.fillStyle = 'rgba(190,228,255,0.35)'; poly(c, [[X, 170], [34, 84], [60, 72]]); poly(c, [[X, 170], [186, 268], [160, 280]]);
      star(c, X, 170, 8, '#e8f6ff', 2.4);
      nib(c, GOLD, 2.4); c.beginPath(); c.arc(X, 170, 26, -0.4, 1.4); c.stroke();
      arrow(c, X + 26 * Math.cos(1.2), 170 + 26 * Math.sin(1.2), X + 26 * Math.cos(1.5), 170 + 26 * Math.sin(1.5), GOLD, 2.4);
    } else if (id === 'spin') {
      crab(c, X, 164, 0.9); star(c, X, 164, 5, '#e8f6ff', 2.4);
      nib(c, GOLD, 2.4); c.beginPath(); c.arc(X, 164, 18, 0, 4.6); c.stroke();
      words(c, '30 a second', X, 270, 16, WHITE);
    } else if (id === 'light') {
      hole(c, X, 168, 34);
      /* rays of light curving in and lost */
      nib(c, '#fff4b0', 2.4);
      for (i = 0; i < 3; i++) { var yy = 96 + i * 18; c.beginPath(); c.moveTo(26, yy); c.quadraticCurveTo(86, yy, X - 4, 150 + i * 6); c.stroke(); }
    } else if (id === 'tug') {
      c.fillStyle = '#000000'; circ(c, X, 172, 12);
      ring(c, X, 172, 13, 'rgba(255,255,255,0.25)', 1.5);
      nib(c, 'rgba(255,255,255,0.45)', 1.5); c.beginPath(); c.ellipse(X + 10, 172, 62, 34, 0.3, 0, TAU); c.stroke();
      star(c, X + 68, 194, 7, '#ffe8a0', 1.8);
      c.globalAlpha = 0.6; nib(c, '#ff9a3a', 3); c.beginPath(); c.arc(X, 172, 22, 0.4, 2.6); c.stroke(); c.globalAlpha = 1;
    } else if (id === 'middle') {
      galaxy(c, X, 170, 78); c.fillStyle = '#000000'; circ(c, X, 170, 6); ring(c, X, 170, 12, GOLD, 2);
    } else {
      hole(c, X, 170, 52);
      words(c, '2019', X, 270, 18, WHITE);
    }
    c.restore();
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 206, BG = '#161a34';
  var IX = { nova: 252, neutron: 308, hole: 364 }, IY = 86;
  function sign(c, k, x, y) {
    c.fillStyle = '#0c1020'; circ(c, x, y, 12);
    if (k === 'nova') burst(c, x, y, 10, GOLD, 7);
    else if (k === 'neutron') { c.fillStyle = 'rgba(190,228,255,0.6)'; poly(c, [[x, y], [x - 9, y - 10], [x - 5, y - 11]]); poly(c, [[x, y], [x + 9, y + 10], [x + 5, y + 11]]); c.fillStyle = '#e8f6ff'; circ(c, x, y, 3); }
    else { c.fillStyle = '#ffb04a'; circ(c, x, y, 9); c.fillStyle = '#000000'; circ(c, x, y, 5.5); }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-starends', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#0c1020'; e2.fillRect(222, 136, 172, 136);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.5, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 16, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    var y = 198;
    if (k === 'nova') {
      /* a big red star swells, then bursts in a ring of gold */
      if (g < 0.4) { star(c, CX, y, 18 + g * 30, '#e85a3a', 1.6); }
      else {
        var q = (g - 0.4) / 0.6;
        c.globalAlpha = 1 - q * 0.5; burst(c, CX, y, 20 + q * 44, GOLD, 12); c.globalAlpha = 1;
        ring(c, CX, y, 24 + q * 34, 'rgba(255,138,58,' + (1 - q * 0.6).toFixed(2) + ')', 4);
        star(c, CX, y, 4, '#fffaf0', 2);
      }
    } else if (k === 'neutron') {
      /* a tiny core spins, sweeping two beams round */
      var a = t * 3.2;
      c.fillStyle = 'rgba(190,228,255,' + (0.5 * g).toFixed(2) + ')';
      poly(c, [[CX, y], [CX + 70 * Math.cos(a - 0.12), y + 60 * Math.sin(a - 0.12)], [CX + 70 * Math.cos(a + 0.12), y + 60 * Math.sin(a + 0.12)]]);
      poly(c, [[CX, y], [CX - 70 * Math.cos(a - 0.12), y - 60 * Math.sin(a - 0.12)], [CX - 70 * Math.cos(a + 0.12), y - 60 * Math.sin(a + 0.12)]]);
      star(c, CX, y, 6, '#e8f6ff', 2.4);
    } else {
      /* a dark hole pulls a gold ring of gas round it */
      hole(c, CX, y, 30, g);
      nib(c, GOLD, 2.4); var b = t * 1.6;
      for (var i = 0; i < 3; i++) { c.beginPath(); c.arc(CX, y, 36 + i * 9, b + i * 2, b + i * 2 + 1.2); c.stroke(); }
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#e8ecff'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { nova: 'a star blows up', neutron: 'a tiny, heavy core', hole: 'light can\u2019t get out' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('What it is', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SET = GG.StarEnds = GG.dr.kit('starends', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'starends', pre: 'xe', per: PER_DAY, order: order, qs: QS, facts: GG.STAR_END_FACTS, next: 'nextCard',
    intro: 'A very big star ends with a bang. It blows itself apart in a supernova, and its core is squeezed into a neutron star, or into a black hole that not even light can escape.',
    q: 'Is it about a supernova, a neutron star or a black hole?',
    run: 'Watch the stars\u2026', more: 'And a question about big stars:',
    at: 'the big star board'
  });
  GG.tableBase(SET, { label: ['BIG STARS', 'big star board'], prompt: ['Tap to find out how a very big star ends', 'Tap to look at today\u2019s big star cards'], spot: [202, -1180, 300, 11, true, 2], key: 'starends', pre: 'xe', hint: 'Near here there is a big star board. Is each card about a supernova, a neutron star or a black hole?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a gold burst on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#161a34'; c.fillRect(-18, -46, 36, 30);
      burst(c, 0, -31, 11, '#ffd84a', 7); c.fillStyle = '#fffaf0'; circ(c, 0, -31, 3);
    }], draw: ['xe-stage', GG.dr.scene(SET, 'screen-starends', BG, '#e8ecff', '#f4f6ff', '#e8ecff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
