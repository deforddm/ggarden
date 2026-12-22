/* Guin's Garden - v1.201: First, second or third class lever?

   A table of lever models: a toy wheelbarrow on a stand. Each day three
   cards come up, one at a time, out of twelve: a seesaw, scissors, a claw
   hammer pulling a nail, nodding your head, a wheelbarrow, a bottle
   opener, standing on tiptoe, pushing off for a jump, tweezers, a broom,
   a fishing rod and bending your arm. She says which class of lever it
   is: first class (the fulcrum in the middle), second class (the load in
   the middle) or third class (the effort in the middle). Then the lever
   moves, the fulcrum (a triangle), the load (a square) and the effort (an
   arrow) show on it, and a little diagram below lights up the middle one.
   Every fact was checked (December 2026):
   - LEGO Education, Simple & Powered Machines, "Lever": first class
     levers have the pivot between the effort and the load (a seesaw, a
     crowbar, pliers and scissors); second class levers have the load
     between them (wheelbarrows and bottle openers); third class levers
     have the effort between them (tweezers and ice tongs).
   - Alloprof, "The Lever": a hammer pulling a nail (the fulcrum on the
     head of the hammer) and scissors (the fulcrum at the rivet that joins
     the two blades) are first class; a bottle opener (the fulcrum at the
     end of the opener, the hand at the other end) is second class;
     tweezers (the fulcrum where the two halves are joined, the effort in
     the middle, the load at the tip) are third class.
   - EBSCO Research Starters, "Simple Machines: Lever": scissors are made
     of two first-class levers acting against one another; a wheelbarrow
     has its fulcrum at the far end; the forearm is a third-class lever
     with its fulcrum at the elbow.
   - Science Learning Hub, University of Waikato, "What levers does your
     body use?": where the skull meets the top of the spine is a Class 1
     lever (the neck muscles at the back of the skull lift the head
     against its weight); standing on tiptoe is a Class 2 lever (the pivot
     at the toe joints, the calf muscles and Achilles tendon the effort,
     the body weight the load); a bent arm is a Class 3 lever (the pivot
     at the elbow, the biceps the effort); a Class 2 lever needs less
     effort than the load, a Class 3 lever more, but it gives a much
     greater speed of movement; many muscle and bone combinations in our
     bodies are Class 3 levers.
   - Oak National Academy, "Lever classification" and "Levers in sporting
     actions": the fulcrum is drawn as a triangle, the load as a square
     and the effort as an arrow; flexion of the elbow is third class;
     plantar flexion at the ankle during a jump shot in basketball is
     second class.
   - Science North, "Levers": a see-saw is Class 1, the wheelbarrow Class
     2, and using a broom to sweep Class 3.
   - Energy Education, University of Calgary, "Lever": seesaws and
     scissors are class 1, a wheelbarrow class 2, and tweezers, tongs and
     fishing rods class 3.
   - Open Oregon, Body Physics, "Body Levers": one calf muscle can lift
     the entire body weight (second class); in a second class lever the
     load moves a shorter distance than the effort.
   - University of Illinois Physics Van, "Levers": a second class lever
     always acts as a force magnifier; a third class lever is a movement
     magnifier.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.leverclass = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,20,30,0.72)');
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3885;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'first', name: 'First class', short: 'First class', secret: 'Fulcrum in the middle' },
    { id: 'second', name: 'Second class', short: 'Second class', secret: 'Load in the middle' },
    { id: 'third', name: 'Third class', short: 'Third class', secret: 'Effort in the middle' }
  ];
  var CARDS = [
    { id: 'seesaw', k: 'first', name: 'A seesaw', look: 'seesaw', ask: 'A seesaw. The plank rocks on a support in the middle. One child pushes down on one end, and the other child goes up.',
      says: 'First class! The support is the fulcrum, in the middle, with the push at one end and the child being lifted at the other.' },
    { id: 'scissors', k: 'first', name: 'Scissors', look: 'scissors', ask: 'Scissors cutting paper. Your fingers squeeze the handles, the two blades turn on the rivet that joins them, and the paper is cut near the tips.',
      says: 'First class! The rivet is the fulcrum, in the middle, between your fingers and the paper. Scissors are two first class levers working together.' },
    { id: 'hammer', k: 'first', name: 'A claw hammer', look: 'hammer', ask: 'A claw hammer pulling a nail out of wood. You pull back on the handle, the head of the hammer rocks on the wood, and the claw lifts the nail.',
      says: 'First class! The head of the hammer, rocking on the wood, is the fulcrum, between your pull on the handle and the nail.' },
    { id: 'nod', k: 'first', name: 'Lifting your head', look: 'nod', ask: 'Lifting your head after a nod. Your skull rocks on the top of your spine, the muscles at the back of your neck pull, and the weight of your head is in front.',
      says: 'First class! The top of your spine is the fulcrum, in the middle, between your neck muscles at the back and the weight of your head.' },
    { id: 'barrow', k: 'second', name: 'A wheelbarrow', look: 'barrow', ask: 'A wheelbarrow full of leaves. The wheel is at the front, the leaves sit in the tray, and you lift the handles at the back.',
      says: 'Second class! The wheel is the fulcrum at one end, your lift is at the other, and the leaves are the load in the middle.' },
    { id: 'opener', k: 'second', name: 'A bottle opener', look: 'opener', ask: 'A bottle opener taking off a bottle top. Its end rests on top of the bottle top, its hook catches under the edge, and you lift the handle.',
      says: 'Second class! The end of the opener is the fulcrum, your hand lifts the other end, and the bottle top is the load in the middle.' },
    { id: 'tiptoe', k: 'second', name: 'Up on tiptoe', look: 'tiptoe', ask: 'Standing up on tiptoe. Your foot turns on your toes, your calf muscle pulls up your heel, and your body\u2019s weight presses down at your ankle.',
      says: 'Second class! Your toes are the fulcrum, your calf pulls up at your heel, and your body\u2019s weight is the load in the middle.' },
    { id: 'jump', k: 'second', name: 'Jumping to shoot', look: 'jump', ask: 'Pushing off to jump for a basketball shot. Your feet push on your toes as your calf muscles lift your heels and your whole body.',
      says: 'Second class! As your ankle pushes you up, your toes are the fulcrum and your body\u2019s weight is the load in the middle, just like standing on tiptoe.' },
    { id: 'tweezers', k: 'third', name: 'Tweezers', look: 'tweezers', ask: 'Tweezers picking up a tiny bead. The two arms are joined at one end, your fingers press in the middle, and the tips grip the bead.',
      says: 'Third class! The joined end is the fulcrum, your fingers press in the middle, and the bead at the tips is the load.' },
    { id: 'broom', k: 'third', name: 'A broom', look: 'broom', ask: 'Sweeping with a broom. One hand holds the top of the handle still, the other hand pushes lower down, and the brush moves the leaves.',
      says: 'Third class! The top hand is the fulcrum, the lower hand pushes in the middle, and the brush and the leaves are the load.' },
    { id: 'rod', k: 'third', name: 'A fishing rod', look: 'rod', ask: 'Lifting a fishing rod. One hand holds the end of the rod still, the other hand lifts further up, and the tip lifts the line and the float.',
      says: 'Third class! The hand at the end is the fulcrum, the other hand lifts in the middle, and the line at the tip is the load.' },
    { id: 'arm', k: 'third', name: 'Bending your arm', look: 'arm', ask: 'Bending your arm to lift a ball. Your arm turns at the elbow, your biceps muscle pulls just in front of it, and the ball is in your hand.',
      says: 'Third class! The elbow is the fulcrum, the biceps pulls in the middle, and the ball in your hand is the load.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'turns', q: 'What is the point a lever turns on called?',
      opts: ['The fulcrum', 'The load', 'The handle end'], right: 0,
      why: 'A lever turns on a fixed point called the fulcrum, or pivot.' },
    { id: 'first', q: 'What is in the middle of a first class lever?',
      opts: ['The fulcrum', 'The load', 'The effort, your push'], right: 0,
      why: 'In a first class lever, like a seesaw, the fulcrum is between the effort and the load.' },
    { id: 'barrow', q: 'Where is the load in a wheelbarrow?',
      opts: ['In the middle, between the wheel and the handles', 'Behind the handles', 'Under the wheel'], right: 0,
      why: 'The wheel is the fulcrum at one end, you lift the handles at the other, and the load sits in the middle.' },
    { id: 'arm', q: 'Which class of lever is your arm when you bend it?',
      opts: ['Third class', 'First class', 'Second class'], right: 0,
      why: 'The elbow is the fulcrum, the biceps pulls in the middle, and the load is in your hand.' },
    { id: 'body', q: 'Which class of lever is most common in your body?',
      opts: ['Third class', 'First class', 'Second class'], right: 0,
      why: 'Many of the levers made by your muscles and bones are third class.' },
    { id: 'second', q: 'What does a second class lever help you do?',
      opts: ['Move a big load with a smaller push', 'Move the load further than your hand', 'Nothing, it only turns'], right: 0,
      why: 'A second class lever, like a wheelbarrow, lets a smaller effort move a bigger load, but the load moves a shorter way.' },
    { id: 'third', q: 'What does a third class lever give you, instead of an easier push?',
      opts: ['A faster, longer swing', 'A heavier load', 'A second fulcrum'], right: 0,
      why: 'A third class lever needs a bigger effort than the load, but the load moves further and faster, like the tip of a fishing rod.' },
    { id: 'scissors', q: 'What are a pair of scissors made of?',
      opts: ['Two first class levers', 'One third class lever', 'A wheel and axle'], right: 0,
      why: 'Scissors are two first class levers working against each other, turning on the rivet.' }
  ];
  GG.LEVER_CLASS_FACTS = [
    'A lever is a bar that turns on a fixed point called the fulcrum, or pivot. The push or pull on it is the effort, and what it moves is the load.',
    'In a first class lever the fulcrum is in the middle, between the effort and the load, like a seesaw.',
    'Scissors are two first class levers working together. The fulcrum is the rivet that joins the blades.',
    'In a second class lever the load is in the middle, like a wheelbarrow: the wheel is the fulcrum and you lift the handles.',
    'A second class lever lets a smaller effort move a bigger load, but the load moves a shorter way than the effort.',
    'In a third class lever the effort is in the middle, like tweezers, a broom or a fishing rod.',
    'A third class lever needs a bigger effort than the load, but the load moves further and faster.',
    'Your body has all three: lifting your head is first class, standing on tiptoe is second class and bending your arm is third class.',
    'Many of the levers made by your muscles and bones are third class.',
    'One calf muscle can lift your whole body\u2019s weight when you stand on tiptoe.',
    'When people draw a lever, the fulcrum is a triangle, the load is a square and the effort is an arrow.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('leverclass', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var FUL = '#e8502e', LOAD = '#3a7ad8', EFF = '#2a9a4a', GLOW = '#ffd84a';
  var SKIN = '#e8b896', WOOD = '#c8904a', STEEL = '#8a96a4';
  /* (x, y) turned by a round (cx, cy) */
  function rp(x, y, cx, cy, a) { var s = Math.sin(a), k = Math.cos(a); return [cx + (x - cx) * k - (y - cy) * s, cy + (x - cx) * s + (y - cy) * k]; }
  function line(c, col, w, x0, y0, x1, y1) { nib(c, col, w); c.lineCap = 'round'; sline(c, x0, y0, x1, y1); }
  function ground(c, y, col) { rect(c, col || '#a8c48a', L, y, R - L, BOT - y); }
  function back(c) {
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#eef2f6'); g.addColorStop(1, '#dce6ee');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
  }
  /* the three marks: the fulcrum a triangle with its tip at (x, y), the
     load a square, the effort an arrow */
  function markF(c, x, y) { c.fillStyle = FUL; poly(c, [x, y, x - 12, y + 18, x + 12, y + 18]); nib(c, '#fff', 2); c.stroke(); }
  function markL(c, x, y) { rect(c, LOAD, x - 10, y - 10, 20, 20); nib(c, '#fff', 2); c.strokeRect(x - 10, y - 10, 20, 20); }
  function markE(c, x0, y0, x1, y1) { GG.dr.arrowW(c, x0, y0, x1, y1, EFF, 6); }
  function marks(c, M, m) {
    if (m <= 0) return;
    c.save(); c.globalAlpha = m;
    markE(c, M.E[0], M.E[1], M.E[2], M.E[3]); if (M.E2) markE(c, M.E2[0], M.E2[1], M.E2[2], M.E2[3]);
    markL(c, M.L[0], M.L[1]); markF(c, M.F[0], M.F[1]);
    c.restore();
  }

  /* ---------- the twelve levers. Each draws itself moved p of the way
     (0 to 1) and gives where its marks go ---------- */
  function kid(c, x, y, col, s) {
    c.fillStyle = col; ell(c, x, y - 16 * s, 11 * s, 16 * s);
    c.fillStyle = SKIN; circ(c, x, y - 42 * s, 10 * s);
    c.fillStyle = '#5a3a22'; c.beginPath(); c.arc(x, y - 44 * s, 10 * s, Math.PI, TAU); c.fill();
  }
  function seesaw(c, p) {
    var cx = 210, cy = 198, a = 0.2 - 0.4 * p;
    ground(c, 236);
    c.fillStyle = '#8a6a4a'; poly(c, [cx, cy, cx - 30, 236, cx + 30, 236]);
    c.save(); c.translate(cx, cy); c.rotate(a);
    rect(c, WOOD, -160, -10, 320, 10); rect(c, '#a87036', -160, -2, 320, 2);
    rect(c, '#6a4a2a', -146, -26, 4, 16); rect(c, '#6a4a2a', 142, -26, 4, 16);
    kid(c, -128, -10, '#d84a6a', 1); kid(c, 128, -10, '#4a7ad8', 1);
    c.restore();
    var l = rp(cx - 128, cy - 70, cx, cy, a), r = rp(cx + 128, cy - 30, cx, cy, a);
    return { F: [cx, cy + 2], L: [r[0], r[1]], E: [l[0], l[1] - 46, l[0], l[1] - 6] };
  }
  function scissors(c, p) {
    var rx = 200, ry = 150, h = 0.3 - 0.22 * p, i;
    /* the paper, cut part way along */
    c.fillStyle = '#ffffff'; c.fillRect(300, 112, 104, 76); nib(c, '#b8c0c8', 1.5); c.strokeRect(300, 112, 104, 76);
    line(c, '#8a96a4', 2, 300, 150, 300 + 30 * p, 150);
    for (i = -1; i <= 1; i += 2) {
      var dx = Math.cos(h), dy = i * Math.sin(h);
      /* blade from the rivet out to the tip */
      c.fillStyle = '#c4ccd4'; poly(c, [rx, ry, rx + 150 * dx - 6 * dy, ry + 150 * dy + 6 * dx * i * i, rx + 156 * dx, ry + 156 * dy, rx + 20 * dx + 10 * i * dy, ry + 20 * dy - 10 * i * dx]);
      nib(c, '#7a8694', 1.5); c.stroke();
      /* handle the other way, with its ring */
      line(c, '#d84a3a', 9, rx, ry, rx - 70 * dx, ry - 70 * dy);
      nib(c, '#d84a3a', 7); c.beginPath(); c.ellipse(rx - 92 * dx, ry - 92 * dy, 22, 15, 0, 0, TAU); c.stroke();
    }
    c.fillStyle = '#4a5664'; circ(c, rx, ry, 6);
    var top = [rx - 92 * Math.cos(h), ry - 92 * Math.sin(h)], bot = [rx - 92 * Math.cos(h), ry + 92 * Math.sin(h)];
    return { F: [rx, ry + 8], L: [330 + 20 * p, 150], E: [top[0], top[1] - 56, top[0], top[1] - 20], E2: [bot[0], bot[1] + 56, bot[0], bot[1] + 20] };
  }
  function hammer(c, p) {
    var fx = 230, fy = 206, a = -0.42 * p;
    var claw = rp(fx + 70, fy - 6, fx, fy, a), nx = claw[0], ny = claw[1];
    /* the nail, its head in the claw */
    line(c, '#7a8694', 5, nx, ny, nx, 236);
    rect(c, '#5a6674', nx - 9, ny - 3, 18, 5);
    /* the block of wood */
    rect(c, '#c8a070', L, 206, R - L, BOT - 206); nib(c, '#a87c50', 2);
    sline(c, 20, 222, 400, 222); sline(c, 20, 248, 400, 248);
    rect(c, '#b89060', nx - 4, 206, 8, 4);
    c.save(); c.translate(fx, fy); c.rotate(a);
    /* the handle, up and to the left */
    line(c, '#8a5a30', 16, -4, -16, -96, -150);
    line(c, '#2a2a30', 18, -84, -132, -100, -156);
    /* the head lying on the wood, with its curved claw reaching the nail */
    c.fillStyle = '#5a6470'; GG.dr.qbox(c, -34, -28, 70, 22, 6); c.fill();
    c.fillStyle = '#6a7480'; poly(c, [30, -28, 70, -14, 76, -6, 30, -8]);
    c.fillStyle = '#4a5460'; circ(c, 0, -4, 5);
    c.restore();
    var h = rp(fx - 100, fy - 156, fx, fy, a);
    return { F: [fx, fy + 2], L: [nx, ny - 18], E: [h[0] + 10, h[1] + 4, h[0] - 46, h[1] + 4] };
  }
  function nod(c, p) {
    var fx = 196, fy = 196, a = 0.36 * (1 - p);
    /* shoulders and neck */
    c.fillStyle = '#5a8ac8'; poly(c, [90, 336, 110, 262, 282, 262, 302, 336]);
    rect(c, SKIN, 178, 186, 36, 84);
    /* the neck muscles at the back, from the skull down to the shoulders */
    c.fillStyle = '#d8706a'; poly(c, [176, 196, 186, 196, 172, 262, 152, 262]);
    c.save(); c.translate(fx, fy); c.rotate(a);
    c.fillStyle = SKIN; circ(c, 8, -60, 54);
    poly(c, [56, -70, 74, -46, 52, -40]);
    c.fillStyle = '#4a2a1a'; c.beginPath(); c.arc(4, -64, 56, Math.PI * 0.9, Math.PI * 1.85); c.fill();
    c.fillStyle = '#2a2a2a'; circ(c, 40, -72, 5);
    nib(c, '#a85a4a', 3); c.beginPath(); c.arc(40, -34, 10, 0.2, 1.6); c.stroke();
    c.fillStyle = '#d8a080'; ell(c, -4, -58, 8, 12);
    c.restore();
    var back = rp(fx - 34, fy - 24, fx, fy, a), front = rp(fx + 44, fy - 50, fx, fy, a);
    return { F: [fx, fy + 4], L: [front[0], front[1]], E: [back[0] - 6, back[1] + 10, back[0] - 6, back[1] + 54] };
  }
  function barrow(c, p) {
    var wx = 322, wy = 188, a = 0.03 + 0.13 * p;
    ground(c, 214);
    c.save(); c.translate(wx, wy); c.rotate(a);
    /* legs, handles and the tray */
    line(c, '#6a4a2a', 6, -116, -12, -116, 26);
    line(c, '#8a5a30', 8, -150, -34, -244, -34);
    c.fillStyle = '#c8402e'; poly(c, [-170, -82, 6, -82, -14, -12, -142, -12]);
    nib(c, '#8a2a1a', 2); c.stroke();
    /* a heap of leaves */
    var LV = ['#c8762a', '#e8a030', '#a85a20', '#d8902a'];
    for (var i = 0; i < 9; i++) { c.fillStyle = LV[i % 4]; ell(c, -140 + i * 16, -88 - 10 * Math.sin(i * 0.7 + 0.5) - (i > 2 && i < 7 ? 10 : 0), 14, 8, i * 0.7); }
    c.fillStyle = SKIN; circ(c, -244, -34, 8);
    c.restore();
    /* the wheel */
    c.fillStyle = '#2a2a2a'; circ(c, wx, wy, 26); c.fillStyle = '#8a8a8a'; circ(c, wx, wy, 8);
    var ld = rp(wx - 76, wy - 104, wx, wy, a), hd = rp(wx - 244, wy - 34, wx, wy, a);
    return { F: [wx, wy + 26], L: [ld[0], ld[1]], E: [hd[0], hd[1] + 56, hd[0], hd[1] + 12] };
  }
  function opener(c, p) {
    var fx = 286, fy = 124, a = 0.26 * p;
    /* the bottle */
    c.fillStyle = '#5a9a6a'; GG.dr.qbox(c, 246, 176, 52, 160, 14); c.fill();
    c.fillStyle = '#6aaa7a'; poly(c, [258, 176, 286, 176, 282, 138, 262, 138]);
    c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(254, 190, 6, 120);
    /* the bottle top, tipped up at its near edge as the hook lifts it */
    c.save(); c.translate(fx, fy + 6); c.rotate(a * 0.7);
    rect(c, '#d8a030', -32, 2, 34, 10); nib(c, '#a87818', 1.5); c.strokeRect(-32, 2, 34, 10);
    c.restore();
    c.save(); c.translate(fx, fy); c.rotate(a);
    rect(c, '#8a96a4', -176, -6, 182, 12);
    rect(c, '#6a7684', -40, 6, 8, 14);
    rect(c, '#3a5a8a', -180, -8, 70, 16);
    c.restore();
    var hk = rp(fx - 34, fy + 12, fx, fy, a), hd = rp(fx - 150, fy, fx, fy, a);
    return { F: [fx, fy + 6], L: [hk[0], hk[1] + 4], E: [hd[0], hd[1] + 56, hd[0], hd[1] + 12] };
  }
  /* a foot side on, turned a on its toes at (tx, ty), with the shin and
     the rest of the body standing straight up from the ankle; s its size */
  function foot(c, tx, ty, a, s, body) {
    var heel = rp(tx - 110 * s, ty - 2 * s, tx, ty, a), ank = rp(tx - 80 * s, ty - 34 * s, tx, ty, a);
    c.save(); c.translate(tx, ty); c.rotate(a);
    c.fillStyle = SKIN; poly(c, [-114 * s, -2 * s, -104 * s, -34 * s, -78 * s, -44 * s, -54 * s, -30 * s, 0, -8 * s, 6 * s, 0, -110 * s, 4 * s]);
    c.restore();
    /* the shin, straight up from the ankle, the calf at its back and the
       tendon down to the heel */
    rect(c, SKIN, ank[0] - 16 * s, ank[1] - 140 * s, 32 * s, 140 * s);
    c.fillStyle = '#d8706a'; ell(c, ank[0] - 14 * s, ank[1] - 96 * s, 12 * s, 30 * s);
    line(c, '#c8605a', 5 * s, ank[0] - 18 * s, ank[1] - 70 * s, heel[0] + 4 * s, heel[1] - 4 * s);
    if (body) body(ank[0], ank[1] - 140 * s);
    return { heel: heel, ank: ank, toe: [tx, ty] };
  }
  function tiptoe(c, p) {
    ground(c, 206);
    var f = foot(c, 300, 206, 0.4 * p, 1);
    rect(c, '#5a8ac8', f.ank[0] - 20, TOP, 40, f.ank[1] - 140 - TOP + 6);
    return { F: [300, 208], L: [f.ank[0] + 30, f.ank[1] - 20], E: [f.heel[0] - 20, f.heel[1] + 4, f.heel[0] - 20, f.heel[1] - 48] };
  }
  function jump(c, p) {
    ground(c, 226);
    /* the hoop up on the right */
    rect(c, '#f4f4f4', 352, 52, 52, 40); nib(c, '#d84a3a', 3); c.strokeRect(362, 62, 30, 22);
    nib(c, '#e8702a', 4); c.beginPath(); c.ellipse(368, 96, 18, 5, 0, 0, TAU); c.stroke();
    var f = foot(c, 230, 226, 0.44 * p, 0.38, function (x, y) {
      /* thigh, body, head and arms, with the ball held up in front */
      rect(c, '#2a4a8a', x - 8, y - 36, 16, 40);
      rect(c, '#e8a020', x - 12, y - 80, 24, 46);
      c.fillStyle = SKIN; circ(c, x + 2, y - 92, 10);
      line(c, SKIN, 6, x + 4, y - 72, x + 26, y - 88);
      c.fillStyle = '#e8702a'; circ(c, x + 34, y - 96, 11);
      nib(c, '#8a3a1a', 1.5); c.beginPath(); c.arc(x + 34, y - 96, 11, 0, TAU); c.stroke(); sline(c, x + 23, y - 96, x + 45, y - 96);
    });
    return { F: [230, 228], L: [f.ank[0] + 22, f.ank[1] - 8], E: [f.heel[0] - 14, f.heel[1] + 2, f.heel[0] - 14, f.heel[1] - 38] };
  }
  function tweezers(c, p) {
    var fx = 96, fy = 150, g = 30 - 21 * p, tx = 340, i;
    /* the tiny bead, picked up once the tips meet */
    var by = 150 - Math.max(0, p - 0.75) * 60;
    c.fillStyle = '#3a8ad8'; circ(c, tx + 12, p > 0.75 ? by : 150, 9);
    for (i = -1; i <= 1; i += 2) {
      nib(c, STEEL, 9); c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(fx, fy); c.quadraticCurveTo(200, fy + i * (g + 18), tx, (p > 0.75 ? by : fy) + i * Math.max(g - 12, 4)); c.stroke();
      /* a fingertip pressing each arm */
      c.fillStyle = SKIN; ell(c, 216, fy + i * (g + 30), 18, 12);
    }
    rect(c, '#6a7684', fx - 16, fy - 12, 18, 24);
    return { F: [fx - 6, fy + 14], L: [tx + 12, (p > 0.75 ? by : 150) + 28], E: [216, fy - g - 94, 216, fy - g - 46] };
  }
  function broom(c, p) {
    var fx = 140, fy = 52, a = 0.24 - 0.48 * p, i;
    ground(c, 220, '#c8b89a');
    /* leaves pushed along the floor */
    var LV = ['#c8762a', '#e8a030', '#a85a20'];
    for (i = 0; i < 5; i++) { c.fillStyle = LV[i % 3]; ell(c, 250 + i * 18 + 70 * p, 222 - (i % 2) * 4, 9, 5, i); }
    c.save(); c.translate(fx, fy); c.rotate(a);
    line(c, '#a8783a', 9, 0, 0, 40, 138);
    c.fillStyle = '#d8b84a'; poly(c, [6, 140, 78, 130, 88, 164, 12, 174]);
    nib(c, '#a8883a', 2); for (i = 0; i < 6; i++) sline(c, 12 + i * 13, 142 - i * 2, 16 + i * 13, 172 - i * 2);
    c.fillStyle = SKIN; circ(c, 0, 0, 11); circ(c, 20, 70, 11);
    c.restore();
    var lo = rp(fx + 20, fy + 70, fx, fy, a), br = rp(fx + 48, fy + 154, fx, fy, a);
    return { F: [fx, fy + 12], L: [br[0] + 34, br[1] - 34], E: [lo[0] - 30, lo[1] + 20, lo[0] + 26, lo[1] + 20] };
  }
  function rod(c, p) {
    var fx = 92, fy = 196, a = -0.28 - 0.22 * p, len = 280;
    /* the bank and the pond */
    ground(c, 208, '#a8c48a'); c.fillStyle = '#7ab0d8'; c.fillRect(240, 180, R - 240, BOT - 180);
    var tx = fx + Math.cos(a) * len, ty = fy + Math.sin(a) * len;
    var fl = 180 - 58 * p;
    line(c, 'rgba(40,40,40,0.7)', 1.5, tx, ty, tx + 30, fl - 8);
    c.fillStyle = '#e8402e'; ell(c, tx + 30, fl, 6, 9); c.fillStyle = '#ffffff'; c.fillRect(tx + 24, fl, 12, 4);
    nib(c, '#5a3a1a', 7); c.lineCap = 'round'; sline(c, fx, fy, fx + Math.cos(a) * 120, fy + Math.sin(a) * 120);
    nib(c, '#7a5a2a', 3.5); sline(c, fx + Math.cos(a) * 120, fy + Math.sin(a) * 120, tx, ty);
    c.fillStyle = '#4a4a4a'; circ(c, fx + Math.cos(a) * 30, fy + Math.sin(a) * 30 + 8, 8);
    var hx = fx + Math.cos(a) * 78, hy = fy + Math.sin(a) * 78;
    c.fillStyle = SKIN; circ(c, fx, fy, 11); circ(c, hx, hy, 11);
    return { F: [fx, fy + 12], L: [tx, ty + 24], E: [hx + 14, hy + 50, hx + 14, hy + 8] };
  }
  function arm(c, p) {
    var ex = 150, ey = 200, a = -0.75 * p;
    /* the upper arm down from the shoulder */
    rect(c, '#5a8ac8', 112, TOP, 76, 44);
    rect(c, SKIN, 134, 70, 32, ey - 64);
    c.save(); c.translate(ex, ey); c.rotate(a);
    rect(c, SKIN, -4, -14, 162, 28);
    c.fillStyle = SKIN; circ(c, 162, -2, 16);
    c.fillStyle = '#e8702a'; circ(c, 170, -30, 18); nib(c, '#8a3a1a', 1.5); c.beginPath(); c.arc(170, -30, 18, 0, TAU); c.stroke();
    c.restore();
    c.fillStyle = SKIN; circ(c, ex, ey, 17);
    /* the biceps, from the shoulder to just in front of the elbow */
    var at = rp(ex + 34, ey - 12, ex, ey, a);
    c.fillStyle = '#d8706a';
    c.beginPath(); c.moveTo(158, 84); c.quadraticCurveTo(190 + 22 * p, (84 + at[1]) / 2, at[0], at[1]); c.quadraticCurveTo(164, (84 + at[1]) / 2, 150, 84); c.fill();
    var ball = rp(ex + 170, ey - 30, ex, ey, a);
    return { F: [ex, ey + 18], L: [ball[0] + 34, ball[1] + 6], E: [at[0] + 18, at[1] + 40, at[0] + 18, at[1] - 4] };
  }
  var LOOKS = { seesaw: seesaw, scissors: scissors, hammer: hammer, nod: nod, barrow: barrow, opener: opener, tiptoe: tiptoe, jump: jump, tweezers: tweezers, broom: broom, rod: rod, arm: arm };
  /* the little diagram under the picture: a beam with the three marks in
     this class's order, the middle one lit */
  var ORDER = { first: ['E', 'F', 'L'], second: ['F', 'L', 'E'], third: ['F', 'E', 'L'] };
  var NAMES = { F: 'fulcrum', L: 'load', E: 'effort' };
  function diagram(c, k, e) {
    var y = 270, X = [96, 210, 324], O = ORDER[k], i;
    c.save(); c.globalAlpha = e;
    rect(c, 'rgba(255,255,255,0.75)', 40, 240, 340, 70);
    c.fillStyle = GLOW; ell(c, X[1], y + 4, 46, 22);
    line(c, '#5a4a3a', 5, 60, y, 360, y);
    for (i = 0; i < 3; i++) {
      var m = O[i], x = X[i];
      if (m === 'F') markF(c, x, y + 3);
      else if (m === 'L') markL(c, x, y - 12);
      else if (k === 'first') markE(c, x, y - 28, x, y - 16);
      else markE(c, x, y - 2, x, y - 14);
      cfont(c, (i === 1 ? '900' : '700') + ' 15px Nunito, sans-serif');
      c.fillStyle = i === 1 ? '#6a4a00' : '#4a4a4a'; c.fillText(NAMES[m], x, y + 30, 100);
    }
    c.restore();
  }
  var SAYS = { first: 'the fulcrum is in the middle', second: 'the load is in the middle', third: 'the effort is in the middle' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#2e3a44'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8ccd8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var p = play ? ease(clamp((t - 0.2) / 1.6, 0, 1)) : 0, m = play ? clamp((t - 0.6) / 0.6, 0, 1) : 0;
    back(c);
    var M = LOOKS[C.look](c, p);
    marks(c, M, m);
    if (play) {
      diagram(c, C.k, clamp((t - 1.0) / 0.6, 0, 1));
      c.save(); c.globalAlpha = clamp((t - 1.6) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 322);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: a little beam with its three marks */
  function icon(c, id, x, y) {
    c.save();
    c.fillStyle = '#eef2f6'; c.fillRect(x - 16, y - 16, 32, 32);
    var O = ORDER[id], X = [x - 11, x, x + 11], i;
    line(c, '#5a4a3a', 2.5, x - 14, y + 2, x + 14, y + 2);
    for (i = 0; i < 3; i++) {
      if (O[i] === 'F') { c.fillStyle = FUL; poly(c, [X[i], y + 3, X[i] - 5, y + 11, X[i] + 5, y + 11]); }
      else if (O[i] === 'L') rect(c, LOAD, X[i] - 4, y - 7, 8, 8);
      else GG.dr.arrowW(c, X[i], y - 12, X[i], y - 1, EFF, 2);
    }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which class of lever?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var LC = GG.LeverClass = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 128, -1180, -300, 5, true, 2); },
    labelOf: function () { return ['LEVERS', 'lever models']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find which class of lever each card is' : 'Tap to look at today\u2019s lever cards';
    },

    /* ---------- in the world ---------- */
    /* a toy wheelbarrow on a stand. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.lineCap = 'round';
        GG.dr.nib(c, '#6a4a2a', 1.6); GG.dr.sline(c, -10, -18, -10, -14);
        GG.dr.nib(c, '#8a5a30', 2); GG.dr.sline(c, -14, -21, -22, -24);
        c.fillStyle = '#c8402e'; c.beginPath(); c.moveTo(-15, -30); c.lineTo(10, -30); c.lineTo(7, -19); c.lineTo(-12, -19); c.closePath(); c.fill();
        c.fillStyle = '#e8a030'; c.beginPath(); c.ellipse(-3, -31, 9, 3.5, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(11, -18, 4.5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#9a9a9a'; c.beginPath(); c.arc(11, -18, 1.5, 0, Math.PI * 2); c.fill();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'fc-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(LC, {
    key: 'leverclass', pre: 'fc', per: PER_DAY, order: order, qs: QS, facts: GG.LEVER_CLASS_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Every lever has a fulcrum it turns on, an effort that pushes or pulls it, and a load it moves. The middle one tells you its class: the fulcrum in the middle is first class, the load second class and the effort third class. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it a first, second or third class lever?';
    },
    run: 'Watch the lever\u2026', more: 'And a question about levers:',
    at: 'the lever models'
  });
  GG.tableBase(LC, { key: 'leverclass', pre: 'fc', hint: 'Near here there is a table of lever models. Is each one a first, second or third class lever?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
