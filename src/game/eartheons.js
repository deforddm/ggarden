/* Guin's Garden - v1.364: Hadean, Archaean, Proterozoic or Phanerozoic?

   A deep time board: on the left of the card, a picture about one of the
   four eons of Earth's history: the Hadean, Earth's first eon (the planet
   forming, the oldest crystal yet found, liquid water already), the
   Archaean (layered mounds built by tiny living things, air with almost no
   oxygen, a name meaning ancient), the Proterozoic (ice that may have
   reached the equator, soft-bodied living things made of many cells, the
   longest eon of all) or the Phanerozoic, the eon we live in (its name
   meaning visible life, most groups of animals turning up as fossils at
   its start, its three eras); on the right, four little windows, where
   the card's one lights up in gold and comes to life. Each day three
   cards come up, one at a time, out of twelve, and she says which it is.
   The rock boards have the dinosaurs' periods, fossils and rock types,
   but none on the eons.
   Checked (December 2026):
   - Geological Survey of Western Australia, "Geological time": the
     Hadean from about 4,567 to 4,031 million years ago, the Archean to
     2,500, the Proterozoic to 538.8, and the Phanerozoic from 538.8
     million years ago to today; Phanerozoic means visible life; Earth is
     about 4.5 billion years old.
   - Smithsonian Magazine, "This Little Gem Is the Oldest Piece of the
     Earth We've Ever Found" (2014): a zircon crystal from the Jack Hills,
     north of Perth in Western Australia, 4.374 billion years old and
     0.0157 inches (0.4 mm) long; it formed in the presence of liquid
     water, perhaps an ocean, and the early Earth was cooler and wetter
     than scientists used to think.
   - Live Science, on the oldest stromatolites: layered rocks made by
     microbes, in the Dresser Formation of Western Australia, 3.48 billion
     years old.
   - University of California Museum of Paleontology, "The Archean": the
     name means original or ancient; the oldest fossils, about 3.5
     billion years old, are bacteria microfossils; the first single-celled
     living things, such as bacteria, began to evolve; the air was likely
     methane, ammonia and other gases. UCMP's geologic time tour: the
     Phanerozoic begins with the Cambrian, when most major animal groups
     first appear in the fossil record.
   - American Society for Microbiology, "The Great Oxidation Event": between
     2.4 and 2.1 billion years ago, cyanobacteria made oxygen by
     photosynthesis, and the oxygen also made the ozone layer.
   - Space.com, on Snowball Earth: between about 720 and 635 million years
     ago, evidence that the ice reached the equator; geologists still
     debate how far it reached.
   - Maricopa Open Digital Press, "The Proterozoic Eon": the name means
     earlier life; at its end, the Ediacaran living things were soft-bodied,
     among the first made of many cells, probably like jellyfish or worms,
     with no hard parts.
   - Digital Atlas of Ancient Life, "Geological time scale": the
     Proterozoic spans nearly 2 billion years, 42% of Earth's history; the
     Phanerozoic is split into the Palaeozoic (old life), Mesozoic (middle
     life, the age of dinosaurs) and Cenozoic (new life, the age of
     mammals, the era we live in).
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.eartheons = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,34,50,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8775;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'had', name: 'Hadean', short: 'Hadean', secret: 'Earth\u2019s first eon' },
    { id: 'arc', name: 'Archaean', short: 'Archaean', secret: 'First signs of life' },
    { id: 'pro', name: 'Proterozoic', short: 'Proterozoic', secret: 'Oxygen builds up' },
    { id: 'pha', name: 'Phanerozoic', short: 'Phanerozoic', secret: 'The eon we live in' }
  ];
  var CARDS = [
    { id: 'began', k: 'had', name: 'Where it all began', ask: 'Earth itself formed at the very start of this eon, about 4.5 billion years ago.',
      says: 'Hadean! It lasted until about 4 billion years ago.' },
    { id: 'crystal', k: 'had', name: 'The oldest crystal', ask: 'A tiny crystal from the Jack Hills in Western Australia, less than half a millimetre long, is about 4.4 billion years old.',
      says: 'Hadean! It is a zircon crystal, the oldest piece of Earth yet found.' },
    { id: 'water', k: 'had', name: 'Water already', ask: 'Crystals from this eon show that there was already liquid water, perhaps even an ocean.',
      says: 'Hadean! The young Earth was cooler and wetter than scientists used to think.' },
    { id: 'mounds', k: 'arc', name: 'Layered mounds', ask: 'Rock mounds built up in layers by tiny living things 3.48 billion years ago are among the oldest signs of life.',
      says: 'Archaean! They are called stromatolites, and these were found in Western Australia.' },
    { id: 'noair', k: 'arc', name: 'Almost no oxygen', ask: 'The air in this eon had almost no oxygen. It was likely made of gases like methane and ammonia.',
      says: 'Archaean! Oxygen only built up in the air in the eon after it.' },
    { id: 'ancient', k: 'arc', name: 'Ancient by name', ask: 'Its name comes from the Greek word for ancient.',
      says: 'Archaean! It lasted from about 4 billion to 2.5 billion years ago.' },
    { id: 'iceball', k: 'pro', name: 'Ice to the equator', ask: 'Scientists think that between about 720 and 635 million years ago, ice may have spread right to the equator.',
      says: 'Proterozoic! This cold time is called Snowball Earth.' },
    { id: 'soft', k: 'pro', name: 'Soft-bodied life', ask: 'Near its end lived some of the first living things made of many cells, soft-bodied, a little like jellyfish or worms.',
      says: 'Proterozoic! They had no hard parts, so few fossils of them are left.' },
    { id: 'longest', k: 'pro', name: 'The longest of all', ask: 'It lasted nearly 2 billion years, longer than any other eon.',
      says: 'Proterozoic! That is about two fifths of all of Earth\u2019s history.' },
    { id: 'visible', k: 'pha', name: 'Life you can see', ask: 'Its name means visible life.',
      says: 'Phanerozoic! It began about 540 million years ago and is still going on today.' },
    { id: 'animals', k: 'pha', name: 'Animals turn up', ask: 'It began about 540 million years ago, when most of the big groups of animals first turn up as fossils.',
      says: 'Phanerozoic! Its first period is called the Cambrian.' },
    { id: 'eras', k: 'pha', name: 'Three eras of life', ask: 'It is split into three eras, whose names mean old life, middle life and new life.',
      says: 'Phanerozoic! They are the Palaeozoic, the Mesozoic and the Cenozoic.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'oldest', q: 'Which is the oldest of the four eons?',
      opts: ['The Hadean', 'The Phanerozoic', 'The Proterozoic'], right: 0,
      why: 'The Hadean came first, from the start of the Earth about 4.5 billion years ago.' },
    { id: 'zircon', q: 'How old is the tiny crystal from the Jack Hills?',
      opts: ['About 4.4 billion years', 'About 44 years', 'About 4,400 years'], right: 0,
      why: 'It is about 4.4 billion years old, the oldest piece of Earth yet found.' },
    { id: 'builders', q: 'What built the layered mounds called stromatolites?',
      opts: ['Tiny living things', 'Giant crabs', 'Rivers of ice'], right: 0,
      why: 'Tiny living things built them up in layers, 3.48 billion years ago.' },
    { id: 'missing', q: 'Which gas was the air of the Archaean almost missing?',
      opts: ['Oxygen', 'Methane', 'Ammonia'], right: 0,
      why: 'It had almost no oxygen, and likely gases like methane and ammonia instead.' },
    { id: 'makers', q: 'Which tiny living things made the oxygen that built up in the air?',
      opts: ['Cyanobacteria', 'Microscopic worms', 'Mushrooms'], right: 0,
      why: 'Cyanobacteria made it, between about 2.4 and 2.1 billion years ago.' },
    { id: 'snowball', q: 'What do scientists call the time when ice may have reached the equator?',
      opts: ['Snowball Earth', 'The Big Melt', 'The Long Summer'], right: 0,
      why: 'It is called Snowball Earth, between about 720 and 635 million years ago.' },
    { id: 'means', q: 'What does the name Phanerozoic mean?',
      opts: ['Visible life', 'Hidden rocks', 'Ancient ice'], right: 0,
      why: 'Phanerozoic means visible life. It is the eon we live in.' },
    { id: 'middle', q: 'Which era of the Phanerozoic is called the age of dinosaurs?',
      opts: ['The Mesozoic', 'The Cenozoic', 'The Hadean'], right: 0,
      why: 'The Mesozoic, the middle era, is called the age of dinosaurs.' }
  ];
  GG.EARTHEONS_FACTS = [
    'The four eons of Earth\u2019s history, from oldest to youngest, are the Hadean, the Archaean, the Proterozoic and the Phanerozoic.',
    'The Hadean began when the Earth formed, about 4.5 billion years ago, and lasted until about 4 billion years ago.',
    'A tiny zircon crystal from the Jack Hills, in Western Australia, is about 4.4 billion years old, the oldest piece of Earth yet found.',
    'Crystals from the Hadean show that the young Earth already had liquid water, and was cooler and wetter than scientists used to think.',
    'The Archaean lasted from about 4 billion to 2.5 billion years ago. Its name comes from the Greek word for ancient.',
    'Stromatolites are rock mounds built up in layers by tiny living things. Some in Western Australia are 3.48 billion years old.',
    'Fossils of tiny bacteria about 3.5 billion years old are among the oldest fossils yet found.',
    'The air in the Archaean had almost no oxygen. It was likely made of gases such as methane and ammonia.',
    'In the Proterozoic, between about 2.4 and 2.1 billion years ago, oxygen made by cyanobacteria built up in the air. The oxygen also made the ozone layer.',
    'Scientists think that between about 720 and 635 million years ago, ice may have reached the equator. This is called Snowball Earth.',
    'The Proterozoic lasted nearly 2 billion years, the longest of the four eons. Its name means earlier life.',
    'The Phanerozoic began about 540 million years ago. Its name means visible life.',
    'The Phanerozoic is split into three eras, the Palaeozoic, the Mesozoic and the Cenozoic, whose names mean old life, middle life and new life.',
    'We live in the Cenozoic era of the Phanerozoic, which is called the age of mammals.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#282232';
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
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  function stars(c, x0, y0, w, h, n, s) {
    c.fillStyle = 'rgba(255,255,255,0.8)';
    for (var i = 0; i < n; i++) circ(c, x0 + ((i * 53 + 17) % w), y0 + ((i * 37 + 11) % h), (s || 1) * (i % 3 ? 0.9 : 1.5));
  }
  /* a layered dome, cut open to show its layers */
  function dome(c, x, y, rw, rh, n) {
    for (var i = 0; i < n; i++) {
      var f = 1 - i / n;
      c.fillStyle = i % 2 ? '#b8a878' : '#8a7a52';
      c.beginPath(); c.ellipse(x, y, rw * f, rh * f, 0, Math.PI, TAU); c.closePath(); c.fill();
    }
  }
  /* a soft round disc with ribs, like the soft-bodied living things */
  function disc(c, x, y, rx, ry, col) {
    c.fillStyle = col; ell(c, x, y, rx, ry);
    nib(c, 'rgba(60,40,30,0.35)', 1); sline(c, x, y - ry + 1, x, y + ry - 1);
    for (var i = -3; i <= 3; i++) { if (!i) continue; var yy = y + i * ry / 4; sline(c, x - rx * Math.sqrt(1 - (i * i) / 16) * 0.9, yy, x + rx * Math.sqrt(1 - (i * i) / 16) * 0.9, yy); }
  }
  function jelly(c, x, y, s, squash) {
    c.fillStyle = 'rgba(240,200,230,0.8)';
    c.beginPath(); c.ellipse(x, y, 9 * s * (1 + squash * 0.2), 7 * s * (1 - squash * 0.2), 0, Math.PI, TAU); c.closePath(); c.fill();
    nib(c, 'rgba(240,200,230,0.7)', 1.2 * s);
    for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x + i * 3 * s, y); c.quadraticCurveTo(x + i * 3 * s + 2 * s, y + 5 * s, x + i * 3 * s, y + 10 * s); c.stroke(); }
  }
  function fish(c, x, y, s, col, dir) {
    c.save(); c.translate(x, y); c.scale(dir || 1, 1);
    c.fillStyle = col; ell(c, 0, 0, 9 * s, 4.5 * s);
    c.beginPath(); c.moveTo(-7 * s, 0); c.lineTo(-13 * s, -5 * s); c.lineTo(-13 * s, 5 * s); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 5 * s, -1 * s, 1.4 * s); c.fillStyle = '#1a1a22'; circ(c, 5.3 * s, -1 * s, 0.7 * s);
    c.restore();
  }
  function fern(c, x, y, s, col) {
    nib(c, col, 1.6 * s); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 2 * s, y - 14 * s, x + 6 * s, y - 24 * s); c.stroke();
    for (var i = 1; i < 6; i++) { var yy = y - i * 4 * s, xx = x + i * 0.9 * s; sline(c, xx, yy, xx - 6 * s, yy - 3 * s); sline(c, xx, yy, xx + 6 * s, yy - 3 * s); }
  }
  function butterfly(c, x, y, s, flap) {
    var w = 0.4 + 0.6 * Math.abs(Math.cos(flap));
    c.fillStyle = '#e88a3a'; ell(c, x - 4 * s * w, y - 2 * s, 4 * s * w, 3 * s); ell(c, x + 4 * s * w, y - 2 * s, 4 * s * w, 3 * s);
    c.fillStyle = '#f0b04a'; ell(c, x - 3 * s * w, y + 2 * s, 3 * s * w, 2 * s); ell(c, x + 3 * s * w, y + 2 * s, 3 * s * w, 2 * s);
    c.fillStyle = '#2a2a30'; ell(c, x, y, 0.9 * s, 4 * s);
  }
  function shell(c, x, y, s) {
    c.fillStyle = '#e8c89a'; ell(c, x, y, 9 * s, 7 * s);
    nib(c, '#a8784a', 1.4 * s); c.beginPath();
    for (var a = 0; a < 9; a += 0.3) { var r = 1 + a * 0.85 * s; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8); } c.stroke();
  }
  function starfish(c, x, y, s, col) {
    c.fillStyle = col; c.beginPath();
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 3.5 : 9) * s; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    c.closePath(); c.fill();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'began') {
      backdrop(c, 18, 54, 184, 248, '#0e1426', '#1e2440');
      stars(c, 18, 54, 184, 248, 40);
      c.fillStyle = '#3a4a6a'; circ(c, 110, 166, 62);
      c.save(); c.beginPath(); c.arc(110, 166, 62, 0, TAU); c.clip();
      c.fillStyle = '#6a5a4a'; ell(c, 84, 146, 20, 12, 0.4); ell(c, 132, 190, 16, 9, -0.3); ell(c, 140, 132, 10, 6);
      c.fillStyle = 'rgba(230,234,240,0.55)'; ell(c, 100, 120, 30, 6, -0.2); ell(c, 120, 172, 34, 5, 0.1); ell(c, 92, 206, 24, 5, 0.2);
      c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); c.arc(140, 186, 72, 0, TAU); c.fill();
      c.restore();
      tag(c, 'a young planet', 110, 282);
    } else if (id === 'crystal') {
      backdrop(c, 18, 54, 184, 248, '#ece4d6', '#d4c8b2');
      nib(c, '#6a5a4a', 12); sline(c, 150, 214, 186, 254);
      c.fillStyle = '#f8f6f0'; circ(c, 104, 156, 66);
      nib(c, '#8a7a6a', 7); c.beginPath(); c.arc(104, 156, 66, 0, TAU); c.stroke();
      /* a zircon: a long four-sided crystal with a point at each end */
      c.fillStyle = '#c86a5a'; c.beginPath(); c.moveTo(70, 156); c.lineTo(86, 138); c.lineTo(124, 138); c.lineTo(140, 156); c.lineTo(124, 174); c.lineTo(86, 174); c.closePath(); c.fill();
      c.fillStyle = '#e8988a'; c.beginPath(); c.moveTo(70, 156); c.lineTo(86, 138); c.lineTo(124, 138); c.lineTo(140, 156); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.moveTo(90, 142); c.lineTo(118, 142); c.lineTo(114, 148); c.lineTo(94, 148); c.closePath(); c.fill();
      nib(c, '#8a3a32', 1.4); c.beginPath(); c.moveTo(86, 138); c.lineTo(86, 174); c.moveTo(124, 138); c.lineTo(124, 174); c.moveTo(70, 156); c.lineTo(140, 156); c.stroke();
      tag(c, 'a tiny zircon crystal', 110, 282);
    } else if (id === 'water') {
      backdrop(c, 18, 54, 184, 248, '#6a6a8a', '#b0a8b8');
      rect(c, '#2a4a6a', 18, 196, 184, 106);
      c.fillStyle = '#4a4248'; c.beginPath(); c.moveTo(30, 198); c.lineTo(48, 176); c.lineTo(70, 182); c.lineTo(86, 198); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(140, 198); c.lineTo(160, 184); c.lineTo(190, 198); c.closePath(); c.fill();
      nib(c, 'rgba(200,220,240,0.7)', 2);
      for (i = 0; i < 6; i++) { var wy = 214 + i * 14; c.beginPath(); for (var wx = 18; wx <= 202; wx += 4) c.lineTo(wx, wy + Math.sin(wx * 0.12 + i) * 3); c.stroke(); }
      c.fillStyle = 'rgba(240,236,230,0.9)'; circ(c, 160, 96, 16);
      tag(c, 'liquid water', 110, 282);
    } else if (id === 'mounds') {
      backdrop(c, 18, 54, 184, 248, '#c8c0a8', '#e6dec8');
      rect(c, '#6a9ab0', 18, 196, 184, 50);
      rect(c, '#c8b48a', 18, 246, 184, 56);
      dome(c, 56, 246, 34, 40, 7); dome(c, 128, 246, 44, 56, 9); dome(c, 184, 246, 24, 30, 5);
      c.fillStyle = 'rgba(106,154,176,0.35)'; c.fillRect(18, 196, 184, 50);
      tag(c, 'built in layers', 110, 82);
    } else if (id === 'noair') {
      backdrop(c, 18, 54, 184, 248, '#c8b080', '#e8d8b0');
      rect(c, '#5a7a8a', 18, 250, 184, 52);
      c.fillStyle = 'rgba(255,255,255,0.55)'; circ(c, 70, 130, 38); circ(c, 150, 182, 38);
      nib(c, 'rgba(90,66,6,0.6)', 2); c.beginPath(); c.arc(70, 130, 38, 0, TAU); c.stroke(); c.beginPath(); c.arc(150, 182, 38, 0, TAU); c.stroke();
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5a4206';
      c.fillText('methane', 70, 130); c.fillText('ammonia', 150, 182);
      tag(c, 'hardly any oxygen', 110, 282);
    } else if (id === 'ancient') {
      backdrop(c, 18, 54, 184, 248, '#e4dcc8', '#cfc2a4');
      c.fillStyle = '#f2e6c4'; rr(c, 40, 112, 140, 96, 6);
      c.fillStyle = '#d8c48e'; ell(c, 40, 160, 10, 50); ell(c, 180, 160, 10, 50);
      nib(c, '#a88a4a', 2); c.strokeRect(52, 124, 116, 72);
      c.font = '800 22px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5a4206';
      c.fillText('ancient', 110, 160);
      tag(c, 'from the Greek', 110, 282);
    } else if (id === 'iceball') {
      backdrop(c, 18, 54, 184, 248, '#0e1426', '#1e2440');
      stars(c, 18, 54, 184, 248, 34);
      c.fillStyle = '#e8f2fa'; circ(c, 110, 166, 64);
      c.save(); c.beginPath(); c.arc(110, 166, 64, 0, TAU); c.clip();
      nib(c, '#a8c8e0', 1.6); c.beginPath(); c.moveTo(60, 120); c.lineTo(84, 140); c.lineTo(78, 170); c.moveTo(130, 110); c.lineTo(150, 140); c.lineTo(170, 146); c.moveTo(96, 200); c.lineTo(120, 186); c.lineTo(146, 210); c.stroke();
      c.fillStyle = 'rgba(0,0,40,0.22)'; c.beginPath(); c.arc(140, 186, 72, 0, TAU); c.fill();
      c.restore();
      nib(c, '#3a7ad8', 2.4); c.setLineDash([6, 5]); sline(c, 42, 166, 178, 166); c.setLineDash([]);
      tag(c, 'ice to the equator', 110, 282);
    } else if (id === 'soft') {
      backdrop(c, 18, 54, 184, 248, '#3a7a9a', '#1a4a6a');
      rect(c, '#c8b48a', 18, 252, 184, 50);
      disc(c, 60, 262, 20, 9, '#d8a07a'); disc(c, 146, 270, 14, 7, '#c88a6a');
      nib(c, '#c86a7a', 4); c.beginPath(); c.moveTo(90, 284); c.quadraticCurveTo(104, 272, 118, 286); c.quadraticCurveTo(130, 296, 144, 286); c.stroke();
      jelly(c, 70, 140, 2, 0); jelly(c, 150, 110, 1.4, 0.4);
      tag(c, 'soft bodies, no shells', 110, 82);
    } else if (id === 'longest') {
      backdrop(c, 18, 54, 184, 248, '#e8e4dc', '#d8d2c4');
      /* the four eons to scale, oldest on the left: 536, 1531, 1961, 539 million years */
      var cols = ['#6a6a8a', '#b8a878', '#7ab8c8', '#7ab86a'], lens = [536, 1531, 1961, 539], x0 = 26, W = 168, xx = x0;
      for (i = 0; i < 4; i++) { var w = W * lens[i] / 4567; c.fillStyle = cols[i]; c.fillRect(xx, 150, w, 36); xx += w; }
      nib(c, '#3a3a40', 2); c.strokeRect(x0, 150, W, 36);
      var p0 = x0 + W * (536 + 1531) / 4567, p1 = p0 + W * 1961 / 4567;
      nib(c, '#5a4206', 3); c.beginPath(); c.moveTo(p0, 140); c.lineTo(p0, 130); c.lineTo(p1, 130); c.lineTo(p1, 140); c.stroke();
      tag(c, 'nearly 2 billion years', 110, 106);
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5a4206';
      c.fillText('then', 48, 204); c.fillText('now', 176, 204);
      tag(c, 'the longest stretch', 110, 282);
    } else if (id === 'visible') {
      backdrop(c, 18, 54, 184, 248, '#a8d8f0', '#e4f2f4');
      rect(c, '#7ab86a', 18, 226, 184, 76);
      c.fillStyle = '#6a4a2a'; c.fillRect(146, 160, 8, 70); c.fillStyle = '#3a8a4a'; circ(c, 150, 150, 26); circ(c, 134, 164, 16); circ(c, 166, 166, 16);
      fern(c, 40, 250, 1.4, '#2a7a3a'); fern(c, 70, 260, 1, '#3a8a4a');
      for (i = 0; i < 5; i++) { c.fillStyle = ['#e85a7a', '#f0d04a', '#ffffff', '#c86ae8', '#e85a7a'][i]; circ(c, 92 + i * 16, 268 - (i % 2) * 8, 4); }
      butterfly(c, 90, 120, 2, 0.6);
      nib(c, '#2a2a30', 2); c.beginPath(); c.moveTo(40, 100); c.quadraticCurveTo(46, 94, 52, 100); c.quadraticCurveTo(58, 94, 64, 100); c.stroke();
      tag(c, 'visible life', 110, 282);
    } else if (id === 'animals') {
      backdrop(c, 18, 54, 184, 248, '#4a9aba', '#2a6a8a');
      rect(c, '#d8c08a', 18, 246, 184, 56);
      shell(c, 60, 252, 1.6); starfish(c, 150, 256, 1.6, '#e8784a');
      c.fillStyle = '#c8a05a'; rr(c, 96, 220, 16, 30, 6); c.fillStyle = '#a8803a'; ell(c, 104, 222, 8, 3);
      fish(c, 70, 140, 2, '#f0b04a', 1); fish(c, 150, 184, 1.4, '#e8e4dc', -1);
      nib(c, '#3a8a5a', 3); c.beginPath(); c.moveTo(184, 250); c.quadraticCurveTo(176, 220, 186, 196); c.moveTo(30, 250); c.quadraticCurveTo(38, 222, 28, 204); c.stroke();
      tag(c, 'lots of animals appear', 110, 82);
    } else if (id === 'eras') {
      backdrop(c, 18, 54, 184, 248, '#a8d8f0', '#e4f2f4');
      var bands = [['#7ab86a', 'new life', 110], ['#c8a878', 'middle life', 170], ['#a88a6a', 'old life', 230]];
      for (i = 0; i < 3; i++) { rect(c, bands[i][0], 18, bands[i][2] - 30, 184, 60); }
      rect(c, '#8a6a4a', 18, 260, 184, 42);
      nib(c, 'rgba(60,40,20,0.4)', 2); sline(c, 18, 140, 202, 140); sline(c, 18, 200, 202, 200); sline(c, 18, 260, 202, 260);
      for (i = 0; i < 3; i++) tag(c, bands[i][1], 110, bands[i][2]);
      fern(c, 40, 254, 1, '#3a6a3a'); shell(c, 176, 244, 1);
      c.fillStyle = '#5a4a3a'; ell(c, 44, 176, 6, 3); ell(c, 180, 186, 6, 3); circ(c, 40, 172, 1.6); circ(c, 44, 171, 1.6); circ(c, 48, 172, 1.6);
      c.fillStyle = '#e8a040'; ell(c, 176, 114, 10, 6); circ(c, 186, 108, 5); c.beginPath(); c.moveTo(183, 104); c.lineTo(185, 99); c.lineTo(188, 104); c.closePath(); c.fill();
      tag(c, 'three eras', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#282232';
  var IX = { had: 238, arc: 284, pro: 330, pha: 376 }, IY = 86;
  var WX = { had: 222, arc: 310, pro: 222, pha: 310 }, WY = { had: 140, arc: 140, pro: 206, pha: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0, i;
    if (k === 'had') {
      /* a young sea, with the Moon slowly rising over it */
      backdrop(c, x, y, WW, WH, '#1a1e38', '#4a4a6a');
      stars(c, x, y, WW, 30, 8, 0.8);
      var my = y + 44 - ((lit ? tt : 6) % 12) / 12 * 30;
      c.fillStyle = '#f0ece6'; circ(c, x + 56, my, 9);
      rect(c, '#2a4a6a', x, y + 44, WW, 18);
      nib(c, 'rgba(200,220,240,0.6)', 1.4); c.beginPath(); for (var wx = x; wx <= x + WW; wx += 3) c.lineTo(wx, y + 52 + Math.sin(wx * 0.2 + tt * 2) * 1.5); c.stroke();
    } else if (k === 'arc') {
      /* layered mounds in shallow water, with little bubbles rising */
      backdrop(c, x, y, WW, WH, '#d8d0b8', '#e8e0c8');
      rect(c, '#6a9ab0', x, y + 20, WW, 30);
      rect(c, '#c8b48a', x, y + 50, WW, 12);
      dome(c, x + 22, y + 50, 16, 20, 5); dome(c, x + 58, y + 50, 20, 26, 6);
      c.fillStyle = 'rgba(255,255,255,0.8)';
      for (i = 0; i < 4; i++) { var bf = ((tt * 0.6 + i * 0.25) % 1); circ(c, x + 20 + i * 14 + Math.sin(bf * 6 + i) * 2, y + 40 - bf * 22, 1.6); }
    } else if (k === 'pro') {
      /* a soft jelly-like living thing drifting in the sea */
      backdrop(c, x, y, WW, WH, '#3a7a9a', '#1a4a6a');
      rect(c, '#c8b48a', x, y + 52, WW, 10);
      disc(c, x + 18, y + 54, 9, 4, '#d8a07a');
      var sq = Math.sin(tt * 3), jy = y + 30 + Math.sin(tt * 0.8) * 6;
      jelly(c, x + 50, jy, 1.4, lit ? sq : 0);
    } else {
      /* green land: a tree, ferns and a butterfly crossing */
      backdrop(c, x, y, WW, WH, '#a8d8f0', '#e4f2f4');
      rect(c, '#7ab86a', x, y + 46, WW, 16);
      c.fillStyle = '#6a4a2a'; c.fillRect(x + 64, y + 26, 4, 22); c.fillStyle = '#3a8a4a'; circ(c, x + 66, y + 22, 12);
      fern(c, x + 12, y + 52, 0.7, '#2a7a3a');
      var bx = x + ((lit ? tt * 16 : 30) % (WW + 20)) - 10, by = y + 24 + Math.sin(tt * 2) * 5;
      butterfly(c, bx, by, 1.2, tt * 9);
    }
    c.restore();
  }
  var SAY = { had: 'the very first eon', arc: 'life begins', pro: 'oxygen arrives', pha: 'life we can see' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-eartheons', BG, 0.6, function (e2) {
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

  /* the key at the side: a little sign for each */
  function sign(c, k, x, y) {
    c.fillStyle = '#f6f0e0'; circ(c, x, y, 15);
    c.fillStyle = INK;
    if (k === 'had') { circ(c, x, y, 9); c.fillStyle = '#f6f0e0'; circ(c, x - 3, y - 3, 2.4); }
    else if (k === 'arc') { c.beginPath(); c.ellipse(x, y + 7, 11, 13, 0, Math.PI, TAU); c.closePath(); c.fill(); c.fillStyle = '#f6f0e0'; c.fillRect(x - 11, y - 1, 22, 2); c.fillRect(x - 11, y + 3, 22, 1.6); }
    else if (k === 'pro') { c.beginPath(); c.arc(x - 4, y + 3, 6, 0, TAU); c.fill(); c.beginPath(); c.arc(x + 5, y - 5, 4, 0, TAU); c.fill(); }
    else { c.beginPath(); c.moveTo(x - 8, y + 9); c.quadraticCurveTo(x - 10, y - 8, x + 9, y - 10); c.quadraticCurveTo(x + 8, y + 6, x - 8, y + 9); c.closePath(); c.fill(); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which eon is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.EarthEons = GG.dr.kit('eartheons', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'eartheons', pre: 'qj', per: PER_DAY, order: order, qs: QS, facts: GG.EARTHEONS_FACTS, next: 'nextCard',
    intro: 'Here are the four eons of Earth\u2019s history.',
    q: 'Which eon is it?',
    run: 'Off to find out\u2026', more: 'And a question about the eons:',
    at: 'the deep time board'
  });
  GG.tableBase(SET, { label: ['DEEP TIME', 'deep time board'], prompt: ['Tap to look at the four eons of Earth\u2019s history', 'Tap to look at today\u2019s deep time cards'], spot: [291, 1180, 300, 14, true, 2], key: 'eartheons', pre: 'qj', hint: 'Near here there is a deep time board. Is each card about the Hadean, Archaean, Proterozoic or Phanerozoic?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with layers of rock on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#282232'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#ffd84a'; c.fillRect(-14, -46, 28, 6);
      c.fillStyle = '#d8b84a'; c.fillRect(-14, -38, 28, 6);
      c.fillStyle = '#b8983a'; c.fillRect(-14, -30, 28, 6);
      c.fillStyle = '#8a7030'; c.fillRect(-14, -22, 28, 3);
    }], draw: ['qj-stage', GG.dr.scene(SET, 'screen-eartheons', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
