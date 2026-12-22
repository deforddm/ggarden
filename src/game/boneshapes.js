/* Guin's Garden - v1.215: Long, short, flat or irregular?

   A bone board: a small skeleton standing beside a close-up frame. Each
   day three cards come up, one at a time, out of twelve: the thigh bone,
   the upper arm bone, the shin bone and the finger bones; the wrist bones
   and the ankle bones; the skull, a shoulder blade, the breastbone and
   the ribs; a vertebra and the face bones around the sinuses. The
   close-up shows the bone's shape, and she says which kind of bone it is:
   long, short, flat or irregular. Then that bone glows on the skeleton.
   Every fact was checked (December 2026):
   - OpenStax, Anatomy and Physiology 2e, 6.2 "Bone Classification":
     bones are classified by shape as long, short, flat, irregular or
     sesamoid; a long bone is cylinder-like, longer than it is wide (the
     humerus, ulna and radius of the arm, the femur, tibia and fibula of
     the leg, the metacarpals and metatarsals, and the phalanges of the
     fingers and toes), and long bones act as levers, moving when muscles
     contract; a short bone is cube-like, about equal in length, width and
     thickness, and the only short bones are the carpals of the wrists and
     the tarsals of the ankles, which give stability and support while
     allowing some motion; a flat bone is thin and often curved (the
     cranial bones of the skull, the scapulae or shoulder blades, the
     sternum or breastbone, and the ribs), and flat bones are points of
     attachment for muscles and often protect internal organs; an
     irregular bone has no easily characterized shape (the vertebrae and
     many facial bones, particularly those containing sinuses), and the
     vertebrae support and protect the spinal cord; a sesamoid bone is
     small and round, shaped like a sesame seed, inside a tendon, and the
     patellae (kneecaps) are the only sesamoid bones everyone has.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.boneshapes = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,36,48,0.76)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 4305;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'long', name: 'Long bone', short: 'Long', secret: 'Longer than wide' },
    { id: 'short', name: 'Short bone', short: 'Short', secret: 'Shaped like a cube' },
    { id: 'flat', name: 'Flat bone', short: 'Flat', secret: 'Thin and curved' },
    { id: 'irregular', name: 'Irregular bone', short: 'Irregular', secret: 'No simple shape' }
  ];
  var CARDS = [
    { id: 'femur', k: 'long', name: 'Thigh bone', ask: 'The femur, the bone in your thigh.',
      says: 'Long bone! The femur is longer than it is wide. Long bones work as levers when your muscles pull.' },
    { id: 'humerus', k: 'long', name: 'Upper arm bone', ask: 'The humerus, the bone in your upper arm.',
      says: 'Long bone! The humerus is a long bone, shaped like a tube with a knob at each end.' },
    { id: 'tibia', k: 'long', name: 'Shin bone', ask: 'The tibia, the big bone in your shin.',
      says: 'Long bone! The tibia and the thinner fibula beside it are both long bones.' },
    { id: 'finger', k: 'long', name: 'Finger bones', ask: 'The phalanges, the little bones in each finger.',
      says: 'Long bone! Even little finger bones are long bones, as each is longer than it is wide.' },
    { id: 'wrist', k: 'short', name: 'Wrist bones', ask: 'The carpals, the little block-shaped bones in your wrist.',
      says: 'Short bone! The carpals keep your wrist steady while still letting it move a little.' },
    { id: 'ankle', k: 'short', name: 'Ankle bones', ask: 'The tarsals, the block-shaped bones in your ankle.',
      says: 'Short bone! The tarsals in your ankles and the carpals in your wrists are the only short bones.' },
    { id: 'skull', k: 'flat', name: 'Skull bones', ask: 'The curved bones at the top of your skull.',
      says: 'Flat bone! Flat bones are thin and often curved, and many protect what is inside.' },
    { id: 'scapula', k: 'flat', name: 'Shoulder blade', ask: 'The scapula, your shoulder blade.',
      says: 'Flat bone! The shoulder blade is a flat bone, with room for lots of muscles to attach.' },
    { id: 'sternum', k: 'flat', name: 'Breastbone', ask: 'The sternum, the breastbone in the middle of your chest.',
      says: 'Flat bone! The breastbone is thin and flat, at the front of your chest.' },
    { id: 'ribs', k: 'flat', name: 'Ribs', ask: 'Your ribs, curving round your chest.',
      says: 'Flat bone! Ribs are flat bones, thin and curved round your chest.' },
    { id: 'vertebra', k: 'irregular', name: 'A vertebra', ask: 'A vertebra, one of the bones stacked up to make your spine.',
      says: 'Irregular bone! Vertebrae have no simple shape. They protect the spinal cord inside them.' },
    { id: 'face', k: 'irregular', name: 'Face bones', ask: 'Bones of your face with small air spaces inside them, called sinuses.',
      says: 'Irregular bone! Many face bones, especially those with sinuses, have no simple shape.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'lever', q: 'What do long bones do when your muscles pull on them?',
      opts: ['They act as levers', 'They keep you warm', 'They make sounds'], right: 0,
      why: 'Long bones work as levers, moving when the muscles joined to them pull.' },
    { id: 'short', q: 'Where are the only short bones in your body?',
      opts: ['Wrists and ankles', 'Skull and ribs', 'Arms and legs'], right: 0,
      why: 'The only short bones are the carpals in your wrists and the tarsals in your ankles.' },
    { id: 'flat', q: 'What is a flat bone usually like?',
      opts: ['Thin and curved', 'Round like a ball', 'Long like a tube'], right: 0,
      why: 'Flat bones are thin and often curved, like your skull bones and ribs.' },
    { id: 'cord', q: 'What do your vertebrae protect?',
      opts: ['The spinal cord', 'The fingernails', 'The kneecaps'], right: 0,
      why: 'The vertebrae, stacked up as your spine, protect the spinal cord inside them.' },
    { id: 'knee', q: 'What kind of bone is your kneecap?',
      opts: ['A sesamoid bone', 'A long bone', 'An irregular bone'], right: 0,
      why: 'Your kneecap is a sesamoid bone: small and round, inside a tendon.' },
    { id: 'cube', q: 'What shape is a short bone?',
      opts: ['About as long as it is wide', 'Much longer than it is wide', 'Thin, flat and curved'], right: 0,
      why: 'Short bones are shaped like little cubes, about as long as they are wide.' },
    { id: 'muscle', q: 'How do flat bones like the shoulder blade help your muscles?',
      opts: ['Muscles can attach to them', 'They make muscles grow', 'They hide muscles'], right: 0,
      why: 'Flat bones give muscles a place to attach.' },
    { id: 'femur', q: 'Which of these is a long bone?',
      opts: ['The femur in your thigh', 'A vertebra in your spine', 'A carpal in your wrist'], right: 0,
      why: 'The femur, your thigh bone, is a long bone. Vertebrae are irregular and carpals are short.' }
  ];
  GG.BONE_SHAPE_FACTS = [
    'Bones are sorted by their shape: long, short, flat, irregular and sesamoid.',
    'A long bone is longer than it is wide, like a tube. Your thigh bone, the femur, is one.',
    'Long bones work as levers. They move when the muscles joined to them pull.',
    'Your fingers and toes have long bones too, called phalanges.',
    'Short bones are about as long as they are wide, like little cubes. The only ones are in your wrists and ankles.',
    'Short bones keep your wrists and ankles steady, while still letting them move a little.',
    'Flat bones are thin and often curved, like your skull bones, shoulder blades, breastbone and ribs.',
    'Flat bones give muscles a place to attach, and many protect what is inside.',
    'Irregular bones have no simple shape. Your vertebrae are irregular, and they protect your spinal cord.',
    'A sesamoid bone is small and round, and sits inside a tendon. Your kneecaps are sesamoid bones.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('boneshapes', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var PX0 = 22, PX1 = 182, PY0 = 56, PY1 = 300, PMX = 102, PMY = 178;
  var SX = 300, BONE = '#f2ecde', EDGE = '#8a7e6a';
  /* a long bone from (x0, y0) to (x1, y1): a shaft with a knob at each end */
  function longBone(c, x0, y0, x1, y1, w, col) {
    nib(c, EDGE, w + 3); c.lineCap = 'round'; sline(c, x0, y0, x1, y1);
    nib(c, col, w); sline(c, x0, y0, x1, y1);
    c.fillStyle = EDGE; circ(c, x0, y0, w * 0.95 + 1.5); circ(c, x1, y1, w * 0.95 + 1.5);
    c.fillStyle = col; circ(c, x0, y0, w * 0.95); circ(c, x1, y1, w * 0.95);
  }
  function blocks(c, x, y, s, n, col) {
    for (var i = 0; i < n; i++) {
      var bx = x + (i % 3 - 1) * s * 1.1, by = y + (Math.floor(i / 3) - 1) * s * 1.1;
      c.fillStyle = col; GG.roundRect(c, bx - s / 2, by - s / 2, s, s, s / 4); c.fill();
      nib(c, EDGE, 1.5); c.stroke();
    }
  }
  function plate(c, P, col) { c.fillStyle = col; poly(c, P); nib(c, EDGE, 2); c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.stroke(); }
  function ribs(c, x, y, w, n, gap, col) {
    for (var i = 0; i < n; i++) {
      var yy = y + i * gap, ww = w * (0.8 + 0.2 * Math.sin(Math.PI * (i + 1) / (n + 1)));
      nib(c, EDGE, 6); c.beginPath(); c.ellipse(x, yy, ww, gap * 1.6, 0, Math.PI * 0.12, Math.PI * 0.88, true); c.stroke();
      nib(c, col, 3.5); c.beginPath(); c.ellipse(x, yy, ww, gap * 1.6, 0, Math.PI * 0.12, Math.PI * 0.88, true); c.stroke();
    }
  }
  /* a vertebra seen from above: its round body, and the arch behind it
     with the hole for the spinal cord, a spine and two side wings */
  function vert(c, x, y, s, col) {
    plate(c, [x - 6 * s, y + 4 * s, x - 7 * s, y - 2 * s, x - 14 * s, y - 4 * s, x - 8 * s, y - 6 * s, x - 3 * s, y - 8 * s, x - 1.5 * s, y - 15 * s, x + 1.5 * s, y - 15 * s, x + 3 * s, y - 8 * s, x + 8 * s, y - 6 * s, x + 14 * s, y - 4 * s, x + 7 * s, y - 2 * s, x + 6 * s, y + 4 * s], col);
    c.fillStyle = '#3a3040'; ell(c, x, y - 2 * s, 3.4 * s, 2.8 * s);
    c.fillStyle = col; ell(c, x, y + 6 * s, 7 * s, 5 * s);
    nib(c, EDGE, 2); c.beginPath(); c.ellipse(x, y + 6 * s, 7 * s, 5 * s, 0, 0, TAU); c.stroke();
  }
  /* the little skeleton on the right, part by part, both sides at once;
     each card lights one part. The whole skeleton is painted once and
     kept, and only the part that glows is drawn again over it */
  function both(f) { f(-1); f(1); }
  var PARTS = {
    scapula: function (c, k) { both(function (s) { plate(c, [SX + s * 12, 112, SX + s * 38, 110, SX + s * 32, 146], k); }); },
    humerus: function (c, k) { both(function (s) { longBone(c, SX + s * 44, 116, SX + s * 50, 158, 4, k); }); },
    forearm: function (c, k) { both(function (s) { longBone(c, SX + s * 50, 162, SX + s * 56, 196, 3, k); }); },
    wrist: function (c, k) { both(function (s) { blocks(c, SX + s * 56, 204, 4.5, 6, k); }); },
    finger: function (c, k) { both(function (s) { for (var f = -1; f <= 1; f++) longBone(c, SX + s * (54 + f * 4), 212, SX + s * (56 + f * 6), 228, 1.5, k); }); },
    femur: function (c, k) { both(function (s) { longBone(c, SX + s * 16, 210, SX + s * 20, 252, 5, k); }); },
    knee: function (c, k) { both(function (s) { c.fillStyle = k; circ(c, SX + s * 20, 257, 4); nib(c, EDGE, 1.5); c.beginPath(); c.arc(SX + s * 20, 257, 4, 0, TAU); c.stroke(); }); },
    tibia: function (c, k) { both(function (s) { longBone(c, SX + s * 20, 263, SX + s * 20, 288, 4, k); }); },
    ankle: function (c, k) { both(function (s) { blocks(c, SX + s * 22, 294, 4, 3, k); }); },
    collar: function (c) { both(function (s) { nib(c, EDGE, 3); sline(c, SX, 114, SX + s * 44, 114); }); },
    ribs: function (c, k) { ribs(c, SX, 122, 34, 5, 11, k); },
    sternum: function (c, k) { rect(c, k, SX - 4, 120, 8, 40); nib(c, EDGE, 1.5); c.strokeRect(SX - 4, 120, 8, 40); },
    spine: function (c, k) { for (var i = 0; i < 9; i++) { c.fillStyle = k; GG.roundRect(c, SX - 5, 162 + i * 4.4 - 1, 10, 4, 1.5); c.fill(); } },
    hips: function (c, k) { plate(c, [SX - 26, 196, SX + 26, 196, SX + 18, 214, SX, 208, SX - 18, 214], k); },
    /* the skull: its curved top, then the face below */
    face: function (c, k) {
      c.fillStyle = k; ell(c, SX, 96, 13, 12);
      nib(c, EDGE, 2); c.beginPath(); c.ellipse(SX, 96, 13, 12, 0, 0, Math.PI); c.stroke();
      c.fillStyle = '#3a3040'; circ(c, SX - 6, 90, 3.5); circ(c, SX + 6, 90, 3.5); poly(c, [SX, 95, SX - 2, 100, SX + 2, 100]);
    },
    skull: function (c, k) {
      c.fillStyle = k; c.beginPath(); c.arc(SX, 84, 17, Math.PI * 0.95, Math.PI * 2.05); c.fill();
      nib(c, EDGE, 2); c.beginPath(); c.arc(SX, 84, 17, Math.PI * 0.95, Math.PI * 2.05); c.stroke();
    }
  };
  /* which part each card lights */
  var LIT = { femur: 'femur', humerus: 'humerus', tibia: 'tibia', finger: 'finger', wrist: 'wrist', ankle: 'ankle', skull: 'skull', scapula: 'scapula', sternum: 'sternum', ribs: 'ribs', vertebra: 'spine', face: 'face' };
  function skeleton(c, on, g) {
    GG.dr.still(c, 'screen-boneshapes', 'skel', '', BO._dpr || 1, SX - 80, 60, 160, 250, function (x) {
      for (var p in PARTS) PARTS[p](x, BONE);
    });
    if (on && g > 0) PARTS[on](c, 'rgba(240,176,48,' + (0.35 + 0.65 * g) + ')');
  }
  /* the close-up of each bone, big, in the frame on the left */
  var PICS = {
    femur: function (c) { longBone(c, PMX - 8, 82, PMX + 8, 274, 13, BONE); },
    humerus: function (c) { longBone(c, PMX - 6, 90, PMX + 6, 266, 11, BONE); },
    tibia: function (c) { longBone(c, PMX - 12, 88, PMX - 12, 270, 12, BONE); longBone(c, PMX + 20, 96, PMX + 20, 262, 5, BONE); },
    finger: function (c) { longBone(c, PMX, 92, PMX, 156, 8, BONE); longBone(c, PMX, 170, PMX, 222, 7, BONE); longBone(c, PMX, 236, PMX, 272, 6, BONE); },
    wrist: function (c) { blocks(c, PMX, PMY, 30, 8, BONE); },
    ankle: function (c) { blocks(c, PMX, PMY + 10, 34, 7, BONE); },
    skull: function (c) {
      nib(c, EDGE, 26); c.beginPath(); c.arc(PMX, 230, 62, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      nib(c, BONE, 22); c.beginPath(); c.arc(PMX, 230, 62, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    },
    scapula: function (c) { plate(c, [PMX - 56, 92, PMX + 50, 100, PMX + 8, 270], BONE); nib(c, EDGE, 4); sline(c, PMX - 48, 110, PMX + 44, 126); },
    sternum: function (c) { plate(c, [PMX - 22, 84, PMX + 22, 84, PMX + 16, 124, PMX + 12, 240, PMX, 266, PMX - 12, 240, PMX - 16, 124], BONE); },
    ribs: function (c) { ribs(c, PMX, 112, 70, 4, 34, BONE); },
    vertebra: function (c) { vert(c, PMX, PMY - 20, 5, BONE); },
    face: function (c) {
      plate(c, [PMX - 60, 120, PMX - 20, 100, PMX + 20, 100, PMX + 60, 120, PMX + 50, 200, PMX + 20, 236, PMX - 20, 236, PMX - 50, 200], BONE);
      /* the sinuses: air spaces inside the bone */
      c.setLineDash([4, 3]);
      [[-26, 150, 13, 16], [26, 150, 13, 16], [-22, 198, 16, 12], [22, 198, 16, 12]].forEach(function (A) {
        c.fillStyle = '#d6dce8'; ell(c, PMX + A[0], A[1], A[2], A[3]);
        nib(c, EDGE, 1.5); c.beginPath(); c.ellipse(PMX + A[0], A[1], A[2], A[3], 0, 0, TAU); c.stroke();
      });
      c.setLineDash([]);
    }
  };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#2a2430', '#dcd6e0', true);
    var e = play ? ease(clamp((t - 0.4) / 1.1, 0, 1)) : 0, g = play ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
    GG.dr.backdrop(c, '#f2eef4', '#e4dee8');
    rect(c, '#3a3446', PX0, PY0, PX1 - PX0, PY1 - PY0);
    PICS[C.id](c);
    nib(c, '#9a90a8', 2); c.strokeRect(PX0, PY0, PX1 - PX0, PY1 - PY0);
    if (e > 0) { nib(c, 'rgba(90,80,110,0.5)', 2); c.setLineDash([4, 5]); sline(c, PX1, PMY, PX1 + (SX - 60 - PX1) * e, PMY); c.setLineDash([]); }
    skeleton(c, LIT[C.id], e * (0.6 + 0.4 * g));
    if (play) GG.dr.lateLabel(c, label, t, kindOf(C.k).name.toLowerCase(), SX, 318);
    c.restore();
  }

  /* the key at the side: each kind's own little bone */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#3a3446', x - 16, y - 16, 32, 32);
    if (id === 'long') longBone(c, x - 9, y + 9, x + 9, y - 9, 3, BONE);
    else if (id === 'short') blocks(c, x, y, 8, 4, BONE);
    else if (id === 'flat') { nib(c, BONE, 5); c.beginPath(); c.arc(x, y + 14, 14, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    else vert(c, x, y - 2, 1, BONE);
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which shape?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]); });
  }

  /* ------------------------------------------------------------------ */
  var BO = GG.BoneShapes = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- in the world ---------- */
    /* a little board on a stand with a bone on it. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#3a3446'; c.fillRect(-14, -44, 28, 30);
        longBone(c, -8, -20, 8, -38, 2.5, BONE);
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'bo-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(BO, {
    key: 'boneshapes', pre: 'bo', per: PER_DAY, order: order, qs: QS, facts: GG.BONE_SHAPE_FACTS, next: 'nextCard',
    intro: 'Bones come in different shapes. Long bones are longer than they are wide. Short bones are like little cubes. Flat bones are thin and curved. Irregular bones have no simple shape.',
    q: 'Is it a long, short, flat or irregular bone?',
    run: 'Watch the skeleton\u2026', more: 'And a question about bones:',
    at: 'the bone board'
  });
  GG.tableBase(BO, { label: ['BONES', 'bone board'], prompt: ['Tap to sort bones by their shape', 'Tap to look at today\u2019s bone cards'], spot: [142, -1180, 300, 5, true, 2], key: 'boneshapes', pre: 'bo', hint: 'Near here there is a bone board. Is each bone long, short, flat or irregular?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
