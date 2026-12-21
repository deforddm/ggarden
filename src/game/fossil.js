/* Guin's Garden - v1.125: Fossils

   A table with a stone slab and a soft brush, far to the north of the
   house in the Spruce Taiga, beside the skeleton table. Each
   day three fossils come up, one at a time, from two kinds of puzzle. In
   most, she looks at a fossil, an ammonite, a belemnite, a trilobite, a
   fossil sea urchin, a sea lily, a shark tooth, a fern or a Devil's
   toenail, and says which living thing today it is related to; the brush
   sweeps the dust away and the living relative appears beside it. In the
   others, a dinosaur footprint, fossil burrows, a dinosaur bone or an
   insect in amber, she says whether it is part of the living thing's body
   or a sign it left behind.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "How fossils are formed": a fossil
     is "the remains or imprint of living things, sometimes preserved in
     rock"; fossils tell us about things that lived over 10,000 years ago;
     fossils can form from plants and animals; not every living thing that
     dies becomes a fossil; some fossils are imprints of bones, feathers,
     shells or leaves; misconception: only dinosaurs make fossils.
   - Oak, "More about fossil formation": some fossils form when tree resin
     hardens into amber, trapping living things inside; resin is a sticky
     substance some trees make; palaeontology is the study of fossils;
     very few living things that die become fossils; soft animals such as
     worms and jellyfish rarely fossilise.
   - Oak, "Mary Anning": a palaeontologist is a scientist who studies
     fossils; Mary Anning was one of the greatest fossil hunters ever; the
     Natural History Museum in London shows several of her finds; there are
     lots of fossils still to be found.
   - Natural History Museum, "How are fossils formed?": the soft parts rot
     away; mud, sand or silt buries the body, often leaving only bones and
     teeth; more sediment squashes the layers into sedimentary rock; water
     seeps into the bones and teeth and leaves minerals behind, turning them
     to stone, which can take thousands or millions of years; fossilised
     shells are body fossils; trace fossils are signs an animal left, such
     as footprints and prints of skin or feathers.
   - Natural History Museum, "What is an ammonite?": ammonites were shelled
     sea animals (molluscs), thought to be most closely related to squids,
     octopuses and cuttlefish; most died out 66 million years ago, along
     with the dinosaurs other than birds; most shells coiled into a flat
     spiral.
   - British Geological Survey, "Fossils": fossils are typically found in
     sedimentary rocks; trace fossils are evidence left in sediment, such as
     footprints, burrows and plant roots; plant leaves and ferns are good
     examples of fossils made by compression, the weight of the sediment
     leaving a dark imprint.
   - BGS, "Trilobites": sea animals related to today's crustaceans, spiders
     and insects; most had compound eyes; extinct about 250 million years
     ago.
   - BGS, "Echinoids": the living ones are sea urchins; the hard shell, the
     test, supported and protected the soft body; the spines usually came
     off and became fossils on their own.
   - American Museum of Natural History, "Crinoids": also called sea lilies;
     they look like plants but are animals, in the same group as sea stars
     and sea urchins.
   - BBC Countryfile, "Common UK fossils": belemnites were squid-like
     animals with a pointed shell inside, called a guard; sharks have been
     around for more than 400 million years, their cartilage skeletons
     rarely fossilise, and their teeth are among the most common fossils;
     Gryphaea, an extinct Jurassic oyster, has shells known as Devil's
     toenails.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of seven questions answered (one a day, after the three).
   Saved: Save.data.fossil = { days, right (days with all three right),
   best, day, got (that day's answers: fossil id -> a living thing's id, or
   'body' or 'trace'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the skeleton table */
  var WAIT = 1605;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var LIVING = {
    octopus: 'An octopus', squid: 'A squid', crab: 'A crab', urchin: 'A sea urchin',
    star: 'A starfish', shark: 'A shark', fern: 'A fern', oyster: 'An oyster'
  };
  var KINDS = [
    { id: 'body', name: 'Part of its body' },
    { id: 'trace', name: 'A sign it left' }
  ];
  var PUZZLES = [
    { id: 'ammonite', kind: 'kin', name: 'An ammonite', ans: 'octopus', opts: ['crab', 'octopus', 'star'],
      ask: 'An ammonite: a coiled shell, with ridges all the way round. Which animal living today is it related to?',
      says: 'An octopus! Ammonites were sea animals with a coiled shell, related to squids, octopuses and cuttlefish. Most of them died out 66 million years ago, along with most of the dinosaurs.' },
    { id: 'belemnite', kind: 'kin', name: 'A belemnite', ans: 'squid', opts: ['oyster', 'urchin', 'squid'],
      ask: 'A belemnite: smooth and pointed, like a bullet. Which animal living today is it related to?',
      says: 'A squid! Belemnites were squid-like animals. Unlike squid today, they had a pointed shell inside their body, called a guard, and that is the part we find.' },
    { id: 'trilobite', kind: 'kin', name: 'A trilobite', ans: 'crab', opts: ['crab', 'shark', 'oyster'],
      ask: 'A trilobite: an oval body in lots of segments, with a head and eyes. Which animal living today is it related to?',
      says: 'A crab! Trilobites were sea animals with a hard outside, related to crabs, spiders and insects. Most had eyes with lots of lenses. They died out about 250 million years ago.' },
    { id: 'urchin', kind: 'kin', name: 'A fossil sea urchin', ans: 'urchin', opts: ['squid', 'crab', 'urchin'],
      ask: 'A round, domed shell with a pattern like a flower on top. Which animal living today is it related to?',
      says: 'A sea urchin! Its hard shell, called a test, protected its soft body. It had spines too, but they usually came off and became fossils on their own.' },
    { id: 'lily', kind: 'kin', name: 'A sea lily', ans: 'star', opts: ['fern', 'star', 'octopus'],
      ask: 'A sea lily: a long stalk, with feathery arms at the top like a flower. Which living thing today is it related to?',
      says: 'A starfish! It looks like a flower, which is why it is called a sea lily, but it is an animal, a crinoid, in the same group as starfish and sea urchins.' },
    { id: 'tooth', kind: 'kin', name: 'A shark tooth', ans: 'shark', opts: ['shark', 'oyster', 'crab'],
      ask: 'A shiny, pointed tooth, with jagged edges. Which animal living today is it related to?',
      says: 'A shark! Sharks have been around for more than 400 million years. Their soft skeletons hardly ever become fossils, but their teeth are one of the most common fossils of all.' },
    { id: 'fern', kind: 'kin', name: 'A fern', ans: 'fern', opts: ['star', 'octopus', 'fern'],
      ask: 'A dark print in the rock, with a stem and lots of little leaves. Which living thing today is it related to?',
      says: 'A fern! Plants make fossils too. The weight of the mud pressed this fern flat and left a dark print of its leaves in the rock.' },
    { id: 'toenail', kind: 'kin', name: 'A Devil\u2019s toenail', ans: 'oyster', opts: ['shark', 'oyster', 'squid'],
      ask: 'A thick, curled shell that people call a Devil\u2019s toenail. Which animal living today is it related to?',
      says: 'An oyster! It is a Gryphaea, an oyster from the Jurassic. Its curled shells are known as Devil\u2019s toenails.' },
    { id: 'print', kind: 'how', name: 'A dinosaur footprint', ans: 'trace',
      ask: 'A dinosaur footprint, with three toes, pressed into the rock. Is it part of the dinosaur\u2019s body, or a sign it left behind?',
      says: 'A sign it left! A footprint is a trace fossil. Dinosaur trace fossils include footprints, and prints of their skin or feathers.' },
    { id: 'burrow', kind: 'how', name: 'Fossil burrows', ans: 'trace',
      ask: 'Wiggly tunnels in the rock, where an animal dug through the mud. Are they part of its body, or a sign it left behind?',
      says: 'A sign it left! Burrows are trace fossils, like footprints and the marks of plant roots.' },
    { id: 'bone', kind: 'how', name: 'A dinosaur bone', ans: 'body',
      ask: 'A big dinosaur bone, turned to stone. Is it part of the dinosaur\u2019s body, or a sign it left behind?',
      says: 'Part of its body! Bones and teeth are the parts that most often become fossils. Water seeped into the bone and left minerals behind, turning it to stone.' },
    { id: 'amber', kind: 'how', name: 'An insect in amber', ans: 'body',
      ask: 'A little insect inside a lump of golden amber. Is it part of the insect\u2019s body, or a sign it left behind?',
      says: 'Part of its body! The insect was trapped in sticky resin from a tree, and the resin hardened into amber, with the insect still inside.' }
  ];
  /* the brush shows the answer for this long, then the picture holds */
  var RUN = 3.0, HOLD = 2.4;

  var QS = [
    { id: 'old', q: 'Fossils are the remains of living things from how long ago?',
      opts: ['Over 10,000 years ago', 'Last year', 'Only about 100 years ago'], right: 0,
      why: 'Fossils are the remains or prints of living things from over 10,000 years ago, often kept in rock.' },
    { id: 'every', q: 'Does every living thing that dies become a fossil?',
      opts: ['No, very few do', 'Yes, every one', 'Only the dinosaurs did'], right: 0,
      why: 'Very few living things become fossils. Soft ones, like worms and jellyfish, hardly ever do.' },
    { id: 'parts', q: 'Which parts of an animal most often become fossils?',
      opts: ['Bones, teeth and shells', 'Soft skin, muscles and eyes', 'Fur and feathers'], right: 0,
      why: 'The soft parts rot away, so the hard parts, like bones, teeth and shells, are the ones that most often become fossils.' },
    { id: 'cover', q: 'What has to cover a dead animal before it can become a fossil?',
      opts: ['Mud, sand or silt', 'Snow', 'Fallen leaves'], right: 0,
      why: 'Mud, sand or silt buries it, and more and more layers press down until they become rock.' },
    { id: 'rock', q: 'Which kind of rock are fossils usually found in?',
      opts: ['Sedimentary rock', 'Igneous rock', 'Any kind of rock at all'], right: 0,
      why: 'Fossils are usually found in sedimentary rock, made from layers of mud and sand pressed together.' },
    { id: 'amber', q: 'What is amber?',
      opts: ['Hardened tree resin', 'Frozen water', 'Very old honey from wild bees'], right: 0,
      why: 'Amber is tree resin, a sticky stuff some trees make, that has hardened. Sometimes a little living thing was trapped inside.' },
    { id: 'who', q: 'What do we call a scientist who studies fossils?',
      opts: ['A palaeontologist', 'An astronaut', 'A meteorologist'], right: 0,
      why: 'A palaeontologist. Mary Anning was one of the greatest fossil hunters ever, and the Natural History Museum in London shows some of her finds.' }
  ];

  GG.FOSSIL_FACTS = [
    'A fossil is the remains or print of a living thing from over 10,000 years ago, often kept in rock. Plants make fossils as well as animals, not just dinosaurs.',
    'Very few living things become fossils. The soft parts rot away, mud, sand or silt buries what is left, and over thousands or millions of years the bones, teeth or shells turn to stone.',
    'Fossils are usually found in sedimentary rock, made from layers of mud and sand pressed together.',
    'A trace fossil is a sign a living thing left behind, like a footprint, a burrow or the marks of roots.',
    'Ammonites were sea animals with coiled shells, related to squids and octopuses. Most died out 66 million years ago, along with most of the dinosaurs.',
    'Trilobites were sea animals with a hard outside, related to crabs, spiders and insects.',
    'A sea lily looks like a flower, but it is an animal, in the same group as starfish and sea urchins.',
    'Amber is hardened tree resin. Sometimes an insect was trapped inside it, long ago.',
    'A palaeontologist is a scientist who studies fossils. Mary Anning was one of the greatest fossil hunters ever.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function puzzleOf(id) { for (var i = 0; i < PUZZLES.length; i++) if (PUZZLES[i].id === id) return PUZZLES[i]; return null; }
  function choicesOf(P) {
    if (P.kind === 'how') return KINDS.map(function (k) { return { id: k.id, label: k.name, cls: 'half' }; });
    return P.opts.map(function (id) { return { id: id, label: LIVING[id] }; });
  }
  function nameOf(P, id) {
    if (P.kind === 'kin') return LIVING[id] || '';
    for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i].name;
    return '';
  }
  /* today's three, in the day's own order: at least one of each kind */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('fossil-order', PUZZLES.length) : PUZZLES.map(function (x, i) { return i; }), out = [], skip = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var P = PUZZLES[o[i]];
      var hows = out.filter(function (U) { return U.kind === 'how'; }).length, kins = out.length - hows;
      /* one footprint-or-bone puzzle a day, and two of the others */
      if ((P.kind === 'how' && hows >= 1) || (P.kind === 'kin' && kins >= PER_DAY - 1)) { skip.push(P); continue; }
      out.push(P);
    }
    for (i = 0; out.length < PER_DAY && i < skip.length; i++) out.push(skip[i]);
    return out;
  }
  function label(c, s, x, y, col, mw) {
    c.fillStyle = col || '#3a3020'; c.font = '700 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(s, x, y, mw || 200);
  }

  /* the slab of stone, with the same speckles every time */
  function drawSlab(c) {
    c.fillStyle = '#8a9a6a'; c.fillRect(0, 0, CW, CH);
    c.fillStyle = '#7a6a4a'; c.fillRect(0, 344, CW, CH - 344);
    c.fillStyle = '#5a4a32';
    c.beginPath(); c.moveTo(56, 52); c.lineTo(548, 46); c.lineTo(556, 336); c.lineTo(48, 342); c.closePath(); c.fill();
    c.fillStyle = '#c8b894';
    c.beginPath(); c.moveTo(60, 44); c.lineTo(544, 40); c.lineTo(550, 328); c.lineTo(52, 334); c.closePath(); c.fill();
    var s = 7;
    for (var i = 0; i < 90; i++) {
      s = (s * 9301 + 49297) % 233280;
      var u = s / 233280; s = (s * 9301 + 49297) % 233280;
      var w = s / 233280;
      c.fillStyle = i % 3 ? 'rgba(120,100,70,0.22)' : 'rgba(255,250,230,0.35)';
      ell(c, 70 + u * 460, 56 + w * 264, 2 + (i % 4), 1.5 + (i % 3));
    }
    /* layers in the stone */
    c.strokeStyle = 'rgba(140,118,84,0.35)'; c.lineWidth = 2;
    for (var k = 0; k < 4; k++) { c.beginPath(); c.moveTo(56, 110 + k * 62); c.bezierCurveTo(200, 100 + k * 62, 380, 124 + k * 62, 548, 106 + k * 62); c.stroke(); }
  }

  /* each fossil, centred on (x, y) */
  function drawFossil(c, id, x, y) {
    var i, a, r, dark = '#6a5638', mid = '#a08a62', pale = '#e2d4b0';
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (id === 'ammonite') {
      c.fillStyle = mid; ell(c, x, y, 74, 74);
      c.strokeStyle = dark; c.lineWidth = 4;
      c.beginPath();
      for (i = 0; i <= 180; i++) { a = i / 180 * 3 * TAU; r = 6 + 66 * a / (3 * TAU); if (i) c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); else c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
      c.stroke();
      c.lineWidth = 2;
      for (a = TAU + 0.3; a < 3 * TAU; a += 0.32) {
        var r1 = 6 + 66 * (a - TAU) / (3 * TAU), r2 = 6 + 66 * a / (3 * TAU);
        c.beginPath(); c.moveTo(x + Math.cos(a) * (r1 + 2), y + Math.sin(a) * (r1 + 2)); c.lineTo(x + Math.cos(a) * (r2 - 2), y + Math.sin(a) * (r2 - 2)); c.stroke();
      }
      c.strokeStyle = pale; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 66, Math.PI * 1.1, Math.PI * 1.5); c.stroke();
    } else if (id === 'belemnite') {
      c.save(); c.translate(x, y); c.rotate(-0.28);
      c.fillStyle = '#a8703a';
      c.beginPath(); c.moveTo(-100, -16); c.lineTo(30, -16); c.quadraticCurveTo(96, -12, 112, 0); c.quadraticCurveTo(96, 12, 30, 16); c.lineTo(-100, 16); c.quadraticCurveTo(-108, 0, -100, -16); c.fill();
      c.fillStyle = 'rgba(255,220,160,0.45)'; c.fillRect(-94, -10, 120, 5);
      c.strokeStyle = 'rgba(90,50,20,0.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-100, 4); c.lineTo(60, 4); c.stroke();
      c.restore();
    } else if (id === 'trilobite') {
      c.fillStyle = mid; ell(c, x, y + 6, 54, 84);
      c.fillStyle = '#8a7450';
      c.beginPath(); c.moveTo(x - 60, y - 40); c.quadraticCurveTo(x, y - 110, x + 60, y - 40); c.quadraticCurveTo(x, y - 52, x - 60, y - 40); c.fill();
      c.strokeStyle = dark; c.lineWidth = 2.5;
      for (i = 0; i < 9; i++) { var sy = y - 34 + i * 9.5, hw = 52 - Math.abs(i - 3) * 2.5; c.beginPath(); c.moveTo(x - hw, sy); c.quadraticCurveTo(x, sy + 4, x + hw, sy); c.stroke(); }
      c.beginPath(); c.moveTo(x - 15, y - 66); c.lineTo(x - 12, y + 74); c.moveTo(x + 15, y - 66); c.lineTo(x + 12, y + 74); c.stroke();
      c.fillStyle = '#8a7450'; ell(c, x, y + 66, 32, 18);
      c.fillStyle = dark; ell(c, x - 30, y - 60, 7, 5, -0.4); ell(c, x + 30, y - 60, 7, 5, 0.4);
    } else if (id === 'urchin') {
      c.fillStyle = '#d4c094'; ell(c, x, y, 70, 66);
      c.strokeStyle = dark; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y, 70, 66, 0, 0, TAU); c.stroke();
      for (i = 0; i < 5; i++) {
        a = -Math.PI / 2 + i * TAU / 5;
        c.fillStyle = 'rgba(140,112,72,0.55)'; ell(c, x + Math.cos(a) * 30, y + Math.sin(a) * 30, 28, 8, a);
        c.fillStyle = dark;
        for (var d = 10; d < 58; d += 7) { ell(c, x + Math.cos(a) * d + Math.cos(a + 1.57) * 4, y + Math.sin(a) * d + Math.sin(a + 1.57) * 4, 1.6, 1.6); ell(c, x + Math.cos(a) * d - Math.cos(a + 1.57) * 4, y + Math.sin(a) * d - Math.sin(a + 1.57) * 4, 1.6, 1.6); }
      }
      c.fillStyle = dark; ell(c, x, y, 6, 6);
    } else if (id === 'lily') {
      for (i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#8a7450' : '#a08a62'; c.fillRect(x - 8, y + 4 + i * 7, 16, 6); }
      c.fillStyle = '#8a7450';
      c.beginPath(); c.moveTo(x - 20, y - 30); c.lineTo(x + 20, y - 30); c.lineTo(x + 10, y + 6); c.lineTo(x - 10, y + 6); c.closePath(); c.fill();
      c.strokeStyle = dark; c.lineWidth = 4;
      for (i = 0; i < 7; i++) {
        var ex = x - 66 + i * 22, ey = y - 110 + Math.abs(i - 3) * 12;
        c.beginPath(); c.moveTo(x - 12 + i * 4, y - 30); c.quadraticCurveTo((x + ex) / 2, y - 70, ex, ey); c.stroke();
        c.lineWidth = 1.5;
        for (var tk = 0.3; tk < 1; tk += 0.14) {
          var px = x - 12 + i * 4 + (ex - (x - 12 + i * 4)) * tk, py = y - 30 + (ey - y + 30) * tk;
          c.beginPath(); c.moveTo(px - 5, py + 3); c.lineTo(px + 5, py - 3); c.stroke();
        }
        c.lineWidth = 4;
      }
    } else if (id === 'tooth') {
      c.fillStyle = '#7a5a3a';
      c.beginPath(); c.moveTo(x - 56, y + 36); c.quadraticCurveTo(x, y + 20, x + 56, y + 36); c.quadraticCurveTo(x + 40, y + 70, x, y + 62); c.quadraticCurveTo(x - 40, y + 70, x - 56, y + 36); c.fill();
      c.fillStyle = '#4a4c56';
      c.beginPath(); c.moveTo(x, y - 90);
      for (i = 1; i <= 10; i++) c.lineTo(x + i * 5 + (i % 2 ? 3 : 0), y - 90 + i * 12.6);
      c.quadraticCurveTo(x, y + 24, x - 50, y + 36);
      for (i = 9; i >= 0; i--) c.lineTo(x - i * 5 - (i % 2 ? 3 : 0), y - 90 + i * 12.6);
      c.fill();
      c.fillStyle = 'rgba(200,210,230,0.45)'; c.beginPath(); c.moveTo(x - 4, y - 70); c.lineTo(x - 18, y + 14); c.lineTo(x - 8, y + 14); c.closePath(); c.fill();
    } else if (id === 'fern') {
      drawFern(c, x, y, 1, 'rgba(58,46,30,0.85)');
    } else if (id === 'toenail') {
      c.fillStyle = '#9a8a70';
      c.beginPath(); c.moveTo(x - 46, y + 70); c.bezierCurveTo(x - 80, y - 10, x - 40, y - 96, x + 24, y - 86);
      c.bezierCurveTo(x + 64, y - 80, x + 64, y - 44, x + 34, y - 46);
      c.bezierCurveTo(x + 2, y - 48, x - 10, y - 10, x + 30, y + 40);
      c.quadraticCurveTo(x + 20, y + 78, x - 46, y + 70); c.fill();
      c.strokeStyle = dark; c.lineWidth = 2;
      for (i = 1; i < 5; i++) { c.beginPath(); c.moveTo(x - 46 + i * 6, y + 64 - i * 4); c.bezierCurveTo(x - 70 + i * 10, y - 6, x - 30 + i * 6, y - 80 + i * 8, x + 20, y - 76 + i * 8); c.stroke(); }
      c.fillStyle = pale; ell(c, x + 30, y - 66, 14, 8, 0.3);
    } else if (id === 'print') {
      c.fillStyle = '#9a8460'; ell(c, x, y + 34, 40, 36);
      ell(c, x - 40, y - 30, 16, 46, -0.5); ell(c, x, y - 50, 17, 52); ell(c, x + 40, y - 30, 16, 46, 0.5);
      c.fillStyle = '#7a6444'; ell(c, x, y + 38, 30, 26);
      ell(c, x - 40, y - 28, 10, 36, -0.5); ell(c, x, y - 48, 11, 42); ell(c, x + 40, y - 28, 10, 36, 0.5);
      c.fillStyle = '#5a4630';
      c.beginPath(); c.moveTo(x - 66, y - 66); c.lineTo(x - 58, y - 74); c.lineTo(x - 56, y - 62); c.fill();
      c.beginPath(); c.moveTo(x - 6, y - 100); c.lineTo(x, y - 112); c.lineTo(x + 6, y - 100); c.fill();
      c.beginPath(); c.moveTo(x + 66, y - 66); c.lineTo(x + 58, y - 74); c.lineTo(x + 56, y - 62); c.fill();
    } else if (id === 'burrow') {
      var paths = [[[-170, -60], [-80, -100], [0, -40], [90, -80], [170, -30]], [[-150, 40], [-60, 0], [20, 60], [110, 20], [180, 70]], [[-60, -110], [-40, -30], [-80, 40], [-50, 110]]];
      paths.forEach(function (pp) {
        c.strokeStyle = '#8a744e'; c.lineWidth = 16;
        c.beginPath(); c.moveTo(x + pp[0][0], y + pp[0][1]);
        for (var j = 1; j < pp.length; j++) { var m = pp[j - 1]; c.quadraticCurveTo(x + m[0], y + m[1], x + (m[0] + pp[j][0]) / 2, y + (m[1] + pp[j][1]) / 2); }
        c.lineTo(x + pp[pp.length - 1][0], y + pp[pp.length - 1][1]); c.stroke();
        c.strokeStyle = 'rgba(230,214,176,0.6)'; c.lineWidth = 4; c.stroke();
      });
    } else if (id === 'bone') {
      c.save(); c.translate(x, y); c.rotate(-0.18);
      c.fillStyle = '#ddcca2'; c.strokeStyle = dark; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-96, -12); c.lineTo(96, -12); c.lineTo(96, 12); c.lineTo(-96, 12); c.closePath(); c.fill();
      [[-110, -18], [-110, 18], [110, -18], [110, 18]].forEach(function (p) { ell(c, p[0], p[1], 24, 22); });
      c.fillRect(-100, -12, 200, 24);
      c.fillStyle = 'rgba(120,96,60,0.4)';
      for (i = 0; i < 12; i++) ell(c, -84 + i * 15, (i % 3 - 1) * 5, 2, 1.5);
      c.restore();
    } else if (id === 'amber') {
      c.fillStyle = 'rgba(214,128,26,0.92)';
      c.beginPath(); c.moveTo(x - 84, y - 10); c.bezierCurveTo(x - 80, y - 76, x + 40, y - 84, x + 82, y - 30);
      c.bezierCurveTo(x + 104, y + 20, x + 50, y + 76, x - 10, y + 70); c.bezierCurveTo(x - 70, y + 64, x - 88, y + 40, x - 84, y - 10); c.fill();
      c.fillStyle = 'rgba(255,214,120,0.5)'; ell(c, x - 36, y - 40, 30, 10, -0.3);
      /* the insect, a little fly */
      c.strokeStyle = 'rgba(40,24,10,0.85)'; c.lineWidth = 2;
      for (i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(x + i * 8, y + 4); c.lineTo(x + i * 14 - 6, y + 26); c.moveTo(x + i * 8, y + 4); c.lineTo(x + i * 14 + 6, y - 16); c.stroke(); }
      c.fillStyle = 'rgba(255,240,210,0.55)'; ell(c, x - 18, y - 16, 20, 9, 0.6); ell(c, x + 18, y - 16, 20, 9, -0.6);
      c.fillStyle = 'rgba(40,24,10,0.9)'; ell(c, x, y + 4, 9, 18); ell(c, x, y - 18, 7, 6);
    }
  }
  function drawFern(c, x, y, s, col) {
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 3 * s;
    c.beginPath(); c.moveTo(x - 10 * s, y + 110 * s); c.quadraticCurveTo(x - 4 * s, y, x + 10 * s, y - 106 * s); c.stroke();
    for (var i = 0; i < 15; i++) {
      var t = i / 15, sx = x - 10 * s + 20 * s * t * t, sy = y + 100 * s - 200 * s * t, L = (46 - 30 * t) * s;
      ell(c, sx - L * 0.55, sy - 4 * s, L * 0.55, 6 * s, 0.35);
      ell(c, sx + L * 0.55, sy - 4 * s, L * 0.55, 6 * s, -0.35);
    }
  }
  /* the living relative, faded in by a */
  function drawLiving(c, id, x, y, a) {
    var i;
    c.save(); c.globalAlpha = clamp(a, 0, 1); c.lineCap = 'round'; c.lineJoin = 'round';
    if (id === 'octopus') {
      c.strokeStyle = '#b8485e'; c.lineWidth = 8;
      for (i = 0; i < 8; i++) { var sx = x - 30 + i * 8.5; c.beginPath(); c.moveTo(sx, y); c.bezierCurveTo(sx - 10, y + 30, sx + 14, y + 50, x - 74 + i * 21, y + 80); c.stroke(); }
      c.fillStyle = '#c8506a'; ell(c, x, y - 30, 36, 44);
      c.fillStyle = '#fff'; ell(c, x - 13, y - 22, 7, 8); ell(c, x + 13, y - 22, 7, 8);
      c.fillStyle = '#222'; ell(c, x - 13, y - 20, 3, 4); ell(c, x + 13, y - 20, 3, 4);
    } else if (id === 'squid') {
      c.strokeStyle = '#d88888'; c.lineWidth = 4;
      for (i = 0; i < 8; i++) { c.beginPath(); c.moveTo(x - 12 + i * 3.5, y + 22); c.quadraticCurveTo(x - 20 + i * 6, y + 56, x - 26 + i * 7.5, y + 90); c.stroke(); }
      c.fillStyle = '#e8a0a0';
      c.beginPath(); c.moveTo(x, y - 96); c.quadraticCurveTo(x + 30, y - 40, x + 20, y + 14); c.lineTo(x - 20, y + 14); c.quadraticCurveTo(x - 30, y - 40, x, y - 96); c.fill();
      c.beginPath(); c.moveTo(x, y - 96); c.lineTo(x + 30, y - 60); c.lineTo(x + 14, y - 48); c.moveTo(x, y - 96); c.lineTo(x - 30, y - 60); c.lineTo(x - 14, y - 48); c.fill();
      ell(c, x, y + 20, 16, 12);
      c.fillStyle = '#222'; ell(c, x - 9, y + 18, 3, 3); ell(c, x + 9, y + 18, 3, 3);
    } else if (id === 'crab') {
      c.strokeStyle = '#c04a1a'; c.lineWidth = 6;
      for (i = 0; i < 4; i++) {
        c.beginPath(); c.moveTo(x - 30, y + 4 + i * 6); c.lineTo(x - 64, y + 10 + i * 12); c.lineTo(x - 76, y + 34 + i * 10); c.stroke();
        c.beginPath(); c.moveTo(x + 30, y + 4 + i * 6); c.lineTo(x + 64, y + 10 + i * 12); c.lineTo(x + 76, y + 34 + i * 10); c.stroke();
      }
      c.beginPath(); c.moveTo(x - 30, y - 10); c.lineTo(x - 52, y - 40); c.moveTo(x + 30, y - 10); c.lineTo(x + 52, y - 40); c.stroke();
      c.fillStyle = '#e0602a'; ell(c, x, y, 48, 32);
      ell(c, x - 58, y - 52, 16, 12, -0.6); ell(c, x + 58, y - 52, 16, 12, 0.6);
      c.fillStyle = '#c04a1a'; c.beginPath(); c.moveTo(x - 70, y - 64); c.lineTo(x - 52, y - 72); c.lineTo(x - 60, y - 58); c.fill();
      c.beginPath(); c.moveTo(x + 70, y - 64); c.lineTo(x + 52, y - 72); c.lineTo(x + 60, y - 58); c.fill();
      c.fillStyle = '#222'; ell(c, x - 12, y - 30, 4, 4); ell(c, x + 12, y - 30, 4, 4);
    } else if (id === 'urchin') {
      c.strokeStyle = '#3a1e4a'; c.lineWidth = 3;
      for (i = 0; i < 36; i++) { var an = i / 36 * TAU; c.beginPath(); c.moveTo(x + Math.cos(an) * 30, y + Math.sin(an) * 28); c.lineTo(x + Math.cos(an) * 62, y + Math.sin(an) * 58); c.stroke(); }
      c.fillStyle = '#6a3a7a'; ell(c, x, y, 36, 33);
      c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, x - 10, y - 12, 12, 7);
    } else if (id === 'star') {
      c.fillStyle = '#f08030';
      c.beginPath();
      for (i = 0; i < 10; i++) { var as = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 26 : 66; if (i) c.lineTo(x + Math.cos(as) * rr, y + Math.sin(as) * rr); else c.moveTo(x + Math.cos(as) * rr, y + Math.sin(as) * rr); }
      c.closePath(); c.fill();
      c.fillStyle = '#ffd0a0';
      for (i = 0; i < 5; i++) { var ad = -Math.PI / 2 + i * TAU / 5; for (var dd = 14; dd < 56; dd += 10) ell(c, x + Math.cos(ad) * dd, y + Math.sin(ad) * dd, 2.4, 2.4); }
    } else if (id === 'shark') {
      c.fillStyle = '#7a8a9c';
      c.beginPath(); c.moveTo(x + 96, y); c.quadraticCurveTo(x + 40, y - 36, x - 60, y - 14); c.lineTo(x - 96, y - 44); c.lineTo(x - 84, y); c.lineTo(x - 100, y + 30); c.lineTo(x - 60, y + 10); c.quadraticCurveTo(x + 40, y + 26, x + 96, y); c.fill();
      c.beginPath(); c.moveTo(x + 4, y - 26); c.lineTo(x - 14, y - 66); c.lineTo(x - 26, y - 22); c.fill();
      c.beginPath(); c.moveTo(x + 20, y + 12); c.lineTo(x - 6, y + 46); c.lineTo(x - 6, y + 14); c.fill();
      c.fillStyle = '#dde4ea'; c.beginPath(); c.moveTo(x + 92, y + 2); c.quadraticCurveTo(x + 30, y + 22, x - 50, y + 10); c.quadraticCurveTo(x + 30, y + 10, x + 92, y + 2); c.fill();
      c.strokeStyle = '#4a5a6a'; c.lineWidth = 2;
      for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x + 46 - i * 6, y - 10); c.lineTo(x + 42 - i * 6, y + 6); c.stroke(); }
      c.fillStyle = '#222'; ell(c, x + 72, y - 6, 3, 3);
    } else if (id === 'fern') {
      drawFern(c, x, y, 0.8, '#3e8a3a');
    } else if (id === 'oyster') {
      c.fillStyle = '#8a8478'; ell(c, x, y, 62, 48, -0.2);
      c.strokeStyle = '#6a645a'; c.lineWidth = 2;
      for (i = 1; i < 5; i++) { c.beginPath(); c.ellipse(x, y, 62 - i * 11, 48 - i * 9, -0.2, Math.PI * 0.9, Math.PI * 2.1); c.stroke(); }
      c.fillStyle = '#eae4f0'; ell(c, x + 6, y + 4, 30, 20, -0.2);
      c.fillStyle = 'rgba(190,180,210,0.7)'; ell(c, x + 12, y + 6, 14, 9, -0.2);
    }
    c.restore();
  }
  /* a brush sweeping the dust off, at f (0 to 1) of the way across */
  function drawBrush(c, f) {
    var bx = 70 + f * 460, by = 270 - f * 160;
    c.save(); c.translate(bx, by); c.rotate(-0.6 + Math.sin(f * 30) * 0.15);
    c.fillStyle = '#8a5a2a'; c.fillRect(-6, -90, 12, 70);
    c.fillStyle = '#c0c0c0'; c.fillRect(-10, -24, 20, 10);
    c.fillStyle = '#e8d8a8'; c.beginPath(); c.moveTo(-12, -14); c.lineTo(12, -14); c.lineTo(16, 16); c.lineTo(-16, 16); c.closePath(); c.fill();
    c.restore();
    c.fillStyle = 'rgba(230,218,190,0.6)';
    for (var i = 0; i < 8; i++) ell(c, bx - 20 - i * 9, by + 20 + Math.sin(i * 2.1 + f * 20) * 10, 3, 2);
  }

  /* ------------------------------------------------------------------ */
  var FO = GG.Fossil = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, fossil: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PUZZLES: PUZZLES, LIVING: LIVING, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, choicesOf: choicesOf,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 52, 1180, 300, 4, true, 2); },
    labelOf: function () { return ['DIG', 'fossil table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the fossil table' : 'Tap to look at today\u2019s fossil table';
    },

    /* ---------- in the world ---------- */
    /* a table with a slab of stone, an ammonite in it and a brush, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#b8a888'; c.beginPath(); c.moveTo(-17, -15); c.lineTo(15, -16); c.lineTo(17, -27); c.lineTo(-14, -28); c.closePath(); c.fill();
        c.strokeStyle = '#6a5638'; c.lineWidth = 0.9;
        c.beginPath();
        for (var i = 0; i <= 40; i++) { var a = i / 40 * 2.6 * TAU, r = 0.6 + 4.4 * i / 40; if (i) c.lineTo(-3 + Math.cos(a) * r, -21.5 + Math.sin(a) * r * 0.9); else c.moveTo(-3 + Math.cos(a) * r, -21.5 + Math.sin(a) * r * 0.9); }
        c.stroke();
        c.fillStyle = '#8a5a2a'; c.fillRect(7, -26, 1.6, 8);
        c.fillStyle = '#e8d8a8'; c.fillRect(6.2, -19, 3.2, 3);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('fo-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* which fossil is on show: the one running, else the next, else the last one done */
      var P = v.run || (v.stage === 'guess' ? this.nextPuzzle() : null), t = -1;
      if (!P && v.last) P = puzzleOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, k = ease(f / 0.7);
      drawSlab(c);
      /* a living relative slides the fossil over to make room */
      var kin = P.kind === 'kin', fx = kin ? 300 - 110 * k : 300;
      drawFossil(c, P.id, fx, 194);
      if (t >= 0 && kin) {
        drawLiving(c, P.ans, 420, 180, (k - 0.3) / 0.6);
        if (k > 0.9) label(c, 'living relative: ' + LIVING[P.ans].replace(/^An? /, '').toLowerCase(), 420, 304, '#3a3020', 230);
      }
      if (t >= 0 && !kin && k > 0.9) label(c, P.ans === 'trace' ? 'a trace fossil: a sign it left' : 'a body fossil: part of its body', 300, 314, '#3a3020', 400);
      if (t >= 0 && f < 0.72) drawBrush(c, f / 0.72);
      if (t >= 0 && f >= 1) {
        var said = this.got()[P.id], ok = said === P.ans;
        c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(160, 362, 280, 30);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(nameOf(P, P.ans) + (ok ? '  \u2713' : '  \u2717'), 300, 378, 260);
      }
      /* the three fossils along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(tx - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, done ? tx - 10 : tx, 19, done ? 160 : 174);
        if (done) { var ok2 = G[o2.id] === o2.ans; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', tx + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.2)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(FO, {
    key: 'fossil', pre: 'fo', per: PER_DAY, order: order, qs: QS, facts: GG.FOSSIL_FACTS, next: 'nextPuzzle',
    right: function (P) { return P.ans; },
    choices: function (P) { return choicesOf(P); },
    ask: function (n, P) {
      return (n === 1 ? 'A fossil is the remains or print of a living thing from long ago, kept in rock. ' : '') +
        'Fossil ' + n + ' of 3: ' + P.ask;
    },
    run: 'The brush sweeps the dust away\u2026', more: 'And a question about fossils:',
    rest: 'Those were today\u2019s three fossils. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three fossils for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the fossil table: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(FO, { key: 'fossil', pre: 'fo', hint: 'Near here there is a table with a slab of stone and a brush. What do the fossils in it tell you?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
