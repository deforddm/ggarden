/* Guin's Garden - v1.322: Pluto, Ceres, Eris or Haumea?

   A dwarf planets board: on the left of the card, a picture about one of
   four small, round worlds going round the Sun, like a world named by an
   11-year-old girl, the first dwarf planet a spacecraft ever visited, a
   world whose air falls as snow or one that spins round every 4 hours;
   on the right, four windows, one for each, where the card's one lights
   up in gold. Each day three cards come up, one at a time, out of
   twelve, and she says which world the card is about: Pluto, Ceres, Eris
   or Haumea. The star, planet or moon board says what a dwarf planet is;
   this one tells four of them apart.
   Every fact was checked (December 2026), on NASA Science's pages:
   - "Pluto: facts": "Discovered in 1930"; "Pluto was named by an
     11-year-old girl"; New Horizons "flew by the dwarf planet and its
     moons in 2015"; "The mountains are big blocks of water ice"; "five
     known moons", Charon "about half the size of Pluto itself"; "about
     two-thirds the diameter of Earth's Moon", "only about half the width
     of the United States"; a 248-year orbit; "reclassified as a dwarf
     planet in 2006 by the International Astronomical Union".
   - "Ceres: facts": "the largest object in the asteroid belt between Mars
     and Jupiter"; "the first member of the asteroid belt to be discovered
     when Giuseppe Piazzi spotted it in 1801"; "When NASA's Dawn arrived
     in 2015, Ceres became the first dwarf planet to receive a visit from
     a spacecraft"; "as much as 25 percent water", with "a mantle made of
     water ice"; a day of 9 hours; a year of 4.6 Earth years.
   - "Eris": discovered on 5 January 2005 (in a Palomar Observatory
     survey); "about the same size as Pluto, but it's three times farther
     from the Sun"; "557 Earth years to make one trip around the Sun"; "a
     very small moon called Dysnomia"; when it is far from the Sun, its
     atmosphere freezes and falls to the surface as snow; its discovery
     helped lead to the 2006 definition of a planet.
   - "Haumea": oval, "like a football"; "completes one rotation every 4
     hours"; "the first known Kuiper Belt Object to have rings"
     (announced in 2017); named after a Hawaiian goddess, with two moons,
     Namaka and Hi'iaka, named for her daughters; 285 Earth years round
     the Sun.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.dwarfplanets = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(14,16,36,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7515;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pluto', name: 'Pluto', short: 'Pluto', secret: 'Five known moons' },
    { id: 'ceres', name: 'Ceres', short: 'Ceres', secret: 'In the asteroid belt' },
    { id: 'eris', name: 'Eris', short: 'Eris', secret: 'Very far out' },
    { id: 'haumea', name: 'Haumea', short: 'Haumea', secret: 'An oval shape' }
  ];
  var CARDS = [
    { id: 'named', k: 'pluto', name: 'Named by a girl', ask: 'It was named by an 11-year-old girl.',
      says: 'Pluto! Pluto was named by an 11-year-old girl.' },
    { id: 'flyby', k: 'pluto', name: 'Flown past in 2015', ask: 'The New Horizons spacecraft flew past it and its moons in 2015.',
      says: 'Pluto! New Horizons flew past Pluto and its moons in 2015.' },
    { id: 'icehills', k: 'pluto', name: 'Mountains of ice', ask: 'Its mountains are big blocks of water ice.',
      says: 'Pluto! Pluto\u2019s mountains are big blocks of water ice.' },
    { id: 'first', k: 'ceres', name: 'Spotted in 1801', ask: 'Giuseppe Piazzi spotted it in 1801, long before any of the other three were found.',
      says: 'Ceres! Giuseppe Piazzi spotted Ceres in 1801.' },
    { id: 'dawn', k: 'ceres', name: 'The first visited', ask: 'When the Dawn spacecraft came in 2015, it became the first dwarf planet a spacecraft visited.',
      says: 'Ceres! Ceres was the first dwarf planet a spacecraft visited.' },
    { id: 'water', k: 'ceres', name: 'A quarter water', ask: 'It could be as much as a quarter water, with a thick layer of water ice under its crust.',
      says: 'Ceres! Ceres could be as much as a quarter water.' },
    { id: 'found', k: 'eris', name: 'Found in 2005', ask: 'Astronomers found it in January 2005, in a search of the outer solar system.',
      says: 'Eris! Eris was found in January 2005.' },
    { id: 'year', k: 'eris', name: 'A 557-year trip', ask: 'It takes 557 Earth years to go once round the Sun.',
      says: 'Eris! Eris takes 557 Earth years to go once round the Sun.' },
    { id: 'snow', k: 'eris', name: 'Air that falls', ask: 'When it is far from the Sun, its thin air freezes and falls to the ground as snow.',
      says: 'Eris! Far from the Sun, the air of Eris falls as snow.' },
    { id: 'spin', k: 'haumea', name: 'A four-hour day', ask: 'It spins round once every 4 hours, one of the fastest large things in the solar system.',
      says: 'Haumea! Haumea spins round once every 4 hours.' },
    { id: 'ring', k: 'haumea', name: 'The first ring', ask: 'It was the first object in the Kuiper Belt found to have a ring.',
      says: 'Haumea! Haumea was the first Kuiper Belt object found to have a ring.' },
    { id: 'goddess', k: 'haumea', name: 'A Hawaiian name', ask: 'It is named after a Hawaiian goddess, and its two moons after her daughters.',
      says: 'Haumea! Haumea is named after a Hawaiian goddess.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'found', q: 'In which year was Pluto found?',
      opts: ['1930', '1066', '2015'], right: 0,
      why: 'Pluto was found in 1930, and a spacecraft flew past it in 2015.' },
    { id: 'named', q: 'Who named Pluto?',
      opts: ['An 11-year-old girl', 'A king', 'A spacecraft'], right: 0,
      why: 'Pluto was named by an 11-year-old girl.' },
    { id: 'where', q: 'Where is Ceres?',
      opts: ['Between Mars and Jupiter', 'Inside the Sun', 'Next to the Moon'], right: 0,
      why: 'Ceres is the largest object in the asteroid belt, between Mars and Jupiter.' },
    { id: 'visited', q: 'Which was the first dwarf planet a spacecraft visited?',
      opts: ['Ceres', 'Eris', 'Haumea'], right: 0,
      why: 'The Dawn spacecraft reached Ceres in 2015, a few months before New Horizons flew past Pluto.' },
    { id: 'year', q: 'How long does Eris take to go once round the Sun?',
      opts: ['557 years', '1 year', '10 days'], right: 0,
      why: 'Eris is so far out that one trip round the Sun takes 557 Earth years.' },
    { id: 'moon', q: 'What does Eris have that is called Dysnomia?',
      opts: ['A small moon', 'A ring', 'A volcano'], right: 0,
      why: 'Eris has a very small moon called Dysnomia.' },
    { id: 'spin', q: 'How often does Haumea spin round?',
      opts: ['Every 4 hours', 'Every 4 years', 'Every 4 days'], right: 0,
      why: 'Haumea spins round once every 4 hours, so fast that it is stretched into an oval.' },
    { id: 'dwarf', q: 'In which year was Pluto called a dwarf planet?',
      opts: ['2006', '1930', '1801'], right: 0,
      why: 'The International Astronomical Union called Pluto a dwarf planet in 2006.' }
  ];
  GG.DWARFPLANETS_FACTS = [
    'Pluto was found in 1930 and named by an 11-year-old girl. In 2006 the International Astronomical Union called it a dwarf planet.',
    'Pluto has five known moons. The biggest, Charon, is about half the size of Pluto itself.',
    'Pluto is about two-thirds as wide as our Moon, and only about half as wide as the United States. It takes 248 years to go round the Sun.',
    'The New Horizons spacecraft flew past Pluto and its moons in 2015. Pluto\u2019s mountains are big blocks of water ice.',
    'Ceres is the largest object in the asteroid belt, between Mars and Jupiter. Giuseppe Piazzi spotted it in 1801.',
    'Ceres was the first dwarf planet a spacecraft visited: the Dawn spacecraft arrived in 2015. A day there lasts 9 hours.',
    'Eris is about the same size as Pluto, but three times farther from the Sun. It takes 557 Earth years to go round once.',
    'Eris has a very small moon called Dysnomia. Finding Eris, in 2005, helped lead to the 2006 decision about what counts as a planet.',
    'Haumea spins round once every 4 hours, so it is stretched into an oval, like a football.',
    'Haumea was the first object in the Kuiper Belt found to have a ring. It is named after a Hawaiian goddess, and its two moons after her daughters.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SPACE = '#0a0c1e';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function hash(i, k) { var h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); }
  function stars(c, n, x0, y0, w, h, k) { c.fillStyle = '#ffffff'; for (var i = 0; i < n; i++) circ(c, x0 + hash(i, k) * w, y0 + hash(i, k + 1) * h, hash(i, k + 2) < 0.15 ? 1.4 : 0.8); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#1c2040'; c.fillText(txt, x, y);
  }
  /* Pluto: tan, with its pale heart-shaped patch */
  function pluto(c, x, y, r) {
    c.fillStyle = '#c8a07a'; circ(c, x, y, r);
    c.fillStyle = '#a87a58'; ell(c, x - r * 0.45, y - r * 0.35, r * 0.35, r * 0.2);
    c.fillStyle = '#f2e6d8';
    c.beginPath(); var hx = x + r * 0.2, hy = y + r * 0.15, s = r * 0.42;
    c.moveTo(hx, hy + s * 0.9);
    c.bezierCurveTo(hx - s * 1.4, hy, hx - s * 0.9, hy - s * 1.1, hx, hy - s * 0.45);
    c.bezierCurveTo(hx + s * 0.9, hy - s * 1.1, hx + s * 1.4, hy, hx, hy + s * 0.9);
    c.fill();
  }
  /* Ceres: grey and cratered, with two bright spots */
  function ceres(c, x, y, r) {
    c.fillStyle = '#8a8a86'; circ(c, x, y, r);
    c.fillStyle = '#6e6e6a'; ell(c, x - r * 0.4, y - r * 0.3, r * 0.22, r * 0.18); ell(c, x + r * 0.35, y + r * 0.4, r * 0.18, r * 0.14); ell(c, x + r * 0.45, y - r * 0.45, r * 0.12, r * 0.1);
    c.fillStyle = '#ffffff'; circ(c, x + r * 0.05, y + r * 0.05, Math.max(1, r * 0.07)); circ(c, x + r * 0.16, y + r * 0.02, Math.max(0.8, r * 0.04));
  }
  /* Eris: small and very pale */
  function eris(c, x, y, r) {
    c.fillStyle = '#e8eaf2'; circ(c, x, y, r);
    c.fillStyle = '#c8ccd8'; ell(c, x - r * 0.3, y + r * 0.3, r * 0.3, r * 0.18);
  }
  /* Haumea: an oval, like a football */
  function haumea(c, x, y, r, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#e4dcd0'; ell(c, 0, 0, r * 1.6, r * 0.8);
    c.fillStyle = '#b84a3a'; ell(c, r * 0.5, -r * 0.1, r * 0.3, r * 0.22);
    c.restore();
  }
  function ringOf(c, x, y, rx, ry, front) {
    c.strokeStyle = 'rgba(220,210,190,0.85)'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(x, y, rx, ry, -0.15, front ? 0 : Math.PI, front ? Math.PI : TAU); c.stroke();
  }
  function sunDot(c, x, y, r) { c.fillStyle = '#ffb02a'; circ(c, x, y, r * 1.3); c.fillStyle = '#ffe070'; circ(c, x, y, r); }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { named: '#1a1c3a', flyby: SPACE, icehills: '#141830', first: '#141428', dawn: SPACE, water: SPACE, found: '#0e1430', year: SPACE, snow: '#101428', spin: SPACE, ring: SPACE, goddess: SPACE };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'named') {
      /* a girl in a window looking up at a small, far world in the night */
      stars(c, 30, 18, 54, 184, 140, 21);
      pluto(c, 150, 96, 16);
      /* the window sill, and the girl leaning on it, pointing up */
      c.fillStyle = '#6a4a32'; c.fillRect(18, 262, 184, 40);
      c.fillStyle = '#4a7ad0'; ell(c, 84, 292, 30, 26);
      c.fillStyle = '#5a3420'; ell(c, 84, 236, 19, 21); c.fillRect(65, 236, 38, 30);
      c.fillStyle = '#f0c8a0'; ell(c, 84, 240, 14, 16);
      c.fillStyle = '#5a3420'; ell(c, 84, 226, 15, 7);
      c.fillStyle = '#2a2a3a'; circ(c, 79, 241, 1.8); circ(c, 89, 241, 1.8);
      nib(c, '#c06a5a', 1.6); c.beginPath(); c.arc(84, 247, 4, 0.2, Math.PI - 0.2); c.stroke();
      nib(c, '#4a7ad0', 9); sline(c, 104, 280, 124, 236);
      nib(c, '#f0c8a0', 6); sline(c, 124, 236, 136, 214);
      tag(c, 'aged 11', 158, 284);
    } else if (id === 'flyby') {
      /* a spacecraft speeding past the tan world with the pale heart */
      stars(c, 34, 18, 54, 184, 248, 22);
      pluto(c, 92, 196, 70);
      c.fillStyle = '#d8d0c0'; c.fillRect(150, 92, 22, 14); c.fillStyle = '#f0f0f0'; circ(c, 146, 99, 10); c.fillStyle = '#c0c0c0'; circ(c, 146, 99, 7);
      nib(c, '#d8d0c0', 2); sline(c, 172, 99, 186, 94);
      tag(c, '2015', 160, 132);
    } else if (id === 'icehills') {
      /* craggy mountains made of blocks of ice, under a black sky with a far, small Sun */
      stars(c, 24, 18, 54, 184, 110, 23);
      sunDot(c, 160, 84, 4);
      c.fillStyle = '#c8d8e8'; poly(c, [18, 302, 18, 210, 50, 160, 76, 200, 104, 140, 140, 196, 166, 150, 202, 210, 202, 302]);
      c.fillStyle = '#e8f2fa'; poly(c, [50, 160, 62, 200, 40, 214]); poly(c, [104, 140, 120, 196, 92, 200]); poly(c, [166, 150, 180, 200, 156, 196]);
      c.fillStyle = '#9ab0c8'; for (i = 0; i < 9; i++) c.fillRect(24 + i * 20, 226 + (i % 3) * 18, 16, 14);
      c.fillStyle = '#e4d4bc'; c.fillRect(18, 284, 184, 18);
    } else if (id === 'first') {
      /* an old brass telescope pointed up at a speck among rocks, between a red and a striped planet */
      stars(c, 26, 18, 54, 184, 160, 24);
      c.fillStyle = '#d0602a'; circ(c, 36, 82, 10);
      c.fillStyle = '#d8b088'; circ(c, 186, 92, 18); c.fillStyle = '#b08060'; c.fillRect(168, 86, 36, 4); c.fillRect(168, 96, 36, 3);
      c.fillStyle = '#8a8a86'; for (i = 0; i < 16; i++) circ(c, 52 + hash(i, 25) * 120, 96 + hash(i, 26) * 50, 1.6 + hash(i, 27) * 1.6);
      ceres(c, 110, 118, 9);
      nib(c, '#5a3a1a', 4); sline(c, 70, 300, 90, 240); sline(c, 120, 300, 100, 240);
      c.fillStyle = '#c89a3a'; c.save(); c.translate(96, 220); c.rotate(-0.55); c.fillRect(-8, -40, 16, 66); c.fillStyle = '#e8c060'; c.fillRect(-10, -44, 20, 8); c.restore();
      tag(c, '1801', 160, 266);
    } else if (id === 'dawn') {
      /* a spacecraft with long solar panels beside a grey, cratered world */
      stars(c, 30, 18, 54, 184, 248, 28);
      ceres(c, 82, 200, 66);
      c.fillStyle = '#2a4a8a'; c.fillRect(110, 92, 36, 12); c.fillRect(170, 92, 36, 12);
      nib(c, '#8aa0d0', 1); for (i = 0; i < 6; i++) { sline(c, 112 + i * 6, 92, 112 + i * 6, 104); sline(c, 172 + i * 6, 92, 172 + i * 6, 104); }
      c.fillStyle = '#e0c060'; c.fillRect(146, 88, 24, 20);
      tag(c, '2015', 158, 132);
    } else if (id === 'water') {
      /* the world cut open: a rocky middle, a thick layer of ice, then the crust */
      stars(c, 30, 18, 54, 184, 248, 29);
      c.fillStyle = '#8a8a86'; circ(c, 110, 176, 84);
      c.fillStyle = '#9ad0f0'; c.beginPath(); c.moveTo(110, 176); c.arc(110, 176, 78, -Math.PI / 2, 0); c.closePath(); c.fill();
      c.fillStyle = '#6a5a4a'; c.beginPath(); c.moveTo(110, 176); c.arc(110, 176, 46, -Math.PI / 2, 0); c.closePath(); c.fill();
      nib(c, '#ffffff', 2); sline(c, 160, 128, 186, 104);
      tag(c, 'water ice', 150, 92);
    } else if (id === 'found') {
      /* a big domed observatory under the night sky, and a faint dot far out */
      stars(c, 40, 18, 54, 184, 150, 30);
      eris(c, 156, 86, 4); nib(c, GOLD, 1.5); c.beginPath(); c.arc(156, 86, 10, 0, TAU); c.stroke();
      c.fillStyle = '#2a2e48'; poly(c, [18, 302, 18, 250, 80, 230, 140, 240, 202, 226, 202, 302]);
      c.fillStyle = '#e8ecf4'; c.beginPath(); c.arc(100, 230, 40, Math.PI, TAU); c.fill(); c.fillRect(60, 230, 80, 34);
      c.fillStyle = '#1a1e30'; c.fillRect(94, 190, 12, 40);
      tag(c, '2005', 60, 120);
    } else if (id === 'year') {
      /* a long, stretched path round a tiny Sun, and the small pale world far out along it */
      stars(c, 30, 18, 54, 184, 248, 31);
      nib(c, 'rgba(255,255,255,0.6)', 2); c.beginPath(); c.ellipse(110, 170, 84, 40, -0.5, 0, TAU); c.stroke();
      sunDot(c, 62, 196, 6);
      eris(c, 176, 128, 7);
      tag(c, '557 years', 110, 270);
    } else if (id === 'snow') {
      /* a pale, icy world with snow drifting down onto it */
      stars(c, 20, 18, 54, 184, 248, 32);
      eris(c, 110, 300, 120);
      c.fillStyle = '#ffffff'; for (i = 0; i < 40; i++) { x = 24 + hash(i, 33) * 172; y = 64 + hash(i, 34) * 120; circ(c, x, y, 1.6 + hash(i, 35)); }
      sunDot(c, 180, 72, 2);
    } else if (id === 'spin') {
      /* the oval world, with arrows going round it: one turn in 4 hours */
      stars(c, 30, 18, 54, 184, 248, 36);
      haumea(c, 110, 170, 44, 0.2);
      nib(c, GOLD, 3); c.beginPath(); c.ellipse(110, 170, 86, 52, 0.2, 3.6, 5.9); c.stroke(); c.beginPath(); c.ellipse(110, 170, 86, 52, 0.2, 0.5, 2.8); c.stroke();
      c.fillStyle = GOLD; poly(c, [190, 158, 182, 146, 196, 146]); poly(c, [30, 182, 38, 194, 24, 194]);
      tag(c, '4 hours', 110, 270);
    } else if (id === 'ring') {
      /* the oval world with a thin ring round it */
      stars(c, 34, 18, 54, 184, 248, 37);
      ringOf(c, 110, 176, 92, 26, false);
      haumea(c, 110, 176, 40, -0.15);
      ringOf(c, 110, 176, 92, 26, true);
    } else if (id === 'goddess') {
      /* the oval world with its two little moons, and a flower lei round the picture */
      stars(c, 30, 18, 54, 184, 248, 38);
      haumea(c, 104, 180, 36, 0.1);
      c.fillStyle = '#c8c4bc'; circ(c, 176, 112, 8); c.fillStyle = '#a8a49c'; circ(c, 46, 248, 5);
      var cols = ['#f06a8a', '#ffd84a', '#f08a3a', '#ffffff'];
      for (i = 0; i < 26; i++) { x = 30 + (i / 25) * 160; c.fillStyle = cols[i % 4]; circ(c, x, 72 + Math.sin(i * 0.5) * 4, 5); }
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each world ---------- */
  var BG = '#10122a';
  var IX = { pluto: 238, ceres: 284, eris: 330, haumea: 376 }, IY = 86;
  var WX = { pluto: 222, ceres: 310, eris: 222, haumea: 310 }, WY = { pluto: 140, ceres: 140, eris: 206, haumea: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = SPACE; c.fillRect(x, y, WW, WH);
    stars(c, 10, x, y, WW, WH, k.length * 7);
    var f = lit ? t : 0, cx = x + WW / 2, cy = y + WH / 2;
    if (k === 'pluto') {
      pluto(c, cx - 8, cy, 18);
      var a = f * 1.4; c.fillStyle = '#a8a4a0'; circ(c, cx - 8 + Math.cos(a) * 30, cy + Math.sin(a) * 12, 7);
    } else if (k === 'ceres') {
      c.fillStyle = '#8a8a86'; for (var i = 0; i < 9; i++) circ(c, x + ((hash(i, 40) * WW + f * 10) % WW), y + hash(i, 41) * WH, 1.6);
      ceres(c, cx, cy, 20);
    } else if (k === 'eris') {
      sunDot(c, x + 10, y + 12, lit ? 2 + Math.sin(f * 3) * 0.6 : 2);
      eris(c, cx + 12, cy + 4, 14);
      c.fillStyle = '#9a9aa4'; circ(c, cx + 34, cy - 14, 3);
    } else {
      haumea(c, cx, cy, 16, lit ? f * 1.6 : 0.2);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-dwarfplanets', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef2fa'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { pluto: 'five known moons', ceres: 'in the asteroid belt', eris: 'very far out', haumea: 'an oval shape' };

  /* the key at the side: a little picture of each world */
  function sign(c, k, x, y) {
    c.fillStyle = SPACE; circ(c, x, y, 15);
    if (k === 'pluto') pluto(c, x, y, 11);
    else if (k === 'ceres') ceres(c, x, y, 11);
    else if (k === 'eris') eris(c, x, y, 9);
    else haumea(c, x, y, 7.5, 0.3);
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.DwarfPlanets = GG.dr.kit('dwarfplanets', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'dwarfplanets', pre: 'dw', per: PER_DAY, order: order, qs: QS, facts: GG.DWARFPLANETS_FACTS, next: 'nextCard',
    intro: 'Dwarf planets are small, round worlds that go round the Sun. Here are four of them: Pluto, Ceres, Eris and Haumea.',
    q: 'Which world is the card about?',
    run: 'Off to that world\u2026', more: 'And a question about dwarf planets:',
    at: 'the dwarf planets board'
  });
  GG.tableBase(SET, { label: ['DWARF PLANETS', 'dwarf planets board'], prompt: ['Tap to look at four small worlds', 'Tap to look at today\u2019s dwarf planets cards'], spot: [249, 1180, 300, 13, true, 2], key: 'dwarfplanets', pre: 'dw', hint: 'Near here there is a dwarf planets board. Is each card about Pluto, Ceres, Eris or Haumea?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with Pluto and its pale heart. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SPACE; c.fillRect(-18, -46, 36, 30);
      pluto(c, 0, -31, 11);
    }], draw: ['dw-stage', GG.dr.scene(SET, 'screen-dwarfplanets', BG, '#eef2fa', '#f6f8fc', '#eef2fa', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
