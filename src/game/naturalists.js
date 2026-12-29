/* Guin's Garden - v1.416: Darwin, Linnaeus, Mendel or Merian?

   A naturalists board, four people who studied living things: on the left
   of the card, a picture of something about one of them: Charles Darwin
   (from 1831 to 1836 he sailed round the world on HMS Beagle; on the
   Galapagos Islands he saw that the mockingbirds were different from
   island to island; his book On the Origin of Species went on sale on 22
   November 1859), Carl Linnaeus (he set up two-part names for living
   things, like Homo sapiens; in 1732 he went more than 2,000 km through
   Lapland; the first Systema Naturae, in 1735, was only twelve pages),
   Gregor Mendel (from 1856 to 1863 he grew some 28,000 plants, most of
   them peas; crossing yellow-seeded and green-seeded peas gave all yellow,
   but green came back in the next lot, 1 in 4; his work was hardly noticed
   until it was found again in 1900) or Maria Sibylla Merian (her drawings
   of eggs, caterpillars, pupae and adults showed how insects change, when
   many thought they came from mud; in 1699 she sailed with her daughter
   to Suriname to study its insects; she painted each caterpillar with the
   plant it lived on); on the right, four little windows, where the card's
   one lights up in gold and comes to life: the Beagle sails across the
   sea, living things are sorted into their groups, a pea pod opens to show
   three yellow peas and one green, and a caterpillar turns into a pupa and
   then a butterfly. Each day three cards come up, one at a time, out of
   twelve, and she says which person it is about. The people boards have
   mathematicians, physicists, astronomers and the people behind electricity
   and the Earth, but none on living things.
   Checked (December 2026):
   - Wikipedia, Charles Darwin: born in Shrewsbury on 12 February 1809; the
     voyage of HMS Beagle, from 27 December 1831 to 1836, about five years;
     on the Galapagos he noticed that the mockingbirds differed from island
     to island; he worked out natural selection in 1838, and it was
     presented with Alfred Russel Wallace's on 1 July 1858 at the Linnean
     Society of London; On the Origin of Species went on sale on 22 November
     1859, its first printing of 1,250 copies oversubscribed; eight years
     on barnacles; his last book, in 1881, on earthworms and the soil they
     make.
   - Wikipedia, Carl Linnaeus: born in Sweden in 1707; he formalised
     binomial nomenclature, the modern two-part naming of living things,
     and named humans Homo sapiens in the 10th edition of Systema Naturae
     (1758); the first edition, in 1735, was twelve pages; Species Plantarum
     (1753) described over 7,300 species; a six-month journey of over
     2,000 km through Lapland in 1732; called the father of modern taxonomy.
   - Wikipedia, Gregor Mendel: born in 1822 in Silesia, in the Austrian
     Empire; an Augustinian friar, later abbot of St Thomas' Abbey in Brno;
     from 1856 to 1863 he studied some 28,000 plants, most of them peas;
     yellow-seeded crossed with green-seeded gave all yellow, and green came
     back in the next generation, 1 green to 3 yellow; his paper of 1865,
     printed in 1866, was hardly cited for 35 years, until three scientists
     found the same laws again in 1900; called the father of modern
     genetics; in 1865 he helped found the Austrian Meteorological Society.
   - Wikipedia, Maria Sibylla Merian: born in Frankfurt on 2 April 1647; an
     entomologist, naturalist and scientific illustrator; her drawings of
     eggs, larvae, pupae and adults showed insects' life cycles, against the
     belief that insects were born of mud; her caterpillar book came out in
     two parts, in 1679 and 1683; in 1699 she sailed with her daughter to
     Suriname and worked there for about two years; Metamorphosis
     insectorum Surinamensium (1705) has 60 engraved plates; she showed
     each caterpillar with its plant; her portrait was on the German 500
     Deutsche Mark note.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.naturalists = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,48,38,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10335;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'dar', name: 'Charles Darwin', short: 'Darwin', secret: 'Born in Shrewsbury' },
    { id: 'lin', name: 'Carl Linnaeus', short: 'Linnaeus', secret: 'Born in Sweden' },
    { id: 'men', name: 'Gregor Mendel', short: 'Mendel', secret: 'A friar in Brno' },
    { id: 'mer', name: 'Maria Sibylla Merian', short: 'Merian', secret: 'Born in Frankfurt' }
  ];
  var CARDS = [
    { id: 'beagle', k: 'dar', name: 'Five years at sea', ask: 'From 1831 to 1836, he sailed round the world on a ship called HMS Beagle, studying rocks, plants and animals.',
      says: 'Charles Darwin! His notes from the voyage helped him think about how living things change.' },
    { id: 'mocking', k: 'dar', name: 'Island mockingbirds', ask: 'On the Galapagos Islands, he noticed that the mockingbirds were different from one island to the next.',
      says: 'Charles Darwin! Later, he worked out an idea called natural selection.' },
    { id: 'origin', k: 'dar', name: 'A book in 1859', ask: 'His book On the Origin of Species went on sale on 22 November 1859, and all 1,250 of the first copies were spoken for.',
      says: 'Charles Darwin! The book explains how living things change over a very long time.' },
    { id: 'twoname', k: 'lin', name: 'Two-part names', ask: 'He set up the way each kind of living thing gets a two-part name, like Homo sapiens for people.',
      says: 'Carl Linnaeus! He is called the father of modern taxonomy, the naming and sorting of living things.' },
    { id: 'lapland', k: 'lin', name: 'Off to Lapland', ask: 'In 1732, he went on a journey of six months, more than 2,000 km, through Lapland in the far north.',
      says: 'Carl Linnaeus! He studied the plants and animals he found on the way.' },
    { id: 'pages', k: 'lin', name: 'Just 12 pages', ask: 'The first edition of his great book, Systema Naturae, came out in 1735 and was only twelve pages long.',
      says: 'Carl Linnaeus! Its tenth edition, in 1758, is where the names of animals officially begin.' },
    { id: 'peaplants', k: 'men', name: 'Rows of pea plants', ask: 'From 1856 to 1863, he grew and studied some 28,000 plants, most of them peas.',
      says: 'Gregor Mendel! He found rules for how living things pass on their features.' },
    { id: 'onein4', k: 'men', name: 'Yellow and green', ask: 'He crossed peas with yellow seeds and peas with green seeds. All the young had yellow seeds, but green came back in the next lot, about 1 in 4.',
      says: 'Gregor Mendel! Yellow was dominant and green was recessive.' },
    { id: 'again', k: 'men', name: 'Found again in 1900', ask: 'His work on how features are passed on was hardly noticed, until three scientists found the same rules again in 1900.',
      says: 'Gregor Mendel! Today he is called the father of modern genetics.' },
    { id: 'mud', k: 'mer', name: 'Not from mud', ask: 'Her drawings of eggs, caterpillars, pupae and adults showed how insects change, when many people thought insects came from mud.',
      says: 'Maria Sibylla Merian! She watched caterpillars she kept, to see when they changed.' },
    { id: 'suriname', k: 'mer', name: 'Sailed to Suriname', ask: 'In 1699, she sailed with her daughter to Suriname, in South America, to study and paint its insects.',
      says: 'Maria Sibylla Merian! Her book about them, in 1705, has 60 engraved plates.' },
    { id: 'onplants', k: 'mer', name: 'Insects with plants', ask: 'In her pictures, she showed each caterpillar on the plant it lived on.',
      says: 'Maria Sibylla Merian! She showed that each one needs only a few kinds of plant.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'shipq', q: 'What was the ship Charles Darwin sailed round the world on?',
      opts: ['HMS Beagle', 'Cutty Sark', 'Mayflower'], right: 0,
      why: 'Charles Darwin sailed on HMS Beagle, from 1831 to 1836.' },
    { id: 'wallaceq', q: 'Who came up with the idea of natural selection at the same time as Charles Darwin?',
      opts: ['Alfred Russel Wallace', 'Isaac Newton', 'Gregor Mendel'], right: 0,
      why: 'Their ideas were read out together in London on 1 July 1858.' },
    { id: 'homoq', q: 'What name did Carl Linnaeus give to people?',
      opts: ['Homo sapiens', 'Felis catus', 'Canis lupus'], right: 0,
      why: 'Carl Linnaeus named people Homo sapiens in 1758.' },
    { id: 'swedenq', q: 'Which country was Carl Linnaeus from?',
      opts: ['Sweden', 'Italy', 'Brazil'], right: 0,
      why: 'Carl Linnaeus was born in Sweden in 1707.' },
    { id: 'peaq', q: 'Which plants did Gregor Mendel mostly study?',
      opts: ['Peas', 'Roses', 'Oak trees'], right: 0,
      why: 'Most of the 28,000 plants Gregor Mendel studied were peas.' },
    { id: 'fatherq', q: 'What is Gregor Mendel often called?',
      opts: ['The father of genetics', 'The first gardener in space', 'The man who made the microscope'], right: 0,
      why: 'Gregor Mendel is called the father of modern genetics.' },
    { id: 'insectq', q: 'What did Maria Sibylla Merian mostly study and paint?',
      opts: ['Insects', 'Elephants', 'Fish'], right: 0,
      why: 'Maria Sibylla Merian studied and painted insects, and the plants they lived on.' },
    { id: 'noteq', q: 'Which banknote had Maria Sibylla Merian on it?',
      opts: ['The German 500 Deutsche Mark', 'The British 5 pound note', 'The American 1 dollar bill'], right: 0,
      why: 'Her portrait was on the German 500 Deutsche Mark note, before Germany used the euro.' }
  ];
  GG.NATURALISTS_FACTS = [
    'Charles Darwin was born in Shrewsbury, in England, on 12 February 1809.',
    'Charles Darwin spent eight years studying barnacles.',
    'Charles Darwin\u2019s last book, in 1881, was about earthworms and the soil they make.',
    'On 1 July 1858, the ideas of Charles Darwin and Alfred Russel Wallace about natural selection were read out together in London.',
    'Carl Linnaeus was born in Sweden in 1707.',
    'Carl Linnaeus is called the father of modern taxonomy, the naming and sorting of living things.',
    'Carl Linnaeus\u2019s book Species Plantarum, in 1753, described more than 7,300 species.',
    'Gregor Mendel was a friar, and later the abbot of St Thomas\u2019 Abbey in Brno.',
    'In 1865, Gregor Mendel helped found the Austrian Meteorological Society, to study the weather.',
    'Maria Sibylla Merian was born in Frankfurt in 1647.',
    'Maria Sibylla Merian\u2019s book about caterpillars came out in two parts, in 1679 and 1683.',
    'Maria Sibylla Merian\u2019s portrait was on the German 500 Deutsche Mark banknote.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#8ec8f0', SKY1 = '#d4ecfa', GRASS = '#7cbf5a', GRASSD = '#5a9a42', SEA = '#3a7ab8', SEAL = '#5a9ad0',
    WOOD = '#8a5a32', WOODD = '#5e3a1e', SAIL = '#f6f2e4', PEAY = '#f0d23a', PEAG = '#6ab84a', POD = '#7ac85a', PODD = '#4a9a3a', PAPER = '#fbf6e8';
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
  function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.9)'; ell(c, x, y, 16 * s, 7 * s); ell(c, x - 9 * s, y + 2 * s, 9 * s, 5 * s); ell(c, x + 10 * s, y + 1 * s, 10 * s, 6 * s); ell(c, x + 2 * s, y - 4 * s, 9 * s, 6 * s); }
  function ground(c, x, y, w, h) { c.fillStyle = GRASS; c.fillRect(x, y, w, h); c.fillStyle = GRASSD; c.fillRect(x, y, w, 3); }
  /* an arrow along a straight line, with a little head */
  function arrow(c, x0, y0, x1, y1, col, wd) {
    nib(c, col, wd || 3); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), L = 7 + (wd || 3);
    c.fillStyle = col; poly(c, [[x1 + Math.cos(a) * 3, y1 + Math.sin(a) * 3], [x1 - Math.cos(a - 0.5) * L, y1 - Math.sin(a - 0.5) * L], [x1 - Math.cos(a + 0.5) * L, y1 - Math.sin(a + 0.5) * L]]); c.fill();
  }
  /* a hot-air balloon with its top at (x, y), s big: a round envelope in stripes, ropes and a wicker basket */
  /* the sea, from y down */
  function sea(c, x, y, w, h) { backdrop(c, x, y, w, h, SEAL, SEA); nib(c, 'rgba(255,255,255,0.45)', 1.4); for (var i = 0; i < 4; i++) { var yy = y + 6 + i * (h / 4); c.beginPath(); for (var k = 0; k <= 8; k++) { var xx = x + k * w / 8; c.lineTo(xx, yy + Math.sin(k * 1.6 + i) * 1.5); } c.stroke(); } }
  /* a three-masted sailing ship, its waterline middle at (x, y), s big, facing right */
  function ship(c, x, y, s) {
    c.fillStyle = WOOD; c.beginPath(); c.moveTo(x - 30 * s, y - 8 * s); c.lineTo(x + 34 * s, y - 8 * s); c.lineTo(x + 26 * s, y + 2 * s); c.lineTo(x - 26 * s, y + 2 * s); c.closePath(); c.fill();
    c.fillStyle = WOODD; c.fillRect(x - 28 * s, y - 5 * s, 58 * s, 2 * s);
    nib(c, WOODD, 1.6 * s); [-16, 2, 18].forEach(function (mx, i) { var top = i === 1 ? 48 : 40; sline(c, x + mx * s, y - 8 * s, x + mx * s, y - top * s); });
    c.fillStyle = SAIL;
    [-16, 2, 18].forEach(function (mx, i) {
      var top = i === 1 ? 46 : 38;
      for (var k = 0; k < 2; k++) { var y0 = y - (top - k * 15) * s, w = (11 - k * 0) * s; c.beginPath(); c.moveTo(x + mx * s - w, y0); c.lineTo(x + mx * s + w, y0); c.quadraticCurveTo(x + mx * s + w + 3 * s, y0 + 6 * s, x + mx * s + w, y0 + 12 * s); c.lineTo(x + mx * s - w, y0 + 12 * s); c.quadraticCurveTo(x + mx * s - w + 3 * s, y0 + 6 * s, x + mx * s - w, y0); c.fill(); }
    });
    c.fillStyle = '#d84a4a'; poly(c, [[x + 2 * s, y - 48 * s], [x + 10 * s, y - 46 * s], [x + 2 * s, y - 44 * s]]); c.fill();
  }
  /* a little grey bird sitting, facing right, at (x, y), s big; mark sets how its markings look */
  function bird(c, x, y, s, mark) {
    c.fillStyle = '#8a8478'; poly(c, [[x - 8 * s, y - 4 * s], [x - 20 * s, y + 2 * s], [x - 18 * s, y + 5 * s], [x - 6 * s, y + 1 * s]]); c.fill();
    c.fillStyle = '#a49e90'; ell(c, x, y - 4 * s, 10 * s, 6.5 * s);
    c.fillStyle = '#e8e2d2'; ell(c, x + 2 * s, y - 2 * s, 6 * s, 3.5 * s);
    c.fillStyle = '#a49e90'; circ(c, x + 8 * s, y - 11 * s, 4.6 * s);
    nib(c, '#3a3630', 1.6 * s); sline(c, x + 12 * s, y - 11 * s, x + 12 * s + (mark === 2 ? 7 : 5) * s, y - (mark === 1 ? 12 : 10) * s);
    c.fillStyle = '#2a2622'; circ(c, x + 9.6 * s, y - 12 * s, 1 * s);
    c.fillStyle = mark === 1 ? '#5a544a' : mark === 2 ? '#c8c2b2' : '#6a6458'; c.fillRect(x - 6 * s, y - 7 * s, 8 * s, 2 * s);
    nib(c, '#3a3630', 1.2 * s); sline(c, x - 1 * s, y + 2 * s, x - 2 * s, y + 7 * s); sline(c, x + 3 * s, y + 2 * s, x + 3 * s, y + 7 * s);
  }
  /* a closed book standing, its foot at (x, y), w wide, h tall */
  function book(c, x, y, w, h, col) {
    c.fillStyle = col || '#3a7a4a'; GG.roundRect(c, x - w / 2, y - h, w, h, 3); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(x - w / 2, y - h, 6, h);
    c.fillStyle = '#e8d48a'; c.fillRect(x - w / 2 + 14, y - h + 16, w - 26, 4); c.fillRect(x - w / 2 + 14, y - h + 26, w - 36, 3);
  }
  function pea(c, x, y, r, col) { c.fillStyle = col; circ(c, x, y, r); c.fillStyle = 'rgba(255,255,255,0.45)'; circ(c, x - r * 0.35, y - r * 0.35, r * 0.35); }
  /* a pea pod lying along, its middle at (x, y), L long, opened by o (0 shut to 1 wide open), its peas cols */
  function pod(c, x, y, L, o, cols) {
    var h = L * 0.16;
    c.fillStyle = PODD; c.beginPath(); c.moveTo(x - L / 2, y); c.quadraticCurveTo(x, y + h * (1 + o * 0.6) * 1.4, x + L / 2, y); c.quadraticCurveTo(x, y + h * 0.4, x - L / 2, y); c.fill();
    if (o > 0.05) (cols || []).forEach(function (col, i, a) { var px = x - L / 2 + L * (i + 1) / (a.length + 1); pea(c, px, y + h * 0.3, h * 0.55, col); });
    c.fillStyle = POD; c.beginPath(); c.moveTo(x - L / 2, y); c.quadraticCurveTo(x, y - h * (1 + o * 0.9) * 1.4, x + L / 2, y); c.quadraticCurveTo(x, y - h * (0.2 + o * 0.9), x - L / 2, y); c.fill();
    nib(c, PODD, 1.2); sline(c, x + L / 2, y, x + L / 2 + L * 0.08, y - L * 0.06);
  }
  /* a pea plant, its foot at (x, y), h tall: a climbing stem with paired leaves and a pod or two */
  function peaplant(c, x, y, h) {
    nib(c, PODD, Math.max(1, h / 50)); c.beginPath(); c.moveTo(x, y); for (var i = 1; i <= 8; i++) c.lineTo(x + Math.sin(i * 1.3) * h * 0.04, y - h * i / 8); c.stroke();
    c.fillStyle = '#7ac85a';
    for (var j = 1; j < 7; j++) { var ly = y - h * j / 7.5, lx = x + Math.sin(j * 1.3) * h * 0.04; ell(c, lx - h * 0.08, ly, h * 0.07, h * 0.035, -0.4); ell(c, lx + h * 0.08, ly - h * 0.02, h * 0.07, h * 0.035, 0.4); }
    c.fillStyle = '#f6f2fa'; circ(c, x + h * 0.03, y - h * 0.98, h * 0.04);
    c.save(); c.translate(x + h * 0.12, y - h * 0.45); c.rotate(1.2); pod(c, 0, 0, h * 0.24, 0); c.restore();
  }
  /* a caterpillar on its way along, facing right, at (x, y), s big */
  function caterpillar(c, x, y, s, t) {
    for (var i = 0; i < 7; i++) { var bx = x - i * 5 * s, by = y - Math.max(0, Math.sin((t || 0) * 4 - i * 0.8)) * 2 * s; c.fillStyle = i % 2 ? '#8ac84a' : '#6aa83a'; circ(c, bx, by, 3.6 * s); }
    c.fillStyle = '#e8b832'; for (var k = 1; k < 7; k += 2) circ(c, x - k * 5 * s, y - 2.6 * s, 1 * s);
    c.fillStyle = '#4a7a2a'; circ(c, x + 3 * s, y - 1 * s, 3 * s);
  }
  /* a pupa hanging from (x, y), s big */
  function pupa(c, x, y, s) {
    nib(c, '#6a5a3a', 1 * s); sline(c, x, y, x, y + 3 * s);
    c.fillStyle = '#8ab84a'; c.beginPath(); c.moveTo(x, y + 3 * s); c.quadraticCurveTo(x + 6 * s, y + 9 * s, x, y + 18 * s); c.quadraticCurveTo(x - 6 * s, y + 9 * s, x, y + 3 * s); c.fill();
    c.fillStyle = '#e8c84a'; c.fillRect(x - 3 * s, y + 8 * s, 6 * s, 1.2 * s);
  }
  /* a butterfly at (x, y), s big, its wings opened by o */
  function butterfly(c, x, y, s, o) {
    var k = o === undefined ? 1 : 0.3 + 0.7 * Math.abs(o);
    c.fillStyle = '#e8902a';
    [-1, 1].forEach(function (d) {
      c.beginPath(); c.ellipse(x + d * 7 * s * k, y - 4 * s, 7 * s * k, 7 * s, d * 0.5, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(x + d * 5 * s * k, y + 5 * s, 5 * s * k, 5 * s, -d * 0.4, 0, TAU); c.fill();
    });
    c.fillStyle = '#3a2a1a'; c.fillRect(x - 1 * s, y - 8 * s, 2 * s, 16 * s);
    nib(c, '#3a2a1a', 0.8 * s); sline(c, x, y - 8 * s, x - 3 * s, y - 13 * s); sline(c, x, y - 8 * s, x + 3 * s, y - 13 * s);
  }
  /* a big leaf, its stalk at (x, y), pointing at angle a, L long */
  function leaf(c, x, y, L, a, col) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = col || '#5aa04a'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.5, -L * 0.32, L, 0); c.quadraticCurveTo(L * 0.5, L * 0.32, 0, 0); c.fill();
    nib(c, 'rgba(255,255,255,0.35)', 1.2); sline(c, 0, 0, L * 0.92, 0);
    c.restore();
  }
  /* a person walking right, with a pack on their back, at (x, y), s big */
  function walker(c, x, y, s) {
    nib(c, '#3a3a4a', 2.4 * s); sline(c, x, y - 10 * s, x - 4 * s, y); sline(c, x, y - 10 * s, x + 4 * s, y);
    c.fillStyle = '#3a6ad8'; GG.roundRect(c, x - 3 * s, y - 22 * s, 6 * s, 13 * s, 2 * s); c.fill();
    c.fillStyle = '#8a5a32'; GG.roundRect(c, x - 8 * s, y - 21 * s, 6 * s, 10 * s, 2 * s); c.fill();
    c.fillStyle = '#e0b088'; circ(c, x, y - 26 * s, 3.6 * s);
    nib(c, '#6a4a2a', 1.4 * s); sline(c, x + 4 * s, y - 16 * s, x + 7 * s, y);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'beagle') {
      sky(c, 18, 54, 184, 248); cloud(c, 160, 96, 1);
      sea(c, 18, 212, 184, 90);
      ship(c, 110, 218, 2.2);
      box(c, '1831', 56, 88, 70);
      tag(c, 'five years at sea', 110, 282);
    } else if (id === 'mocking') {
      sky(c, 18, 54, 184, 248); sea(c, 18, 200, 184, 102);
      /* three islands, each with its own mockingbird, a little different */
      [[52, 214, 0], [112, 172, 1], [170, 222, 2]].forEach(function (I) {
        c.fillStyle = '#c8b078'; ell(c, I[0], I[1] + 8, 30, 12); c.fillStyle = '#7aa84a'; ell(c, I[0], I[1] + 2, 22, 7);
        bird(c, I[0], I[1] - 2, 1.4, I[2]);
      });
      tag(c, 'island mockingbirds', 110, 282);
    } else if (id === 'origin') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#e4d8bc');
      c.fillStyle = '#b48a5a'; c.fillRect(18, 250, 184, 52);
      book(c, 110, 252, 96, 140, '#3a7a4a');
      box(c, '1859', 110, 104, 70);
      tag(c, 'a book in 1859', 110, 282);
    } else if (id === 'twoname') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#e4d8bc');
      /* one name in two parts, joined */
      box(c, 'Homo', 54, 150, 66); box(c, 'sapiens', 154, 150, 88);
      words(c, '+', 99, 150, 26, INK);
      c.fillStyle = '#e0b088'; circ(c, 110, 210, 10);
      c.fillStyle = '#3a6ad8'; GG.roundRect(c, 98, 222, 24, 32, 6); c.fill();
      tag(c, 'two-part names', 110, 282);
    } else if (id === 'lapland') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e8f4fa');
      /* snowy hills far in the north, and a long trail across them */
      c.fillStyle = '#e8f0f6'; c.beginPath(); c.moveTo(18, 200); c.quadraticCurveTo(70, 150, 120, 190); c.quadraticCurveTo(160, 160, 202, 186); c.lineTo(202, 302); c.lineTo(18, 302); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(18, 236); c.quadraticCurveTo(110, 206, 202, 240); c.lineTo(202, 302); c.lineTo(18, 302); c.fill();
      c.fillStyle = '#3a6a4a'; [[40, 214], [58, 210], [176, 222], [190, 226]].forEach(function (T) { poly(c, [[T[0], T[1] - 18], [T[0] - 6, T[1]], [T[0] + 6, T[1]]]); c.fill(); });
      nib(c, '#8a909c', 2); c.setLineDash([4, 5]); c.beginPath(); c.moveTo(30, 262); c.quadraticCurveTo(100, 240, 190, 210); c.stroke(); c.setLineDash([]);
      walker(c, 96, 248, 1.3);
      box(c, '2,000 km', 128, 96, 100);
      tag(c, 'off to Lapland', 110, 282);
    } else if (id === 'pages') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#e4d8bc');
      /* a thin book lying open, its few pages fanned */
      c.fillStyle = '#7a4a2a'; poly(c, [[34, 236], [186, 236], [176, 248], [44, 248]]); c.fill();
      for (i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#f6f0e0' : PAPER; poly(c, [[110, 238], [40 + i * 3, 236 - i * 2], [46 + i * 3, 168 - i * 6], [110, 176 - i]]); c.fill(); poly(c, [[110, 238], [180 - i * 3, 236 - i * 2], [174 - i * 3, 168 - i * 6], [110, 176 - i]]); c.fill(); }
      nib(c, '#b4a078', 1); for (i = 0; i < 5; i++) { sline(c, 62, 196 + i * 8, 100, 198 + i * 8); sline(c, 120, 198 + i * 8, 160, 196 + i * 8); }
      box(c, '12', 110, 100, 50);
      tag(c, 'just 12 pages', 110, 282);
    } else if (id === 'peaplants') {
      sky(c, 18, 54, 184, 248); c.fillStyle = '#9a7a4a'; c.fillRect(18, 252, 184, 50);
      /* rows of pea plants, each climbing a stick */
      for (i = 0; i < 5; i++) { var px = 34 + i * 38; nib(c, '#b48a5a', 2); sline(c, px + 3, 252, px + 3, 130); peaplant(c, px, 252, 118); }
      box(c, '28,000', 110, 88, 90);
      tag(c, 'rows of pea plants', 110, 282);
    } else if (id === 'onein4') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#e4d8bc');
      pod(c, 110, 170, 150, 1, [PEAY, PEAY, PEAG, PEAY]);
      box(c, '1 in 4', 110, 238, 80);
      tag(c, 'yellow and green', 110, 282);
    } else if (id === 'again') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#e4d8bc');
      c.fillStyle = '#b48a5a'; c.fillRect(18, 250, 184, 52);
      /* an old paper, put away for years, and taken out again */
      c.save(); c.translate(100, 190); c.rotate(-0.08);
      c.fillStyle = '#f2e6c4'; c.fillRect(-48, -64, 96, 124);
      nib(c, '#b4a078', 1.4); for (i = 0; i < 9; i++) sline(c, -38, -50 + i * 12, 38 - (i % 3) * 8, -50 + i * 12);
      c.restore();
      box(c, '1866', 58, 92, 70); box(c, '1900', 164, 222, 70);
      tag(c, 'found again in 1900', 110, 282);
    } else if (id === 'mud') {
      backdrop(c, 18, 54, 184, 248, '#f6f0dc', '#e8dcc0');
      /* the four stages in a ring: egg, caterpillar, pupa, adult */
      c.fillStyle = '#5aa04a'; leaf(c, 40, 118, 50, -0.2);
      c.fillStyle = '#f6f2e0'; circ(c, 66, 112, 4); circ(c, 74, 110, 4); nib(c, '#b4a078', 1); c.beginPath(); c.arc(66, 112, 4, 0, TAU); c.stroke(); c.beginPath(); c.arc(74, 110, 4, 0, TAU); c.stroke();
      leaf(c, 124, 120, 56, -0.1); caterpillar(c, 164, 114, 1.2);
      nib(c, '#6a5a3a', 2); sline(c, 140, 186, 176, 186); pupa(c, 160, 187, 1.8);
      butterfly(c, 64, 204, 2);
      arrow(c, 98, 110, 118, 110, '#8a6a4a', 2.5); arrow(c, 162, 138, 162, 178, '#8a6a4a', 2.5); arrow(c, 140, 214, 96, 214, '#8a6a4a', 2.5); arrow(c, 56, 176, 56, 142, '#8a6a4a', 2.5);
      tag(c, 'not from mud', 110, 282);
    } else if (id === 'suriname') {
      sky(c, 18, 54, 184, 248); sea(c, 18, 236, 184, 66);
      /* tall green leaves of the forest on the shore, a butterfly, and her ship */
      leaf(c, 150, 250, 70, -1.9, '#3a8a3a'); leaf(c, 168, 252, 80, -1.4, '#4a9a3a'); leaf(c, 186, 250, 66, -1.1, '#3a8a3a');
      butterfly(c, 160, 130, 1.4);
      ship(c, 70, 244, 1.3);
      box(c, '1699', 56, 88, 70);
      tag(c, 'sailed to Suriname', 110, 282);
    } else if (id === 'onplants') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc0', '#d8c8a4');
      /* a painting: a caterpillar on its plant, with the butterfly it will turn into */
      c.fillStyle = PAPER; c.fillRect(40, 70, 140, 180); nib(c, '#b4a078', 2); c.strokeRect(40, 70, 140, 180);
      nib(c, '#4a8a3a', 3); sline(c, 110, 240, 104, 110);
      leaf(c, 108, 200, 50, -0.4); leaf(c, 106, 160, 46, -2.6); leaf(c, 105, 130, 40, -0.6);
      caterpillar(c, 150, 186, 1.1);
      butterfly(c, 72, 104, 1.4);
      /* and a paintbrush */
      nib(c, '#8a5a32', 4); sline(c, 150, 270, 196, 224); c.fillStyle = '#3a3a4a'; poly(c, [[146, 274], [152, 266], [142, 280]]); c.fill();
      tag(c, 'insects with plants', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#26382e';
  var IX = { dar: 238, lin: 284, men: 330, mer: 376 }, IY = 86;
  var WX = { dar: 222, lin: 310, men: 222, mer: 310 }, WY = { dar: 140, lin: 140, men: 206, mer: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* where the ship is on its way across, from 0 at the left to 1 at the right */
  function voyage(f) { return clamp(+f || 0, 0, 1); }
  /* which thing is being sorted, and how far it has gone to its box: three things, one after another */
  function sorting(f) { f = clamp(+f || 0, 0, 0.9999); var i = Math.floor(f * 3); return { i: i, u: ease(clamp((f * 3 - i) / 0.8, 0, 1)) }; }
  /* how far the pea pod has opened */
  function opening(f) { f = clamp(+f || 0, 0, 1); return ease(clamp((f - 0.1) / 0.5, 0, 1)); }
  /* which stage the insect is at: 0 caterpillar, 1 pupa, 2 butterfly */
  function stage(f) { f = clamp(+f || 0, 0, 0.9999); return Math.floor(f * 3); }
  var THINGS = [{ col: '#5aa04a' }, { col: '#d84a4a' }, { col: '#3a6ad8' }];
  function sortThing(c, i, x, y) {
    if (i === 0) leaf(c, x - 7, y, 14, 0, '#5aa04a');
    else if (i === 1) { c.fillStyle = '#d84a4a'; circ(c, x, y, 5); c.fillStyle = '#2a2a2a'; circ(c, x - 1.5, y - 1, 1); circ(c, x + 1.5, y + 1.5, 1); c.fillRect(x - 0.4, y - 5, 0.8, 10); }
    else { c.fillStyle = '#3a6ad8'; ell(c, x, y, 7, 3.5); poly(c, [[x - 6, y], [x - 11, y - 4], [x - 11, y + 4]]); c.fill(); }
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, tt = lit ? (+t || 0) : 0, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    sky(c, x, y, WW, WH);
    if (k === 'dar') {
      sea(c, x, y + 40, WW, 22);
      var v = lit ? voyage(f) : 0.5;
      ship(c, x - 24 + v * (WW + 48), y + 44 + Math.sin(tt * 3) * 0.8, 0.52);
    } else if (k === 'lin') {
      backdrop(c, x, y, WW, WH, '#f4ecd8', '#e4d8bc');
      THINGS.forEach(function (T, j) { c.fillStyle = T.col; c.globalAlpha *= 0.35; c.fillRect(x + 6 + j * 26, y + 42, 22, 16); c.globalAlpha /= 0.35; nib(c, T.col, 1.6); c.strokeRect(x + 6 + j * 26, y + 42, 22, 16); });
      var S = lit ? sorting(f) : { i: 3, u: 1 };
      for (i = 0; i < 3; i++) {
        var bx = x + 17 + i * 26, by = y + 50;
        if (i < S.i) sortThing(c, i, bx, by);
        else if (i === S.i) sortThing(c, i, x + 42 + (bx - x - 42) * S.u, y + 12 + (by - y - 12) * S.u);
      }
    } else if (k === 'men') {
      backdrop(c, x, y, WW, WH, '#f4ecd8', '#e4d8bc');
      pod(c, x + 42, y + 32, 62, lit ? opening(f) : 0, [PEAY, PEAY, PEAG, PEAY]);
    } else {
      c.fillStyle = GRASS; c.fillRect(x, y + WH - 6, WW, 6);
      nib(c, '#4a8a3a', 2); sline(c, x + 30, y + WH - 6, x + 32, y + 14);
      leaf(c, x + 31, y + 40, 30, -0.3);
      var st = lit ? stage(f) : 0;
      if (st === 0) caterpillar(c, x + 54, y + 33 + 0, 0.55, tt);
      else if (st === 1) { nib(c, '#6a5a3a', 1); sline(c, x + 31, y + 22, x + 46, y + 22); pupa(c, x + 42, y + 22, 0.9); }
      else { var g = (f * 3 - 2), bx2 = x + 46 + g * 18, by2 = y + 26 - g * 14; butterfly(c, bx2, by2, 0.9, Math.sin(tt * 12)); }
    }
    c.restore();
  }
  var SAY = { dar: 'sailing on the Beagle', lin: 'sorting living things', men: '3 yellow, 1 green', mer: 'a caterpillar changing' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-naturalists', BG, 0.6, function (e2) {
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
    if (k === 'dar') { sky(c, x - 15, y - 15, 30, 30); sea(c, x - 15, y + 4, 30, 12); ship(c, x, y + 5, 0.36); }
    else if (k === 'lin') { backdrop(c, x - 15, y - 15, 30, 30, '#f4ecd8', '#e4d8bc'); leaf(c, x - 12, y + 4, 22, -0.4); c.fillStyle = '#ffffff'; c.fillRect(x - 2, y - 12, 14, 10); nib(c, '#8a909c', 1); sline(c, x, y - 9, x + 4, y - 9); sline(c, x + 6, y - 9, x + 10, y - 9); sline(c, x, y - 5, x + 9, y - 5); }
    else if (k === 'men') { backdrop(c, x - 15, y - 15, 30, 30, '#f4ecd8', '#e4d8bc'); pod(c, x, y + 1, 26, 1, [PEAY, PEAG, PEAY]); }
    else { sky(c, x - 15, y - 15, 30, 30); butterfly(c, x, y, 1); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Who is it about?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Naturalists = GG.dr.kit('naturalists', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.voyage = voyage; SET.sorting = sorting; SET.opening = opening; SET.stage = stage;
  GG.pickTable(SET, {
    key: 'naturalists', pre: 'wn', per: PER_DAY, order: order, qs: QS, facts: GG.NATURALISTS_FACTS, next: 'nextCard',
    intro: 'Charles Darwin, Carl Linnaeus, Gregor Mendel and Maria Sibylla Merian were four naturalists, people who studied living things.',
    q: 'Who is it about?',
    run: 'Off to find out\u2026', more: 'And a question about naturalists:',
    at: 'the naturalists board'
  });
  GG.tableBase(SET, { label: ['NATURALISTS', 'naturalists board'], prompt: ['Tap to look at naturalists', 'Tap to look at today\u2019s naturalist cards'], spot: [343, 1180, -300, 14, true, 2], key: 'naturalists', pre: 'wn', hint: 'Near here there is a naturalists board. Is each card about Charles Darwin, Carl Linnaeus, Gregor Mendel or Maria Sibylla Merian?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a butterfly on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      sky(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      butterfly(c, 0, -33, 0.9);
    }], draw: ['wn-stage', GG.dr.scene(SET, 'screen-naturalists', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
