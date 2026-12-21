/* Guin's Garden - v1.150: How does it help?

   A table with an animal album. Each day three pages are turned, one at a
   time, out of twelve, each showing an animal with one of its features
   circled: a musk ox's woolly undercoat, a polar bear's small furry ears,
   a moose's hollow hairs, a fennec fox's huge ears, an elephant's flapping
   ears, a desert animal that comes out at night, a snowshoe hare's white
   winter coat, an arctic fox's white fur, a stick insect's twig shape, a
   caribou's wide hooves, a walrus's torpedo-shaped body and a gecko's
   hairy toes. She says how that feature helps it: keeping warm, keeping
   cool, hiding or getting about. Then the page shows it working.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Animal adaptations": an
     adaptation is a feature of a plant or animal that helps it to survive
     in its habitat; adaptations are passed on from generation to
     generation, and animals adapt slowly, over many generations, not
     during their own lives; thick fur and a layer of fat help an animal
     survive in a very cold environment; a stick insect is camouflaged in
     trees. Oak, KS2, "How are organisms adapted to hot environments?":
     desert animals are often active at night, when it is less hot.
   - US National Park Service, Bering Land Bridge, "Alaskan animal
     adaptations": musk oxen have a thick woolly undercoat called qiviut;
     polar bears keep their nose and ears small and fur covered to protect
     them from the cold; moose have hollow hair that traps heat in winter;
     the snowshoe hare turns white in winter to camouflage in the snow; the
     arctic fox's white fur lets it blend in, turning brownish grey in
     summer to match the tundra; caribou have large hooves that spread
     widely to support them in snow; the walrus has a torpedo-like body
     that lets it move swiftly in water.
   - San Diego Zoo Wildlife Alliance, "Fennec fox": ears 4 to 6 inches long
     that help it listen for prey underground and dissipate excess heat;
     mostly nocturnal. "Elephant": an elephant's ears work like a radiator;
     as it flaps them on a hot day, its blood flows through many blood
     vessels spread through its large ears and cools down.
   - Scientific American, "How geckos get a grip": each gecko toe bears
     hundreds of thousands of tiny hairs (setae), which stick to surfaces.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.adapt = { days, right (days with all three right),
   best, day, got (that day's answers: animal id -> 'warm', 'cool', 'hide'
   or 'move'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the moving model */
  var WAIT = 2355;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var USES = [
    { id: 'warm', name: 'Keeping warm' },
    { id: 'cool', name: 'Keeping cool' },
    { id: 'hide', name: 'Hiding' },
    { id: 'move', name: 'Getting about' }
  ];
  var ANIMALS = [
    { id: 'muskox', use: 'warm', name: 'A musk ox', at: 'snow', ask: 'A musk ox in the Arctic, with a thick, woolly coat under its long hair.',
      says: 'Keeping warm! Musk oxen have a thick woolly undercoat, called qiviut, under their long hair.' },
    { id: 'bear', use: 'warm', name: 'A polar bear', at: 'snow', ask: 'A polar bear\u2019s ears and nose: small, and covered in fur.',
      says: 'Keeping warm! Polar bears keep their nose and ears small and furry, to protect them from the cold.' },
    { id: 'moose', use: 'warm', name: 'A moose', at: 'snow', ask: 'A moose in the snow. Each of its hairs is hollow inside.',
      says: 'Keeping warm! A moose\u2019s hollow hairs trap heat in the winter.' },
    { id: 'fennec', use: 'cool', name: 'A fennec fox', at: 'sand', ask: 'A fennec fox in the desert, with enormous ears.',
      says: 'Keeping cool! A fennec fox\u2019s huge ears let out the extra heat of the desert. They help it hear, too.' },
    { id: 'elephant', use: 'cool', name: 'An elephant', at: 'grass', ask: 'An African elephant flapping its big ears on a hot day.',
      says: 'Keeping cool! An elephant\u2019s ears work like a radiator: as they flap, the blood in them cools down.' },
    { id: 'night', use: 'cool', name: 'Out at night', at: 'night', ask: 'A desert animal that stays in its burrow all day and comes out at night.',
      says: 'Keeping cool! Many desert animals are active at night, when it is less hot.' },
    { id: 'hare', use: 'hide', name: 'A snowshoe hare', at: 'snow', ask: 'A snowshoe hare, whose coat turns white in winter.',
      says: 'Hiding! The snowshoe hare turns white in winter, so it is camouflaged in the snow.' },
    { id: 'fox', use: 'hide', name: 'An arctic fox', at: 'snow', ask: 'An arctic fox\u2019s white winter fur, which turns brownish grey in summer.',
      says: 'Hiding! White fur blends in with the snow, and in summer the fox turns brownish grey to match the tundra.' },
    { id: 'stick', use: 'hide', name: 'A stick insect', at: 'twigs', ask: 'A stick insect, shaped and coloured just like a twig.',
      says: 'Hiding! A stick insect is camouflaged among the twigs of a tree.' },
    { id: 'caribou', use: 'move', name: 'A caribou', at: 'snow', ask: 'A caribou\u2019s large hooves, which spread out wide.',
      says: 'Getting about! Caribou hooves spread widely, to hold them up as they walk on snow.' },
    { id: 'walrus', use: 'move', name: 'A walrus', at: 'sea', ask: 'A walrus underwater, with a body shaped like a torpedo.',
      says: 'Getting about! A walrus\u2019s torpedo-like body lets it move swiftly through the water.' },
    { id: 'gecko', use: 'move', name: 'A gecko', at: 'wall', ask: 'A gecko\u2019s toes, covered in hundreds of thousands of tiny hairs.',
      says: 'Getting about! The tiny hairs on a gecko\u2019s toes stick to surfaces, so it can climb a wall.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'what', q: 'What is an adaptation?',
      opts: ['A feature that helps a living thing survive in its habitat', 'A home an animal builds for itself', 'The sound an animal makes'], right: 0,
      why: 'An adaptation is a feature of a plant or animal that helps it to survive in its habitat.' },
    { id: 'slow', q: 'Can an animal grow a new adaptation during its own life?',
      opts: ['No, adaptations change slowly, over many generations', 'Yes, whenever it moves somewhere new', 'Yes, in just a few days'], right: 0,
      why: 'Animals adapt slowly, over many years and generations. Adaptations are passed on from parents to young.' },
    { id: 'cold', q: 'Which of these helps an animal survive in a very cold place?',
      opts: ['Thick fur', 'Very big ears', 'A thin coat'], right: 0,
      why: 'Thick fur, and a layer of fat under the skin, help animals survive in very cold places.' },
    { id: 'night', q: 'Why are many desert animals active at night?',
      opts: ['It is less hot at night', 'They cannot see in daylight', 'The sand is softer at night'], right: 0,
      why: 'Coming out at night, when it is less hot, helps desert animals keep cool.' },
    { id: 'ears', q: 'How do an elephant\u2019s big ears help it on a hot day?',
      opts: ['Flapping them cools the blood inside', 'They keep the rain off its back', 'They help it swim faster'], right: 0,
      why: 'An elephant\u2019s ears work like a radiator: as it flaps them, the blood in them cools down.' },
    { id: 'camo', q: 'What is it called when an animal\u2019s colours help it blend in?',
      opts: ['Camouflage', 'Hibernation', 'Migration'], right: 0,
      why: 'Camouflage is when an animal\u2019s colours or shape help it blend in with its surroundings, like a snowshoe hare in the snow.' },
    { id: 'hooves', q: 'How do a caribou\u2019s wide hooves help it?',
      opts: ['They hold it up on snow', 'They keep its feet warm in water', 'They help it dig for treasure'], right: 0,
      why: 'Caribou have large hooves that spread widely to support them in snow.' },
    { id: 'gecko', q: 'What helps a gecko climb up a wall?',
      opts: ['Tiny hairs on its toes', 'Glue it makes in its mouth', 'Its long tail'], right: 0,
      why: 'Each gecko toe has hundreds of thousands of tiny hairs that stick to surfaces.' }
  ];

  GG.ADAPT_FACTS = [
    'An adaptation is a feature of a plant or animal that helps it to survive in its habitat.',
    'Adaptations are passed on from parents to young. Animals adapt slowly, over many generations, not during their own lives.',
    'Thick fur, small furry ears and hollow hairs help animals like musk oxen, polar bears and moose keep warm in the cold.',
    'A fennec fox\u2019s huge ears let out heat, and an elephant cools its blood by flapping its ears. Many desert animals come out at night, when it is less hot.',
    'The snowshoe hare turns white in winter, and the arctic fox turns brownish grey in summer, so they stay camouflaged.',
    'Caribou have wide hooves for walking on snow, and a walrus\u2019s torpedo-like body moves swiftly through water.',
    'Each toe of a gecko has hundreds of thousands of tiny hairs that stick to surfaces, so it can climb walls.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function animalOf(id) { for (var i = 0; i < ANIMALS.length; i++) if (ANIMALS[i].id === id) return ANIMALS[i]; return null; }
  function useOf(id) { for (var i = 0; i < USES.length; i++) if (USES[i].id === id) return USES[i]; return USES[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('adapt-order', ANIMALS.length) : ANIMALS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = ANIMALS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.use === T.use; })) continue;
      out.push(T);
    }
    return out;
  }

  var GY = 300;   // the ground line
  function backdrop(c, at, t) {
    var i;
    if (at === 'snow') { c.fillStyle = '#cfe0ee'; c.fillRect(0, 0, CW, CH); c.fillStyle = '#f4f8fc'; c.fillRect(0, GY, CW, CH - GY); }
    else if (at === 'sand') { c.fillStyle = '#ffe4a8'; c.fillRect(0, 0, CW, CH); c.fillStyle = '#e8c070'; c.beginPath(); c.moveTo(0, GY); c.quadraticCurveTo(200, GY - 30, 400, GY); c.quadraticCurveTo(520, GY + 16, CW, GY - 10); c.lineTo(CW, CH); c.lineTo(0, CH); c.closePath(); c.fill(); }
    else if (at === 'grass') { c.fillStyle = '#f6d890'; c.fillRect(0, 0, CW, CH); c.fillStyle = '#c8b060'; c.fillRect(0, GY, CW, CH - GY); }
    else if (at === 'night') { c.fillStyle = '#1e2448'; c.fillRect(0, 0, CW, CH); c.fillStyle = '#f4f0d0'; ell(c, 470, 90, 28, 28); c.fillStyle = '#1e2448'; ell(c, 482, 82, 24, 24); c.fillStyle = '#fff'; for (i = 0; i < 20; i++) ell(c, hz(i, 1) * CW, hz(i, 2) * 200, 1.4, 1.4); c.fillStyle = '#8a7048'; c.fillRect(0, GY, CW, CH - GY); }
    else if (at === 'twigs') { c.fillStyle = '#d8ecc8'; c.fillRect(0, 0, CW, CH); }
    else if (at === 'sea') { c.fillStyle = '#3a78a8'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,255,255,0.15)'; for (i = 0; i < 5; i++) ell(c, (i * 140 + t * 20) % 700 - 50, 40 + i * 70, 60, 6); }
    else if (at === 'wall') { c.fillStyle = '#e8d8c0'; c.fillRect(0, 0, CW, CH); c.strokeStyle = '#d0bca0'; c.lineWidth = 2; for (i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, 30 + i * 50); c.lineTo(CW, 30 + i * 50); c.stroke(); } }
  }
  function ring(c, x, y, r, t) {
    c.strokeStyle = 'rgba(240,160,30,' + (0.6 + 0.3 * Math.sin(t * 5)) + ')'; c.lineWidth = 4;
    c.setLineDash([8, 6]); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.setLineDash([]);
  }
  function legs(c, xs, y0, y1, w, col) { c.fillStyle = col; for (var i = 0; i < xs.length; i++) c.fillRect(xs[i] - w / 2, y0, w, y1 - y0); }
  /* each animal; returns the point to circle and its size */
  function animal(c, A, k, t) {
    var x = 300, y = GY, i;
    if (A.id === 'muskox') {
      legs(c, [230, 260, 340, 370], y - 50, y, 16, '#3a2a1a');
      c.fillStyle = '#5a4028'; ell(c, 300, y - 90, 110, 62);
      c.strokeStyle = '#3a2818'; c.lineWidth = 3; for (i = 0; i < 26; i++) { var hx = 200 + i * 8; c.beginPath(); c.moveTo(hx, y - 100 + (i % 3) * 6); c.lineTo(hx + 2, y - 30 - (i % 2) * 8); c.stroke(); }
      c.fillStyle = '#4a3420'; ell(c, 196, y - 84, 34, 36);
      c.fillStyle = '#d8ccb0'; c.beginPath(); c.moveTo(180, y - 116); c.quadraticCurveTo(150, y - 100, 168, y - 70); c.lineTo(174, y - 74); c.quadraticCurveTo(164, y - 100, 196, y - 108); c.fill();
      c.fillStyle = '#8a7a5a'; ell(c, 330, y - 70, 40, 22);
      return [330, y - 70, 50];
    } else if (A.id === 'bear') {
      legs(c, [220, 255, 345, 380], y - 50, y, 26, '#f4f0e4');
      c.fillStyle = '#f4f0e4'; ell(c, 300, y - 90, 112, 58); ell(c, 190, y - 112, 44, 34);
      c.fillStyle = '#e8e2d0'; ell(c, 200, y - 146, 11, 9); ell(c, 172, y - 142, 10, 8);
      c.fillStyle = '#2a2a2a'; ell(c, 150, y - 108, 8, 6); ell(c, 172, y - 120, 3.5, 3.5);
      return [176, y - 132, 44];
    } else if (A.id === 'moose') {
      legs(c, [240, 262, 350, 372], y - 120, y, 12, '#3a2818');
      c.fillStyle = '#5a3a22'; ell(c, 305, y - 150, 90, 46);
      c.fillStyle = '#4a3018'; c.beginPath(); c.moveTo(225, y - 170); c.lineTo(180, y - 160); c.quadraticCurveTo(150, y - 130, 170, y - 115); c.lineTo(214, y - 130); c.closePath(); c.fill();
      /* the antlers, wide and flat, on top of the head */
      c.fillStyle = '#c8b088'; ell(c, 196, y - 180, 26, 10, -0.35); ell(c, 232, y - 184, 26, 10, 0.35);
      c.fillStyle = '#4a3018'; ell(c, 214, y - 170, 12, 9);
      c.strokeStyle = '#8a6a44'; c.lineWidth = 1.5; for (i = 0; i < 12; i++) { c.beginPath(); c.moveTo(280 + i * 6, y - 176); c.lineTo(284 + i * 6, y - 160); c.stroke(); }
      return [310, y - 166, 40];
    } else if (A.id === 'fennec' || A.id === 'fox') {
      var white = A.id === 'fox', col = white ? '#f8f8f4' : '#e8c890', dk = white ? '#dcdcd4' : '#c8a060';
      c.fillStyle = col; ell(c, 320, y - 50, 70, 34); legs(c, [280, 300, 345, 365], y - 30, y, 9, col);
      c.fillStyle = col; c.beginPath(); c.moveTo(388, y - 60); c.quadraticCurveTo(460, y - 90, 470, y - 30); c.quadraticCurveTo(430, y - 50, 384, y - 40); c.fill();
      c.fillStyle = col; ell(c, 240, y - 72, 34, 28);
      var er = white ? 14 : 44;
      c.fillStyle = col; c.beginPath(); c.moveTo(222, y - 90); c.lineTo(212 - er * 0.4, y - 92 - er * 1.6); c.lineTo(240, y - 96); c.fill();
      c.beginPath(); c.moveTo(248, y - 96); c.lineTo(268 + er * 0.3, y - 96 - er * 1.6); c.lineTo(264, y - 84); c.fill();
      c.fillStyle = dk; c.beginPath(); c.moveTo(226, y - 94); c.lineTo(214 - er * 0.3, y - 92 - er * 1.4); c.lineTo(236, y - 96); c.fill();
      c.fillStyle = '#2a2a2a'; ell(c, 208, y - 66, 5, 4); ell(c, 232, y - 78, 3.5, 3.5);
      return white ? [300, y - 54, 70] : [238, y - 150, 56];
    } else if (A.id === 'elephant') {
      var flap = k * Math.sin(t * 8) * 0.25;
      legs(c, [240, 280, 360, 395], y - 80, y, 30, '#8a8a92');
      c.fillStyle = '#9a9aa2'; ell(c, 320, y - 130, 110, 70);
      c.fillStyle = '#9a9aa2'; ell(c, 200, y - 150, 48, 46);
      c.strokeStyle = '#9a9aa2'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(170, y - 130); c.quadraticCurveTo(150, y - 70, 168, y - 40); c.stroke(); c.lineCap = 'butt';
      c.save(); c.translate(222, y - 168); c.rotate(-0.1 + flap); c.fillStyle = '#b4a8b0'; ell(c, 30, 30, 46, 62); c.strokeStyle = '#c86a6a'; c.lineWidth = 2; for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(10, 0 + i * 18); c.quadraticCurveTo(40, 10 + i * 18, 56, 0 + i * 22); c.stroke(); } c.restore();
      c.fillStyle = '#2a2a2a'; ell(c, 190, y - 160, 4, 4);
      return [254, y - 140, 62];
    } else if (A.id === 'night') {
      c.fillStyle = '#5a4028'; ell(c, 220, y + 6, 44, 18);
      c.fillStyle = '#c8a878'; ell(c, 330, y - 22, 26, 20); ell(c, 352, y - 34, 14, 12); c.fillStyle = '#2a2a2a'; ell(c, 360, y - 38, 3, 3);
      c.fillStyle = '#c8a878'; c.fillRect(318, y - 6, 22, 6); c.strokeStyle = '#c8a878'; c.lineWidth = 3; c.beginPath(); c.moveTo(306, y - 20); c.quadraticCurveTo(250, y - 40, 236, y - 10); c.stroke();
      return [330, y - 26, 44];
    } else if (A.id === 'hare') {
      c.fillStyle = '#fcfcf8'; ell(c, 310, y - 40, 56, 38); ell(c, 256, y - 66, 26, 22);
      c.fillStyle = '#fcfcf8'; ell(c, 248, y - 110, 9, 30, -0.2); ell(c, 266, y - 108, 9, 30, 0.2);
      c.fillStyle = '#2a2a2a'; ell(c, 246, y - 66, 3.5, 3.5); ell(c, 252, y - 116, 4, 6, -0.2);
      c.fillStyle = '#ececE4'; ell(c, 352, y - 6, 30, 8);
      return [300, y - 50, 70];
    } else if (A.id === 'stick') {
      c.strokeStyle = '#6a5a30'; c.lineCap = 'round';
      var T = [[60, 120, 540, 90, 8], [100, 260, 520, 300, 7], [200, 60, 260, 340, 6], [420, 40, 380, 360, 5], [120, 190, 300, 170, 5]];
      for (i = 0; i < T.length; i++) { c.lineWidth = T[i][4]; c.beginPath(); c.moveTo(T[i][0], T[i][1]); c.lineTo(T[i][2], T[i][3]); c.stroke(); }
      /* the stick insect itself, along a twig */
      c.strokeStyle = '#7a6a3a'; c.lineWidth = 7; c.beginPath(); c.moveTo(300, 210); c.lineTo(460, 196); c.stroke();
      c.lineWidth = 2.5; for (i = 0; i < 3; i++) { var lx = 330 + i * 40; c.beginPath(); c.moveTo(lx, 207); c.lineTo(lx - 14, 186); c.lineTo(lx - 22, 180); c.moveTo(lx, 207); c.lineTo(lx - 10, 232); c.lineTo(lx - 20, 240); c.stroke(); }
      c.beginPath(); c.moveTo(460, 196); c.lineTo(500, 176); c.moveTo(460, 196); c.lineTo(502, 196); c.stroke(); c.lineCap = 'butt';
      return [390, 204, 90];
    } else if (A.id === 'caribou') {
      var sink = 0;
      legs(c, [240, 262, 340, 362], y - 110, y - 8 + sink, 11, '#6a4a30');
      c.fillStyle = '#7a5a3a'; ell(c, 300, y - 130, 80, 40);
      c.fillStyle = '#f0e8d8'; ell(c, 236, y - 128, 24, 26);
      c.fillStyle = '#6a4a30'; ell(c, 206, y - 160, 22, 18);
      c.strokeStyle = '#a88a5a'; c.lineWidth = 4; c.beginPath(); c.moveTo(200, y - 176); c.quadraticCurveTo(190, y - 220, 220, y - 236); c.moveTo(212, y - 176); c.quadraticCurveTo(232, y - 214, 250, y - 220); c.stroke();
      c.fillStyle = '#3a2a1a'; for (i = 0; i < 4; i++) { var hx2 = [240, 262, 340, 362][i]; ell(c, hx2, y - 6, 14, 6); }
      return [300, y - 8, 76];
    } else if (A.id === 'walrus') {
      var gx = 300 + (k ? Math.sin(t * 1.4) * 30 : 0);
      c.fillStyle = '#8a5a48'; c.beginPath(); c.ellipse(gx, 200, 150, 44, 0, 0, TAU); c.fill();
      c.beginPath(); c.moveTo(gx + 140, 200); c.lineTo(gx + 190, 170); c.lineTo(gx + 186, 232); c.closePath(); c.fill();
      c.fillStyle = '#a8705a'; ell(c, gx - 136, 196, 40, 34);
      c.fillStyle = '#f4f0e0'; c.fillRect(gx - 160, 210, 6, 44); c.fillRect(gx - 144, 212, 6, 44);
      c.fillStyle = '#2a2a2a'; ell(c, gx - 150, 182, 3.5, 3.5);
      return [gx, 200, 150];
    } else if (A.id === 'gecko') {
      var cy = 220 - (k ? ((t * 30) % 160) - 80 : 0);
      c.save(); c.translate(300, cy);
      c.fillStyle = '#7ab04a'; ell(c, 0, 0, 22, 70); ell(c, 0, -80, 18, 22);
      c.strokeStyle = '#7ab04a'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 60); c.quadraticCurveTo(20, 110, -6, 150); c.stroke();
      c.lineWidth = 8; var F = [[-1, -36], [1, -36], [-1, 40], [1, 40]];
      for (i = 0; i < F.length; i++) { var sx = F[i][0], fy = F[i][1]; c.beginPath(); c.moveTo(sx * 14, fy); c.lineTo(sx * 48, fy - 16); c.stroke(); c.fillStyle = '#9ad06a'; for (var tq = 0; tq < 4; tq++) ell(c, sx * 48 + Math.cos(-1.2 + tq * 0.8) * 12 * sx, fy - 16 + Math.sin(-1.2 + tq * 0.8) * 12, 5, 5); }
      c.lineCap = 'butt'; c.fillStyle = '#2a2a2a'; ell(c, -8, -88, 3.5, 3.5); ell(c, 8, -88, 3.5, 3.5);
      c.restore();
      return [348, cy - 52, 30];
    }
    return [x, y - 60, 60];
  }
  /* what the feature does, shown once she has answered */
  function effect(c, A, f, t, P) {
    var k = ease(f / 0.5), i;
    if (A.use === 'warm') {
      /* snowflakes fall, and a warm glow stays round the animal */
      c.fillStyle = '#ffffff'; for (i = 0; i < 24; i++) ell(c, (hz(i, 3) * CW + t * 8) % CW, (hz(i, 4) * 300 + t * 50) % 300, 3, 3);
      c.save(); c.globalAlpha = 0.35 * k; c.fillStyle = '#ffb040'; ell(c, P[0], P[1], P[2] * 1.4, P[2] * 1.1); c.restore();
    } else if (A.use === 'cool') {
      /* heat drifts away as wavy lines */
      c.strokeStyle = 'rgba(232,90,40,' + (0.7 * k) + ')'; c.lineWidth = 3;
      for (i = 0; i < 5; i++) { var a = -Math.PI / 2 + (i - 2) * 0.45, d = P[2] + 10 + ((t * 40 + i * 20) % 60); var sx = P[0] + Math.cos(a) * d, sy = P[1] + Math.sin(a) * d; c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(sx + 6, sy - 8, sx, sy - 16); c.quadraticCurveTo(sx - 6, sy - 24, sx, sy - 32); c.stroke(); }
    } else if (A.use === 'hide') {
      /* it fades into its surroundings */
      c.save(); c.globalAlpha = 0.6 * k * (0.75 + 0.25 * Math.sin(t * 2));
      if (A.id === 'stick') { c.fillStyle = '#d8ecc8'; c.fillRect(280, 160, 240, 100); c.strokeStyle = '#6a5a30'; c.lineWidth = 7; c.beginPath(); c.moveTo(300, 210); c.lineTo(460, 196); c.stroke(); }
      else { c.fillStyle = '#f4f8fc'; ell(c, P[0], P[1], P[2] * 1.3, P[2] * 0.9); }
      c.restore();
    } else if (A.use === 'move') {
      /* little arrows the way it goes */
      c.strokeStyle = 'rgba(40,110,200,' + (0.8 * k) + ')'; c.lineWidth = 4; c.lineCap = 'round';
      var dir = A.id === 'gecko' ? [0, -1] : A.id === 'walrus' ? [-1, 0] : [-1, 0];
      for (i = 0; i < 3; i++) { var bx = (A.id === 'gecko' ? 420 : 150 + i * 46), by = (A.id === 'gecko' ? 280 - i * 46 : A.id === 'walrus' ? 300 : 340); c.beginPath(); c.moveTo(bx - dir[0] * 12 + dir[1] * 10, by - dir[1] * 12 + dir[0] * 10); c.lineTo(bx, by); c.lineTo(bx - dir[0] * 12 - dir[1] * 10, by - dir[1] * 12 - dir[0] * 10); c.stroke(); }
      c.lineCap = 'butt';
    }
  }
  function label(c, text, x, y) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 16;
    c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }

  /* ------------------------------------------------------------------ */
  var AD = GG.Adapt = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, adapt: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    ANIMALS: ANIMALS, USES: USES, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 77, 300, -1180, 4, true, 2); },
    labelOf: function () { return ['WHY', 'animal album']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the animal album' : 'Tap to look at today\u2019s animal album';
    },

    /* ---------- in the world ---------- */
    /* a table with a big open album on it, a fox on one page. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#5a7a3a'; c.fillRect(-18, -34, 36, 21);
        c.fillStyle = '#fbf6e8'; c.fillRect(-16, -32, 15.5, 17); c.fillRect(0.5, -32, 15.5, 17);
        c.fillStyle = '#e8c890'; ell(c, -8, -22, 5, 3); ell(c, -12, -26, 2.6, 2.4);
        c.fillStyle = '#e8c890'; c.beginPath(); c.moveTo(-14, -27); c.lineTo(-15, -31); c.lineTo(-12, -28); c.fill();
        c.fillStyle = '#9a9aa2'; ell(c, 8, -23, 5, 3.4); ell(c, 4, -26, 2.8, 2.6);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('ad-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var A = v.run || (v.stage === 'guess' ? this.nextAnimal() : null), t = -1;
      if (!A && v.last) A = animalOf(v.last);
      if (!A) A = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === A.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000, play = t >= 0;
      c.save();
      backdrop(c, A.at, tt);
      var P = animal(c, A, play ? 1 : 0, play ? t : tt);
      if (play) effect(c, A, f, t, P); else ring(c, P[0], P[1], P[2], tt);
      if (!play) { c.fillStyle = '#e09a10'; c.font = '800 48px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 540, 110); }
      c.restore();
      if (t >= RUN) {
        var ok = G[A.id] === A.use;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(useOf(A.use).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, A.name, 300, CH - 24);
      /* the three animals along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === A ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.use; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(AD, {
    key: 'adapt', pre: 'ad', per: PER_DAY, order: order, qs: QS, facts: GG.ADAPT_FACTS, next: 'nextAnimal',
    right: function (T) { return T.use; },
    choices: function () { return USES.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'An adaptation is a feature that helps an animal survive where it lives. Each page has one circled. ' : '') +
        'Page ' + n + ' of 3: ' + T.ask + ' How does it help?';
    },
    run: 'Watch it help\u2026', more: 'And a question about adaptations:',
    rest: 'Those were today\u2019s three pages. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three pages for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the animal album: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(AD, { key: 'adapt', pre: 'ad', hint: 'Near here there is an animal album. How does each feature help?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
