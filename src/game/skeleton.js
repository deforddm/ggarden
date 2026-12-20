/* Guin's Garden - v1.123: Skeletons

   A table with a light box, like the ones doctors use to look at X-rays.
   Each day three puzzles come up, one at a time, from two kinds. Some are
   about the human skeleton: an organ lights up, the brain, the heart, the
   lungs or the spinal cord, and she says which bones protect it, the skull,
   the rib cage or the spine. Others are about animals: a snake, a robin, a
   beetle, an ant, an earthworm or a jellyfish, and she says whether it has
   a skeleton inside, a hard outside (an exoskeleton), or no bones at all.
   Then the X-ray shows the answer.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "The human skeleton: protection":
     "The skull protects the brain"; "The rib cage protects organs such as
     the heart and lungs"; "The spine protects the spinal cord"; "Despite
     being strong and solid, anyone can break a bone"; the skull is "the
     name for the bones of the head"; the rib cage is bones that protect
     your organs and attach to the spine; the spine is the backbone;
     misconception: "Children may think that bones are unbreakable".
   - Oak, "The human skeleton: support": a skeleton "is the set of bones
     inside an animal's body that supports its shape, helps it move, and
     protects important parts"; "X-rays show us what our bones look like";
     the skeleton supports our body, which would be floppy without it.
   - Oak, "Animal skeletons": an endoskeleton is a skeleton inside the
     body; a vertebrate is an animal with an internal skeleton, including a
     spine; all vertebrates have a spine; birds' bones are hollow and light;
     misconception: that bendy animals such as snakes and eels have no
     spine.
   - Oak, "Animals without bones": some animals have no bones; animals
     without bones, including a spine, are invertebrates; an exoskeleton is
     a hard outer layer that covers, supports and protects an invertebrate's
     body; some invertebrates, such as worms and jellyfish, have bodies
     filled with fluid.
   - Smithsonian National Museum of Natural History, "What is an insect?":
     "Arthropods are animals with exoskeletons, which is a hard outer
     covering and jointed legs"; insects are arthropods.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of seven questions answered (one a day, after the three).
   Saved: Save.data.skeleton = { days, right (days with all three right),
   best, day, got (that day's answers: puzzle id -> 'skull', 'ribs',
   'spine', 'inside', 'outside' or 'fluid'), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the water cycle */
  var WAIT = 1575;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  /* the middle of the light box */
  var BX = 300;

  var BONES = [
    { id: 'skull', name: 'The skull' },
    { id: 'ribs', name: 'The rib cage' },
    { id: 'spine', name: 'The spine' }
  ];
  var BODIES = [
    { id: 'inside', name: 'A skeleton inside' },
    { id: 'outside', name: 'A hard outside' },
    { id: 'fluid', name: 'No bones at all' }
  ];
  var PUZZLES = [
    { id: 'brain', kind: 'body', name: 'The brain', ans: 'skull',
      ask: 'The brain is lit up. It is soft, and very important. Which bones protect it?',
      says: 'The skull! The skull is the name for the bones of the head, and it protects the brain.' },
    { id: 'heart', kind: 'body', name: 'The heart', ans: 'ribs',
      ask: 'The heart is lit up, in the chest. Which bones protect it?',
      says: 'The rib cage! The ribs curve round the chest and protect organs such as the heart and lungs.' },
    { id: 'lungs', kind: 'body', name: 'The lungs', ans: 'ribs',
      ask: 'The lungs are lit up, in the chest too. Which bones protect them?',
      says: 'The rib cage! It protects the lungs as well as the heart, and the ribs attach to the spine at the back.' },
    { id: 'cord', kind: 'body', name: 'The spinal cord', ans: 'spine',
      ask: 'The spinal cord is lit up, running down the middle of the back. Which bones protect it?',
      says: 'The spine! The spine, or backbone, is a column of bones, and it protects the spinal cord inside it.' },
    { id: 'snake', kind: 'animal', name: 'A snake', ans: 'inside',
      ask: 'A snake is long and bendy, with no legs. What holds its body up?',
      says: 'A skeleton inside! A snake is bendy, but it has a spine inside, with lots of ribs. It is a vertebrate.' },
    { id: 'robin', kind: 'animal', name: 'A robin', ans: 'inside',
      ask: 'A robin hops about and flies. What holds its body up?',
      says: 'A skeleton inside! A bird is a vertebrate, with a spine inside. Its bones are hollow and light.' },
    { id: 'beetle', kind: 'animal', name: 'A beetle', ans: 'outside',
      ask: 'A beetle has six legs and a shiny back. What holds its body up?',
      says: 'A hard outside! A beetle is an insect, and insects have an exoskeleton: a hard outer covering, with jointed legs.' },
    { id: 'ant', kind: 'animal', name: 'An ant', ans: 'outside',
      ask: 'An ant has six legs and three parts to its body. What holds its body up?',
      says: 'A hard outside! An ant is an insect too. Its exoskeleton covers, supports and protects its body.' },
    { id: 'worm', kind: 'animal', name: 'An earthworm', ans: 'fluid',
      ask: 'An earthworm is soft and stretchy, with no legs. What holds its body up?',
      says: 'No bones at all! An earthworm is an invertebrate. Instead of bones, its body is filled with fluid.' },
    { id: 'jelly', kind: 'animal', name: 'A jellyfish', ans: 'fluid',
      ask: 'A jellyfish floats in the sea, soft and wobbly. What holds its body up?',
      says: 'No bones at all! A jellyfish is an invertebrate, and its body is filled with fluid.' }
  ];
  /* the answer shows for this long, then the picture holds */
  var RUN = 3.0, HOLD = 2.4;

  var QS = [
    { id: 'skull', q: 'Which bones protect the brain?',
      opts: ['The skull', 'The rib cage', 'The spine'], right: 0,
      why: 'The skull is the name for the bones of the head, and it protects the brain.' },
    { id: 'ribs', q: 'Which two organs does the rib cage protect?',
      opts: ['The heart and lungs', 'The brain and eyes', 'The stomach and legs'], right: 0,
      why: 'The rib cage protects organs such as the heart and lungs.' },
    { id: 'spine', q: 'What does the spine protect?',
      opts: ['The spinal cord', 'The brain', 'The heart'], right: 0,
      why: 'The spine, or backbone, protects the spinal cord.' },
    { id: 'break', q: 'Can bones break?',
      opts: ['Yes, they are strong but they can break', 'No, bones never break', 'Only in birds'], right: 0,
      why: 'Bones are strong and solid, but anyone can break a bone. An X-ray shows a doctor what the bones look like.' },
    { id: 'exo', q: 'What is an exoskeleton?',
      opts: ['A hard outer covering', 'Bones inside the body', 'A body filled with fluid'], right: 0,
      why: 'An exoskeleton is a hard outer layer that covers, supports and protects an animal like an insect.' },
    { id: 'fluid', q: 'What do earthworms and jellyfish have instead of bones?',
      opts: ['Bodies filled with fluid', 'A hard shell', 'Hollow bones'], right: 0,
      why: 'Some invertebrates, like worms and jellyfish, have no bones: their bodies are filled with fluid.' },
    { id: 'jobs', q: 'What does a skeleton do?',
      opts: ['Supports, protects and helps us move', 'Helps us taste food', 'Keeps us warm'], right: 0,
      why: 'A skeleton supports the body\u2019s shape, helps it move, and protects important parts.' }
  ];

  GG.SKELETON_FACTS = [
    'A skeleton is the set of bones inside an animal\u2019s body. It supports its shape, helps it move, and protects important parts. Without it, we would be floppy.',
    'The skull is the bones of the head, and it protects the brain.',
    'The rib cage protects organs such as the heart and lungs. The ribs attach to the spine.',
    'The spine, or backbone, protects the spinal cord.',
    'Bones are strong and solid, but anyone can break a bone. An X-ray shows what our bones look like.',
    'Vertebrates have a skeleton inside, with a spine, even bendy ones like snakes and eels. Birds\u2019 bones are hollow and light.',
    'Insects, like beetles and ants, have an exoskeleton: a hard outer covering, with jointed legs.',
    'Some invertebrates, like earthworms and jellyfish, have no bones at all: their bodies are filled with fluid.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function puzzleOf(id) { for (var i = 0; i < PUZZLES.length; i++) if (PUZZLES[i].id === id) return PUZZLES[i]; return null; }
  function choicesOf(P) { return P.kind === 'body' ? BONES : BODIES; }
  function nameOf(P, id) { var L = choicesOf(P); for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i].name; return ''; }
  /* today's three, in the day's own order: at least one of each kind, never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('skeleton-order', PUZZLES.length) : PUZZLES.map(function (x, i) { return i; }), out = [], skip = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var P = PUZZLES[o[i]];
      var kinds = out.map(function (U) { return U.kind; }), sameAns = out.filter(function (U) { return U.ans === P.ans; }).length;
      if (sameAns >= 1 || (out.length === PER_DAY - 1 && kinds.every(function (k) { return k === P.kind; }))) { skip.push(P); continue; }
      out.push(P);
    }
    for (i = 0; out.length < PER_DAY && i < skip.length; i++) out.push(skip[i]);
    return out;
  }
  function label(c, s, x, y, col) {
    c.fillStyle = col || '#e8f0ff'; c.font = '700 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(s, x, y, 170);
  }

  /* the human skeleton on the light box; lit: the bones that glow (0 to 1), organ: the organ shown */
  function drawHuman(c, organ, litId, lit) {
    var x = BX, i, k;
    var bone = 'rgba(225,235,250,0.85)', glow = 'rgba(255,214,90,' + (0.5 + 0.5 * lit).toFixed(3) + ')';
    var col = function (id) { return litId === id && lit > 0 ? glow : bone; };
    /* the organs, behind the bones */
    if (organ === 'lungs') { c.fillStyle = 'rgba(255,140,160,0.9)'; ell(c, x - 24, 178, 20, 34); ell(c, x + 24, 178, 20, 34); }
    else { c.fillStyle = 'rgba(255,150,170,0.18)'; ell(c, x - 24, 178, 20, 34); ell(c, x + 24, 178, 20, 34); }
    c.fillStyle = organ === 'heart' ? 'rgba(235,60,80,0.95)' : 'rgba(235,60,80,0.2)'; ell(c, x + 8, 186, 13, 15, 0.4);
    c.fillStyle = organ === 'brain' ? 'rgba(255,150,180,0.95)' : 'rgba(255,150,180,0.2)'; ell(c, x, 74, 24, 18);
    c.strokeStyle = organ === 'cord' ? 'rgba(255,130,100,1)' : 'rgba(255,130,100,0.25)'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(x, 112); c.lineTo(x, 262); c.stroke();
    /* the skull and jaw */
    c.strokeStyle = col('skull'); c.lineWidth = litId === 'skull' && lit > 0 ? 6 : 4;
    c.beginPath(); c.arc(x, 76, 30, Math.PI * 0.85, Math.PI * 2.15); c.stroke();
    c.beginPath(); c.moveTo(x - 26, 92); c.quadraticCurveTo(x, 122, x + 26, 92); c.stroke();
    c.fillStyle = 'rgba(20,30,60,0.9)'; ell(c, x - 11, 80, 6, 5); ell(c, x + 11, 80, 6, 5);
    /* the spine */
    c.fillStyle = col('spine');
    for (i = 0; i < 15; i++) { var vy = 112 + i * 10.5; c.fillRect(x - 7, vy, 14, 7); }
    /* collarbones, ribs */
    c.strokeStyle = bone; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x - 6, 128); c.lineTo(x - 58, 124); c.moveTo(x + 6, 128); c.lineTo(x + 58, 124); c.stroke();
    c.strokeStyle = col('ribs'); c.lineWidth = litId === 'ribs' && lit > 0 ? 5 : 3;
    for (k = 0; k < 6; k++) {
      var ry = 140 + k * 13, w = 46 - Math.abs(k - 2) * 3;
      c.beginPath(); c.moveTo(x - 6, ry); c.bezierCurveTo(x - w - 6, ry - 6, x - w - 8, ry + 18, x - 10, ry + 22); c.stroke();
      c.beginPath(); c.moveTo(x + 6, ry); c.bezierCurveTo(x + w + 6, ry - 6, x + w + 8, ry + 18, x + 10, ry + 22); c.stroke();
    }
    /* arms, pelvis, legs */
    c.strokeStyle = bone; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 60, 128); c.lineTo(x - 74, 204); c.lineTo(x - 82, 266);
    c.moveTo(x + 60, 128); c.lineTo(x + 74, 204); c.lineTo(x + 82, 266);
    c.moveTo(x - 20, 290); c.lineTo(x - 26, 340); c.lineTo(x - 28, 384);
    c.moveTo(x + 20, 290); c.lineTo(x + 26, 340); c.lineTo(x + 28, 384);
    c.stroke();
    c.fillStyle = bone;
    c.beginPath(); c.moveTo(x - 8, 268); c.quadraticCurveTo(x - 46, 258, x - 40, 286); c.quadraticCurveTo(x - 20, 300, x, 290);
    c.quadraticCurveTo(x + 20, 300, x + 40, 286); c.quadraticCurveTo(x + 46, 258, x + 8, 268); c.closePath(); c.fill();
    ell(c, x - 86, 274, 7, 9); ell(c, x + 86, 274, 7, 9);
  }

  /* an animal as it looks (look = 1) or seen through the X-ray (look = 0) */
  function drawAnimal(c, P, xray) {
    var i, x = BX, y = 220;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (P.id === 'snake') {
      var pts = [];
      for (i = 0; i <= 40; i++) { var t = i / 40; pts.push([x - 190 + t * 380, y + Math.sin(t * TAU * 1.6) * 46]); }
      c.strokeStyle = xray ? 'rgba(80,110,150,0.5)' : '#6a9a3a'; c.lineWidth = 26;
      c.beginPath(); pts.forEach(function (p, j) { if (j) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke();
      if (!xray) { c.fillStyle = '#4a7a2a'; for (i = 2; i < 40; i += 3) ell(c, pts[i][0], pts[i][1], 5, 4); c.fillStyle = '#6a9a3a'; ell(c, x + 198, pts[40][1], 18, 13); c.fillStyle = '#222'; ell(c, x + 204, pts[40][1] - 4, 2.5, 2.5); }
      else {
        c.strokeStyle = 'rgba(235,240,255,0.95)'; c.lineWidth = 3;
        c.beginPath(); pts.forEach(function (p, j) { if (j) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke();
        for (i = 1; i < 40; i++) {
          var a = Math.atan2(pts[i + 1][1] - pts[i - 1][1], pts[i + 1][0] - pts[i - 1][0]) + Math.PI / 2;
          c.beginPath(); c.moveTo(pts[i][0] - Math.cos(a) * 10, pts[i][1] - Math.sin(a) * 10); c.lineTo(pts[i][0] + Math.cos(a) * 10, pts[i][1] + Math.sin(a) * 10); c.stroke();
        }
        c.fillStyle = 'rgba(235,240,255,0.95)'; ell(c, x + 198, pts[40][1], 12, 8);
      }
    } else if (P.id === 'robin') {
      if (!xray) {
        c.fillStyle = '#8a6040'; ell(c, x, y, 64, 46); ell(c, x + 50, y - 40, 30, 28);
        c.fillStyle = '#e0602a'; ell(c, x + 34, y - 8, 34, 32);
        c.fillStyle = '#6a4a30'; c.beginPath(); c.moveTo(x - 40, y - 20); c.lineTo(x - 110, y - 4); c.lineTo(x - 50, y + 12); c.closePath(); c.fill();
        c.fillStyle = '#222'; ell(c, x + 60, y - 48, 4, 4);
        c.fillStyle = '#e0b030'; c.beginPath(); c.moveTo(x + 78, y - 44); c.lineTo(x + 96, y - 40); c.lineTo(x + 78, y - 36); c.closePath(); c.fill();
        c.strokeStyle = '#8a6040'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 6, y + 40); c.lineTo(x - 10, y + 92); c.moveTo(x + 14, y + 40); c.lineTo(x + 12, y + 92); c.stroke();
      } else {
        c.fillStyle = 'rgba(80,110,150,0.45)'; ell(c, x, y, 64, 46); ell(c, x + 50, y - 40, 30, 28);
        c.strokeStyle = 'rgba(235,240,255,0.95)'; c.fillStyle = 'rgba(235,240,255,0.95)'; c.lineWidth = 3;
        c.beginPath(); c.arc(x + 52, y - 42, 18, 0, TAU); c.stroke();
        c.beginPath(); c.moveTo(x + 40, y - 26); c.quadraticCurveTo(x, y - 14, x - 60, y - 4); c.stroke();
        for (i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x + 20 - i * 14, y - 18 + i * 2); c.quadraticCurveTo(x + 14 - i * 14, y + 10, x + 22 - i * 12, y + 26); c.stroke(); }
        c.beginPath(); c.moveTo(x + 10, y - 22); c.lineTo(x - 30, y - 34); c.lineTo(x - 90, y - 10); c.stroke();
        c.beginPath(); c.moveTo(x - 6, y + 24); c.lineTo(x - 10, y + 92); c.moveTo(x + 14, y + 24); c.lineTo(x + 12, y + 92); c.stroke();
      }
    } else if (P.id === 'beetle' || P.id === 'ant') {
      var shell = xray ? 'rgba(255,214,90,0.95)' : (P.id === 'beetle' ? '#2a6a4a' : '#5a2a1a');
      var body = P.id === 'beetle' ? [[x - 10, y, 70, 48], [x + 74, y, 20, 18]] : [[x - 70, y + 4, 52, 30], [x + 6, y, 22, 16], [x + 54, y - 4, 22, 20]];
      /* legs, jointed */
      c.strokeStyle = xray ? 'rgba(255,214,90,0.95)' : '#222'; c.lineWidth = 4;
      for (i = 0; i < 3; i++) {
        var lx = (P.id === 'beetle' ? x - 30 : x - 4) + i * (P.id === 'beetle' ? 22 : 10);
        c.beginPath(); c.moveTo(lx, y - 10); c.lineTo(lx - 20 + i * 10, y - 62); c.lineTo(lx - 36 + i * 22, y - 80); c.stroke();
        c.beginPath(); c.moveTo(lx, y + 10); c.lineTo(lx - 20 + i * 10, y + 62); c.lineTo(lx - 36 + i * 22, y + 80); c.stroke();
      }
      body.forEach(function (b) {
        if (xray) { c.fillStyle = 'rgba(80,110,150,0.25)'; ell(c, b[0], b[1], b[2], b[3]); c.strokeStyle = shell; c.lineWidth = 6; c.beginPath(); c.ellipse(b[0], b[1], b[2], b[3], 0, 0, TAU); c.stroke(); }
        else { c.fillStyle = shell; ell(c, b[0], b[1], b[2], b[3]); c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, b[0] - b[2] * 0.3, b[1] - b[3] * 0.4, b[2] * 0.4, b[3] * 0.2); }
      });
      if (P.id === 'beetle' && !xray) { c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 58, y); c.lineTo(x - 78, y); c.stroke(); }
      c.strokeStyle = xray ? 'rgba(255,214,90,0.95)' : '#222'; c.lineWidth = 3;
      var hx = P.id === 'beetle' ? x + 88 : x + 70;
      c.beginPath(); c.moveTo(hx, y - 8); c.quadraticCurveTo(hx + 20, y - 40, hx + 40, y - 46); c.moveTo(hx, y + 8); c.quadraticCurveTo(hx + 20, y + 40, hx + 40, y + 46); c.stroke();
    } else if (P.id === 'worm') {
      var wp = [];
      for (i = 0; i <= 30; i++) { var u = i / 30; wp.push([x - 170 + u * 340, y + Math.sin(u * TAU) * 30]); }
      c.strokeStyle = xray ? 'rgba(80,110,150,0.6)' : '#d88a8a'; c.lineWidth = 30;
      c.beginPath(); wp.forEach(function (p, j) { if (j) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke();
      if (xray) { c.strokeStyle = 'rgba(90,170,255,0.9)'; c.lineWidth = 20; c.beginPath(); wp.forEach(function (p, j) { if (j) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }
      else { c.strokeStyle = 'rgba(150,70,70,0.5)'; c.lineWidth = 2; for (i = 1; i < 30; i++) { c.beginPath(); c.moveTo(wp[i][0], wp[i][1] - 14); c.lineTo(wp[i][0], wp[i][1] + 14); c.stroke(); } c.fillStyle = '#c87070'; ell(c, wp[9][0], wp[9][1], 20, 17); }
    } else {
      /* the jellyfish */
      c.fillStyle = xray ? 'rgba(90,170,255,0.75)' : 'rgba(220,150,220,0.75)';
      c.beginPath(); c.moveTo(x - 80, y); c.bezierCurveTo(x - 80, y - 110, x + 80, y - 110, x + 80, y); c.quadraticCurveTo(x, y + 14, x - 80, y); c.fill();
      c.strokeStyle = xray ? 'rgba(90,170,255,0.75)' : 'rgba(200,120,200,0.8)'; c.lineWidth = 4;
      for (i = 0; i < 7; i++) { var tx = x - 60 + i * 20; c.beginPath(); c.moveTo(tx, y + 6); c.bezierCurveTo(tx - 12, y + 50, tx + 12, y + 90, tx - 4, y + 130); c.stroke(); }
    }
  }

  /* ------------------------------------------------------------------ */
  var XR = GG.Skeleton = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, skeleton: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PUZZLES: PUZZLES, BONES: BONES, BODIES: BODIES, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, choicesOf: choicesOf,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 51, 300, 1180, 4, true, 2); },
    labelOf: function () { return ['BONES', 'skeleton table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the skeleton table' : 'Tap to look at today\u2019s skeleton table';
    },

    /* ---------- in the world ---------- */
    /* a table with a glowing light box and an X-ray on it, painted once */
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
        c.fillStyle = '#5a6a7a'; c.fillRect(-15, -36, 30, 22);
        c.fillStyle = '#1a2a4a'; c.fillRect(-13, -34, 26, 18);
        c.strokeStyle = '#e8f0ff'; c.lineWidth = 0.9;
        c.beginPath(); c.arc(0, -30, 2.6, 0, TAU); c.moveTo(0, -27); c.lineTo(0, -19); c.stroke();
        for (var i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-0.5, -25.5 + i * 2); c.lineTo(-4, -24 + i * 2); c.moveTo(0.5, -25.5 + i * 2); c.lineTo(4, -24 + i * 2); c.stroke(); }
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('xr-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* which puzzle is on show: the one running, else the next, else the last one done */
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
      if (P.kind === 'body') {
        /* the light box, glowing blue, with the skeleton on it; the right bones light up */
        c.fillStyle = '#1a2a4a'; c.fillRect(0, 0, CW, CH);
        c.fillStyle = 'rgba(120,170,255,0.12)'; ell(c, BX, 220, 220, 200);
        /* the skeleton is drawn a little smaller, below the line along the top */
        var ty = function (y) { return 70 + (y - 46) * 0.88; };
        c.save(); c.translate(BX, 70); c.scale(0.88, 0.88); c.translate(-BX, -46);
        drawHuman(c, P.id, P.ans, t < 0 ? 0 : k);
        c.restore();
        var on = { brain: [BX + 110, ty(74)], heart: [BX + 120, ty(186)], lungs: [BX - 120, ty(160)], cord: [BX + 132, ty(240)] }[P.id];
        label(c, P.name.replace(/^The /, '').toLowerCase(), on[0], on[1], '#ffc0a8');
        if (t >= 0 && k > 0.5) label(c, nameOf(P, P.ans).replace(/^The /, '').toLowerCase(), BX - 120, ty(P.ans === 'skull' ? 76 : P.ans === 'ribs' ? 212 : 290), '#ffd65a');
      } else {
        /* the animal on a pale board; the X-ray slides across and shows what is inside */
        c.fillStyle = '#e8eef4'; c.fillRect(0, 0, CW, CH);
        c.fillStyle = '#d0dae4'; c.fillRect(0, 330, CW, CH - 330);
        drawAnimal(c, P, false);
        if (t >= 0) {
          var wx = CW * k;
          c.save(); c.beginPath(); c.rect(0, 0, wx, CH); c.clip();
          c.fillStyle = '#1a2a4a'; c.fillRect(0, 0, CW, CH);
          drawAnimal(c, P, true);
          c.restore();
          if (k < 1) { c.fillStyle = 'rgba(120,170,255,0.8)'; c.fillRect(wx - 3, 0, 6, CH); }
          if (k > 0.9) label(c, P.ans === 'inside' ? 'bones inside' : P.ans === 'outside' ? 'hard exoskeleton' : 'filled with fluid', BX, 356, '#ffd65a');
        }
      }
      if (t >= 0 && f >= 1) {
        var said = this.got()[P.id], ok = said === P.ans;
        c.fillStyle = 'rgba(255,255,255,0.9)'; c.fillRect(170, 40, 260, 30);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(nameOf(P, P.ans) + (ok ? '  \u2713' : '  \u2717'), 300, 56, 240);
      }
      /* the three puzzles along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.85)' : 'rgba(255,255,255,0.85)';
        c.fillRect(tx - 92, 6, 184, 24);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, done ? tx - 10 : tx, 18, done ? 160 : 174);
        if (done) { var ok2 = G[o2.id] === o2.ans; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', tx + 78, 18); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.2)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(XR, {
    key: 'skeleton', pre: 'xr', per: PER_DAY, order: order, qs: QS, facts: GG.SKELETON_FACTS, next: 'nextPuzzle',
    right: function (P) { return P.ans; },
    choices: function (P) { return choicesOf(P).map(function (b) { return { id: b.id, label: b.name }; }); },
    ask: function (n, P) {
      return (n === 1 ? 'A skeleton supports a body, helps it move, and protects important parts, and an X-ray shows the bones. ' : '') +
        'Puzzle ' + n + ' of 3: ' + P.ask;
    },
    run: 'The X-ray shows\u2026', more: 'And a question about skeletons:',
    rest: 'Those were today\u2019s three puzzles. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three puzzles for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the skeleton table: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(XR, { key: 'skeleton', pre: 'xr', hint: 'Near here there is a table with a light box for looking at X-rays. Which bones protect what?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
