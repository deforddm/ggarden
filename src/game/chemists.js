/* Guin's Garden - v1.420: Curie, Mendeleev, Lavoisier or Dalton?

   A chemists board, four people whose work on what things are made of
   changed chemistry: on the left of the card, a picture of something about
   one of them: Marie Curie (the first woman to win a Nobel Prize, in
   1903; polonium, named after Poland, where she was born; the word
   radioactivity, which she and Pierre Curie made up), Dmitri Mendeleev
   (who said he saw his table of the elements in a dream; the gaps he left
   for elements nobody had found yet; his mother taking him from Siberia
   to Moscow to study), Antoine Lavoisier (weighing things in sealed glass
   jars, to show that the mass stays the same in a chemical change; water
   made of two gases, hydrogen and oxygen; helping to make the metric
   system) or John Dalton (a weather diary kept for 57 years; his own
   circles for the atoms of each element; his table of six elements, with
   hydrogen as 1); on the right, four little windows, where the card's one
   lights up in gold and comes to life: Marie Curie's two Nobel Prize
   medals come one after the other, the gaps in Mendeleev's table fill in,
   a sealed jar changes colour on Lavoisier's scales while they stay level,
   and two of Dalton's atoms come together. Each day three cards come up,
   one at a time, out of twelve, and she says which chemist it is about.
   The people boards have mathematicians, physicists, astronomers,
   naturalists and the people behind electricity and the Earth, but none
   is about chemists.
   Checked (December 2026):
   - Wikipedia, Marie Curie: born on 7 November 1867 in Warsaw; the first
     woman to win a Nobel Prize, sharing the 1903 Nobel Prize in Physics,
     and the Nobel Prize in Chemistry in 1911, one of only two people to
     win in two fields; polonium, named in honour of her native Poland;
     radium, announced on 26 December 1898, named from the Latin word for
     ray; she and Pierre coined the word radioactivity; the element curium
     is named in her honour, and the curie, a unit, after her and Pierre;
     her daughter also became a Nobel Prize winner.
   - Wikipedia, Dmitri Mendeleev: born near Tobolsk, in Siberia, the
     youngest of many children; in 1849 his mother took him across Russia,
     from Siberia to Moscow, to try to get him into Moscow University; he
     said he saw the table in a dream, where all the elements fell into
     place; he presented his periodic table to the Russian Chemical Society
     on 6 March 1869; he left gaps for new elements, ekaaluminium, ekaboron
     and ekasilicon, which turned out to be gallium, scandium and
     germanium; gallium was found in 1875 and germanium in 1886;
     mendelevium, element 101, is named after him; he became head of
     Russia's Central Bureau of Weights and Measures and brought the metric
     system to Russia; a large crater on the far side of the Moon is named
     Mendeleev.
   - Wikipedia, Antoine Lavoisier: named oxygen in 1778 (from Greek words
     meaning acid former), and recognised hydrogen as an element in 1783;
     in 1774 he showed that the mass of matter stays the same at the end of
     a chemical change as at the start, weighing everything in sealed glass
     vessels so no gases could escape ("nothing is lost, nothing is
     created, everything is transformed"); water is not an element but a
     compound of two gases, hydrogen and oxygen; he found the part oxygen
     plays in burning, and denied that phlogiston exists; he helped make
     the metric system, adopted in France in 1793; his wife Marie-Anne
     Paulze Lavoisier made the drawings and engravings for his book of
     1789, which listed some 33 substances as elements.
   - Wikipedia, John Dalton: born into a Quaker family in Eaglesfield,
     England; in 1787, at 21, he began a weather diary, and in the next 57
     years made more than 200,000 observations; elements are made of tiny
     particles called atoms, and atoms join in simple whole-number ratios;
     he drew circles as symbols for atoms; his first table of atomic
     weights, in 1805, had six elements, with hydrogen as 1; Dalton's law,
     about mixtures of gases; the dalton, a unit of mass used for atoms; he
     lived in Manchester for many years.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.chemists = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,34,60,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10455;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cur', name: 'Marie Curie', short: 'Curie', secret: 'Two Nobel Prizes' },
    { id: 'men', name: 'Dmitri Mendeleev', short: 'Mendeleev', secret: 'The periodic table' },
    { id: 'lav', name: 'Antoine Lavoisier', short: 'Lavoisier', secret: 'Named oxygen' },
    { id: 'dal', name: 'John Dalton', short: 'Dalton', secret: 'All about atoms' }
  ];
  var CARDS = [
    { id: 'firstwoman', k: 'cur', name: 'A first for women', ask: 'She was the first woman ever to win a Nobel Prize, in 1903, for physics.',
      says: 'Marie Curie! In 1911 she won a second Nobel Prize, for chemistry.' },
    { id: 'poland', k: 'cur', name: 'Named for Poland', ask: 'She named a new element polonium, after Poland, the country where she was born.',
      says: 'Marie Curie! She was born in Warsaw, in 1867.' },
    { id: 'newword', k: 'cur', name: 'A new word', ask: 'She and her husband Pierre made up the word radioactivity.',
      says: 'Marie Curie! They found radium in 1898, too.' },
    { id: 'dream', k: 'men', name: 'Seen in a dream', ask: 'He said he saw his table of the elements in a dream, with every element falling into its place.',
      says: 'Dmitri Mendeleev! He showed his table to other chemists on 6 March 1869.' },
    { id: 'gaps', k: 'men', name: 'Gaps left on purpose', ask: 'He left gaps in his table for elements nobody had found yet, and said what they would be like.',
      says: 'Dmitri Mendeleev! Gallium, found in 1875, fitted one of his gaps.' },
    { id: 'russia', k: 'men', name: 'Across Russia', ask: 'When he was a boy, his mother took him all the way from Siberia to Moscow, so that he could study.',
      says: 'Dmitri Mendeleev! He was the youngest of many brothers and sisters.' },
    { id: 'sealed', k: 'lav', name: 'Nothing is lost', ask: 'He weighed things in sealed glass jars before and after they changed, and the mass stayed the same.',
      says: 'Antoine Lavoisier! He showed this in 1774.' },
    { id: 'twogases', k: 'lav', name: 'Two gases in water', ask: 'He showed that water is not an element, but is made of two gases, hydrogen and oxygen.',
      says: 'Antoine Lavoisier! He gave hydrogen its place as an element in 1783.' },
    { id: 'metric', k: 'lav', name: 'Helping with metres', ask: 'He helped to make the metric system, the system of metres and grams.',
      says: 'Antoine Lavoisier! France took up the metric system in 1793.' },
    { id: 'diary', k: 'dal', name: 'A weather diary', ask: 'For 57 years he kept a weather diary, with more than 200,000 notes in it.',
      says: 'John Dalton! He began it in 1787, when he was 21.' },
    { id: 'circles', k: 'dal', name: 'Atoms as circles', ask: 'He drew a little circle of his own as the sign for each kind of atom.',
      says: 'John Dalton! He said that each element is made of tiny atoms, all the same.' },
    { id: 'sixrows', k: 'dal', name: 'A table of six', ask: 'In 1805 he made a table of how heavy the atoms of six elements are, with hydrogen as 1.',
      says: 'John Dalton! Hydrogen, oxygen and carbon were among the six.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'twosciq', q: 'In which two sciences did Marie Curie win Nobel Prizes?',
      opts: ['Physics and chemistry', 'Maths and music', 'Art and history'], right: 0,
      why: 'She won the Nobel Prize in Physics in 1903, and in Chemistry in 1911.' },
    { id: 'curieunitq', q: 'Which unit is named after Marie and Pierre Curie?',
      opts: ['The curie', 'The metre', 'The second'], right: 0,
      why: 'The curie, a unit of radioactivity, is named after them both.' },
    { id: 'elementq', q: 'Which element is named after Dmitri Mendeleev?',
      opts: ['Mendelevium', 'Einsteinium', 'Curium'], right: 0,
      why: 'Mendelevium, element number 101, is named after him.' },
    { id: 'craterq', q: 'Where is the crater named after Mendeleev?',
      opts: ['On the far side of the Moon', 'On Mars', 'On Venus'], right: 0,
      why: 'A large crater on the far side of the Moon is named Mendeleev.' },
    { id: 'drawingsq', q: 'What did Lavoisier\u2019s wife, Marie-Anne, do for his book of 1789?',
      opts: ['She made its drawings', 'She printed it', 'She sold it'], right: 0,
      why: 'Marie-Anne Lavoisier made the drawings and engravings for it.' },
    { id: 'burnq', q: 'What did Lavoisier show that burning needs?',
      opts: ['Oxygen', 'Phlogiston', 'Water'], right: 0,
      why: 'He found the part oxygen plays in burning, and showed there is no such thing as phlogiston.' },
    { id: 'daltonq', q: 'Which unit of mass, used for atoms, is named after John Dalton?',
      opts: ['The dalton', 'The gram', 'The tonne'], right: 0,
      why: 'The dalton, symbol Da, is used for the mass of atoms.' },
    { id: 'cityq', q: 'In which city did John Dalton live for many years?',
      opts: ['Manchester', 'Copenhagen', 'Edinburgh'], right: 0,
      why: 'John Dalton lived and worked in Manchester for many years.' }
  ];
  GG.CHEMISTS_FACTS = [
    'The element curium is named after Marie Curie.',
    'Marie Curie\u2019s daughter also won a Nobel Prize.',
    'Radium got its name from the Latin word for a ray.',
    'Marie Curie and Linus Pauling are the only two people to win Nobel Prizes in two different fields.',
    'Mendeleev called the elements he was waiting for ekaaluminium, ekaboron and ekasilicon. They turned out to be gallium, scandium and germanium.',
    'Germanium, one of the elements Mendeleev said would be found, was found in 1886.',
    'Mendeleev ran Russia\u2019s Central Bureau of Weights and Measures, and brought the metric system to Russia.',
    'Lavoisier named oxygen in 1778. Its name comes from Greek words meaning acid former.',
    'Lavoisier\u2019s book of 1789 listed some 33 substances as elements.',
    'A saying from Lavoisier\u2019s work: nothing is lost, nothing is created, everything is transformed.',
    'John Dalton was born into a Quaker family in Eaglesfield, in England.',
    'Dalton\u2019s law, about mixtures of gases, is named after John Dalton.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var WALL0 = '#f4ecdc', WALL1 = '#e6dac2', BENCH = '#9a7448', BENCHD = '#7a5832', GLASS = 'rgba(200,232,248,0.55)',
    SKIN = '#e8b894', PAPER = '#fbf6e8';
  /* the colours of the elements in the pictures */
  var EL = ['#e87a6a', '#6aa8e0', '#8acb6a', '#e8c04a', '#b88ae0', '#6ac8c0', '#f0a05a', '#a0a8b8'];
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
  function wall(c, x, y, w, h) { backdrop(c, x, y, w, h, WALL0, WALL1); }
  function bench(c, x, y, w, h) { c.fillStyle = BENCH; c.fillRect(x, y, w, h); c.fillStyle = BENCHD; c.fillRect(x, y, w, Math.max(2, h * 0.08)); }
  /* a gold medal on a ribbon, its middle at (x, y), r big */
  function medal(c, x, y, r) {
    c.fillStyle = '#3a6ad8'; poly(c, [[x - r * 0.6, y - r * 2.4], [x - r * 0.1, y - r * 2.4], [x + r * 0.15, y - r * 0.6], [x - r * 0.35, y - r * 0.6]]); c.fill();
    c.fillStyle = '#d84a4a'; poly(c, [[x + r * 0.6, y - r * 2.4], [x + r * 0.1, y - r * 2.4], [x - r * 0.15, y - r * 0.6], [x + r * 0.35, y - r * 0.6]]); c.fill();
    c.fillStyle = '#c8962a'; circ(c, x, y, r); c.fillStyle = GOLD; circ(c, x, y, r * 0.84);
    nib(c, '#c8962a', Math.max(1, r * 0.08));
    /* a little wreath of leaves round its face */
    for (var i = 0; i < 9; i++) { var a = Math.PI * 0.75 + i * Math.PI * 1.5 / 8; c.fillStyle = '#d8a83a'; ell(c, x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.12, r * 0.06, a + Math.PI / 2); }
  }
  /* a tile of an element, its middle at (x, y), s wide, with its number and symbol */
  function tile(c, x, y, s, col, sym, num) {
    c.fillStyle = col; GG.roundRect(c, x - s / 2, y - s / 2, s, s, s * 0.1); c.fill();
    nib(c, 'rgba(0,0,0,0.25)', Math.max(1, s * 0.03)); GG.roundRect(c, x - s / 2, y - s / 2, s, s, s * 0.1); c.stroke();
    if (num) words(c, num, x - s * 0.22, y - s * 0.3, Math.max(15, Math.round(s * 0.2)), INK);
    if (sym) words(c, sym, x, y + s * 0.08, Math.max(15, Math.round(s * 0.4)), INK);
  }
  /* a simple person, standing, their feet at (x, y), s big */
  function person(c, x, y, s, coat, hair, still) {
    c.fillStyle = '#3a3a4a'; c.fillRect(x - 4 * s, y - 14 * s, 3 * s, 14 * s); c.fillRect(x + 1 * s, y - 14 * s, 3 * s, 14 * s);
    c.fillStyle = coat; GG.roundRect(c, x - 6 * s, y - 32 * s, 12 * s, 20 * s, 3 * s); c.fill();
    c.fillStyle = SKIN; circ(c, x, y - 38 * s, 6 * s);
    c.fillStyle = hair; c.beginPath(); c.arc(x, y - 39 * s, 6.4 * s, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#2e2a30'; circ(c, x - 2 * s, y - 38 * s, 0.8 * s); circ(c, x + 2 * s, y - 38 * s, 0.8 * s);
  }
  /* a glass jar with a stopper, its foot at (x, y), w wide and h tall, filled with col */
  function jar(c, x, y, w, h, col) {
    c.fillStyle = col; GG.roundRect(c, x - w / 2 + 2, y - h * 0.62, w - 4, h * 0.6, 3); c.fill();
    c.fillStyle = GLASS; GG.roundRect(c, x - w / 2, y - h, w, h, 4); c.fill();
    nib(c, 'rgba(120,150,170,0.9)', 1.4); GG.roundRect(c, x - w / 2, y - h, w, h, 4); c.stroke();
    c.fillStyle = '#8a5a3a'; c.fillRect(x - w * 0.22, y - h - w * 0.16, w * 0.44, w * 0.2);
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(x - w / 2 + 3, y - h + 4, 2.4, h * 0.6);
  }
  /* a pair of scales, its stand's foot at (x, y), s big, tipped by tilt
     (0 is level); its left pan holds what left() draws there, and its
     right pan what right() draws */
  function scales(c, x, y, s, tilt, left, right) {
    var a = (tilt || 0) * 0.3, arm = 34 * s, top = y - 46 * s, i;
    c.fillStyle = '#8a6a4a'; c.fillRect(x - 14 * s, y - 5 * s, 28 * s, 5 * s);
    c.fillStyle = '#b08a5a'; c.fillRect(x - 2.2 * s, top, 4.4 * s, 46 * s);
    var lx = x - Math.cos(a) * arm, ly = top - Math.sin(a) * arm, rx = x + Math.cos(a) * arm, ry = top + Math.sin(a) * arm;
    nib(c, '#8a6a4a', 3 * s); sline(c, lx, ly, rx, ry);
    c.fillStyle = GOLD; circ(c, x, top, 3 * s);
    [[lx, ly, left], [rx, ry, right]].forEach(function (P) {
      nib(c, '#7a7a8a', 1.2); sline(c, P[0], P[1], P[0] - 12 * s, P[1] + 20 * s); sline(c, P[0], P[1], P[0] + 12 * s, P[1] + 20 * s);
      c.fillStyle = '#c8c0b0'; ell(c, P[0], P[1] + 21 * s, 15 * s, 3.4 * s);
      if (P[2]) P[2](P[0], P[1] + 20 * s);
    });
  }
  /* one of John Dalton's atoms: a circle, its middle at (x, y), r big,
     drawn in one of a few plain ways */
  function atom(c, x, y, r, kind) {
    if (kind === 0) { c.fillStyle = '#ffffff'; circ(c, x, y, r); nib(c, INK, Math.max(1.2, r * 0.14)); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }
    else if (kind === 1) { c.fillStyle = INK; circ(c, x, y, r); }
    else if (kind === 2) { c.fillStyle = '#ffffff'; circ(c, x, y, r); nib(c, INK, Math.max(1.2, r * 0.14)); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); sline(c, x, y - r, x, y + r); }
    else if (kind === 3) { c.fillStyle = '#ffffff'; circ(c, x, y, r); nib(c, INK, Math.max(1.2, r * 0.14)); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(x, y, r, Math.PI, TAU); c.fill(); }
    else { c.fillStyle = '#ffffff'; circ(c, x, y, r); nib(c, INK, Math.max(1.2, r * 0.14)); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(x, y, r, Math.PI * 0.5, Math.PI * 1.5); c.fill(); }
  }
  /* an open book or diary, its middle at (x, y), w wide and h tall */
  function book(c, x, y, w, h) {
    c.fillStyle = '#8a4a3a'; GG.roundRect(c, x - w / 2 - 4, y - h / 2 - 3, w + 8, h + 6, 4); c.fill();
    c.fillStyle = PAPER; c.fillRect(x - w / 2, y - h / 2, w / 2 - 1, h); c.fillRect(x + 1, y - h / 2, w / 2 - 1, h);
    nib(c, 'rgba(0,0,0,0.18)', 1.4); sline(c, x, y - h / 2, x, y + h / 2);
  }
  function sunIcon(c, x, y, r) { c.fillStyle = '#f0b83a'; circ(c, x, y, r); nib(c, '#f0b83a', Math.max(1, r * 0.25)); for (var i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 1.35, x + Math.cos(a) * r * 1.8, y + Math.sin(a) * r * 1.8); } }
  function cloudIcon(c, x, y, r, col) { c.fillStyle = col || '#a8b4c4'; ell(c, x, y, r, r * 0.55); ell(c, x - r * 0.6, y + r * 0.15, r * 0.55, r * 0.4); ell(c, x + r * 0.6, y + r * 0.12, r * 0.6, r * 0.42); }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, j;
    if (id === 'firstwoman') {
      wall(c, 18, 54, 184, 248);
      medal(c, 110, 176, 46);
      box(c, '1903', 110, 252, 80);
      tag(c, 'a first for women', 110, 282);
    } else if (id === 'poland') {
      wall(c, 18, 54, 184, 248);
      /* the flag of Poland, white over red, and the new element's tile */
      c.fillStyle = '#8a6a4a'; c.fillRect(40, 76, 4, 120);
      c.fillStyle = '#ffffff'; c.fillRect(44, 78, 70, 22); c.fillStyle = '#dc143c'; c.fillRect(44, 100, 70, 22);
      nib(c, 'rgba(0,0,0,0.2)', 1); c.strokeRect(44, 78, 70, 44);
      tile(c, 140, 200, 76, '#b8d8f0', 'Po', '84');
      tag(c, 'named for Poland', 110, 282);
    } else if (id === 'newword') {
      wall(c, 18, 54, 184, 248);
      book(c, 110, 160, 164, 120);
      nib(c, 'rgba(60,60,80,0.35)', 1.4);
      for (i = 0; i < 6; i++) { sline(c, 36, 116 + i * 16, 104, 116 + i * 16); sline(c, 116, 116 + i * 16, 184, 116 + i * 16); }
      c.fillStyle = PAPER; c.fillRect(36, 148, 148, 26);
      words(c, 'radioactivity', 110, 161, 22, '#3a3aa8');
      bench(c, 18, 236, 184, 66);
      tag(c, 'a new word', 110, 282);
    } else if (id === 'dream') {
      backdrop(c, 18, 54, 184, 248, '#2a3460', '#46508a');
      c.fillStyle = '#f4f0d8'; circ(c, 176, 78, 10); c.fillStyle = '#2a3460'; circ(c, 181, 75, 9);
      /* asleep in bed, with a little table of the elements in a dream above */
      c.fillStyle = '#8a5a3a'; c.fillRect(30, 230, 150, 10); c.fillRect(30, 206, 8, 34);
      c.fillStyle = '#e8e4f0'; GG.roundRect(c, 38, 214, 140, 18, 6); c.fill();
      c.fillStyle = '#6a8ad8'; GG.roundRect(c, 72, 208, 108, 22, 8); c.fill();
      c.fillStyle = '#ffffff'; GG.roundRect(c, 40, 204, 30, 14, 6); c.fill();
      c.fillStyle = SKIN; circ(c, 56, 202, 10); c.fillStyle = '#5a4a3a'; c.beginPath(); c.arc(56, 200, 10.4, Math.PI * 1.0, Math.PI * 2.0); c.fill();
      nib(c, '#3a2a2a', 1.4); c.beginPath(); c.arc(52, 204, 2, 0.2, Math.PI - 0.2); c.stroke(); c.beginPath(); c.arc(60, 204, 2, 0.2, Math.PI - 0.2); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, 76, 184, 4); circ(c, 88, 170, 6);
      GG.roundRect(c, 84, 72, 104, 86, 18); c.fill();
      for (j = 0; j < 4; j++) for (i = 0; i < 6; i++) { if (j > 0 && i > 0 && i < 5 && j < 2) continue; c.fillStyle = EL[(i + j * 2) % EL.length]; c.fillRect(94 + i * 14.4, 82 + j * 17, 12, 14); }
      tag(c, 'seen in a dream', 110, 282);
    } else if (id === 'gaps') {
      wall(c, 18, 54, 184, 248);
      /* a table of elements, with three gaps in it waiting for elements to be found */
      var GAP = { '3,2': 1, '5,3': 1, '2,4': 1 };
      for (j = 0; j < 6; j++) for (i = 0; i < 6; i++) {
        var gx = 32 + i * 27, gy = 70 + j * 30;
        if (GAP[i + ',' + j]) { nib(c, '#8a7a6a', 2); c.setLineDash([4, 3]); c.strokeRect(gx, gy, 23, 26); c.setLineDash([]); words(c, '?', gx + 11.5, gy + 13, 18, '#8a6a4a'); }
        else { c.fillStyle = EL[(i * 3 + j) % EL.length]; c.fillRect(gx, gy, 23, 26); }
      }
      tag(c, 'gaps left on purpose', 110, 282);
    } else if (id === 'russia') {
      backdrop(c, 18, 54, 184, 248, '#a8d0f0', '#e0eef8');
      c.fillStyle = '#e8f0f4'; c.fillRect(18, 170, 184, 132);
      /* a long road across the snowy land, from far away to the city */
      c.fillStyle = '#c8b898'; poly(c, [[24, 302], [70, 302], [176, 170], [168, 170]]); c.fill();
      [[40, 160, 1], [60, 166, 0.8], [190, 150, 1.1], [26, 176, 0.7]].forEach(function (T) { c.fillStyle = '#3a6a4a'; poly(c, [[T[0], T[1] - 26 * T[2]], [T[0] - 9 * T[2], T[1]], [T[0] + 9 * T[2], T[1]]]); c.fill(); });
      /* the city at the end of the road */
      c.fillStyle = '#d8c0a0'; c.fillRect(150, 140, 40, 30); c.fillStyle = '#e8b83a'; circ(c, 160, 136, 7); c.fillRect(158, 120, 4, 10); circ(c, 180, 138, 5);
      words(c, 'Moscow', 166, 108, 15, INK);
      person(c, 82, 262, 1.5, '#7a4a6a', '#5a3a2a'); person(c, 104, 266, 1.0, '#4a6aa8', '#3a2a1a');
      box(c, '1849', 60, 86, 70);
      tag(c, 'across Russia', 110, 282);
    } else if (id === 'sealed') {
      wall(c, 18, 54, 184, 248); bench(c, 18, 250, 184, 52);
      scales(c, 110, 250, 1.5, 0, function (x, y) { jar(c, x, y - 1, 30, 30, '#8ac8a0'); }, function (x, y) {
        c.fillStyle = '#b8902a'; c.fillRect(x - 12, y - 14, 10, 14); c.fillRect(x + 1, y - 10, 9, 10); c.fillRect(x - 6, y - 22, 7, 8); });
      box(c, 'the same', 110, 82, 110);
      tag(c, 'nothing is lost', 110, 282);
    } else if (id === 'twogases') {
      wall(c, 18, 54, 184, 248);
      /* a drop of water, and the two gases it is made of */
      c.fillStyle = '#5aa8e0'; c.beginPath(); c.moveTo(110, 82); c.quadraticCurveTo(150, 140, 136, 166); c.arc(110, 158, 28, 0.3, Math.PI - 0.3); c.quadraticCurveTo(70, 140, 110, 82); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.55)'; ell(c, 98, 140, 6, 12, 0.3);
      c.fillStyle = '#ffe0e0'; circ(c, 62, 226, 40); c.fillStyle = '#e0eeff'; circ(c, 158, 226, 40);
      nib(c, '#7a8a9a', 1.6); c.beginPath(); c.arc(62, 226, 40, 0, TAU); c.stroke(); c.beginPath(); c.arc(158, 226, 40, 0, TAU); c.stroke();
      words(c, 'hydrogen', 62, 226, 15, INK); words(c, 'oxygen', 158, 226, 15, INK);
      nib(c, '#7a8a9a', 3); sline(c, 98, 184, 80, 192); sline(c, 122, 184, 140, 192);
      tag(c, 'two gases in water', 110, 282);
    } else if (id === 'metric') {
      wall(c, 18, 54, 184, 248); bench(c, 18, 224, 184, 78);
      /* a metre rule, and a set of brass weights in grams */
      c.fillStyle = '#f0d890'; c.fillRect(28, 100, 164, 26);
      nib(c, INK, 1.2); for (i = 0; i <= 20; i++) sline(c, 30 + i * 8, 100, 30 + i * 8, 100 + (i % 5 ? 7 : 13));
      words(c, '1 m', 110, 146, 18, INK);
      [[50, 14, '1 g'], [94, 18, '2 g'], [146, 24, '5 g']].forEach(function (W) {
        c.fillStyle = '#c8a03a'; c.fillRect(W[0] - W[1] / 2, 224 - W[1] * 1.3, W[1], W[1] * 1.3); c.fillStyle = '#e8c45a'; c.fillRect(W[0] - W[1] / 4, 224 - W[1] * 1.3 - 6, W[1] / 2, 6);
        words(c, W[2], W[0], 250, 15, '#ffffff');
      });
      tag(c, 'helping with metres', 110, 282);
    } else if (id === 'diary') {
      wall(c, 18, 54, 184, 248);
      book(c, 110, 168, 164, 156);
      for (i = 0; i < 6; i++) {
        var dy = 104 + i * 24, side = i < 3 ? 0 : 1, dx = side ? 126 : 42, ry = side ? dy - 72 : dy;
        if (i % 3 === 0) sunIcon(c, dx, ry, 6); else if (i % 3 === 1) cloudIcon(c, dx, ry, 8); else { cloudIcon(c, dx, ry - 2, 7, '#8a98ac'); nib(c, '#5a9ad8', 1.6); sline(c, dx - 4, ry + 5, dx - 6, ry + 10); sline(c, dx + 2, ry + 5, dx, ry + 10); }
        nib(c, 'rgba(60,60,80,0.4)', 1.4); sline(c, dx + 14, ry, dx + 54, ry);
      }
      box(c, '57 years', 110, 222, 110);
      tag(c, 'a weather diary', 110, 282);
    } else if (id === 'circles') {
      wall(c, 18, 54, 184, 248);
      c.fillStyle = PAPER; c.fillRect(30, 72, 160, 180); nib(c, 'rgba(0,0,0,0.15)', 1.4); c.strokeRect(30, 72, 160, 180);
      for (i = 0; i < 6; i++) atom(c, 64 + (i % 3) * 46, 120 + Math.floor(i / 3) * 76, 17, i % 5);
      tag(c, 'atoms as circles', 110, 282);
    } else if (id === 'sixrows') {
      wall(c, 18, 54, 184, 248);
      c.fillStyle = PAPER; c.fillRect(34, 66, 152, 192); nib(c, 'rgba(0,0,0,0.15)', 1.4); c.strokeRect(34, 66, 152, 192);
      for (i = 0; i < 6; i++) {
        var yy = 86 + i * 26;
        atom(c, 58, yy, 10, i % 5);
        nib(c, 'rgba(60,60,80,0.4)', 1.4); sline(c, 78, yy, 140, yy);
        if (i === 0) words(c, '1', 162, yy, 18, INK); else { nib(c, 'rgba(60,60,80,0.4)', 1.4); sline(c, 152, yy, 172, yy); }
      }
      box(c, '1805', 160, 240, 70);
      tag(c, 'a table of six', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e2a40';
  var IX = { cur: 238, men: 284, lav: 330, dal: 376 }, IY = 86;
  var WX = { cur: 222, men: 310, lav: 222, dal: 310 }, WY = { cur: 140, men: 140, lav: 206, dal: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far each of the two medals has come, the first and then the second */
  function medals(f, which) { return ease(clamp(((+f || 0) - (which ? 0.5 : 0.08)) / 0.25, 0, 1)); }
  /* how many of the three gaps in the table have been filled */
  function filling(f) { return Math.min(3, Math.floor(clamp(+f || 0, 0, 1) / 0.27)); }
  /* how far the jar on the scales has changed colour, from 0 to 1 */
  function changing(f) { return ease(clamp(((+f || 0) - 0.1) / 0.6, 0, 1)); }
  /* how far the two atoms have come together, from 0 apart to 1 joined */
  function joining(f) { return ease(clamp(((+f || 0) - 0.1) / 0.55, 0, 1)); }
  function mix(a, b, t) {
    var A = [parseInt(a.slice(1, 3), 16), parseInt(a.slice(3, 5), 16), parseInt(a.slice(5, 7), 16)], B = [parseInt(b.slice(1, 3), 16), parseInt(b.slice(3, 5), 16), parseInt(b.slice(5, 7), 16)];
    return 'rgb(' + A.map(function (v, i) { return Math.round(v + (B[i] - v) * t); }).join(',') + ')';
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, i, j, m;
    c.lineCap = 'round'; c.lineJoin = 'round';
    wall(c, x, y, WW, WH);
    if (k === 'cur') {
      [0, 1].forEach(function (w) {
        m = lit ? medals(f, w) : (w ? 0 : 1);
        if (m <= 0) { nib(c, 'rgba(120,100,80,0.4)', 1); c.setLineDash([2, 2]); c.beginPath(); c.arc(x + 24 + w * 36, y + 38, 11, 0, TAU); c.stroke(); c.setLineDash([]); return; }
        c.save(); c.globalAlpha *= m; c.translate(x + 24 + w * 36, y + 38 - (1 - m) * 10); medal(c, 0, 0, 11); c.restore();
      });
    } else if (k === 'men') {
      var n = lit ? filling(f) : 0, gaps = [[2, 1], [4, 2], [1, 3]];
      for (j = 0; j < 4; j++) for (i = 0; i < 6; i++) {
        var gx = x + 6 + i * 12.4, gy = y + 6 + j * 13, g = -1;
        gaps.forEach(function (G, q) { if (G[0] === i && G[1] === j) g = q; });
        if (g >= 0 && g >= n) { nib(c, '#8a7a6a', 1); c.setLineDash([2, 2]); c.strokeRect(gx, gy, 10.5, 11); c.setLineDash([]); }
        else if (g >= 0) { c.fillStyle = '#fff4b0'; c.fillRect(gx, gy, 10.5, 11); nib(c, '#e8a820', 1.6); c.strokeRect(gx, gy, 10.5, 11); }
        else { c.fillStyle = EL[(i * 3 + j) % EL.length]; c.fillRect(gx, gy, 10.5, 11); }
      }
    } else if (k === 'lav') {
      bench(c, x, y + 54, WW, 8);
      var ch = lit ? changing(f) : 0;
      scales(c, x + 42, y + 56, 0.72, 0, function (px, py) { jar(c, px, py - 0.5, 12, 12, mix('#3a8ae0', '#e8408a', ch)); }, function (px, py) {
        c.fillStyle = '#b8902a'; c.fillRect(px - 5, py - 6, 4, 6); c.fillRect(px + 1, py - 4, 4, 4); });
    } else {
      var jn = lit ? joining(f) : 0, gap = 18 * (1 - jn);
      atom(c, x + 42 - 10 - gap, y + 31, 10, 0);
      atom(c, x + 42 + 10 + gap, y + 31, 10, 1);
      if (jn >= 1) { nib(c, GOLD, 2); c.beginPath(); c.ellipse(x + 42, y + 31, 26, 15, 0, 0, TAU); c.stroke(); }
    }
    c.restore();
  }
  var SAY = { cur: 'a second prize', men: 'the gaps filling', lav: 'the scales stay level', dal: 'atoms joining up' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-chemists', BG, 0.6, function (e2) {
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
    wall(c, x - 15, y - 15, 30, 30);
    if (k === 'cur') medal(c, x, y + 4, 8);
    else if (k === 'men') { for (var j = 0; j < 3; j++) for (var i = 0; i < 3; i++) { c.fillStyle = (i === 1 && j === 1) ? GOLD : EL[(i + j * 3) % EL.length]; c.fillRect(x - 11 + i * 7.6, y - 11 + j * 7.6, 6.4, 6.4); } }
    else if (k === 'lav') jar(c, x, y + 10, 14, 20, '#8ac8a0');
    else { atom(c, x - 5, y, 6, 0); atom(c, x + 6, y, 6, 1); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which chemist is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Chemists = GG.dr.kit('chemists', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.medals = medals; SET.filling = filling; SET.changing = changing; SET.joining = joining;
  GG.pickTable(SET, {
    key: 'chemists', pre: 'wm', per: PER_DAY, order: order, qs: QS, facts: GG.CHEMISTS_FACTS, next: 'nextCard',
    intro: 'Marie Curie, Dmitri Mendeleev, Antoine Lavoisier and John Dalton were four chemists who found out a great deal about what things are made of.',
    q: 'Which chemist is it?',
    run: 'Off to find out\u2026', more: 'And a question about chemists:',
    at: 'the chemists board'
  });
  GG.tableBase(SET, { label: ['CHEMISTS', 'chemists board'], prompt: ['Tap to look at chemists', 'Tap to look at today\u2019s chemist cards'], spot: [347, 300, -1180, 14, true, 2], key: 'chemists', pre: 'wm', hint: 'Near here there is a chemists board. Is each card about Marie Curie, Dmitri Mendeleev, Antoine Lavoisier or John Dalton?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a jar on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      wall(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      jar(c, 0, -21, 14, 20, '#8ac8a0');
    }], draw: ['wm-stage', GG.dr.scene(SET, 'screen-chemists', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
