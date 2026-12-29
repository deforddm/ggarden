/* Guin's Garden - v1.424: Amazon, Black Forest, Sherwood or Daintree?

   A famous forests board: four of the world's most famous forests. Each
   day three cards come up, each about one of them, and she says which
   forest it is about. On the board on the right, the card's one comes to
   life: a macaw flies over the treetops of the Amazon, a cuckoo pops out
   of its clock among the Black Forest's dark firs, acorns drop from the
   Major Oak in Sherwood Forest, and waves lap the beach where the
   Daintree Rainforest meets the sea.

   Sources (Wikipedia):
   - Amazon rainforest: the basin covers 7 million square km, 6 million of
     them rainforest; in nine nations, about 60% of it in Brazil; about
     390 billion trees in about 16,000 species; the largest and most
     biodiverse tropical rainforest in the world; over half of the
     remaining rainforest on Earth; at least 40,000 plant species, about
     2.5 million insect species; one in ten known species lives there.
   - Black Forest: in south-west Germany, bounded by the Rhine valley to
     the west and south; about 160 km long and up to 50 km wide; its
     highest peak the Feldberg, 1,493 m; the source of the Danube, where
     the Brigach and the Breg meet, and of the Neckar; in winter many
     farmers made wooden cuckoo clocks to add to their income, and the
     German Clock Museum is in Furtwangen; the Bollenhut, with red bobbles
     for unmarried women and black for married ones; the Triberg
     Waterfalls, the most famous in Germany; in ancient times called
     Abnoba mons.
   - Sherwood Forest: in Nottinghamshire, round the village of
     Edwinstowe; linked with the legend of Robin Hood; a national nature
     reserve since 2002, of about 425 hectares; more than a thousand
     ancient oaks over 500 years old; a week-long Robin Hood Festival each
     August.
   - Major Oak: near Edwinstowe, in Sherwood Forest; thought to be 800 to
     1,200 years old; about 23 long tons; a canopy of 28 m at its peak;
     named after Major Hayman Rooke, who described it in his 1790 book on
     remarkable oaks; in folklore Robin Hood and his Merry Men sheltered
     under it; chains from 1908, scaffolding from the 1970s; England's Tree
     of the Year in 2014; in 2003, 260 saplings grown from its acorns were
     planted in Dorset.
   - Daintree Rainforest: on the north-east coast of Queensland,
     Australia, about 105 km by road north of Cairns; about 1,200 square
     km; around 180 million years old; much of it part of the Wet Tropics
     World Heritage Site, listed in 1988; its rainforest reaches white
     sandy beaches with coral reefs just offshore; about 3,000 plant
     species, some flowering plants found nowhere else; about 430 kinds of
     bird; the southern cassowary and Bennett's tree-kangaroo; named after
     the Daintree River, itself named after the geologist and
     photographer Richard Daintree.

   Other files: index.html (#screen-forests), css/style.css (#wy-stage),
   src/data/changelog.js and the notebook's topic list (Plants and fungi). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,48,34,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10575;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ama', name: 'Amazon rainforest', short: 'Amazon', secret: 'In South America' },
    { id: 'bla', name: 'Black Forest', short: 'Black Forest', secret: 'In Germany' },
    { id: 'she', name: 'Sherwood Forest', short: 'Sherwood', secret: 'In England' },
    { id: 'dai', name: 'Daintree Rainforest', short: 'Daintree', secret: 'In Australia' }
  ];
  var CARDS = [
    { id: 'ninelands', k: 'ama', name: 'Nine countries', ask: 'This rainforest stretches across parts of nine countries.',
      says: 'Amazon rainforest! About 60% of it is in Brazil.' },
    { id: 'billions', k: 'ama', name: '390 billion trees', ask: 'It has about 390 billion trees, of about 16,000 different kinds.',
      says: 'Amazon rainforest! It is the biggest tropical rainforest in the world.' },
    { id: 'halfall', k: 'ama', name: 'Half the rainforest', ask: 'More than half of all the rainforest on Earth is in this one forest.',
      says: 'Amazon rainforest! One in ten of all known kinds of living thing lives there.' },
    { id: 'clockmakers', k: 'bla', name: 'Winter clockmakers', ask: 'In winter, many farmers there made wooden cuckoo clocks, to earn a little more.',
      says: 'Black Forest! There is a clock museum in the town of Furtwangen.' },
    { id: 'riverstart', k: 'bla', name: 'Where a river begins', ask: 'Two small rivers meet here and become the Danube, one of the great rivers of Europe.',
      says: 'Black Forest! The river Neckar starts there too.' },
    { id: 'bobbles', k: 'bla', name: 'Red bobble hats', ask: 'Women there may wear a hat with big red bobbles, or black ones once they are married.',
      says: 'Black Forest! The hat is called a Bollenhut.' },
    { id: 'giantoak', k: 'she', name: 'A giant old oak', ask: 'Its most famous tree may be 800 to 1,200 years old, and weighs about 23 tonnes.',
      says: 'Sherwood Forest! The tree is called the Major Oak.' },
    { id: 'undertheoak', k: 'she', name: 'Under the oak', ask: 'The story goes that Robin Hood and his Merry Men sheltered under its biggest oak.',
      says: 'Sherwood Forest! Each August there is a Robin Hood Festival.' },
    { id: 'thousand', k: 'she', name: 'A thousand old oaks', ask: 'It has more than a thousand oak trees that are over 500 years old.',
      says: 'Sherwood Forest! Part of it has been a national nature reserve since 2002.' },
    { id: 'veryold', k: 'dai', name: 'Very, very old', ask: 'This rainforest is thought to be around 180 million years old.',
      says: 'Daintree Rainforest! It is on the north-east coast of Australia, in Queensland.' },
    { id: 'tothesea', k: 'dai', name: 'Forest to the sea', ask: 'Its rainforest reaches right down to white sandy beaches, with coral reefs just offshore.',
      says: 'Daintree Rainforest! It is named after the Daintree River.' },
    { id: 'treeroos', k: 'dai', name: 'Tree kangaroos', ask: 'Southern cassowaries and Bennett\u2019s tree-kangaroos live in this rainforest.',
      says: 'Daintree Rainforest! About 430 kinds of bird live among its trees.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'brazilq', q: 'Which country has most of the Amazon rainforest?',
      opts: ['Brazil', 'Canada', 'Egypt'], right: 0,
      why: 'About 60% of the Amazon rainforest is in Brazil.' },
    { id: 'feldbergq', q: 'What is the highest peak in the Black Forest?',
      opts: ['The Feldberg', 'Ben Nevis', 'Mount Fuji'], right: 0,
      why: 'The Feldberg is 1,493 metres high.' },
    { id: 'waterfallq', q: 'The Black Forest has the most famous waterfalls in which country?',
      opts: ['Germany', 'Italy', 'Peru'], right: 0,
      why: 'The Triberg Waterfalls are not the highest in Germany, but they are the most famous.' },
    { id: 'rookeq', q: 'Major Hayman Rooke, who the Major Oak is named after, wrote a book in 1790. What was it about?',
      opts: ['Remarkable oaks', 'Famous lighthouses', 'Mountains'], right: 0,
      why: 'His book described some remarkable oaks, and the Major Oak was one of them.' },
    { id: 'treeyearq', q: 'In 2014, what was the Major Oak voted?',
      opts: ['England\u2019s Tree of the Year', 'The tallest tree', 'The youngest tree'], right: 0,
      why: 'It won a public vote run by the Woodland Trust.' },
    { id: 'acornsq', q: 'In 2003, 260 young trees were planted in Dorset. What were they grown from?',
      opts: ['Acorns of the Major Oak', 'Pine cones', 'Apple pips'], right: 0,
      why: 'They were grown from the Major Oak\u2019s own acorns.' },
    { id: 'heritageq', q: 'In which year was much of the Daintree listed as a World Heritage Site?',
      opts: ['1988', '1888', '1788'], right: 0,
      why: 'It is part of the Wet Tropics of Queensland World Heritage Site, listed in 1988.' },
    { id: 'namedq', q: 'Who was the Daintree River named after?',
      opts: ['A geologist', 'A ship\u2019s captain', 'A queen'], right: 0,
      why: 'It was named after Richard Daintree, a geologist and photographer.' }
  ];
  GG.FORESTS_FACTS = [
    'The Amazon rainforest covers about 6 million square kilometres.',
    'About 2.5 million kinds of insect live in the Amazon rainforest.',
    'At least 40,000 kinds of plant have been found in the Amazon rainforest.',
    'The Black Forest is about 160 km long and up to 50 km wide.',
    'Long ago, the Black Forest was called Abnoba mons.',
    'The Feldberg, the Black Forest\u2019s highest peak, is 1,493 metres high.',
    'At its biggest, the Major Oak\u2019s branches spread 28 metres across.',
    'Since 1908 the Major Oak has been held up with chains, and since the 1970s with poles and frames too.',
    'Sherwood Forest\u2019s nature reserve covers about 425 hectares.',
    'The Daintree Rainforest covers about 1,200 square kilometres.',
    'About 3,000 kinds of plant grow in the Daintree Rainforest.',
    'Some of the Daintree\u2019s flowering plants grow nowhere else in the world.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#a8d4f0', SKY1 = '#e2f2fa', SKIN = '#e8b894', RIVER = '#5a9ac8', SAND = '#f0e2b4', SEA = '#3aa8c8',
    G1 = '#2e7a3a', G2 = '#3e9a4a', G3 = '#5ab85a', FIR = '#1e4a32', FIRL = '#2e6444', BARK = '#6e4a2e', OAK = '#4a8a3a', OAKL = '#6aa84a';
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
  /* a row of rainforest treetops, from x to x + w, their tops about at y, s big */
  function canopy(c, x, y, w, s, seed) {
    var cols = [G1, G2, G3, '#4aa04a'], n = Math.ceil(w / (14 * s)) + 1, i;
    for (i = 0; i < n; i++) { var k = (i * 7 + (seed || 0)) % 4, h = ((i * 13 + (seed || 0) * 5) % 9) * s; c.fillStyle = cols[k]; circ(c, x + i * 14 * s, y + h, 11 * s); }
    c.fillStyle = G1; c.fillRect(x - 12 * s, y + 8 * s, w + 24 * s, 40 * s);
  }
  /* a fir tree, its foot at (x, y), s big */
  function fir(c, x, y, s, col) {
    c.fillStyle = BARK; c.fillRect(x - 1.6 * s, y - 6 * s, 3.2 * s, 6 * s);
    c.fillStyle = col || FIR;
    for (var i = 0; i < 3; i++) poly(c, [[x, y - (34 - i * 9) * s], [x + (9 + i * 3) * s, y - (16 - i * 6) * s - 2 * s], [x - (9 + i * 3) * s, y - (16 - i * 6) * s - 2 * s]]), c.fill();
  }
  /* a big old oak, its foot at (x, y), s big, with props under its branches if props */
  function oak(c, x, y, s, props) {
    c.fillStyle = BARK; poly(c, [[x - 8 * s, y], [x + 8 * s, y], [x + 5 * s, y - 26 * s], [x - 5 * s, y - 26 * s]]); c.fill();
    nib(c, BARK, 5 * s); sline(c, x - 2 * s, y - 22 * s, x - 22 * s, y - 34 * s); sline(c, x + 2 * s, y - 22 * s, x + 24 * s, y - 32 * s);
    c.fillStyle = OAK; [[0, -44, 20], [-20, -38, 15], [21, -37, 15], [-10, -52, 13], [11, -51, 13]].forEach(function (B) { circ(c, x + B[0] * s, y + B[1] * s, B[2] * s); });
    c.fillStyle = OAKL; [[-6, -50, 6], [12, -44, 5], [-18, -40, 5]].forEach(function (B) { circ(c, x + B[0] * s, y + B[1] * s, B[2] * s); });
    if (props) { nib(c, '#9a8a6a', 2 * s); sline(c, x - 20 * s, y - 33 * s, x - 22 * s, y); sline(c, x + 22 * s, y - 31 * s, x + 24 * s, y); }
  }
  /* an acorn, its middle at (x, y), s big */
  function acorn(c, x, y, s) {
    c.fillStyle = '#b8823a'; ell(c, x, y + 1.2 * s, 2.4 * s, 3 * s);
    c.fillStyle = '#7a5434'; ell(c, x, y - 1.2 * s, 2.8 * s, 1.6 * s);
  }
  /* a cuckoo clock, its bottom middle at (x, y), s big; the bird is out by o (0 to 1) */
  function cuckooClock(c, x, y, s, o) {
    c.fillStyle = '#7a4a2a'; poly(c, [[x - 16 * s, y - 34 * s], [x, y - 48 * s], [x + 16 * s, y - 34 * s]]); c.fill();
    c.fillStyle = '#9a6a3e'; c.fillRect(x - 13 * s, y - 34 * s, 26 * s, 30 * s);
    c.fillStyle = '#fbf8ee'; circ(c, x, y - 18 * s, 7 * s);
    nib(c, INK, 1.2 * s); sline(c, x, y - 18 * s, x, y - 23 * s); sline(c, x, y - 18 * s, x + 3.5 * s, y - 18 * s);
    c.fillStyle = '#4a2a1a'; c.fillRect(x - 3.4 * s, y - 33 * s, 6.8 * s, 6 * s);
    if (o > 0) {
      var bx = x, by = y - 30 * s + 0 * o, out = o * 6 * s;
      c.fillStyle = '#8a6a4a'; ell(c, bx, by + out * 0.2, 3 * s, 2.4 * s); circ(c, bx + 0.2 * s, by - 2 * s + out * 0.2, 2 * s);
      c.fillStyle = '#e0a040'; poly(c, [[bx + 2 * s, by - 2 * s], [bx + 4.6 * s, by - 1.4 * s], [bx + 2 * s, by - 0.8 * s]]); c.fill();
    }
    nib(c, '#6a5a3a', 0.9 * s); sline(c, x - 5 * s, y - 4 * s, x - 5 * s, y + 10 * s); sline(c, x + 5 * s, y - 4 * s, x + 5 * s, y + 6 * s);
    c.fillStyle = '#5a4a2a'; ell(c, x - 5 * s, y + 12 * s, 1.8 * s, 3 * s); ell(c, x + 5 * s, y + 8 * s, 1.8 * s, 3 * s);
  }
  /* a simple person standing, their feet at (x, y), s big */
  function person(c, x, y, s, coat, hair) {
    c.fillStyle = '#3a3a4a'; c.fillRect(x - 4 * s, y - 14 * s, 3 * s, 14 * s); c.fillRect(x + 1 * s, y - 14 * s, 3 * s, 14 * s);
    c.fillStyle = coat; GG.roundRect(c, x - 6 * s, y - 32 * s, 12 * s, 20 * s, 3 * s); c.fill();
    c.fillStyle = SKIN; circ(c, x, y - 38 * s, 6 * s);
    c.fillStyle = hair; c.beginPath(); c.arc(x, y - 39 * s, 6.4 * s, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#2e2a30'; circ(c, x - 2 * s, y - 38 * s, 0.8 * s); circ(c, x + 2 * s, y - 38 * s, 0.8 * s);
  }
  /* a blue-and-gold macaw flying, its middle at (x, y), s big, its wings at w (-1 down to 1 up) */
  function macaw(c, x, y, s, w) {
    c.fillStyle = '#2a7ad8'; poly(c, [[x - 4 * s, y], [x - 18 * s, y + 3 * s], [x - 4 * s, y + 2.4 * s]]); c.fill();
    c.fillStyle = '#ffc83a'; ell(c, x + 1 * s, y + 1 * s, 6 * s, 2.6 * s);
    c.fillStyle = '#2a7ad8'; ell(c, x + 1 * s, y - 0.6 * s, 6 * s, 2 * s);
    poly(c, [[x - 2 * s, y], [x + 4 * s, y], [x + 1 * s, y - 9 * s * w]]); c.fill();
    c.fillStyle = '#3aa84a'; circ(c, x + 7 * s, y - 1 * s, 2.6 * s);
    c.fillStyle = '#2e2a30'; poly(c, [[x + 9 * s, y - 1.8 * s], [x + 11 * s, y - 0.6 * s], [x + 9 * s, y + 0.4 * s]]); c.fill();
  }
  /* a southern cassowary, its feet at (x, y), s big */
  function cassowary(c, x, y, s) {
    nib(c, '#8a7a5a', 2 * s); sline(c, x - 3 * s, y - 14 * s, x - 4 * s, y); sline(c, x + 3 * s, y - 14 * s, x + 4 * s, y);
    c.fillStyle = '#1e1e24'; ell(c, x, y - 20 * s, 13 * s, 9 * s);
    c.fillStyle = '#3a6ad8'; c.fillRect(x + 7 * s, y - 34 * s, 3.6 * s, 12 * s);
    c.fillStyle = '#d83a3a'; ell(c, x + 8.4 * s, y - 24 * s, 1.6 * s, 3 * s);
    c.fillStyle = '#3a6ad8'; circ(c, x + 9 * s, y - 36 * s, 3.4 * s);
    c.fillStyle = '#a8784a'; poly(c, [[x + 7 * s, y - 39 * s], [x + 11 * s, y - 39 * s], [x + 9 * s, y - 45 * s]]); c.fill();
    c.fillStyle = '#d8b060'; poly(c, [[x + 12 * s, y - 37 * s], [x + 16 * s, y - 35.6 * s], [x + 12 * s, y - 35 * s]]); c.fill();
    c.fillStyle = '#ffffff'; circ(c, x + 10.2 * s, y - 37 * s, 0.9 * s);
  }
  /* a tree-kangaroo sitting on a branch, its seat at (x, y), s big */
  function treeRoo(c, x, y, s) {
    c.fillStyle = '#8a5a3a'; ell(c, x, y - 8 * s, 7 * s, 9 * s); circ(c, x + 1 * s, y - 19 * s, 5 * s);
    ell(c, x - 3 * s, y - 23 * s, 1.8 * s, 2.6 * s); ell(c, x + 5 * s, y - 23 * s, 1.8 * s, 2.6 * s);
    c.fillStyle = '#c8a07a'; ell(c, x + 1 * s, y - 7 * s, 4 * s, 6 * s);
    c.fillStyle = '#2e2a30'; circ(c, x - 1 * s, y - 20 * s, 0.9 * s); circ(c, x + 3 * s, y - 20 * s, 0.9 * s); circ(c, x + 1 * s, y - 17 * s, 1 * s);
    nib(c, '#8a5a3a', 2.6 * s); c.beginPath(); c.moveTo(x - 4 * s, y - 2 * s); c.quadraticCurveTo(x - 8 * s, y + 10 * s, x - 6 * s, y + 18 * s); c.stroke();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'ninelands') {
      backdrop(c, 18, 54, 184, 248, '#eaf2f6', '#d6e4ec');
      /* a map: a big green land with a river across it, split into its countries by dotted lines */
      c.fillStyle = '#7ac86a'; c.beginPath(); c.moveTo(46, 96); c.quadraticCurveTo(120, 70, 176, 112); c.quadraticCurveTo(196, 170, 150, 222); c.quadraticCurveTo(110, 262, 76, 230); c.quadraticCurveTo(28, 170, 46, 96); c.fill();
      nib(c, RIVER, 4); c.beginPath(); c.moveTo(58, 132); c.quadraticCurveTo(100, 160, 120, 140); c.quadraticCurveTo(150, 124, 180, 150); c.stroke();
      nib(c, 'rgba(46,52,64,0.4)', 1.4); c.setLineDash([3, 4]);
      [[90, 84, 84, 140], [134, 82, 128, 138], [60, 170, 110, 182], [110, 182, 162, 172], [110, 182, 104, 240], [150, 130, 186, 128]].forEach(function (L) { sline(c, L[0], L[1], L[2], L[3]); });
      c.setLineDash([]);
      box(c, '9', 160, 236, 40);
      tag(c, 'nine countries', 110, 282);
    } else if (id === 'billions') {
      sky(c, 18, 54, 184, 248);
      [[110, 0.9, 5], [134, 1, 2], [158, 1.1, 3], [184, 1.25, 6], [212, 1.4, 1]].forEach(function (R, j) { canopy(c, 10 + (j % 2) * 7, R[0], 200, R[1], R[2]); });
      box(c, '390 billion', 110, 82, 130);
      tag(c, '390 billion trees', 110, 282);
    } else if (id === 'halfall') {
      backdrop(c, 18, 54, 184, 248, '#102040', '#24346a');
      /* the Earth, with its rainforest band in green, half of it brighter */
      c.fillStyle = '#3a7ad8'; circ(c, 110, 160, 70);
      c.save(); c.beginPath(); c.arc(110, 160, 70, 0, TAU); c.clip();
      c.fillStyle = '#5aa04a'; ell(c, 90, 150, 50, 22, -0.2); ell(c, 150, 186, 30, 16, 0.3);
      c.restore();
      /* the rainforests, a green belt round the middle of the Earth; this one forest is more than half of it */
      c.save(); c.beginPath(); c.arc(110, 160, 69, 0, TAU); c.clip();
      c.lineCap = 'butt';
      nib(c, '#2e7a3a', 14); c.beginPath(); c.ellipse(110, 160, 70, 20, 0, 0, Math.PI); c.stroke();
      nib(c, '#7ad86a', 14); c.beginPath(); c.ellipse(110, 160, 70, 20, 0, Math.PI * 0.45, Math.PI); c.stroke();
      c.restore(); c.lineCap = 'round';
      nib(c, 'rgba(255,255,255,0.5)', 2); c.beginPath(); c.arc(110, 160, 70, 0, TAU); c.stroke();
      tag(c, 'half the rainforest', 110, 282);
    } else if (id === 'clockmakers') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc4', '#d4c4a4');
      /* a snowy window behind, a workbench in front, a cuckoo clock being made */
      c.fillStyle = '#dfe8f0'; c.fillRect(124, 70, 64, 70); c.fillStyle = '#ffffff'; c.fillRect(124, 124, 64, 16);
      fir(c, 146, 128, 1.1, FIRL); fir(c, 170, 130, 0.9, FIRL);
      c.fillStyle = '#ffffff'; [[136, 80], [160, 90], [180, 76], [150, 104], [132, 110]].forEach(function (P) { circ(c, P[0], P[1], 2); });
      nib(c, '#7a5434', 4); c.strokeRect(124, 70, 64, 70); sline(c, 156, 70, 156, 140);
      c.fillStyle = '#7a5434'; c.fillRect(18, 232, 184, 16);
      cuckooClock(c, 74, 220, 2, 0.6);
      c.fillStyle = '#e0c08a'; [[120, 228], [130, 226], [140, 229], [158, 227]].forEach(function (P) { ell(c, P[0], P[1], 4, 1.6, 0.4); });
      tag(c, 'winter clockmakers', 110, 282);
    } else if (id === 'riverstart') {
      backdrop(c, 18, 54, 184, 248, '#cfe8c8', '#a8d09a');
      fir(c, 40, 120, 1.6); fir(c, 178, 116, 1.4); fir(c, 60, 104, 1.2, FIRL); fir(c, 160, 100, 1.2, FIRL);
      /* two little rivers come together into one bigger one */
      nib(c, RIVER, 8); c.beginPath(); c.moveTo(40, 140); c.quadraticCurveTo(80, 170, 110, 196); c.stroke();
      c.beginPath(); c.moveTo(182, 136); c.quadraticCurveTo(140, 168, 110, 196); c.stroke();
      nib(c, RIVER, 18); c.beginPath(); c.moveTo(110, 196); c.quadraticCurveTo(120, 240, 104, 302); c.stroke();
      nib(c, 'rgba(255,255,255,0.55)', 2); sline(c, 106, 230, 112, 246); sline(c, 64, 158, 74, 166); sline(c, 154, 158, 146, 166);
      tag(c, 'where a river begins', 110, 282);
    } else if (id === 'bobbles') {
      backdrop(c, 18, 54, 184, 248, '#f2ece0', '#e2d6c2');
      /* a woman in a straw hat with big red bobbles */
      c.fillStyle = '#2a2a34'; GG.roundRect(c, 78, 178, 64, 110, 12); c.fill();
      c.fillStyle = '#ffffff'; c.fillRect(96, 178, 28, 22);
      c.fillStyle = SKIN; circ(c, 110, 158, 20);
      c.fillStyle = '#5a3a2a'; c.beginPath(); c.arc(110, 154, 21, Math.PI * 1.05, Math.PI * 1.95); c.fill();
      c.fillStyle = '#2e2a30'; circ(c, 103, 160, 2); circ(c, 117, 160, 2);
      nib(c, '#8a5a4a', 2); c.beginPath(); c.arc(110, 166, 5, 0.3, Math.PI - 0.3); c.stroke();
      c.fillStyle = '#f0e0a8'; ell(c, 110, 138, 46, 9); c.fillStyle = '#e8d490'; ell(c, 110, 132, 22, 8);
      c.fillStyle = '#d82a2a'; [[80, 118], [96, 112], [110, 108], [124, 112], [140, 118], [88, 100], [104, 96], [118, 96], [132, 100], [110, 84], [96, 84], [124, 84], [110, 120]].forEach(function (P) { circ(c, P[0], P[1], 9); });
      tag(c, 'red bobble hats', 110, 282);
    } else if (id === 'giantoak') {
      sky(c, 18, 54, 184, 248); c.fillStyle = '#7ab85a'; c.fillRect(18, 240, 184, 62);
      oak(c, 110, 244, 2.6, true);
      person(c, 172, 244, 1.2, '#c84a3a', '#3a2a22');
      box(c, '23 tonnes', 146, 78, 108);
      tag(c, 'a giant old oak', 110, 282);
    } else if (id === 'undertheoak') {
      sky(c, 18, 54, 184, 248); c.fillStyle = '#7ab85a'; c.fillRect(18, 236, 184, 66);
      oak(c, 96, 240, 2.4, false);
      /* someone in a green hat and coat, resting under it */
      c.fillStyle = '#3a7a3a'; GG.roundRect(c, 134, 212, 18, 26, 4); c.fill();
      c.fillStyle = '#5a4a3a'; c.fillRect(134, 236, 7, 6); c.fillRect(145, 236, 7, 6);
      c.fillStyle = SKIN; circ(c, 143, 204, 8);
      c.fillStyle = '#2e6a2e'; poly(c, [[132, 200], [156, 200], [146, 186]]); c.fill();
      c.fillStyle = '#d8402a'; poly(c, [[146, 190], [158, 182], [148, 194]]); c.fill();
      c.fillStyle = '#2e2a30'; circ(c, 140, 205, 1.2); circ(c, 146, 205, 1.2);
      tag(c, 'under the oak', 110, 282);
    } else if (id === 'thousand') {
      sky(c, 18, 54, 184, 248); c.fillStyle = '#7ab85a'; c.fillRect(18, 200, 184, 102);
      for (i = 0; i < 4; i++) oak(c, 34 + i * 52, 196, 0.8, false);
      for (i = 0; i < 3; i++) oak(c, 58 + i * 54, 250, 1.05, false);
      box(c, '500 years', 110, 82, 112);
      tag(c, 'a thousand old oaks', 110, 282);
    } else if (id === 'veryold') {
      backdrop(c, 18, 54, 184, 248, '#cfe8d4', '#9ac8a4');
      canopy(c, 18, 110, 184, 1.2, 2);
      /* a tree fern, the kind of plant that grew in very old forests */
      c.fillStyle = BARK; c.fillRect(104, 190, 10, 80);
      for (i = 0; i < 7; i++) { var a = -Math.PI / 2 + (i - 3) * 0.45; nib(c, '#3e9a4a', 4); c.beginPath(); c.moveTo(109, 192); c.quadraticCurveTo(109 + Math.cos(a) * 40, 192 + Math.sin(a) * 40 - 10, 109 + Math.cos(a) * 62, 192 + Math.sin(a) * 50 + 10); c.stroke(); }
      c.fillStyle = '#2e6a3a'; c.fillRect(18, 262, 184, 40);
      box(c, '180 million', 110, 226, 130);
      tag(c, 'very, very old', 110, 282);
    } else if (id === 'tothesea') {
      sky(c, 18, 54, 184, 248);
      /* the forest on the left, then the beach, then the sea with its reef */
      c.fillStyle = SEA; c.fillRect(18, 150, 184, 152);
      c.fillStyle = '#5ac8d8'; ell(c, 160, 220, 30, 8); ell(c, 120, 250, 22, 6);
      c.fillStyle = '#e88a6a'; [[150, 220], [168, 222], [116, 250]].forEach(function (P) { circ(c, P[0], P[1], 2.4); });
      c.fillStyle = SAND; c.beginPath(); c.moveTo(18, 150); c.lineTo(80, 150); c.quadraticCurveTo(96, 220, 70, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      nib(c, '#ffffff', 3); c.beginPath(); c.moveTo(82, 156); c.quadraticCurveTo(98, 220, 74, 296); c.stroke();
      c.save(); c.beginPath(); c.rect(18, 54, 60, 248); c.clip(); canopy(c, 14, 96, 70, 1.3, 4); c.restore();
      tag(c, 'forest to the sea', 110, 282);
    } else if (id === 'treeroos') {
      backdrop(c, 18, 54, 184, 248, '#cfe8d4', '#9ac8a4');
      c.fillStyle = BARK; c.fillRect(150, 54, 16, 250);
      nib(c, BARK, 8); sline(c, 150, 136, 60, 128);
      canopy(c, 18, 64, 184, 1.1, 6);
      treeRoo(c, 96, 128, 1.6);
      c.fillStyle = '#5a8a4a'; c.fillRect(18, 262, 184, 40);
      cassowary(c, 72, 268, 1.6);
      tag(c, 'tree kangaroos', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e3a2a';
  var IX = { ama: 238, bla: 284, she: 330, dai: 376 }, IY = 86;
  var WX = { ama: 222, bla: 310, she: 222, dai: 310 }, WY = { ama: 140, bla: 140, she: 206, dai: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far the macaw has flown across, from 0 to 1 */
  function flying(f) { return clamp(((+f || 0) - 0.05) / 0.85, 0, 1); }
  /* how far the cuckoo is out of its clock, from 0 to 1, twice in a go */
  function popping(f) { var u = ((+f || 0) * 2) % 1; return u < 0.15 ? u / 0.15 : u < 0.35 ? 1 : u < 0.5 ? 1 - (u - 0.35) / 0.15 : 0; }
  /* how far down each of three acorns has dropped, from 0 to 1 */
  function dropping(f, i) { return ease(clamp(((+f || 0) - 0.1 - (i || 0) * 0.22) / 0.3, 0, 1)); }
  /* how far up the beach the wave has come, from 0 to 1 and back */
  function lapping(f) { return Math.sin((+f || 0) * Math.PI); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, i, u;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'ama') {
      sky(c, x, y, WW, WH);
      canopy(c, x, y + 36, WW, 0.6, 2);
      u = lit ? flying(f) : 0.5;
      macaw(c, x - 6 + u * 96, y + 18 - Math.sin(u * Math.PI) * 6, 0.7, lit ? Math.sin(t * 9) : 0.6);
    } else if (k === 'bla') {
      backdrop(c, x, y, WW, WH, '#4a5a6a', '#2e3a44');
      fir(c, x + 10, y + 62, 1.1); fir(c, x + 74, y + 62, 1.2); fir(c, x + 22, y + 66, 0.8, FIRL); fir(c, x + 62, y + 66, 0.8, FIRL);
      cuckooClock(c, x + 42, y + 50, 0.85, lit ? popping(f) : 0);
    } else if (k === 'she') {
      sky(c, x, y, WW, WH); c.fillStyle = '#7ab85a'; c.fillRect(x, y + 54, WW, 8);
      oak(c, x + 42, y + 58, 0.82, true);
      for (i = 0; i < 3; i++) { var dp = lit ? dropping(f, i) : 0; if (lit && dp > 0) acorn(c, x + 26 + i * 15, y + 28 + dp * 28, 0.8); }
    } else {
      sky(c, x, y, WW, WH);
      c.fillStyle = SEA; c.fillRect(x, y + 24, WW, 38);
      u = lit ? lapping(f) : 0.3;
      c.fillStyle = SAND; c.beginPath(); c.moveTo(x, y + 24); c.lineTo(x + 36, y + 24); c.quadraticCurveTo(x + 44, y + 44, x + 34, y + 62); c.lineTo(x, y + 62); c.closePath(); c.fill();
      nib(c, '#ffffff', 2); c.beginPath(); c.moveTo(x + 38 - u * 5, y + 26); c.quadraticCurveTo(x + 46 - u * 6, y + 44, x + 36 - u * 5, y + 62); c.stroke();
      c.save(); c.beginPath(); c.rect(x, y, 30, WH); c.clip(); canopy(c, x - 4, y + 14, 40, 0.7, 4); c.restore();
      c.fillStyle = '#5ac8d8'; ell(c, x + 66, y + 46, 10, 3);
    }
    c.restore();
  }
  var SAY = { ama: 'over the treetops', bla: 'out pops the cuckoo', she: 'acorns dropping', dai: 'forest meets the sea' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-forests', BG, 0.6, function (e2) {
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
    if (k === 'ama') { sky(c, x - 15, y - 15, 30, 30); canopy(c, x - 16, y + 2, 32, 0.5, 1); macaw(c, x - 2, y - 7, 0.5, 0.6); }
    else if (k === 'bla') { backdrop(c, x - 15, y - 15, 30, 30, '#4a5a6a', '#2e3a44'); fir(c, x - 6, y + 15, 0.8); fir(c, x + 6, y + 15, 0.9); }
    else if (k === 'she') { sky(c, x - 15, y - 15, 30, 30); oak(c, x, y + 14, 0.5, false); }
    else { sky(c, x - 15, y - 15, 30, 30); c.fillStyle = SEA; c.fillRect(x - 15, y, 30, 15); c.fillStyle = SAND; poly(c, [[x - 15, y], [x, y], [x - 4, y + 15], [x - 15, y + 15]]); c.fill(); canopy(c, x - 18, y - 6, 16, 0.45, 3); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which forest is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Forests = GG.dr.kit('forests', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.flying = flying; SET.popping = popping; SET.dropping = dropping; SET.lapping = lapping;
  GG.pickTable(SET, {
    key: 'forests', pre: 'wy', per: PER_DAY, order: order, qs: QS, facts: GG.FORESTS_FACTS, next: 'nextCard',
    intro: 'The Amazon rainforest, the Black Forest, Sherwood Forest and the Daintree Rainforest are four of the most famous forests in the world.',
    q: 'Which forest is it?',
    run: 'Off to find out\u2026', more: 'And a question about famous forests:',
    at: 'the famous forests board'
  });
  GG.tableBase(SET, { label: ['FORESTS', 'famous forests board'], prompt: ['Tap to look at the famous forests', 'Tap to look at today\u2019s forest cards'], spot: [351, 1180, 300, 14, true, 2], key: 'forests', pre: 'wy', hint: 'Near here there is a famous forests board. Is each card about the Amazon rainforest, the Black Forest, Sherwood Forest or the Daintree Rainforest?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a fir and an oak on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      sky(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      fir(c, -7, -19, 0.6); oak(c, 6, -19, 0.38, false);
    }], draw: ['wy-stage', GG.dr.scene(SET, 'screen-forests', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
