/* Guin's Garden - v1.377: Bronze, brass, steel or pewter?

   A board of four alloys, metals mixed with other elements: on the left
   of the card, a picture about one of them: bronze (copper with some tin;
   big church bells are cast from bell metal, a bronze with nearly a
   quarter tin; the Bronze Age began around 3000 BC; with about 5 per cent
   tin it is harder than copper and melts at a lower temperature), brass
   (copper and zinc, often about two thirds copper; golden, the more so the
   more copper; trumpets, trombones and many saxophones, doorknobs, locks,
   hinges and gears), steel (iron with a little carbon; bridges, pylons,
   girders and bicycle chains; stainless steel with chromium does not
   rust) or pewter (mostly tin, soft, melting at only about 170 to 230
   degrees Celsius; little figures and models; a pewter bell does not ring
   clearly unless it is cooled in liquid nitrogen); on the right, four
   little windows, where the card's one lights up in gold and comes to
   life. Each day three cards come up, one at a time, out of twelve, and
   she says which it is. The materials boards have metals, non-metals and
   metalloids and the families of elements, but none on alloys.
   Checked (December 2026):
   - Royal Society of Chemistry, periodic table, tin: alloys of tin
     include soft solder, pewter, bronze and phosphor bronze; when copper
     was alloyed with around 5 per cent of tin it produced bronze, which
     melted at a lower temperature and was harder than copper; the
     peoples of Egypt, Mesopotamia and the Indus valley started using it
     around 3000 BC, and the Bronze Age is a recognised stage of
     civilisation.
   - University of Cambridge, Department of Materials Science and
     Metallurgy, Metallurgy of Bronze Bells: copper with about 22 to 24
     per cent tin is often known as bell metal, and has a pleasing sound
     quality when struck.
   - Wikipedia, Brass: an alloy of copper and zinc, generally about two
     thirds copper and one third zinc; brasses with more copper are softer
     and more golden, those with more zinc more silvery; used for
     musical instruments such as horns and bells (trumpets, trombones and
     many saxophones), for drawer pulls and doorknobs, locks, hinges and
     gears, where low friction and resistance to corrosion are needed;
     more malleable than bronze; brass is not ferromagnetic.
   - Royal Society of Chemistry, periodic table, iron: ordinary carbon
     steel is an alloy of iron with carbon, from about 0.1 per cent in
     mild steel to 2 per cent in high-carbon steels; alloy steels have
     nickel, chromium, vanadium, tungsten or manganese too; steel is used
     for bridges, electricity pylons, bicycle chains and cutting tools,
     and for girders; stainless steel has at least 10.5 per cent chromium
     and resists corrosion well.
   - University of Cambridge, Department of Materials Science and
     Metallurgy, Stainless steels: a film of chromium oxide only about 1
     to 2 nanometres thick protects it, and the film is regenerating.
   - Wikipedia, Pewter: a malleable alloy of 85 to 99 per cent tin, with
     antimony, copper and bismuth; it melts at around 170 to 230 degrees
     Celsius; soft, it can be cast, hammered, turned, spun and engraved;
     used for statuettes, figurines, game figures and models; a pewter
     bell does not ring clearly unless it is cooled in liquid nitrogen,
     which hardens it.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.alloys = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,50,56,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9165;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'brz', name: 'Bronze', short: 'Bronze', secret: 'Copper and tin' },
    { id: 'brs', name: 'Brass', short: 'Brass', secret: 'Copper and zinc' },
    { id: 'stl', name: 'Steel', short: 'Steel', secret: 'Iron and carbon' },
    { id: 'pwt', name: 'Pewter', short: 'Pewter', secret: 'Mostly tin' }
  ];
  var CARDS = [
    { id: 'churchbell', k: 'brz', name: 'Big church bells', ask: 'Big church bells are cast from bell metal: copper with nearly a quarter tin, which rings out when it is struck.',
      says: 'Bronze! Bell metal is a bronze with about 22 to 24 per cent tin.' },
    { id: 'wholeage', k: 'brz', name: 'A whole age', ask: 'People in Egypt, Mesopotamia and the Indus valley began using it about 5,000 years ago, and an age is named after it.',
      says: 'Bronze! The Bronze Age began around 3000 BC.' },
    { id: 'harder', k: 'brz', name: 'Harder than copper', ask: 'Mixing about 5 parts in 100 of tin into copper made this metal, which is harder than copper.',
      says: 'Bronze! It also melts at a lower temperature than copper.' },
    { id: 'trumpets', k: 'brs', name: 'Trumpets and horns', ask: 'Trumpets, trombones and many saxophones are made of it.',
      says: 'Brass! That is why trumpets and trombones are called brass instruments.' },
    { id: 'golden', k: 'brs', name: 'Looks like gold', ask: 'A golden metal, often made of about two parts copper to one part zinc.',
      says: 'Brass! The more copper it has, the softer and more golden it is.' },
    { id: 'doorknob', k: 'brs', name: 'Doorknobs and locks', ask: 'Doorknobs, locks, hinges and little gears are often made of this easy-to-shape metal.',
      says: 'Brass! Its parts slide past each other with very little friction.' },
    { id: 'pylons', k: 'stl', name: 'Bridges and pylons', ask: 'Girders for bridges and tall buildings, and electricity pylons, are made of it.',
      says: 'Steel! It is iron with a little carbon in it, from about 0.1 to 2 per cent.' },
    { id: 'chains', k: 'stl', name: 'Bicycle chains', ask: 'Bicycle chains and cutting tools are made of it.',
      says: 'Steel! Some kinds have nickel or chromium mixed in too.' },
    { id: 'rustfree', k: 'stl', name: 'Rust-free shine', ask: 'A shiny kind of it, with chromium added, does not rust.',
      says: 'Steel! Stainless steel is covered by a film of chromium oxide, far too thin to see.' },
    { id: 'figures', k: 'pwt', name: 'Little figures', ask: 'Little figures, game pieces and models are cast from this soft metal.',
      says: 'Pewter! It is mostly tin, with a little antimony, copper and bismuth.' },
    { id: 'lowmelt', k: 'pwt', name: 'Easy to melt', ask: 'It melts at only about 170 to 230 degrees Celsius, and it can be cast, hammered and engraved.',
      says: 'Pewter! Tin makes up 85 to 99 per cent of it.' },
    { id: 'quietbell', k: 'pwt', name: 'A quiet bell', ask: 'A bell made of it does not ring clearly, unless it is first made very, very cold.',
      says: 'Pewter! It is soft, but cooling it in liquid nitrogen makes it harder, and then it rings.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'bronzeq', q: 'What is bronze made of?',
      opts: ['Copper and tin', 'Iron and carbon', 'Copper and zinc'], right: 0,
      why: 'Bronze is copper with some tin in it.' },
    { id: 'brassq', q: 'What is brass made of?',
      opts: ['Copper and zinc', 'Tin and gold', 'Iron and carbon'], right: 0,
      why: 'Brass is copper and zinc, often about two thirds copper.' },
    { id: 'ironq', q: 'Which of these is mostly iron?',
      opts: ['Steel', 'Pewter', 'Bronze'], right: 0,
      why: 'Steel is iron with a little carbon in it.' },
    { id: 'ageq', q: 'About when did people start using bronze?',
      opts: ['Around 3000 BC', 'Around AD 1900', 'Last year'], right: 0,
      why: 'People in Egypt, Mesopotamia and the Indus valley started using bronze around 3000 BC.' },
    { id: 'chromq', q: 'What is added to steel to make stainless steel?',
      opts: ['Chromium', 'Gold', 'Sand'], right: 0,
      why: 'Stainless steel has at least 10.5 per cent chromium in it.' },
    { id: 'hornq', q: 'Which of these is made of brass?',
      opts: ['A trumpet', 'A bridge girder', 'An electricity pylon'], right: 0,
      why: 'Trumpets are made of brass. Girders and pylons are made of steel.' },
    { id: 'tinq', q: 'What is pewter mostly made of?',
      opts: ['Tin', 'Iron', 'Carbon'], right: 0,
      why: 'Pewter is 85 to 99 per cent tin.' },
    { id: 'alloyq', q: 'What is an alloy?',
      opts: ['A metal mixed with other elements', 'A kind of rock', 'A shiny gas'], right: 0,
      why: 'An alloy is a metal mixed with other elements, like copper with tin, which makes bronze.' }
  ];
  GG.ALLOYS_FACTS = [
    'An alloy is a metal mixed with other elements. Bronze, brass, steel and pewter are all alloys.',
    'Bronze is copper with some tin in it. With about 5 per cent tin, it is harder than copper and melts at a lower temperature.',
    'People in Egypt, Mesopotamia and the Indus valley started using bronze around 3000 BC. That time is called the Bronze Age.',
    'Bell metal is a bronze with about 22 to 24 per cent tin, and it has a pleasing sound when it is struck.',
    'Brass is copper and zinc, often about two thirds copper and one third zinc.',
    'Brass with more copper in it is softer and more golden. Brass with more zinc in it looks more silvery.',
    'Trumpets, trombones and many saxophones are made of brass, and so are doorknobs, locks, hinges and little gears.',
    'Brass is not magnetic, so a magnet does not stick to it.',
    'Carbon steel is iron with a little carbon in it, from about 0.1 per cent in mild steel to 2 per cent in high-carbon steel.',
    'Steel is used for bridges, electricity pylons, girders and bicycle chains.',
    'Stainless steel has at least 10.5 per cent chromium in it, which stops it rusting.',
    'Stainless steel is covered by a film of chromium oxide only one or two millionths of a millimetre thick, and the film forms again if it is scratched.',
    'Pewter is mostly tin, 85 to 99 per cent, with a little antimony, copper and bismuth.',
    'Pewter melts at only about 170 to 230 degrees Celsius, and it can be cast, hammered, spun and engraved.',
    'Pewter is soft, so a pewter bell does not ring clearly, unless it is cooled in liquid nitrogen, which makes it harder.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3238';
  var BZ = '#c0804a', BZ_D = '#8a5a2e', BS = '#e0b840', BS_D = '#a88420', ST = '#a4aeb8', ST_D = '#6a7480', PW = '#b8bcc0', PW_D = '#84888c', CU = '#d8784a', TN = '#d0d4d8';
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
  /* a bell hanging from (x, y), s big, swung by a (radians) */
  function bell(c, x, y, s, a, col, dark) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = dark; rr(c, -6 * s, -4 * s, 12 * s, 8 * s, 3 * s);
    c.fillStyle = col; c.beginPath(); c.moveTo(-12 * s, 4 * s); c.quadraticCurveTo(-14 * s, 30 * s, -26 * s, 44 * s); c.lineTo(26 * s, 44 * s); c.quadraticCurveTo(14 * s, 30 * s, 12 * s, 4 * s); c.quadraticCurveTo(0, -2 * s, -12 * s, 4 * s); c.fill();
    c.fillStyle = dark; rr(c, -28 * s, 41 * s, 56 * s, 6 * s, 3 * s);
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.moveTo(-7 * s, 8 * s); c.quadraticCurveTo(-9 * s, 28 * s, -17 * s, 40 * s); c.lineTo(-12 * s, 40 * s); c.quadraticCurveTo(-5 * s, 28 * s, -3 * s, 8 * s); c.fill();
    c.fillStyle = dark; circ(c, 0, 50 * s, 5 * s);
    c.restore();
  }
  /* a trumpet, its mouthpiece at (x, y), pointing right, s big */
  function trumpet(c, x, y, s, col, dark) {
    c.save(); c.translate(x, y); c.scale(s, s);
    nib(c, col, 5); c.beginPath(); c.moveTo(0, 0); c.lineTo(70, 0); c.moveTo(14, 0); c.quadraticCurveTo(10, 18, 30, 18); c.lineTo(56, 18); c.quadraticCurveTo(66, 18, 66, 8); c.stroke();
    c.fillStyle = col; c.beginPath(); c.moveTo(66, -3); c.quadraticCurveTo(86, -4, 96, -18); c.lineTo(96, 18); c.quadraticCurveTo(86, 4, 66, 3); c.closePath(); c.fill();
    c.fillStyle = dark; ell(c, 96, 0, 3, 18);
    c.fillStyle = dark; for (var i = 0; i < 3; i++) { c.fillRect(32 + i * 9, -12, 5, 14); c.fillStyle = col; circ(c, 34.5 + i * 9, -14, 3.4); c.fillStyle = dark; }
    c.fillStyle = dark; rr(c, -6, -3.5, 8, 7, 2);
    c.restore();
  }
  /* a steel truss bridge from x0 to x1, its deck at y */
  function bridge(c, x0, x1, y, h) {
    var n = 6, w = (x1 - x0) / n, i;
    c.fillStyle = ST_D; c.fillRect(x0, y, x1 - x0, 5);
    nib(c, ST, 3); c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + w, y - h); c.lineTo(x1 - w, y - h); c.lineTo(x1, y);
    for (i = 1; i < n; i++) { c.moveTo(x0 + i * w, y); c.lineTo(x0 + i * w, y - h); }
    for (i = 1; i < n - 1; i++) { c.moveTo(x0 + i * w, y - h); c.lineTo(x0 + (i + (i < n / 2 ? 1 : -1) * 1) * w, y); }
    c.stroke();
  }
  /* an electricity pylon standing on (x, y), h tall */
  function pylon(c, x, y, h) {
    nib(c, ST_D, 2.4); var i;
    c.beginPath(); c.moveTo(x - h * 0.22, y); c.lineTo(x - 3, y - h); c.lineTo(x + 3, y - h); c.lineTo(x + h * 0.22, y);
    for (i = 1; i < 5; i++) { var yy = y - h * i / 5, ww = h * 0.22 * (1 - i / 5) + 3; c.moveTo(x - ww, yy); c.lineTo(x + ww, yy); }
    c.moveTo(x - h * 0.3, y - h * 0.8); c.lineTo(x + h * 0.3, y - h * 0.8); c.moveTo(x - h * 0.24, y - h * 0.62); c.lineTo(x + h * 0.24, y - h * 0.62);
    c.stroke();
  }
  /* a little sitting cat figure on a round stand, s big */
  function catFigure(c, x, y, s, col, dark) {
    c.fillStyle = dark; ell(c, x, y, 22 * s, 6 * s);
    c.fillStyle = col; ell(c, x, y - 20 * s, 15 * s, 20 * s);
    circ(c, x, y - 44 * s, 11 * s);
    c.beginPath(); c.moveTo(x - 10 * s, y - 48 * s); c.lineTo(x - 9 * s, y - 60 * s); c.lineTo(x - 2 * s, y - 53 * s); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 10 * s, y - 48 * s); c.lineTo(x + 9 * s, y - 60 * s); c.lineTo(x + 2 * s, y - 53 * s); c.closePath(); c.fill();
    nib(c, col, 5 * s); c.beginPath(); c.moveTo(x + 12 * s, y - 6 * s); c.quadraticCurveTo(x + 30 * s, y - 8 * s, x + 26 * s, y - 28 * s); c.stroke();
    c.fillStyle = dark; circ(c, x - 4 * s, y - 45 * s, 1.6 * s); circ(c, x + 4 * s, y - 45 * s, 1.6 * s);
    c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, x - 6 * s, y - 24 * s, 3 * s, 9 * s, 0.2);
  }
  function ingot(c, x, y, w, h, col, dark) {
    poly(c, [x - w / 2, y, x - w / 2 + 8, y - h, x + w / 2 - 8, y - h, x + w / 2, y], col);
    poly(c, [x - w / 2 + 8, y - h, x - w / 2 + 14, y - h - 8, x + w / 2 - 2, y - h - 8, x + w / 2 - 8, y - h], 'rgba(255,255,255,0.35)');
    nib(c, dark, 1.4); c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2 + 8, y - h); c.lineTo(x + w / 2 - 8, y - h); c.lineTo(x + w / 2, y); c.closePath(); c.stroke();
  }
  function snowflake(c, x, y, r, col) {
    nib(c, col, 2.2);
    for (var i = 0; i < 6; i++) { var a = i / 6 * TAU; sline(c, x, y, x + Math.cos(a) * r, y + Math.sin(a) * r); sline(c, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, x + Math.cos(a + 0.5) * r * 0.8, y + Math.sin(a + 0.5) * r * 0.8); }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#eef0f4', '#e0e4ea');
    if (id === 'churchbell') {
      /* a bell hanging in the arch of a church tower */
      backdrop(c, 18, 54, 184, 248, '#bcdcf4', '#e8f2fa');
      c.fillStyle = '#d8c8a8'; c.fillRect(30, 70, 160, 196);
      c.fillStyle = '#5a6a8a'; c.beginPath(); c.moveTo(56, 252); c.lineTo(56, 130); c.arc(110, 130, 54, Math.PI, 0); c.lineTo(164, 252); c.closePath(); c.fill();
      c.fillStyle = '#8a6a4a'; c.fillRect(56, 92, 108, 8);
      bell(c, 110, 104, 1.7, 0.08, BZ, BZ_D);
      c.fillStyle = '#c0b090'; c.fillRect(30, 252, 160, 14);
      tag(c, 'big church bells', 110, 282);
    } else if (id === 'wholeage') {
      /* a long time line, with a bronze pot and a pin at its start */
      nib(c, INK, 3); sline(c, 34, 200, 186, 200);
      for (i = 0; i < 6; i++) sline(c, 40 + i * 28, 194, 40 + i * 28, 206);
      c.fillStyle = GOLD; circ(c, 40, 200, 8); c.fillStyle = INK; circ(c, 40, 200, 3);
      c.fillStyle = BZ; c.beginPath(); c.moveTo(48, 160); c.quadraticCurveTo(40, 120, 60, 106); c.lineTo(92, 106); c.quadraticCurveTo(112, 120, 104, 160); c.closePath(); c.fill();
      c.fillStyle = BZ_D; c.fillRect(56, 100, 40, 8);
      nib(c, BZ_D, 2); for (i = 0; i < 3; i++) sline(c, 50, 122 + i * 10, 102, 122 + i * 10);
      nib(c, BZ, 4); sline(c, 130, 110, 178, 164); c.fillStyle = BZ; circ(c, 128, 108, 7); nib(c, BZ_D, 2); c.beginPath(); c.arc(128, 108, 4, 0, TAU); c.stroke();
      word(c, '5,000 years ago', 110, 236, INK, 17);
      tag(c, 'a whole age', 110, 282);
    } else if (id === 'harder') {
      /* a copper bar and a little tin bar make a bronze bar */
      ingot(c, 62, 142, 70, 28, CU, '#a0502a');
      ingot(c, 158, 142, 44, 20, TN, '#8a9098');
      word(c, '+', 116, 124, INK, 30);
      word(c, '=', 110, 176, INK, 30);
      ingot(c, 110, 246, 96, 32, BZ, BZ_D);
      tag(c, 'harder than copper', 110, 282);
    } else if (id === 'trumpets') {
      trumpet(c, 30, 140, 1.5, BS, BS_D);
      nib(c, BS_D, 3); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(176, 140, 12 + i * 10, -0.6, 0.6); c.stroke(); }
      c.save(); c.translate(70, 240); c.scale(0.9, 0.9); c.rotate(-0.15);
      nib(c, BS, 6); c.beginPath(); c.arc(30, 0, 26, 0, TAU); c.stroke(); c.beginPath(); c.arc(30, 0, 14, 0, TAU); c.stroke();
      c.fillStyle = BS; c.beginPath(); c.moveTo(52, -14); c.lineTo(82, -30); c.lineTo(82, 10); c.closePath(); c.fill();
      c.restore();
      tag(c, 'trumpets and horns', 110, 282);
    } else if (id === 'golden') {
      /* a gleaming golden bar with a twinkle */
      c.fillStyle = '#3a3e48'; c.fillRect(18, 54, 184, 248);
      ingot(c, 110, 214, 140, 54, BS, BS_D);
      c.fillStyle = '#ffffff';
      for (i = 0; i < 3; i++) { var sx = 66 + i * 46, sy = 150 - (i % 2) * 30, r = 10 - i * 2; c.beginPath(); c.moveTo(sx, sy - r); c.lineTo(sx + r * 0.25, sy - r * 0.25); c.lineTo(sx + r, sy); c.lineTo(sx + r * 0.25, sy + r * 0.25); c.lineTo(sx, sy + r); c.lineTo(sx - r * 0.25, sy + r * 0.25); c.lineTo(sx - r, sy); c.lineTo(sx - r * 0.25, sy - r * 0.25); c.closePath(); c.fill(); }
      tag(c, 'looks like gold', 110, 282);
    } else if (id === 'doorknob') {
      /* a door with a golden knob, a lock plate and hinges */
      c.fillStyle = '#9a6a3e'; c.fillRect(40, 64, 130, 210);
      c.fillStyle = '#b07a48'; c.fillRect(54, 80, 102, 76); c.fillRect(54, 172, 102, 88);
      c.fillStyle = BS; c.fillRect(36, 92, 10, 26); c.fillRect(36, 220, 10, 26);
      c.fillStyle = BS_D; rr(c, 132, 160, 18, 46, 6); c.fillStyle = BS; circ(c, 141, 172, 11);
      c.fillStyle = 'rgba(255,255,255,0.6)'; circ(c, 137, 168, 3.4);
      c.fillStyle = '#2a2420'; circ(c, 141, 194, 3); c.fillRect(140, 194, 2.4, 8);
      tag(c, 'doorknobs and locks', 110, 282);
    } else if (id === 'pylons') {
      backdrop(c, 18, 54, 184, 248, '#bcdcf4', '#e8f2fa');
      c.fillStyle = '#7ab0d8'; c.fillRect(18, 230, 184, 74);
      c.fillStyle = '#8ab060'; c.fillRect(18, 214, 40, 20); c.fillRect(162, 214, 40, 20);
      /* two pylons on the far hills, their wires between, and a bridge over the river */
      c.fillStyle = '#a8c888'; c.beginPath(); c.moveTo(18, 214); c.quadraticCurveTo(60, 150, 110, 196); c.quadraticCurveTo(160, 150, 202, 214); c.closePath(); c.fill();
      pylon(c, 56, 178, 104); pylon(c, 164, 178, 104);
      nib(c, '#5a6470', 1.2); c.beginPath(); c.moveTo(25, 95); c.quadraticCurveTo(110, 122, 195, 95); c.moveTo(30, 113); c.quadraticCurveTo(110, 140, 190, 113); c.stroke();
      bridge(c, 30, 190, 218, 44);
      tag(c, 'bridges and pylons', 110, 282);
    } else if (id === 'chains') {
      /* a bicycle, its chain running round the two cogs */
      nib(c, INK, 5); c.beginPath(); c.arc(60, 206, 38, 0, TAU); c.stroke(); c.beginPath(); c.arc(162, 206, 38, 0, TAU); c.stroke();
      nib(c, '#d85a4a', 5); c.beginPath(); c.moveTo(60, 206); c.lineTo(104, 210); c.lineTo(140, 156); c.lineTo(84, 156); c.closePath(); c.moveTo(140, 156); c.lineTo(162, 206); c.moveTo(84, 156); c.lineTo(80, 140); c.moveTo(140, 156); c.lineTo(136, 136); c.stroke();
      nib(c, INK, 4); sline(c, 70, 140, 90, 140); sline(c, 128, 132, 146, 134);
      c.fillStyle = ST; circ(c, 104, 210, 12); circ(c, 60, 206, 7);
      nib(c, ST_D, 3); c.beginPath(); c.moveTo(104, 198); c.lineTo(60, 199); c.moveTo(104, 222); c.lineTo(60, 213); c.stroke();
      nib(c, '#ffffff', 1.2); for (i = 0; i < 6; i++) { sline(c, 66 + i * 7, 198.5, 66 + i * 7, 200); sline(c, 66 + i * 7, 214 + i * 1.2, 66 + i * 7, 215.5 + i * 1.2); }
      tag(c, 'bicycle chains', 110, 282);
    } else if (id === 'rustfree') {
      /* a shiny sink and tap beside a rusty old nail */
      c.fillStyle = '#e8ecf0'; c.fillRect(18, 190, 184, 114);
      c.fillStyle = ST; rr(c, 40, 176, 140, 70, 14);
      c.fillStyle = ST_D; rr(c, 52, 186, 116, 50, 12);
      c.fillStyle = '#cfd6de'; rr(c, 56, 190, 108, 42, 10);
      nib(c, ST, 9); c.beginPath(); c.moveTo(110, 178); c.lineTo(110, 120); c.quadraticCurveTo(110, 100, 132, 100); c.lineTo(140, 100); c.stroke();
      c.fillStyle = 'rgba(140,190,230,0.9)'; ell(c, 140, 118, 3, 5); ell(c, 140, 140, 3, 5);
      c.fillStyle = '#ffffff'; for (i = 0; i < 3; i++) { var gx = 64 + i * 40, gy = 196 + (i % 2) * 10; c.fillRect(gx - 0.9, gy - 5, 1.8, 10); c.fillRect(gx - 5, gy - 0.9, 10, 1.8); }
      nib(c, '#a8502a', 4); sline(c, 28, 270, 70, 262); c.fillStyle = '#8a4020'; ell(c, 26, 270, 5, 3);
      tag(c, 'rust-free shine', 110, 282);
    } else if (id === 'figures') {
      /* a little cat and a castle on a shelf, both in soft grey metal */
      c.fillStyle = '#a07040'; c.fillRect(18, 236, 184, 14);
      catFigure(c, 70, 232, 1.5, PW, PW_D);
      c.fillStyle = PW; c.fillRect(124, 160, 56, 72);
      for (i = 0; i < 4; i++) c.fillRect(124 + i * 15, 148, 10, 14);
      c.fillStyle = PW_D; rr(c, 144, 196, 16, 36, 8);
      c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(128, 166, 6, 60);
      tag(c, 'little figures', 110, 282);
    } else if (id === 'lowmelt') {
      /* a thermometer at about 200 degrees, and a star mould filled with grey metal */
      c.fillStyle = '#ffffff'; rr(c, 40, 70, 34, 170, 14); c.fillStyle = '#e85a4a'; circ(c, 57, 228, 14); c.fillRect(53, 118, 8, 110);
      nib(c, INK, 1.6); for (i = 0; i < 6; i++) sline(c, 64, 92 + i * 22, 70, 92 + i * 22);
      word(c, 'about 200 \u00b0C', 140, 104, INK, 17);
      c.fillStyle = '#8a6a4a'; rr(c, 92, 150, 98, 92, 10);
      c.fillStyle = PW; c.beginPath();
      for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i / 10 * TAU, rad = i % 2 ? 16 : 36; if (i) c.lineTo(141 + Math.cos(a) * rad, 196 + Math.sin(a) * rad); else c.moveTo(141 + Math.cos(a) * rad, 196 + Math.sin(a) * rad); }
      c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, 134, 186, 5, 3);
      tag(c, 'easy to melt', 110, 282);
    } else if (id === 'quietbell') {
      /* a grey bell that only goes tink, and a snowflake for very, very cold */
      bell(c, 96, 86, 2.2, 0, PW, PW_D);
      nib(c, PW_D, 2); c.beginPath(); c.arc(96, 196, 70, -0.3, 0.3); c.stroke();
      snowflake(c, 170, 100, 20, '#6ab0e8');
      tag(c, 'a quiet bell', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e3238';
  var IX = { brz: 238, brs: 284, stl: 330, pwt: 376 }, IY = 86;
  var WX = { brz: 222, brs: 310, stl: 222, pwt: 310 }, WY = { brz: 140, brs: 140, stl: 206, pwt: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far the bronze bell is swung, in radians, and the sound going out (0 to 1) */
  function swing(t) { var p = beat(t); return { a: 0.32 * Math.sin(p * TAU * 2), ring: (p * 2) % 1 }; }
  /* the trumpet's notes going out, 0 to 1, three times in each go */
  function toot(t) { return (beat(t) * 3) % 1; }
  /* how far the train has gone across the bridge, 0 at the left to 1 at the right */
  function cross(t) { return ease(clamp(beat(t) / 0.85, 0, 1)); }
  /* the shine running across the pewter cat, 0 to 1 */
  function shine(t) { return clamp(beat(t) / 0.6, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#eef0f4', '#e0e4ea');
    var i;
    if (k === 'brz') {
      var sw = lit ? swing(t) : { a: 0, ring: 0 };
      c.fillStyle = '#8a6a4a'; c.fillRect(x + 22, y + 4, 40, 4);
      bell(c, x + 42, y + 8, 0.82, sw.a, BZ, BZ_D);
      if (lit) { nib(c, 'rgba(192,128,74,' + (1 - sw.ring).toFixed(2) + ')', 2); c.beginPath(); c.arc(x + 42, y + 34, 26 + sw.ring * 14, -0.5, 0.5); c.stroke(); c.beginPath(); c.arc(x + 42, y + 34, 26 + sw.ring * 14, Math.PI - 0.5, Math.PI + 0.5); c.stroke(); }
    } else if (k === 'brs') {
      trumpet(c, x + 6, y + 30, 0.62, BS, BS_D);
      if (lit) { var tp = toot(t); nib(c, 'rgba(168,132,32,' + (1 - tp).toFixed(2) + ')', 2); c.beginPath(); c.arc(x + 66, y + 30, 6 + tp * 14, -0.7, 0.7); c.stroke(); }
    } else if (k === 'stl') {
      c.fillStyle = '#7ab0d8'; c.fillRect(x, y + 48, WW, 14);
      bridge(c, x + 4, x + 80, y + 46, 18);
      var tx = x - 26 + (lit ? cross(t) : 0.55) * (WW + 20);
      c.fillStyle = '#d85a4a'; rr(c, tx, y + 34, 22, 11, 3); rr(c, tx + 24, y + 36, 18, 9, 3);
      c.fillStyle = '#ffffff'; c.fillRect(tx + 4, y + 37, 5, 4); c.fillRect(tx + 12, y + 37, 5, 4);
      c.fillStyle = INK; circ(c, tx + 5, y + 46, 2.2); circ(c, tx + 17, y + 46, 2.2); circ(c, tx + 29, y + 46, 2.2); circ(c, tx + 38, y + 46, 2.2);
    } else {
      catFigure(c, x + 42, y + 58, 0.8, PW, PW_D);
      if (lit) { var sp = shine(t), sx = x + 22 + sp * 40; c.save(); c.globalAlpha = Math.sin(sp * Math.PI); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(sx, y + 6); c.lineTo(sx + 2, y + 12); c.lineTo(sx + 8, y + 14); c.lineTo(sx + 2, y + 16); c.lineTo(sx, y + 22); c.lineTo(sx - 2, y + 16); c.lineTo(sx - 8, y + 14); c.lineTo(sx - 2, y + 12); c.closePath(); c.fill(); c.restore(); }
    }
    c.restore();
  }
  var SAY = { brz: 'a big bell ringing', brs: 'a trumpet playing', stl: 'a train on a bridge', pwt: 'a little cat shining' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-alloys', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef0f4'; circ(c, x, y, 15);
    c.lineCap = 'round';
    if (k === 'brz') bell(c, x, y - 11, 0.4, 0, BZ, BZ_D);
    else if (k === 'brs') trumpet(c, x - 12, y, 0.25, BS, BS_D);
    else if (k === 'stl') bridge(c, x - 11, x + 11, y + 6, 10);
    else catFigure(c, x, y + 12, 0.38, PW, PW_D);
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which alloy is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Alloys = GG.dr.kit('alloys', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swing = swing; SET.toot = toot; SET.cross = cross; SET.shine = shine;
  GG.pickTable(SET, {
    key: 'alloys', pre: 'uf', per: PER_DAY, order: order, qs: QS, facts: GG.ALLOYS_FACTS, next: 'nextCard',
    intro: 'Here are four alloys: metals mixed with other elements.',
    q: 'Which is it?',
    run: 'Off to find out\u2026', more: 'And a question about alloys:',
    at: 'the bronze or brass board'
  });
  GG.tableBase(SET, { label: ['BRONZE OR BRASS', 'bronze or brass board'], prompt: ['Tap to look at metals made by mixing', 'Tap to look at today\u2019s bronze or brass cards'], spot: [304, -1180, 300, 14, true, 2], key: 'alloys', pre: 'uf', hint: 'Near here there is a bronze or brass board. Is each card about bronze, brass, steel or pewter?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold bell on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2e3238'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.moveTo(-5, -42); c.quadraticCurveTo(-6, -30, -12, -24); c.lineTo(12, -24); c.quadraticCurveTo(6, -30, 5, -42); c.quadraticCurveTo(0, -46, -5, -42); c.fill();
      c.fillStyle = '#e8b820'; c.fillRect(-13, -25, 26, 3); c.beginPath(); c.arc(0, -20, 2.4, 0, Math.PI * 2); c.fill();
    }], draw: ['uf-stage', GG.dr.scene(SET, 'screen-alloys', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
