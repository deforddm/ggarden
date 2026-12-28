/* Guin's Garden - v1.331: Wegener, Anning, Hutton or Lehmann?

   An Earth scientists board: on the left of the card, a picture about one
   of four people who found out about the Earth, like two coasts that fit
   like a jigsaw, a sea reptile's skeleton in a cliff, upright grey rock
   under flat red sandstone, or the waves of an earthquake passing through
   the planet; on the right, four windows, one for each, where the card's
   one lights up in gold (the continents drift, a hammer taps the cliff,
   waves break on the rocks, waves cross the Earth and its inner core
   glows). Each day three cards come up, one at a time, out of twelve, and
   she says whose card it is. The garden has boards for plate edges, the
   Earth's layers, fossils and when the dinosaurs lived; this one is about
   four of the people who found these things out.
   Every fact was checked (December 2026):
   - NASA Earth Observatory, "Alfred Wegener": born in Berlin on 1
     November 1880; a meteorologist who used kites and balloons to study
     the upper air; in 1906 he and his brother Kurt stayed aloft for more
     than 52 hours, a world record; on 6 January 1912 he presented his idea
     that the continents drift, in Frankfurt; in a December 1910 letter he
     asked whether the east coast of South America fits against the west
     coast of Africa; fossils of the freshwater reptile Mesosaurus on
     continents now separated by ocean; one supercontinent, which he named
     Pangaea.
   - Natural History Museum, London, "Mary Anning: the unsung hero of
     fossil hunting": born in 1799 in Lyme Regis, now part of the Jurassic
     Coast; collecting fossils with her father by five or six; in autumn
     1811, when she was 12, her brother Joseph found a skull, and she dug
     out its five-metre-long skeleton, an ichthyosaur, an extinct marine
     reptile; in December 1823 she was the first to find a complete
     skeleton of a Plesiosaurus; in December 1828, bones with a long tail
     and wings, a pterosaur; the Geological Society of London did not
     allow women to become Fellows until 1908; a statue of Mary and her dog
     unveiled in Lyme Regis in 2022, after a campaign by 11-year-old Evie
     Swire.
   - American Museum of Natural History, "James Hutton: The Founder of
     Modern Geology": born in Edinburgh in 1726; fourteen years running two
     small family farms, which made him wonder how land withstood wind and
     weather; his 1788 paper to the Royal Society of Edinburgh: "we find no
     vestige of a beginning, no prospect of an end"; at Siccar Point,
     vertical grey shale beneath horizontal red sandstone, the Hutton
     Unconformity.
   - Linda Hall Library, "Scientist of the Day: James Hutton": born 14 June
     1726; the unconformity at Siccar Point on the coast; his ideas set out
     in a paper in 1788 and a two-volume book, Theory of the Earth, in 1795.
   - American Museum of Natural History, "Inge Lehmann: Discoverer of the
     Earth's Inner Core": born in 1888 in Denmark; a large earthquake near
     New Zealand in 1929; her 1936 paper, a solid inner core inside a
     liquid outer core, confirmed in 1970 by more sensitive seismographs;
     earthquake records on cards in cardboard boxes on a big table, before
     computers; the William Bowie Medal, the American Geophysical Union's
     highest honour, in 1971.
   - American Physical Society, APS News, "Seismologist Inge Lehmann": a
     mathematics degree at the University of Copenhagen in 1920; the 1936
     paper published that September.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.earthscientists = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(36,32,28,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7785;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'wegener', name: 'Wegener', short: 'Wegener', secret: 'Continents drift' },
    { id: 'anning', name: 'Anning', short: 'Anning', secret: 'Fossil hunter' },
    { id: 'hutton', name: 'Hutton', short: 'Hutton', secret: 'Earth is very old' },
    { id: 'lehmann', name: 'Lehmann', short: 'Lehmann', secret: 'A solid inner core' }
  ];
  var CARDS = [
    { id: 'coast', k: 'wegener', name: 'A jigsaw coast', ask: 'He wondered whether the east coast of South America would fit against the west coast of Africa, like a jigsaw.',
      says: 'Wegener! He asked it in a letter in 1910.' },
    { id: 'apart', k: 'wegener', name: 'Fossils far apart', ask: 'He pointed out that fossils of the same reptile, Mesosaurus, are found on continents that are now far apart across the ocean.',
      says: 'Wegener! He said the continents had once been joined.' },
    { id: 'balloon', k: 'wegener', name: 'Aloft for 52 hours', ask: 'In 1906 he and his brother Kurt stayed up in a balloon for more than 52 hours, a world record.',
      says: 'Wegener! He studied the weather as well as the continents.' },
    { id: 'reptile', k: 'anning', name: 'A sea reptile, 1811', ask: 'When she was 12, her brother found a strange skull in the cliffs, and she dug out the rest: a skeleton five metres long.',
      says: 'Anning! It was an ichthyosaur, a reptile that lived in the sea.' },
    { id: 'plesio', k: 'anning', name: 'A whole plesiosaur', ask: 'In December 1823 she was the first to find a complete skeleton of a Plesiosaurus.',
      says: 'Anning! She found her fossils on the coast at Lyme Regis.' },
    { id: 'statue', k: 'anning', name: 'A statue in 2022', ask: 'In 2022 a statue of her and her dog was put up in her town, after a campaign by a girl of 11.',
      says: 'Anning! The girl was called Evie Swire.' },
    { id: 'siccar', k: 'hutton', name: 'Grey under red', ask: 'At a cliff by the sea he saw upright grey layers of rock under flat red sandstone, and worked out the long story of how they got there.',
      says: 'Hutton! The gap between the layers is named after him.' },
    { id: 'vestige', k: 'hutton', name: 'No beginning, no end', ask: 'He wrote that in the rocks \u201cwe find no vestige of a beginning, no prospect of an end\u201d.',
      says: 'Hutton! He told the Royal Society of Edinburgh in 1788.' },
    { id: 'farm', k: 'hutton', name: 'A farmer, 14 years', ask: 'He ran two small family farms for fourteen years, and wondered how the land stood up to wind and weather.',
      says: 'Hutton! He was born in Edinburgh in 1726.' },
    { id: 'quake', k: 'lehmann', name: 'An earthquake, 1929', ask: 'A big earthquake near New Zealand in 1929 sent waves through the Earth, and she studied where they arrived.',
      says: 'Lehmann! Some of its waves turned up where nobody expected.' },
    { id: 'boxes', k: 'lehmann', name: 'Cards in boxes', ask: 'Before there were computers, she kept her earthquake records on cards in cardboard boxes on a big table.',
      says: 'Lehmann! Her nephew remembered the boxes.' },
    { id: 'paper', k: 'lehmann', name: 'A paper in 1936', ask: 'In 1936 she wrote that inside the Earth\u2019s liquid outer core there is a solid ball, the inner core.',
      says: 'Lehmann! More sensitive instruments showed she was right in 1970.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'jigsaw', q: 'What did Wegener think the coasts of South America and Africa fit together like?',
      opts: ['A jigsaw', 'A ladder', 'A spiral staircase'], right: 0,
      why: 'He wondered whether the two coasts would fit together like pieces of a jigsaw.' },
    { id: 'balloon', q: 'How long did Wegener and his brother stay up in their balloon in 1906?',
      opts: ['More than 52 hours', 'About 5 minutes', 'Three weeks'], right: 0,
      why: 'They stayed up for more than 52 hours, a world record.' },
    { id: 'where', q: 'Where did Mary Anning find her fossils?',
      opts: ['In the cliffs by the sea', 'On a mountain top', 'In a desert'], right: 0,
      why: 'She found them in the cliffs at Lyme Regis, on the coast of England.' },
    { id: 'age', q: 'How old was Mary Anning when her brother found the ichthyosaur skull?',
      opts: ['12', '40', '3'], right: 0,
      why: 'She was 12, and she dug out the rest of its skeleton.' },
    { id: 'cliff', q: 'What did James Hutton see in the cliff at Siccar Point?',
      opts: ['Grey rock under red sandstone', 'A volcano erupting', 'A waterfall'], right: 0,
      why: 'Upright grey layers lay under flat red sandstone, a gap in time now named after him.' },
    { id: 'farm', q: 'What did Hutton do for fourteen years?',
      opts: ['Ran two farms', 'Sailed ships', 'Built bridges'], right: 0,
      why: 'He ran two small family farms, and wondered how the land stood up to wind and weather.' },
    { id: 'quake', q: 'Where was the 1929 earthquake that Inge Lehmann studied?',
      opts: ['Near New Zealand', 'On the Moon', 'Under the North Pole'], right: 0,
      why: 'It was a big earthquake near New Zealand, and its waves passed through the Earth.' },
    { id: 'core', q: 'What did Lehmann work out is at the centre of the Earth?',
      opts: ['A solid inner core', 'A hollow cave', 'A sea of water'], right: 0,
      why: 'In 1936 she showed that there is a solid inner core inside the liquid outer core.' }
  ];
  GG.EARTHSCIENTISTS_FACTS = [
    'Alfred Wegener was born in Berlin in 1880. He studied the weather, and used kites and balloons to learn about the air high above the ground.',
    'In 1906 Alfred Wegener and his brother Kurt stayed up in a balloon for more than 52 hours, a world record.',
    'On 6 January 1912, in Frankfurt, Wegener first told other scientists his idea that the continents slowly drift across the Earth.',
    'Wegener said that all the continents were once joined together in one giant landmass, which he named Pangaea.',
    'Fossils of the same freshwater reptile, Mesosaurus, are found on continents that are now far apart across the ocean. Wegener said this showed they had once been joined.',
    'Mary Anning was born in 1799 in Lyme Regis, on what is now called the Jurassic Coast of England. By the age of five or six she was hunting fossils with her father.',
    'In 1811, when Mary Anning was 12, her brother Joseph found a strange skull. Mary dug out its skeleton, five metres long: an ichthyosaur, a reptile that lived in the sea.',
    'In December 1823 Mary Anning found the first complete skeleton of a Plesiosaurus, and in December 1828 a pterosaur, with wings and a long tail.',
    'In 2022 a statue of Mary Anning and her dog was put up in Lyme Regis, after a campaign by Evie Swire, aged 11.',
    'James Hutton was born in Edinburgh in 1726. He ran two family farms for fourteen years, and wondered how the land stood up to wind and weather.',
    'At Siccar Point, on the coast of Scotland, James Hutton saw upright grey layers of rock under flat red sandstone. The gap between them is called the Hutton Unconformity.',
    'In 1788 Hutton told the Royal Society of Edinburgh that in the rocks \u201cwe find no vestige of a beginning, no prospect of an end\u201d. The Earth was far older than people then thought.',
    'Inge Lehmann was born in Denmark in 1888. She studied the waves from a big earthquake near New Zealand in 1929, and in 1936 showed that the Earth has a solid inner core inside its liquid outer core.',
    'Inge Lehmann kept her earthquake records on cards in cardboard boxes, before there were computers. In 1971 the American Geophysical Union gave her its highest honour, the William Bowie Medal.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SEA = '#4a8ac8', LAND = '#8ab060', SKY = '#bfe0f4', CLIFF = '#a8987a', BONE = '#f4efe0', SHALE = '#7a8088', SAND = '#b8584a', BRONZE = '#9a7240', BOX = '#c8a070', CRUST = '#8a6a4a', MANTLE = '#d0603a', OUTER = '#f0a040';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function at(P, x, y, s) { var Q = []; for (var i = 0; i < P.length; i += 2) Q.push(x + P[i] * s, y + P[i + 1] * s); return Q; }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#26221c'; c.fillText(txt, x, y);
  }
  /* South America, its east coast bulging out; Africa, its west coast tucked in to match */
  var SAM = [-14, -40, 10, -44, 26, -30, 30, -14, 18, 4, 8, 24, -2, 44, -8, 40, -6, 16, -18, -6, -22, -26];
  var AFR = [-28, -38, 4, -46, 20, -40, 26, -22, 36, -14, 22, 14, 14, 34, 4, 44, -4, 30, -8, 8, -12, -8, -30, -14];
  function lands(c, x, y, s, gap, col) {
    c.fillStyle = col || LAND;
    poly(c, at(SAM, x - gap / 2 - 18 * s, y, s));
    poly(c, at(AFR, x + gap / 2 + 22 * s, y - 4 * s, s));
  }
  /* a little reptile's fossil: a long spine and tail, ribs and four small legs */
  function meso(c, x, y, s) {
    nib(c, '#5a5040', 2 * s); c.beginPath(); c.moveTo(x - 26 * s, y); c.quadraticCurveTo(x, y - 6 * s, x + 18 * s, y); c.quadraticCurveTo(x + 26 * s, y + 3 * s, x + 34 * s, y - 2 * s); c.stroke();
    nib(c, '#5a5040', 1.2 * s); for (var i = 0; i < 5; i++) { var rx = x - 12 * s + i * 5 * s; sline(c, rx, y - 3 * s, rx - 1 * s, y + 4 * s); }
    sline(c, x - 14 * s, y - 2 * s, x - 18 * s, y + 6 * s); sline(c, x + 10 * s, y - 2 * s, x + 14 * s, y + 6 * s);
    c.fillStyle = '#5a5040'; ell(c, x - 30 * s, y - 1 * s, 6 * s, 2.6 * s);
  }
  function balloon(c, x, y, s) {
    c.fillStyle = '#e8e0c8'; circ(c, x, y, 34 * s);
    nib(c, '#8a8070', 1.2 * s); c.beginPath(); c.ellipse(x, y, 14 * s, 34 * s, 0, 0, TAU); c.stroke(); sline(c, x, y - 34 * s, x, y + 34 * s); c.beginPath(); c.ellipse(x, y, 28 * s, 34 * s, 0, 0, TAU); c.stroke();
    nib(c, '#6a5a40', 1.2 * s); sline(c, x - 24 * s, y + 24 * s, x - 8 * s, y + 56 * s); sline(c, x + 24 * s, y + 24 * s, x + 8 * s, y + 56 * s); sline(c, x, y + 34 * s, x, y + 56 * s);
    c.fillStyle = '#8a5a34'; c.fillRect(x - 10 * s, y + 56 * s, 20 * s, 12 * s);
  }
  /* a sea reptile's skeleton: long snout, spine, ribs, paddles and a tail fin */
  function ichthyo(c, x, y, s) {
    nib(c, BONE, 2.6 * s);
    c.beginPath(); c.moveTo(x - 30 * s, y); c.quadraticCurveTo(x, y - 8 * s, x + 30 * s, y); c.quadraticCurveTo(x + 40 * s, y + 2 * s, x + 46 * s, y - 2 * s); c.stroke();
    nib(c, BONE, 1.6 * s); for (var i = 0; i < 7; i++) { var rx = x - 18 * s + i * 6 * s; sline(c, rx, y - 4 * s, rx - 2 * s, y + 9 * s); }
    c.fillStyle = BONE; poly(c, [x - 30 * s, y - 6 * s, x - 30 * s, y + 6 * s, x - 58 * s, y + 1 * s]);
    c.fillStyle = '#5a5040'; circ(c, x - 34 * s, y - 1 * s, 2.4 * s);
    c.fillStyle = BONE; ell(c, x - 16 * s, y + 14 * s, 9 * s, 3 * s); ell(c, x + 14 * s, y + 12 * s, 6 * s, 2.4 * s);
    poly(c, [x + 46 * s, y - 2 * s, x + 56 * s, y - 14 * s, x + 54 * s, y + 10 * s]);
  }
  /* a long-necked skeleton with four paddles */
  function plesio(c, x, y, s) {
    nib(c, '#5a5040', 2.4 * s);
    c.beginPath(); c.moveTo(x - 6 * s, y); c.quadraticCurveTo(x - 30 * s, y - 6 * s, x - 40 * s, y - 34 * s); c.stroke();
    c.fillStyle = '#5a5040'; ell(c, x - 42 * s, y - 38 * s, 6 * s, 4 * s);
    nib(c, '#5a5040', 1.6 * s); c.beginPath(); c.ellipse(x + 10 * s, y + 2 * s, 18 * s, 10 * s, 0, 0, TAU); c.stroke();
    for (var i = 0; i < 5; i++) { var rx = x - 2 * s + i * 6 * s; sline(c, rx, y - 7 * s, rx, y + 11 * s); }
    nib(c, '#5a5040', 2 * s); sline(c, x + 28 * s, y + 2 * s, x + 46 * s, y + 6 * s);
    c.fillStyle = '#5a5040'; ell(c, x - 4 * s, y + 16 * s, 8 * s, 3 * s); ell(c, x + 22 * s, y + 16 * s, 8 * s, 3 * s); ell(c, x - 4 * s, y - 12 * s, 8 * s, 3 * s); ell(c, x + 22 * s, y - 12 * s, 8 * s, 3 * s);
  }
  function hammer(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = '#7a5a34'; c.fillRect(-2 * s, 0, 4 * s, 26 * s);
    c.fillStyle = '#5a5a62'; c.fillRect(-9 * s, -5 * s, 18 * s, 7 * s);
    c.restore();
  }
  /* Siccar Point: upright grey layers under flat red ones */
  function siccar(c, x, y, w, h, split) {
    var i, b = y + h * split;
    c.fillStyle = SHALE; c.fillRect(x, b, w, y + h - b);
    nib(c, '#5a6068', 2); for (i = x + 6; i < x + w; i += 9) sline(c, i, b + 3, i + 2, y + h);
    c.fillStyle = SAND; c.fillRect(x, y, w, b - y);
    nib(c, '#8a3a30', 1.6); for (i = y + 8; i < b - 2; i += 9) sline(c, x, i, x + w, i);
    nib(c, '#3a3a3a', 2); c.beginPath(); c.moveTo(x, b + 2); for (i = 0; i <= 6; i++) c.lineTo(x + w * i / 6, b + (i % 2 ? -2 : 2)); c.stroke();
  }
  /* the Earth cut open: crust, mantle, liquid outer core and solid inner core */
  function earthIn(c, x, y, r, glow) {
    c.fillStyle = CRUST; circ(c, x, y, r);
    c.fillStyle = MANTLE; circ(c, x, y, r * 0.9);
    c.fillStyle = OUTER; circ(c, x, y, r * 0.55);
    if (glow) { c.fillStyle = 'rgba(255,236,140,' + (0.5 * glow).toFixed(2) + ')'; circ(c, x, y, r * 0.34); }
    c.fillStyle = glow ? '#fff2a0' : GOLD; circ(c, x, y, r * 0.24);
  }
  function cardbox(c, x, y, s) {
    c.fillStyle = '#ffffff'; for (var i = 0; i < 5; i++) c.fillRect(x - 12 * s + i * 5 * s, y - 10 * s - (i % 2) * 3 * s, 3.4 * s, 14 * s);
    c.fillStyle = BOX; c.fillRect(x - 16 * s, y - 2 * s, 32 * s, 22 * s);
    nib(c, '#9a7448', 1.2 * s); c.strokeRect(x - 16 * s, y - 2 * s, 32 * s, 22 * s);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { coast: SEA, apart: SEA, balloon: SKY, reptile: CLIFF, plesio: '#d8ccb0', statue: SKY, siccar: SKY, vestige: '#e8dcc0', farm: SKY, quake: '#1e2030', boxes: '#e4dccc', paper: '#1e2030' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'coast') {
      lands(c, 100, 176, 1.4, 40);
      /* dotted lines from South America's bulge into Africa's bend */
      c.save(); c.setLineDash([3, 4]); nib(c, '#ffffff', 2);
      for (i = 0; i < 3; i++) { y = 128 + i * 12; sline(c, 94, y + 4, 116, y); }
      c.restore();
      tag(c, 'a letter, 1910', 110, 286);
    } else if (id === 'apart') {
      c.fillStyle = LAND; poly(c, [18, 120, 70, 110, 84, 150, 76, 230, 60, 302, 18, 302]); poly(c, [202, 110, 150, 120, 140, 170, 152, 240, 164, 302, 202, 302]);
      c.fillStyle = '#e8dcc0'; ell(c, 50, 200, 26, 14); ell(c, 172, 200, 26, 14);
      meso(c, 52, 200, 0.62); meso(c, 172, 200, 0.62);
      nib(c, '#ffffff', 2); for (i = 0; i < 3; i++) { y = 150 + i * 40; c.beginPath(); c.moveTo(94, y); c.quadraticCurveTo(102, y - 6, 110, y); c.quadraticCurveTo(118, y + 6, 126, y); c.stroke(); }
      tag(c, 'Mesosaurus', 110, 84);
    } else if (id === 'balloon') {
      c.fillStyle = '#ffffff'; circ(c, 50, 240, 16); circ(c, 70, 236, 20); circ(c, 92, 242, 14); circ(c, 160, 110, 12); circ(c, 176, 106, 16);
      balloon(c, 110, 140, 1.4);
      tag(c, '52 hours', 110, 286);
    } else if (id === 'reptile') {
      nib(c, '#968668', 2); for (i = 0; i < 6; i++) sline(c, 18, 90 + i * 40, 202, 96 + i * 40);
      c.fillStyle = '#6a5c48'; ell(c, 110, 182, 84, 34);
      ichthyo(c, 120, 180, 1.3);
      tag(c, 'five metres long', 110, 84);
    } else if (id === 'plesio') {
      c.fillStyle = '#bfae8a'; c.beginPath(); GG.roundRect(c, 32, 120, 156, 130, 14); c.fill();
      plesio(c, 120, 196, 1.5);
      tag(c, 'December 1823', 110, 286);
    } else if (id === 'statue') {
      c.fillStyle = '#7ab0d8'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#8a8a90'; c.fillRect(62, 220, 96, 40); c.fillStyle = '#a0a0a8'; c.fillRect(56, 214, 108, 10);
      /* a girl in a long dress and bonnet, with a hammer, and her dog */
      c.fillStyle = BRONZE; poly(c, [96, 214, 104, 146, 116, 146, 124, 214]); circ(c, 110, 132, 12); ell(c, 110, 124, 16, 7);
      nib(c, BRONZE, 4); sline(c, 106, 160, 90, 186); hammer(c, 90, 186, 1, -0.6);
      c.fillStyle = BRONZE; ell(c, 142, 204, 13, 8); circ(c, 154, 196, 6); c.fillRect(132, 206, 4, 8); c.fillRect(148, 206, 4, 8); poly(c, [156, 190, 160, 184, 160, 194]);
      tag(c, 'Lyme Regis, 2022', 110, 84);
    } else if (id === 'siccar') {
      c.fillStyle = '#4a7ab8'; c.fillRect(18, 250, 184, 52);
      siccar(c, 18, 130, 140, 150, 0.45);
      nib(c, '#ffffff', 2); for (i = 0; i < 3; i++) { x = 166 + (i % 2) * 14; y = 262 + i * 12; c.beginPath(); c.moveTo(x - 10, y); c.quadraticCurveTo(x, y - 6, x + 10, y); c.stroke(); }
      tag(c, 'Siccar Point', 110, 84);
    } else if (id === 'vestige') {
      /* a page, with a loop drawn on it that never ends, and a quill */
      c.fillStyle = '#fffaf0'; c.fillRect(46, 104, 128, 160);
      nib(c, '#c8b898', 1.4); for (i = 0; i < 4; i++) sline(c, 60, 210 + i * 12, 160, 210 + i * 12);
      nib(c, '#5a4a3a', 4); c.beginPath(); c.moveTo(110, 160); c.bezierCurveTo(130, 130, 160, 130, 160, 160); c.bezierCurveTo(160, 190, 130, 190, 110, 160); c.bezierCurveTo(90, 130, 60, 130, 60, 160); c.bezierCurveTo(60, 190, 90, 190, 110, 160); c.stroke();
      c.fillStyle = '#ffffff'; poly(c, [170, 96, 186, 84, 160, 150]); nib(c, '#8a8a8a', 1.4); sline(c, 186, 84, 156, 160);
      tag(c, 'Edinburgh, 1788', 110, 286);
    } else if (id === 'farm') {
      c.fillStyle = '#7aa04a'; c.fillRect(18, 200, 184, 102);
      nib(c, '#8a6a3a', 3); for (i = 0; i < 6; i++) sline(c, 30 + i * 30, 302, 70 + i * 16, 204);
      c.fillStyle = '#e8dcc0'; c.fillRect(140, 168, 40, 34); c.fillStyle = '#8a3a2a'; poly(c, [134, 170, 160, 148, 186, 170]);
      c.fillStyle = '#7a8090'; circ(c, 64, 100, 20); circ(c, 88, 96, 24); circ(c, 112, 104, 18); ell(c, 88, 114, 44, 10);
      nib(c, '#5a7ab8', 2); for (i = 0; i < 5; i++) sline(c, 54 + i * 14, 128, 48 + i * 14, 150);
      nib(c, '#ffffff', 2.4); c.beginPath(); c.moveTo(130, 120); c.quadraticCurveTo(160, 110, 186, 120); c.stroke(); c.beginPath(); c.moveTo(140, 136); c.quadraticCurveTo(170, 128, 196, 138); c.stroke();
      tag(c, 'wind and weather', 110, 286);
    } else if (id === 'quake') {
      earthIn(c, 110, 168, 78, 0);
      c.fillStyle = '#ffffff'; poly(c, [146, 232, 150, 242, 160, 242, 152, 248, 156, 258, 146, 252, 136, 258, 140, 248, 132, 242, 142, 242]);
      nib(c, '#ffffff', 2); for (i = 1; i <= 3; i++) { c.beginPath(); c.arc(146, 246, 22 * i, Math.PI * 1.05, Math.PI * 1.75); c.stroke(); }
      tag(c, 'New Zealand, 1929', 110, 286);
    } else if (id === 'boxes') {
      c.fillStyle = '#8a5a34'; c.fillRect(18, 228, 184, 16); c.fillRect(30, 244, 10, 58); c.fillRect(180, 244, 10, 58);
      cardbox(c, 44, 206, 1); cardbox(c, 84, 206, 1); cardbox(c, 124, 206, 1); cardbox(c, 164, 206, 1);
      c.fillStyle = '#ffffff'; c.fillRect(60, 222, 16, 6); c.fillRect(140, 223, 14, 5);
      tag(c, 'no computers yet', 110, 84);
    } else if (id === 'paper') {
      earthIn(c, 110, 178, 82, 0.8);
      c.fillStyle = '#1e2030'; poly(c, [110, 178, 110, 80, 210, 80, 210, 178]);
      nib(c, '#ffffff', 1.6); sline(c, 110, 178, 110, 96); sline(c, 110, 178, 192, 178);
      tag(c, '1936', 110, 286);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#24201c';
  var IX = { wegener: 238, anning: 284, hutton: 330, lehmann: 376 }, IY = 86;
  var WX = { wegener: 222, anning: 310, hutton: 222, lehmann: 310 }, WY = { wegener: 140, anning: 140, hutton: 206, lehmann: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? t : 0, i;
    if (k === 'wegener') {
      c.fillStyle = SEA; c.fillRect(x, y, WW, WH);
      lands(c, x + WW / 2, y + WH / 2 + 2, 0.6, lit ? 8 + 8 * (0.5 - 0.5 * Math.cos(f * 1.4)) : 10);
    } else if (k === 'anning') {
      c.fillStyle = CLIFF; c.fillRect(x, y, WW, WH);
      nib(c, '#968668', 1.4); for (i = 0; i < 4; i++) sline(c, x, y + 10 + i * 15, x + WW, y + 12 + i * 15);
      ichthyo(c, x + 40, y + 34, 0.5);
      hammer(c, x + 70, y + 30, 0.8, lit ? -0.4 + 0.5 * Math.abs(Math.sin(f * 4)) : 0);
    } else if (k === 'hutton') {
      c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = '#4a7ab8'; c.fillRect(x, y + 48, WW, 14);
      siccar(c, x, y + 10, 56, 52, 0.45);
      nib(c, '#ffffff', 1.6); for (i = 0; i < 2; i++) { var wx = x + 62 + ((f * 10 + i * 12) % 24); c.beginPath(); c.moveTo(wx - 6, y + 54 + i * 4); c.quadraticCurveTo(wx, y + 50 + i * 4, wx + 6, y + 54 + i * 4); c.stroke(); }
    } else {
      c.fillStyle = '#1e2030'; c.fillRect(x, y, WW, WH);
      earthIn(c, x + WW / 2, y + WH / 2, 27, lit ? 0.5 + 0.5 * Math.sin(f * 3) : 0);
      if (lit) { nib(c, '#ffffff', 1.6); var r = (f * 18) % 40; c.globalAlpha *= clamp(1 - r / 40, 0, 1); c.beginPath(); c.arc(x + WW / 2 + 18, y + WH / 2 + 20, r, Math.PI, Math.PI * 1.7); c.stroke(); }
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-earthscientists', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f2eee6'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { wegener: 'continents that fit', anning: 'fossils in the cliffs', hutton: 'rock layers by the sea', lehmann: 'earthquake waves' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'wegener' ? SEA : k === 'anning' ? CLIFF : k === 'hutton' ? SKY : '#1e2030'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'wegener') lands(c, x, y + 1, 0.24, 3);
    else if (k === 'anning') ichthyo(c, x + 2, y, 0.22);
    else if (k === 'hutton') siccar(c, x - 15, y - 15, 30, 30, 0.5);
    else earthIn(c, x, y, 11, 0.6);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Whose is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.EarthScientists = GG.dr.kit('earthscientists', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'earthscientists', pre: 'fy', per: PER_DAY, order: order, qs: QS, facts: GG.EARTHSCIENTISTS_FACTS, next: 'nextCard',
    intro: 'Here are four scientists who found out about the Earth: how its continents move, what lived on it long ago, how old it is and what lies at its centre.',
    q: 'Whose card is it?',
    run: 'Off to find out\u2026', more: 'And a question about Earth scientists:',
    at: 'the Earth scientists board'
  });
  GG.tableBase(SET, { label: ['SCIENTISTS', 'Earth scientists board'], prompt: ['Tap to meet four Earth scientists', 'Tap to look at today\u2019s Earth scientists cards'], spot: [258, -300, -1180, 14, true, 2], key: 'earthscientists', pre: 'fy', hint: 'Near here there is an Earth scientists board. Is each card about Wegener, Anning, Hutton or Lehmann?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with the Earth cut open on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1e2030'; c.fillRect(-18, -46, 36, 30);
      earthIn(c, 0, -31, 12, 0.5);
    }], draw: ['fy-stage', GG.dr.scene(SET, 'screen-earthscientists', BG, '#f2eee6', '#f8f6f0', '#f2eee6', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
