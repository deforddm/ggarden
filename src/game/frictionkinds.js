/* Guin's Garden - v1.368: Static, sliding, rolling or fluid?

   A friction board: on the left of the card, a picture about one of four
   kinds of friction: static friction, which holds still things still (a
   heavy chest of drawers, a book on a table, the strongest kind),
   sliding friction, as solid surfaces rub past each other (a pencil on
   paper, a puck on the ice, hands rubbed warm), rolling friction, as
   something rolls (wheels on a road, a bowling ball, a toy car, the
   weakest kind) or fluid friction, as something moves through air or
   water (a swimmer, a skydiver, a submarine); on the right, four little
   windows, where the card's one lights up in gold and comes to life. Each
   day three cards come up, one at a time, out of twelve, and she says
   which it is. The force boards have friction as one of the forces, but
   nothing on its kinds.
   Checked (December 2026):
   - ACCESS Virtual Learning (Alabama), Physical Science, "Types of
     friction": static friction acts on objects that are not moving and is
     the strongest type, like a dresser that is hard to start moving;
     sliding friction acts on objects sliding past each other, and the
     dresser is much easier to move once sliding; rolling friction acts on
     objects rolling, the weakest type, and makes things with wheels easy
     to set moving, like a toy car.
   - Science Notes, "Friction: definition, types, formula and examples":
     static friction stops motion until a force is big enough; sliding
     friction is lower than the most static friction can be; rolling
     friction, as of wheels on a road, is much smaller than sliding; fluid
     friction acts on things moving through a liquid or a gas, depends on
     speed, shape and the fluid, and grows with speed (a falling
     skydiver); oils and greases cut down friction; friction turns some of
     the energy of movement into heat.
   - YourDictionary, "What are the 4 main types of friction?": static
     friction makes the first push harder (a book resting on a table);
     sliding friction (writing your name on paper, a puck across ice in
     hockey); rolling friction (a bowling ball, a car rolling down the
     road); fluid friction (water against a swimmer's body, a submarine
     moving through water).
   - Georgia Tech, Physics Book, "Friction": Themistius said that static
     friction is greater than sliding friction; the drag of a fluid
     depends on the shape of the thing and on how thick the fluid is; a
     lubricant is a fluid that keeps two sliding surfaces apart.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.frictionkinds = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(44,50,56,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8895;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sta', name: 'Static friction', short: 'Static', secret: 'Holds it still' },
    { id: 'sli', name: 'Sliding friction', short: 'Sliding', secret: 'Surfaces rub past' },
    { id: 'rol', name: 'Rolling friction', short: 'Rolling', secret: 'Something rolls' },
    { id: 'flu', name: 'Fluid friction', short: 'Fluid', secret: 'Air or water pushes' }
  ];
  var CARDS = [
    { id: 'dresser', k: 'sta', name: 'A heavy dresser', ask: 'A heavy chest of drawers is hard to get moving at all, until you push hard enough.',
      says: 'Static friction! Once it starts sliding, it is much easier to push.' },
    { id: 'book', k: 'sta', name: 'A book on a table', ask: 'A book resting on a table stays put, because the two surfaces stick together slightly.',
      says: 'Static friction! It makes the very first push the hardest.' },
    { id: 'strongest', k: 'sta', name: 'The strongest kind', ask: 'It acts on things that are not moving, and it is the strongest of the four kinds here.',
      says: 'Static friction! Things only start to move when the push is bigger than it.' },
    { id: 'writing', k: 'sli', name: 'Writing your name', ask: 'Your pencil rubs over the paper as you write your name.',
      says: 'Sliding friction! Two solid surfaces slide over one another.' },
    { id: 'puck', k: 'sli', name: 'A puck on the ice', ask: 'A hockey puck slides across the ice and slowly comes to a stop.',
      says: 'Sliding friction! It works against the puck as it slides.' },
    { id: 'warmhands', k: 'sli', name: 'Warm from rubbing', ask: 'Rub your hands together fast, and they start to feel warm.',
      says: 'Sliding friction! Friction turns some of the movement into heat.' },
    { id: 'wheels', k: 'rol', name: 'Wheels on a road', ask: 'The wheels of a car roll along the road as it goes.',
      says: 'Rolling friction! It is much smaller than sliding friction.' },
    { id: 'bowling', k: 'rol', name: 'A bowling ball', ask: 'A bowling ball rolls all the way down the lane to the pins.',
      says: 'Rolling friction! It is the weakest kind of friction.' },
    { id: 'toycar', k: 'rol', name: 'A toy car', ask: 'You give a toy car a little push, and it rolls right across the floor.',
      says: 'Rolling friction! Wheels make things easy to set moving.' },
    { id: 'swimmer', k: 'flu', name: 'Water on a swimmer', ask: 'Water pushes against a swimmer\u2019s body as they swim along.',
      says: 'Fluid friction! It acts on things moving through a liquid or a gas.' },
    { id: 'skydiver', k: 'flu', name: 'A skydiver', ask: 'The air pushes up against a skydiver as they come down.',
      says: 'Fluid friction! It grows the faster something moves.' },
    { id: 'submarine', k: 'flu', name: 'A submarine', ask: 'A submarine pushes its way through the deep water.',
      says: 'Fluid friction! How strong it is depends on the shape of the thing moving.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'strong', q: 'Which kind of friction is the strongest?',
      opts: ['Static friction', 'Rolling friction', 'Fluid friction'], right: 0,
      why: 'Static friction, on things that are not moving, is the strongest kind.' },
    { id: 'weak', q: 'Which kind of friction is the weakest?',
      opts: ['Rolling friction', 'Static friction', 'Sliding friction'], right: 0,
      why: 'Rolling friction is the weakest kind, which is why wheels make things easy to move.' },
    { id: 'heat', q: 'What does friction turn some of the energy of movement into?',
      opts: ['Heat', 'Colour', 'Electricity'], right: 0,
      why: 'Friction turns some of the energy of movement into heat, so rubbing surfaces get warmer.' },
    { id: 'oil', q: 'What do oil and grease do between two surfaces?',
      opts: ['Cut down friction', 'Make friction much stronger', 'Turn into ice'], right: 0,
      why: 'Oil and grease keep the surfaces apart, which cuts down the friction between them.' },
    { id: 'faster', q: 'What happens to fluid friction as something moves faster?',
      opts: ['It grows', 'It shrinks', 'It disappears completely'], right: 0,
      why: 'Fluid friction grows the faster something moves through air or water.' },
    { id: 'easier', q: 'Why is a heavy chest of drawers easier to push once it is moving?',
      opts: ['Sliding friction is weaker than static', 'It gets lighter', 'The floor gets smoother'], right: 0,
      why: 'Static friction is greater than sliding friction, so the first push is the hardest.' },
    { id: 'through', q: 'Fluid friction acts on things moving through what?',
      opts: ['A liquid or a gas', 'Only through solid rock', 'Empty space'], right: 0,
      why: 'Fluid friction acts on things moving through a liquid, like water, or a gas, like air.' },
    { id: 'wheelsq', q: 'Why do wheels make things easy to move?',
      opts: ['Rolling friction is small', 'They make things heavier', 'They are always made of rubber'], right: 0,
      why: 'Rolling friction is much smaller than sliding friction.' }
  ];
  GG.FRICTIONKINDS_FACTS = [
    'Friction acts where two surfaces touch, and it pushes back against movement.',
    'Static friction acts on things that are not moving, and it is the strongest kind of friction.',
    'Static friction is greater than sliding friction, so a heavy box is easier to push once it is already sliding.',
    'Sliding friction acts when two solid surfaces slide over one another, like a pencil on paper.',
    'Rolling friction acts when something rolls over a surface, and it is much smaller than sliding friction.',
    'Rolling friction is the weakest kind of friction, which is why wheels make things easy to set moving.',
    'Fluid friction acts on things moving through a liquid or a gas, like a swimmer or a submarine.',
    'Fluid friction grows the faster something moves, and it depends on the shape of the thing moving.',
    'Friction turns some of the energy of movement into heat, so surfaces that rub together get warmer.',
    'Oil and grease keep surfaces apart, which cuts down the friction between them.',
    'A thinker called Themistius, who lived over 1,600 years ago, wrote that static friction is greater than sliding friction.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2c3238';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function word(c, txt, x, y, col) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || '#5a4206'; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  function arrow(c, x0, y0, x1, y1, col, lw) {
    nib(c, col, lw || 3); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), h = 8;
    c.fillStyle = col; c.beginPath(); c.moveTo(x1 + Math.cos(a) * 4, y1 + Math.sin(a) * 4); c.lineTo(x1 - Math.cos(a - 0.5) * h, y1 - Math.sin(a - 0.5) * h); c.lineTo(x1 - Math.cos(a + 0.5) * h, y1 - Math.sin(a + 0.5) * h); c.closePath(); c.fill();
  }
  /* a wheel with spokes, turned by a */
  function wheel(c, x, y, r, a, col) {
    c.fillStyle = col || '#3a3a40'; circ(c, x, y, r);
    c.fillStyle = '#b8bcc4'; circ(c, x, y, r * 0.55);
    nib(c, '#6a6e78', Math.max(1, r * 0.14));
    for (var i = 0; i < 3; i++) { var q = (a || 0) + i * Math.PI / 3; sline(c, x - Math.cos(q) * r * 0.5, y - Math.sin(q) * r * 0.5, x + Math.cos(q) * r * 0.5, y + Math.sin(q) * r * 0.5); }
  }
  function drawers(c, x, y, w, h) {
    c.fillStyle = '#8a5a30'; c.fillRect(x, y, w, h);
    for (var i = 0; i < 3; i++) { c.fillStyle = '#a8703c'; c.fillRect(x + w * 0.08, y + h * (0.08 + i * 0.31), w * 0.84, h * 0.25); c.fillStyle = '#e8c880'; circ(c, x + w / 2, y + h * (0.205 + i * 0.31), Math.max(1.5, w * 0.04)); }
  }
  function sub(c, x, y, s) {
    c.fillStyle = '#e8b830'; ell(c, x, y, 30 * s, 11 * s);
    rr(c, x - 8 * s, y - 20 * s, 16 * s, 12 * s, 3 * s);
    c.fillStyle = '#9ad0e8'; for (var i = 0; i < 3; i++) circ(c, x - 14 * s + i * 13 * s, y, 3.2 * s);
    c.fillStyle = '#c89820'; c.beginPath(); c.moveTo(x - 30 * s, y); c.lineTo(x - 38 * s, y - 8 * s); c.lineTo(x - 38 * s, y + 8 * s); c.closePath(); c.fill();
  }
  function person(c, x, y, s, col) {
    c.fillStyle = '#f0c8a0'; circ(c, x, y - 18 * s, 5 * s);
    nib(c, col || '#3a6ac8', 5 * s); c.lineCap = 'round';
    sline(c, x, y - 12 * s, x, y + 2 * s);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'dresser') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc8', '#d8c8b0');
      rect(c, '#b8905a', 18, 236, 184, 66);
      drawers(c, 92, 140, 84, 96);
      arrow(c, 34, 190, 84, 190, '#c8402a', 5);
      tag(c, 'a heavy chest', 110, 282);
    } else if (id === 'book') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc8', '#d8c8b0');
      rect(c, '#8a5f36', 34, 186, 152, 12); rect(c, '#6a4220', 44, 198, 10, 70); rect(c, '#6a4220', 166, 198, 10, 70);
      rect(c, '#3a6ac8', 76, 170, 70, 16); rect(c, '#f4ecd8', 78, 172, 66, 4);
      tag(c, 'resting on a table', 110, 282);
    } else if (id === 'strongest') {
      backdrop(c, 18, 54, 184, 248, '#e8e0f0', '#d8d0e4');
      /* a winner's rosette */
      c.fillStyle = '#c8402a'; c.beginPath(); c.moveTo(94, 180); c.lineTo(80, 250); c.lineTo(98, 238); c.lineTo(108, 256); c.lineTo(112, 186); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(126, 180); c.lineTo(140, 250); c.lineTo(122, 238); c.lineTo(112, 256); c.lineTo(108, 186); c.closePath(); c.fill();
      c.fillStyle = '#e8b830'; for (i = 0; i < 12; i++) { var a = i * TAU / 12; circ(c, 110 + Math.cos(a) * 34, 150 + Math.sin(a) * 34, 12); }
      c.fillStyle = '#ffd84a'; circ(c, 110, 150, 32);
      c.font = '900 30px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5a4206'; c.fillText('1st', 110, 152);
      tag(c, 'the strongest', 110, 282);
    } else if (id === 'writing') {
      backdrop(c, 18, 54, 184, 248, '#d8e4ec', '#c8d4dc');
      c.fillStyle = '#fbf8ee'; c.save(); c.translate(110, 170); c.rotate(-0.08); c.fillRect(-70, -70, 140, 150); c.restore();
      nib(c, '#3a5aa8', 3); c.beginPath();
      for (i = 0; i <= 60; i++) { var f = i / 60; c.lineTo(52 + f * 90, 170 + Math.sin(f * TAU * 4) * 10 - f * 6); }
      c.stroke();
      c.save(); c.translate(142, 160); c.rotate(-0.9);
      c.fillStyle = '#e8b830'; c.fillRect(0, -5, 70, 10); c.fillStyle = '#f0d8b0'; c.beginPath(); c.moveTo(0, -5); c.lineTo(-14, 0); c.lineTo(0, 5); c.closePath(); c.fill();
      c.fillStyle = '#3a3a40'; c.beginPath(); c.moveTo(-9, -2); c.lineTo(-14, 0); c.lineTo(-9, 2); c.closePath(); c.fill();
      c.fillStyle = '#e88aa0'; c.fillRect(66, -5, 8, 10); c.restore();
      tag(c, 'pencil on paper', 110, 282);
    } else if (id === 'puck') {
      backdrop(c, 18, 54, 184, 248, '#e8f4fa', '#c8e4f0');
      nib(c, '#c84040', 3); sline(c, 18, 120, 202, 120);
      c.fillStyle = '#20242a'; ell(c, 140, 200, 18, 7); rect(c, '#20242a', 122, 192, 36, 8); ell(c, 140, 192, 18, 7);
      nib(c, 'rgba(60,90,120,0.4)', 2.4); for (i = 0; i < 3; i++) sline(c, 44, 190 + i * 7, 106, 190 + i * 7);
      tag(c, 'across the ice', 110, 282);
    } else if (id === 'warmhands') {
      backdrop(c, 18, 54, 184, 248, '#d8e4f0', '#c4d4e4');
      c.fillStyle = 'rgba(255,150,80,0.4)'; circ(c, 110, 170, 58);
      /* two hands side by side, one rubbing up and one down */
      for (i = 0; i < 2; i++) {
        var hx = i ? 122 : 58, sgn = i ? 1 : -1;
        c.fillStyle = '#e8b890'; rr(c, hx, 160, 40, 46, 12);
        for (var j = 0; j < 4; j++) rr(c, hx + 2 + j * 9.6, 126, 8, 40, 4);
        c.save(); c.translate(i ? hx + 2 : hx + 38, 186); c.rotate(sgn * -0.6); rr(c, -4, -22, 9, 26, 4.5); c.restore();
      }
      arrow(c, 46, 240, 46, 200, '#3a5aa8', 3); arrow(c, 174, 200, 174, 240, '#3a5aa8', 3);
      word(c, 'warm', 110, 100, '#a84a2a');
      tag(c, 'rub them fast', 110, 282);
    } else if (id === 'wheels') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4f0f4');
      rect(c, '#6a6e78', 18, 232, 184, 70); nib(c, '#f4f0e0', 3); for (i = 0; i < 4; i++) sline(c, 24 + i * 50, 266, 54 + i * 50, 266);
      c.fillStyle = '#c84040'; rr(c, 46, 178, 128, 36, 10); rr(c, 74, 156, 70, 30, 10);
      c.fillStyle = '#c8e4f0'; rr(c, 82, 162, 24, 18, 4); rr(c, 112, 162, 24, 18, 4);
      wheel(c, 76, 216, 16, 0.4); wheel(c, 146, 216, 16, 0.4);
      tag(c, 'wheels on a road', 110, 282);
    } else if (id === 'bowling') {
      backdrop(c, 18, 54, 184, 248, '#e8d4b0', '#c8a878');
      c.fillStyle = '#d8b07a'; c.beginPath(); c.moveTo(80, 54); c.lineTo(140, 54); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      for (i = 0; i < 4; i++) { c.fillStyle = '#fbf8f0'; ell(c, 92 + i * 12, 86, 4, 10); c.fillStyle = '#c84040'; c.fillRect(89 + i * 12, 82, 6, 2); }
      c.fillStyle = '#3a4aa8'; circ(c, 110, 226, 26);
      c.fillStyle = '#20286a'; circ(c, 102, 216, 3.4); circ(c, 112, 214, 3.4); circ(c, 108, 226, 3.4);
      tag(c, 'down the lane', 110, 282);
    } else if (id === 'toycar') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc8', '#d8c8b0');
      rect(c, '#b8905a', 18, 222, 184, 80);
      c.fillStyle = '#3a9a5a'; rr(c, 84, 192, 76, 22, 7); rr(c, 100, 178, 40, 18, 6);
      wheel(c, 100, 216, 9, 1); wheel(c, 146, 216, 9, 1);
      arrow(c, 34, 200, 74, 200, '#c8402a', 4);
      tag(c, 'a little push', 110, 282);
    } else if (id === 'swimmer') {
      backdrop(c, 18, 54, 184, 248, '#7ac0e8', '#3a8ac8');
      c.fillStyle = '#f0c8a0'; circ(c, 140, 168, 10);
      nib(c, '#e84a7a', 10); sline(c, 130, 172, 70, 180);
      nib(c, '#f0c8a0', 5); sline(c, 146, 168, 180, 150); sline(c, 70, 180, 40, 190); sline(c, 70, 180, 42, 172);
      nib(c, 'rgba(255,255,255,0.75)', 2.4); for (i = 0; i < 4; i++) { var wy = 120 + i * 30; c.beginPath(); for (var j = 0; j <= 20; j++) c.lineTo(26 + j * 8.6, wy + Math.sin(j * 0.9 + i) * 3); c.stroke(); }
      tag(c, 'water pushes back', 110, 282);
    } else if (id === 'skydiver') {
      backdrop(c, 18, 54, 184, 248, '#7ab8e8', '#d8ecf4');
      c.fillStyle = '#e8784a'; c.beginPath(); c.arc(110, 120, 56, Math.PI, 0); c.closePath(); c.fill();
      c.fillStyle = '#f4d04a'; c.beginPath(); c.moveTo(110, 64); c.lineTo(80, 120); c.lineTo(140, 120); c.closePath(); c.fill();
      nib(c, '#5a5a60', 1.4); sline(c, 56, 120, 104, 180); sline(c, 164, 120, 116, 180); sline(c, 88, 120, 108, 178); sline(c, 132, 120, 112, 178);
      person(c, 110, 200, 1.4);
      for (i = 0; i < 3; i++) arrow(c, 60 + i * 50, 258, 60 + i * 50, 226, '#ffffff', 3);
      tag(c, 'the air pushes up', 110, 282);
    } else if (id === 'submarine') {
      backdrop(c, 18, 54, 184, 248, '#3a7ab8', '#1a3a6a');
      sub(c, 120, 170, 1.6);
      nib(c, 'rgba(200,230,255,0.6)', 2); for (i = 0; i < 4; i++) sline(c, 24, 130 + i * 26, 50, 130 + i * 26);
      c.fillStyle = 'rgba(220,240,255,0.7)'; circ(c, 186, 124, 3); circ(c, 176, 112, 2);
      tag(c, 'deep under the sea', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2c3238';
  var IX = { sta: 238, sli: 284, rol: 330, flu: 376 }, IY = 86;
  var WX = { sta: 222, sli: 310, rol: 222, flu: 310 }, WY = { sta: 140, sli: 140, rol: 206, flu: 206 }, WW = 84, WH = 62;
  /* how far the puck has slid t seconds after it set off: it starts fast
     and slows evenly to a stop after 2.2 seconds (it sets off again every
     3 seconds) */
  function slide(t) { var T = 2.2, f = clamp(t, 0, T) / T; return 46 * (2 * f - f * f); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0, i;
    if (k === 'sta') {
      /* the push grows and shrinks, and the chest never moves */
      backdrop(c, x, y, WW, WH, '#e8dcc8', '#d8c8b0');
      rect(c, '#b8905a', x, y + 50, WW, 12);
      drawers(c, x + 40, y + 18, 30, 32);
      var push = lit ? 0.6 + 0.4 * Math.sin(tt * 3) : 0.8;
      arrow(c, x + 8, y + 34, x + 8 + 22 * push, y + 34, '#c8402a', 3);
    } else if (k === 'sli') {
      /* a puck slides across the ice and slows to a stop, again and again */
      backdrop(c, x, y, WW, WH, '#e8f4fa', '#c8e4f0');
      var px = x + 12 + (lit ? slide(tt % 3) : 30);
      c.fillStyle = '#20242a'; ell(c, px, y + 42, 9, 3.5); rect(c, '#20242a', px - 9, y + 38, 18, 4); ell(c, px, y + 38, 9, 3.5);
      nib(c, 'rgba(60,90,120,0.35)', 1.4); sline(c, x + 6, y + 47, px - 10, y + 47);
    } else if (k === 'rol') {
      /* a wheel rolls along, turning as it goes */
      backdrop(c, x, y, WW, WH, '#a8d0ec', '#e4f0f4');
      rect(c, '#6a6e78', x, y + 50, WW, 12);
      var d = lit ? 14 + (tt * 20) % 56 : 40, r = 12;
      wheel(c, x + d, y + 50 - r, r, d / r);
    } else {
      /* a submarine pushes through the water, which streams past it */
      backdrop(c, x, y, WW, WH, '#3a7ab8', '#1a3a6a');
      nib(c, 'rgba(200,230,255,0.6)', 1.4);
      for (i = 0; i < 5; i++) { var sx = x + WW - ((tt * 40 + i * 37) % (WW + 20)), sy = y + 12 + (i * 11) % 40; sline(c, sx, sy, sx + 12, sy); }
      sub(c, x + 44, y + 34 + (lit ? Math.sin(tt * 1.5) : 0), 0.6);
    }
    c.restore();
  }
  var SAY = { sta: 'stuck in place', sli: 'a slow slide', rol: 'round and round', flu: 'pushing through' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-frictionkinds', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f6f0e0'; circ(c, x, y, 15);
    c.fillStyle = INK; nib(c, INK, 2.4); c.lineCap = 'round';
    if (k === 'sta') { c.fillRect(x - 6, y - 7, 12, 12); sline(c, x - 10, y + 7, x + 10, y + 7); sline(c, x - 9, y - 9, x - 9, y + 5); }
    else if (k === 'sli') { c.fillRect(x - 3, y - 6, 12, 8); sline(c, x - 11, y + 6, x + 11, y + 6); sline(c, x - 11, y - 4, x - 6, y - 4); sline(c, x - 11, y, x - 6, y); }
    else if (k === 'rol') { nib(c, INK, 2.2); c.beginPath(); c.arc(x, y - 1, 8, 0, TAU); c.stroke(); sline(c, x - 5, y - 1, x + 5, y - 1); sline(c, x, y - 6, x, y + 4); sline(c, x - 11, y + 9, x + 11, y + 9); }
    else { for (var j = 0; j < 3; j++) { c.beginPath(); for (var i = 0; i <= 10; i++) c.lineTo(x - 10 + i * 2, y - 6 + j * 6 + Math.sin(i * 1.1) * 1.8); c.stroke(); } }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which friction is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FrictionKinds = GG.dr.kit('frictionkinds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.slide = slide;
  GG.pickTable(SET, {
    key: 'frictionkinds', pre: 'qq', per: PER_DAY, order: order, qs: QS, facts: GG.FRICTIONKINDS_FACTS, next: 'nextCard',
    intro: 'Here are four kinds of friction, the force that pushes back when things rub or move.',
    q: 'Which friction is it?',
    run: 'Off to find out\u2026', more: 'And a question about friction:',
    at: 'the friction board'
  });
  GG.tableBase(SET, { label: ['FRICTION', 'friction board'], prompt: ['Tap to look at four kinds of friction', 'Tap to look at today\u2019s friction cards'], spot: [295, 1180, -300, 14, true, 2], key: 'frictionkinds', pre: 'qq', hint: 'Near here there is a friction board. Is each card about static, sliding, rolling or fluid friction?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold wheel on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2c3238'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath(); c.arc(0, -35, 9, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.moveTo(-6, -35); c.lineTo(6, -35); c.moveTo(0, -41); c.lineTo(0, -29); c.moveTo(-14, -23); c.lineTo(14, -23); c.stroke();
    }], draw: ['qq-stage', GG.dr.scene(SET, 'screen-frictionkinds', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
