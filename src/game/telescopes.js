/* Guin's Garden - v1.242: Refracting, reflecting or radio telescope?

   An observatory board: on the left of the card, a picture of a real
   telescope, like Galileo's, the Yerkes telescope, the Hubble or the James
   Webb Space Telescope, or a great radio dish; on the right, a dark board
   with three little signs along the top. Each day three cards come up, one
   at a time, out of twelve, and she says whether the telescope gathers its
   light with lenses (refracting), with curved mirrors (reflecting), or
   gathers radio waves with a dish (radio). Then gold lines show how it
   works: light bending through a lens to a point, light bouncing off a
   curved mirror back to a point, or radio waves bouncing off a dish up to
   its receiver.
   Every fact was checked (December 2026):
   - NASA Space Place, How Do Telescopes Work?: the first telescopes focused
     light by using pieces of curved, clear glass, called lenses; a
     telescope made with lenses is called a refracting telescope; a lens
     bends light passing through it; a big lens is very heavy; most
     telescopes, and all large telescopes, work by using curved mirrors to
     gather and focus light; a telescope that uses mirrors is called a
     reflecting telescope; unlike a lens, a mirror can be very thin; the
     Hubble Space Telescope; the James Webb Space Telescope, launched in
     2021.
   - NASA Science, Telescopes 101: radio dishes are reflective to radio
     waves; the Webb mirror is coated with a thin layer of gold.
   - NASA Goddard, From Stargazers to Starships, The Telescope: Galileo
     used differently curved lenses to make objects seem closer 8, 20 and
     then about 30 times; Kepler's design used two convex lenses; a lens
     refracts light the way a prism does; Newton devised in 1668 a
     telescope whose light was collected by a curved mirror; the Yerkes
     refracting telescope, with its 40 inch lens, the biggest ever; arrays
     of radio antennas may be miles wide, connected electronically, and
     even continents apart.
   - NASA Science, Webb's Mirrors: the primary mirror is 6.5 metres across,
     made of 18 hexagonal segments of beryllium, each with a very thin
     coating of gold; Hubble's mirror is 2.4 metres.
   - NRAO, Telescopes: the Green Bank Telescope is described as a 100 metre
     telescope (its surface is 100 by 110 metres); the Very Large Array is
     27 radio antennas, each 25 metres across; ALMA has over 50 antennas,
     each 12 metres across.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.telescopes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(18,24,40,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5115;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'refract', name: 'Refracting', short: 'Refracting', secret: 'Lenses bend light' },
    { id: 'reflect', name: 'Reflecting', short: 'Reflecting', secret: 'Mirrors bounce light' },
    { id: 'radio', name: 'Radio', short: 'Radio', secret: 'A dish for radio waves' }
  ];
  var CARDS = [
    { id: 'first', k: 'refract', name: 'The first telescopes', ask: 'The very first telescopes: they focused light with pieces of curved, clear glass.',
      says: 'Refracting! Curved, clear glass is a lens, and a telescope made with lenses is a refracting telescope.' },
    { id: 'galileo', k: 'refract', name: 'Galileo\u2019s telescope', ask: 'Galileo\u2019s telescope: curved glass lenses made things look up to about 30 times closer.',
      says: 'Refracting! Galileo\u2019s lenses bent the light to make things look 8, then 20, then about 30 times closer.' },
    { id: 'kepler', k: 'refract', name: 'Kepler\u2019s telescope', ask: 'Kepler\u2019s telescope: a tube with two lenses that bulge outwards in the middle.',
      says: 'Refracting! Kepler\u2019s design used two convex lenses, which bulge in the middle.' },
    { id: 'yerkes', k: 'refract', name: 'The Yerkes telescope', ask: 'The Yerkes telescope: one great glass lens 40 inches across at the front of a long tube.',
      says: 'Refracting! Its 40 inch lens is the biggest ever made for a refracting telescope.' },
    { id: 'newton', k: 'reflect', name: 'Newton\u2019s telescope', ask: 'Isaac Newton\u2019s telescope of 1668: the light was collected by a curved mirror.',
      says: 'Reflecting! Newton\u2019s telescope gathered light with a curved mirror instead of a lens.' },
    { id: 'hubble', k: 'reflect', name: 'The Hubble telescope', ask: 'The Hubble Space Telescope: a curved mirror 2.4 metres across gathers its light.',
      says: 'Reflecting! Mirrors are much lighter than lenses, so they are easier to launch into space.' },
    { id: 'webb', k: 'reflect', name: 'The Webb telescope', ask: 'The James Webb Space Telescope: 18 gold-coated pieces make one mirror 6.5 metres across.',
      says: 'Reflecting! Each of Webb\u2019s 18 mirror pieces has a thin coat of gold.' },
    { id: 'giant', k: 'reflect', name: 'A giant telescope', ask: 'A giant telescope for starlight on a mountain top: like all large ones, it uses a huge curved mirror.',
      says: 'Reflecting! A big mirror can be thin and light, but a big lens is thick and heavy.' },
    { id: 'gbt', k: 'radio', name: 'The Green Bank dish', ask: 'The Green Bank Telescope: one giant dish about 100 metres across that collects radio waves.',
      says: 'Radio! Its huge dish reflects radio waves from space to a receiver.' },
    { id: 'vla', k: 'radio', name: 'The Very Large Array', ask: 'The Very Large Array: 27 dishes, each 25 metres across, working together.',
      says: 'Radio! The 27 dishes of the Very Large Array gather radio waves together.' },
    { id: 'alma', k: 'radio', name: 'ALMA', ask: 'ALMA: over 50 dishes, each 12 metres across, gathering radio waves.',
      says: 'Radio! ALMA\u2019s dishes work together as one great radio telescope.' },
    { id: 'linked', k: 'radio', name: 'Linked dishes', ask: 'Dishes linked together far apart, sometimes on different continents.',
      says: 'Radio! Radio dishes can be linked together over many miles, and even across continents.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'refract', q: 'What does a refracting telescope use to gather light?',
      opts: ['Lenses', 'Curved mirrors', 'Radio dishes'], right: 0,
      why: 'A refracting telescope is made with lenses, which bend the light passing through them.' },
    { id: 'reflect', q: 'What does a reflecting telescope use to gather light?',
      opts: ['Curved mirrors', 'Lenses', 'Prisms'], right: 0,
      why: 'A reflecting telescope uses curved mirrors to gather and focus light.' },
    { id: 'big', q: 'Why do all large telescopes for starlight use mirrors?',
      opts: ['Big mirrors are thinner and lighter', 'Mirrors see in the dark', 'Lenses cannot be made'], right: 0,
      why: 'A big mirror can be thin and light, but a big lens is very thick and heavy.' },
    { id: 'radio', q: 'What does a radio telescope\u2019s dish collect?',
      opts: ['Radio waves', 'Starlight on film', 'Sound'], right: 0,
      why: 'A radio telescope\u2019s dish reflects radio waves from space to its receiver.' },
    { id: 'webb', q: 'How many pieces make up Webb\u2019s main mirror?',
      opts: ['18', '6', '100'], right: 0,
      why: 'Webb\u2019s main mirror is made of 18 six-sided pieces.' },
    { id: 'gold', q: 'What is each piece of Webb\u2019s mirror coated with?',
      opts: ['Gold', 'Silver paint', 'Ice'], right: 0,
      why: 'Each piece has a very thin coating of gold.' },
    { id: 'newton', q: 'Who made a telescope with a curved mirror in 1668?',
      opts: ['Isaac Newton', 'Galileo', 'Kepler'], right: 0,
      why: 'Isaac Newton made a telescope in 1668 whose light was collected by a curved mirror.' },
    { id: 'size', q: 'Which space telescope has the bigger main mirror?',
      opts: ['Webb, 6.5 metres', 'Hubble, 2.4 metres', 'They are the same'], right: 0,
      why: 'Webb\u2019s main mirror is 6.5 metres across. Hubble\u2019s is 2.4 metres.' }
  ];
  GG.TELESCOPE_FACTS = [
    'The first telescopes focused light with pieces of curved, clear glass called lenses. A telescope made with lenses is a refracting telescope.',
    'A lens bends the light passing through it, the way a prism does.',
    'Galileo used curved lenses to make things look about 8, then 20, then about 30 times closer.',
    'The Yerkes telescope has a lens 40 inches across, the biggest ever made for a refracting telescope.',
    'A telescope that uses curved mirrors to gather and focus light is a reflecting telescope. Isaac Newton made one in 1668.',
    'Most telescopes, and all large ones, use mirrors: a big mirror can be thin and light, but a big lens is thick and heavy.',
    'The Hubble Space Telescope\u2019s main mirror is 2.4 metres across.',
    'The James Webb Space Telescope\u2019s main mirror is 6.5 metres across, made of 18 six-sided pieces, each with a thin coat of gold.',
    'A radio telescope\u2019s dish reflects radio waves to a receiver. The Green Bank Telescope\u2019s dish is about 100 metres across.',
    'The Very Large Array has 27 radio dishes, each 25 metres across, working together.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function stars(c, n, s, y1) {
    c.fillStyle = 'rgba(255,255,255,0.85)';
    for (var i = 0; i < n; i++) { var a = Math.sin(s + i * 12.9898) * 43758.5453, b = Math.sin(s + i * 78.233) * 12345.678; c.fillRect(22 + (a - Math.floor(a)) * 176, 58 + (b - Math.floor(b)) * (y1 - 58), 1.6, 1.6); }
  }
  function lens(c, x, y, h, col) { c.fillStyle = col || 'rgba(170,220,255,0.85)'; ell(c, x, y, h * 0.18, h / 2); nib(c, '#6a9ac8', 1.5); c.beginPath(); c.ellipse(x, y, h * 0.18, h / 2, 0, 0, TAU); c.stroke(); }
  function dish(c, x, y, w, tilt) {
    c.save(); c.translate(x, y); c.rotate(tilt || 0);
    nib(c, '#a8acb4', Math.max(2, w / 18)); sline(c, 0, w * 0.15, 0, w * 0.75); sline(c, -w * 0.2, w * 0.75, w * 0.2, w * 0.75);
    c.fillStyle = '#f2f4f6'; c.beginPath(); c.moveTo(-w / 2, -w * 0.12); c.quadraticCurveTo(0, w * 0.42, w / 2, -w * 0.12); c.quadraticCurveTo(0, w * 0.1, -w / 2, -w * 0.12); c.fill();
    nib(c, '#c8ccd4', 1.5); c.stroke();
    nib(c, '#a8acb4', Math.max(1.5, w / 30)); sline(c, -w * 0.3, -w * 0.02, 0, -w * 0.45); sline(c, w * 0.3, -w * 0.02, 0, -w * 0.45);
    c.fillStyle = '#8a8e98'; circ(c, 0, -w * 0.45, Math.max(2, w / 22));
    c.restore();
  }
  function hexes(c, x, y, s) {
    /* Webb's 18 six-sided pieces: two rings round an empty middle */
    var Q = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1], [2, 0], [2, -1], [2, -2], [1, -2], [0, -2], [-1, -1], [-2, 0], [-2, 1], [-2, 2], [-1, 2], [0, 2], [1, 1]];
    Q.forEach(function (h, k) {
      var hx = x + s * 1.5 * h[0], hy = y + s * Math.sqrt(3) * (h[1] + h[0] / 2);
      c.fillStyle = k % 3 ? '#e8b830' : '#f4cc48'; c.beginPath();
      for (var j = 0; j < 6; j++) { var a = j * Math.PI / 3; c.lineTo(hx + Math.cos(a) * s * 0.94, hy + Math.sin(a) * s * 0.94); }
      c.closePath(); c.fill();
    });
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    rect(c, '#0e1428', 18, 54, 184, 248);
    if (id === 'first') {
      rect(c, '#f0e6cc', 18, 54, 184, 248);
      lens(c, 110, 170, 120); nib(c, GOLD, 3);
      for (i = -1; i <= 1; i++) { sline(c, 26, 170 + i * 36, 104, 170 + i * 36); sline(c, 116, 170 + i * 36, 188, 170 - i * 8); }
    } else if (id === 'galileo') {
      rect(c, '#efe2c2', 18, 54, 184, 248);
      c.save(); c.translate(110, 180); c.rotate(-0.45);
      rect(c, '#7a4a28', -80, -12, 160, 24); rect(c, '#a8743a', -80, -12, 160, 6); rect(c, '#c8a040', -86, -14, 8, 28); rect(c, '#c8a040', 76, -10, 8, 20);
      c.restore(); lens(c, 182, 141, 26);
    } else if (id === 'kepler') {
      rect(c, '#efe2c2', 18, 54, 184, 248);
      nib(c, '#5a3a20', 3); c.strokeRect(30, 140, 160, 60);
      lens(c, 44, 170, 56); lens(c, 172, 170, 36); nib(c, GOLD, 2);
      sline(c, 22, 152, 44, 152); sline(c, 22, 188, 44, 188); sline(c, 44, 152, 160, 176); sline(c, 44, 188, 160, 164);
    } else if (id === 'yerkes') {
      stars(c, 30, 3.1, 150);
      c.fillStyle = '#5a6070'; c.beginPath(); c.arc(110, 230, 92, Math.PI, 0); c.fill(); rect(c, '#4a5060', 18, 230, 184, 72);
      c.save(); c.translate(110, 220); c.rotate(-0.6); rect(c, '#e8eaee', -20, -9, 150, 18); lens(c, 130, 0, 20); c.restore();
      rect(c, '#2a2e3a', 100, 220, 20, 60);
    } else if (id === 'newton') {
      rect(c, '#efe2c2', 18, 54, 184, 248);
      c.fillStyle = '#6a4020'; circ(c, 110, 250, 20); rect(c, '#6a4020', 104, 200, 12, 50);
      c.save(); c.translate(110, 180); c.rotate(-0.3); rect(c, '#3a2a1a', -56, -16, 112, 32); rect(c, '#c8a040', -58, -18, 6, 36); c.fillStyle = '#d8dce4'; c.beginPath(); c.arc(-52, 0, 15, -1.2, 1.2); c.fill(); c.restore();
      rect(c, '#c8a040', 140, 150, 10, 10);
    } else if (id === 'hubble') {
      stars(c, 34, 5.7, 300); c.fillStyle = '#3a7ad0'; c.beginPath(); c.arc(110, 380, 140, Math.PI, 0); c.fill();
      c.save(); c.translate(110, 150); c.rotate(-0.25);
      rect(c, '#3a4a8a', -70, -42, 30, 84); rect(c, '#3a4a8a', 40, -42, 30, 84);
      rect(c, '#d8dce4', -40, -18, 80, 36); rect(c, '#b8bcc4', -40, -18, 80, 6); c.fillStyle = '#9a9ea8'; ell(c, 40, 0, 6, 18);
      c.restore();
    } else if (id === 'webb') {
      stars(c, 34, 7.3, 300);
      c.fillStyle = '#9a7ac8'; poly(c, [30, 250, 110, 205, 190, 250, 110, 292]);
      c.fillStyle = '#b89ae0'; poly(c, [44, 250, 110, 214, 176, 250, 110, 284]);
      hexes(c, 110, 140, 15);
    } else if (id === 'giant') {
      stars(c, 36, 9.1, 200);
      c.fillStyle = '#3a3a4a'; poly(c, [18, 302, 110, 190, 202, 302]);
      c.fillStyle = '#e8eaee'; c.beginPath(); c.arc(110, 198, 34, Math.PI, 0); c.fill(); rect(c, '#e8eaee', 76, 198, 68, 22);
      rect(c, '#1a2030', 104, 164, 12, 34);
    } else if (id === 'gbt') {
      rect(c, '#9ad0f0', 18, 54, 184, 160); c.fillStyle = '#5aa04a'; c.beginPath(); c.moveTo(18, 230); c.quadraticCurveTo(110, 190, 202, 226); c.lineTo(202, 302); c.lineTo(18, 302); c.fill();
      nib(c, '#a8acb4', 4); sline(c, 80, 270, 98, 200); sline(c, 140, 270, 122, 200); sline(c, 80, 270, 140, 270);
      dish(c, 110, 150, 140, -0.15);
    } else if (id === 'vla') {
      rect(c, '#a8d0ec', 18, 54, 184, 150); rect(c, '#d8b888', 18, 204, 184, 98);
      [[40, 200, 30], [78, 206, 34], [120, 214, 40], [164, 206, 34], [96, 250, 46], [150, 262, 50], [44, 262, 46]].forEach(function (D) { dish(c, D[0], D[1] - D[2] * 0.4, D[2], -0.2); });
    } else if (id === 'alma') {
      rect(c, '#5aa0e0', 18, 54, 184, 140); c.fillStyle = '#b89070'; poly(c, [18, 194, 70, 150, 120, 194]); c.fillStyle = '#d8c0a0'; rect(c, '#d8c0a0', 18, 194, 184, 108);
      for (i = 0; i < 9; i++) dish(c, 34 + (i % 5) * 38, 214 + Math.floor(i / 5) * 46 - 10, 26, -0.3);
    } else {
      rect(c, '#0e1428', 18, 54, 184, 248); stars(c, 24, 11.3, 300);
      c.fillStyle = '#3a7ad0'; circ(c, 110, 178, 76);
      c.fillStyle = '#5aa04a'; poly(c, [70, 130, 104, 120, 112, 160, 84, 178, 64, 156]); poly(c, [124, 186, 160, 176, 166, 210, 136, 236]); poly(c, [56, 196, 88, 200, 84, 226]);
      var P = [[84, 150], [148, 196], [72, 210]];
      nib(c, GOLD, 2); c.setLineDash([4, 4]); sline(c, P[0][0], P[0][1], P[1][0], P[1][1]); sline(c, P[1][0], P[1][1], P[2][0], P[2][1]); sline(c, P[2][0], P[2][1], P[0][0], P[0][1]); c.setLineDash([]);
      P.forEach(function (p) { dish(c, p[0], p[1] - 6, 18, 0); });
    }
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#161c2a';
  var IX = { refract: 252, reflect: 308, radio: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dee8';
    if (k === 'refract') { c.fillStyle = col; ell(c, x - 4, y, 3.5, 12); nib(c, col, 2); sline(c, x - 15, y - 7, x - 4, y - 7); sline(c, x - 15, y + 7, x - 4, y + 7); sline(c, x - 4, y - 7, x + 13, y); sline(c, x - 4, y + 7, x + 13, y); }
    else if (k === 'reflect') { nib(c, col, 3); c.beginPath(); c.arc(x - 22, y, 30, -0.42, 0.42); c.stroke(); nib(c, col, 2); sline(c, x - 14, y - 6, x + 6, y - 6); sline(c, x - 14, y + 6, x + 6, y + 6); }
    else { nib(c, col, 3); c.beginPath(); c.moveTo(x - 13, y - 6); c.quadraticCurveTo(x, y + 12, x + 13, y - 6); c.stroke(); nib(c, col, 2); sline(c, x, y + 3, x, y + 12); sline(c, x - 6, y + 12, x + 6, y + 12); c.fillStyle = col; circ(c, x, y - 7, 2.5); }
  }
  /* a gold ray from (a) towards (b), drawn as far as p (0 to 1) */
  function ray(c, ax, ay, bx, by, p) { if (p <= 0) return; sline(c, ax, ay, ax + (bx - ax) * Math.min(1, p), ay + (by - ay) * Math.min(1, p)); }
  function wave(c, x, y0, y1, p) {
    if (p <= 0) return; var ye = y0 + (y1 - y0) * Math.min(1, p); c.beginPath(); c.moveTo(x, y0);
    for (var y = y0; y <= ye; y += 3) c.lineTo(x + Math.sin((y - y0) * 0.35) * 4, y);
    c.stroke();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, TS, 'screen-telescopes', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.fillStyle = 'rgba(255,255,255,0.6)'; for (var i = 0; i < 22; i++) { var a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12345.678; e2.fillRect(222 + (a - Math.floor(a)) * 172, 134 + (b - Math.floor(b)) * 130, 1.4, 1.4); }
    });
    if (e <= 0) return;
    var k = C.k, g = clamp((e - 0.1) / 0.6, 0, 1), d = clamp((e - 0.55) / 0.3, 0, 1), p1 = clamp(g * 2, 0, 1), p2 = clamp(g * 2 - 1, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = clamp(e * 2.5, 0, 1);
    var Y = [184, 200, 216];
    if (k === 'refract') {
      /* light comes in from the left, bends through the lens to a point */
      nib(c, '#5a6070', 2); c.strokeRect(246, 178, 132, 44);
      lens(c, 252, 200, 50);
      nib(c, GOLD, 2.5); for (i = 0; i < 3; i++) { ray(c, 216, Y[i], 252, Y[i], p1); ray(c, 252, Y[i], 368, 200, p2); }
      c.fillStyle = GOLD; if (p2 >= 1) circ(c, 368, 200, 4);
    } else if (k === 'reflect') {
      /* light goes in, bounces off the curved mirror at the back, back to a point */
      nib(c, '#5a6070', 2); c.strokeRect(232, 178, 148, 44);
      nib(c, '#e8ecf2', 4); c.beginPath(); c.arc(330, 200, 50, -0.5, 0.5); c.stroke();
      var MXr = [377, 380, 377];
      nib(c, GOLD, 2.5); for (i = 0; i < 3; i++) { ray(c, 216, Y[i], MXr[i], Y[i], p1); ray(c, MXr[i], Y[i], 300, 200, p2); }
      c.fillStyle = GOLD; if (p2 >= 1) circ(c, 300, 200, 4);
    } else {
      /* radio waves come down, bounce off the dish up to the receiver */
      var DX = [272, 308, 344], DY = [236, 246, 236];
      nib(c, '#e8ecf2', 4); c.beginPath(); c.moveTo(254, 226); c.quadraticCurveTo(308, 268, 362, 226); c.stroke();
      nib(c, '#a8acb4', 2); sline(c, 270, 232, 308, 196); sline(c, 346, 232, 308, 196); sline(c, 308, 248, 308, 266); c.fillStyle = '#a8acb4'; circ(c, 308, 196, 5);
      nib(c, GOLD, 2.5); for (i = 0; i < 3; i++) { wave(c, DX[i], 134, DY[i], p1); ray(c, DX[i], DY[i], 308, 196, p2); }
      c.fillStyle = GOLD; if (p2 >= 1) circ(c, 308, 196, 5);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { refract: 'lenses bend light', reflect: 'mirrors bounce light', radio: 'a dish for radio waves' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Refracting, reflecting or radio', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var TS = GG.Telescopes = GG.dr.kit('telescopes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = TS.order, cardOf = TS.cardOf, kindOf = TS.kindOf;
  GG.pickTable(TS, {
    key: 'telescopes', pre: 'tl', per: PER_DAY, order: order, qs: QS, facts: GG.TELESCOPE_FACTS, next: 'nextCard',
    intro: 'Telescopes gather light from far away. A refracting telescope bends light with lenses, a reflecting telescope bounces it off curved mirrors, and a radio telescope gathers radio waves with a dish.',
    q: 'Is it a refracting, a reflecting or a radio telescope?',
    run: 'Watch how it gathers\u2026', more: 'And a question about telescopes:',
    at: 'the observatory board'
  });
  GG.tableBase(TS, { label: ['TELESCOPES', 'observatory board'], prompt: ['Tap to find out how telescopes work', 'Tap to look at today\u2019s telescope cards'], spot: [169, 1180, -300, 8, true, 2], key: 'telescopes', pre: 'tl', hint: 'Near here there is an observatory board. Is each telescope refracting, reflecting or radio?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a dark board with a little white radio dish, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      dish(c, 0, -34, 22, -0.2);
      c.fillStyle = GOLD; c.fillRect(-14, -42, 2, 2); c.fillRect(10, -40, 2, 2);
    }], draw: ['tl-stage', GG.dr.scene(TS, 'screen-telescopes', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
