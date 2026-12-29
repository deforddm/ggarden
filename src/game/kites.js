/* Guin's Garden - v1.426: Diamond, box, delta or tetrahedral kite?

   A kites board: four kinds of kite. Each day three cards come up, each
   about one of them, and she says which kite it is about. On the board on
   the right, the card's kite comes to life: a diamond kite sways in the
   wind with its tail waving, a box kite climbs up on its line, a delta
   kite rides up on rising warm air, and a tetrahedral kite is built up,
   cell by cell.

   Sources (Wikipedia):
   - Kite: said to have been invented in China by Mozi and Lu Ban in the
     5th century BC; lift as the air moves round the kite, held against by
     the lines it is tied to; kites lifted instruments to measure the air,
     and helped the Wright brothers' research; the largest kite flown for
     at least 20 minutes is The Flag of Kuwait.
   - Diamond kite: also called an Eddy kite or Malay kite, two crossed
     spars and a sail; flat ones need a tail to keep steady; by 1892
     William Eddy's had a bowed cross spar, so it flew steadily with no
     tail; kites reached the West by 1634 (John Bate's book).
   - William Abner Eddy: born in 1850, an American accountant and
     journalist, famous for his experiments with kites; he based his kites
     on tailless diamond kites from Java, with a bow in the cross spar; a
     train of ten Eddy kites reached 7,128 m, a record for several years;
     on 30 May 1895 he took the first aerial photograph in the Americas.
   - Box kite: invented in 1893 by Lawrence Hargrave; four parallel struts,
     the ends and middle left open; high lift; weather stations round the
     world took up his design, and Blue Hill Observatory and the German
     weather station at Lindenberg used kites routinely; most kite height
     records are held by large box kites.
   - Lawrence Hargrave: born in Greenwich, England, on 29 January 1850; to
     Australia at fifteen; on 12 November 1894 he lifted himself 16 feet
     off the ground under four of his box kites at Stanwell Park Beach, in
     a wind of 21 mph; he never applied for a patent; on the reverse of the
     Australian $20 note from 1966 to 1994.
   - Delta kite: triangular, named after the Greek letter delta; stable,
     easy to put together and able to fly in light winds; made by Wilbur
     Green, an architect in Texas, in the mid-1940s; based on Francis
     Rogallo's flexible wing, like hang gliders; about 10 to 30 km/h of
     wind; light ones can stay up on thermal lift, as soaring birds do; the
     single-kite height record, about 4,880 m, by a team led by Robert
     Moore in Australia in 2014, with a triangular-box delta kite.
   - Tetrahedral kite: invented by Alexander Graham Bell, who worked on the
     kites from 1895 to 1910; many cells, each shaped like a tetrahedron;
     his patent showed how light, rigid frames can be built of cells that
     fill space; the 3,393-cell Cygnet of 1907 was towed by a steamer near
     Baddeck, Nova Scotia.

   Other files: index.html (#screen-kites), css/style.css (#xb-stage),
   src/data/changelog.js and the notebook's topic list (Forces and
   magnets). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,56,96,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10635;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'dia', name: 'Diamond kite', short: 'Diamond', secret: 'Two crossed sticks' },
    { id: 'box', name: 'Box kite', short: 'Box', secret: 'Open at both ends' },
    { id: 'del', name: 'Delta kite', short: 'Delta', secret: 'A big triangle' },
    { id: 'tet', name: 'Tetrahedral kite', short: 'Tetrahedral', secret: 'Many little pyramids' }
  ];
  var CARDS = [
    { id: 'tailsteady', k: 'dia', name: 'A tail to steady it', ask: 'Flat kites of this kind usually need a tail, to keep them steady in the air.',
      says: 'Diamond kite! Its frame is two sticks, crossed.' },
    { id: 'bowednotail', k: 'dia', name: 'Bowed, with no tail', ask: 'By 1892, William Eddy had bent the cross stick of this kind of kite into a bow, so it flew steadily with no tail.',
      says: 'Diamond kite! It is also called an Eddy kite.' },
    { id: 'tenkites', k: 'dia', name: 'Ten in a line', ask: 'Ten kites of this kind, tied one after another, once reached 7,128 metres high, a record for several years.',
      says: 'Diamond kite! They were Eddy kites, with bowed cross sticks.' },
    { id: 'in1893', k: 'box', name: 'Invented in 1893', ask: 'Lawrence Hargrave, who lived in Australia, invented this kind of kite in 1893.',
      says: 'Box kite! He was born in England and moved to Australia at 15.' },
    { id: 'offbeach', k: 'box', name: 'Lifted off the beach', ask: 'On 12 November 1894, Lawrence Hargrave rose 16 feet off a beach, held up by four kites of this kind.',
      says: 'Box kite! The beach was Stanwell Park, in Australia.' },
    { id: 'weatherkites', k: 'box', name: 'For weather stations', ask: 'Weather stations round the world took up this kind of kite after it was invented.',
      says: 'Box kite! It lifts well, and its ends and middle are left open.' },
    { id: 'greekletter', k: 'del', name: 'Named for a letter', ask: 'This kite is named after a letter of the Greek alphabet, because of its shape.',
      says: 'Delta kite! It is shaped like a triangle.' },
    { id: 'texasarch', k: 'del', name: 'A Texan architect', ask: 'Wilbur Green, an architect in Texas, made the first kites of this kind in the mid-1940s.',
      says: 'Delta kite! Like hang gliders, it is based on Francis Rogallo\u2019s flexible wing.' },
    { id: 'highestkite', k: 'del', name: 'Highest of all', ask: 'The record for the highest flight of one kite, about 4,880 metres in 2014, is held by a kite of this kind.',
      says: 'Delta kite! It was flown in Australia by a team led by Robert Moore.' },
    { id: 'cellsupon', k: 'tet', name: 'Cells upon cells', ask: 'This kite is built of many small cells, each with four faces, all of them triangles.',
      says: 'Tetrahedral kite! Each cell is a shape called a tetrahedron.' },
    { id: 'phoneman', k: 'tet', name: 'Telephone inventor', ask: 'Alexander Graham Bell, known for the telephone, worked on this kind of kite from 1895 to 1910.',
      says: 'Tetrahedral kite! Its cells make it light and strong.' },
    { id: 'cygnet', k: 'tet', name: '3,393 cells', ask: 'In 1907, the biggest kite of this kind, called the Cygnet, had 3,393 cells.',
      says: 'Tetrahedral kite! It was pulled along by a steamer near Baddeck, in Nova Scotia.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'chinaq', q: 'In which country are kites said to have been first made, more than 2,000 years ago?',
      opts: ['China', 'Iceland', 'Peru'], right: 0,
      why: 'Kites are said to have been invented in China in the 5th century BC.' },
    { id: 'lineq', q: 'The moving air gives a kite lift. What holds the kite against that pull?',
      opts: ['Its line', 'Its tail', 'Its colours'], right: 0,
      why: 'The pull is held back by the line, or lines, that the kite is tied to.' },
    { id: 'patentq', q: 'What did Lawrence Hargrave never do with any of his inventions?',
      opts: ['Patent them', 'Show them to people', 'Test them'], right: 0,
      why: 'He invented many things but never applied for a patent on any of them.' },
    { id: 'noteq', q: 'Lawrence Hargrave was on one of Australia\u2019s banknotes from 1966 to 1994. Which one?',
      opts: ['$20', '$5', '$100'], right: 0,
      why: 'He was on the back of the Australian $20 note.' },
    { id: 'javaq', q: 'William Eddy based his kites on tailless diamond kites from which island?',
      opts: ['Java', 'Iceland', 'Malta'], right: 0,
      why: 'He took tailless diamond kites from Java and added a bow in the cross stick.' },
    { id: 'thermalq', q: 'Light delta kites can stay up on rising warm air, called thermals, just like what?',
      opts: ['Soaring birds', 'Fish', 'Snails'], right: 0,
      why: 'Like soaring birds and hang gliders, they can ride on thermals.' },
    { id: 'steamerq', q: 'What pulled Alexander Graham Bell\u2019s Cygnet kite along, near Baddeck?',
      opts: ['A steamer', 'A horse and cart', 'A bicycle'], right: 0,
      why: 'It was towed by a steamer off the shore near Baddeck, in Nova Scotia.' },
    { id: 'kuwaitq', q: 'The biggest kite ever flown for at least 20 minutes is named after the flag of which country?',
      opts: ['Kuwait', 'Canada', 'Japan'], right: 0,
      why: 'The record kite is called The Flag of Kuwait.' }
  ];
  GG.KITES_FACTS = [
    'Kites are said to have been invented in China, by Mozi and Lu Ban, in the 5th century BC.',
    'Kites had reached the West by 1634, when John Bate wrote about them in a book.',
    'Kites helped the Wright brothers as they worked on the first aeroplanes.',
    'Lawrence Hargrave was born in Greenwich, England, on 29 January 1850.',
    'When Hargrave rose 16 feet under his box kites, the wind was blowing at 21 mph.',
    'Most of the records for the highest kite flights are held by large box kites.',
    'Blue Hill Observatory and the German weather station at Lindenberg flew kites as a matter of course.',
    'Delta kites fly in winds of about 10 to 30 km/h.',
    'Delta kites are easy to put together and very steady in the air.',
    'Bell\u2019s tetrahedral kites showed how light, strong frames can be built from cells that fit together.',
    'William Abner Eddy, born in 1850, was an American accountant and journalist.',
    'On 30 May 1895, William Eddy took the first photograph from the air in the Americas.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#7ab8ec', SKY1 = '#d8ecfa', SKIN = '#e8b894', SAND = '#f0e2b4', SEA = '#3aa8c8', GRASS = '#7ab85a',
    STICK = '#7a5434', RED = '#e04a3a', YEL = '#f6c83a', BLU = '#3a7ad8', GRN = '#3aa85a', PUR = '#8a4ab8', ORA = '#f08a2e', CELL = '#d8402e', CELLL = '#f07a5a';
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
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  function poly(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); }
  function sky(c, x, y, w, h) { backdrop(c, x, y, w, h, SKY0, SKY1); }
  /* a soft white cloud, its middle at (x, y), s big */
  function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.92)'; circ(c, x, y, 8 * s); circ(c, x + 9 * s, y + 2 * s, 6 * s); circ(c, x - 9 * s, y + 2 * s, 6 * s); ell(c, x, y + 5 * s, 16 * s, 4 * s); }
  /* a kite's line, from (x0, y0) down to (x1, y1), sagging a little */
  function kline(c, x0, y0, x1, y1, w) {
    nib(c, 'rgba(46,52,64,0.7)', w || 1.2); c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + Math.abs(y1 - y0) * 0.12, (y0 + y1) / 2 + Math.abs(x1 - x0) * 0.08, x1, y1); c.stroke();
  }
  /* a diamond kite, its middle at (x, y), s big, tilted a; bowed if bow; its tail waving by p if tail */
  function diamond(c, x, y, s, a, cols, tail, p, bow) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    var T = [0, -18 * s], R = [11 * s, -4 * s], B = [0, 22 * s], L = [-11 * s, -4 * s], M = [0, -4 * s];
    c.fillStyle = cols[0]; poly(c, [T, R, M]); c.fill();
    c.fillStyle = cols[1]; poly(c, [R, B, M]); c.fill();
    c.fillStyle = cols[0]; poly(c, [B, L, M]); c.fill();
    c.fillStyle = cols[1]; poly(c, [L, T, M]); c.fill();
    nib(c, STICK, 1.4 * s); sline(c, T[0], T[1], B[0], B[1]);
    if (bow) { c.beginPath(); c.moveTo(L[0], L[1]); c.quadraticCurveTo(0, -6.5 * s, R[0], R[1]); c.stroke(); }
    else sline(c, L[0], L[1], R[0], R[1]);
    if (tail) {
      nib(c, 'rgba(46,52,64,0.75)', 1 * s); c.beginPath(); c.moveTo(B[0], B[1]);
      var i, px = 0, py = B[1];
      for (i = 1; i <= 8; i++) { var nx = Math.sin((p || 0) * TAU + i * 0.8) * 4 * s * (i / 8), ny = B[1] + i * 6 * s; c.lineTo(nx, ny); px = nx; py = ny; }
      c.stroke();
      for (i = 1; i <= 7; i += 2) { var bx = Math.sin((p || 0) * TAU + i * 0.8) * 4 * s * (i / 8), by = B[1] + i * 6 * s; c.fillStyle = i % 4 === 1 ? cols[0] : cols[1]; poly(c, [[bx - 3 * s, by - 1.4 * s], [bx, by], [bx - 3 * s, by + 1.4 * s]]); c.fill(); poly(c, [[bx + 3 * s, by - 1.4 * s], [bx, by], [bx + 3 * s, by + 1.4 * s]]); c.fill(); }
    }
    c.restore();
  }
  /* a box kite, its middle at (x, y), s big, tilted a: two bands of sail, open in the middle and at the ends */
  function boxKite(c, x, y, s, a, col, colD) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    var w = 12 * s, d = 6 * s, h = 12 * s;
    /* the far side first, darker, then the struts, then the near side */
    c.fillStyle = colD; c.fillRect(-w / 2 + d, -24 * s - d * 0.5, w, h); c.fillRect(-w / 2 + d, 12 * s - d * 0.5, w, h);
    nib(c, STICK, 1.2 * s);
    [[-w / 2, 0], [w / 2, 0], [-w / 2 + d, -d * 0.5], [w / 2 + d, -d * 0.5]].forEach(function (P) { sline(c, P[0], -24 * s + P[1], P[0], 24 * s + P[1]); });
    c.fillStyle = col; c.fillRect(-w / 2, -24 * s, w, h); c.fillRect(-w / 2, 12 * s, w, h);
    c.fillStyle = colD; poly(c, [[w / 2, -24 * s], [w / 2 + d, -24 * s - d * 0.5], [w / 2 + d, -12 * s - d * 0.5], [w / 2, -12 * s]]); c.fill();
    poly(c, [[w / 2, 12 * s], [w / 2 + d, 12 * s - d * 0.5], [w / 2 + d, 24 * s - d * 0.5], [w / 2, 24 * s]]); c.fill();
    c.restore();
  }
  /* a delta kite, its nose at (x, y), s big, tilted a */
  function delta(c, x, y, s, a, col, col2) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = col; poly(c, [[0, 0], [20 * s, 24 * s], [0, 20 * s]]); c.fill();
    c.fillStyle = col2; poly(c, [[0, 0], [-20 * s, 24 * s], [0, 20 * s]]); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)'; poly(c, [[0, 6 * s], [8 * s, 18 * s], [0, 17 * s]]); c.fill();
    nib(c, STICK, 1.2 * s); sline(c, 0, 0, 0, 20 * s); sline(c, -12 * s, 15 * s, 12 * s, 15 * s);
    c.restore();
  }
  /* one cell of a tetrahedral kite, seen from the side: a triangle with its two red faces, its top at (x, y), s big */
  function cellAt(c, x, y, s, lit) {
    c.fillStyle = lit ? CELLL : CELL; poly(c, [[x, y], [x - 6 * s, y + 10 * s], [x, y + 10 * s]]); c.fill();
    c.fillStyle = lit ? '#f8a088' : '#e8604a'; poly(c, [[x, y], [x + 6 * s, y + 10 * s], [x, y + 10 * s]]); c.fill();
    nib(c, 'rgba(90,50,30,0.8)', 0.7 * s); poly(c, [[x, y], [x + 6 * s, y + 10 * s], [x - 6 * s, y + 10 * s]]); c.stroke(); sline(c, x, y, x, y + 10 * s);
  }
  /* a tetrahedral kite of rows rows, its top at (x, y), s big; only its first n cells, from the top down, if n is given */
  function tetKite(c, x, y, s, rows, n) {
    var k = 0, r, i;
    for (r = 0; r < rows; r++) for (i = 0; i <= r; i++) {
      if (n != null && k >= n) return;
      cellAt(c, x + (i - r / 2) * 12 * s, y + r * 10 * s, s, n != null && k === n - 1);
      k++;
    }
  }
  /* a person standing, their feet at (x, y), s big, with an arm up for the line if arm */
  function person(c, x, y, s, coat, hair, arm) {
    c.fillStyle = '#3a3a4a'; c.fillRect(x - 4 * s, y - 14 * s, 3 * s, 14 * s); c.fillRect(x + 1 * s, y - 14 * s, 3 * s, 14 * s);
    c.fillStyle = coat; GG.roundRect(c, x - 6 * s, y - 32 * s, 12 * s, 20 * s, 3 * s); c.fill();
    if (arm) { nib(c, coat, 3 * s); sline(c, x + 4 * s, y - 28 * s, x + 10 * s, y - 38 * s); }
    c.fillStyle = SKIN; circ(c, x, y - 38 * s, 6 * s);
    c.fillStyle = hair; c.beginPath(); c.arc(x, y - 39 * s, 6.4 * s, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#2e2a30'; circ(c, x - 2 * s, y - 38 * s, 0.8 * s); circ(c, x + 2 * s, y - 38 * s, 0.8 * s);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'tailsteady') {
      sky(c, 18, 54, 184, 248); cloud(c, 54, 90, 1.2); c.fillStyle = GRASS; c.fillRect(18, 262, 184, 40);
      kline(c, 112, 140, 40, 300);
      diamond(c, 112, 116, 2.2, 0.15, [RED, YEL], true, 0.2);
      tag(c, 'a tail to steady it', 110, 282);
    } else if (id === 'bowednotail') {
      sky(c, 18, 54, 184, 248); cloud(c, 160, 84, 1);
      kline(c, 110, 200, 36, 300);
      diamond(c, 110, 150, 2.8, 0, [BLU, '#8ac8f0'], false, 0, true);
      tag(c, 'bowed, with no tail', 110, 282);
    } else if (id === 'tenkites') {
      sky(c, 18, 54, 184, 248);
      nib(c, 'rgba(46,52,64,0.6)', 1.2); sline(c, 30, 300, 186, 68);
      for (i = 0; i < 10; i++) diamond(c, 46 + i * 15.6, 268 - i * 22.6, 0.55, 0.2, i % 2 ? [BLU, '#8ac8f0'] : [RED, YEL], false, 0, true);
      box(c, '7,128 m', 66, 90, 96);
      tag(c, 'ten in a line', 110, 282);
    } else if (id === 'in1893') {
      sky(c, 18, 54, 184, 248); cloud(c, 160, 96, 1.1);
      kline(c, 116, 210, 40, 300);
      boxKite(c, 104, 150, 2.4, 0.2, RED, '#a82a2a');
      box(c, '1893', 62, 88, 70);
      tag(c, 'invented in 1893', 110, 282);
    } else if (id === 'offbeach') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = SEA; c.fillRect(18, 176, 184, 34); c.fillStyle = SAND; c.fillRect(18, 210, 184, 92);
      /* four box kites in a line, and below them a man lifted off the sand */
      for (i = 0; i < 4; i++) boxKite(c, 168 - i * 26, 76 + i * 24, 0.75, 0.3, i % 2 ? YEL : RED, i % 2 ? '#c89a2a' : '#a82a2a');
      nib(c, 'rgba(46,52,64,0.6)', 1.2); sline(c, 176, 62, 92, 170);
      c.fillStyle = 'rgba(0,0,0,0.16)'; ell(c, 92, 262, 12, 3);
      person(c, 92, 226, 1.3, '#4a5a8a', '#6a4a2e', true);
      box(c, '16 feet', 60, 110, 84);
      tag(c, 'lifted off the beach', 110, 282);
    } else if (id === 'weatherkites') {
      sky(c, 18, 54, 184, 248); c.fillStyle = GRASS; c.fillRect(18, 250, 184, 52);
      /* a weather station's hut, with the line going up to a box kite and a little box of instruments on it */
      c.fillStyle = '#f4f0e6'; c.fillRect(36, 206, 46, 44); c.fillStyle = '#c84a3a'; poly(c, [[30, 208], [59, 186], [88, 208]]); c.fill();
      c.fillStyle = '#5a4a3a'; c.fillRect(52, 226, 14, 24);
      kline(c, 150, 120, 70, 206);
      boxKite(c, 152, 96, 1.5, 0.25, BLU, '#2a4a9a');
      c.fillStyle = '#ffffff'; c.fillRect(110, 150, 16, 12); nib(c, INK, 1); c.strokeRect(110, 150, 16, 12);
      c.fillStyle = '#e04a3a'; c.fillRect(117, 152, 2, 8);
      tag(c, 'for weather stations', 110, 282);
    } else if (id === 'greekletter') {
      sky(c, 18, 54, 184, 248);
      kline(c, 84, 190, 40, 300);
      delta(c, 84, 92, 2.6, 0, GRN, '#2a8a4a');
      /* beside it, the same shape, a triangle */
      nib(c, INK, 4); poly(c, [[160, 160], [186, 214], [134, 214]]); c.stroke();
      tag(c, 'named for a letter', 110, 282);
    } else if (id === 'texasarch') {
      sky(c, 18, 54, 184, 248); c.fillStyle = '#d8b87a'; c.fillRect(18, 230, 184, 72);
      c.fillStyle = '#f4ead8'; c.fillRect(132, 202, 46, 30); c.fillStyle = '#8a5a3a'; poly(c, [[126, 204], [155, 186], [184, 204]]); c.fill();
      c.fillStyle = '#5a7ab8'; c.fillRect(140, 210, 10, 8); c.fillRect(160, 210, 10, 8);
      kline(c, 70, 150, 110, 300);
      delta(c, 70, 82, 2.2, -0.15, ORA, '#d86a1e');
      tag(c, 'a Texan architect', 110, 282);
    } else if (id === 'highestkite') {
      backdrop(c, 18, 54, 184, 248, '#3a6ab8', '#a8d0f0');
      cloud(c, 60, 230, 1.6); cloud(c, 150, 244, 1.4); cloud(c, 110, 262, 1.8);
      nib(c, 'rgba(46,52,64,0.6)', 1.2); sline(c, 110, 118, 140, 300);
      delta(c, 110, 72, 1.8, 0.1, PUR, '#6a2a98');
      box(c, '4,880 m', 150, 160, 96);
      tag(c, 'highest of all', 110, 282);
    } else if (id === 'cellsupon') {
      backdrop(c, 18, 54, 184, 248, '#f2ece0', '#e2d6c2');
      /* one cell, big: a frame with four triangle faces, two of them covered in red */
      var A = [110, 84], Bq = [60, 214], Cq = [168, 220], Dq = [124, 188];
      c.fillStyle = CELL; poly(c, [A, Bq, Dq]); c.fill();
      c.fillStyle = '#e8604a'; poly(c, [A, Dq, Cq]); c.fill();
      nib(c, STICK, 3); [[A, Bq], [A, Cq], [A, Dq], [Bq, Cq], [Bq, Dq], [Cq, Dq]].forEach(function (E) { sline(c, E[0][0], E[0][1], E[1][0], E[1][1]); });
      nib(c, 'rgba(90,64,40,0.4)', 2); c.setLineDash([4, 4]); sline(c, Bq[0], Bq[1], Cq[0], Cq[1]); c.setLineDash([]);
      tag(c, 'cells upon cells', 110, 282);
    } else if (id === 'phoneman') {
      sky(c, 18, 54, 184, 248); c.fillStyle = GRASS; c.fillRect(18, 248, 184, 54);
      tetKite(c, 124, 74, 1.5, 5);
      nib(c, 'rgba(46,52,64,0.6)', 1.2); sline(c, 124, 150, 196, 302);
      /* an old candlestick telephone on a little table */
      c.fillStyle = '#7a5434'; c.fillRect(30, 238, 56, 6); c.fillRect(54, 244, 8, 18);
      c.fillStyle = '#2e2a30'; ell(c, 58, 234, 12, 4); c.fillRect(55, 196, 6, 38); ell(c, 58, 194, 6, 4);
      nib(c, '#2e2a30', 2); c.beginPath(); c.moveTo(52, 214); c.quadraticCurveTo(38, 214, 40, 228); c.stroke(); c.fillStyle = '#2e2a30'; ell(c, 40, 230, 4, 2.4);
      tag(c, 'telephone inventor', 110, 282);
    } else if (id === 'cygnet') {
      sky(c, 18, 54, 184, 248); c.fillStyle = SEA; c.fillRect(18, 216, 184, 86);
      tetKite(c, 104, 70, 0.95, 9);
      nib(c, 'rgba(46,52,64,0.6)', 1.2); sline(c, 104, 160, 170, 222);
      /* a little steamer pulling it along */
      c.fillStyle = '#3a3a4a'; poly(c, [[146, 226], [196, 226], [190, 238], [152, 238]]); c.fill();
      c.fillStyle = '#f4f0e6'; c.fillRect(158, 214, 22, 12); c.fillStyle = '#c84a3a'; c.fillRect(170, 200, 6, 14);
      c.fillStyle = 'rgba(220,220,230,0.8)'; circ(c, 176, 192, 4); circ(c, 182, 184, 5);
      box(c, '1907', 60, 240, 70);
      tag(c, '3,393 cells', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e3860';
  var IX = { dia: 238, box: 284, del: 330, tet: 376 }, IY = 86;
  var WX = { dia: 222, box: 310, del: 222, tet: 310 }, WY = { dia: 140, box: 140, del: 206, tet: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far the diamond kite has swayed, from -1 to 1 */
  function waving(f) { return Math.sin((+f || 0) * TAU); }
  /* how far up its line the box kite has climbed, from 0 to 1 */
  function rising(f) { return ease(clamp(((+f || 0) - 0.05) / 0.8, 0, 1)); }
  /* how far up the warm air the delta kite has ridden, from 0 to 1 */
  function riding(f) { return ease(clamp(((+f || 0) - 0.05) / 0.85, 0, 1)); }
  /* how many of the tetrahedral kite's ten cells are built */
  function building(f) { return Math.max(1, Math.min(10, Math.floor(clamp(((+f || 0) - 0.02) / 0.8, 0, 1) * 10) + 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, u, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    sky(c, x, y, WW, WH);
    if (k === 'dia') {
      c.fillStyle = GRASS; c.fillRect(x, y + 54, WW, 8);
      u = lit ? waving(f) : 0;
      kline(c, x + 44 + u * 6, y + 32, x + 6, y + 62, 0.9);
      diamond(c, x + 44 + u * 6, y + 20, 0.62, u * 0.2, [RED, YEL], true, lit ? f * 2 : 0.2);
    } else if (k === 'box') {
      cloud(c, x + 18, y + 14, 0.5);
      u = lit ? rising(f) : 0.5;
      var bx = x + 30 + u * 26, by = y + 46 - u * 26;
      kline(c, bx, by + 8, x + 4, y + 62, 0.9);
      boxKite(c, bx, by, 0.4, 0.25, RED, '#a82a2a');
    } else if (k === 'del') {
      c.fillStyle = '#d8b87a'; c.fillRect(x, y + 54, WW, 8);
      u = lit ? riding(f) : 0.4;
      /* rising warm air, wavy lines going up */
      nib(c, 'rgba(255,240,200,0.7)', 1);
      for (i = 0; i < 3; i++) { var wy0 = y + 54 - ((u * 40 + i * 14) % 42); c.beginPath(); c.moveTo(x + 20 + i * 18, wy0); c.quadraticCurveTo(x + 24 + i * 18, wy0 - 4, x + 20 + i * 18, wy0 - 8); c.stroke(); }
      var dx = x + 44 + Math.sin(u * Math.PI * 2) * 10, dy = y + 32 - u * 22;
      kline(c, dx, dy + 12, x + 8, y + 62, 0.9);
      delta(c, dx, dy, 0.55, Math.sin(u * Math.PI * 2) * 0.15, GRN, '#2a8a4a');
    } else {
      var n = lit ? building(f) : 10;
      tetKite(c, x + 42, y + 8, 0.95, 4, n);
      nib(c, 'rgba(46,52,64,0.5)', 0.9); sline(c, x + 42, y + 48, x + 10, y + 62);
    }
    c.restore();
  }
  var SAY = { dia: 'its tail waves', box: 'up it goes', del: 'riding the warm air', tet: 'cell by cell' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-kites', BG, 0.6, function (e2) {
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

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    sky(c, x - 15, y - 15, 30, 30);
    if (k === 'dia') diamond(c, x, y - 1, 0.6, 0, [RED, YEL], false);
    else if (k === 'box') boxKite(c, x - 1, y + 1, 0.42, 0.2, RED, '#a82a2a');
    else if (k === 'del') delta(c, x, y - 10, 0.7, 0, GRN, '#2a8a4a');
    else tetKite(c, x, y - 11, 0.75, 3);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which kite is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Kites = GG.dr.kit('kites', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.waving = waving; SET.rising = rising; SET.riding = riding; SET.building = building;
  GG.pickTable(SET, {
    key: 'kites', pre: 'xb', per: PER_DAY, order: order, qs: QS, facts: GG.KITES_FACTS, next: 'nextCard',
    intro: 'The diamond kite, the box kite, the delta kite and the tetrahedral kite are four kinds of kite, each built in its own way.',
    q: 'Which kite is it?',
    run: 'Off to find out\u2026', more: 'And a question about kites:',
    at: 'the kites board'
  });
  GG.tableBase(SET, { label: ['KITES', 'kites board'], prompt: ['Tap to look at the kites', 'Tap to look at today\u2019s kite cards'], spot: [353, 300, -1180, 14, true, 2], key: 'kites', pre: 'xb', hint: 'Near here there is a kites board. Is each card about a diamond kite, a box kite, a delta kite or a tetrahedral kite?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a diamond kite flying on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      sky(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      diamond(c, 2, -36, 0.45, 0.2, [RED, YEL], false);
      nib(c, 'rgba(46,52,64,0.6)', 0.8); sline(c, 2, -26, -12, -20);
    }], draw: ['xb-stage', GG.dr.scene(SET, 'screen-kites', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
