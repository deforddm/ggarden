/* Guin's Garden - v1.356: Linear, rotary, oscillating or reciprocating?

   A motion board: on the left of the card, a picture of something that
   moves in one of four ways: linear (in a straight line, one way), rotary
   (round in a circle about a fixed point), oscillating (swinging back and
   forth along a curve) or reciprocating (back and forth along a straight
   line, over and over); on the right, four little windows, where the
   card's one lights up in gold and comes to life. Each day three cards
   come up, one at a time, out of twelve, and she says which it is. The
   forces boards have levers, gears, pulleys and a pendulum, but none sorts
   the kinds of motion that machines make. Checked (December 2026):
   - Oak National Academy, design and technology lessons "Movement with
     mechanisms" and "Cam mechanisms": rotary follows a circular path
     about a fixed axis; oscillating moves back and forth along a circular
     (curved) path, to and fro around a pivot, as in a lever; linear
     follows a straight path; reciprocating moves back and forth along a
     straight path, as in a slider, and means repeated linear motion; a
     conveyor belt moves in linear motion; a cam is a mechanism that
     changes one type of movement to another, and cams convert rotary into
     reciprocating motion; with a fixed axle the axle stays in place while
     the wheel turns around it.
   - V. Ryan, technologystudent.com, "Types of motion": linear motion is
     movement in a straight line and in one direction, as when a train
     runs along a track; rotary motion follows a circular path around a
     fixed point, as a bicycle wheel rotates around its centre; oscillating
     motion swings left and then right from a fixed point, as in a classic
     pendulum clock; reciprocating motion is a repetitive movement left to
     right or up and down, as a piston in an engine.
   - Seneca Learning, GCSE design and technology, "Types of movement": a
     children's roundabout (rotary), a bicycle pump (reciprocating) and a
     playground swing (oscillating).
   - Wikipedia, "Reciprocating motion": a repetitive up-and-down or
     back-and-forth linear motion, found in pumps and engines; a crank can
     turn rotary motion into reciprocating motion, or turn reciprocating
     motion back into circular motion.
   - Merriam-Webster, "oscillate": from the Latin oscillare, to swing, from
     oscillum, a swing; to swing backward and forward like a pendulum.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.motions = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,34,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8535;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'lin', name: 'Linear', short: 'Linear', secret: 'In a straight line' },
    { id: 'rot', name: 'Rotary', short: 'Rotary', secret: 'Round and round' },
    { id: 'osc', name: 'Oscillating', short: 'Oscillating', secret: 'Swings to and fro' },
    { id: 'rec', name: 'Reciprocating', short: 'Reciprocating', secret: 'There and back again' }
  ];
  var CARDS = [
    { id: 'track', k: 'lin', name: 'On the track', ask: 'A train runs along a straight track, heading the same way all the time.',
      says: 'Linear! It moves in a straight line and in one direction.' },
    { id: 'belt', k: 'lin', name: 'Along the belt', ask: 'A conveyor belt carries a parcel along, from one end to the other.',
      says: 'Linear! The parcel goes along in a straight line.' },
    { id: 'path', k: 'lin', name: 'A straight path', ask: 'It follows a straight path one way, and does not come back.',
      says: 'Linear! If it came back again and again, it would be reciprocating.' },
    { id: 'bike', k: 'rot', name: 'Bike wheel', ask: 'A bicycle wheel turns about the point in its middle.',
      says: 'Rotary! It follows a circular path around a fixed point.' },
    { id: 'spin', k: 'rot', name: 'Playground spin', ask: 'A children\u2019s roundabout turns about the post in its middle.',
      says: 'Rotary! Everyone on it goes round in a circle.' },
    { id: 'axle', k: 'rot', name: 'Fixed axle', ask: 'A wheel turns on an axle that stays in place.',
      says: 'Rotary! The wheel goes round, and the axle stays still.' },
    { id: 'clock', k: 'osc', name: 'Tick tock', ask: 'The pendulum of an old clock swings left, then right, from a fixed point.',
      says: 'Oscillating! It swings back and forth along a curved path.' },
    { id: 'swing', k: 'osc', name: 'Swing high', ask: 'A playground swing goes forwards, then backwards, then forwards again.',
      says: 'Oscillating! The word comes from the Latin for a swing.' },
    { id: 'lever', k: 'osc', name: 'Round a pivot', ask: 'A lever rocks one way, then the other, about its pivot.',
      says: 'Oscillating! Each end moves along a curved path.' },
    { id: 'pump', k: 'rec', name: 'Pump it up', ask: 'The handle of a bicycle pump goes in, then out, then in again.',
      says: 'Reciprocating! It goes backwards and forwards in a straight line.' },
    { id: 'piston', k: 'rec', name: 'In the engine', ask: 'A piston in an engine goes up, then down, over and over.',
      says: 'Reciprocating! It goes along the same straight path again and again.' },
    { id: 'cam', k: 'rec', name: 'Cam and follower', ask: 'A turning cam pushes a rod up, lets it drop, and pushes it up again.',
      says: 'Reciprocating! The cam changes turning into up-and-down movement.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'circle', q: 'Which kind of motion follows a circular path around a fixed point?',
      opts: ['Rotary', 'Linear', 'Reciprocating'], right: 0,
      why: 'Rotary motion goes round in a circle, like a bicycle wheel.' },
    { id: 'line', q: 'Which kind of motion goes in a straight line, in one direction?',
      opts: ['Linear', 'Oscillating', 'Rotary'], right: 0,
      why: 'Linear motion is in a straight line and in one direction, like a train on a straight track.' },
    { id: 'pump', q: 'What kind of motion does a bicycle pump\u2019s handle make?',
      opts: ['Reciprocating', 'Rotary', 'Oscillating'], right: 0,
      why: 'It goes backwards and forwards in a straight line, over and over.' },
    { id: 'swing', q: 'What kind of motion does a playground swing make?',
      opts: ['Oscillating', 'Linear', 'Reciprocating'], right: 0,
      why: 'It swings back and forth along a curved path.' },
    { id: 'cam', q: 'What does a cam usually do?',
      opts: ['Changes turning into up-and-down movement', 'Stops things moving', 'Makes things go faster'], right: 0,
      why: 'A cam changes one kind of movement into another, usually turning into up and down.' },
    { id: 'crank', q: 'What can a crank do?',
      opts: ['Change turning into back-and-forth movement', 'Make light', 'Keep things cold'], right: 0,
      why: 'A crank can change rotary motion into reciprocating motion, or the other way round.' },
    { id: 'latin', q: 'What does the Latin word that oscillate comes from mean?',
      opts: ['To swing', 'To roll', 'To fly'], right: 0,
      why: 'It comes from the Latin oscillare, to swing, from oscillum, a swing.' },
    { id: 'belt', q: 'What kind of motion does a conveyor belt carry things in?',
      opts: ['Linear', 'Rotary', 'Oscillating'], right: 0,
      why: 'It carries things along in a straight line.' }
  ];
  GG.MOTIONS_FACTS = [
    'Linear motion is movement in a straight line and in one direction, like a train running along a straight track.',
    'A conveyor belt carries things along in linear motion.',
    'Rotary motion follows a circular path around a fixed point. A bicycle wheel turns about its centre, and a children\u2019s roundabout about its post.',
    'Oscillating motion swings back and forth along a curved path, like the pendulum of a clock, a playground swing or a lever rocking about its pivot.',
    'The word oscillate comes from the Latin oscillare, which means to swing.',
    'Reciprocating motion goes back and forth along a straight line, over and over, like the handle of a bicycle pump or a piston in an engine.',
    'Reciprocating motion is repeated linear motion: the same straight path, there and back again.',
    'A cam is a mechanism that changes one kind of movement into another. Cams usually change rotary motion into up-and-down movement.',
    'A crank can change rotary motion into reciprocating motion, or change reciprocating motion back into rotary motion.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1e2230';
  var SKY0 = '#bfe4f8', SKY1 = '#eaf8e8', GRASS = '#6aa85a', GRASS2 = '#4e8a44';
  var STEEL = '#8a94a4', STEEL2 = '#5a6474', WOOD = '#b07a48', WOOD2 = '#7a5230', RED = '#d84a3a', BLUE = '#3a6ac8';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, P, col) { c.fillStyle = col; c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function head(c, x, y, a, h, col) {
    poly(c, [x + Math.cos(a) * h * 0.6, y + Math.sin(a) * h * 0.6, x + Math.cos(a + 2.4) * h, y + Math.sin(a + 2.4) * h, x + Math.cos(a - 2.4) * h, y + Math.sin(a - 2.4) * h], col);
  }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    head(c, x1, y1, Math.atan2(y1 - y0, x1 - x0), (w || 4) * 2.6, col);
  }
  function arrow2(c, x0, y0, x1, y1, col, w) {
    arrow(c, x0, y0, x1, y1, col, w);
    head(c, x0, y0, Math.atan2(y0 - y1, x0 - x1), (w || 4) * 2.6, col);
  }
  /* a curved arrow round x, y from angle a0 to a1 (clockwise when a1 > a0) */
  function curl(c, x, y, r, a0, a1, col, w, both) {
    nib(c, col, w || 4); c.beginPath(); c.arc(x, y, r, Math.min(a0, a1), Math.max(a0, a1)); c.stroke();
    var h = (w || 4) * 2.6, s = a1 > a0 ? 1 : -1;
    head(c, x + Math.cos(a1) * r, y + Math.sin(a1) * r, a1 + s * Math.PI / 2, h, col);
    if (both) head(c, x + Math.cos(a0) * r, y + Math.sin(a0) * r, a0 - s * Math.PI / 2, h, col);
  }
  function grass(c, x, y, w, h) {
    rect(c, GRASS, x, y, w, h);
    nib(c, GRASS2, 2); for (var i = 0; i < w / 8; i++) { var gx = x + i * 8 + rnd(i, 3) * 6; sline(c, gx, y + 4, gx + 3, y - 6 - rnd(i, 4) * 6); }
  }
  /* a little train, side on, facing right: x its back end, y the rails */
  function train(c, x, y, s) {
    rect(c, BLUE, x, y - 22 * s, 30 * s, 16 * s);
    c.fillStyle = '#eaf4ff'; c.fillRect(x + 5 * s, y - 19 * s, 8 * s, 6 * s); c.fillRect(x + 17 * s, y - 19 * s, 8 * s, 6 * s);
    rect(c, '#3a3a44', x + 30 * s, y - 12 * s, 4 * s, 2 * s);
    rect(c, RED, x + 34 * s, y - 18 * s, 26 * s, 12 * s);
    rect(c, RED, x + 34 * s, y - 28 * s, 11 * s, 10 * s);
    c.fillStyle = '#eaf4ff'; c.fillRect(x + 36 * s, y - 26 * s, 7 * s, 5 * s);
    rect(c, '#3a3a44', x + 52 * s, y - 25 * s, 5 * s, 7 * s);
    c.fillStyle = '#2a2a30';
    [6, 22, 40, 54].forEach(function (wx) { circ(c, x + wx * s, y - 4 * s, 4 * s); });
    c.fillStyle = '#9aa0aa';
    [6, 22, 40, 54].forEach(function (wx) { circ(c, x + wx * s, y - 4 * s, 1.5 * s); });
  }
  function rails(c, x0, x1, y) {
    rect(c, '#8a7a6a', x0, y, x1 - x0, 5);
    nib(c, '#6a5038', 3); for (var xx = x0 + 4; xx < x1; xx += 12) sline(c, xx, y + 1, xx, y + 7);
    nib(c, '#5a5e68', 2.4); sline(c, x0, y, x1, y);
  }
  /* a spoked wheel at x, y turned by angle a */
  function wheel(c, x, y, r, a, tyre, n) {
    c.fillStyle = tyre || '#2a2a30'; circ(c, x, y, r);
    c.fillStyle = SKY1; circ(c, x, y, r * 0.8);
    nib(c, '#9aa0aa', Math.max(1, r * 0.05));
    for (var i = 0; i < (n || 8); i++) { var b = a + i * TAU / (n || 8); sline(c, x, y, x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8); }
    c.fillStyle = '#6a707a'; circ(c, x, y, r * 0.12);
    c.fillStyle = RED; circ(c, x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, Math.max(1.5, r * 0.07));
  }
  /* a pendulum hanging from x, y, length l, at angle a */
  function pendulum(c, x, y, l, a, r, col) {
    var bx = x + Math.sin(a) * l, by = y + Math.cos(a) * l;
    nib(c, '#c8a040', Math.max(1.5, r * 0.25)); sline(c, x, y, bx, by);
    c.fillStyle = col || '#e8b840'; circ(c, bx, by, r);
    c.fillStyle = 'rgba(255,255,255,0.5)'; circ(c, bx - r * 0.3, by - r * 0.3, r * 0.35);
    c.fillStyle = '#5a4a30'; circ(c, x, y, Math.max(2, r * 0.3));
  }
  /* a cylinder with a piston in it: x, y the cylinder's top middle, h its
     height; p 0-1 how far down the piston is */
  function piston(c, x, y, w, h, p) {
    var py = y + 6 + p * (h - 26);
    nib(c, '#5a6474', 3); sline(c, x, py + 10, x, y + h + 26);
    c.fillStyle = 'rgba(200,210,224,0.55)'; c.fillRect(x - w / 2, y, w, h);
    rect(c, STEEL2, x - w / 2 - 4, y, 4, h); rect(c, STEEL2, x + w / 2, y, 4, h);
    rect(c, STEEL, x - w / 2 + 1, py, w - 2, 16);
    nib(c, '#4a5262', 2); sline(c, x - w / 2 + 1, py + 5, x + w / 2 - 1, py + 5); sline(c, x - w / 2 + 1, py + 10, x + w / 2 - 1, py + 10);
  }
  /* a pear-shaped cam turning about x, y by angle a, with a follower rod
     resting on its top; returns the rod's lift */
  function camShape(a, b) { var u = a - b - Math.PI / 2; return 18 + 10 * Math.max(0, Math.cos(u)) * Math.max(0, Math.cos(u)); }
  function cam(c, x, y, s, a) {
    var i, b, r;
    c.fillStyle = WOOD; c.beginPath();
    for (i = 0; i <= 48; i++) { b = i * TAU / 48; r = camShape(a, b) * s; if (i === 0) c.moveTo(x + Math.cos(b) * r, y + Math.sin(b) * r); else c.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r); }
    c.closePath(); c.fill(); nib(c, WOOD2, 2); c.stroke();
    c.fillStyle = '#5a5e68'; circ(c, x, y, 3.2 * s);
    var top = camShape(a, -Math.PI / 2) * s;
    var ry = y - top;
    rect(c, STEEL, x - 3 * s, ry - 46 * s, 6 * s, 46 * s);
    c.fillStyle = STEEL2; c.fillRect(x - 7 * s, ry - 4 * s, 14 * s, 4 * s);
    c.fillStyle = RED; circ(c, x, ry - 48 * s, 6 * s);
    return ry;
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'track') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      grass(c, 18, 212, 184, 90);
      rails(c, 18, 202, 206);
      train(c, 50, 204, 1.6);
      arrow(c, 70, 130, 170, 130, RED, 5);
      tag(c, 'all the same way', 110, 278);
    } else if (id === 'belt') {
      backdrop(c, 18, 54, 184, 248, '#e4e8ee', '#f4f6f8');
      rect(c, '#c0c6d0', 18, 238, 184, 64);
      nib(c, '#6a707a', 4); sline(c, 46, 228, 46, 270); sline(c, 174, 228, 174, 270);
      c.fillStyle = '#3a3e48'; c.beginPath(); c.moveTo(34, 200); c.lineTo(186, 200); c.arc(186, 212, 12, -Math.PI / 2, Math.PI / 2); c.lineTo(34, 224); c.arc(34, 212, 12, Math.PI / 2, Math.PI * 1.5); c.fill();
      c.fillStyle = '#7a808a'; for (i = 0; i < 6; i++) circ(c, 38 + i * 29, 212, 8);
      [[54, 30], [118, 26]].forEach(function (b) {
        rect(c, '#c89a5a', b[0], 200 - b[1], b[1] + 8, b[1]);
        nib(c, '#8a6430', 2); sline(c, b[0] + (b[1] + 8) / 2, 200 - b[1], b[0] + (b[1] + 8) / 2, 200);
      });
      arrow(c, 60, 130, 160, 130, RED, 5);
      tag(c, 'along to the end', 110, 278);
    } else if (id === 'path') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      grass(c, 18, 212, 184, 90);
      nib(c, 'rgba(30,34,48,0.5)', 3); c.setLineDash([6, 8]); sline(c, 30, 196, 190, 196); c.setLineDash([]);
      for (i = 0; i < 3; i++) { c.fillStyle = 'rgba(216,74,58,' + (0.25 + i * 0.25) + ')'; circ(c, 54 + i * 34, 184, 12); }
      c.fillStyle = RED; circ(c, 156, 184, 12); c.fillStyle = 'rgba(255,255,255,0.5)'; circ(c, 152, 180, 4);
      arrow(c, 70, 130, 170, 130, RED, 5);
      tag(c, 'one way only', 110, 278);
    } else if (id === 'bike') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      grass(c, 18, 262, 184, 40);
      wheel(c, 110, 178, 64, 0.4, '#2a2a30', 12);
      curl(c, 110, 178, 80, -2.6, -0.9, RED, 5);
      tag(c, 'about its middle', 110, 282);
    } else if (id === 'spin') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      grass(c, 18, 196, 184, 106);
      c.fillStyle = '#c8b090'; ell(c, 110, 236, 84, 26);
      c.fillStyle = '#d84a3a'; ell(c, 110, 222, 74, 22); c.fillStyle = '#e86a4a'; ell(c, 110, 218, 74, 22);
      c.fillStyle = '#f4d040'; for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(110, 218); c.ellipse(110, 218, 74, 22, 0, i * TAU / 6, i * TAU / 6 + TAU / 12); c.closePath(); c.fill(); }
      nib(c, STEEL2, 5); sline(c, 110, 218, 110, 130);
      nib(c, STEEL, 3);
      for (i = 0; i < 4; i++) { var a4 = i * TAU / 4 + 0.4, hx = 110 + Math.cos(a4) * 58, hy = 218 + Math.sin(a4) * 17; sline(c, hx, hy, hx, hy - 36); sline(c, hx, hy - 36, 110, 150); }
      c.fillStyle = STEEL2; circ(c, 110, 130, 6);
      nib(c, BLUE, 4); c.beginPath(); c.ellipse(110, 220, 88, 34, 0, 0.35, 2.75); c.stroke();
      head(c, 110 + Math.cos(2.75) * 88, 220 + Math.sin(2.75) * 34, Math.atan2(Math.cos(2.75) * 34, -Math.sin(2.75) * 88), 10.4, BLUE);
      tag(c, 'turning on its post', 110, 284);
    } else if (id === 'axle') {
      backdrop(c, 18, 54, 184, 248, '#e4e8ee', '#f4f6f8');
      rect(c, WOOD2, 34, 262, 152, 14);
      rect(c, WOOD, 100, 172, 20, 92);
      wheel(c, 110, 176, 56, 1.1, '#3a3e48', 8);
      c.fillStyle = '#5a5e68'; circ(c, 110, 176, 9); c.fillStyle = '#9aa0aa'; circ(c, 110, 176, 4);
      curl(c, 110, 176, 72, -2.4, -0.7, RED, 5);
      tag(c, 'the axle stays still', 110, 284);
    } else if (id === 'clock') {
      backdrop(c, 18, 54, 184, 248, '#f0e6d4', '#e4d6c0');
      rect(c, WOOD2, 70, 62, 80, 236); rect(c, WOOD, 76, 68, 68, 224);
      c.fillStyle = '#f8f4e8'; circ(c, 110, 102, 26); nib(c, '#3a3028', 2.4); c.beginPath(); c.arc(110, 102, 26, 0, TAU); c.stroke();
      nib(c, '#3a3028', 3); sline(c, 110, 102, 110, 84); sline(c, 110, 102, 124, 108);
      c.fillStyle = '#3a3028'; for (i = 0; i < 12; i++) circ(c, 110 + Math.cos(i * TAU / 12) * 21, 102 + Math.sin(i * TAU / 12) * 21, 1.4);
      rect(c, '#5a3a20', 82, 136, 56, 148);
      pendulum(c, 110, 140, 90, 0.22, 13);
      curl(c, 110, 140, 112, Math.PI / 2 - 0.4, Math.PI / 2 + 0.4, RED, 4, true);
      tag(c, 'tick, tock', 110, 284);
    } else if (id === 'swing') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      grass(c, 18, 262, 184, 40);
      nib(c, '#3a6a9a', 8); sline(c, 34, 270, 64, 80); sline(c, 186, 270, 156, 80); sline(c, 56, 82, 164, 82);
      var sa = 0.45, sx = 110 + Math.sin(sa) * 150, sy = 82 + Math.cos(sa) * 150;
      nib(c, '#6a5a4a', 2.5); sline(c, 100, 82, sx - 12, sy); sline(c, 120, 82, sx + 12, sy);
      rect(c, RED, sx - 18, sy - 3, 36, 8);
      nib(c, 'rgba(30,34,48,0.45)', 3); c.setLineDash([5, 7]); c.beginPath(); c.arc(110, 82, 150, Math.PI / 2 - 0.5, Math.PI / 2 + 0.5); c.stroke(); c.setLineDash([]);
      tag(c, 'forwards, then back', 110, 108);
    } else if (id === 'lever') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      grass(c, 18, 250, 184, 52);
      poly(c, [110, 214, 92, 252, 128, 252], STEEL2);
      c.save(); c.translate(110, 214); c.rotate(-0.22);
      rect(c, WOOD, -84, -6, 168, 12); nib(c, WOOD2, 2); c.strokeRect(-84, -6, 168, 12);
      c.restore();
      c.fillStyle = '#5a5e68'; circ(c, 110, 214, 4);
      curl(c, 110, 214, 74, Math.PI - 0.6, Math.PI + 0.2, RED, 4, true);
      curl(c, 110, 214, 74, -0.2, 0.6, RED, 4, true);
      tag(c, 'about its pivot', 110, 110);
    } else if (id === 'pump') {
      backdrop(c, 18, 54, 184, 248, '#e4e8ee', '#f4f6f8');
      rect(c, '#c0c6d0', 18, 270, 184, 32);
      rect(c, '#2a6ac8', 80, 268, 60, 8);
      rect(c, '#3a7ad8', 98, 150, 24, 120); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(102, 154, 5, 112);
      rect(c, STEEL, 106, 104, 8, 48);
      rect(c, '#1e2230', 78, 96, 64, 12);
      nib(c, '#2a2a30', 3); c.beginPath(); c.moveTo(98, 250); c.quadraticCurveTo(60, 250, 44, 290); c.stroke();
      arrow2(c, 168, 104, 168, 176, RED, 4);
      tag(c, 'in, then out', 110, 74);
    } else if (id === 'piston') {
      backdrop(c, 18, 54, 184, 248, '#e4e8ee', '#f4f6f8');
      piston(c, 96, 76, 64, 150, 0.35);
      c.fillStyle = STEEL2; circ(c, 96, 254, 8);
      arrow2(c, 160, 100, 160, 196, RED, 4);
      tag(c, 'up, then down', 110, 284);
    } else if (id === 'cam') {
      backdrop(c, 18, 54, 184, 248, '#e4e8ee', '#f4f6f8');
      rect(c, '#c0c6d0', 60, 122, 8, 150); rect(c, '#c0c6d0', 152, 122, 8, 150);
      rect(c, '#9aa0aa', 60, 122, 100, 8);
      rect(c, '#9aa0aa', 96, 114, 28, 8);
      cam(c, 110, 222, 1.7, 0.5);
      curl(c, 110, 222, 64, 2.6, 3.8, BLUE, 4);
      arrow2(c, 172, 82, 172, 142, RED, 4);
      tag(c, 'turning pushes up', 110, 284);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e2230';
  var IX = { lin: 238, rot: 284, osc: 330, rec: 376 }, IY = 86;
  var WX = { lin: 222, rot: 310, osc: 222, rec: 310 }, WY = { lin: 140, rot: 140, osc: 206, rec: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0;
    if (k === 'lin') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1); grass(c, x, y + 50, WW, 12);
      rails(c, x, x + WW, y + 50);
      var p = lit ? (tt * 0.45) % 1 : 0.35;
      train(c, x - 40 + p * (WW + 40), y + 48, 0.62);
    } else if (k === 'rot') {
      backdrop(c, x, y, WW, WH, '#e4e8ee', '#f4f6f8');
      wheel(c, x + WW / 2, y + WH / 2, 25, lit ? tt * 2.4 : 0.4, '#2a2a30', 8);
    } else if (k === 'osc') {
      backdrop(c, x, y, WW, WH, '#f0e6d4', '#e4d6c0');
      rect(c, WOOD2, x + WW / 2 - 18, y, 36, 4);
      pendulum(c, x + WW / 2, y + 4, 44, lit ? 0.5 * Math.sin(tt * 2.6) : 0.3, 7);
    } else {
      backdrop(c, x, y, WW, WH, '#e4e8ee', '#f4f6f8');
      piston(c, x + WW / 2, y + 4, 30, 46, lit ? 0.5 + 0.5 * Math.sin(tt * 3) : 0.3);
    }
    c.restore();
  }
  var SAY = { lin: 'one way along a line', rot: 'round a fixed point', osc: 'swinging on a curve', rec: 'over and over in a line' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-motions', BG, 0.6, function (e2) {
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

  /* the key at the side: a little sign for each */
  function sign(c, k, x, y) {
    c.fillStyle = SKY1; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'lin') arrow(c, x - 9, y, x + 6, y, RED, 3);
    else if (k === 'rot') curl(c, x, y, 8, -2.8, 1.4, RED, 2.6);
    else if (k === 'osc') { pendulum(c, x, y - 12, 18, 0.35, 3.5); curl(c, x, y - 12, 23, Math.PI / 2 - 0.5, Math.PI / 2 + 0.5, RED, 2.2, true); }
    else arrow2(c, x, y - 7, x, y + 7, RED, 3);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which motion is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Motions = GG.dr.kit('motions', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'motions', pre: 'qa', per: PER_DAY, order: order, qs: QS, facts: GG.MOTIONS_FACTS, next: 'nextCard',
    intro: 'Here are four kinds of motion that machines and other things make.',
    q: 'Which motion is it?',
    run: 'Off to find out\u2026', more: 'And a question about motion:',
    at: 'the motion board'
  });
  GG.tableBase(SET, { label: ['MOTION', 'motion board'], prompt: ['Tap to look at four kinds of motion', 'Tap to look at today\u2019s motion cards'], spot: [283, 1180, -300, 14, true, 2], key: 'motions', pre: 'qa', hint: 'Near here there is a motion board. Is each card about linear, rotary, oscillating or reciprocating motion?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a spoked wheel on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SKY1; c.fillRect(-18, -46, 36, 30);
      wheel(c, 0, -31, 12, 0.3, '#2a2a30', 6);
    }], draw: ['qa-stage', GG.dr.scene(SET, 'screen-motions', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
