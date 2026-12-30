/* Guin's Garden - v1.447: Haiku, limerick, sonnet or acrostic?

   A board of four kinds of poem: the haiku, the limerick, the sonnet and
   the acrostic. Each day three cards come up, each about one of them, and
   she says which it is about. On the board on the right, the card's one is
   written out in its little window, its lines coming one by one: a haiku's
   three lines of 5, 7 and 5 sounds, under a sprig of blossom; a limerick's
   five lines, their rhymes going A, A, B, B, A; a sonnet's fourteen lines,
   with its turn at the ninth; or an acrostic whose first letters spell BUG.

   Sources (Wikipedia, Haiku, Limerick (poetry), Sonnet, Shakespeare's
   sonnets, Acrostic, Through the Looking-Glass and Glossary of poetry
   terms):
   - the haiku: traditional Japanese haiku have three phrases of 17 on in
     a 5, 7, 5 pattern; in English, three lines in a 5, 7, 5 syllable
     pattern; it traditionally contains a kigo, a word or phrase for the
     season, and a kireji, or cutting word, typically appears at the end of
     one of its three phrases; it began as the opening part of a longer
     kind of Japanese poetry, the renga, and was given its present name by
     the writer Masaoka Shiki at the end of the 19th century; one of the
     best-known is the old pond: an old pond, a frog leaps in, the water's
     sound;
   - the limerick: five lines, the first, second and fifth rhyming and the
     shorter third and fourth sharing a different rhyme (AABBA); made
     popular by Edward Lear in his first A Book of Nonsense (1846), who
     wrote 212 of them, mostly thought of as nonsense; its name is
     generally taken to refer to the city or county of Limerick in Ireland,
     and may come from a parlour game whose refrain asked, Will you come up
     to Limerick?;
   - the sonnet: traditionally fourteen lines; typically the ninth line
     brings the turn, the volta; from the Italian sonetto, little song (from
     the Latin sonus, sound); it began in 13th-century Sicily, and Giacomo
     da Lentini is credited with its invention; Shakespeare's 154 sonnets
     were first published together in 1609, almost all three quatrains
     (four-line stanzas) and a final couplet (two rhyming lines);
   - the acrostic: the first letter of each line spells out a word, name
     or phrase when read downwards; from Greek words for highest or topmost
     and verse; in a double acrostic the first letters make the acrostic
     and the last letters the telestich; the closing poem of Through the
     Looking-Glass (December 1871), A boat beneath a sunny sky, is an
     acrostic whose first letters spell Alice Pleasance Liddell, after whom
     the book's Alice is named.
   (No board has poems; Uranus's moons named after Shakespeare's people
   are on the giant moons board, and this board keeps to his sonnets.)

   Other files: index.html (#screen-poems), css/style.css (#yc-stage),
   src/data/changelog.js and the notebook's topic list (Light and sound,
   with poems). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(74,63,92,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11265;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'hai', name: 'Haiku', short: 'Haiku', secret: 'Three short lines' },
    { id: 'lim', name: 'Limerick', short: 'Limerick', secret: 'Five lines, AABBA' },
    { id: 'son', name: 'Sonnet', short: 'Sonnet', secret: 'Fourteen lines' },
    { id: 'acr', name: 'Acrostic', short: 'Acrostic', secret: 'First letters spell' }
  ];
  var CARDS = [
    { id: 'threelines', k: 'hai', name: 'Five, seven, five', ask: 'A short poem from Japan, in three parts of 5, 7 and 5 sounds.',
      says: 'Haiku! It began as the opening part of a longer kind of Japanese poem, called renga.' },
    { id: 'seasonword', k: 'hai', name: 'A season word', ask: 'It traditionally has a kigo: a word that tells you which season the poem is in.',
      says: 'Haiku! A cutting word, called a kireji, often comes at the end of one of its three parts.' },
    { id: 'oldpond', k: 'hai', name: 'Old pond and frog', ask: 'One of the best known is about an old pond, a frog leaping in and the sound of the water.',
      says: 'Haiku! The writer Masaoka Shiki gave it its name at the end of the 19th century.' },
    { id: 'rhymes', k: 'lim', name: '1, 2 and 5 rhyme', ask: 'Its five lines go like this: the first, second and fifth rhyme, and the shorter third and fourth share a different rhyme.',
      says: 'Limerick! Its rhymes are written as AABBA.' },
    { id: 'lear1846', k: 'lim', name: 'Edward Lear, 1846', ask: 'Edward Lear made it popular in A Book of Nonsense, in 1846, and wrote 212 of them.',
      says: 'Limerick! Most of Lear\u2019s are thought of as nonsense poems.' },
    { id: 'irishcity', k: 'lim', name: 'A city in Ireland', ask: 'Its name is generally taken to come from a city and county in Ireland.',
      says: 'Limerick! It may also come from a party game that asked, Will you come up to Limerick?' },
    { id: 'turnnine', k: 'son', name: 'A turn at line nine', ask: 'It traditionally has fourteen lines, and its ninth line often brings a turn.',
      says: 'Sonnet! The turn is called the volta.' },
    { id: 'littlesong', k: 'son', name: 'A little song', ask: 'Its name comes from an Italian word meaning little song.',
      says: 'Sonnet! It began in Sicily in the 13th century, and Giacomo da Lentini is said to have invented it.' },
    { id: 'shakes154', k: 'son', name: 'Shakespeare\u2019s 154', ask: 'Shakespeare wrote 154 of them, first printed all together in 1609.',
      says: 'Sonnet! Almost all of his end with a couplet: two lines that rhyme.' },
    { id: 'downword', k: 'acr', name: 'A word down the side', ask: 'Read the first letter of each line from top to bottom, and they spell out a word or a name.',
      says: 'Acrostic! Its name comes from Greek words meaning top and verse.' },
    { id: 'alice1871', k: 'acr', name: 'Alice, 1871', ask: 'At the end of Through the Looking-Glass, the first letters of a poem\u2019s lines spell Alice Pleasance Liddell.',
      says: 'Acrostic! The Alice of the book was named after her.' },
    { id: 'bothways', k: 'acr', name: 'Spelt both ways', ask: 'In a double one, the first letters and the last letters of the lines both spell out a word.',
      says: 'Acrostic! The word the last letters spell is called a telestich.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'haikuq', q: 'How many sounds are in the three parts of a traditional haiku?',
      opts: ['5, 7 and 5', '3, 3 and 3', '10, 10 and 10'], right: 0,
      why: 'A traditional Japanese haiku has three parts of 5, 7 and 5 sounds.' },
    { id: 'kigoq', q: 'What does the kigo in a haiku tell you?',
      opts: ['Which season it is in', 'Who wrote it', 'How long it is'], right: 0,
      why: 'The kigo is a word that tells you which season the haiku is in.' },
    { id: 'limrhymeq', q: 'Which lines of a limerick rhyme with its first line?',
      opts: ['The second and the fifth', 'Only the third', 'None of them'], right: 0,
      why: 'In a limerick, the first, second and fifth lines rhyme, so its rhymes go AABBA.' },
    { id: 'learq', q: 'Who made the limerick popular in A Book of Nonsense, in 1846?',
      opts: ['Edward Lear', 'Charles Dickens', 'Jane Austen'], right: 0,
      why: 'Edward Lear made the limerick popular, and wrote 212 of them.' },
    { id: 'sonlinesq', q: 'How many lines does a sonnet traditionally have?',
      opts: ['Fourteen', 'Seventeen', 'Three'], right: 0,
      why: 'A sonnet traditionally has fourteen lines.' },
    { id: 'sonnameq', q: 'What does the Italian word that gave us sonnet mean?',
      opts: ['Little song', 'Big book', 'Long letter'], right: 0,
      why: 'Sonnet comes from the Italian sonetto, meaning little song.' },
    { id: 'shakesq', q: 'How many sonnets did Shakespeare write?',
      opts: ['154', '15', '1,054'], right: 0,
      why: 'Shakespeare wrote 154 sonnets, first printed all together in 1609.' },
    { id: 'acrq', q: 'In an acrostic, what spells out a word?',
      opts: ['The first letters of the lines', 'The last word of the poem', 'The title'], right: 0,
      why: 'In an acrostic, the first letter of each line, read from top to bottom, spells out a word.' }
  ];
  GG.POEMS_FACTS = [
    'Haiku, limericks, sonnets and acrostics are four kinds of poem.',
    'A traditional Japanese haiku has three parts of 5, 7 and 5 sounds, and in English it is often written as three lines of 5, 7 and 5 syllables.',
    'A haiku traditionally has a kigo, a word that tells the season, and often a cutting word, a kireji, at the end of one of its parts.',
    'The haiku began as the opening part of a longer kind of Japanese poem, the renga, and Masaoka Shiki gave it its name at the end of the 19th century.',
    'A limerick has five lines: the first, second and fifth rhyme, and the shorter third and fourth share a different rhyme, so its rhymes go AABBA.',
    'Edward Lear made the limerick popular in A Book of Nonsense, in 1846, and wrote 212 of them.',
    'The limerick\u2019s name is generally taken to come from the city and county of Limerick, in Ireland.',
    'A sonnet traditionally has fourteen lines, and its ninth line often brings a turn, called the volta.',
    'Sonnet comes from the Italian sonetto, meaning little song, and the sonnet began in Sicily in the 13th century.',
    'Shakespeare\u2019s 154 sonnets were first printed all together in 1609, and almost all of them end with a couplet: two lines that rhyme.',
    'In an acrostic, the first letter of each line, read from top to bottom, spells out a word, a name or a phrase.',
    'At the end of Through the Looking-Glass, by Lewis Carroll, the first letters of a poem\u2019s lines spell Alice Pleasance Liddell, after whom the book\u2019s Alice was named.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var WALL0 = '#eae4f2', WALL1 = '#d8cfe6', PAPER = '#fbf6e6', PAPERD = '#e6dcc0', WORD = '#8a7e9a', PINK = '#e8709e', BLUE = '#4f8ed8',
    GOLDD = '#d9a520', GOLDT = '#9a6a00', PINKT = '#b8336a', SKY0 = '#86c0ea', SKY1 = '#d6ecf8', GRASS = '#7cb860', GRASSD = '#5e9a4e', WATER0 = '#5a8fb8', WATER1 = '#3c6e96',
    BLOSSOM = '#f6b6cc', TWIG = '#7a5434';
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
  /* a little steady wobble, the same each time, from a number */
  function jit(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  /* a rounded rectangle path */
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  /* a wall behind */
  function wall(c) { backdrop(c, 18, 54, 184, 248, WALL0, WALL1); }
  /* a sheet of paper, w by h from (x, y), with a soft shadow */
  function page(c, x, y, w, h) {
    c.fillStyle = 'rgba(60,40,80,0.18)'; c.fillRect(x + 3, y + 4, w, h);
    c.fillStyle = PAPER; c.fillRect(x, y, w, h);
    c.fillStyle = PAPERD; c.fillRect(x, y, w, 2);
  }
  /* a line of writing: n little word-blocks from x along y, each bw long
     and h high with a gap after it; col their colour. It gives back where
     the line ends */
  function blocks(c, x, y, n, bw, h, gap, col) {
    c.fillStyle = col || WORD;
    for (var i = 0; i < n; i++) { rr(c, x + i * (bw + gap), y - h / 2, bw * (0.62 + jit(i * 3.7 + x) * 0.38), h, h / 2); c.fill(); }
    return x + n * (bw + gap) - gap;
  }
  /* a line of writing len long from (x, y): words of different lengths,
     h high, from seed; it gives back where the line ends */
  function textline(c, x, y, len, h, seed, col) {
    var px = x, i = 0;
    c.fillStyle = col || WORD;
    while (px < x + len - 6) {
      var w = Math.min(x + len - px, 8 + jit(seed * 7.3 + i * 2.9) * 20);
      rr(c, px, y - h / 2, w, h, h / 2); c.fill();
      px += w + 5; i++;
    }
    return px - 5;
  }
  /* a sprig of blossom: a twig from (x, y) up to the right, s sizes it */
  function blossom(c, x, y, s) {
    nib(c, TWIG, 2.4 * s); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14 * s, y - 6 * s, x + 30 * s, y - 20 * s); c.moveTo(x + 14 * s, y - 6 * s); c.lineTo(x + 18 * s, y + 4 * s); c.stroke();
    [[x + 30 * s, y - 20 * s, 1], [x + 12 * s, y - 9 * s, 0.85], [x + 20 * s, y + 6 * s, 0.75]].forEach(function (b) {
      for (var i = 0; i < 5; i++) { var a = i * TAU / 5 - 0.3; c.fillStyle = BLOSSOM; circ(c, b[0] + Math.cos(a) * 3.4 * s * b[2], b[1] + Math.sin(a) * 3.4 * s * b[2], 2.8 * s * b[2]); }
      c.fillStyle = '#e0607e'; circ(c, b[0], b[1], 1.4 * s * b[2]);
    });
  }
  /* a frog leaping, seen from the side, facing right, its middle at (x, y),
     s sizes it */
  function frog(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(s, s);
    nib(c, '#4e8a3a', 3); c.beginPath(); c.moveTo(-8, 2); c.lineTo(-18, 6); c.lineTo(-24, 3); c.stroke();
    c.beginPath(); c.moveTo(4, 4); c.lineTo(9, 10); c.stroke();
    c.fillStyle = '#6aae4c'; ell(c, 0, 0, 12, 7, -0.15);
    c.fillStyle = '#8acb68'; ell(c, 2, 2.5, 8, 3.5, -0.15);
    c.fillStyle = '#6aae4c'; circ(c, 8, -5, 3.4);
    c.fillStyle = '#ffffff'; circ(c, 8.6, -5.6, 2); c.fillStyle = INK; circ(c, 9.2, -5.6, 1.1);
    c.restore();
  }
  /* drops thrown up by a splash at (x, y): a (0 to 1) how big */
  function splash(c, x, y, a, s) {
    if (a <= 0) return;
    c.fillStyle = 'rgba(238,246,251,' + (0.9 * a) + ')';
    [[-10, -8, 2.2], [-5, -13, 2.6], [0, -16, 2.8], [5, -13, 2.6], [10, -8, 2.2], [-14, -3, 1.8], [14, -3, 1.8]].forEach(function (d) { circ(c, x + d[0] * s * a, y + d[1] * s * a, d[2] * s); });
    ell(c, x, y + 1, 12 * s * a, 2.4 * s * a);
  }
  /* a music note, its head at (x, y), s sizes it */
  function note(c, x, y, s, col) {
    c.fillStyle = col || INK; ell(c, x, y, 5 * s, 3.6 * s, -0.4);
    nib(c, col || INK, 1.8 * s); c.beginPath(); c.moveTo(x + 4.4 * s, y - 1); c.lineTo(x + 4.4 * s, y - 20 * s); c.quadraticCurveTo(x + 10 * s, y - 15 * s, x + 11 * s, y - 9 * s); c.stroke();
  }
  /* a closed book, standing, w by h from (x, y), its cover col */
  function book(c, x, y, w, h, col) {
    c.fillStyle = '#f2ead2'; c.fillRect(x + 4, y + 3, w - 4, h - 3);
    c.fillStyle = col; rr(c, x, y, w - 3, h, 3); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(x, y, 6, h);
    c.fillStyle = 'rgba(255,240,180,0.85)'; c.fillRect(x + 14, y + h * 0.2, w - 28, 4); c.fillRect(x + 18, y + h * 0.2 + 8, w - 36, 3);
  }
  /* a little rowing boat on the water, its middle at (x, y), s sizes it */
  function boat(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    nib(c, '#7a5434', 2.2); c.beginPath(); c.moveTo(-6, -3); c.lineTo(-22, 6); c.moveTo(6, -3); c.lineTo(22, 6); c.stroke();
    c.fillStyle = '#c0703c'; c.beginPath(); c.moveTo(-24, -6); c.lineTo(24, -6); c.quadraticCurveTo(20, 6, 12, 7); c.lineTo(-12, 7); c.quadraticCurveTo(-20, 6, -24, -6); c.closePath(); c.fill();
    c.fillStyle = '#e8a060'; c.fillRect(-24, -7, 48, 3);
    c.restore();
  }
  /* the sun, its middle at (x, y), r across */
  function sun(c, x, y, r) {
    nib(c, '#ffd84a', Math.max(1.5, r * 0.14));
    c.beginPath();
    for (var i = 0; i < 10; i++) { var a = i * TAU / 10; c.moveTo(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3); c.lineTo(x + Math.cos(a) * r * 1.65, y + Math.sin(a) * r * 1.65); }
    c.stroke();
    c.fillStyle = '#ffd84a'; circ(c, x, y, r);
  }
  /* a little house, its bottom middle at (x, y), s sizes it */
  function house(c, x, y, s, col) {
    c.fillStyle = col || '#f0e2c8'; c.fillRect(x - 8 * s, y - 12 * s, 16 * s, 12 * s);
    c.fillStyle = '#a8584a'; c.beginPath(); c.moveTo(x - 10 * s, y - 12 * s); c.lineTo(x, y - 20 * s); c.lineTo(x + 10 * s, y - 12 * s); c.closePath(); c.fill();
    c.fillStyle = '#6a7a8a'; c.fillRect(x - 2 * s, y - 7 * s, 4 * s, 7 * s);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'threelines') {
      wall(c); page(c, 34, 74, 152, 180);
      blocks(c, 46, 120, 5, 12, 7, 4);
      blocks(c, 46, 160, 7, 12, 7, 4);
      blocks(c, 46, 200, 5, 12, 7, 4);
      words(c, '5', 168, 120, 20, GOLDT); words(c, '7', 168, 160, 20, GOLDT); words(c, '5', 168, 200, 20, GOLDT);
      tag(c, 'five, seven, five', 110, 282);
    } else if (id === 'seasonword') {
      wall(c); page(c, 34, 74, 152, 180);
      textline(c, 48, 130, 96, 7, 1);
      var e2 = textline(c, 48, 166, 40, 7, 2);
      c.fillStyle = PINK; rr(c, e2 + 6, 161, 36, 10, 5); c.fill();
      textline(c, e2 + 48, 166, 40, 7, 3);
      textline(c, 48, 202, 90, 7, 4);
      blossom(c, 128, 106, 1.5);
      tag(c, 'a season word', 110, 282);
    } else if (id === 'oldpond') {
      backdrop(c, 18, 54, 184, 120, SKY0, SKY1);
      c.fillStyle = GRASSD; c.fillRect(18, 160, 184, 142); c.fillStyle = GRASS; c.fillRect(18, 160, 184, 8);
      var g = c.createLinearGradient(0, 196, 0, 262); g.addColorStop(0, WATER0); g.addColorStop(1, WATER1);
      c.fillStyle = g; ell(c, 110, 228, 82, 32);
      c.fillStyle = '#8a8478'; ell(c, 40, 222, 12, 7); ell(c, 182, 236, 10, 6); ell(c, 160, 254, 9, 5);
      nib(c, '#5e8a3a', 2.4); c.beginPath(); c.moveTo(48, 214); c.lineTo(46, 176); c.moveTo(54, 216); c.lineTo(58, 180); c.moveTo(42, 214); c.lineTo(36, 186); c.stroke();
      frog(c, 98, 166, 2.2, 0.55);
      splash(c, 132, 226, 1, 1.6);
      tag(c, 'old pond and frog', 110, 282);
    } else if (id === 'rhymes') {
      wall(c); page(c, 34, 70, 152, 190);
      var L = [5, 5, 3, 3, 5], R = ['A', 'A', 'B', 'B', 'A'];
      for (i = 0; i < 5; i++) {
        var y = 100 + i * 32, e = textline(c, 46, y, L[i] * 19, 7, i + 1);
        c.fillStyle = R[i] === 'A' ? PINK : BLUE; rr(c, e + 6, y - 6, 14, 12, 4); c.fill();
        words(c, R[i], 170, y, 18, R[i] === 'A' ? PINKT : BLUE);
      }
      tag(c, '1, 2 and 5 rhyme', 110, 282);
    } else if (id === 'lear1846') {
      wall(c); c.fillStyle = '#c89a64'; c.fillRect(18, 250, 184, 52); c.fillStyle = '#a97c4a'; c.fillRect(18, 250, 184, 4);
      book(c, 60, 130, 104, 120, '#3e8a5a');
      box(c, '1846', 110, 92, 80);
      tag(c, 'Edward Lear, 1846', 110, 282);
    } else if (id === 'irishcity') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#86c26a'; c.beginPath(); c.moveTo(18, 176); c.quadraticCurveTo(70, 140, 120, 170); c.quadraticCurveTo(160, 150, 202, 168); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = '#6aae50'; c.beginPath(); c.moveTo(18, 214); c.quadraticCurveTo(90, 190, 202, 220); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = WATER0; c.beginPath(); c.moveTo(18, 262); c.quadraticCurveTo(110, 236, 202, 252); c.lineTo(202, 270); c.quadraticCurveTo(110, 254, 18, 280); c.closePath(); c.fill();
      [[62, 214, '#f0e2c8'], [86, 208, '#e8d0d8'], [112, 212, '#f6eacc'], [138, 210, '#dfe6f0'], [160, 216, '#f0e2c8']].forEach(function (h) { house(c, h[0], h[1], 1.1, h[2]); });
      box(c, 'Limerick, Ireland', 110, 96, 176);
      tag(c, 'a city in Ireland', 110, 282);
    } else if (id === 'turnnine') {
      wall(c); page(c, 40, 66, 140, 196);
      for (i = 0; i < 14; i++) {
        var yy = 80 + i * 12.6;
        if (i === 8) { c.fillStyle = 'rgba(255,216,74,0.6)'; c.fillRect(46, yy - 6, 128, 12); }
        textline(c, 50, yy, 92 + jit(i * 5.1) * 28, 5, i + 1);
      }
      words(c, '9', 30, 80 + 8 * 12.6, 18, GOLDT);
      tag(c, 'a turn at line nine', 110, 282);
    } else if (id === 'littlesong') {
      wall(c); page(c, 40, 160, 140, 100);
      for (i = 0; i < 4; i++) textline(c, 52, 180 + i * 20, 96 + jit(i * 2.2) * 20, 7, i + 1);
      note(c, 64, 142, 1.6, '#6a5a8a'); note(c, 108, 130, 1.8, '#8a5a9a'); note(c, 152, 144, 1.6, '#6a5a8a');
      box(c, 'little song', 110, 74, 130);
      tag(c, 'a little song', 110, 282);
    } else if (id === 'shakes154') {
      wall(c); c.fillStyle = '#c89a64'; c.fillRect(18, 250, 184, 52); c.fillStyle = '#a97c4a'; c.fillRect(18, 250, 184, 4);
      book(c, 56, 150, 108, 100, '#8a3e4e');
      box(c, '154 sonnets', 110, 88, 140); box(c, '1609', 110, 124, 70);
      tag(c, 'Shakespeare\u2019s 154', 110, 282);
    } else if (id === 'downword') {
      wall(c); page(c, 34, 74, 152, 180);
      ['B', 'U', 'G', 'S'].forEach(function (ch, k) {
        var y = 106 + k * 36;
        c.fillStyle = 'rgba(255,216,74,0.55)'; c.fillRect(44, y - 13, 22, 26);
        words(c, ch, 55, y, 22, INK);
        textline(c, 72, y, 80 + jit(k * 3.3) * 24, 7, k + 1);
      });
      tag(c, 'a word down the side', 110, 282);
    } else if (id === 'alice1871') {
      backdrop(c, 18, 54, 184, 150, SKY0, SKY1);
      sun(c, 160, 92, 16);
      c.fillStyle = '#7cb860'; c.fillRect(18, 196, 184, 14);
      var w2 = c.createLinearGradient(0, 208, 0, 302); w2.addColorStop(0, '#6aa4d0'); w2.addColorStop(1, '#3f78a8');
      c.fillStyle = w2; c.fillRect(18, 208, 184, 94);
      nib(c, 'rgba(238,246,251,0.7)', 1.6); c.beginPath(); c.moveTo(36, 246); c.lineTo(56, 246); c.moveTo(150, 236); c.lineTo(172, 236); c.moveTo(120, 262); c.lineTo(138, 262); c.stroke();
      boat(c, 96, 232, 1.6);
      box(c, '1871', 70, 100, 76);
      tag(c, 'Alice, 1871', 110, 282);
    } else if (id === 'bothways') {
      wall(c); page(c, 34, 80, 152, 160);
      ['S', 'U', 'N'].forEach(function (ch, k) {
        var y = 116 + k * 44;
        c.fillStyle = 'rgba(255,216,74,0.55)'; c.fillRect(42, y - 13, 22, 26); c.fillRect(156, y - 13, 22, 26);
        words(c, ch, 53, y, 22, INK); words(c, ch, 167, y, 22, INK);
        textline(c, 70, y, 78, 7, k + 1);
      });
      tag(c, 'spelt both ways', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#4a3f5c';
  var IX = { hai: 238, lim: 284, son: 330, acr: 376 }, IY = 86;
  var WX = { hai: 222, lim: 310, son: 222, acr: 310 }, WY = { hai: 140, lim: 140, son: 206, acr: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* a haiku being written out: how many of its 17 sounds are on the page */
  function counting(f) { var u = clamp(+f || 0, 0, 1); return Math.min(17, Math.floor(17 * clamp((u - 0.05) / 0.65, 0, 1) + 1e-9)); }
  /* a limerick being written out: how many of its five lines are there */
  function rhyming(f) { var u = clamp(+f || 0, 0, 1); return Math.min(5, Math.floor(5 * clamp((u - 0.05) / 0.65, 0, 1) + 1e-9)); }
  /* a sonnet being written out: how many of its fourteen lines are there */
  function filling(f) { var u = clamp(+f || 0, 0, 1); return Math.min(14, Math.floor(14 * clamp((u - 0.05) / 0.65, 0, 1) + 1e-9)); }
  /* an acrostic being written out: [how many of its three lines are there;
     how brightly its first letters shine, 0 to 1] */
  function spelling(f) { var u = clamp(+f || 0, 0, 1); return [Math.min(3, Math.floor(3 * clamp((u - 0.05) / 0.5, 0, 1) + 1e-9)), clamp((u - 0.62) / 0.12, 0, 1)]; }
  function sheet(c, x, y) {
    backdrop(c, x, y, WW, WH, WALL0, WALL1);
    c.fillStyle = 'rgba(60,40,80,0.16)'; c.fillRect(x + 9, y + 6, 68, 54);
    c.fillStyle = PAPER; c.fillRect(x + 7, y + 4, 68, 54);
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0.99, q, i, n;
    c.lineCap = 'round'; c.lineJoin = 'round';
    sheet(c, x, y);
    if (k === 'hai') {
      q = counting(f); var parts = [5, 7, 5], done = 0;
      for (i = 0; i < 3; i++) { n = Math.max(0, Math.min(parts[i], q - done)); if (n) blocks(c, x + 13, y + 20 + i * 13, n, 7, 3.2, 1.6, WORD); done += parts[i]; }
      blossom(c, x + 56, y + 18, 0.6);
    } else if (k === 'lim') {
      q = rhyming(f); var L = [6, 6, 3, 3, 6], R = [PINK, PINK, BLUE, BLUE, PINK];
      for (i = 0; i < q; i++) { var e = blocks(c, x + 13, y + 12 + i * 9.5, L[i], 7, 3.2, 1.6, WORD); c.fillStyle = R[i]; rr(c, e + 3, y + 9.5 + i * 9.5, 6, 5, 2); c.fill(); }
    } else if (k === 'son') {
      q = filling(f);
      for (i = 0; i < q; i++) {
        var yy = y + 8 + i * 3.6;
        if (i === 8) { c.fillStyle = 'rgba(255,216,74,0.7)'; c.fillRect(x + 10, yy - 1.8, 60, 3.6); }
        c.fillStyle = WORD; c.fillRect(x + 12, yy - 0.9, 40 + jit(i * 1.7) * 14, 1.8);
      }
    } else {
      q = lit ? spelling(f) : [3, 1];
      ['B', 'U', 'G'].forEach(function (ch, j) {
        if (j >= q[0]) return;
        var yy = y + 15 + j * 16;
        if (q[1] > 0) { c.globalAlpha *= q[1]; c.fillStyle = 'rgba(255,216,74,0.75)'; c.fillRect(x + 11, yy - 8, 16, 16); c.globalAlpha /= q[1]; }
        words(c, ch, x + 19, yy, 15, INK);
        blocks(c, x + 31, yy, 3, 11, 3.6, 2, WORD);
      });
    }
    c.restore();
  }
  var SAY = { hai: 'three lines: 5, 7, 5', lim: 'it rhymes AABBA', son: 'fourteen lines', acr: 'the first letters spell' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-poems', BG, 0.6, function (e2) {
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
    backdrop(c, x - 15, y - 15, 30, 30, WALL0, WALL1);
    c.fillStyle = PAPER; c.fillRect(x - 9, y - 11, 18, 22);
    var i;
    if (k === 'hai') { [5, 7, 5].forEach(function (n, j) { c.fillStyle = WORD; c.fillRect(x - 6, y - 5 + j * 5, n * 1.4, 2); }); blossom(c, x + 1, y - 4, 0.32); }
    else if (k === 'lim') { [PINK, PINK, BLUE, BLUE, PINK].forEach(function (col, j) { var w = j === 2 || j === 3 ? 6 : 10; c.fillStyle = WORD; c.fillRect(x - 6, y - 8 + j * 4, w, 1.6); c.fillStyle = col; c.fillRect(x - 5 + w, y - 8.6 + j * 4, 3, 2.8); }); }
    else if (k === 'son') { for (i = 0; i < 14; i++) { c.fillStyle = i === 8 ? GOLDD : WORD; c.fillRect(x - 6, y - 9.5 + i * 1.45, 11, 0.8); } }
    else { for (i = 0; i < 4; i++) { c.fillStyle = GOLD; c.fillRect(x - 7, y - 9 + i * 4.8, 3.4, 3.4); c.fillStyle = WORD; c.fillRect(x - 2.6, y - 8.2 + i * 4.8, 8, 1.6); } }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which poem is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Poems = GG.dr.kit('poems', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.counting = counting; SET.rhyming = rhyming; SET.filling = filling; SET.spelling = spelling;
  GG.pickTable(SET, {
    key: 'poems', pre: 'yc', per: PER_DAY, order: order, qs: QS, facts: GG.POEMS_FACTS, next: 'nextCard',
    intro: 'Haiku, limericks, sonnets and acrostics are four kinds of poem.',
    q: 'Which poem is it?',
    run: 'Off to find out\u2026', more: 'And a question about poems:',
    at: 'the poems board'
  });
  GG.tableBase(SET, { label: ['POEMS', 'poems board'], prompt: ['Tap to look at the poems board', 'Tap to look at today\u2019s poems cards'], spot: [374, -1180, -300, 14, true, 2], key: 'poems', pre: 'yc', hint: 'Near here there is a poems board. Is each card about a haiku, a limerick, a sonnet or an acrostic?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a page of writing on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = PAPER; c.fillRect(-12, -47, 24, 28);
      c.fillStyle = WORD; for (var i = 0; i < 4; i++) c.fillRect(-8, -42 + i * 6, i % 2 ? 12 : 16, 2.2);
      c.fillStyle = GOLD; for (i = 0; i < 4; i++) c.fillRect(-10.5, -43 + i * 6, 2.2, 3.4);
    }], draw: ['yc-stage', GG.dr.scene(SET, 'screen-poems', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
