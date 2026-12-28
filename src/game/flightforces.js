/* Guin's Garden - v1.344: Lift, weight, thrust or drag?

   A flight forces board: on the left of the card, a picture about one of
   the four forces on an aeroplane in flight, lift (made mostly by the
   wings, holding it up), weight (pulling it towards the centre of the
   Earth), thrust (made by the engines, moving it forwards) or drag (the
   air pushing back against it); on the right, four windows, one for
   each, a little plane in the sky, where the card's one lights up in gold
   and its arrow grows. Each day three cards come up, one at a time, out
   of twelve, and she says which force it is. The force boards have
   pushes and pulls, balanced forces and the kinds of force, but none for
   the four forces of flight. Checked (December 2026):
   - NASA Glenn Research Center, Beginner's Guide to Aeronautics, "Four
     Forces on an Airplane": weight is always directed towards the centre
     of the Earth, and depends on the mass of all the plane's parts, plus
     the fuel and the payload; lift acts at right angles to the flight
     direction, and most of it is made by the wings; drag acts along and
     against the flight direction, the air resisting the plane's motion;
     thrust is made by the engines, its direction depending on how they
     are attached; balanced forces mean the plane cruises at a constant
     speed, unbalanced ones speed it up in the direction of the largest;
     gliders have no engines, yet their wings make lift; the Space
     Shuttle's rocket engines only launched it into space, and it came
     back as a glider; paper aeroplanes fly with no engine too.
   - NASA Glenn, "What is Lift?": lift directly opposes the weight of a
     plane and holds it in the air; it is made when a moving flow of air is
     turned by a solid object; no air, no lift, and no motion, no lift.
   - NASA Glenn, "What is Drag?": drag opposes a plane's motion through the
     air; part of it depends on the plane's shape; if there is no air (or
     other fluid), there is no drag.
   - NASA Glenn, "What is Thrust?": thrust moves a plane through the air;
     an engine speeds up gas towards its back, and the thrust is made in
     the opposite direction; propellers, jet engines and rockets make it;
     thrust overcomes the drag of a plane and the weight of a rocket.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.flightforces = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,42,64,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8175;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'lft', name: 'Lift', short: 'Lift', secret: 'Holds it up' },
    { id: 'wgt', name: 'Weight', short: 'Weight', secret: 'Pulls it down' },
    { id: 'thr', name: 'Thrust', short: 'Thrust', secret: 'Pushes it forwards' },
    { id: 'drg', name: 'Drag', short: 'Drag', secret: 'Holds it back' }
  ];
  var CARDS = [
    { id: 'wings', k: 'lft', name: 'Made by the wings', ask: 'On a big passenger plane, the wings make most of this force.',
      says: 'Lift! Other parts of the plane make a little too.' },
    { id: 'up', k: 'lft', name: 'Up in the air', ask: 'This force holds a flying plane up in the air, against the pull of gravity.',
      says: 'Lift! It is made as the wings turn the moving air.' },
    { id: 'glider', k: 'lft', name: 'A glider’s wings', ask: 'A glider has no engine at all, yet its wings still make this force.',
      says: 'Lift! Without air, wings make none at all.' },
    { id: 'centre', k: 'wgt', name: 'To the centre', ask: 'This force always pulls the plane towards the centre of the Earth.',
      says: 'Weight! Gravity pulls on every part of the plane.' },
    { id: 'fuel', k: 'wgt', name: 'Fuel and bags', ask: 'This force grows as the plane takes on more fuel, passengers and bags.',
      says: 'Weight! It depends on the mass of everything on board.' },
    { id: 'rocket', k: 'wgt', name: 'Straight up', ask: 'A rocket’s engines must push harder than this force for it to climb straight up.',
      says: 'Weight! A rocket has to beat its own pull towards the Earth.' },
    { id: 'engines', k: 'thr', name: 'From the engines', ask: 'The engines make this force, which moves the plane forwards through the air.',
      says: 'Thrust! Propellers, jets and rockets all make it.' },
    { id: 'gas', k: 'thr', name: 'Gas out the back', ask: 'An engine pushes gas out of its back, and this force pushes the plane the other way.',
      says: 'Thrust! The gas goes back, so the plane goes forwards.' },
    { id: 'shuttle', k: 'thr', name: 'Off into space', ask: 'The Space Shuttle’s rocket engines made this force only to launch it into space.',
      says: 'Thrust! The Shuttle came back down as a glider.' },
    { id: 'push', k: 'drg', name: 'The air pushes back', ask: 'The air pushes back against the plane as it moves through it.',
      says: 'Drag! It works against the way the plane flies.' },
    { id: 'shape', k: 'drg', name: 'The plane’s shape', ask: 'Part of this force depends on the shape of the plane.',
      says: 'Drag! This part is called form drag.' },
    { id: 'noair', k: 'drg', name: 'Against the engines', ask: 'The engines must push to beat this force, or the plane slows down.',
      says: 'Drag! When the engines just match it, the plane keeps a steady speed.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'down', q: 'Which force pulls a plane towards the centre of the Earth?',
      opts: ['Weight', 'Lift', 'Thrust'], right: 0,
      why: 'Weight always pulls towards the centre of the Earth.' },
    { id: 'wings', q: 'Which part of a passenger plane makes most of its lift?',
      opts: ['The wings', 'The tail lights', 'The windows'], right: 0,
      why: 'Most of a plane\u2019s lift is made by its wings.' },
    { id: 'engines', q: 'What makes the thrust that moves a plane forwards?',
      opts: ['Its engines', 'Its wheels', 'Its seats'], right: 0,
      why: 'The engines make thrust, by pushing gas out of their backs.' },
    { id: 'air', q: 'What is the force called when the air pushes back on a moving plane?',
      opts: ['Drag', 'Weight', 'Lift'], right: 0,
      why: 'That is drag, and it acts against the way the plane is flying.' },
    { id: 'glider', q: 'How can a glider fly with no engine?',
      opts: ['Its wings still make lift', 'It is filled with helium', 'It hangs from a cable'], right: 0,
      why: 'Its wings still make lift as it moves through the air.' },
    { id: 'balanced', q: 'What happens when all four forces on a flying plane are balanced?',
      opts: ['It cruises at a steady speed', 'It stops in mid-air', 'It falls like a stone'], right: 0,
      why: 'It cruises at a constant speed. Unbalanced forces would speed it up or slow it down.' },
    { id: 'space', q: 'Why can wings not make lift in space?',
      opts: ['There is no air there', 'It is too cold', 'The stars get in the way'], right: 0,
      why: 'Wings need moving air to make lift: no air, no lift.' },
    { id: 'shuttle', q: 'How did the Space Shuttle come back down from space?',
      opts: ['As a glider', 'With its engines roaring', 'On a parachute only'], right: 0,
      why: 'Its rocket engines only launched it. It came back down as a glider.' }
  ];
  GG.FLIGHTFORCES_FACTS = [
    'Four forces act on a plane in flight: lift, weight, thrust and drag.',
    'Lift holds a plane up in the air. On a passenger plane, most of it is made by the wings.',
    'Lift is made when moving air is turned by the wings. No air, no lift, and no movement, no lift.',
    'Weight always pulls towards the centre of the Earth. It grows with the fuel, passengers and bags on board.',
    'Thrust moves a plane forwards. An engine pushes gas out of its back, and the plane is pushed the other way.',
    'Propellers, jet engines and rockets all make thrust. A rocket needs enough thrust to beat its own weight.',
    'Drag is the air pushing back on a plane as it moves. Part of it depends on the plane\u2019s shape.',
    'When the four forces are balanced, a plane cruises at a steady speed. When they are not, it speeds up or slows down.',
    'Gliders and paper planes have no engines, but their wings still make lift.',
    'The Space Shuttle used its rocket engines only to launch into space. It came back down as a glider.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1a2a40', BODY = '#f4f6fa', TRIM = '#3a6ab8', ARROW = '#e8604a';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function sky(c, x, y, w, h) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#6aaee0'); g.addColorStop(1, '#cfe8f8');
    c.fillStyle = g; c.fillRect(x, y, w, h);
    c.fillStyle = 'rgba(255,255,255,0.85)';
    for (var i = 0; i < 3; i++) { var cx = x + 20 + rnd(i, x + 1) * (w - 40), cy = y + 16 + rnd(i, y + 2) * (h * 0.6); c.beginPath(); c.ellipse(cx, cy, 14, 5, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(cx + 8, cy - 3, 9, 5, 0, 0, TAU); c.fill(); }
  }
  /* a plane seen from the side, flying to the right; (x, y) its middle, s its size (1 = 100 px long) */
  function plane(c, x, y, s, o) {
    o = o || {};
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = TRIM; poly(c, [-44, -2, -52, -24, -40, -24, -30, -4]);                       // tail fin
    c.fillStyle = '#9ab0c8'; poly(c, [-8, 2, 10, 2, -14, 18, -22, 18]);                           // far wing
    c.fillStyle = BODY; c.beginPath(); c.moveTo(-50, -4); c.quadraticCurveTo(-30, -9, 30, -8); c.quadraticCurveTo(52, -7, 54, 0); c.quadraticCurveTo(50, 7, 30, 7); c.lineTo(-44, 5); c.closePath(); c.fill();
    nib(c, '#8a9ab0', 1.2); c.stroke();
    c.fillStyle = TRIM; c.fillRect(-40, -1, 76, 2.5);
    c.fillStyle = '#5a7090'; for (var i = 0; i < 7; i++) circ(c, -26 + i * 8, -3.5, 1.6);
    c.fillStyle = '#2a3a50'; c.beginPath(); c.moveTo(42, -6); c.quadraticCurveTo(50, -5, 52, -1); c.lineTo(42, -1); c.closePath(); c.fill();
    if (!o.noEngine) { c.fillStyle = '#c8d0dc'; c.beginPath(); c.ellipse(-2, 9, 9, 4, 0, 0, TAU); c.fill(); c.fillStyle = '#5a6070'; c.beginPath(); c.ellipse(-10, 9, 2, 3.5, 0, 0, TAU); c.fill(); }
    c.fillStyle = '#dfe6ee'; poly(c, [-6, 2, 14, 2, -18, 26, -26, 26]);                           // near wing
    c.restore();
  }
  function glider(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#e8eef4'; poly(c, [-40, -2, -46, -18, -38, -18, -30, -2]);
    c.beginPath(); c.moveTo(-44, -2); c.quadraticCurveTo(0, -8, 30, -4); c.quadraticCurveTo(40, 0, 30, 3); c.lineTo(-44, 2); c.closePath(); c.fill();
    c.fillStyle = '#6a8ab0'; c.beginPath(); c.ellipse(20, -4, 7, 3, 0, 0, TAU); c.fill();
    c.fillStyle = '#f8fafc'; poly(c, [-70, -4, 70, -4, 70, 0, -70, 0]);
    c.restore();
  }
  /* an arrow from (x, y) in direction a, length L */
  function arrow(c, x, y, a, L, col, w) {
    var ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L, hw = (w || 6) * 1.8;
    nib(c, col || ARROW, w || 6); sline(c, x, y, x + Math.cos(a) * (L - hw), y + Math.sin(a) * (L - hw));
    c.fillStyle = col || ARROW;
    poly(c, [ex, ey, ex - Math.cos(a) * hw * 1.6 + Math.cos(a + Math.PI / 2) * hw, ey - Math.sin(a) * hw * 1.6 + Math.sin(a + Math.PI / 2) * hw, ex - Math.cos(a) * hw * 1.6 - Math.cos(a + Math.PI / 2) * hw, ey - Math.sin(a) * hw * 1.6 - Math.sin(a + Math.PI / 2) * hw]);
  }
  var DIR = { lft: -Math.PI / 2, wgt: Math.PI / 2, thr: 0, drg: Math.PI };
  function four(c, x, y, k, L, lit) {
    ['lft', 'wgt', 'thr', 'drg'].forEach(function (d) { if (d !== k) { c.globalAlpha = 0.35; arrow(c, x, y, DIR[d], L * 0.7, '#ffffff', 3); c.globalAlpha = 1; } });
    arrow(c, x, y, DIR[k], L, lit || ARROW, 7);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    sky(c, 18, 54, 184, 248);
    var i;
    if (id === 'wings') {
      plane(c, 110, 170, 1.5);
      c.fillStyle = 'rgba(255,216,74,0.45)'; poly(c, [101, 173, 131, 173, 83, 209, 71, 209]);
      arrow(c, 96, 196, -Math.PI / 2, 110);
      tag(c, 'the wings', 110, 278);
    } else if (id === 'up') {
      plane(c, 110, 176, 1.3);
      arrow(c, 110, 176, -Math.PI / 2, 96);
      nib(c, 'rgba(255,255,255,0.8)', 2); c.setLineDash([5, 6]); sline(c, 110, 190, 110, 280); c.setLineDash([]);
      c.fillStyle = '#5a8a4a'; c.fillRect(18, 284, 184, 18);
      tag(c, 'up, against gravity', 110, 256);
    } else if (id === 'glider') {
      glider(c, 110, 170, 1.2);
      arrow(c, 104, 168, -Math.PI / 2, 92);
      c.fillStyle = '#5a8a4a'; poly(c, [18, 302, 18, 270, 90, 250, 160, 262, 202, 252, 202, 302]);
      tag(c, 'no engine at all', 110, 240);
    } else if (id === 'centre') {
      c.fillStyle = '#4a8ad0'; c.beginPath(); c.arc(110, 520, 260, 0, TAU); c.fill();
      c.fillStyle = '#5aa04a'; c.beginPath(); c.arc(110, 520, 260, Math.PI * 1.2, Math.PI * 1.45); c.lineTo(110, 520); c.fill();
      c.beginPath(); c.arc(110, 520, 260, Math.PI * 1.55, Math.PI * 1.8); c.lineTo(110, 520); c.fill();
      plane(c, 110, 110, 0.9);
      arrow(c, 110, 120, Math.PI / 2, 120);
      tag(c, 'to the centre of the Earth', 110, 286);
    } else if (id === 'fuel') {
      c.fillStyle = '#7a7a82'; c.fillRect(18, 236, 184, 66);
      plane(c, 100, 214, 1.3);
      c.fillStyle = '#2a2a30'; circ(c, 120, 232, 5); circ(c, 78, 232, 5);
      /* bags on a cart, and the fuel truck */
      c.fillStyle = '#c86a3a'; c.fillRect(26, 250, 14, 10); c.fillStyle = '#3a8a5a'; c.fillRect(42, 252, 12, 8); c.fillStyle = '#8a5ab0'; c.fillRect(30, 242, 12, 8);
      c.fillStyle = '#f0c040'; c.fillRect(150, 244, 42, 18); c.fillStyle = '#e8e8e8'; c.fillRect(156, 236, 30, 10); c.fillStyle = '#2a2a30'; circ(c, 158, 264, 4); circ(c, 184, 264, 4);
      tag(c, 'fuel, people and bags', 110, 288);
      arrow(c, 100, 100, Math.PI / 2, 70);
    } else if (id === 'rocket') {
      c.fillStyle = '#5a5a62'; c.fillRect(18, 272, 184, 30);
      c.save(); c.translate(110, 180);
      c.fillStyle = '#f4f6fa'; c.fillRect(-12, -60, 24, 90); poly(c, [-12, -60, 0, -86, 12, -60]);
      c.fillStyle = '#c84a3a'; poly(c, [-12, 20, -24, 34, -12, 30]); poly(c, [12, 20, 24, 34, 12, 30]);
      c.fillStyle = '#ffb040'; poly(c, [-8, 30, 0, 64, 8, 30]); c.fillStyle = '#fff0a0'; poly(c, [-4, 30, 0, 50, 4, 30]);
      c.restore();
      arrow(c, 150, 120, Math.PI / 2, 80);
      tag(c, 'it must beat this', 110, 76 + 4);
    } else if (id === 'engines') {
      plane(c, 104, 160, 1.5);
      arrow(c, 120, 196, 0, 72);
      c.fillStyle = 'rgba(255,255,255,0.6)'; for (i = 0; i < 4; i++) { c.beginPath(); c.ellipse(70 - i * 14, 174, 5 - i, 3, 0, 0, TAU); c.fill(); }
      tag(c, 'the engines', 110, 276);
    } else if (id === 'gas') {
      /* a jet engine, big: gas out of the back, the push forwards */
      c.save(); c.translate(120, 170);
      c.fillStyle = '#c8d0dc'; c.beginPath(); c.ellipse(0, 0, 44, 24, 0, 0, TAU); c.fill();
      c.fillStyle = '#5a6070'; c.beginPath(); c.ellipse(36, 0, 6, 20, 0, 0, TAU); c.fill();
      nib(c, '#8a9ab0', 2); for (i = -2; i <= 2; i++) sline(c, 36, i * 7, 42, i * 6);
      c.fillStyle = '#3a4050'; c.beginPath(); c.ellipse(-42, 0, 5, 14, 0, 0, TAU); c.fill();
      c.restore();
      nib(c, 'rgba(255,255,255,0.85)', 3); for (i = 0; i < 4; i++) sline(c, 64 - i * 10, 160 + i * 6, 24, 156 + i * 8);
      arrow(c, 120, 220, 0, 64);
      tag(c, 'gas out, plane on', 110, 276);
    } else if (id === 'shuttle') {
      c.fillStyle = '#0e1838'; c.fillRect(18, 54, 184, 120);
      c.fillStyle = '#ffffff'; for (i = 0; i < 12; i++) circ(c, 24 + rnd(i, 3) * 176, 60 + rnd(i, 4) * 100, 1);
      c.save(); c.translate(110, 170);
      c.fillStyle = '#e07a3a'; c.fillRect(-8, -60, 16, 90); poly(c, [-8, -60, 0, -76, 8, -60]);
      c.fillStyle = '#f4f6fa'; poly(c, [-22, -30, -10, -46, -10, 20, -26, 26]); c.fillRect(-26, 20, 16, 6);
      c.fillStyle = '#ffb040'; poly(c, [-6, 30, 0, 72, 6, 30]); poly(c, [-24, 26, -18, 60, -12, 26]);
      c.restore();
      arrow(c, 166, 210, -Math.PI / 2, 110);
      tag(c, 'off into space', 110, 286);
    } else if (id === 'push') {
      plane(c, 120, 168, 1.4);
      nib(c, 'rgba(255,255,255,0.9)', 2.5); for (i = 0; i < 5; i++) { var yy = 130 + i * 18; sline(c, 202, yy, 186, yy); }
      arrow(c, 80, 168, Math.PI, 56);
      tag(c, 'the air pushes back', 110, 276);
    } else if (id === 'shape') {
      /* a smooth shape and a blunt one in the same wind */
      nib(c, 'rgba(255,255,255,0.9)', 2);
      for (i = 0; i < 4; i++) { sline(c, 196, 96 + i * 12, 150, 96 + i * 12); sline(c, 196, 206 + i * 12, 150, 206 + i * 12); }
      c.fillStyle = '#f4f6fa'; c.beginPath(); c.ellipse(100, 114, 40, 14, 0, 0, TAU); c.fill();
      c.fillStyle = '#f4f6fa'; c.fillRect(72, 200, 50, 44);
      arrow(c, 60, 114, Math.PI, 24, ARROW, 4); arrow(c, 70, 222, Math.PI, 46, ARROW, 7);
      tag(c, 'smooth', 100, 148); tag(c, 'blunt', 97, 266);
    } else if (id === 'noair') {
      plane(c, 110, 164, 1.3);
      arrow(c, 140, 186, 0, 54, '#ffffff', 5); arrow(c, 72, 186, Math.PI, 54);
      tag(c, 'push against push', 110, 270);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1a2a40';
  var IX = { lft: 238, wgt: 284, thr: 330, drg: 376 }, IY = 86;
  var WX = { lft: 222, wgt: 310, thr: 222, drg: 310 }, WY = { lft: 140, wgt: 140, thr: 206, drg: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    sky(c, x, y, WW, WH);
    var bob = lit ? Math.sin(t * 2) * 2 : 0, grow = lit ? 0.6 + 0.4 * (0.5 + 0.5 * Math.sin(t * 3)) : 0.75;
    var px = x + WW / 2, py = y + WH / 2 + bob;
    plane(c, px, py, 0.42);
    arrow(c, px, py, DIR[k], 26 * grow, lit ? GOLD : ARROW, 4);
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-flightforces', BG, 0.6, function (e2) {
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
  var SAY = { lft: 'up, from the wings', wgt: 'down, from gravity', thr: 'from the engines', drg: 'back, from the air' };

  /* the key at the side: a little plane with its arrow */
  function sign(c, k, x, y) {
    c.fillStyle = '#8ac4ec'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    plane(c, x, y, 0.22);
    arrow(c, x, y, DIR[k], 12, ARROW, 3);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which force is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FlightForces = GG.dr.kit('flightforces', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'flightforces', pre: 'zj', per: PER_DAY, order: order, qs: QS, facts: GG.FLIGHTFORCES_FACTS, next: 'nextCard',
    intro: 'Here are the four forces that act on a plane in flight.',
    q: 'Which force is it?',
    run: 'Off to find out\u2026', more: 'And a question about flying:',
    at: 'the flight forces board'
  });
  GG.tableBase(SET, { label: ['FLIGHT', 'flight forces board'], prompt: ['Tap to look at the forces on a plane', 'Tap to look at today\u2019s flight cards'], spot: [271, 1180, -300, 14, true, 2], key: 'flightforces', pre: 'zj', hint: 'Near here there is a flight forces board. Is each card about lift, weight, thrust or drag?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a plane and an arrow on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#8ac4ec'; c.fillRect(-18, -46, 36, 30);
      plane(c, 0, -31, 0.3); arrow(c, 0, -31, -Math.PI / 2, 12, ARROW, 2.5);
    }], draw: ['zj-stage', GG.dr.scene(SET, 'screen-flightforces', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
