/* Guin's Garden - v1.423: Bach, Handel, Vivaldi or Mozart?

   A composers board: four composers whose music is still played all over
   the world. Each day three cards come up, each about one of them, and
   she says which composer it is about. On the board on the right, the
   card's one comes to life: an organ's pipes sound one after another for
   Bach, a barge of musicians goes up the Thames for Handel, a tree goes
   from spring to winter for Vivaldi, and stars come out one by one for
   Mozart, as in Twinkle, Twinkle, Little Star.

   Sources (Wikipedia):
   - Johann Sebastian Bach: born in Eisenach on 21 March 1685; in 1705 he
     was away for about four months to hear Reincken and Buxtehude play,
     a 450 km journey each way, reportedly on foot; The Well-Tempered
     Clavier has 24 pairs of preludes and fugues in every major and minor
     key, in two volumes; the Bach family spanned four generations of
     musicians in Thuringia, and four of his children became composers;
     in 1723 he became Thomaskantor, director of church music, in
     Leipzig, for four churches; more than 200 cantatas; the Goldberg
     Variations, for two-manual harpsichord, published in 1741; a
     violinist, violist and organist.
   - George Frideric Handel: born in Halle on 5 March 1685; settled in
     London in 1712; a British subject from 1727; Messiah composed in
     London between 22 August and 14 September 1741, first performed in
     Dublin on 13 April 1742; 42 operas; from 1723 he rented the house at
     25 Brook Street, where he rehearsed, copied music and sold tickets,
     now the Handel House Museum.
   - Water Music: first played on 17 July 1717, when King George I went
     up the Thames on a royal barge from Whitehall towards Chelsea, with
     about 50 musicians on a barge of their own; the rising tide carried
     the barge upstream without rowing; the king had it played at least
     three times; often published as three suites.
   - Antonio Vivaldi: born in Venice on 4 March 1678; called il Prete
     Rosso, the Red Priest, for his red hair, a family trait; his father
     taught him the violin; more than 500 concertos, about 350 for a solo
     instrument and strings, 230 of them for violin; from 1703 violin
     master at the Ospedale della Pieta in Venice, where the most
     talented girls he taught played in its famous orchestra.
   - The Four Seasons (Vivaldi): four violin concertos, published in 1725
     in Amsterdam; each with three movements, fast, slow and fast; with
     sonnets, possibly by Vivaldi himself; they picture singing birds,
     storms and frozen landscapes, and while the goatherd sleeps, his
     barking dog can be heard in the viola section.
   - Wolfgang Amadeus Mozart: born in Salzburg on 27 January 1756; by
     five he was able on the keyboard and violin and had begun to
     compose; as children he and his sister Nannerl toured the courts of
     Europe, from Munich to Paris and London; he wrote his first symphony
     when he was eight; he completed more than 800 works; a letter from
     his father says that in Rome he heard Allegri's Miserere twice and
     wrote it out from memory.
   - Ah! vous dirai-je, maman: Mozart wrote twelve variations on the tune,
     in 1781 or 1782; Twinkle, Twinkle, Little Star, the Alphabet Song and
     Baa, Baa, Black Sheep all use this melody.

   Other files: index.html (#screen-composers), css/style.css (#ww-stage),
   src/data/changelog.js and the notebook's topic list (Light and sound). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,30,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10545;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bac', name: 'Bach', short: 'Bach', secret: 'Born in Eisenach' },
    { id: 'han', name: 'Handel', short: 'Handel', secret: 'Born in Halle' },
    { id: 'viv', name: 'Vivaldi', short: 'Vivaldi', secret: 'Born in Venice' },
    { id: 'moz', name: 'Mozart', short: 'Mozart', secret: 'Born in Salzburg' }
  ];
  var CARDS = [
    { id: 'longwalk', k: 'bac', name: 'A long way on foot', ask: 'In 1705 he went 450 km each way, on foot, the story goes, to hear famous organists play.',
      says: 'Bach! He was away for about four months.' },
    { id: 'everykey', k: 'bac', name: 'In every key', ask: 'He wrote a prelude and a fugue in every major and minor key: 24 pairs, in each of two books.',
      says: 'Bach! The two books are called The Well-Tempered Clavier.' },
    { id: 'fourgens', k: 'bac', name: 'A family of music', ask: 'His family had musicians for four generations, and four of his children became composers too.',
      says: 'Bach! Carl Philipp Emanuel and Johann Christian were two of them.' },
    { id: 'onriver', k: 'han', name: 'Music on the river', ask: 'In 1717, about 50 musicians played his music on a barge on the Thames, for King George I.',
      says: 'Handel! It is called the Water Music, and the king had it played at least three times.' },
    { id: 'threeweeks', k: 'han', name: 'About three weeks', ask: 'In 1741, it took him only about three weeks to write his Messiah.',
      says: 'Handel! It was first played in Dublin, the next year.' },
    { id: 'brookst', k: 'han', name: 'A house in London', ask: 'His house at 25 Brook Street, where he practised and sold tickets, is now a museum.',
      says: 'Handel! He lived there from 1723.' },
    { id: 'redhair', k: 'viv', name: 'The Red Priest', ask: 'He was a priest who was called the Red Priest, for the colour of his hair.',
      says: 'Vivaldi! Red hair ran in his family.' },
    { id: 'seasons', k: 'viv', name: 'Spring to winter', ask: 'He wrote four violin concertos, one for each season of the year.',
      says: 'Vivaldi! Together they are called The Four Seasons.' },
    { id: 'barking', k: 'viv', name: 'A barking dog', ask: 'In one piece, a goatherd sleeps while his dog barks, and the violas play the barking.',
      says: 'Vivaldi! It is in Spring, the first of The Four Seasons.' },
    { id: 'twinkle', k: 'moz', name: 'Twinkle, twinkle', ask: 'He wrote twelve variations on the tune we sing as Twinkle, Twinkle, Little Star.',
      says: 'Mozart! The tune is an old French song.' },
    { id: 'atfive', k: 'moz', name: 'Composing at five', ask: 'By the time he was five, he could play the keyboard and the violin, and had begun to compose.',
      says: 'Mozart! He was born in 1756.' },
    { id: 'firstsym', k: 'moz', name: 'A symphony at eight', ask: 'He wrote his first symphony when he was only eight years old.',
      says: 'Mozart! He was on a long tour of Europe with his family at the time.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'twin1685', q: 'Handel was born in 1685. Which other composer on this board was born that year?',
      opts: ['Bach', 'Vivaldi', 'Mozart'], right: 0,
      why: 'Bach and Handel were both born in 1685, in what is now Germany, only a few weeks apart.' },
    { id: 'leipzigq', q: 'In 1723, where did Bach become the director of church music?',
      opts: ['Leipzig', 'Glasgow', 'Rome'], right: 0,
      why: 'He was the music director for four churches in Leipzig, and for the St Thomas School.' },
    { id: 'londonq', q: 'In which year did Handel settle in London?',
      opts: ['1712', '1812', '1612'], right: 0,
      why: 'He spent most of his working life in London, and became a British subject in 1727.' },
    { id: 'operasq', q: 'How many operas did Handel write?',
      opts: ['42', '4', '420'], right: 0,
      why: 'Handel wrote 42 operas, as well as Messiah and the Water Music.' },
    { id: 'violinq', q: 'Which instrument did Vivaldi\u2019s father teach him to play?',
      opts: ['The violin', 'The trumpet', 'The harp'], right: 0,
      why: 'Vivaldi wrote more than 500 concertos, and 230 of them are for the violin.' },
    { id: 'printedq', q: 'Where was The Four Seasons first printed, in 1725?',
      opts: ['Amsterdam', 'Moscow', 'Cairo'], right: 0,
      why: 'It was printed in Amsterdam, with eight more of Vivaldi\u2019s concertos.' },
    { id: 'worksq', q: 'How many works did Mozart finish in his life?',
      opts: ['More than 800', 'About 20', 'Just one'], right: 0,
      why: 'Mozart finished more than 800 works, from little pieces to operas.' },
    { id: 'tuneq', q: 'Which songs use the same tune as Twinkle, Twinkle, Little Star?',
      opts: ['The Alphabet Song and Baa, Baa, Black Sheep', 'Happy Birthday', 'Jingle Bells'], right: 0,
      why: 'The Alphabet Song and Baa, Baa, Black Sheep both use the same tune.' }
  ];
  GG.COMPOSERS_FACTS = [
    'The Bach family had musicians for four generations, in the part of Germany called Thuringia.',
    'Bach wrote more than 200 cantatas, pieces for singers and players.',
    'Bach\u2019s Goldberg Variations, for a harpsichord with two keyboards, came out in 1741.',
    'Bach played the violin and the viola, as well as the organ.',
    'Handel\u2019s Water Music is often printed as three suites.',
    'When the Water Music was first played, the rising tide carried the king\u2019s barge up the Thames, with no need for rowing.',
    'Handel\u2019s Messiah was first played in Dublin, on 13 April 1742.',
    'In 1703, Vivaldi began teaching the violin in Venice, where the best of the girls he taught played in a famous orchestra.',
    'Each of the concertos in The Four Seasons has three parts, called movements: fast, slow and fast.',
    'The Four Seasons came with poems, sonnets, that may have been written by Vivaldi himself.',
    'As children, Mozart and his sister Nannerl played for courts across Europe, in cities such as Munich, Paris and London.',
    'A letter from Mozart\u2019s father says that in Rome, Mozart heard a long piece of music twice, then wrote it all out from memory.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#a8d4f0', SKY1 = '#e2f2fa', WOOD = '#9a6a3e', WOODD = '#6e4a2a', PAPER = '#f6efd8', SKIN = '#e8b894',
    NIGHT0 = '#16203e', NIGHT1 = '#2e3a66', RIVER = '#5a9ac8', GRASS = '#7ab85a', PIPE = '#d8b860', PIPED = '#a8883a';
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
  /* a music note, its head at (x, y), s big (drawn, not a letter) */
  function note(c, x, y, s, col) {
    c.fillStyle = col || INK; ell(c, x, y, 3.4 * s, 2.5 * s, -0.4);
    nib(c, col || INK, 1.3 * s); sline(c, x + 3 * s, y - 0.5 * s, x + 3 * s, y - 13 * s);
    c.beginPath(); c.moveTo(x + 3 * s, y - 13 * s); c.quadraticCurveTo(x + 8 * s, y - 9 * s, x + 7 * s, y - 5 * s); c.stroke();
  }
  /* a simple person standing, their feet at (x, y), s big */
  function person(c, x, y, s, coat, hair) {
    c.fillStyle = '#3a3a4a'; c.fillRect(x - 4 * s, y - 14 * s, 3 * s, 14 * s); c.fillRect(x + 1 * s, y - 14 * s, 3 * s, 14 * s);
    c.fillStyle = coat; GG.roundRect(c, x - 6 * s, y - 32 * s, 12 * s, 20 * s, 3 * s); c.fill();
    c.fillStyle = SKIN; circ(c, x, y - 38 * s, 6 * s);
    c.fillStyle = hair; c.beginPath(); c.arc(x, y - 39 * s, 6.4 * s, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#2e2a30'; circ(c, x - 2 * s, y - 38 * s, 0.8 * s); circ(c, x + 2 * s, y - 38 * s, 0.8 * s);
  }
  /* a keyboard seen from the front, its top left at (x, y), n white keys, each w wide and h long */
  function keys(c, x, y, n, w, h, down) {
    var i;
    for (i = 0; i < n; i++) { c.fillStyle = i === down ? '#ffe08a' : '#fbfbf6'; c.fillRect(x + i * w + 0.5, y, w - 1, h); }
    c.fillStyle = '#2a2a30';
    for (i = 0; i < n - 1; i++) if (i % 7 !== 2 && i % 7 !== 6) c.fillRect(x + (i + 1) * w - w * 0.3, y, w * 0.6, h * 0.6);
  }
  /* an organ's front: a row of pipes, tallest in the middle, on a wooden case, its bottom middle at (x, y), s big; lit picks a pipe to glow */
  function organ(c, x, y, s, lit) {
    var n = 9, i;
    c.fillStyle = WOODD; c.fillRect(x - 48 * s, y - 34 * s, 96 * s, 34 * s);
    c.fillStyle = WOOD; c.fillRect(x - 44 * s, y - 30 * s, 88 * s, 26 * s);
    for (i = 0; i < n; i++) {
      var off = i - (n - 1) / 2, h = (70 - Math.abs(off) * 11) * s, px = x + off * 10 * s;
      c.fillStyle = i === lit ? '#fff0a0' : PIPE; c.fillRect(px - 3.6 * s, y - 34 * s - h, 7.2 * s, h);
      c.fillStyle = PIPED; c.fillRect(px + 1.6 * s, y - 34 * s - h, 2 * s, h);
      c.fillStyle = '#4a3a2a'; ell(c, px, y - 34 * s - h * 0.25, 2.4 * s, 1.2 * s);
    }
  }
  /* a barge, its middle at (x, y), s big, with players aboard under a little roof */
  function barge(c, x, y, s, players) {
    c.fillStyle = '#8a3a2a'; poly(c, [[x - 46 * s, y - 8 * s], [x + 46 * s, y - 8 * s], [x + 36 * s, y + 6 * s], [x - 40 * s, y + 6 * s]]); c.fill();
    c.fillStyle = '#d8a840'; c.fillRect(x - 44 * s, y - 10 * s, 88 * s, 3 * s);
    if (players) {
      var cols = ['#3a5a9a', '#9a3a5a', '#3a8a5a', '#7a5a2a'];
      for (var i = 0; i < 4; i++) { var px = x - 27 * s + i * 18 * s; c.fillStyle = cols[i]; GG.roundRect(c, px - 4 * s, y - 24 * s, 8 * s, 14 * s, 2 * s); c.fill(); c.fillStyle = SKIN; circ(c, px, y - 27 * s, 4 * s); c.fillStyle = '#e8e4dc'; circ(c, px, y - 29 * s, 3.4 * s); }
      c.fillStyle = '#c84a3a'; poly(c, [[x - 40 * s, y - 34 * s], [x + 40 * s, y - 34 * s], [x + 34 * s, y - 40 * s], [x - 34 * s, y - 40 * s]]); c.fill();
      nib(c, '#6a4a2a', 1.6 * s); sline(c, x - 36 * s, y - 34 * s, x - 36 * s, y - 10 * s); sline(c, x + 36 * s, y - 34 * s, x + 36 * s, y - 10 * s);
    }
  }
  /* a tree, its foot at (x, y), s big, in season k: 0 spring, 1 summer, 2 autumn, 3 winter */
  function tree(c, x, y, s, k) {
    c.fillStyle = '#7a5434'; c.fillRect(x - 3 * s, y - 30 * s, 6 * s, 30 * s);
    nib(c, '#7a5434', 2.4 * s); sline(c, x, y - 22 * s, x - 12 * s, y - 34 * s); sline(c, x, y - 24 * s, x + 12 * s, y - 36 * s);
    var crown = [[0, -44, 18], [-12, -36, 13], [12, -37, 13]];
    if (k === 3) {
      /* bare twigs, with snow lying along the tops of the branches */
      nib(c, '#7a5434', 1.4 * s); sline(c, x - 12 * s, y - 34 * s, x - 16 * s, y - 42 * s); sline(c, x + 12 * s, y - 36 * s, x + 17 * s, y - 43 * s); sline(c, x, y - 30 * s, x + 2 * s, y - 44 * s);
      c.fillStyle = '#ffffff'; [[-6, -29, 6, -0.75], [6, -31, 6, 0.8], [-14, -38, 2.6, -1.1], [14, -40, 2.6, 1.0], [1, -38, 2.4, 1.4]].forEach(function (B) { ell(c, x + B[0] * s, y + B[1] * s - 1.4 * s, B[2] * s, 1.5 * s, B[3]); });
      return;
    }
    var col = k === 0 ? '#a8dc7a' : k === 1 ? '#3e9a3e' : '#e08a2e';
    c.fillStyle = col; crown.forEach(function (B) { circ(c, x + B[0] * s, y + B[1] * s, B[2] * s); });
    if (k === 0) { c.fillStyle = '#ffd0e0'; [[-6, -48], [8, -42], [-14, -36], [14, -34], [2, -54], [-2, -38]].forEach(function (P) { circ(c, x + P[0] * s, y + P[1] * s, 2.2 * s); }); }
    if (k === 2) { c.fillStyle = '#c85a2a'; [[-6, -48], [8, -40], [-14, -32]].forEach(function (P) { circ(c, x + P[0] * s, y + P[1] * s, 3 * s); }); }
  }
  /* a star, its middle at (x, y), r big */
  function star(c, x, y, r, col) {
    c.fillStyle = col || '#fff2a0'; c.beginPath();
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; if (i) c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); else c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    c.closePath(); c.fill();
  }
  /* a violin, its middle at (x, y), s big, tipped by a */
  function violin(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#b8642a'; ell(c, 0, 8 * s, 9 * s, 8 * s); ell(c, 0, -6 * s, 7 * s, 6.5 * s);
    c.fillStyle = '#8a4a1e'; c.fillRect(-1.6 * s, -26 * s, 3.2 * s, 22 * s);
    c.fillStyle = '#2a1e18'; c.fillRect(-1.2 * s, -6 * s, 2.4 * s, 14 * s);
    c.restore();
  }
  /* a dog, standing, its feet at (x, y), s big, its mouth open to bark if bark */
  function dog(c, x, y, s, bark) {
    c.fillStyle = '#c89a5a'; GG.roundRect(c, x - 12 * s, y - 14 * s, 22 * s, 9 * s, 4 * s); c.fill();
    c.fillRect(x - 10 * s, y - 7 * s, 3 * s, 7 * s); c.fillRect(x + 5 * s, y - 7 * s, 3 * s, 7 * s);
    circ(c, x + 12 * s, y - 17 * s, 5.5 * s);
    c.fillStyle = '#8a6a3a'; ell(c, x + 9 * s, y - 20 * s, 2.2 * s, 4 * s, -0.4);
    c.fillStyle = '#c89a5a'; ell(c, x + 17 * s, y - 16 * s, 3.6 * s, bark ? 2.6 * s : 2 * s);
    c.fillStyle = '#2a2a30'; circ(c, x + 13.5 * s, y - 18.5 * s, 0.9 * s); circ(c, x + 20 * s, y - 17 * s, 1 * s);
    nib(c, '#c89a5a', 2.4 * s); c.beginPath(); c.moveTo(x - 12 * s, y - 12 * s); c.quadraticCurveTo(x - 18 * s, y - 16 * s, x - 17 * s, y - 22 * s); c.stroke();
    if (bark) { nib(c, 'rgba(46,52,64,0.6)', 1.4 * s); for (var i = 0; i < 3; i++) { c.beginPath(); c.arc(x + 20 * s, y - 16 * s, (6 + i * 4) * s, -0.5, 0.5); c.stroke(); } }
  }
  /* a quill pen, its tip at (x, y), s big */
  function quill(c, x, y, s) {
    c.fillStyle = '#fbfbf6'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6 * s, y - 16 * s, x + 18 * s, y - 34 * s); c.quadraticCurveTo(x + 6 * s, y - 22 * s, x, y); c.fill();
    nib(c, '#8a8a90', 1 * s); sline(c, x, y, x + 15 * s, y - 30 * s);
  }
  /* a sheet of music, its top left at (x, y), w wide */
  function sheet(c, x, y, w, h) {
    c.fillStyle = PAPER; c.fillRect(x, y, w, h);
    nib(c, 'rgba(46,52,64,0.4)', 1);
    for (var r = 0; r < 2; r++) for (var i = 0; i < 5; i++) sline(c, x + 6, y + 12 + r * 30 + i * 4, x + w - 6, y + 12 + r * 30 + i * 4);
    [[16, 20, 0], [30, 16, 0], [44, 22, 0], [20, 46, 1], [36, 50, 1], [50, 44, 1]].forEach(function (N) { if (N[0] < w - 8) note(c, x + N[0], y + N[1], 0.55, INK); });
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'longwalk') {
      sky(c, 18, 54, 184, 150); c.fillStyle = GRASS; c.fillRect(18, 204, 184, 98);
      c.fillStyle = '#d8c49a'; poly(c, [[18, 262], [202, 222], [202, 240], [18, 302]]); c.fill();
      /* far hills, and the way going on and on */
      c.fillStyle = '#9ac87a'; c.beginPath(); c.moveTo(18, 204); c.quadraticCurveTo(80, 176, 140, 204); c.quadraticCurveTo(170, 188, 202, 204); c.closePath(); c.fill();
      person(c, 70, 262, 2, '#5a4a7a', '#6a4a3a');
      nib(c, '#7a5434', 3); sline(c, 86, 200, 94, 262);
      box(c, '450 km', 148, 92, 96);
      tag(c, 'a long way on foot', 110, 282);
    } else if (id === 'everykey') {
      backdrop(c, 18, 54, 184, 248, '#efe6d2', '#ddd0b4');
      /* two books of music above a keyboard */
      c.fillStyle = '#7a3a3a'; c.fillRect(34, 76, 70, 92); c.fillStyle = '#3a4a7a'; c.fillRect(116, 76, 70, 92);
      sheet(c, 40, 82, 58, 78); sheet(c, 122, 82, 58, 78);
      c.fillStyle = WOODD; c.fillRect(24, 186, 172, 58);
      keys(c, 30, 194, 14, 11.6, 44, -1);
      box(c, '24 pairs', 110, 253, 100);
      tag(c, 'in every key', 110, 282);
    } else if (id === 'fourgens') {
      backdrop(c, 18, 54, 184, 248, '#f0e8f4', '#ddd0e4');
      c.fillStyle = WOOD; c.fillRect(18, 238, 184, 64);
      /* four people in a row, from grandparents to children, with music round them */
      person(c, 46, 240, 2.0, '#4a5a8a', '#e8e4dc');
      person(c, 88, 240, 1.9, '#8a4a5a', '#6a4a3a');
      person(c, 128, 240, 1.6, '#4a8a6a', '#3a2a22');
      person(c, 164, 240, 1.25, '#c88a3a', '#8a5a2a');
      [[40, 104], [96, 92], [140, 110], [176, 128]].forEach(function (N) { note(c, N[0], N[1], 1.1, '#7a4a8a'); });
      tag(c, 'a family of music', 110, 282);
    } else if (id === 'onriver') {
      sky(c, 18, 54, 184, 120); c.fillStyle = '#9ab8a0'; c.fillRect(18, 174, 184, 18);
      backdrop(c, 18, 190, 184, 112, RIVER, '#3a6a98');
      barge(c, 108, 216, 1.15, true);
      [[52, 140], [86, 128], [130, 134], [164, 122]].forEach(function (N) { note(c, N[0], N[1], 1, INK); });
      nib(c, 'rgba(255,255,255,0.5)', 2); for (i = 0; i < 4; i++) sline(c, 30 + i * 46, 248 + (i % 2) * 8, 54 + i * 46, 248 + (i % 2) * 8);
      box(c, '1717', 52, 82, 70);
      tag(c, 'music on the river', 110, 282);
    } else if (id === 'threeweeks') {
      backdrop(c, 18, 54, 184, 248, '#efe6d2', '#ddd0b4');
      /* a calendar, with three of its weeks done */
      c.fillStyle = '#ffffff'; c.fillRect(30, 70, 112, 104); c.fillStyle = '#c84a3a'; c.fillRect(30, 70, 112, 18);
      for (var r = 0; r < 4; r++) for (i = 0; i < 7; i++) { c.fillStyle = r < 3 ? '#ffd84a' : '#eeeeee'; c.fillRect(34 + i * 15.4, 94 + r * 19.6, 12, 15); }
      sheet(c, 92, 176, 92, 80);
      quill(c, 150, 232, 1.4);
      tag(c, 'about three weeks', 110, 282);
    } else if (id === 'brookst') {
      sky(c, 18, 54, 184, 248);
      /* a tall brick house in a London street */
      c.fillStyle = '#a85a3a'; c.fillRect(40, 78, 140, 190);
      c.fillStyle = '#c87a5a'; for (i = 0; i < 12; i++) c.fillRect(40, 84 + i * 16, 140, 1.5);
      c.fillStyle = '#e8e4dc'; c.fillRect(36, 72, 148, 8);
      for (var row = 0; row < 3; row++) for (i = 0; i < 3; i++) { if (row === 2 && i === 1) continue; c.fillStyle = '#ffffff'; c.fillRect(56 + i * 40, 92 + row * 52, 28, 38); c.fillStyle = '#5a7a9a'; c.fillRect(59 + i * 40, 95 + row * 52, 22, 32); }
      c.fillStyle = '#2e3a5a'; GG.roundRect(c, 96, 196, 28, 52, 12); c.fill();
      c.fillStyle = '#d8b860'; circ(c, 118, 224, 2);
      c.fillStyle = '#8a8a8a'; c.fillRect(30, 268, 160, 34);
      box(c, '25', 110, 180, 44);
      tag(c, 'a house in London', 110, 282);
    } else if (id === 'redhair') {
      backdrop(c, 18, 54, 184, 248, '#f4e8dc', '#e4d0bc');
      /* a priest's long black coat, red hair, and a violin */
      c.fillStyle = '#2a2a34'; GG.roundRect(c, 76, 140, 68, 132, 14); c.fill();
      c.fillStyle = SKIN; circ(c, 110, 116, 22);
      c.fillStyle = '#d0502a'; c.beginPath(); c.arc(110, 112, 24, Math.PI * 1.02, Math.PI * 1.98); c.fill();
      ell(c, 88, 118, 6, 14); ell(c, 132, 118, 6, 14);
      c.fillStyle = '#2e2a30'; circ(c, 102, 118, 2); circ(c, 118, 118, 2);
      nib(c, '#8a5a4a', 2); c.beginPath(); c.arc(110, 124, 6, 0.3, Math.PI - 0.3); c.stroke();
      violin(c, 152, 190, 1.6, 0.5);
      nib(c, '#6a4a2a', 2); sline(c, 118, 228, 186, 156);
      tag(c, 'red hair', 110, 282);
    } else if (id === 'seasons') {
      backdrop(c, 18, 54, 184, 248, '#eef4f8', '#dce8ee');
      /* the same tree four times: spring, summer, autumn and winter */
      var bg = ['#dff0d0', '#cfe8f8', '#f4e0c4', '#e8eef4'];
      for (i = 0; i < 4; i++) {
        var px = 22 + (i % 2) * 90, py = 60 + Math.floor(i / 2) * 104;
        c.fillStyle = bg[i]; c.fillRect(px, py, 86, 100);
        c.fillStyle = i === 3 ? '#ffffff' : GRASS; c.fillRect(px, py + 84, 86, 16);
        tree(c, px + 43, py + 88, 1.25, i);
      }
      tag(c, 'spring to winter', 110, 282);
    } else if (id === 'barking') {
      sky(c, 18, 54, 184, 150); c.fillStyle = GRASS; c.fillRect(18, 204, 184, 98);
      tree(c, 60, 214, 2.2, 0);
      /* the goatherd, asleep under the tree, and the dog barking */
      c.fillStyle = '#6a5a3a'; GG.roundRect(c, 40, 222, 62, 14, 6); c.fill();
      c.fillStyle = SKIN; circ(c, 36, 226, 9);
      nib(c, '#2e2a30', 1.4); sline(c, 30, 225, 34, 225); sline(c, 38, 225, 42, 225);
      dog(c, 136, 248, 2.2, true);
      tag(c, 'a barking dog', 110, 282);
    } else if (id === 'twinkle') {
      backdrop(c, 18, 54, 184, 248, NIGHT0, NIGHT1);
      [[46, 86, 9], [92, 72, 6], [150, 94, 11], [178, 70, 5], [66, 138, 5], [124, 130, 7], [170, 150, 5], [40, 176, 6], [100, 176, 4]].forEach(function (S) { star(c, S[0], S[1], S[2]); });
      c.fillStyle = WOODD; c.fillRect(30, 204, 160, 46);
      keys(c, 36, 210, 12, 12.4, 34, 5);
      tag(c, 'twinkle, twinkle', 110, 282);
    } else if (id === 'atfive') {
      backdrop(c, 18, 54, 184, 248, '#f4ecdc', '#e2d4bc');
      c.fillStyle = WOOD; c.fillRect(18, 248, 184, 54);
      /* a little child on a tall stool at a harpsichord */
      c.fillStyle = WOODD; c.fillRect(96, 160, 104, 70); c.fillStyle = WOOD; c.fillRect(100, 166, 96, 16);
      keys(c, 100, 182, 8, 12, 22, 3);
      c.fillStyle = '#6a4a2a'; c.fillRect(104, 230, 6, 20); c.fillRect(186, 230, 6, 20);
      c.fillStyle = '#7a5434'; c.fillRect(52, 210, 34, 6); c.fillRect(56, 216, 4, 34); c.fillRect(78, 216, 4, 34);
      person(c, 70, 212, 1.3, '#c84a6a', '#c8a060');
      nib(c, '#c84a6a', 4); sline(c, 74, 180, 104, 186);
      box(c, 'age 5', 64, 92, 76);
      tag(c, 'composing at five', 110, 282);
    } else if (id === 'firstsym') {
      backdrop(c, 18, 54, 184, 248, '#efe6d2', '#ddd0b4');
      c.fillStyle = WOODD; c.fillRect(18, 210, 184, 20); c.fillStyle = WOOD; c.fillRect(18, 206, 184, 8);
      sheet(c, 78, 102, 110, 100);
      quill(c, 120, 176, 1.5);
      person(c, 50, 252, 1.35, '#3a6a9a', '#c8a060');
      box(c, 'age 8', 64, 82, 76);
      tag(c, 'a symphony at eight', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a2436';
  var IX = { bac: 238, han: 284, viv: 330, moz: 376 }, IY = 86;
  var WX = { bac: 222, han: 310, viv: 222, moz: 310 }, WY = { bac: 140, han: 140, viv: 206, moz: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* which of the organ's nine pipes is sounding, one after another, from 0 to 8 */
  function sounding(f) { return Math.max(0, Math.min(8, Math.floor(clamp(+f || 0, 0, 0.999) * 9))); }
  /* how far the barge has gone up the river, from 0 to 1 */
  function drifting(f) { return ease(clamp(((+f || 0) - 0.05) / 0.85, 0, 1)); }
  /* which season the tree is in: 0 spring, 1 summer, 2 autumn, 3 winter */
  function season(f) { return Math.max(0, Math.min(3, Math.floor(clamp(+f || 0, 0, 0.999) * 4))); }
  /* how many stars have come out, from 0 to 7 */
  function twinkling(f) { return Math.max(0, Math.min(7, Math.floor(clamp(((+f || 0) - 0.05) / 0.75, 0, 1) * 7.999))); }
  var STARS = [[14, 14, 5], [32, 26, 3.6], [50, 12, 4.4], [66, 28, 5.4], [76, 10, 3.2], [24, 42, 3.4], [58, 44, 4]];
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'bac') {
      backdrop(c, x, y, WW, WH, '#4a3a5a', '#2e243e');
      var p = lit ? sounding(f) : -1;
      organ(c, x + 42, y + 60, 0.42, p);
      if (lit) note(c, x + 42 + (p - 4) * 4.2, y + 12 - (f * 9 % 1) * 6, 0.6, '#fff0a0');
    } else if (k === 'han') {
      sky(c, x, y, WW, 30); c.fillStyle = '#9ab8a0'; c.fillRect(x, y + 28, WW, 6);
      backdrop(c, x, y + 34, WW, 28, RIVER, '#3a6a98');
      var u = lit ? drifting(f) : 0.4;
      barge(c, x + 4 + u * 76, y + 46, 0.36, true);
      nib(c, 'rgba(255,255,255,0.5)', 1); for (i = 0; i < 3; i++) sline(c, x + 8 + i * 28, y + 56, x + 18 + i * 28, y + 56);
    } else if (k === 'viv') {
      var sn = lit ? season(f) : 1, bgs = ['#dff0d0', '#cfe8f8', '#f4e0c4', '#e8eef4'];
      c.fillStyle = bgs[sn]; c.fillRect(x, y, WW, WH);
      c.fillStyle = sn === 3 ? '#ffffff' : GRASS; c.fillRect(x, y + 50, WW, 12);
      tree(c, x + 42, y + 54, 0.82, sn);
      if (sn === 3) { c.fillStyle = '#ffffff'; for (i = 0; i < 8; i++) circ(c, x + 6 + i * 10.5, y + 6 + ((i * 17 + f * 120) % 40), 1.4); }
    } else {
      backdrop(c, x, y, WW, WH, NIGHT0, NIGHT1);
      var n = lit ? twinkling(f) : 3;
      for (i = 0; i < n; i++) { var S = STARS[i]; star(c, x + S[0], y + S[1], S[2]); }
      c.fillStyle = WOODD; c.fillRect(x, y + 50, WW, 12);
      keys(c, x + 4, y + 52, 9, 8.4, 10, lit ? i % 9 : -1);
    }
    c.restore();
  }
  var SAY = { bac: 'the organ plays', han: 'up the Thames', viv: 'through the seasons', moz: 'twinkle, twinkle' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-composers', BG, 0.6, function (e2) {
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
    if (k === 'bac') { backdrop(c, x - 15, y - 15, 30, 30, '#4a3a5a', '#2e243e'); organ(c, x, y + 15, 0.3, 4); }
    else if (k === 'han') { sky(c, x - 15, y - 15, 30, 16); backdrop(c, x - 15, y + 1, 30, 14, RIVER, '#3a6a98'); barge(c, x, y + 6, 0.26, true); }
    else if (k === 'viv') { c.fillStyle = '#f4e0c4'; c.fillRect(x - 15, y - 15, 30, 30); c.fillStyle = GRASS; c.fillRect(x - 15, y + 9, 30, 6); tree(c, x, y + 12, 0.5, 2); }
    else { backdrop(c, x - 15, y - 15, 30, 30, NIGHT0, NIGHT1); star(c, x, y - 2, 9); star(c, x - 9, y + 8, 3); star(c, x + 9, y + 7, 2.6); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which composer?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Composers = GG.dr.kit('composers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.sounding = sounding; SET.drifting = drifting; SET.season = season; SET.twinkling = twinkling;
  GG.pickTable(SET, {
    key: 'composers', pre: 'ww', per: PER_DAY, order: order, qs: QS, facts: GG.COMPOSERS_FACTS, next: 'nextCard',
    intro: 'Johann Sebastian Bach, George Frideric Handel, Antonio Vivaldi and Wolfgang Amadeus Mozart are four composers whose music is still played all over the world.',
    q: 'Which composer is it about?',
    run: 'Off to find out\u2026', more: 'And a question about the composers:',
    at: 'the composers board'
  });
  GG.tableBase(SET, { label: ['COMPOSERS', 'composers board'], prompt: ['Tap to look at the composers', 'Tap to look at today\u2019s composer cards'], spot: [350, -1180, -300, 14, true, 2], key: 'composers', pre: 'ww', hint: 'Near here there is a composers board. Is each card about Bach, Handel, Vivaldi or Mozart?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with notes on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = PAPER; c.fillRect(-15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      nib(c, 'rgba(46,52,64,0.45)', 0.8); for (var i = 0; i < 5; i++) sline(c, -13, -42 + i * 3, 13, -42 + i * 3);
      note(c, -7, -33, 0.55, INK); note(c, 4, -36, 0.55, INK);
    }], draw: ['ww-stage', GG.dr.scene(SET, 'screen-composers', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
