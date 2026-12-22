/* Guin's Garden - v1.195: Hinge, ball-and-socket or pivot joint?

   A posing figure on a stand: a little wooden figure with round joints,
   one arm raised. Each day three cards come up, one at a time, out of
   twelve: bending an elbow or a knee, straightening an arm or a leg, arm
   circles, reaching up high, leg circles, swinging a leg out, shaking your
   head, looking left and right, turning a palm up and down, and flipping a
   hand over. She says which kind of joint does the moving: a hinge joint,
   a ball-and-socket joint or a pivot joint. Then the wooden figure makes
   the move, with that joint lit up.
   Every fact was checked (December 2026):
   - NIAMS (National Institutes of Health), "Health Lesson: Learning About
     Joints": a joint is where two or more bones connect; hinge joints like
     elbows and knees only allow movement in one direction; ball-and-socket
     joints like your shoulders and hips allow movement in many directions
     (make a fist with one hand and cup it with the other: this is how they
     work); pivot joints like the one in your neck allow rotating or
     twisting motion; the saddle joint at the base of your thumb moves back
     and forth and side to side; cartilage covers the surface of a bone at a
     joint and reduces friction; ligaments connect bones together; the
     bones of your skull were flexible when you were born and have since
     fused together, so those joints do not move.
   - Lumen Learning, "Joints and Skeletal Movement" (from OpenStax
     Biology, CC BY 4.0): in ball-and-socket joints a rounded, ball-like
     end of one bone fits into a cuplike socket of another bone, which
     allows the greatest range of motion; in pivot joints the rounded end
     of one bone fits into a ring formed by the other bone and turns; the
     joint between the first and second bones of the neck is a pivot joint,
     and so is the joint that lets the palm be turned up and down; the
     elbow is a hinge joint.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.joints = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3705;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'hinge', name: 'Hinge joint', short: 'Hinge', secret: 'Bends one way' },
    { id: 'ball', name: 'Ball-and-socket joint', short: 'Ball and socket', secret: 'Many directions' },
    { id: 'pivot', name: 'Pivot joint', short: 'Pivot', secret: 'Turns and twists' }
  ];
  var CARDS = [
    { id: 'elbow', k: 'hinge', name: 'Bending an elbow', look: 'elbow', ask: 'You bend your arm at the elbow to lift a watering can up to your shoulder.',
      says: 'Hinge joint! Your elbow is a hinge joint. It moves in one direction only.' },
    { id: 'knee', k: 'hinge', name: 'Bending a knee', look: 'knee', ask: 'You bend your leg at the knee to step up onto a big step.',
      says: 'Hinge joint! Your knee is a hinge joint, so it bends only one way.' },
    { id: 'push', k: 'hinge', name: 'Straightening an arm', look: 'push', ask: 'You straighten your arm at the elbow to push a swing away from you.',
      says: 'Hinge joint! Your elbow straightens out the same one way that it bends.' },
    { id: 'kick', k: 'hinge', name: 'Straightening a leg', look: 'kick', ask: 'Sitting on a bench, you swing your lower leg out straight at the knee.',
      says: 'Hinge joint! The knee bends and straightens in one direction only.' },
    { id: 'circles', k: 'ball', name: 'Arm circles', look: 'circles', ask: 'You swing your whole arm round in a big circle at the shoulder.',
      says: 'Ball-and-socket joint! Your shoulder lets your arm move in many directions.' },
    { id: 'reach', k: 'ball', name: 'Reaching up high', look: 'reach', ask: 'You lift your arm out to the side and up over your head, all from the shoulder.',
      says: 'Ball-and-socket joint! The round top of your arm bone sits in a cup-shaped socket.' },
    { id: 'legcircle', k: 'ball', name: 'Leg circles', look: 'legcircle', ask: 'You draw a circle in the air with your foot, moving your whole leg from the hip.',
      says: 'Ball-and-socket joint! Your hip lets your leg move in many directions.' },
    { id: 'legout', k: 'ball', name: 'Swinging a leg out', look: 'legout', ask: 'You swing your leg out to the side and back again, from the hip.',
      says: 'Ball-and-socket joint! These joints allow the widest range of movement of all.' },
    { id: 'shake', k: 'pivot', name: 'Shaking your head', look: 'shake', ask: 'You shake your head to say no, turning it from side to side.',
      says: 'Pivot joint! The pivot joint in your neck lets your head turn.' },
    { id: 'look', k: 'pivot', name: 'Looking left, right', look: 'look', ask: 'Before you cross a path, you turn your head to look left and then right.',
      says: 'Pivot joint! In a pivot joint, one bone turns inside a ring made by another bone.' },
    { id: 'palm', k: 'pivot', name: 'Palm up, palm down', look: 'palm', ask: 'You turn your hand so your palm faces up, then down again, without moving your elbow.',
      says: 'Pivot joint! The joint that turns your palm up and down is a pivot joint too.' },
    { id: 'flip', k: 'pivot', name: 'Flipping a hand over', look: 'flip', ask: 'You flip your hand over to show the back of it, then the palm again.',
      says: 'Pivot joint! Pivot joints let parts of you rotate, or twist.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'hinge', q: 'Which way can a hinge joint move?',
      opts: ['In one direction only', 'Every which way', 'It cannot move'], right: 0,
      why: 'Hinge joints, like elbows and knees, move in one direction only.' },
    { id: 'ball', q: 'Which of these are ball-and-socket joints?',
      opts: ['Shoulders and hips', 'Elbows and knees', 'Fingertips'], right: 0,
      why: 'Your shoulders and hips are ball-and-socket joints, so they move in many directions.' },
    { id: 'neck', q: 'Where is the pivot joint that lets your head turn?',
      opts: ['In your neck', 'In your knee', 'In your ankle'], right: 0,
      why: 'The pivot joint in your neck lets your head turn from side to side.' },
    { id: 'joint', q: 'What is a joint?',
      opts: ['Where bones meet', 'A kind of muscle', 'A bone in the ear'], right: 0,
      why: 'A joint is where two or more bones meet.' },
    { id: 'socket', q: 'In a ball-and-socket joint, what does the ball fit into?',
      opts: ['A cup-shaped socket', 'A ring of bone', 'A flat plate'], right: 0,
      why: 'The round end of one bone fits into a cup-shaped socket in another bone.' },
    { id: 'cartilage', q: 'What covers the ends of the bones at a joint, so they do not rub?',
      opts: ['Cartilage', 'Fingernails', 'Feathers'], right: 0,
      why: 'Cartilage covers the ends of the bones at a joint and stops them rubbing.' },
    { id: 'skull', q: 'What happened to the joints in your skull after you were born?',
      opts: ['The bones joined together', 'They grew wheels', 'They turned to ice'], right: 0,
      why: 'Your skull bones could move a little when you were born. Since then they have joined together.' },
    { id: 'palm', q: 'Which kind of joint lets you turn your palm up and down?',
      opts: ['A pivot joint', 'A hinge joint', 'No joint at all'], right: 0,
      why: 'The joint that turns your palm up and down is a pivot joint, like the one in your neck.' }
  ];
  GG.JOINT_FACTS = [
    'A joint is where two or more bones meet.',
    'Hinge joints, like your elbows and knees, move in one direction only.',
    'Ball-and-socket joints, like your shoulders and hips, move in many directions.',
    'In a ball-and-socket joint, the round end of one bone fits into a cup-shaped socket in another. They allow the widest range of movement of all.',
    'Try it: make a fist with one hand and cup it in the other. That is how a ball-and-socket joint works.',
    'Pivot joints let you twist and turn. The one in your neck lets your head turn.',
    'In a pivot joint, the round end of one bone turns inside a ring made by another bone. The joint that turns your palm up and down is a pivot joint too.',
    'The joint at the base of your thumb is a saddle joint. It moves back and forth and side to side.',
    'Cartilage covers the ends of the bones at a joint, so they do not rub against each other. Ligaments hold the bones together.',
    'When you were born, the bones of your skull were flexible. Since then they have joined together, so those joints do not move.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('joints', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336, GY = 296;
  var WOOD = '#dcb47e', EDGE = '#8a6440', KNOB = '#b4854e', LIT = '#f0a020';
  function sky(c) {
    var g = c.createLinearGradient(0, TOP, 0, GY);
    g.addColorStop(0, '#9ccbe8'); g.addColorStop(1, '#e4f0f6');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    rect(c, '#7aa856', L, GY, R - L, BOT - GY);
  }
  /* one wooden piece from a to b */
  function bone(c, a, b, w) {
    c.lineCap = 'round';
    nib(c, EDGE, w + 4); sline(c, a[0], a[1], b[0], b[1]);
    nib(c, WOOD, w); sline(c, a[0], a[1], b[0], b[1]);
  }
  function knob(c, p, r) { c.fillStyle = EDGE; circ(c, p[0], p[1], r + 2); c.fillStyle = KNOB; circ(c, p[0], p[1], r); }
  /* where a piece of length n ends, from p, at angle a from straight down
     (s = +1 turns it towards the right of the picture, -1 to the left) */
  function end(p, n, a, s) { return [p[0] + s * Math.sin(a) * n, p[1] + Math.cos(a) * n]; }
  /* a ring round the joint that moves, brighter while it moves */
  function lit(c, p, k) {
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    nib(c, LIT, 4); c.beginPath(); c.arc(p[0], p[1], 16, 0, TAU); c.stroke();
    c.globalAlpha = k * 0.35; c.fillStyle = LIT; circ(c, p[0], p[1], 16);
    c.restore();
  }
  function head(c, x, y, turn, side) {
    c.fillStyle = EDGE; ell(c, x, y, 24, 26); c.fillStyle = WOOD; ell(c, x, y, 22, 24);
    c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, x - 8, y - 10, 7, 5);
    c.fillStyle = '#5a3e22';
    if (side) { circ(c, x + 12, y - 4, 3); poly(c, [x + 21, y - 2, x + 28, y + 4, x + 21, y + 6]); return; }
    var dx = 13 * turn;
    if (Math.abs(turn) < 0.85) circ(c, x - 9 + dx, y - 4, 3);
    if (Math.abs(turn) < 0.85 || turn > 0) circ(c, x + 9 + dx, y - 4, 3);
    if (turn <= -0.85) circ(c, x - 9 + dx, y - 4, 3);
    c.fillStyle = KNOB; ell(c, x + dx * 1.3, y + 5, 3.5, 4.5);
  }
  /* the figure seen from the front. P: shoulder and elbow angles of the
     arm on the right of the picture (a, b), its hip and knee (h, k), the
     head's turn, and which joint is lit */
  function front(c, P, glow) {
    var cx = 210, SH = [[180, 136], [240, 136]], HP = [[194, 206], [226, 206]];
    var arms = [[0.18, 0.08], [P.a || 0.18, P.b || 0.08]], legs = [[0.06, 0], [P.h || 0.06, P.k || 0]];
    var pts = {}, i;
    /* legs first, then the body, then the arms */
    for (i = 0; i < 2; i++) {
      var s = i ? 1 : -1, kn = end(HP[i], 46, legs[i][0], s), ft = P.foot && i ? P.foot : end(kn, 44, legs[i][0] + legs[i][1], s);
      if (P.foot && i) kn = [(HP[i][0] + ft[0]) / 2, (HP[i][1] + ft[1]) / 2];
      bone(c, HP[i], kn, 13); bone(c, kn, ft, 12); knob(c, kn, 7);
      c.fillStyle = EDGE; ell(c, ft[0] + s * 6, ft[1] + 2, 12, 6); c.fillStyle = WOOD; ell(c, ft[0] + s * 6, ft[1] + 1, 10, 4.5);
      pts['knee' + i] = kn; pts['hip' + i] = HP[i];
    }
    c.fillStyle = EDGE; poly(c, [176, 128, 244, 128, 234, 198, 228, 214, 192, 214, 186, 198]);
    c.fillStyle = WOOD; poly(c, [179, 131, 241, 131, 231, 197, 226, 211, 194, 211, 189, 197]);
    knob(c, HP[0], 8); knob(c, HP[1], 8);
    bone(c, [cx, 122], [cx, 112], 12);
    head(c, cx, 92, P.turn || 0);
    pts.neck = [cx, 118];
    for (i = 0; i < 2; i++) {
      var s2 = i ? 1 : -1, el = end(SH[i], 48, arms[i][0], s2), wr = end(el, 44, arms[i][0] + arms[i][1], s2);
      bone(c, SH[i], el, 12); bone(c, el, wr, 11); knob(c, SH[i], 8); knob(c, el, 6.5);
      if (i && P.hand) P.hand(c, wr, Math.PI - (arms[i][0] + arms[i][1]));
      else { c.fillStyle = EDGE; circ(c, wr[0], wr[1], 9); c.fillStyle = WOOD; circ(c, wr[0], wr[1], 7.5); }
      pts['shoulder' + i] = SH[i]; pts['elbow' + i] = el; pts['wrist' + i] = wr;
    }
    if (glow) lit(c, pts[glow[0]], glow[1]);
    return pts;
  }
  /* the figure seen from the side, facing right. P: upper arm and forearm
     angles (a, f), thigh and shin of the near leg (t, s), the far leg's
     (t2, s2), and the hip's place */
  function side(c, P, glow) {
    var hip = P.hip || [200, 206], sh = [hip[0] + (P.lean || 0), hip[1] - 72], pts = {};
    var kn2 = end(hip, 46, P.t2 || 0, 1), ft2 = end(kn2, 44, P.s2 == null ? (P.t2 || 0) : P.s2, 1);
    c.save(); c.globalAlpha = 0.75; bone(c, hip, kn2, 12); bone(c, kn2, ft2, 11); knob(c, kn2, 6);
    c.fillStyle = EDGE; ell(c, ft2[0] + 8, ft2[1] + 2, 13, 6); c.restore();
    c.fillStyle = EDGE; poly(c, [sh[0] - 20, sh[1] - 8, sh[0] + 20, sh[1] - 8, hip[0] + 18, hip[1] + 6, hip[0] - 18, hip[1] + 6]);
    c.fillStyle = WOOD; poly(c, [sh[0] - 17, sh[1] - 5, sh[0] + 17, sh[1] - 5, hip[0] + 15, hip[1] + 3, hip[0] - 15, hip[1] + 3]);
    bone(c, [sh[0], sh[1] - 10], [sh[0], sh[1] - 20], 12);
    head(c, sh[0], sh[1] - 42, 0, true);
    var kn = end(hip, 46, P.t || 0, 1), ft = end(kn, 44, P.s == null ? (P.t || 0) : P.s, 1);
    bone(c, hip, kn, 13); bone(c, kn, ft, 12); knob(c, hip, 8); knob(c, kn, 7);
    c.fillStyle = EDGE; ell(c, ft[0] + 8, ft[1] + 2, 13, 6); c.fillStyle = WOOD; ell(c, ft[0] + 8, ft[1] + 1, 11, 4.5);
    var el = end(sh, 48, P.a || 0, 1), wr = end(el, 44, P.f == null ? (P.a || 0) : P.f, 1);
    bone(c, sh, el, 12); bone(c, el, wr, 11); knob(c, sh, 8); knob(c, el, 6.5);
    c.fillStyle = EDGE; circ(c, wr[0], wr[1], 9); c.fillStyle = WOOD; circ(c, wr[0], wr[1], 7.5);
    pts.elbow = el; pts.knee = kn; pts.wrist = wr; pts.hip = hip; pts.shoulder = sh;
    if (glow) lit(c, pts[glow[0]], glow[1]);
    return pts;
  }
  /* a hand from the wrist at p, pointing along rot (0 = up), turned by u:
     1 palm towards us, -1 the back, 0 edge on; the thumb swaps sides as it
     turns over */
  var FING = [[-9, 20], [-3, 24], [3, 23], [9, 19]];
  function hand(c, p, u, z, rot) {
    var w = Math.max(0.14, Math.abs(u)), side = u >= 0 ? 1 : -1, i, col = u >= 0 ? '#f2d6ac' : '#cc9c62';
    c.save(); c.translate(p[0], p[1]); c.rotate(rot || 0); c.scale(z * w, z);
    c.lineCap = 'round';
    for (var pass = 0; pass < 2; pass++) {
      nib(c, pass ? col : EDGE, pass ? 6 : 9);
      for (i = 0; i < 4; i++) sline(c, FING[i][0], -26, FING[i][0], -26 - FING[i][1]);
      sline(c, side * 10, -8, side * 21, -22);
    }
    c.fillStyle = EDGE; c.beginPath(); c.roundRect ? c.roundRect(-14, -32, 28, 34, 8) : c.rect(-14, -32, 28, 34); c.fill();
    c.fillStyle = col; c.beginPath(); c.roundRect ? c.roundRect(-12, -30, 24, 30, 7) : c.rect(-12, -30, 24, 30); c.fill();
    if (u >= 0) { nib(c, 'rgba(140,90,40,0.55)', 1.6); sline(c, -8, -20, 8, -24); sline(c, -7, -12, 6, -16); }
    else { c.fillStyle = 'rgba(120,80,40,0.45)'; for (i = 0; i < 4; i++) circ(c, FING[i][0], -28, 2); }
    c.restore();
  }
  function arrowArc(c, x, y, r, a0, a1, k) {
    if (k <= 0) return;
    c.save(); c.globalAlpha = k; nib(c, '#ffffff', 4); c.setLineDash([8, 7]);
    c.beginPath(); c.arc(x, y, r, a0, a1, a1 < a0); c.stroke(); c.setLineDash([]);
    var ex = x + Math.cos(a1) * r, ey = y + Math.sin(a1) * r, d = a1 < a0 ? -1 : 1, tx = -Math.sin(a1) * d, ty = Math.cos(a1) * d;
    c.fillStyle = '#ffffff'; poly(c, [ex + tx * 10, ey + ty * 10, ex - ty * 7 - tx * 2, ey + tx * 7 - ty * 2, ex + ty * 7 - tx * 2, ey - tx * 7 - ty * 2]);
    c.restore();
  }
  function label(c, s, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, 300) + 18;
    c.fillStyle = 'rgba(30,26,20,0.72)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, 300);
  }
  var SAYS = { hinge: 'a hinge joint bends one way', ball: 'a ball-and-socket joint moves every way', pivot: 'a pivot joint turns' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#3e3046'; c.fillRect(0, 0, CW, CH);
    rect(c, '#d4ccbe', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    sky(c);
    var look = C.look, e = play ? ease(clamp((t - 0.3) / 1.6, 0, 1)) : 0, g = play ? clamp(t / 0.5, 0, 1) : 0;
    var w = play ? Math.sin(Math.max(0, t - 0.3) * 2.6) : 0, P;
    switch (look) {
      case 'elbow':
        side(c, { a: 0.05, f: 0.05 + 2.4 * e }, ['elbow', g]);
        P = end(end([200, 134], 48, 0.05, 1), 44, 0.05 + 2.4 * e, 1);
        /* the watering can hangs from the hand */
        nib(c, '#3a6a9a', 4); sline(c, P[0] + 16, P[1] + 22, P[0] + 36, P[1] + 8); sline(c, P[0], P[1] + 10, P[0], P[1]);
        rect(c, '#3a6a9a', P[0] - 19, P[1] + 8, 38, 32); rect(c, '#4a8ac8', P[0] - 17, P[1] + 10, 34, 28);
        break;
      case 'push':
        P = side(c, { a: 0.9 + 0.65 * e, f: 2.2 - 0.65 * e, lean: 6 }, ['elbow', g]);
        /* the swing seat moving away */
        var sx = 300 + 40 * e;
        nib(c, '#6a5a48', 3); sline(c, 330, TOP, sx - 10, 200); sline(c, 370, TOP, sx + 40, 200);
        rect(c, '#a86a3a', sx - 18, 196, 66, 10);
        break;
      case 'knee':
        rect(c, '#b8a890', 238, 264, 160, 32); rect(c, '#9a8a72', 238, 264, 160, 6);
        side(c, { t: 1.3 * e, s: 0.1 * e, t2: -0.08, s2: -0.08 }, ['knee', g]);
        break;
      case 'kick':
        /* sitting on a bench */
        rect(c, '#a86a3a', 110, 214, 110, 12); rect(c, '#7a4a28', 118, 226, 10, 70); rect(c, '#7a4a28', 204, 226, 10, 70);
        side(c, { hip: [170, 206], t: 1.57, s: 0.05 + 1.52 * e, t2: 1.57, s2: 0.05, a: 0.1, f: 0.3 }, ['knee', g]);
        break;
      case 'circles':
        P = front(c, { a: 0.18 + TAU * e, b: 0 }, ['shoulder1', g]);
        arrowArc(c, 240, 136, 108, -0.6, 2.2, play ? clamp((t - 0.2) / 0.4, 0, 1) : 0);
        break;
      case 'reach':
        front(c, { a: 0.18 + 2.55 * e, b: 0.05 }, ['shoulder1', g]);
        arrowArc(c, 240, 136, 104, 1.3, -1.3, play ? clamp((t - 0.2) / 0.4, 0, 1) * (1 - e * 0.6) : 0);
        break;
      case 'legcircle':
        /* the foot goes round a circle out to the side */
        var ph = (play ? Math.max(0, t - 0.3) : 0) * 3.4, ox = 236 + 34 * e, oy = 294 - 12 * e;
        var fx = ox + 22 * Math.cos(ph) * e, fy = oy + 12 * Math.sin(ph) * e;
        front(c, { h: Math.atan2(fx - 226, fy - 206), k: 0 }, ['hip1', g]);
        if (play) { c.save(); c.globalAlpha = e * 0.8; nib(c, '#ffffff', 3); c.setLineDash([6, 6]); c.beginPath(); c.ellipse(ox + 6, oy, 26, 14, 0, 0, TAU); c.stroke(); c.restore(); }
        break;
      case 'legout':
        front(c, { h: 0.06 + 0.75 * e * (0.5 + 0.5 * Math.cos(Math.max(0, t - 1.9) * 3)), k: 0 }, ['hip1', g]);
        break;
      case 'shake':
        front(c, { turn: 0.9 * w * e }, ['neck', g]);
        if (play) { arrowArc(c, 210, 92, 40, -2.3, -0.84, e); arrowArc(c, 210, 92, 40, -0.84, -2.3, e * 0.6); }
        break;
      case 'look':
        /* a path to cross */
        rect(c, '#8a8680', L, 262, R - L, 34);
        c.fillStyle = '#f2f2ee'; for (var i = 0; i < 6; i++) c.fillRect(30 + i * 66, 276, 36, 6);
        var lt = play ? Math.max(0, t - 0.3) : 0, turn = lt < 0.9 ? -lt / 0.9 : lt < 1.6 ? -1 : lt < 2.4 ? -1 + 2 * (lt - 1.6) / 0.8 : 1;
        front(c, { turn: 0.95 * turn }, ['neck', g]);
        if (play) { c.fillStyle = '#ffffff'; cfont(c, '800 16px Nunito, sans-serif'); c.globalAlpha = clamp(-turn, 0, 1); c.fillText('left', 70, 92, 80); c.globalAlpha = clamp(turn, 0, 1); c.fillText('right', 350, 92, 80); c.globalAlpha = 1; }
        break;
      case 'palm':
        var u = Math.cos(4 * Math.PI * e);
        front(c, { a: 0.45, b: 1.25, hand: function (cc, p, r) { hand(cc, p, u, 1.4, r); } }, ['wrist1', g]);
        break;
      case 'flip':
        /* close up: a forearm from below and a big hand */
        var u2 = -Math.cos(3 * Math.PI * e);
        bone(c, [210, BOT + 30], [210, 226], 44);
        hand(c, [210, 216], u2, 2.6, 0);
        c.fillStyle = EDGE; circ(c, 210, 226, 22); c.fillStyle = KNOB; circ(c, 210, 226, 19);
        lit(c, [210, 226], g);
        break;
    }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 318);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side */
  function icon(c, id, x, y) {
    c.save(); c.lineCap = 'round';
    if (id === 'hinge') { nib(c, EDGE, 6); sline(c, x - 13, y + 10, x, y); sline(c, x, y, x + 12, y - 12); c.fillStyle = KNOB; circ(c, x, y, 4.5); }
    else if (id === 'ball') { c.fillStyle = EDGE; c.beginPath(); c.arc(x, y + 2, 13, 0, Math.PI); c.fill(); c.fillStyle = WOOD; circ(c, x, y, 9); nib(c, EDGE, 5); sline(c, x, y - 6, x + 6, y - 16); }
    else { nib(c, EDGE, 3); c.beginPath(); c.arc(x, y, 12, 0, TAU); c.stroke(); c.fillStyle = WOOD; circ(c, x, y, 7); nib(c, LIT, 2.5); c.beginPath(); c.arc(x, y, 16, -2.6, -0.6); c.stroke(); }
    c.restore();
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which joint?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 150 + i * 62, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 428, y - 24, 160, 48);
      icon(c, K.id, 448, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 526, y, 124);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var JT = GG.Joints = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 122, -1180, -300, 5, true, 2); },
    labelOf: function () { return ['JOINTS', 'posing figure']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which joint makes each move' : 'Tap to look at today\u2019s joint cards';
    },

    /* ---------- in the world ---------- */
    /* a little wooden posing figure on a pole, one arm up, its round
       joints darker, on a stand. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#6a4a2e'; c.fillRect(-7, -18, 14, 4); c.fillRect(-1, -28, 2, 10);
        c.lineCap = 'round';
        function seg(x0, y0, x1, y1) { GG.dr.nib(c, '#7a5430', 3.6); GG.dr.sline(c, x0, y0, x1, y1); GG.dr.nib(c, '#e2ba84', 2); GG.dr.sline(c, x0, y0, x1, y1); }
        seg(-2, -30, -5, -24); seg(-5, -24, -6, -18); seg(2, -30, 5, -24); seg(5, -24, 7, -19);
        c.fillStyle = '#7a5430'; c.beginPath(); c.ellipse(0, -35, 4.4, 6.4, 0, 0, TAU); c.fill();
        c.fillStyle = '#e2ba84'; c.beginPath(); c.ellipse(0, -35, 3.2, 5.2, 0, 0, TAU); c.fill();
        seg(-3, -39, -8, -34); seg(-8, -34, -10, -28); seg(3, -39, 8, -43); seg(8, -43, 12, -48);
        c.fillStyle = '#7a5430'; c.beginPath(); c.arc(0, -45, 4.4, 0, TAU); c.fill();
        c.fillStyle = '#e2ba84'; c.beginPath(); c.arc(0, -45, 3.4, 0, TAU); c.fill();
        c.fillStyle = '#9a6a3a'; [[-8, -34], [8, -43], [-5, -24], [5, -24]].forEach(function (p) { c.beginPath(); c.arc(p[0], p[1], 1.4, 0, TAU); c.fill(); });
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'jt-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(JT, {
    key: 'joints', pre: 'jt', per: PER_DAY, order: order, qs: QS, facts: GG.JOINT_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'A joint is where two or more bones meet. Hinge joints bend one way, ball-and-socket joints move in many directions, and pivot joints turn. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it a hinge, ball-and-socket or pivot joint?';
    },
    run: 'Watch the wooden figure\u2026', more: 'And a question about joints:',
    note: function (D, qn) { return 'Days at the posing figure: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(JT, { key: 'joints', pre: 'jt', hint: 'Near here there is a posing figure. Does each move use a hinge, ball-and-socket or pivot joint?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
