/* Guin's Garden - v1.204: Camouflage, warning colours or mimicry?

   A board on a stand with a ladybird and a striped beetle pinned to it.
   Each day three cards come up, one at a time, out of twelve animals: a
   flounder on the sea floor, an octopus, a leaf insect, a shark, a poison
   dart frog, a skunk, a seven-spot ladybird, a coral snake, a hornet mimic
   hoverfly, a wasp beetle, an elephant hawk-moth caterpillar and a scarlet
   king snake. She says how each one uses its colours: to hide
   (camouflage), to warn (warning colours) or to look like a dangerous
   animal it is not (mimicry). Then the picture shows it: a hidden animal
   is ringed, a warning one flashes, and a copycat's dangerous twin
   appears beside it.
   Every fact was checked (December 2026):
   - National Geographic Education, "Camouflage": background matching is
     perhaps the most common camouflage; fish such as flounder almost
     exactly match their speckled seafloor; walking leaf insects, native
     to south-east Asia, look and act like their namesakes; many octopuses
     change the colour, pattern and opacity of their skin in response to a
     threat; countershading is camouflage with a darker top and a lighter
     underside, and sharks use it; the arctic fox is white in winter and
     brown in summer; warning coloration or aposematism makes predators
     aware of an animal's toxic or dangerous characteristics; the monarch
     butterfly, as larva and adult, and the deadly coral snake use it; the
     harmless scarlet king snake has the same black, yellow and red striped
     pattern as the coral snake.
   - American Museum of Natural History, "Warning: Aposematism Explained":
     monarchs make no attempt to hide; numerous nontoxic species have
     wing colours and patterns that look almost exactly like those of the
     toxic species, which is called mimicry; birds and lizards learn to
     avoid the bold warning colours.
   - Smithsonian's National Zoo, "Poison frogs": the bright colours are
     thought to work as a visual warning; aposematic colours are usually
     red, orange or yellow; poison frogs are about 20 to 40 mm long and
     live in wet, tropical forests in Central and South America.
   - US National Park Service, "Species Spotlight: Striped Skunk": the
     striking black and white is aposematism, a warning to predators; a
     skunk can spray a pursuer 10 to 15 feet away, and gives plenty of
     warning first: foot stomping, growling and fluffing up.
   - University of Colorado Boulder, "Ladybugs' bright colors advertise
     toxic chemical defenses": the bright colours and striking pattern of
     seven-spotted ladybirds warn of alkaloids the beetle makes itself;
     the orange to red of the wing covers comes from carotene.
   - The Wildlife Trusts: the hornet mimic hoverfly is an excellent mimic
     of the hornet but is harmless, with no sting, and its mimicry helps
     protect it from predators; at almost 2 cm long it is the UK's largest
     hoverfly; the wasp beetle is black with yellow bands and moves in a
     jerky, flight-like way, mimicking the common wasp and fooling
     predators into thinking it is a more harmful wasp; the wasp spider
     looks just like a common wasp, which keeps it safe, though it is not
     dangerous itself.
   - Woodland Trust, "Elephant hawk-moths": the caterpillars have two sets
     of eye spots just behind the head, and can partly pull in their head
     and puff out their body, making the eye spots stand out, so that they
     look like a snake.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.animalcolours = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,40,24,0.78)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3975;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'hide', name: 'Camouflage', short: 'Camouflage', secret: 'Blending in' },
    { id: 'warn', name: 'Warning colours', short: 'Warning', secret: 'Saying keep away' },
    { id: 'copy', name: 'Mimicry', short: 'Mimicry', secret: 'A harmless copy' }
  ];
  var CARDS = [
    { id: 'flounder', k: 'hide', name: 'Flounder', look: 'flounder', ask: 'A flat fish whose speckled colours almost exactly match the sea floor it lies on.',
      says: 'Camouflage! A flounder almost exactly matches its speckled sea floor, so it is very hard to spot.' },
    { id: 'octopus', k: 'hide', name: 'Octopus', look: 'octopus', ask: 'An octopus that changes the colour and pattern of its skin when danger comes near.',
      says: 'Camouflage! Many octopuses change the colour, pattern and see-through look of their skin to hide.' },
    { id: 'leaf', k: 'hide', name: 'Leaf insect', look: 'leaf', ask: 'An insect from south-east Asia that looks and acts just like a leaf.',
      says: 'Camouflage! A walking leaf insect looks and acts like a leaf, so it is lost among the plants.' },
    { id: 'shark', k: 'hide', name: 'Shark', look: 'shark', ask: 'A shark with a dark back and a pale belly.',
      says: 'Camouflage! Sharks use countershading: dark on top and pale underneath.' },
    { id: 'frog', k: 'warn', name: 'Poison dart frog', look: 'frog', ask: 'A tiny, poisonous rainforest frog, bright red, orange or yellow, sitting out in the open.',
      says: 'Warning colours! Scientists think a poison frog\u2019s bright colours warn predators to keep away.' },
    { id: 'skunk', k: 'warn', name: 'Striped skunk', look: 'skunk', ask: 'A bold black-and-white animal that stamps its feet and growls before it sprays.',
      says: 'Warning colours! A skunk\u2019s black and white is a danger sign. It can spray 3 to 4.5 metres.' },
    { id: 'ladybird', k: 'warn', name: 'Seven-spot ladybird', look: 'ladybird', ask: 'A bright red beetle that carries harmful chemicals it makes itself.',
      says: 'Warning colours! A seven-spot ladybird\u2019s bright colours warn of the harmful chemicals it carries.' },
    { id: 'coral', k: 'warn', name: 'Coral snake', look: 'coral', ask: 'A deadly snake with bold red, yellow and black bands.',
      says: 'Warning colours! The coral snake is deadly, and its bright bands tell predators it is dangerous.' },
    { id: 'hoverfly', k: 'copy', name: 'Hornet hoverfly', look: 'hoverfly', ask: 'A big black-and-yellow fly that looks like a hornet but has no sting at all.',
      says: 'Mimicry! The hornet mimic hoverfly is harmless, but looking like a hornet helps protect it.' },
    { id: 'beetle', k: 'copy', name: 'Wasp beetle', look: 'beetle', ask: 'A harmless black-and-yellow beetle that even moves in jerky dashes like a wasp.',
      says: 'Mimicry! The wasp beetle copies a common wasp\u2019s colours and moves, fooling predators.' },
    { id: 'caterpillar', k: 'copy', name: 'Elephant caterpillar', look: 'caterpillar', ask: 'A caterpillar that pulls in its head and puffs up its big eye spots.',
      says: 'Mimicry! An elephant hawk-moth caterpillar puffs up its eye spots so that it looks like a snake.' },
    { id: 'king', k: 'copy', name: 'Scarlet king snake', look: 'king', ask: 'A harmless snake with the same red, yellow and black bands as a deadly one.',
      says: 'Mimicry! The harmless scarlet king snake has the same bands as the deadly coral snake.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'camo', q: 'What is camouflage?',
      opts: ['Blending in with your surroundings', 'Bright colours that warn', 'Copying a dangerous animal'], right: 0,
      why: 'Camouflage hides an animal by making it look like its surroundings, like a flounder on the sea floor.' },
    { id: 'warn', q: 'What do warning colours tell a predator?',
      opts: ['Keep away, I am dangerous', 'Come closer, I am harmless', 'Nothing at all'], right: 0,
      why: 'Warning colours tell predators that an animal is poisonous or dangerous.' },
    { id: 'king', q: 'Which animal has the same bands as the deadly coral snake?',
      opts: ['The scarlet king snake', 'The skunk', 'The flounder'], right: 0,
      why: 'The harmless scarlet king snake has the same red, yellow and black bands as the deadly coral snake.' },
    { id: 'counter', q: 'What is countershading?',
      opts: ['Dark on top, pale underneath', 'Spots that glow', 'Stripes that warn'], right: 0,
      why: 'Countershading is camouflage with a dark back and a pale belly. Sharks use it.' },
    { id: 'hover', q: 'How does the hornet mimic hoverfly stay safe?',
      opts: ['It looks like a hornet', 'It has a big sting', 'It hides deep underground'], right: 0,
      why: 'The hornet mimic hoverfly has no sting, but looking like a hornet helps protect it from predators.' },
    { id: 'skunk', q: 'What does a skunk do before it sprays?',
      opts: ['Stamps its feet and growls', 'Turns bright green all over', 'Plays dead'], right: 0,
      why: 'A skunk gives plenty of warning first: it stamps its feet, growls and fluffs up.' },
    { id: 'frog', q: 'Where do poison dart frogs live?',
      opts: ['Central and South America', 'The deserts of Australia and Asia', 'The Arctic'], right: 0,
      why: 'Poison dart frogs live in wet, tropical forests in Central and South America.' },
    { id: 'cater', q: 'What does the elephant hawk-moth caterpillar look like when it puffs up?',
      opts: ['A snake', 'A leaf', 'A flower'], right: 0,
      why: 'It pulls in its head and puffs out its body, so its eye spots make it look like a snake.' }
  ];
  GG.ANIMAL_COLOUR_FACTS = [
    'Some animals use their colours to hide, some to warn and some to look like a more dangerous animal.',
    'Camouflage helps an animal hide by matching its surroundings. A flounder almost exactly matches its speckled sea floor.',
    'Many octopuses can change the colour, pattern and see-through look of their skin when they feel threatened.',
    'Countershading is camouflage with a dark back and a pale belly. Sharks use it.',
    'The arctic fox has a white coat in winter and a brown coat in summer.',
    'Warning colours, also called aposematism, tell predators that an animal is poisonous or dangerous.',
    'Poison dart frogs are only about 2 to 4 cm long. They live in wet, tropical forests in Central and South America.',
    'A skunk can spray a predator 3 to 4.5 metres (10 to 15 feet) away, but first it stamps, growls and fluffs up.',
    'A seven-spot ladybird\u2019s bright red-orange warns of harmful chemicals that it makes itself.',
    'Monarch butterflies, as caterpillars and as butterflies, wear warning colours and make no attempt to hide.',
    'Mimicry is when a harmless animal looks almost exactly like a poisonous or dangerous one.',
    'The wasp spider looks just like a common wasp, which keeps it safe, even though it is not dangerous itself.',
    'At almost 2 cm long, the hornet mimic hoverfly is the largest hoverfly in the UK. It has no sting.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('animalcolours', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var AX = 210, AY = 188;
  /* how far round each animal the ring goes when it is found */
  var BOX = { flounder: [92, 46], octopus: [70, 62], leaf: [56, 74], shark: [132, 44] };
  function grad(c, a, b) {
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, a); g.addColorStop(1, b);
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
  }
  /* speckles from a fixed list, so they never jump about */
  function speckle(c, x0, y0, w, h, cols, n, r, seed) {
    var s = seed || 7;
    for (var i = 0; i < n; i++) {
      s = (s * 16807) % 2147483647; var x = x0 + (s % 1000) / 1000 * w;
      s = (s * 16807) % 2147483647; var y = y0 + (s % 1000) / 1000 * h;
      c.fillStyle = cols[i % cols.length]; circ(c, x, y, r * (0.6 + (i % 3) * 0.3));
    }
  }
  var BACK = {
    sand: function (c) { grad(c, '#d8c49a', '#c4ae80'); speckle(c, L, TOP, R - L, BOT - TOP, ['#a89068', '#e8d8b0', '#8a7454'], 260, 2.6, 11); },
    reef: function (c) {
      grad(c, '#2a7aa8', '#1a4a6a');
      c.fillStyle = '#8a6a5a'; poly(c, [L, BOT, L, 230, 90, 200, 170, 214, 260, 196, 340, 220, R, 208, R, BOT]);
      speckle(c, L, 214, R - L, 120, ['#a8826a', '#6a4e40', '#b89a7a'], 120, 3, 5);
    },
    leaves: function (c) {
      grad(c, '#3a6a30', '#24481e');
      for (var i = 0; i < 9; i++) {
        var x = 30 + (i * 53) % 380, y = 60 + (i * 97) % 260, a = i * 1.3;
        c.save(); c.translate(x, y); c.rotate(a);
        c.fillStyle = i % 2 ? '#5a9a3a' : '#4a8a30'; ell(c, 0, 0, 34, 16);
        nib(c, 'rgba(30,60,20,0.6)', 1.5); sline(c, -30, 0, 30, 0);
        c.restore();
      }
    },
    sea: function (c) { grad(c, '#4aa0d0', '#0e2a4a'); },
    forest: function (c) {
      grad(c, '#2a5a2a', '#1a3a1a');
      c.fillStyle = '#3a7a2a'; ell(c, 210, 250, 170, 50);
      nib(c, '#2a6a20', 3); sline(c, 100, 250, 320, 252);
    },
    grass: function (c) {
      grad(c, '#8ac8e8', '#cfe8f0');
      c.fillStyle = '#6aa84a'; c.fillRect(L, 220, R - L, BOT - 220);
      nib(c, '#4a8a30', 2); for (var i = 0; i < 40; i++) { var x = 14 + i * 10; sline(c, x, 222, x + 3, 212); }
    },
    garden: function (c) {
      grad(c, '#bfe2f4', '#e8f4e0');
      nib(c, '#4a8a30', 4); sline(c, 330, BOT, 330, 150);
      c.fillStyle = '#f0c8e0'; for (var i = 0; i < 6; i++) { var a = i * TAU / 6; ell(c, 330 + Math.cos(a) * 16, 140 + Math.sin(a) * 16, 12, 8, a); }
      c.fillStyle = '#f8d84a'; circ(c, 330, 140, 9);
    },
    log: function (c) {
      grad(c, '#cfe4c4', '#9ab890');
      c.fillStyle = '#8a6a48'; GG.dr.qbox(c, 40, 190, 340, 70, 30); c.fill();
      nib(c, 'rgba(60,40,20,0.5)', 2); for (var i = 0; i < 6; i++) sline(c, 70 + i * 52, 200, 90 + i * 52, 250);
    },
    stem: function (c) {
      grad(c, '#d8ecd0', '#a8c8a0');
      nib(c, '#5a8a3a', 8); sline(c, 60, BOT, 340, 120);
      c.fillStyle = '#6aa04a'; ell(c, 120, 260, 30, 12, -0.6); ell(c, 280, 160, 30, 12, -0.6);
    }
  };
  /* v1.204.1: a card's background is painted once and copied each frame
     (the sand alone is 260 grains); only the one in use is kept, in the
     card's store, so it is let go when the card closes */
  function back(c, name) {
    var S = GG.cardStore('screen-animalcolours'), d = AC._dpr || 1, k = name + d;
    if (S.key !== k) {
      if (S.cv) { S.cv.width = S.cv.height = 1; }
      var cv = document.createElement('canvas');
      cv.width = Math.round((R - L) * d); cv.height = Math.round((BOT - TOP) * d);
      var x = cv.getContext('2d'); x.scale(d, d); x.translate(-L, -TOP); BACK[name](x);
      S.cv = cv; S.key = k;
    }
    c.drawImage(S.cv, L, TOP, R - L, BOT - TOP);
  }
  var BACK_OF = { flounder: 'sand', octopus: 'reef', leaf: 'leaves', shark: 'sea', frog: 'forest', skunk: 'grass', ladybird: 'leaves', coral: 'sand', hoverfly: 'garden', beetle: 'log', caterpillar: 'stem', king: 'sand' };

  /* ---------- the animals, each drawn round 0, 0 ---------- */
  function eye(c, x, y, r) { c.fillStyle = '#ffffff'; circ(c, x, y, r); c.fillStyle = '#1a1a1a'; circ(c, x + r * 0.2, y, r * 0.55); }
  /* a banded snake in an S, red, yellow and black */
  function snake(c, t, bands) {
    var n = 22, i, pts = [];
    for (i = 0; i <= n; i++) { var f = i / n; pts.push([-130 + f * 260, Math.sin(f * 7 + t * 1.2) * 22]); }
    for (i = n; i > 0; i--) {
      var a = pts[i - 1], b = pts[i], col = bands[i % bands.length];
      nib(c, col, 18 - (i > n - 2 ? 4 : 0)); c.lineCap = 'round'; sline(c, a[0], a[1], b[0], b[1]);
    }
    var h = pts[n];
    c.fillStyle = '#1a1a1a'; ell(c, h[0] + 8, h[1], 13, 10);
    c.fillStyle = '#ffffff'; circ(c, h[0] + 12, h[1] - 4, 2.4);
  }
  function wasp(c, t, big) {
    var s = big ? 1.25 : 1, f = Math.sin(t * 40) * 0.3;
    c.save(); c.scale(s, s);
    c.fillStyle = 'rgba(220,235,255,0.6)'; ell(c, -6, -22, 22, 9, -0.5 + f); ell(c, 6, -22, 22, 9, 0.5 - f);
    c.fillStyle = '#2a2014'; ell(c, -28, 0, 12, 11);
    c.fillStyle = '#e8b820'; ell(c, 14, 0, 30, 15);
    c.fillStyle = '#2a2014'; for (var i = 0; i < 3; i++) c.fillRect(-2 + i * 13, -14, 6, 28);
    c.fillStyle = big ? '#8a3a1a' : '#e8b820'; circ(c, -40, 0, 9);
    c.fillStyle = '#1a1a1a'; poly(c, [44, -3, 54, 0, 44, 3]);
    c.restore();
  }
  var ANIMAL = {
    flounder: function (c, t) {
      c.fillStyle = '#cbb68c'; ell(c, 0, 0, 82, 38);
      c.fillStyle = '#c0aa80'; poly(c, [70, 0, 100, -24, 100, 24]);
      speckle(c, -76, -32, 150, 64, ['#a89068', '#e8d8b0', '#8a7454'], 90, 2.6, 23);
      eye(c, -52, -10, 6); eye(c, -40, -20, 6);
    },
    octopus: function (c, t) {
      /* its skin slowly takes on the rock's colours */
      var m = 0.5 + 0.5 * Math.sin(t * 1.4), col = m > 0.5 ? '#9a7a64' : '#c8784a';
      c.fillStyle = col;
      for (var i = 0; i < 8; i++) {
        var a = Math.PI * 0.1 + i * Math.PI * 0.8 / 7;
        nib(c, col, 9 - i % 2); c.lineCap = 'round';
        c.beginPath(); c.moveTo(0, 10); c.quadraticCurveTo(Math.cos(a) * 40, 10 + Math.sin(a) * 30, Math.cos(a) * 62, 20 + Math.sin(a) * 34 + Math.sin(t * 2 + i) * 4); c.stroke();
      }
      ell(c, 0, -14, 34, 30);
      speckle(c, -26, -38, 52, 44, ['#6a4e40', '#b89a7a'], 26, 2.4, 9);
      eye(c, -12, 2, 5); eye(c, 12, 2, 5);
    },
    leaf: function (c, t) {
      var w = Math.sin(t * 1.6) * 0.05;
      c.save(); c.rotate(-0.3 + w);
      c.fillStyle = '#6aaa40';
      c.beginPath(); c.moveTo(0, -70); c.quadraticCurveTo(44, -20, 30, 30); c.quadraticCurveTo(16, 60, 0, 66); c.quadraticCurveTo(-16, 60, -30, 30); c.quadraticCurveTo(-44, -20, 0, -70); c.fill();
      nib(c, '#3a7020', 2); sline(c, 0, -66, 0, 62);
      for (var i = 0; i < 4; i++) { sline(c, 0, -36 + i * 22, 24, -46 + i * 22); sline(c, 0, -36 + i * 22, -24, -46 + i * 22); }
      nib(c, '#5a9a30', 3); sline(c, -26, 0, -48, 12); sline(c, 26, 0, 48, 12); sline(c, -24, 30, -44, 48); sline(c, 24, 30, 44, 48);
      c.fillStyle = '#5a9a30'; ell(c, 0, -74, 8, 9);
      c.restore();
    },
    shark: function (c, t) {
      var y = Math.sin(t * 1.2) * 4;
      c.save(); c.translate(Math.sin(t * 0.6) * 10, y);
      c.fillStyle = '#e8eef2';
      c.beginPath(); c.moveTo(-120, 0); c.quadraticCurveTo(-40, 34, 90, 8); c.lineTo(90, 0); c.closePath(); c.fill();
      c.fillStyle = '#3a4a5a';
      c.beginPath(); c.moveTo(-120, 0); c.quadraticCurveTo(-40, -36, 90, -4); c.lineTo(90, 2); c.quadraticCurveTo(-10, 4, -120, 0); c.fill();
      poly(c, [-20, -22, 6, -58, 18, -18]);
      poly(c, [86, -2, 124, -36, 112, 0, 124, 30]);
      c.fillStyle = '#c8d2da'; poly(c, [-30, 12, -2, 34, 4, 14]);
      c.fillStyle = '#1a1a1a'; circ(c, -92, -6, 3.5);
      c.restore();
    },
    frog: function (c, t) {
      var p = Math.sin(t * 3) * 2;
      c.fillStyle = '#e83a2a';
      ell(c, -40, 34, 22, 10, 0.3); ell(c, 40, 34, 22, 10, -0.3);
      ell(c, 0, 10, 46, 34 + p * 0.3);
      c.fillStyle = '#1a2a6a'; ell(c, -48, 40, 8, 4); ell(c, 48, 40, 8, 4); ell(c, -10, 18, 7, 5); ell(c, 16, 6, 6, 4);
      c.fillStyle = '#e83a2a'; circ(c, -24, -22, 13); circ(c, 24, -22, 13);
      eye(c, -24, -24, 8); eye(c, 24, -24, 8);
    },
    skunk: function (c, t) {
      var st = Math.max(0, Math.sin(t * 5)) * 6;
      c.fillStyle = '#1a1a1e';
      c.beginPath(); c.moveTo(50, 0); c.quadraticCurveTo(120, -40, 90, -110); c.quadraticCurveTo(60, -70, 30, -20); c.fill();
      ell(c, 0, 0, 62, 34);
      c.fillRect(-46, 20, 10, 28 - st); c.fillRect(-20, 20, 10, 28); c.fillRect(20, 20, 10, 28 - st); c.fillRect(40, 20, 10, 28);
      ell(c, -62, -6, 22, 18);
      c.fillStyle = '#f4f4f4';
      c.beginPath(); c.moveTo(-60, -22); c.quadraticCurveTo(0, -46, 54, -12); c.quadraticCurveTo(0, -30, -60, -16); c.fill();
      nib(c, '#f4f4f4', 6); c.beginPath(); c.moveTo(56, -20); c.quadraticCurveTo(100, -50, 88, -100); c.stroke();
      nib(c, '#f4f4f4', 3); sline(c, -78, -16, -58, -10);
      c.fillStyle = '#1a1a1a'; circ(c, -80, -2, 3);
      c.fillStyle = '#ffffff'; circ(c, -68, -10, 2.4);
    },
    ladybird: function (c, t) {
      var w = Math.sin(t * 2) * 3;
      c.save(); c.translate(w, 0);
      nib(c, '#1a1a1a', 4); for (var i = -1; i <= 1; i++) { sline(c, -30, i * 18, -54, i * 24 + 6); sline(c, 30, i * 18, 54, i * 24 + 6); }
      c.fillStyle = '#1a1a1a'; ell(c, 0, -46, 24, 16);
      c.fillStyle = '#f0f0f0'; circ(c, -12, -50, 5); circ(c, 12, -50, 5);
      c.fillStyle = '#e8402a'; ell(c, 0, 4, 46, 48);
      nib(c, '#1a1a1a', 2.5); sline(c, 0, -42, 0, 52);
      c.fillStyle = '#1a1a1a';
      circ(c, 0, -32, 9); circ(c, -22, -6, 8); circ(c, 22, -6, 8); circ(c, -26, 26, 8); circ(c, 26, 26, 8); circ(c, -12, 38, 6); circ(c, 12, 38, 6);
      c.restore();
    },
    coral: function (c, t) { snake(c, t, ['#d8302a', '#1a1a1a', '#f0d040', '#1a1a1a']); },
    hoverfly: function (c, t) {
      var y = Math.sin(t * 2.2) * 6;
      c.save(); c.translate(0, y); c.scale(1.4, 1.4);
      var f = Math.sin(t * 40) * 0.3;
      c.fillStyle = 'rgba(220,235,255,0.6)'; ell(c, -6, -20, 22, 8, -0.4 + f); ell(c, 6, -20, 22, 8, 0.4 - f);
      c.fillStyle = '#5a3a1a'; ell(c, -24, 0, 12, 11);
      c.fillStyle = '#e8a020'; ell(c, 12, 0, 26, 16);
      c.fillStyle = '#2a1a0a'; for (var i = 0; i < 3; i++) c.fillRect(-2 + i * 11, -15, 5, 30);
      c.fillStyle = '#8a2a1a'; circ(c, -38, 0, 11);
      c.fillStyle = '#c84a2a'; circ(c, -40, -3, 6);
      c.restore();
    },
    beetle: function (c, t) {
      /* jerky dashes, like a wasp */
      var j = Math.floor(t * 2.5) % 4, x = [0, 24, 10, 34][j];
      c.save(); c.translate(x - 16, 0);
      nib(c, '#1a1a1a', 3); for (var i = -1; i <= 1; i++) { sline(c, -6 + i * 18, 10, -14 + i * 22, 30); sline(c, -6 + i * 18, -10, -14 + i * 22, -30); }
      nib(c, '#1a1a1a', 2.5); sline(c, -44, -4, -70, -18); sline(c, -44, 4, -70, 18);
      c.fillStyle = '#1a1a1a'; ell(c, -36, 0, 12, 10); ell(c, 10, 0, 40, 16);
      c.fillStyle = '#f0d040'; for (i = 0; i < 4; i++) c.fillRect(-14 + i * 16, -15, 5, 30);
      c.restore();
    },
    caterpillar: function (c, t) {
      /* now and then it pulls in its head and puffs up: a snake's face */
      var puff = clamp(Math.sin(t * 1.3) * 2, 0, 1), i;
      c.fillStyle = '#5a4a40';
      for (i = 0; i < 9; i++) circ(c, 70 - i * 15, Math.sin(i * 0.6) * 3, 14 + (i < 3 ? puff * 6 * (1 - i * 0.25) : 0));
      nib(c, '#3a2a20', 3); sline(c, 88, -2, 104, -16);
      c.fillStyle = '#4a3a30'; circ(c, -64, 4, 10 - puff * 4);
      var s = 1 + puff * 0.6;
      c.fillStyle = '#e8e0d0'; circ(c, -40, -6, 6 * s); circ(c, -26, -8, 5.5 * s);
      c.fillStyle = '#1a1a1a'; circ(c, -40, -6, 3.2 * s); circ(c, -26, -8, 3 * s);
    },
    king: function (c, t) { snake(c, t, ['#d8302a', '#1a1a1a', '#f0d040', '#1a1a1a']); }
  };
  /* the dangerous twin a copycat looks like */
  var TWIN = {
    hoverfly: function (c, t) { wasp(c, t, true); },
    beetle: function (c, t) { wasp(c, t, false); },
    caterpillar: function (c, t) {
      c.fillStyle = '#6a7a3a'; ell(c, 0, 0, 30, 22); nib(c, '#6a7a3a', 14); c.lineCap = 'round';
      c.beginPath(); c.moveTo(20, 8); c.quadraticCurveTo(70, 40, 50, 80); c.stroke();
      eye(c, -10, -6, 6); eye(c, 10, -6, 6);
      nib(c, '#c82a2a', 2.5); sline(c, -30, 6, -44, 4); sline(c, -44, 4, -50, 0); sline(c, -44, 4, -50, 8);
    },
    king: function (c, t) { c.save(); c.scale(0.55, 0.8); snake(c, t + 1, ['#d8302a', '#f0d040', '#1a1a1a', '#f0d040']); c.restore(); }
  };
  var TWIN_NAME = { hoverfly: 'a hornet', beetle: 'a common wasp', caterpillar: 'a snake', king: 'a coral snake' };
  var SAYS = { hide: 'it hides', warn: 'it warns', copy: 'it copies' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#2a3424'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8ccd8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var e = play ? ease(clamp((t - 0.3) / 1.2, 0, 1)) : 0, tt = play ? t : 0.8;
    back(c, BACK_OF[C.look]);
    var ax = AX, s = 1;
    if (C.k === 'copy') { ax = AX - 92 * e; s = 1 - 0.3 * e; }
    c.save(); c.translate(ax, AY); c.scale(s, s); ANIMAL[C.look](c, tt); c.restore();
    if (play && C.k === 'hide') {
      var B = BOX[C.look], p = 0.5 + 0.5 * Math.sin(t * 5);
      c.save(); c.globalAlpha = e;
      nib(c, '#ffe24a', 4); c.setLineDash([10, 8]); c.lineDashOffset = -t * 20;
      c.beginPath(); c.ellipse(AX, AY, B[0] + 10 + 4 * p, B[1] + 10 + 4 * p, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      c.restore();
    }
    if (play && C.k === 'warn') {
      c.save();
      for (var i = 0; i < 3; i++) {
        var f = (t * 0.6 + i / 3) % 1;
        c.globalAlpha = e * (1 - f) * 0.8; nib(c, '#ff4a2a', 5);
        c.beginPath(); c.arc(AX, AY, 70 + f * 90, 0, TAU); c.stroke();
      }
      c.globalAlpha = e;
      c.fillStyle = '#ffd040'; poly(c, [AX + 100, AY - 120, AX + 126, AY - 76, AX + 74, AY - 76]);
      nib(c, '#1a1a1a', 4); sline(c, AX + 100, AY - 108, AX + 100, AY - 90); c.fillStyle = '#1a1a1a'; circ(c, AX + 100, AY - 82, 2.6);
      c.restore();
    }
    if (play && C.k === 'copy') {
      c.save(); c.globalAlpha = e;
      c.fillStyle = 'rgba(255,255,255,0.75)'; GG.dr.qbox(c, 240, 92, 156, 196, 16); c.fill();
      nib(c, '#d8302a', 3); GG.dr.qbox(c, 240, 92, 156, 196, 16); c.stroke();
      c.translate(318, 186); c.scale(0.7, 0.7); TWIN[C.look](c, t); c.restore();
      c.save(); c.globalAlpha = e;
      GG.dr.cfont(c, '800 16px Nunito, sans-serif'); c.fillStyle = '#8a1a14'; c.fillText(TWIN_NAME[C.look], 318, 112, 140);
      GG.dr.arrow(c, 236, 190, ax + 70, 190, '#ffffff', 4);
      c.restore();
    }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 318);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: a leaf with a hidden shape, a red warning
     ladybird, and two look-alike striped bugs */
  function icon(c, id, x, y) {
    c.save();
    c.fillStyle = '#eef2e6'; c.fillRect(x - 16, y - 16, 32, 32);
    if (id === 'hide') { c.fillStyle = '#6aaa40'; ell(c, x, y, 13, 8, -0.5); nib(c, '#3a7020', 1.5); sline(c, x - 11, y + 6, x + 11, y - 6); }
    else if (id === 'warn') { c.fillStyle = '#e8402a'; circ(c, x, y + 2, 11); c.fillStyle = '#1a1a1a'; circ(c, x, y - 9, 5); circ(c, x - 5, y + 1, 2.6); circ(c, x + 5, y + 1, 2.6); circ(c, x, y + 8, 2.4); }
    else {
      for (var k = 0; k < 2; k++) {
        var cx = x - 7 + k * 14;
        c.fillStyle = '#e8b820'; ell(c, cx, y, 6, 11);
        c.fillStyle = '#2a2014'; c.fillRect(cx - 6, y - 3, 12, 2.4); c.fillRect(cx - 6, y + 3, 12, 2.4);
      }
    }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'What do its colours do?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var AC = GG.AnimalColours = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 131, 300, -1180, 5, true, 2); },
    labelOf: function () { return ['SPOT IT', 'animal colours board']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out what each animal\u2019s colours do' : 'Tap to look at today\u2019s animal colour cards';
    },

    /* ---------- in the world ---------- */
    /* a green board on a stand with a ladybird and a striped beetle on
       it. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#7a5a3a'; c.fillRect(-17, -44, 34, 28);
        c.fillStyle = '#d8ecc8'; c.fillRect(-15, -42, 30, 24);
        c.fillStyle = '#e8402a'; c.beginPath(); c.arc(-6, -30, 5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(-6, -35, 2.4, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(-8, -29, 1.2, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(-4, -29, 1.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#e8b820'; c.fillRect(3, -36, 8, 12);
        c.fillStyle = '#2a2014'; c.fillRect(3, -33, 8, 2); c.fillRect(3, -28, 8, 2);
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'ac-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(AC, {
    key: 'animalcolours', pre: 'ac', per: PER_DAY, order: order, qs: QS, facts: GG.ANIMAL_COLOUR_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Animals use their colours in different ways: some hide, some warn that they are dangerous, and some harmless ones copy dangerous animals. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it camouflage, warning colours or mimicry?';
    },
    run: 'Watch the animal\u2026', more: 'And a question about animal colours:',
    at: 'the animal colours board'
  });
  GG.tableBase(AC, { key: 'animalcolours', pre: 'ac', hint: 'Near here there is a board about animal colours. Does each animal hide, warn or copy?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
