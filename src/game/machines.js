/* Guin's Garden - v1.157: Which simple machine?

   A little table with a shelf of tiny simple machines on it. Each day three
   cards come up, one at a time, out of eighteen: each shows something at
   work, a seesaw, a flagpole, an axe, a wheelchair ramp, a light bulb. She
   says which of the six simple machines it is: a lever, a wheel and axle,
   a pulley, an inclined plane, a wedge or a screw. Then the shelf at the
   side lights up that machine.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science (Year 5), "Simple machines": simple
     machines help people do tasks beyond what they could usually do; there
     are six types: wheel and axle, pulley, inclined plane, screw, wedge and
     lever; a simple machine performs a task and has no, or few, moving
     parts; an inclined plane is also called a ramp; a misconception is
     that all machines have engines and need a power source; simple
     machines reduce the effort needed to do a task; an inclined plane
     helps cars board a ferry; a wedge splits materials, an inclined plane
     raises the height of a load without lifting it, a screw joins
     materials together, a wheel and axle moves loads over surfaces or
     winds in rope.
   - TeachEngineering (University of Colorado Boulder), "Simple Machines"
     lesson: a wedge forces materials apart; a wheel and axle reduces the
     friction of moving by rolling; a pulley changes the direction of a
     force, often to lift a load; a screw lifts or holds materials
     together; and "Levers That Lift": a lever is a rigid bar that pivots
     about a fixed point to move heavy loads with less effort, as a crowbar
     resting on a smaller rock, the fulcrum, lifts a boulder.
   - NOAA Ocean Exploration, "Simple machines" handout: the lever is a long
     beam and a pivot point, or fulcrum, and a seesaw is a lever; a pulley
     is a wheel with a grooved rim, and with one a person can lift a heavy
     weight by pulling down on the rope; an inclined plane is a flat
     surface raised at an angle, and it takes more effort to push a full
     wheelbarrow up a short, steep ramp; a wedge is a portable inclined
     plane, like a shovel and the blade of an axe used to split wood, or a
     rubber doorstop; a screw is a long inclined plane wrapped round a
     cylinder, like the base of a light bulb, a bolt or a tap.
   - Science Trek (Idaho Public Television), "Simple Machines": hammer
     claws and crowbars are levers; vehicle wheels and merry-go-rounds turn
     on axles; pulleys are used in window blinds and cranes, and pulling
     down on a flagpole's rope raises the flag; skate park ramps and
     wheelchair ramps are inclined planes; doorstops are wedges that hold
     things; a screw is really a twisted inclined plane, as in bolts and
     light bulbs; scissors are wedge blades worked as a lever.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.machines = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'lever', 'wheel',
   'pulley', 'ramp', 'wedge' or 'screw'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect;
  var ell = GG.dr.ell0, clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the river model */
  var WAIT = 2565;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var KINDS = [
    { id: 'lever', name: 'Lever', secret: 'A bar that tips on a pivot' },
    { id: 'wheel', name: 'Wheel and axle', secret: 'A wheel turning on a rod' },
    { id: 'pulley', name: 'Pulley', secret: 'A rope over a grooved wheel' },
    { id: 'ramp', name: 'Inclined plane', secret: 'A ramp: a sloping surface' },
    { id: 'wedge', name: 'Wedge', secret: 'A sloping edge that splits' },
    { id: 'screw', name: 'Screw', secret: 'A ramp wrapped round a rod' }
  ];
  var CARDS = [
    { id: 'seesaw', k: 'lever', name: 'The seesaw', ask: 'A seesaw in a playground: a long plank that tips up and down on a pivot in the middle.',
      says: 'Lever! A lever is a bar that tips on a pivot, called a fulcrum. A seesaw is a lever.' },
    { id: 'hammer', k: 'lever', name: 'The claw hammer', ask: 'The curved claw of a hammer hooked under a nail. Push the handle, and the hammer rocks on its head and pulls the nail out.',
      says: 'Lever! The handle is a long bar, and the hammer rocks on its head like a pivot. Hammer claws are levers.' },
    { id: 'crowbar', k: 'lever', name: 'The crowbar', ask: 'A long metal bar pushed under a heavy boulder, resting on a small rock. Push down on the far end, and the boulder lifts.',
      says: 'Lever! The small rock is the fulcrum, and the long bar lifts the heavy boulder with less effort.' },
    { id: 'cart', k: 'wheel', name: 'The handcart', ask: 'A cart full of boxes, rolling along on wheels that turn round a rod through their middles.',
      says: 'Wheel and axle! The rod through each wheel is its axle. Wheels help move heavy loads over the ground.' },
    { id: 'roundabout', k: 'wheel', name: 'The roundabout', ask: 'A playground roundabout spinning round and round on a post through its middle.',
      says: 'Wheel and axle! The roundabout turns round the post in its middle, like a wheel on its axle.' },
    { id: 'winch', k: 'wheel', name: 'The well winder', ask: 'An old well. Turning the handle turns a wooden roller, which winds in the rope and lifts the bucket.',
      says: 'Wheel and axle! The handle goes round like a wheel and turns the roller, its axle, winding in the rope.' },
    { id: 'flag', k: 'pulley', name: 'The flagpole', ask: 'A rope runs over a little grooved wheel at the top of a flagpole. Pull the rope down, and the flag goes up.',
      says: 'Pulley! A pulley changes the direction of a force: you pull down, and the flag goes up.' },
    { id: 'crane', k: 'pulley', name: 'The crane', ask: 'A tall crane lifting a heavy crate, its cable running over a grooved wheel at the end of its arm.',
      says: 'Pulley! A pulley is a wheel with a grooved rim for a rope. Cranes use pulleys to lift heavy loads.' },
    { id: 'blind', k: 'pulley', name: 'The window blind', ask: 'A window blind going up as its cord is pulled down, the cord running over little wheels at the top.',
      says: 'Pulley! Window blinds use pulleys: the cord goes down, and the blind comes up.' },
    { id: 'wheelchair', k: 'ramp', name: 'The wheelchair ramp', ask: 'A wheelchair rolling up a gentle slope to a door, instead of going up steps.',
      says: 'Inclined plane! An inclined plane is a ramp. It raises a load higher without lifting it straight up.' },
    { id: 'ferry', k: 'ramp', name: 'The ferry', ask: 'A car driving up a sloping road from the quay, onto a ferry.',
      says: 'Inclined plane! The slope onto the ferry is a ramp, which helps cars get on board.' },
    { id: 'skate', k: 'ramp', name: 'The skate ramp', ask: 'A skateboard rolling up a flat, sloping ramp at a skate park.',
      says: 'Inclined plane! A skate park ramp is a flat surface with one end higher than the other.' },
    { id: 'axe', k: 'wedge', name: 'The axe', ask: 'An axe coming down onto a log, its sharp edge driving into the wood and pushing it apart.',
      says: 'Wedge! A wedge forces things apart. The blade of an axe is a wedge.' },
    { id: 'doorstop', k: 'wedge', name: 'The doorstop', ask: 'A rubber block, thin at one end and thick at the other, pushed under a door to hold it open.',
      says: 'Wedge! A rubber doorstop is a wedge, and it holds the door still.' },
    { id: 'spade', k: 'wedge', name: 'The spade', ask: 'The thin edge of a spade being pushed down into the soil, forcing it apart.',
      says: 'Wedge! The blade of a spade or a shovel is a wedge.' },
    { id: 'bulb', k: 'screw', name: 'The light bulb', ask: 'A light bulb being turned round and round, so the spiral ridge on its base takes it up into the lamp.',
      says: 'Screw! The base of this light bulb is a screw.' },
    { id: 'bolt', k: 'screw', name: 'The nut and bolt', ask: 'A nut turning round and round, moving along the spiral ridge of a bolt to hold two metal plates together.',
      says: 'Screw! A bolt is a screw, and screws hold things together.' },
    { id: 'woodscrew', k: 'screw', name: 'The screwdriver', ask: 'A screwdriver turning a screw, which goes down into two pieces of wood and joins them together.',
      says: 'Screw! A screw is like a ramp wrapped round a rod. Screws join materials together.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'engine', q: 'Does a simple machine need an engine or a battery?',
      opts: ['No: it has few or no moving parts', 'Yes: every machine needs power', 'Only the biggest ones do'], right: 0,
      why: 'Lots of people think every machine needs an engine. Simple machines need no power at all, and have few or no moving parts.' },
    { id: 'fulcrum', q: 'What is the point a lever tips on called?',
      opts: ['The fulcrum, or pivot', 'The axle at the middle', 'The thread'], right: 0,
      why: 'A lever is a long bar that tips on a pivot point, called the fulcrum.' },
    { id: 'twisted', q: 'A screw is really another simple machine, wrapped round a rod. Which one?',
      opts: ['An inclined plane (a ramp)', 'A pulley', 'A lever'], right: 0,
      why: 'A screw is a long inclined plane wrapped round a rod, a twisted ramp.' },
    { id: 'flag', q: 'You pull DOWN on the rope of a flagpole. Which way does the flag go?',
      opts: ['Up', 'Down', 'It stays still'], right: 0,
      why: 'The pulley at the top changes the direction of the force: you pull down, and the flag goes up.' },
    { id: 'steep', q: 'Which takes more effort: pushing a full wheelbarrow up a short, steep ramp, or up a long, gentle one?',
      opts: ['The short, steep ramp', 'The long, gentle ramp', 'They take just the same'], right: 0,
      why: 'It takes more effort to push a full wheelbarrow up a short, steep ramp.' },
    { id: 'apart', q: 'What does a wedge do?',
      opts: ['It forces things apart', 'It winds in a long rope', 'It spins round a rod'], right: 0,
      why: 'A wedge forces things apart, like an axe splitting a log.' },
    { id: 'easier', q: 'What do simple machines do for us?',
      opts: ['They make jobs take less effort', 'They make jobs take more effort', 'They make things heavier'], right: 0,
      why: 'Simple machines reduce the effort needed to do a job.' },
    { id: 'scissors', q: 'A pair of scissors is two simple machines working together. Which two?',
      opts: ['Wedges (the blades) and a lever', 'A pulley and a screw', 'A ramp and a wheel'], right: 0,
      why: 'The blades of scissors are wedges, and they open and close on a pivot like a lever.' }
  ];

  GG.MACHINES_FACTS = [
    'There are six simple machines: the lever, the wheel and axle, the pulley, the inclined plane (a ramp), the wedge and the screw.',
    'Simple machines have few or no moving parts, and need no engine or battery. They make jobs take less effort.',
    'A lever is a long bar that tips on a pivot, called a fulcrum. A seesaw and a crowbar are levers.',
    'A pulley is a wheel with a grooved rim for a rope. It changes the direction of a force: pull down on a flagpole\u2019s rope, and the flag goes up.',
    'A wheel and axle is a wheel that turns on a rod through its middle, the axle. It helps move loads over the ground, or wind in a rope.',
    'An inclined plane is a ramp. It raises a load higher without lifting it straight up. A short, steep ramp takes more effort than a long, gentle one.',
    'A wedge forces things apart, like the blade of an axe splitting wood. A doorstop is a wedge too.',
    'A screw is an inclined plane wrapped round a rod. Screws join things together, and a bolt is a screw.'
  ];

  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function line(c, x0, y0, x1, y1) { pen(c, x0, y0); c.lineTo(x1, y1); c.stroke(); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('machines-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function sky(c, top, bot) { var g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, top); g.addColorStop(1, bot); rect(c, g, 0, 0, CW, CH); }
  function grass(c, y) { rect(c, '#8acb5a', 0, y, CW, CH - y); rect(c, '#7ab84a', 0, y, CW, 4); }
  function label(c, text, x, y) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 16;
    rect(c, 'rgba(255,255,255,0.94)', x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }
  /* a fat arrow from (x0,y0) to (x1,y1), to show a push or a pull */
  function arrow(c, x0, y0, x1, y1, col) {
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 6; c.lineCap = 'round';
    line(c, x0, y0, x1 - Math.cos(a) * 10, y1 - Math.sin(a) * 10);
    c.lineCap = 'butt';
    poly(c, [x1, y1, x1 - Math.cos(a - 0.5) * 18, y1 - Math.sin(a - 0.5) * 18, x1 - Math.cos(a + 0.5) * 18, y1 - Math.sin(a + 0.5) * 18]);
  }
  /* a child, sitting: x, y is the seat */
  function kid(c, x, y, shirt, hair) {
    rect(c, '#4a5a8a', x - 9, y - 6, 18, 8);
    rect(c, shirt, x - 9, y - 30, 18, 26);
    c.fillStyle = '#f0c8a0'; circ(c, x, y - 40, 10);
    c.fillStyle = hair; c.beginPath(); c.arc(x, y - 42, 10, Math.PI, TAU); c.fill();
  }
  /* a wheel with spokes, turned by ang */
  function wheel(c, x, y, r, ang, rim, hub) {
    c.fillStyle = rim; circ(c, x, y, r);
    c.fillStyle = '#e8dcc0'; circ(c, x, y, r * 0.78);
    c.strokeStyle = rim; c.lineWidth = Math.max(1.5, r * 0.1);
    for (var i = 0; i < 6; i++) { var a = ang + i * Math.PI / 3; line(c, x, y, x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8); }
    c.fillStyle = hub; circ(c, x, y, Math.max(2, r * 0.18));
  }
  /* a grooved pulley wheel */
  function pulleyWheel(c, x, y, r, ang) {
    c.fillStyle = '#5a6068'; circ(c, x, y, r);
    c.fillStyle = '#9aa2aa'; circ(c, x, y, r * 0.72);
    c.strokeStyle = '#5a6068'; c.lineWidth = 2;
    for (var i = 0; i < 3; i++) { var a = ang + i * TAU / 3; line(c, x, y, x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7); }
    c.fillStyle = '#3a3e44'; circ(c, x, y, r * 0.22);
  }
  /* spiral ridges on a rod, slid along by s */
  function thread(c, x, y0, y1, w, s, col) {
    c.strokeStyle = col; c.lineWidth = 2.5;
    var step = 9, off = ((s % step) + step) % step;
    for (var y = y0 - step + off; y < y1; y += step) {
      var a = Math.max(y0, y), b = Math.min(y1, y + 6);
      if (b > a) line(c, x - w / 2, a, x + w / 2, Math.min(y1, a + 6));
    }
  }
  function plank(c, x, y, w, h, col, dark) {
    rect(c, col, x, y, w, h);
    c.strokeStyle = dark; c.lineWidth = 1.5;
    for (var i = 1; i < 3; i++) line(c, x + 6, y + h * i / 3, x + w - 6, y + h * i / 3 + (i === 1 ? 2 : -2));
  }

  /* draws a card's scene; u goes 0 to 1 over the run, then holds */
  function scene(c, C, t) {
    var u = clamp(t / 2.6, 0, 1), k = ease(u), sw = Math.sin(t * 2), i, x, y, a;
    if (C.id === 'seesaw') {
      sky(c, '#a8d4f0', '#e4f2fa'); grass(c, 300);
      a = 0.24 * Math.sin(t * 2.2);
      c.save(); c.translate(210, 262); c.rotate(a);
      kid(c, -140, -8, '#e0604a', '#5a3a20'); kid(c, 140, -8, '#4a9ad0', '#e0b050');
      rect(c, '#c48a4a', -165, -8, 330, 12);
      rect(c, '#e8c050', -150, -26, 4, 18); rect(c, '#e8c050', 146, -26, 4, 18);
      c.restore();
      c.fillStyle = '#d04a3a'; poly(c, [210, 262, 178, 302, 242, 302]);
      c.fillStyle = '#3a3a28'; circ(c, 210, 262, 5);
    } else if (C.id === 'hammer') {
      rect(c, '#f2ead8', 0, 0, CW, CH);
      plank(c, 30, 300, 380, 50, '#c8945a', '#a87440');
      /* the hammer rocks back on the end of its head, at Q; the claw's tip
         starts at the nail's head */
      var Q = [146, 300], ang = -0.66 * k, ca = Math.cos(ang), sa = Math.sin(ang);
      var tip = [Q[0] + ca * 88 + sa * 4, Q[1] + sa * 88 - ca * 4];
      rect(c, '#8a8e94', tip[0] - 2, tip[1], 4, Math.max(0, Q[1] - tip[1]));
      rect(c, '#5a5e64', tip[0] - 8, tip[1] - 3, 16, 4);
      c.save(); c.translate(Q[0], Q[1]); c.rotate(ang); c.translate(46, 0);
      rect(c, '#a8603a', -14, -230, 18, 206); rect(c, '#3a3a40', -15, -232, 20, 64);
      c.fillStyle = '#5a5e64'; pen(c, -2, -28); c.quadraticCurveTo(30, -30, 46, -6); c.lineTo(38, -2); c.quadraticCurveTo(24, -16, -2, -12); shut(c);
      c.fillStyle = '#6a6e74'; pen(c, -40, -30); c.lineTo(0, -30); c.quadraticCurveTo(8, -14, 0, 0); c.lineTo(-40, -4); shut(c);
      rect(c, '#7a7e84', -46, -32, 8, 32);
      c.restore();
      var hx = Q[0] + ca * 41 + sa * 214, hy = Q[1] + sa * 41 - ca * 214;
      arrow(c, hx + 56, hy + 6, hx + 8, hy + 6, '#e0603a');
    } else if (C.id === 'crowbar') {
      sky(c, '#c8e0f0', '#eef6fa'); grass(c, 320);
      var F = [190, 300], ang2 = -0.22 + 0.3 * k;
      var L = [F[0] - Math.cos(ang2) * 100, F[1] - Math.sin(ang2) * 100], R = [F[0] + Math.cos(ang2) * 210, F[1] + Math.sin(ang2) * 210];
      c.fillStyle = '#8a8a84'; ell(c, F[0], 312, 22, 14);
      c.fillStyle = '#9a968c'; ell(c, 100, L[1] - 50, 70, 54);
      c.fillStyle = '#b0aca2'; ell(c, 86, L[1] - 66, 34, 20);
      c.strokeStyle = '#4a4e58'; c.lineWidth = 9; c.lineCap = 'round'; line(c, L[0], L[1], R[0], R[1]); c.lineCap = 'butt';
      arrow(c, R[0] - 6, R[1] - 70, R[0] - 6, R[1] - 12, '#e0603a');
    } else if (C.id === 'cart') {
      sky(c, '#a8d4f0', '#e4f2fa'); grass(c, 310);
      x = 40 + 220 * k; var rot = (220 * k) / 30;
      rect(c, '#a87440', x - 20, 222, 170, 56);
      rect(c, '#c8945a', x - 14, 228, 158, 44);
      rect(c, '#d8a860', x + 2, 180, 50, 44); rect(c, '#e0b870', x + 60, 196, 44, 28); rect(c, '#c89850', x + 70, 160, 30, 36);
      c.strokeStyle = '#7a5430'; c.lineWidth = 6; line(c, x + 150, 236, x + 210, 214);
      rect(c, '#3a3a40', x + 26, 278, 100, 6);
      wheel(c, x + 30, 280, 30, rot, '#5a4028', '#2a2a30'); wheel(c, x + 120, 280, 30, rot, '#5a4028', '#2a2a30');
    } else if (C.id === 'roundabout') {
      sky(c, '#a8d4f0', '#e4f2fa'); grass(c, 250);
      var cx2 = 210, cy2 = 270, sp = t * 1.6;
      rect(c, '#5a5e66', cx2 - 6, cy2 - 6, 12, 50);
      c.fillStyle = '#b84a3a'; ell(c, cx2, cy2 + 10, 150, 42);
      c.fillStyle = '#e0604a'; ell(c, cx2, cy2, 150, 42);
      for (i = 0; i < 4; i++) {
        a = sp + i * Math.PI / 2;
        c.fillStyle = i % 2 ? '#f0c040' : '#e8e4d8';
        pen(c, cx2, cy2); c.ellipse(cx2, cy2, 150, 42, 0, a, a + Math.PI / 2); shut(c);
      }
      c.strokeStyle = '#4a6a9a'; c.lineWidth = 5;
      for (i = 0; i < 4; i++) {
        a = sp + i * Math.PI / 2 + Math.PI / 4;
        x = cx2 + Math.cos(a) * 112; y = cy2 + Math.sin(a) * 31;
        line(c, x, y, x, y - 46); line(c, x, y - 46, cx2, cy2 - 60);
      }
      rect(c, '#5a5e66', cx2 - 6, cy2 - 70, 12, 70);
      c.fillStyle = '#3a3e44'; ell(c, cx2, cy2 - 70, 10, 4);
    } else if (C.id === 'winch') {
      sky(c, '#c8e0f0', '#eef6fa'); grass(c, 290);
      c.fillStyle = '#8a8478'; ell(c, 200, 300, 120, 30); rect(c, '#8a8478', 80, 240, 240, 60);
      c.fillStyle = '#a8a294'; ell(c, 200, 240, 120, 30);
      c.fillStyle = '#2a3a4a'; ell(c, 200, 240, 96, 22);
      rect(c, '#7a5430', 86, 70, 14, 175); rect(c, '#7a5430', 300, 70, 14, 175);
      c.fillStyle = '#a84a3a'; poly(c, [60, 80, 200, 20, 340, 80]);
      var turn = t * 3 * (u < 1 ? 1 : 0.0) + k * 9;
      rect(c, '#b0884c', 96, 120, 208, 22);
      c.strokeStyle = '#d8c890'; c.lineWidth = 3;
      for (i = 0; i < 9; i++) { x = 110 + ((i * 22 + turn * 10) % 190); line(c, x, 121, x + 6, 141); }
      var by = 280 - 140 * k;
      c.strokeStyle = '#d8c890'; c.lineWidth = 3; line(c, 200, 141, 200, by - 20);
      c.fillStyle = '#6a5a48'; poly(c, [180, by - 20, 220, by - 20, 214, by + 10, 186, by + 10]);
      c.strokeStyle = '#4a3a28'; c.lineWidth = 2; c.beginPath(); c.arc(200, by - 20, 18, Math.PI, TAU); c.stroke();
      a = turn;
      c.strokeStyle = '#4a4e58'; c.lineWidth = 6; x = 334 + Math.cos(a) * 26; y = 131 + Math.sin(a) * 26;
      line(c, 314, 131, 334, 131); line(c, 334, 131, x, y);
      c.fillStyle = '#a8603a'; circ(c, x, y, 7);
    } else if (C.id === 'flag') {
      sky(c, '#a8d4f0', '#e4f2fa'); grass(c, 340);
      rect(c, '#c8ccd2', 196, 60, 8, 290);
      pulleyWheel(c, 200, 58, 12, t * 2 * (u < 1 ? 1 : 0));
      var fy = 300 - 210 * k;
      c.strokeStyle = '#7a6a50'; c.lineWidth = 2;
      line(c, 188, 58, 188, 330); line(c, 212, 58, 212, fy);
      c.fillStyle = '#e04a3a'; pen(c, 212, fy - 2); c.quadraticCurveTo(250, fy - 8 + sw * 4, 292, fy + 2); c.lineTo(292, fy + 52); c.quadraticCurveTo(250, fy + 44 + sw * 4, 212, fy + 48); shut(c);
      c.fillStyle = '#f0e8d8'; circ(c, 252, fy + 24, 12);
      arrow(c, 160, 220, 160, 300, '#e0603a');
      arrow(c, 320, fy + 80, 320, fy + 20, '#3a8a4a');
    } else if (C.id === 'crane') {
      sky(c, '#a8d4f0', '#e4f2fa'); grass(c, 330);
      c.strokeStyle = '#e8b030'; c.lineWidth = 4;
      for (y = 80; y < 330; y += 30) { line(c, 70, y, 100, y + 30); line(c, 100, y, 70, y + 30); }
      line(c, 70, 80, 70, 330); line(c, 100, 80, 100, 330);
      rect(c, '#e8b030', 40, 70, 330, 16);
      c.strokeStyle = '#c89020'; c.lineWidth = 2; for (x = 110; x < 360; x += 26) line(c, x, 70, x + 13, 86);
      rect(c, '#5a5e66', 20, 66, 40, 30);
      pulleyWheel(c, 350, 94, 12, -t * 2 * (u < 1 ? 1 : 0));
      var hy = 280 - 130 * k;
      c.strokeStyle = '#3a3a40'; c.lineWidth = 2; line(c, 362, 94, 362, hy);
      c.strokeStyle = '#4a4e58'; c.lineWidth = 2; line(c, 362, hy, 330, hy + 18); line(c, 362, hy, 394, hy + 18);
      plank(c, 316, hy + 18, 92, 48, '#c8945a', '#a87440');
    } else if (C.id === 'blind') {
      rect(c, '#f0e4d0', 0, 0, CW, CH);
      rect(c, '#ffffff', 90, 60, 250, 260);
      var g = c.createLinearGradient(0, 70, 0, 310); g.addColorStop(0, '#8ac4ea'); g.addColorStop(1, '#d8eef8');
      rect(c, g, 100, 70, 230, 240);
      c.fillStyle = '#8acb5a'; pen(c, 100, 260); c.quadraticCurveTo(200, 230, 330, 250); c.lineTo(330, 310); c.lineTo(100, 310); shut(c);
      var by2 = 300 - 200 * k;
      for (y = 76; y < by2; y += 12) rect(c, y + 12 >= by2 ? '#d8c8a8' : '#e8dcc0', 96, y, 238, 10);
      rect(c, '#b8a888', 92, 62, 246, 12);
      pulleyWheel(c, 326, 68, 6, t * 3 * (u < 1 ? 1 : 0)); pulleyWheel(c, 110, 68, 6, t * 3 * (u < 1 ? 1 : 0));
      c.strokeStyle = '#7a6a50'; c.lineWidth = 2; line(c, 332, 68, 360, 68); line(c, 360, 68, 360, 200 + 100 * k);
      c.fillStyle = '#a87440'; ell(c, 360, 208 + 100 * k, 5, 9);
      arrow(c, 390, 160 + 100 * k, 390, 220 + 100 * k, '#e0603a');
    } else if (C.id === 'wheelchair') {
      sky(c, '#c8e0f0', '#eef6fa'); grass(c, 330);
      rect(c, '#d8b890', 300, 120, 140, 210); rect(c, '#7a5430', 330, 190, 50, 90);
      c.fillStyle = '#e0c050'; circ(c, 370, 236, 3);
      rect(c, '#b0aca2', 290, 280, 150, 50);
      c.fillStyle = '#c8c4ba'; poly(c, [40, 330, 290, 280, 290, 286, 40, 334]);
      c.fillStyle = '#b0aca2'; poly(c, [40, 334, 290, 286, 290, 330]);
      var s = 0.08 + 0.72 * k, wx = 40 + 250 * s, wy = 330 - 50 * s;
      c.save(); c.translate(wx, wy); c.rotate(-Math.atan2(50, 250));
      rect(c, '#4a6aa0', -14, -48, 30, 10); rect(c, '#3a3a40', -18, -72, 6, 34);
      rect(c, '#e0604a', -12, -72, 18, 26); c.fillStyle = '#f0c8a0'; circ(c, -2, -82, 10);
      c.fillStyle = '#5a3a20'; c.beginPath(); c.arc(-2, -84, 10, Math.PI, TAU); c.fill();
      rect(c, '#4a5a8a', 6, -46, 14, 26);
      wheel(c, -4, -22, 22, s * 12, '#3a3a40', '#8a8e94'); c.fillStyle = '#3a3a40'; circ(c, 20, -5, 5);
      c.restore();
    } else if (C.id === 'ferry') {
      sky(c, '#a8d4f0', '#e4f2fa');
      rect(c, '#3a78b8', 0, 300, CW, 100);
      rect(c, '#9a968c', 0, 280, 170, 120);
      c.fillStyle = '#e8e4dc'; poly(c, [220, 250, 600, 250, 600, 330, 240, 330]);
      rect(c, '#d04a3a', 220, 300, 380, 12);
      rect(c, '#f4f2ee', 300, 170, 240, 80); for (x = 316; x < 530; x += 30) rect(c, '#8ac4ea', x, 186, 18, 14);
      c.fillStyle = '#6a6e74'; poly(c, [150, 280, 230, 250, 230, 258, 150, 286]);
      var cxp = 20 + 300 * k, cyp = cxp < 150 ? 280 : cxp < 230 ? 280 - (cxp - 150) * 30 / 80 : 250, ca = cxp >= 150 && cxp < 230 ? -Math.atan2(30, 80) : 0;
      c.save(); c.translate(cxp, cyp); c.rotate(ca);
      c.fillStyle = '#3a8ad0'; poly(c, [-36, -10, -30, -26, -12, -36, 14, -36, 28, -24, 38, -20, 38, -6, -36, -6]);
      rect(c, '#bfe2f4', -8, -32, 18, 9);
      c.fillStyle = '#2a2a30'; circ(c, -20, -4, 8); circ(c, 24, -4, 8);
      c.restore();
      c.fillStyle = 'rgba(255,255,255,0.6)'; for (i = 0; i < 5; i++) ell(c, (i * 130 + t * 20) % 620 - 10, 350 + (i % 2) * 22, 30, 3);
    } else if (C.id === 'skate') {
      rect(c, '#dfe8ee', 0, 0, CW, CH); rect(c, '#b8bcc0', 0, 320, CW, 80);
      c.fillStyle = '#9aa0a6'; poly(c, [100, 320, 340, 230, 340, 320]);
      rect(c, '#7a8086', 340, 230, 70, 90);
      c.strokeStyle = '#5a6066'; c.lineWidth = 4; line(c, 100, 320, 340, 230);
      var s2 = 0.05 + 0.8 * k, sx = 100 + 240 * s2, sy = 320 - 90 * s2;
      c.save(); c.translate(sx, sy); c.rotate(-Math.atan2(90, 240));
      c.fillStyle = '#e0604a'; pen(c, -34, -12); c.quadraticCurveTo(-40, -18, -38, -20); c.lineTo(38, -20); c.quadraticCurveTo(42, -18, 36, -12); shut(c);
      c.fillStyle = '#f0c040'; circ(c, -22, -6, 6); circ(c, 22, -6, 6);
      c.restore();
    } else if (C.id === 'axe') {
      rect(c, '#e8f0e0', 0, 0, CW, CH); grass(c, 330);
      /* one log, split in two as the wedge goes in */
      var g = 12 * k;
      rect(c, '#a87440', 140 - g, 200, 70, 130); rect(c, '#9a6a38', 210 + g, 200, 70, 130);
      for (i = 0; i < 2; i++) {
        c.save(); c.translate(i ? g : -g, 0); c.beginPath(); c.rect(i ? 210 : 0, 0, 390, CH); c.clip();
        c.fillStyle = '#d8b880'; ell(c, 210, 200, 70, 12);
        c.strokeStyle = '#b08a50'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(210, 200, 24, 4, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(210, 200, 46, 8, 0, 0, TAU); c.stroke();
        c.restore();
      }
      var ay = 120 + 90 * ease(clamp(u * 1.6, 0, 1));
      c.fillStyle = '#7a8086'; poly(c, [210, ay + 36, 188, ay - 10, 232, ay - 10]);
      rect(c, '#5a6066', 186, ay - 30, 48, 22);
      c.save(); c.translate(210, ay - 20); c.rotate(-0.9);
      rect(c, '#a8603a', 0, -7, 170, 14);
      c.restore();
    } else if (C.id === 'doorstop') {
      rect(c, '#f0e4d0', 0, 0, CW, CH); rect(c, '#b8946a', 0, 330, CW, 70);
      rect(c, '#c8a070', 200, 60, 150, 258);
      rect(c, '#b88a5a', 214, 76, 122, 100); rect(c, '#b88a5a', 214, 190, 122, 112);
      c.fillStyle = '#e0c050'; circ(c, 330, 200, 7);
      rect(c, 'rgba(60,40,20,0.3)', 200, 318, 150, 12);
      /* thin end first, under the gap at the bottom of the door */
      var dx = -20 + 150 * k;
      c.fillStyle = '#4a4e58'; poly(c, [dx, 330, dx + 100, 330, dx, 304]);
      if (u < 0.95) arrow(c, dx - 70, 312, dx - 12, 318, '#e0603a');
    } else if (C.id === 'spade') {
      sky(c, '#c8e0f0', '#eef6fa');
      rect(c, '#7a5430', 0, 270, CW, 130); rect(c, '#6a8a3a', 0, 262, CW, 10);
      var d = 50 * k;
      c.fillStyle = '#5a3a20';
      for (i = 0; i < 4; i++) { var cxs = 210 + (i - 1.5) * 18; pen(c, cxs, 270); c.lineTo(cxs + (i - 1.5) * 8 * k, 270 + d + 10); c.lineTo(cxs + 3, 270); shut(c); }
      c.save(); c.beginPath(); c.rect(0, 0, CW, 272 + (d > 0 ? 0 : 0)); c.clip();
      c.fillStyle = '#8a9098'; poly(c, [170, 170 + d, 250, 170 + d, 250, 250 + d, 210, 262 + d, 170, 250 + d]);
      c.restore();
      rect(c, '#a8603a', 202, 64 + d, 16, 108);
      rect(c, '#a8603a', 184, 56 + d, 52, 12);
      arrow(c, 280, 70 + d, 280, 140 + d, '#e0603a');
    } else if (C.id === 'bulb') {
      var lit = u > 0.92;
      rect(c, lit ? '#f6eec8' : '#d8d4cc', 0, 0, CW, CH);
      if (lit) { var gl = c.createRadialGradient(210, 230, 10, 210, 230, 200); gl.addColorStop(0, 'rgba(255,240,160,0.9)'); gl.addColorStop(1, 'rgba(255,240,160,0)'); rect(c, gl, 0, 30, 420, 370); }
      c.strokeStyle = '#3a3a40'; c.lineWidth = 3; line(c, 210, 0, 210, 60);
      rect(c, '#e8e4dc', 186, 60, 48, 70);
      var by3 = 200 - 60 * k;
      rect(c, '#a8acb2', 194, by3 - 40, 32, 44);
      thread(c, 210, by3 - 40, by3 + 4, 32, k * 40, '#6a6e74');
      c.save(); c.beginPath(); c.rect(0, 130, CW, CH); c.clip();
      c.fillStyle = lit ? '#fff4b0' : '#f4f4f0'; pen(c, 194, by3 + 4); c.bezierCurveTo(150, by3 + 60, 160, by3 + 140, 210, by3 + 140); c.bezierCurveTo(260, by3 + 140, 270, by3 + 60, 226, by3 + 4); shut(c);
      c.strokeStyle = lit ? '#e0a020' : '#9a9a9a'; c.lineWidth = 2; pen(c, 202, by3 + 60); c.lineTo(206, by3 + 90); c.lineTo(214, by3 + 90); c.lineTo(218, by3 + 60); c.stroke();
      c.restore();
      rect(c, '#e8e4dc', 186, 60, 48, 70);
      if (!lit) { c.strokeStyle = '#e0603a'; c.lineWidth = 5; c.beginPath(); c.arc(210, by3 + 70, 90, -0.6, 0.6); c.stroke(); c.fillStyle = '#e0603a'; poly(c, [210 + Math.cos(-0.6) * 90, by3 + 70 + Math.sin(-0.6) * 90, 210 + Math.cos(-0.6) * 90 - 14, by3 + 70 + Math.sin(-0.6) * 90 + 2, 210 + Math.cos(-0.6) * 90 + 2, by3 + 70 + Math.sin(-0.6) * 90 + 14]); }
    } else if (C.id === 'bolt') {
      rect(c, '#e4e8ec', 0, 0, CW, CH);
      rect(c, '#8a929a', 80, 150, 260, 26); rect(c, '#9aa2aa', 80, 176, 260, 26);
      rect(c, '#6a7078', 194, 120, 52, 30);
      rect(c, '#b0b6bc', 204, 150, 32, 190);
      thread(c, 220, 202, 340, 32, 0, '#7a8088');
      var ny = 320 - 110 * k, nt = k * 6;
      c.fillStyle = '#7a8088'; poly(c, [188, ny, 252, ny, 258, ny + 14, 252, ny + 28, 188, ny + 28, 182, ny + 14]);
      rect(c, 'rgba(255,255,255,0.35)', 196 + ((nt * 20) % 40), ny + 2, 8, 24);
      if (u < 0.98) { c.strokeStyle = '#e0603a'; c.lineWidth = 5; c.beginPath(); c.ellipse(220, ny + 14, 70, 20, 0, 0.2, Math.PI - 0.2); c.stroke(); }
    } else if (C.id === 'woodscrew') {
      rect(c, '#eef0e8', 0, 0, CW, CH);
      plank(c, 60, 260, 300, 40, '#d0a068', '#b08048'); plank(c, 60, 300, 300, 40, '#c8945a', '#a87440');
      var sd = 60 * k, sy2 = 200 + sd;
      c.save(); c.beginPath(); c.rect(0, 0, CW, 260 + (sy2 > 260 ? 0 : 0)); c.clip();
      rect(c, '#b0b6bc', 204, sy2, 12, 70); thread(c, 210, sy2, sy2 + 70, 12, sd * 2, '#7a8088');
      c.restore();
      rect(c, '#9aa2aa', 196, sy2 - 6, 28, 8);
      rect(c, '#9aa2aa', 207, sy2 - 70, 6, 64);
      rect(c, '#e0604a', 196, sy2 - 150, 28, 82);
      c.fillStyle = '#c84a3a'; for (i = 0; i < 3; i++) rect(c, '#c84a3a', 199 + ((i * 8 + sd * 0.8) % 22), sy2 - 146, 3, 74);
      if (u < 0.98) { c.strokeStyle = '#3a8a4a'; c.lineWidth = 5; c.beginPath(); c.ellipse(210, sy2 - 110, 40, 12, 0, 0.2, Math.PI - 0.2); c.stroke(); }
    }
  }

  /* the shelf of six little machines at the side: where each one is */
  var SHELF = { lever: [462, 120], wheel: [548, 120], pulley: [462, 190], ramp: [548, 190], wedge: [462, 260], screw: [548, 260] };
  function icon(c, id, x, y, t) {
    c.save(); c.translate(x, y);
    if (id === 'lever') { c.fillStyle = '#d04a3a'; poly(c, [0, 6, -10, 20, 10, 20]); c.save(); c.translate(0, 4); c.rotate(-0.25 + 0.1 * Math.sin(t * 2)); rect(c, '#c48a4a', -30, -4, 60, 7); c.restore(); }
    else if (id === 'wheel') { wheel(c, 0, 2, 20, t, '#5a4028', '#2a2a30'); rect(c, '#3a3a40', -26, 0, 52, 4); }
    else if (id === 'pulley') { rect(c, '#5a5e66', -2, -24, 4, 10); pulleyWheel(c, 0, -8, 12, t); c.strokeStyle = '#7a6a50'; c.lineWidth = 2; line(c, -12, -8, -12, 22); line(c, 12, -8, 12, 12); rect(c, '#c8945a', 4, 12, 16, 12); }
    else if (id === 'ramp') { c.fillStyle = '#9aa0a6'; poly(c, [-30, 22, 30, 22, 30, -6]); rect(c, '#e0b870', -4, 0, 14, 12); }
    else if (id === 'wedge') { c.fillStyle = '#7a8086'; poly(c, [-16, -20, 16, -20, 0, 22]); }
    else { rect(c, '#b0b6bc', -6, -18, 12, 40); thread(c, 0, -18, 22, 12, t * 10, '#6a6e74'); rect(c, '#8a929a', -14, -24, 28, 7); }
    c.restore();
  }
  function ring(c, x, y, r, t) {
    c.strokeStyle = 'rgba(240,160,30,' + (0.6 + 0.4 * Math.sin(t * 4)) + ')'; c.lineWidth = 3; c.setLineDash([7, 5]);
    c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.setLineDash([]);
  }
  /* the shelf at the side, with the right machine lit up */
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.2) / 0.6), cx = 505, M = SHELF[C.k], id;
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 82, 170, 252);
    rect(c, '#e8dcc0', 424, 86, 162, 210);
    rect(c, '#c49a68', 424, 150, 162, 5); rect(c, '#c49a68', 424, 220, 162, 5); rect(c, '#c49a68', 424, 290, 162, 5);
    for (id in SHELF) icon(c, id, SHELF[id][0], SHELF[id][1], id === C.k ? t : 0);
    if (e > 0) { c.globalAlpha = k * e; ring(c, M[0], M[1], 32, t); }
    c.globalAlpha = k;
    c.fillStyle = '#3a3a28'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(kindOf(C.k).secret, cx, 318, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var MC = GG.Machines = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, machines: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 84, -300, -1180, 5, true, 2); },
    labelOf: function () { return ['MACHINE', 'simple machines']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the simple machines' : 'Tap to look at today\u2019s simple machines';
    },

    /* ---------- in the world ---------- */
    /* a little table with a tiny seesaw and a tiny ramp on it. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        c.fillStyle = '#d04a3a'; poly(c, [-10, -20, -14, -14, -6, -14]);
        c.save(); c.translate(-10, -20); c.rotate(-0.2); rect(c, '#c48a4a', -10, -1.5, 20, 2.5); c.restore();
        c.fillStyle = '#9aa0a6'; poly(c, [4, -14, 20, -14, 20, -24]);
        rect(c, '#e0b870', 12, -22, 4, 4);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('mx-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        t = GG.dr.run(this, v, now, RUN, HOLD);
        if (t === null) return;
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000, play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0.6 + 0.4 * Math.sin(tt));
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; c.font = '800 48px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.k;
        rect(c, 'rgba(255,255,255,0.94)', 380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(kindOf(C.k).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.k; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(MC, {
    key: 'machines', pre: 'mx', per: PER_DAY, order: order, qs: QS, facts: GG.MACHINES_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'There are six simple machines, and they are all around us, making jobs take less effort. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which simple machine is it?';
    },
    run: 'Watch the machine shelf\u2026', more: 'And a question about simple machines:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the simple machines: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(MC, { key: 'machines', pre: 'mx', hint: 'Near here there is a shelf of simple machines. Which machine is which?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
