/* Guin's Garden - v1.379: Archimedes, Galileo, Newton or Hooke?

   A board of four people who found out how things move, float, fall and
   stretch: on the left of the card, a picture about one of them:
   Archimedes (born in Syracuse, in Sicily, about 287 BC; the water screw
   named after him; he moved a loaded ship across land with pulleys),
   Galileo (born in Pisa in 1564; he rolled balls down ramps to study how
   things fall; he found four moons going round Jupiter), Newton (born on
   25 December 1642 at Woolsthorpe; the same gravity on Earth keeps the
   planets going round the Sun; he spread light into colours with prisms
   and built the first reflecting telescope) or Hooke (his law of springs:
   pull twice as hard, it stretches twice as far; he named the little boxes
   in cork cells; he built an air pump with Robert Boyle); on the right,
   four little windows, where the card's one lights up in gold and comes
   to life. Each day three cards come up, one at a time, out of twelve, and
   she says who it is. The forces boards have the kinds of force, levers,
   pulleys, pendulums and the forces on a plane, but none on the people
   who found them out.
   Checked (December 2026):
   - University of St Andrews, MacTutor, Archimedes of Syracuse: born in
     Syracuse, Sicily, about 287 BC, the greatest mathematician of his age;
     his work on floating bodies lays down the basic principles of
     hydrostatics; the Archimedes screw, a pump still used in many parts
     of the world; he invented machines including pulleys, and with a
     compound pulley moved a large, loaded ship across land smoothly and
     with little effort.
   - MacTutor, Galileo Galilei: born in Pisa in 1564; he used inclined
     planes to slow falling objects so that he could study them; he
     designed a pendulum clock near the end of his life; around 1609 and
     1610 he ground his own lenses and built telescopes, saw mountains on
     the Moon and found four moons going round Jupiter.
   - NCAR High Altitude Observatory, Isaac Newton (1642 to 1727): born 25
     December 1642 at Woolsthorpe, Lincolnshire; laws of motion and
     universal gravitation, the same force of gravity felt on Earth
     holding the planets in their orbits round the Sun; the Principia,
     1687; the first reflecting telescope; studies of the dispersion of
     light by glass prisms from as early as 1665.
   - MacTutor, Robert Hooke: born 18 July 1635 at Freshwater, Isle of
     Wight; Curator of Experiments of the Royal Society from 1662, showing
     three or four experiments at each meeting; with Robert Boyle he built
     an air pump, his design essentially the modern one; Micrographia,
     1665. UC Museum of Paleontology, Robert Hooke: in Micrographia he
     named the box-like spaces he saw in thin slices of cork cells.
     Physics.info, Springs: Hooke's law, extension directly proportional to
     force, in Hooke's words ut tensio, sic vis, as the extension, so the
     force; if one power stretch it one space, two will bend it two.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.forcepioneers = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,48,64,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9225;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'arc', name: 'Archimedes', short: 'Archimedes', secret: 'Floating and pumps' },
    { id: 'gal', name: 'Galileo', short: 'Galileo', secret: 'Ramps and moons' },
    { id: 'new', name: 'Newton', short: 'Newton', secret: 'Laws of motion' },
    { id: 'hoo', name: 'Hooke', short: 'Hooke', secret: 'Springs that stretch' }
  ];
  var CARDS = [
    { id: 'syracuse', k: 'arc', name: 'Born in Syracuse', ask: 'Born in Syracuse, on the island of Sicily, about 287 BC, he was the greatest mathematician of his age.',
      says: 'Archimedes! Syracuse is in what is now Italy.' },
    { id: 'screw', k: 'arc', name: 'A water screw', ask: 'A pump that lifts water by turning a screw inside a tube is named after him, and it is still used.',
      says: 'Archimedes! It is called the Archimedes screw.' },
    { id: 'shipmove', k: 'arc', name: 'A ship on land', ask: 'He used pulleys to move a big, loaded ship across land, smoothly and with little effort.',
      says: 'Archimedes! He also worked out how water pushes up on things that float.' },
    { id: 'pisa', k: 'gal', name: 'Born in Pisa', ask: 'Born in Pisa, in Italy, in 1564, he studied how things fall and swing.',
      says: 'Galileo! Near the end of his life he designed a clock with a pendulum.' },
    { id: 'ramps', k: 'gal', name: 'Balls down ramps', ask: 'He rolled balls down sloping ramps, which slowed their fall so that he could study it.',
      says: 'Galileo! A ramp makes a fall slow enough to measure.' },
    { id: 'jupiter', k: 'gal', name: 'Four new moons', ask: 'Around 1610, with a telescope he made himself, he found four moons going round Jupiter.',
      says: 'Galileo! He saw mountains on the Moon too.' },
    { id: 'christmas', k: 'new', name: 'Born at Christmas', ask: 'He was born on 25 December 1642, at Woolsthorpe, in England.',
      says: 'Newton! His great book, the Principia, came out in 1687.' },
    { id: 'orbits', k: 'new', name: 'Gravity everywhere', ask: 'He saw that the same gravity that pulls things down on Earth keeps the planets going round the Sun.',
      says: 'Newton! He also set out laws for how things move.' },
    { id: 'prism', k: 'new', name: 'Prisms and colours', ask: 'He studied how glass prisms spread light out into colours, and built the first telescope that used a mirror.',
      says: 'Newton! His new telescope caused a sensation.' },
    { id: 'springlaw', k: 'hoo', name: 'Twice the stretch', ask: 'His law says that if you pull a spring twice as hard, it stretches twice as far.',
      says: 'Hooke! He put it in Latin: ut tensio, sic vis, as the stretch, so the force.' },
    { id: 'cells', k: 'hoo', name: 'Cells in cork', ask: 'Looking at thin slices of cork through a microscope, he named the tiny boxes he saw cells.',
      says: 'Hooke! His book of drawings, Micrographia, came out in 1665.' },
    { id: 'airpump', k: 'hoo', name: 'An air pump', ask: 'He built an air pump with Robert Boyle, and his design is much like the air pump used today.',
      says: 'Hooke! He showed three or four experiments at each meeting of the Royal Society.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'bornq', q: 'Where was Archimedes born?',
      opts: ['Syracuse, in Sicily', 'London', 'Paris'], right: 0,
      why: 'Archimedes was born in Syracuse, on the island of Sicily, about 287 BC.' },
    { id: 'rampq', q: 'What did Galileo roll down ramps?',
      opts: ['Balls', 'Apples', 'Wheels'], right: 0,
      why: 'Galileo rolled balls down ramps to slow their fall so that he could study it.' },
    { id: 'moonq', q: 'What did Galileo find going round Jupiter?',
      opts: ['Four moons', 'Two suns', 'A comet'], right: 0,
      why: 'Around 1610, Galileo found four moons going round Jupiter.' },
    { id: 'gravq', q: 'What keeps the planets going round the Sun, as Newton saw?',
      opts: ['Gravity', 'Magnets', 'Wind'], right: 0,
      why: 'Newton saw that the same gravity felt on Earth keeps the planets going round the Sun.' },
    { id: 'prismq', q: 'What did Newton use to spread light into colours?',
      opts: ['A prism', 'A magnet', 'A spring'], right: 0,
      why: 'Newton studied how glass prisms spread light into colours.' },
    { id: 'lawq', q: 'Pull a spring twice as hard. What does Hooke\u2019s law say it does?',
      opts: ['It stretches twice as far', 'It snaps', 'It shrinks'], right: 0,
      why: 'Hooke\u2019s law: pull twice as hard and a spring stretches twice as far.' },
    { id: 'cellq', q: 'What did Hooke name the tiny boxes he saw in cork?',
      opts: ['Cells', 'Rooms', 'Bubbles'], right: 0,
      why: 'Hooke named the tiny boxes in cork cells.' },
    { id: 'screwq', q: 'What does an Archimedes screw lift?',
      opts: ['Water', 'Ships', 'Sand'], right: 0,
      why: 'An Archimedes screw is a pump for lifting water.' }
  ];
  GG.FORCEPIONEERS_FACTS = [
    'Archimedes was born in Syracuse, on the island of Sicily, about 287 BC.',
    'Archimedes worked out the basic rules of how water pushes on things that float.',
    'The Archimedes screw, a pump for lifting water, is still used in many parts of the world.',
    'Archimedes used pulleys to move a big, loaded ship smoothly across land.',
    'Galileo was born in Pisa, in Italy, in 1564.',
    'Galileo rolled balls down sloping ramps, which slowed their fall so that he could study it.',
    'Galileo ground his own lenses to make telescopes, and saw mountains on the Moon.',
    'Around 1610, Galileo found four moons going round Jupiter.',
    'Isaac Newton was born on 25 December 1642, at Woolsthorpe, in England.',
    'Newton saw that the same gravity felt on Earth keeps the planets going round the Sun.',
    'Newton set out his laws of motion and his ideas about gravity in his great book, the Principia, in 1687.',
    'Newton studied how glass prisms spread light into colours, and built the first reflecting telescope.',
    'Robert Hooke was born in 1635 at Freshwater, on the Isle of Wight.',
    'Hooke\u2019s law says a spring\u2019s stretch grows in step with the pull on it: pull twice as hard, and it stretches twice as far.',
    'In his book Micrographia, in 1665, Hooke drew tiny things he saw through a microscope, and named the little boxes in cork cells.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2a3040';
  var BLUE = '#5a9ad8', SEA = '#7ab8e0', STONE = '#e8dcc4', SPRING = '#7a848e', WEIGHT = '#4a4a52';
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
  /* a tilted tube from (x0,y0) up to (x1,y1), w wide, with a screw inside turned by ph (0 to 1) */
  function waterScrew(c, x0, y0, x1, y1, w, ph, lw) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), a = Math.atan2(dy, dx), i;
    c.save(); c.translate(x0, y0); c.rotate(a);
    c.fillStyle = 'rgba(200,220,236,0.6)'; c.fillRect(0, -w / 2, L, w);
    nib(c, '#a07040', lw || 2.4);
    var n = Math.max(3, Math.round(L / (w * 0.9)));
    for (i = -1; i < n + 1; i++) { var xx = (i + (ph || 0)) * L / n; if (xx < 0 || xx > L - L / n * 0.6) continue; sline(c, xx, w / 2, xx + L / n * 0.6, -w / 2); }
    nib(c, '#6a7480', (lw || 2.4) * 0.8); sline(c, 0, -w / 2, L, -w / 2); sline(c, 0, w / 2, L, w / 2);
    c.restore();
  }
  function spring(c, x, y0, y1, w, coils, col, lw) {
    nib(c, col || SPRING, lw || 2.4); c.beginPath(); c.moveTo(x, y0);
    var n = coils * 2, h = (y1 - y0) / (n + 2);
    c.lineTo(x, y0 + h);
    for (var i = 0; i < n; i++) c.lineTo(x + (i % 2 ? -w / 2 : w / 2), y0 + h * (i + 1.5));
    c.lineTo(x, y1 - h); c.lineTo(x, y1); c.stroke();
  }
  function weight(c, x, y, s) {
    c.fillStyle = WEIGHT; c.beginPath(); c.moveTo(x - 9 * s, y + 16 * s); c.lineTo(x - 7 * s, y + 2 * s); c.lineTo(x + 7 * s, y + 2 * s); c.lineTo(x + 9 * s, y + 16 * s); c.closePath(); c.fill();
    nib(c, WEIGHT, 1.6 * s); c.beginPath(); c.arc(x, y + 1 * s, 3 * s, Math.PI, 0); c.stroke();
  }
  function jupiter(c, x, y, r) {
    c.fillStyle = '#e8c8a0'; circ(c, x, y, r);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    var cols = ['#c8965a', '#f0dcc0', '#b8784a', '#e8d0b0', '#c89060'];
    for (var i = 0; i < 5; i++) { c.fillStyle = cols[i]; c.fillRect(x - r, y - r * 0.8 + i * r * 0.36, r * 2, r * 0.18); }
    c.fillStyle = '#c8603a'; ell(c, x + r * 0.35, y + r * 0.3, r * 0.18, r * 0.1);
    c.restore();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#eef0f6', '#e0e4ee');
    if (id === 'syracuse') {
      /* the island of Sicily in a blue sea, with a gold dot for Syracuse */
      c.fillStyle = SEA; c.fillRect(18, 54, 184, 248);
      poly(c, [150, 54, 202, 54, 202, 120, 188, 110, 176, 92, 166, 78], '#a8c878');
      poly(c, [30, 150, 52, 140, 80, 146, 110, 138, 140, 136, 166, 128, 172, 136, 160, 156, 154, 178, 160, 200, 148, 222, 128, 214, 100, 196, 70, 180, 44, 168], '#a8c878');
      c.fillStyle = '#ffd84a'; circ(c, 154, 200, 7); nib(c, INK, 2); c.beginPath(); c.arc(154, 200, 7, 0, TAU); c.stroke();
      word(c, 'Syracuse', 128, 244, INK, 16);
      tag(c, 'born in Syracuse', 110, 282);
    } else if (id === 'screw') {
      /* a water screw leaning up from a pond to a higher channel */
      c.fillStyle = SEA; c.fillRect(18, 220, 90, 84);
      c.fillStyle = '#8ab060'; c.fillRect(108, 220, 94, 84); c.fillStyle = '#c8b898'; c.fillRect(140, 100, 62, 30);
      c.fillStyle = SEA; c.fillRect(146, 104, 56, 14);
      waterScrew(c, 50, 236, 160, 112, 30, 0.3, 3);
      c.fillStyle = '#a07040'; c.fillRect(160, 104, 6, 20);
      nib(c, '#a07040', 4); sline(c, 166, 112, 184, 96);
      tag(c, 'a water screw', 110, 282);
    } else if (id === 'shipmove') {
      /* a ship on log rollers, pulled along by a rope through pulleys */
      c.fillStyle = '#d8c89a'; c.fillRect(18, 220, 184, 84);
      for (i = 0; i < 4; i++) { c.fillStyle = '#8a5a30'; ell(c, 46 + i * 26, 224, 7, 7); }
      c.fillStyle = '#8a5a30'; c.beginPath(); c.moveTo(26, 176); c.lineTo(140, 176); c.lineTo(126, 214); c.lineTo(40, 214); c.closePath(); c.fill();
      nib(c, '#6a4a2a', 4); sline(c, 82, 176, 82, 92);
      c.fillStyle = '#f4ecd8'; c.beginPath(); c.moveTo(86, 98); c.lineTo(124, 150); c.lineTo(86, 160); c.closePath(); c.fill();
      nib(c, '#6a5a3a', 2); sline(c, 140, 190, 176, 160); sline(c, 140, 196, 176, 170);
      c.fillStyle = '#9aa4ae'; circ(c, 180, 160, 9); circ(c, 180, 176, 9);
      c.fillStyle = '#5a6470'; circ(c, 180, 160, 3); circ(c, 180, 176, 3);
      nib(c, '#6a5a3a', 2); sline(c, 189, 176, 189, 214);
      tag(c, 'a ship on land', 110, 282);
    } else if (id === 'pisa') {
      /* the leaning bell tower of Pisa, white, against the sky */
      backdrop(c, 18, 54, 184, 248, '#b8d8f0', '#e8f2fa');
      c.fillStyle = '#9ac070'; c.fillRect(18, 250, 184, 54);
      c.save(); c.translate(110, 250); c.rotate(0.08);
      c.fillStyle = '#f4f0e6'; c.fillRect(-26, -170, 52, 170);
      nib(c, '#c8c0b0', 2); for (i = 1; i < 7; i++) sline(c, -26, -i * 24, 26, -i * 24);
      c.fillStyle = '#c8c0b0'; for (i = 0; i < 7; i++) for (var j = 0; j < 4; j++) c.fillRect(-22 + j * 12, -i * 24 - 18, 4, 12);
      c.fillStyle = '#f4f0e6'; c.fillRect(-18, -186, 36, 16);
      c.restore();
      tag(c, 'born in Pisa', 110, 282);
    } else if (id === 'ramps') {
      /* a long sloping ramp, with a ball rolling down and marks along it */
      poly(c, [26, 120, 194, 240, 26, 240], '#c8a070');
      nib(c, '#8a6a40', 2); for (i = 1; i < 6; i++) { var mx = 26 + i * 28, my = 120 + i * 28 * 120 / 168; sline(c, mx, my - 6, mx, my + 2); }
      c.fillStyle = '#d85a4a'; circ(c, 70, 142, 11); c.fillStyle = 'rgba(255,255,255,0.5)'; circ(c, 66, 138, 3.4);
      c.fillStyle = '#8a6a40'; c.fillRect(18, 240, 184, 12);
      tag(c, 'balls down ramps', 110, 282);
    } else if (id === 'jupiter') {
      c.fillStyle = '#141428'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#ffffff'; for (i = 0; i < 14; i++) circ(c, 26 + (i * 53) % 170, 66 + (i * 37) % 200, 1 + (i % 2) * 0.6);
      jupiter(c, 110, 168, 44);
      c.fillStyle = '#e8e0d0'; circ(c, 34, 170, 4); circ(c, 54, 166, 3.4); circ(c, 172, 170, 4.4); circ(c, 194, 172, 3.6);
      tag(c, 'four new moons', 110, 282);
    } else if (id === 'christmas') {
      /* a stone farmhouse in the snow, with a wreath on its door */
      backdrop(c, 18, 54, 184, 248, '#a8c0d8', '#d8e4ee');
      c.fillStyle = '#f8fafc'; c.fillRect(18, 236, 184, 68);
      c.fillStyle = '#c8b898'; c.fillRect(46, 150, 128, 88);
      poly(c, [36, 156, 110, 100, 184, 156], '#6a4a3a');
      poly(c, [36, 156, 110, 100, 184, 156, 176, 156, 110, 108, 44, 156], '#f8fafc');
      c.fillStyle = '#6a4a2a'; c.fillRect(98, 196, 24, 42);
      nib(c, '#2e8a3e', 5); c.beginPath(); c.arc(110, 210, 7, 0, TAU); c.stroke(); c.fillStyle = '#d83a3a'; circ(c, 110, 216, 2.4);
      c.fillStyle = '#ffe8a0'; c.fillRect(60, 170, 22, 20); c.fillRect(138, 170, 22, 20);
      var FLAKES = [30, 70, 58, 92, 92, 66, 136, 80, 170, 64, 190, 100, 44, 120, 24, 180, 196, 150, 150, 124, 76, 104, 120, 60, 186, 190, 28, 220];
      c.fillStyle = '#ffffff'; for (i = 0; i < FLAKES.length; i += 2) circ(c, FLAKES[i], FLAKES[i + 1], 2.2);
      tag(c, 'born at Christmas', 110, 282);
    } else if (id === 'orbits') {
      c.fillStyle = '#141428'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#ffd84a'; circ(c, 110, 168, 22); c.fillStyle = 'rgba(255,216,74,0.25)'; circ(c, 110, 168, 32);
      nib(c, 'rgba(255,255,255,0.4)', 1.6); c.beginPath(); c.ellipse(110, 168, 80, 54, 0, 0, TAU); c.stroke();
      c.beginPath(); c.ellipse(110, 168, 50, 34, 0, 0, TAU); c.stroke();
      c.fillStyle = '#5a9ad8'; circ(c, 162, 127, 8); c.fillStyle = '#c8583a'; circ(c, 72, 192, 6);
      tag(c, 'gravity everywhere', 110, 282);
    } else if (id === 'prism') {
      c.fillStyle = '#20202e'; c.fillRect(18, 54, 184, 248);
      nib(c, '#ffffff', 5); sline(c, 22, 190, 92, 168);
      poly(c, [110, 110, 150, 210, 70, 210], 'rgba(200,230,250,0.55)');
      nib(c, 'rgba(255,255,255,0.8)', 2); c.beginPath(); c.moveTo(110, 110); c.lineTo(150, 210); c.lineTo(70, 210); c.closePath(); c.stroke();
      var rb = ['#ff4a4a', '#ff9a3a', '#ffe84a', '#5ad85a', '#4a9aff', '#8a5aff'];
      for (i = 0; i < 6; i++) { nib(c, rb[i], 4); sline(c, 128, 172 + i * 2, 200, 168 + i * 12); }
      tag(c, 'prisms and colours', 110, 282);
    } else if (id === 'springlaw') {
      /* three springs alike: none, one and two weights; each weight stretches its spring the same amount more */
      c.fillStyle = '#8a6a40'; c.fillRect(26, 70, 168, 10);
      spring(c, 50, 80, 130, 18, 5, SPRING, 3); c.fillStyle = SPRING; circ(c, 50, 132, 3);
      spring(c, 110, 80, 166, 18, 5, SPRING, 3); weight(c, 110, 166, 1.1);
      spring(c, 170, 80, 202, 18, 5, SPRING, 3); weight(c, 170, 202, 1.1); weight(c, 170, 202 + 16.5, 1.1);
      nib(c, 'rgba(216,90,74,0.8)', 2); sline(c, 30, 130, 190, 130); sline(c, 90, 166, 190, 166); sline(c, 150, 202, 190, 202);
      tag(c, 'twice the stretch', 110, 282);
    } else if (id === 'cells') {
      /* a microscope, and a round view of cork, full of little boxes */
      c.fillStyle = '#5a4a3a'; rr(c, 30, 236, 70, 12, 4);
      c.fillStyle = '#8a6a40'; c.fillRect(74, 150, 10, 88);
      c.fillStyle = '#b89a40'; c.fillRect(38, 196, 46, 6);
      c.fillStyle = '#e8d0a0'; ell(c, 58, 196, 10, 3);
      nib(c, '#8a6a40', 6); sline(c, 78, 160, 62, 148);
      nib(c, '#3a3a44', 14); sline(c, 58, 178, 50, 108);
      nib(c, '#3a3a44', 8); sline(c, 58, 178, 59, 190);
      c.fillStyle = '#b89a40'; rr(c, 40, 96, 18, 10, 3);
      c.fillStyle = '#f4e8d0'; circ(c, 148, 150, 46);
      c.save(); c.beginPath(); c.arc(148, 150, 46, 0, TAU); c.clip();
      nib(c, '#a8784a', 2.4);
      for (i = 0; i < 9; i++) for (var k = 0; k < 6; k++) { var bx = 104 + k * 18 + (i % 2) * 9, by = 106 + i * 11; c.strokeRect(bx, by, 16, 10); }
      c.restore();
      nib(c, '#5a5a64', 4); c.beginPath(); c.arc(148, 150, 46, 0, TAU); c.stroke();
      tag(c, 'cells in cork', 110, 282);
    } else if (id === 'airpump') {
      /* a glass bell jar on a stand, with a pump below and its handle */
      c.fillStyle = '#8a6a40'; c.fillRect(40, 190, 140, 12); c.fillRect(66, 202, 10, 50); c.fillRect(144, 202, 10, 50);
      c.fillStyle = 'rgba(200,226,246,0.6)'; c.beginPath(); c.moveTo(70, 190); c.lineTo(70, 130); c.arc(110, 130, 40, Math.PI, 0); c.lineTo(150, 190); c.closePath(); c.fill();
      nib(c, 'rgba(120,160,190,0.9)', 2); c.beginPath(); c.moveTo(70, 190); c.lineTo(70, 130); c.arc(110, 130, 40, Math.PI, 0); c.lineTo(150, 190); c.stroke();
      c.fillStyle = '#b89a40'; circ(c, 110, 86, 6);
      c.fillStyle = '#9aa4ae'; c.fillRect(100, 202, 20, 44);
      nib(c, '#5a6470', 4); sline(c, 110, 246, 150, 262); c.fillStyle = '#5a6470'; circ(c, 150, 262, 5);
      nib(c, 'rgba(255,255,255,0.7)', 2); sline(c, 80, 178, 80, 136);
      tag(c, 'an air pump', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a3040';
  var IX = { arc: 238, gal: 284, 'new': 330, hoo: 376 }, IY = 86;
  var WX = { arc: 222, gal: 310, 'new': 222, hoo: 310 }, WY = { arc: 140, gal: 140, 'new': 206, hoo: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far the screw has turned, 0 to 1, again and again */
  function lift(t) { return (beat(t) * 3) % 1; }
  /* how far down the ramp the ball has rolled, 0 to 1: speeding up, as a falling thing does */
  function roll(t) { var p = clamp(beat(t) / 0.8, 0, 1); return p * p; }
  /* how far round the Sun the planet has gone, 0 to 1 */
  function orbit(t) { return beat(t); }
  /* how many weights hang on the spring (none, then 1, then 2) and how many weights' worth it has stretched, easing to n */
  function stretch(t) { var p = beat(t), n = Math.min(2, Math.floor(p * 3)), f = clamp((p * 3 - n) / 0.25, 0, 1); return { n: n, s: n === 0 ? 0 : n - 1 + ease(f) }; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#eef0f6', '#e0e4ee');
    var i;
    if (k === 'arc') {
      c.fillStyle = SEA; c.fillRect(x, y + 48, 34, 14); c.fillStyle = SEA; c.fillRect(x + 62, y + 12, 22, 8);
      var lp = lit ? lift(t) : 0;
      waterScrew(c, x + 12, y + 52, x + 66, y + 16, 14, lp, 1.6);
      if (lit) { c.fillStyle = BLUE; for (i = 0; i < 3; i++) { var u = (lp + i / 3) % 1; circ(c, x + 14 + u * 52, y + 51 - u * 34, 2.4); } }
    } else if (k === 'gal') {
      poly(c, [x + 4, y + 14, x + 80, y + 54, x + 4, y + 54], '#c8a070');
      var rp = lit ? roll(t) : 0;
      c.fillStyle = '#d85a4a'; circ(c, x + 10 + rp * 64, y + 8 + 3 + rp * 64 * 40 / 76, 5);
    } else if (k === 'new') {
      c.fillStyle = '#141428'; c.fillRect(x, y, WW, WH);
      c.fillStyle = '#ffd84a'; circ(c, x + 42, y + 31, 8);
      nib(c, 'rgba(255,255,255,0.35)', 1); c.beginPath(); c.ellipse(x + 42, y + 31, 32, 20, 0, 0, TAU); c.stroke();
      var a = (lit ? orbit(t) : 0.15) * TAU;
      c.fillStyle = BLUE; circ(c, x + 42 + Math.cos(a) * 32, y + 31 + Math.sin(a) * 20, 4);
    } else {
      c.fillStyle = '#8a6a40'; c.fillRect(x + 10, y + 3, 64, 5);
      var st = lit ? stretch(t) : { n: 0, s: 0 }, L = 10 + 11 * st.s;
      spring(c, x + 42, y + 8, y + 8 + L, 14, 4, SPRING, 2);
      if (st.n > 0) weight(c, x + 42, y + 8 + L, 0.65); else { c.fillStyle = SPRING; circ(c, x + 42, y + 9 + L, 2); }
      if (st.n > 1) weight(c, x + 42, y + 8 + L + 10, 0.65);
    }
    c.restore();
  }
  var SAY = { arc: 'a screw lifting water', gal: 'a ball rolling down', 'new': 'a planet going round', hoo: 'a spring stretching' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-forcepioneers', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef0f6'; circ(c, x, y, 15);
    c.lineCap = 'round';
    if (k === 'arc') waterScrew(c, x - 10, y + 7, x + 10, y - 7, 7, 0.2, 1.2);
    else if (k === 'gal') { poly(c, [x - 11, y - 6, x + 11, y + 8, x - 11, y + 8], '#c8a070'); c.fillStyle = '#d85a4a'; circ(c, x - 4, y - 5, 3.4); }
    else if (k === 'new') { c.fillStyle = '#ffd84a'; circ(c, x, y, 4); nib(c, 'rgba(42,48,64,0.6)', 1); c.beginPath(); c.ellipse(x, y, 11, 7, 0, 0, TAU); c.stroke(); c.fillStyle = BLUE; circ(c, x + 9, y - 4, 2.4); }
    else { c.fillStyle = '#8a6a40'; c.fillRect(x - 8, y - 12, 16, 3); spring(c, x, y - 9, y + 1, 10, 3, SPRING, 1.6); weight(c, x, y, 0.62); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Who found it out?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.ForcePioneers = GG.dr.kit('forcepioneers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.lift = lift; SET.roll = roll; SET.orbit = orbit; SET.stretch = stretch;
  GG.pickTable(SET, {
    key: 'forcepioneers', pre: 'uh', per: PER_DAY, order: order, qs: QS, facts: GG.FORCEPIONEERS_FACTS, next: 'nextCard',
    intro: 'Here are four people who found out how things move, float, fall and stretch.',
    q: 'Who found it out?',
    run: 'Off to find out\u2026', more: 'And a question about the force finders:',
    at: 'the force finders board'
  });
  GG.tableBase(SET, { label: ['FORCE FINDERS', 'force finders board'], prompt: ['Tap to meet four people behind forces', 'Tap to look at today\u2019s force finders cards'], spot: [306, -300, -1180, 14, true, 2], key: 'forcepioneers', pre: 'uh', hint: 'Near here there is a force finders board. Is each card about Archimedes, Galileo, Newton or Hooke?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold spring on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2a3040'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -46); c.lineTo(0, -43);
      for (var i = 0; i < 8; i++) c.lineTo(i % 2 ? -6 : 6, -41 + i * 2.4);
      c.lineTo(0, -21); c.stroke();
      c.fillStyle = '#ffd84a'; c.fillRect(-6, -23, 12, 5);
    }], draw: ['uh-stage', GG.dr.scene(SET, 'screen-forcepioneers', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
