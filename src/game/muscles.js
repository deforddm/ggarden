/* Guin's Garden - v1.149: Muscles and joints

   A table with a jointed model of bones and muscles. Each day three puzzles
   come up, one at a time, from two kinds. Some show a joint of the
   skeleton, the elbow, the knee, the shoulder, the hip, where the head
   turns, or the bones of the skull, and she says which kind of joint it
   is: a hinge, a ball and socket, a pivot or a fixed joint. Others show the
   model arm bending or straightening, and she says which muscle pulls, the
   biceps or the triceps. Then the model moves, and the muscle that pulls
   goes red and fat while the other one relaxes.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Muscles for movement": a muscle is
     a part of the body that pulls on bones to help us move; muscles work in
     pairs around our joints; one muscle pulls in one direction and another
     pulls in the opposite direction; a joint is the place where two bones
     meet; muscles pull, they do not push, and do not work alone.
   - Oak, KS3 science, "Movement": muscles can only pull, by contracting,
     and cannot push; a tendon attaches muscle to a bone; a ligament holds
     two or more bones together at a joint; the skull's joint is fixed and
     cannot move; the elbow is a hinge joint, which allows movement
     backwards and forwards; when the biceps contracts, the triceps relaxes.
   - Science Learning Hub (New Zealand), "Skeletal arm": when the biceps
     contracts to bend the forearm, the triceps relaxes; to straighten the
     forearm, the biceps relaxes and the triceps contracts.
   - KidsHealth (Nemours), "Bones, Muscles, and Joints": hinge joints allow
     movement in one direction, as in the knees and elbows; ball-and-socket
     joints, as in the hips and shoulders, allow the greatest freedom of
     movement; immovable joints don't move, as in the bony plates of the
     skull; pivot joints allow a rotating or twisting motion, like the head
     moving from side to side; muscles can pull bones but cannot push them
     back, so they work in pairs; when you bend at your elbow the biceps
     contracts; tendons attach muscle to bone and ligaments fasten bones to
     other bones; cardiac muscle is found in the heart and is involuntary.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.muscles = { days, right (days with all three right),
   best, day, got (that day's answers: puzzle id -> answer id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the season window */
  var WAIT = 2325;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var JOINTS = [
    { id: 'hinge', name: 'Hinge' },
    { id: 'ball', name: 'Ball and socket' },
    { id: 'pivot', name: 'Pivot' },
    { id: 'fixed', name: 'Fixed' }
  ];
  var PULLS = [
    { id: 'biceps', name: 'The biceps' },
    { id: 'triceps', name: 'The triceps' }
  ];
  var PUZZLES = [
    { id: 'elbow', kind: 'joint', right: 'hinge', name: 'The elbow', ask: 'The elbow, where the upper arm meets the forearm. Which kind of joint is it?',
      says: 'Hinge! The elbow is a hinge joint. Like a door, it moves one way, backwards and forwards.' },
    { id: 'knee', kind: 'joint', right: 'hinge', name: 'The knee', ask: 'The knee, between the thigh bone and the shin. Which kind of joint is it?',
      says: 'Hinge! Knees are hinge joints, so they move in one direction, like elbows.' },
    { id: 'shoulder', kind: 'joint', right: 'ball', name: 'The shoulder', ask: 'The shoulder, where the arm joins the body. Which kind of joint is it?',
      says: 'Ball and socket! The shoulder is a ball-and-socket joint, so the arm can move in every direction.' },
    { id: 'hip', kind: 'joint', right: 'ball', name: 'The hip', ask: 'The hip, where the thigh bone joins the body. Which kind of joint is it?',
      says: 'Ball and socket! Hips and shoulders are ball-and-socket joints, the ones that move most freely.' },
    { id: 'neck', kind: 'joint', right: 'pivot', name: 'Turning the head', ask: 'The joint at the top of the neck that lets the head turn from side to side. Which kind is it?',
      says: 'Pivot! A pivot joint lets the head turn, rotating from side to side.' },
    { id: 'skull', kind: 'joint', right: 'fixed', name: 'The skull', ask: 'The joints between the bony plates of the skull. Which kind are they?',
      says: 'Fixed! The bony plates of the skull meet at joints that do not move, so they keep the brain safe.' },
    { id: 'bend', kind: 'pull', right: 'biceps', name: 'Bending the arm', ask: 'The arm bends at the elbow. Which muscle pulls to bend it?',
      says: 'The biceps! When you bend your arm, the biceps contracts and pulls, and the triceps relaxes.' },
    { id: 'straight', kind: 'pull', right: 'triceps', name: 'Straightening it', ask: 'The bent arm straightens out. Which muscle pulls to straighten it?',
      says: 'The triceps! To straighten the arm, the triceps contracts and pulls, and the biceps relaxes.' },
    { id: 'lift', kind: 'pull', right: 'biceps', name: 'Lifting a bucket', ask: 'The arm lifts a bucket by bending at the elbow. Which muscle pulls?',
      says: 'The biceps! Bending the arm to lift the bucket, the biceps contracts while the triceps relaxes.' },
    { id: 'push', kind: 'pull', right: 'triceps', name: 'Pushing a wall', ask: 'The arm pushes against a wall by straightening. Which muscle pulls?',
      says: 'The triceps! Muscles can only pull, so to push with a straightening arm, the triceps pulls on the forearm.' }
  ];
  var RUN = 3.4, HOLD = 2.4;

  var QS = [
    { id: 'pull', q: 'How does a muscle move a bone?',
      opts: ['It pulls on it', 'It pushes on it', 'It melts into it'], right: 0,
      why: 'Muscles can only pull, by contracting. They cannot push.' },
    { id: 'pairs', q: 'How do the muscles that move a joint work?',
      opts: ['In pairs, pulling opposite ways', 'All alone, one at a time', 'As one huge muscle for the body'], right: 0,
      why: 'Muscles work in pairs around a joint: one pulls one way, and the other pulls the opposite way.' },
    { id: 'joint', q: 'What is a joint?',
      opts: ['A place where two or more bones meet', 'A very long bone in the leg', 'A muscle that bends the arm'], right: 0,
      why: 'A joint is where two or more bones meet.' },
    { id: 'tendon', q: 'What joins a muscle to a bone?',
      opts: ['A tendon', 'A ligament', 'A joint'], right: 0,
      why: 'A tendon attaches a muscle to a bone.' },
    { id: 'ligament', q: 'What holds two bones together at a joint?',
      opts: ['A ligament', 'A tendon', 'The skin'], right: 0,
      why: 'A ligament holds two or more bones together at a joint.' },
    { id: 'relax', q: 'When the biceps contracts, what does the triceps do?',
      opts: ['It relaxes', 'It contracts too', 'It pushes'], right: 0,
      why: 'They are a pair: when the biceps contracts, the triceps relaxes and gets longer.' },
    { id: 'heart', q: 'Which kind of muscle is the heart made of?',
      opts: ['Cardiac muscle', 'Skeletal muscle', 'It is not a muscle'], right: 0,
      why: 'The heart is made of cardiac muscle, which works on its own without you having to think about it.' },
    { id: 'fixed', q: 'Which of these joints is fixed and cannot move?',
      opts: ['The skull', 'The elbow', 'The knee'], right: 0,
      why: 'The bony plates of the skull meet at fixed joints, which cannot move.' }
  ];

  GG.MUSCLES_FACTS = [
    'A muscle pulls on bones to help us move. Muscles can pull, by contracting, but they cannot push.',
    'Muscles work in pairs around a joint. One pulls one way, and the other pulls the opposite way.',
    'When you bend your arm, the biceps contracts and the triceps relaxes. To straighten it, the triceps contracts and the biceps relaxes.',
    'A joint is where two or more bones meet. Tendons join muscles to bones, and ligaments hold bones together at a joint.',
    'Hinge joints, like elbows and knees, move in one direction. Ball-and-socket joints, like shoulders and hips, move most freely.',
    'A pivot joint lets the head turn from side to side. The bony plates of the skull meet at fixed joints, which do not move.',
    'The heart is made of cardiac muscle, which works on its own without you having to think about it.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function puzzleOf(id) { for (var i = 0; i < PUZZLES.length; i++) if (PUZZLES[i].id === id) return PUZZLES[i]; return null; }
  function answersOf(P) { return P.kind === 'joint' ? JOINTS : PULLS; }
  function nameOf(P, id) { var A = answersOf(P); for (var i = 0; i < A.length; i++) if (A[i].id === id) return A[i].name; return ''; }
  /* today's three: never all the same answer, and not all of one kind */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('muscles-order', PUZZLES.length) : PUZZLES.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = PUZZLES[o[i]];
      if (out.length === PER_DAY - 1 && (out.every(function (U) { return U.right === T.right; }) || out.every(function (U) { return U.kind === T.kind; }) && T.kind === 'pull')) continue;
      out.push(T);
    }
    return out;
  }

  var BONE = '#f4ecd8', EDGE = '#a89a7a';
  function bone(c, x1, y1, x2, y2, w) {
    c.lineCap = 'round';
    c.strokeStyle = EDGE; c.lineWidth = w + 4; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    c.strokeStyle = BONE; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    c.lineCap = 'butt';
    c.fillStyle = BONE; c.strokeStyle = EDGE; c.lineWidth = 2;
    c.beginPath(); c.arc(x1, y1, w * 0.62, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.arc(x2, y2, w * 0.62, 0, TAU); c.fill(); c.stroke();
  }
  function ring(c, x, y, r, t) {
    c.strokeStyle = 'rgba(240,160,30,' + (0.55 + 0.35 * Math.sin(t * 5)) + ')'; c.lineWidth = 4;
    c.setLineDash([8, 6]); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.setLineDash([]);
  }
  function label(c, text, x, y, col) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = col || '#3a3a28'; c.fillText(text, x, y);
  }
  /* a muscle: a band from a to b, bulging to one side by thick */
  function muscle(c, ax, ay, bx, by, side, thick, on) {
    var mx = (ax + bx) / 2, my = (ay + by) / 2, dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, nx = -dy / L * side, ny = dx / L * side;
    c.fillStyle = on ? '#d8483a' : '#eaa49a';
    c.beginPath(); c.moveTo(ax, ay);
    c.quadraticCurveTo(mx + nx * thick * 2, my + ny * thick * 2, bx, by);
    c.quadraticCurveTo(mx + nx * thick * 0.2, my + ny * thick * 0.2, ax, ay);
    c.fill();
    c.strokeStyle = on ? '#a8302a' : '#c88078'; c.lineWidth = 2; c.stroke();
  }

  /* the model arm: shoulder S, elbow E, forearm at angle a (0 straight, -1.9 bent up) */
  var SX = 120, SY = 212, EX = 290, EY = 222, FL = 150;
  function arm(c, P, f, play, t) {
    var bendTo = P.right === 'biceps', a0 = bendTo ? 0 : -1.85, a1 = bendTo ? -1.85 : 0, k = play ? ease(f / 0.8) : 0;
    var a = a0 + (a1 - a0) * k, bend = -a / 1.85, hx = EX + Math.cos(a) * FL, hy = EY + Math.sin(a) * FL;
    /* the wall to push, or the bucket to lift */
    if (P.id === 'push') { c.fillStyle = '#c8a878'; c.fillRect(EX + FL + 14, 120, 60, 220); c.strokeStyle = '#a8885a'; c.lineWidth = 2; for (var r = 0; r < 9; r++) { c.beginPath(); c.moveTo(EX + FL + 14, 132 + r * 24); c.lineTo(EX + FL + 74, 132 + r * 24); c.stroke(); } }
    /* the body's side and the shoulder */
    c.fillStyle = '#e6d8c0'; c.fillRect(40, 140, 70, 200);
    bone(c, SX, SY, EX, EY, 22);
    var fa = { x: EX + Math.cos(a) * 34, y: EY + Math.sin(a) * 34 };
    /* biceps along the top, from the shoulder to just past the elbow; triceps underneath, to the back of the elbow */
    var bOn = play && P.right === 'biceps', tOn = play && P.right === 'triceps';
    muscle(c, SX + 18, SY - 14, fa.x, fa.y - 6, -1, 10 + 16 * bend, bOn);
    muscle(c, SX + 14, SY + 12, EX + 12, EY + 12, 1, 10 + 16 * (1 - bend), tOn);
    bone(c, EX, EY, hx, hy, 18);
    /* the hand */
    c.fillStyle = '#f0c8a0'; ell(c, hx + Math.cos(a) * 14, hy + Math.sin(a) * 14, 18, 14, a);
    if (P.id === 'lift') {
      var bx = hx + Math.cos(a) * 18, by = hy + Math.sin(a) * 18;
      c.strokeStyle = '#6a6a6a'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by + 30); c.stroke();
      c.fillStyle = '#5a8ad8'; c.beginPath(); c.moveTo(bx - 26, by + 30); c.lineTo(bx + 26, by + 30); c.lineTo(bx + 20, by + 76); c.lineTo(bx - 20, by + 76); c.closePath(); c.fill();
    }
    /* the names, and what each does once it moves */
    var bmx = (SX + 18 + fa.x) / 2, bmy = (SY - 14 + fa.y) / 2 - (10 + 16 * bend) * 2.2;
    label(c, 'biceps' + (play && f > 0.3 ? (bOn ? ' contracts' : ' relaxes') : ''), P.id === 'lift' ? 140 : clamp(bmx, 110, 330), clamp(bmy - 18, 70, 180), bOn ? '#b0302a' : '#3a3a28');
    label(c, 'triceps' + (play && f > 0.3 ? (tOn ? ' contracts' : ' relaxes') : ''), 205, 290 + 8 * (1 - bend), tOn ? '#b0302a' : '#3a3a28');
    if (!play) ring(c, EX, EY, 30, t);
  }

  /* a joint of the skeleton, and how it moves */
  function joint(c, P, f, play, t) {
    var k = play ? ease(f / 0.25) : 0, sw = play ? Math.sin(Math.max(0, f - 0.1) * TAU * 1.2) : 0, cx = 260, i;
    if (P.id === 'elbow') {
      var a = -0.15 - 1.1 * (0.5 - 0.5 * Math.cos(Math.max(0, f - 0.1) * TAU * 1.2)) * k;
      bone(c, 90, 200, 250, 210, 22);
      bone(c, 250, 210, 250 + Math.cos(a) * 150, 210 + Math.sin(a) * 150, 18);
      if (!play) ring(c, 250, 210, 30, t);
    } else if (P.id === 'knee') {
      var b = Math.PI / 2 + 1.0 * (0.5 - 0.5 * Math.cos(Math.max(0, f - 0.1) * TAU * 1.2)) * k;
      bone(c, cx, 70, cx, 200, 24);
      bone(c, cx, 200, cx + Math.cos(b) * 140, 200 + Math.sin(b) * 140, 20);
      c.fillStyle = BONE; c.strokeStyle = EDGE; c.lineWidth = 2; ell(c, cx + 16, 200, 10, 12); c.stroke();
      if (!play) ring(c, cx, 200, 32, t);
    } else if (P.id === 'shoulder' || P.id === 'hip') {
      /* the bone's far end goes round and round (it moves every way at once, so seen from the front it traces a loop) */
      var hip = P.id === 'hip', jx = cx, jy = 110, L = 200, ph = play ? Math.max(0, f - 0.1) * TAU * 1.2 : 0;
      var ex2 = jx + Math.sin(ph) * 70 * k, ey2 = jy + L - (1 - Math.cos(ph)) * 18 * k;
      /* the cup it sits in: the shoulder blade, or the hip bone */
      c.fillStyle = '#e6d8c0'; c.strokeStyle = EDGE; c.lineWidth = 2;
      if (hip) { c.beginPath(); c.moveTo(jx - 150, 70); c.quadraticCurveTo(jx - 120, 160, jx - 30, 140); c.lineTo(jx + 16, 112); c.quadraticCurveTo(jx + 30, 70, jx + 10, 52); c.quadraticCurveTo(jx - 60, 80, jx - 150, 70); c.closePath(); c.fill(); c.stroke(); }
      else { c.beginPath(); c.moveTo(jx - 150, 60); c.lineTo(jx + 14, 86); c.lineTo(jx + 24, 124); c.lineTo(jx - 110, 196); c.closePath(); c.fill(); c.stroke(); }
      if (play) { c.strokeStyle = 'rgba(90,140,200,0.55)'; c.lineWidth = 3; c.setLineDash([6, 6]); c.beginPath(); c.ellipse(jx, jy + L - 18, 70, 18, 0, 0, TAU); c.stroke(); c.setLineDash([]); }
      bone(c, jx, jy, ex2, ey2, 20);
      c.fillStyle = BONE; c.strokeStyle = EDGE; c.lineWidth = 2; c.beginPath(); c.arc(jx, jy, 18, 0, TAU); c.fill(); c.stroke();
      if (!play) ring(c, jx, jy, 32, t);
    } else if (P.id === 'neck') {
      var turn = sw * k;
      for (i = 0; i < 4; i++) { c.fillStyle = BONE; c.strokeStyle = EDGE; c.lineWidth = 2; c.fillRect(cx - 18, 250 + i * 26, 36, 18); c.strokeRect(cx - 18, 250 + i * 26, 36, 18); }
      c.fillStyle = BONE; c.strokeStyle = EDGE; c.lineWidth = 3; ell(c, cx, 160, 80, 92); c.stroke();
      c.fillStyle = '#6a5a4a'; ell(c, cx - 28 + turn * 22, 150, 16 * (1 - Math.abs(turn) * 0.35), 18); ell(c, cx + 28 + turn * 22, 150, 16 * (1 - Math.abs(turn) * 0.35), 18);
      ell(c, cx + turn * 26, 196, 7, 10);
      if (play) { c.strokeStyle = '#5a8ad8'; c.lineWidth = 4; c.beginPath(); c.arc(cx, 160, 112, Math.PI * 1.32, Math.PI * 1.68); c.stroke(); }
      if (!play) ring(c, cx, 246, 26, t);
    } else if (P.id === 'skull') {
      var shake = play ? 0 : 0;
      c.fillStyle = BONE; c.strokeStyle = EDGE; c.lineWidth = 3; ell(c, cx + shake, 190, 120, 110); c.stroke();
      c.strokeStyle = '#8a7a5a'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(cx - 6, 82); for (i = 0; i < 10; i++) c.lineTo(cx - 6 + (i % 2 ? 7 : -7), 92 + i * 14); c.stroke();
      c.beginPath(); c.moveTo(cx - 110, 160); for (i = 0; i < 16; i++) c.lineTo(cx - 110 + i * 14, 150 + (i % 2 ? 6 : -6) - Math.sin(i / 15 * Math.PI) * 30); c.stroke();
      if (play && f > 0.3) {
        /* the plates are knitted together: a padlock */
        c.fillStyle = '#c8a040'; c.fillRect(cx - 18, 200, 36, 30); c.strokeStyle = '#8a6a20'; c.lineWidth = 5; c.beginPath(); c.arc(cx, 200, 12, Math.PI, TAU); c.stroke();
      }
      if (!play) ring(c, cx - 6, 140, 34, t);
    }
  }
  var MOVES = { hinge: 'moves one way, like a door', ball: 'can move in every direction', pivot: 'turns from side to side', fixed: 'does not move at all' };
  function scene(c, P, f, play, t) {
    c.fillStyle = '#eef0ea'; c.fillRect(0, 0, CW, CH);
    c.fillStyle = '#dcd4c2'; c.fillRect(0, CH - 40, CW, 40);
    if (P.kind === 'pull') arm(c, P, f, play, t); else joint(c, P, f, play, t);
    if (!play) { c.fillStyle = '#e09a10'; c.font = '800 48px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 520, 110); }
    else if (P.kind === 'joint' && f > 0.4) { c.save(); c.globalAlpha = ease((f - 0.4) / 0.2); label(c, 'It ' + MOVES[P.right], 430, 330); c.restore(); }
  }

  /* ------------------------------------------------------------------ */
  var MJ = GG.Muscles = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, muscles: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PUZZLES: PUZZLES, JOINTS: JOINTS, PULLS: PULLS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, answersOf: answersOf,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 76, -1180, 300, 4, true, 2); },
    labelOf: function () { return ['BEND', 'moving model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the moving model' : 'Tap to look at today\u2019s moving model';
    },

    /* ---------- in the world ---------- */
    /* a table with a little model arm on it, bent at the elbow, with a red muscle. Painted once */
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
        /* (v1.149.1) a stand, and a bigger arm: the upper arm along, the forearm up, the red biceps bulging on top */
        c.fillStyle = '#8a6440'; c.fillRect(-16, -18, 32, 4); c.fillRect(-15, -30, 3, 12);
        c.lineCap = 'round';
        c.strokeStyle = EDGE; c.lineWidth = 6; c.beginPath(); c.moveTo(-13, -30); c.lineTo(6, -28); c.lineTo(11, -46); c.stroke();
        c.strokeStyle = BONE; c.lineWidth = 4; c.beginPath(); c.moveTo(-13, -30); c.lineTo(6, -28); c.lineTo(11, -46); c.stroke(); c.lineCap = 'butt';
        c.fillStyle = '#d8483a'; ell(c, -3, -34, 8, 4.2, 0.05);
        c.fillStyle = '#f0c8a0'; ell(c, 12, -49, 3.4, 3.4);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('mj-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var P = v.run || (v.stage === 'guess' ? this.nextPuzzle() : null), t = -1;
      if (!P && v.last) P = puzzleOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got();
      c.save(); scene(c, P, f, t >= 0, now / 1000); c.restore();
      if (t >= RUN) {
        var ok = G[P.id] === P.right;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(nameOf(P, P.right) + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      /* the three puzzles along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.right; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(MJ, {
    key: 'muscles', pre: 'mj', per: PER_DAY, order: order, qs: QS, facts: GG.MUSCLES_FACTS, next: 'nextPuzzle',
    right: function (P) { return P.right; },
    choices: function (P) { return answersOf(P).map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, P) {
      return (n === 1 ? 'Bones meet at joints, and muscles pull on them to move us. Some puzzles ask which kind of joint it is, and some ask which muscle pulls. ' : '') +
        'Puzzle ' + n + ' of 3: ' + P.ask;
    },
    run: 'Watch the model move\u2026', more: 'And a question about muscles and joints:',
    rest: 'Those were today\u2019s three puzzles. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three puzzles for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the moving model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(MJ, { key: 'muscles', pre: 'mj', hint: 'Near here there is a moving model. Which joint, and which muscle pulls?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
