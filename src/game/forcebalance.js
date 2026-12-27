/* Guin's Garden - v1.279: Balanced or unbalanced?

   A force arrow board: on the left of the card, a picture of something
   with forces on it, like a boat floating, a cyclist at a steady speed,
   a plane racing for take-off or a parachute opening; on the right, a
   dark board with a little cart on a track. Each day three cards come up,
   one at a time, out of twelve, and she says whether the forces on it are
   balanced (its speed stays the same: it stays still, or keeps going just
   as fast) or unbalanced (its speed or its way changes). Then a puck on
   the board, seen from above, shows it, dropping a gold dot at every tick:
   between two equal arrows it stays still, or glides on with its dots at
   even gaps; with one arrow bigger it speeds up (its dots spread apart),
   slows down (they bunch up) or, pushed from the side, curves away.
   Each card's m says which of those five it shows.
   It goes with the push or pull cards (v1.137) and the which force board
   (v1.143), which name forces but not what they do together.
   Every fact was checked (December 2026):
   - Oak National Academy, "Balanced and unbalanced forces": two forces of
     equal size acting in opposite directions on an object are balanced
     and cancel out, so its speed does not change; unbalanced forces do
     not fully cancel, and the force left over, the resultant force,
     changes its speed; a resultant force in the direction of motion
     speeds it up, and one against the motion slows it down (a car with
     15 N forwards and 4 N backwards has a resultant force of 11 N
     forwards); with no
     resultant force speed stays the same whatever the size of the forces;
     forces can change an object's speed, direction or shape; a cyclist
     at a steady speed (driving force balanced by air resistance), a boat
     floating (upthrust balancing its weight), a tug of war, an aeroplane
     speeding up, a car or an ice hockey puck slowing down, a golf ball
     pushed sideways by the wind, and a parachutist slowing when the
     parachute opens.
   - NASA, Beginner's Guide to Aeronautics, "Newton's laws of motion":
     every object stays at rest or keeps moving in a straight line at the
     same speed unless an outside force makes it change, and this
     resistance to change is called inertia; when the forces cancel out
     there is no net force and the object keeps a constant velocity.
   - NASA, Beginner's Guide to Aeronautics, "Aircraft motion: Newton's
     first law": a cruising aircraft flies at a constant airspeed and its
     thrust exactly balances its drag, so there is no net force and it
     travels at a constant velocity in a straight line; if the thrust is
     increased, the aircraft accelerates.
   - NASA, Beginner's Guide to Aeronautics, "Falling object with air
     resistance": a falling object speeds up, and the drag on it grows,
     until the drag is exactly equal to its weight; then there is no net
     force and it falls at a steady speed, its terminal velocity.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.forcebalance = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,34,52,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6225;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bal', name: 'Balanced', short: 'Balanced', secret: 'Speed stays the same' },
    { id: 'unbal', name: 'Unbalanced', short: 'Unbalanced', secret: 'Speed or way changes' }
  ];
  var CARDS = [
    { id: 'cyclist', k: 'bal', m: 'steady', name: 'A steady cyclist', ask: 'A cyclist pedalling along a flat road at one steady speed, never faster or slower.',
      says: 'Balanced! The push of the pedals is matched by the air pushing back, so the speed stays the same.' },
    { id: 'boat', k: 'bal', m: 'still', name: 'A boat at rest', ask: 'A rowing boat floating still on a calm lake.',
      says: 'Balanced! The water\u2019s upthrust pushes up as hard as gravity pulls down, so the boat floats where it is.' },
    { id: 'draw', k: 'bal', m: 'still', name: 'Nobody wins', ask: 'Two teams pulling on a rope just as hard as each other, so the rope does not move at all.',
      says: 'Balanced! The two pulls are the same size in opposite directions, so they cancel out.' },
    { id: 'sky', k: 'bal', m: 'steady', name: 'Falling at one speed', ask: 'A skydiver who has stopped getting faster, with the air pushing up as hard as their weight pulls down.',
      says: 'Balanced! The air resistance has grown until it equals their weight, so they fall at one steady speed.' },
    { id: 'vase', k: 'bal', m: 'still', name: 'A vase on a shelf', ask: 'A vase standing still on a shelf, going nowhere.',
      says: 'Balanced! The forces on it cancel out, so it stays just where it is.' },
    { id: 'jet', k: 'bal', m: 'steady', name: 'Huge but equal', ask: 'A jet flying straight and level at one speed, though its engines push very hard.',
      says: 'Balanced! The engines\u2019 push is matched by the air holding the jet back. Even huge forces can be balanced.' },
    { id: 'takeoff', k: 'unbal', m: 'up', name: 'Racing for take-off', ask: 'An aeroplane on the runway, going faster and faster until it lifts off.',
      says: 'Unbalanced! The forward force is bigger than the forces holding it back, so it speeds up.' },
    { id: 'brakes', k: 'unbal', m: 'down', name: 'Squeezing the brakes', ask: 'A bicycle slowing down as its rider squeezes the brakes.',
      says: 'Unbalanced! The brakes make a backward push that nothing balances, so the bike slows down.' },
    { id: 'puck', k: 'unbal', m: 'down', name: 'A sliding puck', ask: 'An ice hockey puck sliding across the ice, slowly coming to a stop.',
      says: 'Unbalanced! Friction from the ice pushes against its motion, and nothing pushes it on, so it slows down.' },
    { id: 'golf', k: 'unbal', m: 'turn', name: 'Blown off course', ask: 'A golf ball flying through the air when a gust of wind pushes it to one side.',
      says: 'Unbalanced! A push from the side changes the way it is going.' },
    { id: 'chute', k: 'unbal', m: 'down', name: 'The parachute opens', ask: 'A parachutist the moment their parachute opens, slowing right down.',
      says: 'Unbalanced! The air now pushes up harder than their weight pulls down, so they slow down.' },
    { id: 'win', k: 'unbal', m: 'up', name: 'One team wins', ask: 'One team pulling the rope harder than the other, so it starts to slide their way.',
      says: 'Unbalanced! One pull is bigger, so the rope moves towards the stronger team.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'same', q: 'The forces on a moving cart are balanced. What happens to its speed?',
      opts: ['It stays the same', 'It slows to a stop', 'It speeds up'], right: 0,
      why: 'Balanced forces cancel out, so its speed does not change. It keeps going just as fast.' },
    { id: 'big', q: 'Can two huge forces be balanced?',
      opts: ['Yes, if they are equal and opposite', 'No, big forces never balance', 'Only on the Moon'], right: 0,
      why: 'Forces of any size are balanced when they are the same size and push in opposite directions.' },
    { id: 'name', q: 'What is the force left over called, when forces do not cancel out?',
      opts: ['The resultant force', 'The friction force', 'The upthrust'], right: 0,
      why: 'The resultant force is all the forces added up, taking their directions into account.' },
    { id: 'space', q: 'Something is moving through space with no forces on it at all. What does it do?',
      opts: ['Keeps going at the same speed', 'Slows down and stops', 'Turns round'], right: 0,
      why: 'With no force to change it, an object keeps moving in a straight line at the same speed.' },
    { id: 'sum', q: 'A car has a force of 15 newtons pushing it forwards and 4 newtons pushing it back. What is the force left over?',
      opts: ['11 newtons forwards', '19 newtons forwards', '4 newtons backwards'], right: 0,
      why: 'The 4 newtons pushing back cancel 4 of the 15 pushing forwards, leaving 11 newtons forwards, so the car speeds up.' },
    { id: 'float', q: 'A boat floats still on a lake. Which force balances its weight?',
      opts: ['Upthrust', 'Friction', 'Air resistance'], right: 0,
      why: 'The water pushes up on the boat. This upthrust is as big as its weight, so it floats.' },
    { id: 'falling', q: 'Why does a falling skydiver stop getting faster?',
      opts: ['Air resistance grows to equal their weight', 'Gravity switches off', 'The ground pulls them back'], right: 0,
      why: 'Air resistance grows as they speed up, until it is as big as their weight. Then they fall at a steady speed.' },
    { id: 'inertia', q: 'What is the name for the way an object resists a change in its motion?',
      opts: ['Inertia', 'Gravity', 'Friction'], right: 0,
      why: 'Inertia is an object\u2019s resistance to any change in the way it moves.' }
  ];
  GG.FORCE_BALANCE_FACTS = [
    'Two forces of the same size, pushing or pulling in opposite directions on an object, are balanced. They cancel out.',
    'When the forces on an object are balanced, its speed does not change: it stays still, or keeps moving just as fast.',
    'Unbalanced forces leave a resultant force, which changes an object\u2019s speed or the way it is going.',
    'A resultant force in the direction an object is moving speeds it up. One against its motion slows it down.',
    'Balanced forces can be huge. What matters is that they are the same size and opposite.',
    'A floating boat is pushed up by the water\u2019s upthrust as hard as gravity pulls it down.',
    'A falling object speeds up until the air resistance on it is as big as its weight. Then it falls at a steady speed, its terminal velocity.',
    'When a parachute opens, the air pushes up harder than the parachutist\u2019s weight pulls down, so they slow down.',
    'Every object stays still, or keeps moving in a straight line at the same speed, unless a force makes it change.',
    'The way an object resists any change in its motion is called inertia.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', INK = '#2a3040';
  /* the arrows in the pictures: deep orange with a dark edge, so they stand
     out on pale sky, water and grass */
  var ORANGE = '#e8590c', SKY = '#bfe0f0', GRASS = '#8ac06a';
  /* an arrow whose tip is exactly at (x1, y1) */
  function arr(c, x0, y0, x1, y1, col, w) {
    var a = Math.atan2(y1 - y0, x1 - x0), hl = w * 2 + 4, hw = w + 3, ca = Math.cos(a), sa = Math.sin(a);
    var bx = x1 - ca * hl, by = y1 - sa * hl;
    nib(c, col, w); sline(c, x0, y0, bx, by);
    c.fillStyle = col; poly(c, [[x1, y1], [bx - sa * hw, by + ca * hw], [bx + sa * hw, by - ca * hw]]);
  }
  /* a picture's force arrow: orange on a dark edge */
  function farr(c, x0, y0, x1, y1, w) { arr(c, x0, y0, x1, y1, '#3a2010', w + 3); arr(c, x0, y0, x1, y1, ORANGE, w); }
  function ground(c, col, y) { rect(c, col, 18, y || 262, 184, 302 - (y || 262)); }
  function person(c, x, y, col, lean) {
    var l = lean || 0;
    c.fillStyle = '#e8b890'; circ(c, x + l, y - 30, 8);
    nib(c, col || '#4a6ac8', 6); sline(c, x + l, y - 22, x, y - 4); sline(c, x, y - 4, x - 6, y + 10); sline(c, x, y - 4, x + 6, y + 10);
  }
  function wheel(c, x, y, r) { nib(c, INK, 3); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); sline(c, x - r, y, x + r, y); sline(c, x, y - r, x, y + r); }
  function bike(c, x, y) {
    wheel(c, x - 26, y, 16); wheel(c, x + 26, y, 16);
    nib(c, '#c84a3a', 4); c.beginPath(); c.moveTo(x - 26, y); c.lineTo(x - 4, y - 24); c.lineTo(x + 18, y - 24); c.lineTo(x + 26, y); c.moveTo(x - 4, y - 24); c.lineTo(x + 2, y); c.lineTo(x - 26, y); c.stroke();
  }
  function plane(c, x, y, s) {
    c.fillStyle = '#e8ecf4'; ell(c, x, y, 46 * s, 9 * s);
    c.fillStyle = '#c8d0dc'; poly(c, [[x - 6 * s, y], [x - 22 * s, y + 26 * s], [x - 10 * s, y + 26 * s], [x + 12 * s, y]]);
    poly(c, [[x - 40 * s, y - 2 * s], [x - 48 * s, y - 20 * s], [x - 40 * s, y - 20 * s], [x - 28 * s, y - 2 * s]]);
    c.fillStyle = '#5a8ac8'; for (var i = 0; i < 5; i++) circ(c, x + (i * 10 - 14) * s, y - 2 * s, 2 * s);
  }
  function rope(c, x0, x1, y) { nib(c, '#a8844a', 4); sline(c, x0, y, x1, y); }
  /* a skydiver seen from the side, arms and legs spread wide */
  function diver(c, x, y) {
    nib(c, '#e86a2a', 6); sline(c, x - 14, y, x + 12, y);
    nib(c, '#e86a2a', 4); sline(c, x + 6, y, x + 18, y - 12); sline(c, x + 6, y, x + 20, y + 8);
    sline(c, x - 12, y, x - 26, y - 10); sline(c, x - 12, y, x - 26, y + 8);
    c.fillStyle = '#e8b890'; circ(c, x + 20, y - 1, 7);
  }
  function cloud(c, x, y, r) { c.fillStyle = WHITE; ell(c, x, y, r, r * 0.35); ell(c, x + r * 0.4, y - r * 0.2, r * 0.5, r * 0.3); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var X = 110, i;
    var bg = { puck: '#e8f0f8', sky: '#9fd0f0', chute: '#9fd0f0', jet: '#9fd0f0', golf: '#6aa84f' }[id] || SKY;
    rect(c, bg, 18, 54, 184, 248);
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'cyclist') {
      ground(c, '#9a9aa4', 250); ground(c, GRASS, 270);
      bike(c, X, 232); person(c, X + 2, 200, '#3a8a5a', 6);
      farr(c, X + 36, 190, X + 76, 190, 4); farr(c, X - 36, 190, X - 76, 190, 4);
    } else if (id === 'boat') {
      rect(c, '#5aa0d8', 18, 200, 184, 102);
      c.fillStyle = '#a8643a'; poly(c, [[50, 196], [170, 196], [150, 222], [70, 222]]);
      nib(c, '#7a4422', 3); sline(c, 60, 202, 160, 202);
      farr(c, X, 232, X, 280, 4); farr(c, X, 186, X, 138, 4);
    } else if (id === 'draw' || id === 'win') {
      ground(c, GRASS, 240);
      rope(c, 26, 194, 212);
      for (i = 0; i < 2; i++) { person(c, 40 + i * 24, 238, '#c84a3a', -8); person(c, 156 + i * 24, 238, '#3a6ac8', 8); }
      rect(c, '#e8d040', id === 'win' ? 84 : 106, 206, 8, 12);
      if (id === 'draw') { farr(c, X - 12, 170, X - 62, 170, 4); farr(c, X + 12, 170, X + 62, 170, 4); }
      else { farr(c, X - 10, 170, X - 84, 170, 6); farr(c, X + 10, 170, X + 40, 170, 3); }
    } else if (id === 'sky') {
      cloud(c, 54, 262, 40); cloud(c, 160, 84, 32);
      diver(c, X, 176);
      farr(c, X - 4, 196, X - 4, 248, 4); farr(c, X - 4, 156, X - 4, 104, 4);
    } else if (id === 'vase') {
      rect(c, '#e8dcc8', 18, 54, 184, 248);
      rect(c, '#8a5a3a', 30, 200, 160, 10);
      c.fillStyle = '#5a8ac8'; poly(c, [[94, 198], [88, 170], [96, 146], [104, 136], [116, 136], [124, 146], [132, 170], [126, 198]]);
      rect(c, '#3c8a34', X - 1.5, 124, 3, 14); c.fillStyle = '#e8605a'; circ(c, X, 122, 8);
      farr(c, X, 214, X, 262, 4); farr(c, X, 108, X, 70, 4);
    } else if (id === 'jet') {
      cloud(c, 54, 246, 30); cloud(c, 160, 96, 26);
      plane(c, X, 164, 1.25);
      farr(c, X + 62, 160, X + 88, 160, 6); farr(c, X - 62, 160, X - 88, 160, 6);
    } else if (id === 'takeoff') {
      ground(c, '#7a7a84', 230); ground(c, GRASS, 270);
      nib(c, WHITE, 3); for (i = 0; i < 5; i++) sline(c, 26 + i * 40, 250, 46 + i * 40, 250);
      plane(c, 112, 214, 1);
      nib(c, 'rgba(60,60,70,0.55)', 2); for (i = 0; i < 3; i++) sline(c, 24, 200 + i * 8, 48, 200 + i * 8);
      farr(c, 162, 176, 198, 176, 6); farr(c, 92, 176, 74, 176, 3);
    } else if (id === 'brakes') {
      ground(c, '#9a9aa4', 250); ground(c, GRASS, 270);
      bike(c, X, 232); person(c, X + 2, 200, '#c84a8a', -4);
      farr(c, X - 36, 190, X - 90, 190, 6);
    } else if (id === 'puck') {
      rect(c, '#c84a3a', 18, 134, 184, 6);
      rect(c, '#d8e8f4', 18, 140, 184, 162);
      nib(c, '#5a8ac8', 3); sline(c, 18, 266, 202, 266);
      c.fillStyle = INK; ell(c, 140, 222, 16, 7); rect(c, INK, 124, 214, 32, 8); ell(c, 140, 214, 16, 7);
      nib(c, 'rgba(90,120,160,0.7)', 2); for (i = 0; i < 4; i++) sline(c, 36 + i * 18, 220, 48 + i * 18, 220);
      farr(c, 160, 186, 112, 186, 4);
    } else if (id === 'golf') {
      /* the fairway seen from above: the ball flies up it, and a gust from
         the left pushes it off to the right */
      c.fillStyle = '#8ad070'; poly(c, [[70, 302], [150, 302], [140, 54], [80, 54]]);
      nib(c, WHITE, 2.5); c.setLineDash([5, 7]); c.beginPath(); c.moveTo(110, 286); c.lineTo(110, 200); c.quadraticCurveTo(110, 150, 146, 112); c.stroke(); c.setLineDash([]);
      c.fillStyle = WHITE; circ(c, 146, 112, 7); circ(c, 110, 290, 5);
      nib(c, 'rgba(255,255,255,0.95)', 3); for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(26, 150 + i * 16); c.quadraticCurveTo(42, 144 + i * 16, 58, 150 + i * 16); c.stroke(); }
      farr(c, 64, 166, 112, 166, 4);
    } else if (id === 'chute') {
      c.fillStyle = '#e86a2a'; c.beginPath(); c.arc(X - 14, 120, 50, Math.PI, 0); c.closePath(); c.fill();
      nib(c, '#3a3a44', 1.5); sline(c, X - 64, 120, X - 14, 186); sline(c, X + 36, 120, X - 14, 186); sline(c, X - 32, 120, X - 14, 186); sline(c, X + 4, 120, X - 14, 186);
      person(c, X - 14, 216, '#3a6ac8');
      farr(c, X + 64, 158, X + 64, 84, 6); farr(c, X + 64, 210, X + 64, 240, 3);
    }
    c.restore();
  }

  /* ---------- the board on the right: a puck on ice, seen from above ---------- */
  var BG = '#1e2234';
  var IX = { bal: 280, unbal: 336 }, IY = 86;
  var PX = 262, RUNX = 80, PY = 204;
  var DO = { still: 'stays still', steady: 'keeps one speed', up: 'speeds up', down: 'slows down', turn: 'turns aside' };
  function sign(c, k, x, y) {
    c.fillStyle = '#12151f'; circ(c, x, y, 13);
    if (k === 'bal') { arr(c, x - 11, y, x - 1, y, GOLD, 2); arr(c, x + 11, y, x + 1, y, GOLD, 2); }
    else { arr(c, x - 11, y, x + 3, y, GOLD, 3); arr(c, x + 11, y, x + 5, y, GOLD, 1.2); }
  }
  function puck(c, x, y) { c.fillStyle = '#eef0ff'; circ(c, x, y, 12); c.fillStyle = '#c84a3a'; circ(c, x, y, 9); }
  /* where the puck is a fraction q of the way through */
  function at(m, q) {
    if (m === 'still') return [PX + RUNX / 2, PY];
    if (m === 'turn') return [PX + RUNX * q, PY - 26 + 60 * q * q];
    var f = m === 'up' ? q * q : m === 'down' ? 1 - (1 - q) * (1 - q) : q;
    return [PX + RUNX * f, PY];
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-forcebalance', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#12151f'; e2.fillRect(218, 136, 180, 136);
    });
    if (e <= 0) return;
    var k = C.k, m = C.m, g = ease(clamp((e - 0.1) / 0.6, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    /* a dot dropped at every tick: even gaps at one speed, wider apart
       speeding up, closer together slowing down */
    c.fillStyle = GOLD;
    /* in a line the dots run just below the puck's path, so its arrows
       never hide them; on a turn they follow the curve itself */
    if (m !== 'still') for (i = 0; i <= 8 && i / 8 <= g + 1e-6; i++) { var D = at(m, i / 8); circ(c, D[0], D[1] + (m === 'turn' ? 0 : 26), 3); }
    var P = at(m, g), x = P[0], y = P[1];
    if (m === 'still' || m === 'steady') { arr(c, x - 46, y, x - 14, y, GOLD, 4); arr(c, x + 46, y, x + 14, y, GOLD, 4); }
    else if (m === 'up') { arr(c, x - 50, y, x - 14, y, GOLD, 5); arr(c, x + 30, y, x + 14, y, GOLD, 2.4); }
    else if (m === 'down') arr(c, x + 50, y, x + 14, y, GOLD, 5);
    else arr(c, x, y - 48, x, y - 14, GOLD, 5);
    puck(c, x, y);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(DO[m], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  /* under the picture: why */
  var SAY = { bal: 'the forces cancel out', unbal: 'they do not cancel out' };

  /* the key at the side: the two signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which forces?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SET = GG.ForceBalance = GG.dr.kit('forcebalance', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'forcebalance', pre: 'fb', per: PER_DAY, order: order, qs: QS, facts: GG.FORCE_BALANCE_FACTS, next: 'nextCard',
    intro: 'Forces that are the same size but push opposite ways are balanced: they cancel out, and speed stays the same. Unbalanced forces change how fast something goes, or which way.',
    q: 'Are the forces balanced or unbalanced?',
    run: 'Watch the cart\u2026', more: 'And a question about forces:',
    at: 'the force arrow board'
  });
  GG.tableBase(SET, { label: ['FORCE ARROWS', 'force arrow board'], prompt: ['Tap to find out about balanced forces', 'Tap to look at today\u2019s force arrow cards'], spot: [206, -1180, -300, 11, true, 2], key: 'forcebalance', pre: 'fb', hint: 'Near here there is a force arrow board. Are the forces on each card balanced or unbalanced?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with two gold arrows on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1e2234'; c.fillRect(-18, -46, 36, 30);
      arr(c, -15, -31, -2, -31, '#ffd84a', 2); arr(c, 15, -31, 2, -31, '#ffd84a', 2);
    }], draw: ['fb-stage', GG.dr.scene(SET, 'screen-forcebalance', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
