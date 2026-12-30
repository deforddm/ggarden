/* Guin's Garden - v1.446: Alkaline, button cell, lithium-ion or lead-acid?

   A board of four kinds of battery: the alkaline battery, the button
   cell, the lithium-ion battery and the lead-acid battery. Each day three
   cards come up, each about one of them, and she says which it is about.
   On the board on the right, the card's one does what it is used for in
   its little window: an alkaline battery slides into a torch and the
   torch lights up; a button cell drops into the back of a watch and its
   hand moves round; a phone on charge fills its lithium-ion battery up
   again; or a lead-acid battery starts a little car, whose lights come on
   as it drives off.

   Sources (Wikipedia, Alkaline battery, Button cell, Lithium-ion battery
   and Lead-acid battery):
   - the alkaline battery: a primary battery with an alkaline electrolyte,
     usually potassium hydroxide; its negative electrode is zinc and its
     positive electrode is manganese dioxide; the modern dry version was
     invented by the Canadian engineer Lewis Urry in the 1950s; a fresh
     cell's nominal voltage is 1.5 V; some are designed to be recharged a
     few times; sizes include AAA, AA, C, sub-C and D;
   - the button cell: "A button cell, watch battery, or coin battery is a
     small battery made of a single electrochemical cell", shaped as a
     squat cylinder typically 5 to 25 mm in diameter and 1 to 6 mm high;
     used in wrist watches and pocket calculators, and miniature zinc-air
     ones in hearing aids; in its code the first letter gives the
     chemistry (C, lithium), the second, R, a round form; the first one or
     two digits are the diameter in whole millimetres and the last two the
     height in tenths of a millimetre: a CR2032 is 20 mm across and 3.2 mm
     high;
   - the lithium-ion battery: a rechargeable battery; lithium ions carry
     the current from the negative to the positive electrode as it
     discharges, and move back as it charges; nominal voltage 3.6 or 3.7 V;
     Li-ion batteries enabled portable electronics, laptops, mobile phones
     and electric cars; Goodenough, Whittingham and Yoshino were awarded
     the 2019 Nobel Prize in Chemistry "for the development of lithium-ion
     batteries"; in 1991, using Yoshino's design, Sony began producing and
     selling the world's first rechargeable lithium-ion batteries;
   - the lead-acid battery: first invented in 1859 by a French physicist,
     it was the first type of rechargeable battery ever created; it gives
     the high current that starter motors need; it is used in emergency
     lighting in case of power failure; its energy is stored between lead
     on one side and lead dioxide on the other; nominal 2.1 V a cell; in
     the United States 99% of battery lead was recycled between 2017 and
     2021, up from 76% in 1970.
   (Volta's pile is on the electricity people board, the volt and a 1.5 V
   AA battery on the units of electricity board and plugs or batteries on
   the gadget shelf; no board has these four kinds, so this board keeps to
   them, and leaves the AA battery's 1.5 volts to the units board.)

   Other files: index.html (#screen-batteries), css/style.css (#yb-stage),
   src/data/changelog.js and the notebook's topic list (Electricity, with
   batteries). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(52,72,90,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11235;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'alk', name: 'Alkaline', short: 'Alkaline', secret: 'AA, AAA, C or D' },
    { id: 'btn', name: 'Button cell', short: 'Button cell', secret: 'Small, flat and round' },
    { id: 'lio', name: 'Lithium-ion', short: 'Lithium-ion', secret: 'In phones and laptops' },
    { id: 'lea', name: 'Lead-acid', short: 'Lead-acid', secret: 'Starts a car' }
  ];
  var CARDS = [
    { id: 'alkname', k: 'alk', name: 'Named for an alkali', ask: 'Its name comes from what is inside it: an alkali, usually potassium hydroxide.',
      says: 'Alkaline! It comes in sizes such as AAA, AA, C and D.' },
    { id: 'zincmn', k: 'alk', name: 'Zinc and manganese', ask: 'Inside it, the negative side is zinc and the positive side is manganese dioxide.',
      says: 'Alkaline! It lasts longer on the shelf than a zinc-carbon battery.' },
    { id: 'urry50', k: 'alk', name: 'Lewis Urry, 1950s', ask: 'The Canadian engineer Lewis Urry invented the modern kind in the 1950s.',
      says: 'Alkaline! It is made to be used up and replaced, though some can be recharged a few times.' },
    { id: 'squat', k: 'btn', name: 'A squat cylinder', ask: 'It is shaped like a squat cylinder, usually 5 to 25 mm across and only 1 to 6 mm high.',
      says: 'Button cell! It is also called a watch battery or a coin battery.' },
    { id: 'watchcell', k: 'btn', name: 'In a wristwatch', ask: 'This small, flat battery keeps wristwatches and pocket calculators going.',
      says: 'Button cell! Tiny zinc-air ones are used in hearing aids.' },
    { id: 'cr2032', k: 'btn', name: 'What CR2032 means', ask: 'On one marked CR2032, the 20 means it is 20 mm across and the 32 means it is 3.2 mm high.',
      says: 'Button cell! The C means lithium, and the R means round.' },
    { id: 'nobel19', k: 'lio', name: 'Nobel Prize, 2019', ask: 'Goodenough, Whittingham and Yoshino won the 2019 Nobel Prize in Chemistry for it.',
      says: 'Lithium-ion! It made phones, laptops and electric cars possible.' },
    { id: 'sale1991', k: 'lio', name: 'On sale from 1991', ask: 'In 1991, using Yoshino\u2019s design, Sony began selling the first rechargeable ones in the world.',
      says: 'Lithium-ion! It can be charged up again and again.' },
    { id: 'tofro', k: 'lio', name: 'Ions to and fro', ask: 'Inside it, lithium ions move from its negative side to its positive side as it is used, and back again as it charges.',
      says: 'Lithium-ion! It usually gives 3.6 or 3.7 volts.' },
    { id: 'first1859', k: 'lea', name: 'First to recharge', ask: 'Invented in 1859 by a French physicist, it was the first kind of rechargeable battery ever made.',
      says: 'Lead-acid! It keeps its energy between lead on one side and lead dioxide on the other.' },
    { id: 'starter', k: 'lea', name: 'Starts the engine', ask: 'It gives the big burst of current that a car\u2019s starter motor needs.',
      says: 'Lead-acid! Each of its cells gives about 2.1 volts.' },
    { id: 'leadrec', k: 'lea', name: 'Its lead recycled', ask: 'In the United States, 99% of the lead in these batteries was recycled between 2017 and 2021.',
      says: 'Lead-acid! It also keeps emergency lights on when the power goes off.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'alkaliq', q: 'What gives the alkaline battery its name?',
      opts: ['The alkali inside it', 'The town it was first made in', 'The shape of its case'], right: 0,
      why: 'An alkaline battery gets its name from the alkali inside it, usually potassium hydroxide.' },
    { id: 'urryq', q: 'Who invented the modern alkaline battery, in the 1950s?',
      opts: ['Lewis Urry', 'Isaac Newton', 'Leonardo da Vinci'], right: 0,
      why: 'The Canadian engineer Lewis Urry invented the modern alkaline battery in the 1950s.' },
    { id: 'btnsizeq', q: 'About how wide is a button cell, usually?',
      opts: ['5 to 25 mm across', '1 to 2 metres across', 'About 30 cm across'], right: 0,
      why: 'A button cell is a squat cylinder, usually 5 to 25 mm across and 1 to 6 mm high.' },
    { id: 'cr2032q', q: 'On a CR2032 button cell, what does the 20 tell you?',
      opts: ['It is 20 mm across', 'It lasts 20 days', 'It weighs 20 kg'], right: 0,
      why: 'The first digits give its width: a CR2032 is 20 mm across and 3.2 mm high.' },
    { id: 'nobelq', q: 'What did three scientists win the 2019 Nobel Prize in Chemistry for?',
      opts: ['The lithium-ion battery', 'The light bulb', 'The first telescope'], right: 0,
      why: 'Goodenough, Whittingham and Yoshino won the 2019 Nobel Prize in Chemistry for the lithium-ion battery.' },
    { id: 'sonyq', q: 'In which year were rechargeable lithium-ion batteries first sold?',
      opts: ['1991', '1891', '1791'], right: 0,
      why: 'In 1991, using Yoshino\u2019s design, Sony began selling the first rechargeable lithium-ion batteries.' },
    { id: 'leadyearq', q: 'Invented in 1859, the lead-acid battery was the first of what?',
      opts: ['Rechargeable battery', 'Battery of any kind', 'Electric light'], right: 0,
      why: 'The lead-acid battery was the first kind of rechargeable battery ever made.' },
    { id: 'leadrecq', q: 'In the United States, how much of the lead in batteries was recycled from 2017 to 2021?',
      opts: ['99%', '9%', 'None of it'], right: 0,
      why: 'In the United States, 99% of the lead in batteries was recycled between 2017 and 2021, up from 76% in 1970.' }
  ];
  GG.BATTERIES_FACTS = [
    'Alkaline, button cell, lithium-ion and lead-acid are four kinds of battery.',
    'An alkaline battery gets its name from the alkali inside it, usually potassium hydroxide.',
    'In an alkaline battery, the negative side is zinc and the positive side is manganese dioxide.',
    'The Canadian engineer Lewis Urry invented the modern alkaline battery in the 1950s, and it comes in sizes such as AAA, AA, C and D.',
    'A button cell, also called a watch battery or a coin battery, is shaped like a squat cylinder, usually 5 to 25 mm across and 1 to 6 mm high.',
    'Button cells keep wristwatches and pocket calculators going, and tiny zinc-air ones are used in hearing aids.',
    'On a button cell marked CR2032, the C means lithium, the R means round, and it is 20 mm across and 3.2 mm high.',
    'A lithium-ion battery is rechargeable, and lithium-ion batteries made phones, laptops and electric cars possible.',
    'In a lithium-ion battery, lithium ions move from the negative side to the positive side as it is used, and back again as it charges.',
    'Goodenough, Whittingham and Yoshino won the 2019 Nobel Prize in Chemistry for the lithium-ion battery, and Sony began selling the first ones in 1991.',
    'The lead-acid battery, invented in 1859 by a French physicist, was the first kind of rechargeable battery, and it gives the big burst of current a car\u2019s starter motor needs.',
    'In the United States, 99% of the lead in batteries was recycled between 2017 and 2021, up from 76% in 1970.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var WALL0 = '#e4eef5', WALL1 = '#cfdde8', TABLE = '#c89a64', TABLED = '#a97c4a', DUSK0 = '#1e2a44', DUSK1 = '#33456a',
    SKY0 = '#86c0ea', SKY1 = '#d6ecf8', ROAD = '#6b7078', ROADL = '#e9e2c8', GRASS = '#79b25e', STEEL = '#c9ced4', STEELD = '#8f969e',
    BEAM = 'rgba(255,240,170,0.55)', LAMP = '#fff2a8', GREEN = '#5fc46a', CHARGE = '#4fb0e6';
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
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  /* a little steady wobble, the same each time, from a number */
  function jit(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* a rounded rectangle path */
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  /* a plus and a minus, drawn with lines, s across */
  function plus(c, x, y, s, col) { nib(c, col || INK, Math.max(1, s * 0.22)); c.beginPath(); c.moveTo(x - s / 2, y); c.lineTo(x + s / 2, y); c.moveTo(x, y - s / 2); c.lineTo(x, y + s / 2); c.stroke(); }
  function minus(c, x, y, s, col) { nib(c, col || INK, Math.max(1, s * 0.22)); c.beginPath(); c.moveTo(x - s / 2, y); c.lineTo(x + s / 2, y); c.stroke(); }
  /* a wall and a table top below y */
  function room(c, y) {
    backdrop(c, 18, 54, 184, y - 54, WALL0, WALL1);
    c.fillStyle = TABLE; c.fillRect(18, y, 184, 302 - y); c.fillStyle = TABLED; c.fillRect(18, y, 184, 4);
  }
  /* an AA-style alkaline battery, its middle at (x, y), standing up and
     turned by a; s sizes it (s = 1 is 14 across and 50 tall). Its flat top
     has a little nub, its plus end */
  function aa(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(s, s);
    var g = c.createLinearGradient(-7, 0, 7, 0);
    g.addColorStop(0, '#5a6068'); g.addColorStop(0.35, '#2f3338'); g.addColorStop(1, '#1e2125');
    c.fillStyle = STEEL; c.fillRect(-2.6, -28, 5.2, 4);
    rr(c, -7, -25, 14, 50, 2.2); c.fillStyle = g; c.fill();
    var h = c.createLinearGradient(-7, 0, 7, 0);
    h.addColorStop(0, '#f2c25c'); h.addColorStop(0.4, '#d99a2e'); h.addColorStop(1, '#a8701c');
    c.fillStyle = h; c.fillRect(-7, -23, 14, 14);
    plus(c, 0, -16, 6, '#2e2a24');
    c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(-5, -8, 2, 30);
    c.fillStyle = STEELD; c.fillRect(-6, 23.5, 12, 1.5);
    c.restore();
  }
  /* a button cell lying flat, seen from a little above: its middle at
     (x, y), r across its face, th thick; t how much of its face shows (0
     edge on, 1 face on); sign draws a plus on its face */
  function coin(c, x, y, r, th, t, sign) {
    var ry = r * t;
    c.fillStyle = '#7d848c'; c.fillRect(x - r, y, r * 2, th); ell(c, x, y + th, r, ry);
    var g = c.createLinearGradient(x - r, 0, x + r, 0);
    g.addColorStop(0, '#9aa1a9'); g.addColorStop(0.5, '#c3c9cf'); g.addColorStop(1, '#868d95');
    c.fillStyle = g; c.fillRect(x - r, y, r * 2, th);
    var f = c.createLinearGradient(x - r, y - ry, x + r, y + ry);
    f.addColorStop(0, '#f0f3f6'); f.addColorStop(0.55, '#cdd3d9'); f.addColorStop(1, '#a9b0b8');
    c.fillStyle = f; ell(c, x, y, r, ry);
    nib(c, 'rgba(255,255,255,0.75)', Math.max(1, r * 0.06)); c.beginPath(); c.ellipse(x - r * 0.15, y - ry * 0.1, r * 0.62, ry * 0.62, 0, Math.PI * 1.05, Math.PI * 1.45); c.stroke();
    if (sign) { c.save(); c.translate(x + r * 0.3, y + ry * 0.2); c.scale(1, Math.max(0.3, t)); plus(c, 0, 0, r * 0.32, '#6c737b'); c.restore(); }
  }
  /* a flat, rectangular lithium-ion battery, as in a phone: its middle at
     (x, y), w by h, with two little metal tabs at its top */
  function pack(c, x, y, w, h) {
    c.fillStyle = STEEL; c.fillRect(x - w * 0.28, y - h / 2 - 3, w * 0.12, 4); c.fillRect(x + w * 0.16, y - h / 2 - 3, w * 0.12, 4);
    rr(c, x - w / 2, y - h / 2, w, h, 3); c.fillStyle = '#3f74b0'; c.fill();
    c.fillStyle = '#2e5a8c'; c.fillRect(x - w / 2, y + h * 0.22, w, h * 0.12);
    c.fillStyle = 'rgba(255,255,255,0.9)'; c.fillRect(x - w * 0.36, y - h * 0.26, w * 0.72, h * 0.3);
    c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(x - w / 2 + 2, y - h / 2 + 2, 2, h - 4);
  }
  /* a car battery: a box, its bottom middle at (x, y), s sizes it (s = 1
     is 60 across and 40 tall), with a red plus post and a black minus post
     on its lid */
  function carbat(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#c94a3c'; c.fillRect(-23, -48, 9, 8); c.fillStyle = '#e06a58'; ell(c, -18.5, -48, 4.5, 1.8);
    c.fillStyle = '#26292e'; c.fillRect(14, -48, 9, 8); c.fillStyle = '#4a4f56'; ell(c, 18.5, -48, 4.5, 1.8);
    var g = c.createLinearGradient(-30, 0, 30, 0);
    g.addColorStop(0, '#454b53'); g.addColorStop(0.5, '#34393f'); g.addColorStop(1, '#25292e');
    c.fillStyle = '#4e545c'; c.fillRect(-30, -42, 60, 6);
    c.fillStyle = g; c.fillRect(-29, -36, 58, 36);
    c.fillStyle = '#5a9fd6'; c.fillRect(-29, -26, 58, 8);
    plus(c, -18.5, -31, 5, '#f2f2f2'); minus(c, 18.5, -31, 5, '#f2f2f2');
    c.restore();
  }
  /* a torch lying on its side, its tail at (x, y), pointing right, s
     sizes it; on (0 to 1) how brightly it shines */
  function torch(c, x, y, s, on, beamLen) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (on > 0) {
      c.globalAlpha *= on;
      var g = c.createLinearGradient(44, 0, 44 + (beamLen || 60), 0);
      g.addColorStop(0, 'rgba(255,242,168,0.75)'); g.addColorStop(1, 'rgba(255,242,168,0)');
      c.fillStyle = g; c.beginPath(); c.moveTo(44, -7); c.lineTo(44 + (beamLen || 60), -18); c.lineTo(44 + (beamLen || 60), 18); c.lineTo(44, 7); c.closePath(); c.fill();
      c.globalAlpha /= on;
    }
    var b = c.createLinearGradient(0, -6, 0, 6);
    b.addColorStop(0, '#e86c5a'); b.addColorStop(0.45, '#c94a3c'); b.addColorStop(1, '#8e2f26');
    rr(c, 0, -6, 32, 12, 2); c.fillStyle = b; c.fill();
    c.fillStyle = '#8e2f26'; c.beginPath(); c.moveTo(30, -6); c.lineTo(38, -8); c.lineTo(38, 8); c.lineTo(30, 6); c.closePath(); c.fill();
    c.fillStyle = '#b03c30'; c.fillRect(38, -8, 6, 16);
    c.fillStyle = on > 0 ? LAMP : '#dfe6ea'; c.fillRect(43, -7, 2, 14);
    c.fillStyle = '#3a3e44'; c.fillRect(12, -8, 7, 3);
    c.restore();
  }
  /* a wristwatch, its face's middle at (x, y), r across; ang the minute
     hand's turn */
  function watch(c, x, y, r, ang) {
    c.fillStyle = '#5c7a9a'; c.fillRect(x - r * 0.55, y - r * 2.1, r * 1.1, r * 4.2);
    c.fillStyle = '#4a6886'; c.fillRect(x - r * 0.55, y - r * 2.1, r * 1.1, r * 0.25); c.fillRect(x - r * 0.55, y + r * 1.85, r * 1.1, r * 0.25);
    c.fillStyle = '#b7bec6'; circ(c, x, y, r * 1.08);
    c.fillStyle = '#fbfbf8'; circ(c, x, y, r * 0.92);
    c.fillStyle = '#b7bec6'; c.fillRect(x + r * 1.02, y - r * 0.14, r * 0.2, r * 0.28);
    nib(c, '#6a7078', Math.max(1, r * 0.08));
    for (var i = 0; i < 12; i++) {
      var q = i * TAU / 12, L = i % 3 === 0 ? 0.2 : 0.1;
      c.beginPath(); c.moveTo(x + Math.sin(q) * r * 0.8, y - Math.cos(q) * r * 0.8); c.lineTo(x + Math.sin(q) * r * (0.8 - L), y - Math.cos(q) * r * (0.8 - L)); c.stroke();
    }
    nib(c, INK, Math.max(1.2, r * 0.12)); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(-0.9) * r * 0.4, y - Math.cos(-0.9) * r * 0.4); c.stroke();
    nib(c, INK, Math.max(1, r * 0.08)); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ang || 0) * r * 0.66, y - Math.cos(ang || 0) * r * 0.66); c.stroke();
    c.fillStyle = INK; circ(c, x, y, Math.max(1, r * 0.08));
  }
  /* a pocket calculator, its middle at (x, y), s sizes it */
  function calc(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    rr(c, -16, -24, 32, 48, 4); c.fillStyle = '#4b5a6a'; c.fill();
    c.fillStyle = '#c8d8b8'; c.fillRect(-12, -20, 24, 10);
    for (var j = 0; j < 4; j++) for (var i = 0; i < 3; i++) { c.fillStyle = j === 3 && i === 2 ? '#e8a04a' : '#e9edf1'; rr(c, -11.5 + i * 8.5, -5 + j * 7, 6, 5, 1.2); c.fill(); }
    c.restore();
  }
  /* a phone, its middle at (x, y), s sizes it, its screen showing how full
     its battery is (lvl, 0 to 1); with a cable going down from it when cable */
  function phone(c, x, y, s, lvl, cable) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (cable) { nib(c, '#f4f6f8', 2.4); c.beginPath(); c.moveTo(0, 26); c.quadraticCurveTo(0, 36, 10, 40); c.lineTo(40, 40); c.stroke(); }
    rr(c, -15, -27, 30, 54, 5); c.fillStyle = '#2b2f36'; c.fill();
    var g = c.createLinearGradient(0, -23, 0, 21);
    g.addColorStop(0, '#bfe2f6'); g.addColorStop(1, '#8cc4e8');
    c.fillStyle = g; c.fillRect(-12, -22, 24, 42);
    nib(c, '#2b3a48', 1.6); c.strokeRect(-9, -8, 16, 11); c.fillStyle = '#2b3a48'; c.fillRect(7, -4.5, 2.4, 3.5);
    var L = clamp(lvl, 0, 1);
    c.fillStyle = L < 0.25 ? '#e8a04a' : GREEN; c.fillRect(-7.6, -6.6, 13.2 * L, 8.2);
    c.restore();
  }
  /* a laptop, the middle of its hinge at (x, y), s sizes it */
  function laptop(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#3a3f46'; rr(c, -24, -32, 48, 32, 3); c.fill();
    c.fillStyle = '#9fcdec'; c.fillRect(-21, -29, 42, 26);
    c.fillStyle = '#b7bec6'; c.beginPath(); c.moveTo(-28, 0); c.lineTo(28, 0); c.lineTo(31, 5); c.lineTo(-31, 5); c.closePath(); c.fill();
    c.restore();
  }
  /* a little car seen from the side, facing right: its bottom middle at
     (x, y), s sizes it; lights (0 to 1) how brightly its headlight
     shines; spin how far its wheels have turned; peek shows the battery
     under its bonnet */
  function car(c, x, y, s, lights, spin, peek) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (lights > 0) {
      c.globalAlpha *= lights;
      var g = c.createLinearGradient(30, 0, 70, 0);
      g.addColorStop(0, 'rgba(255,242,168,0.7)'); g.addColorStop(1, 'rgba(255,242,168,0)');
      c.fillStyle = g; c.beginPath(); c.moveTo(30, -15); c.lineTo(70, -22); c.lineTo(70, -2); c.lineTo(30, -11); c.closePath(); c.fill();
      c.globalAlpha /= lights;
    }
    c.fillStyle = '#4f8fd0'; c.beginPath();
    c.moveTo(-30, -8); c.lineTo(-30, -18); c.quadraticCurveTo(-29, -21, -25, -21); c.lineTo(-16, -21); c.lineTo(-8, -32);
    c.lineTo(10, -32); c.lineTo(18, -21); c.lineTo(28, -20); c.quadraticCurveTo(32, -19, 32, -14); c.lineTo(32, -8); c.closePath(); c.fill();
    c.fillStyle = '#3a72ac'; c.fillRect(-30, -10, 62, 3);
    c.fillStyle = '#cfe6f6'; c.beginPath(); c.moveTo(-13, -21); c.lineTo(-7, -29); c.lineTo(0, -29); c.lineTo(0, -21); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(3, -21); c.lineTo(3, -29); c.lineTo(9, -29); c.lineTo(15, -21); c.closePath(); c.fill();
    if (peek) { c.fillStyle = 'rgba(230,238,244,0.9)'; c.fillRect(18, -19, 11, 9); carbat(c, 23.5, -10.5, 0.14); }
    c.fillStyle = lights > 0.5 ? LAMP : '#e9e2c8'; c.fillRect(29.5, -16, 2.5, 4);
    c.fillStyle = '#c94a3c'; c.fillRect(-30, -17, 2, 4);
    [-18, 19].forEach(function (wx) {
      c.fillStyle = '#26292e'; circ(c, wx, -6, 7);
      c.fillStyle = '#b7bec6'; circ(c, wx, -6, 3.2);
      nib(c, '#6a7078', 1.1); c.beginPath();
      for (var i = 0; i < 3; i++) { var q = (spin || 0) + i * TAU / 3; c.moveTo(wx, -6); c.lineTo(wx + Math.cos(q) * 3.2, -6 + Math.sin(q) * 3.2); }
      c.stroke();
    });
    c.restore();
  }
  /* a gold medal on a ribbon, its middle at (x, y), r across */
  function medal(c, x, y, r) {
    c.fillStyle = '#3f6fb0'; c.beginPath(); c.moveTo(x - r * 0.9, y - r * 2.6); c.lineTo(x - r * 0.2, y - r * 2.6); c.lineTo(x + r * 0.35, y - r * 0.6); c.lineTo(x - r * 0.25, y - r * 0.6); c.closePath(); c.fill();
    c.fillStyle = '#5a8ad0'; c.beginPath(); c.moveTo(x + r * 0.9, y - r * 2.6); c.lineTo(x + r * 0.2, y - r * 2.6); c.lineTo(x - r * 0.35, y - r * 0.6); c.lineTo(x + r * 0.25, y - r * 0.6); c.closePath(); c.fill();
    var g = c.createLinearGradient(x - r, y - r, x + r, y + r);
    g.addColorStop(0, '#ffe58a'); g.addColorStop(0.5, '#e8b83a'); g.addColorStop(1, '#b8861e');
    c.fillStyle = g; circ(c, x, y, r);
    nib(c, 'rgba(255,255,255,0.6)', Math.max(1, r * 0.08)); c.beginPath(); c.arc(x, y, r * 0.75, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
  }
  /* a jot of light, for the lithium ions */
  function ion(c, x, y, r, a) {
    var A = a == null ? 1 : a, g = c.createRadialGradient(x, y, 0, x, y, r * 1.6);
    g.addColorStop(0, 'rgba(220,242,255,' + A + ')'); g.addColorStop(0.55, 'rgba(170,220,255,' + (0.85 * A) + ')'); g.addColorStop(1, 'rgba(120,200,255,0)');
    c.fillStyle = g; circ(c, x, y, r * 1.6);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function road(c, y) {
    backdrop(c, 18, 54, 184, y - 54, SKY0, SKY1);
    c.fillStyle = GRASS; c.fillRect(18, y - 10, 184, 10);
    c.fillStyle = ROAD; c.fillRect(18, y, 184, 302 - y);
    c.fillStyle = ROADL; for (var i = 0; i < 4; i++) c.fillRect(26 + i * 48, y + 18, 26, 4);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'alkname') {
      room(c, 232);
      aa(c, 82, 196, 1.9, 0); aa(c, 136, 200, 1.6, 0.12);
      box(c, 'an alkali inside', 110, 92, 160);
      tag(c, 'named for an alkali', 110, 282);
    } else if (id === 'zincmn') {
      room(c, 236);
      /* a battery cut open along its length: its case, then the dark
         manganese dioxide, a thin pale layer, and the grey zinc down the middle */
      c.save(); c.translate(110, 160);
      c.fillStyle = STEEL; c.fillRect(-82, -6, 8, 12);
      rr(c, -74, -30, 156, 60, 6); c.fillStyle = '#2f3338'; c.fill();
      c.fillStyle = '#d99a2e'; c.fillRect(-74, -30, 30, 60);
      c.fillStyle = '#1c1d20'; c.fillRect(-66, -24, 142, 48);
      c.fillStyle = '#efe6cc'; c.fillRect(-62, -13, 136, 26);
      c.fillStyle = '#a7b0b8'; c.fillRect(-60, -11, 132, 22);
      c.fillStyle = '#c3cad1'; for (var i = 0; i < 14; i++) circ(c, -54 + jit(i * 2.3) * 120, -7 + jit(i * 5.1) * 14, 1.6);
      c.restore();
      words(c, 'zinc', 110, 160, 15, INK);
      box(c, 'manganese dioxide', 110, 100, 182);
      tag(c, 'zinc and manganese', 110, 282);
    } else if (id === 'urry50') {
      backdrop(c, 18, 54, 184, 248, DUSK0, DUSK1);
      c.fillStyle = '#5a4a3a'; c.fillRect(18, 236, 184, 66);
      torch(c, 34, 200, 1.4, 1, 70);
      aa(c, 62, 250, 1, Math.PI / 2); aa(c, 150, 250, 1, Math.PI / 2 + 0.1);
      box(c, 'the 1950s', 110, 96, 120);
      tag(c, 'Lewis Urry, 1950s', 110, 282);
    } else if (id === 'squat') {
      room(c, 236);
      coin(c, 110, 166, 58, 14, 0.42, true);
      nib(c, INK, 2); c.beginPath(); c.moveTo(52, 218); c.lineTo(168, 218); c.moveTo(52, 210); c.lineTo(52, 226); c.moveTo(168, 210); c.lineTo(168, 226); c.stroke();
      box(c, '5 to 25 mm across', 110, 92, 176);
      tag(c, 'a squat cylinder', 110, 282);
    } else if (id === 'watchcell') {
      room(c, 236);
      watch(c, 70, 150, 28, 2.1);
      calc(c, 152, 176, 1.5);
      coin(c, 150, 246, 16, 4, 0.45, true);
      tag(c, 'in a wristwatch', 110, 282);
    } else if (id === 'cr2032') {
      room(c, 236);
      coin(c, 110, 160, 64, 12, 0.5, false);
      c.save(); c.translate(110, 160); c.scale(1, 0.62); words(c, 'CR2032', 0, 0, 26, '#5c636b'); c.restore();
      box(c, '20 mm across', 110, 92, 140);
      tag(c, 'what CR2032 means', 110, 282);
    } else if (id === 'nobel19') {
      room(c, 240);
      medal(c, 110, 178, 34);
      box(c, '2019', 110, 80, 80);
      tag(c, 'Nobel Prize, 2019', 110, 282);
    } else if (id === 'sale1991') {
      room(c, 240);
      pack(c, 70, 206, 46, 66); pack(c, 120, 206, 46, 66); pack(c, 166, 210, 40, 58);
      box(c, 'on sale in 1991', 110, 96, 156);
      tag(c, 'on sale from 1991', 110, 282);
    } else if (id === 'tofro') {
      backdrop(c, 18, 54, 184, 248, '#203048', '#2c4060');
      /* inside a cell: the negative side on the left, the positive side on
         the right, and lithium ions crossing between them */
      c.fillStyle = '#4a4e56'; c.fillRect(34, 96, 26, 140);
      c.fillStyle = '#8fa6b8'; c.fillRect(160, 96, 26, 140);
      c.fillStyle = 'rgba(160,200,230,0.12)'; c.fillRect(60, 96, 100, 140);
      minus(c, 47, 80, 14, '#f2f4f6'); plus(c, 173, 80, 14, '#f2f4f6');
      [[76, 120], [98, 150], [118, 128], [138, 166], [88, 196], [126, 206], [108, 176], [146, 118]].forEach(function (p, i) {
        c.fillStyle = 'rgba(160,220,255,0.18)'; c.fillRect(p[0] - 14, p[1] - 1.5, 14, 3);
        ion(c, p[0], p[1], 3.6, 1);
      });
      tag(c, 'ions to and fro', 110, 282);
    } else if (id === 'first1859') {
      room(c, 240);
      carbat(c, 110, 238, 2.2);
      box(c, '1859', 110, 92, 80);
      tag(c, 'first to recharge', 110, 282);
    } else if (id === 'starter') {
      road(c, 236);
      car(c, 100, 240, 2.6, 1, 0, true);
      tag(c, 'starts the engine', 110, 282);
    } else if (id === 'leadrec') {
      room(c, 240);
      carbat(c, 110, 238, 2.2);
      box(c, '99% recycled', 110, 92, 140);
      tag(c, 'its lead recycled', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#34485a';
  var IX = { alk: 238, btn: 284, lio: 330, lea: 376 }, IY = 86;
  var WX = { alk: 222, btn: 310, lio: 222, lea: 310 }, WY = { alk: 140, btn: 140, lio: 206, lea: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* a battery sliding into a torch, then the torch lighting up: [how far
     in the battery is, 0 to 1; how brightly the torch shines, 0 to 1] */
  function lighting(f) { var u = clamp(+f || 0, 0, 1); return [ease(clamp((u - 0.1) / 0.35, 0, 1)), Math.min(clamp((u - 0.55) / 0.1, 0, 1), clamp((1 - u) / 0.08, 0, 1))]; }
  /* a button cell slipping into a watch, then its hand going round: [how
     far in the cell is, 0 to 1; how far round the hand has gone, 0 to 1] */
  function ticking(f) { var u = clamp(+f || 0, 0, 1); return [ease(clamp((u - 0.08) / 0.3, 0, 1)), clamp((u - 0.4) / 0.6, 0, 1)]; }
  /* a phone on charge, its battery filling up: how full it is, 0 to 1 */
  function charging(f) { var u = clamp(+f || 0, 0, 1); return 0.12 + 0.88 * ease(clamp(u / 0.85, 0, 1)); }
  /* a car battery starting a car, which then drives along: [how brightly
     its headlight shines, 0 to 1; how far it has gone, 0 to 1] */
  function starting(f) { var u = clamp(+f || 0, 0, 1); return [clamp((u - 0.18) / 0.1, 0, 1), ease(clamp((u - 0.35) / 0.65, 0, 1))]; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, q;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'alk') {
      q = lit ? lighting(f) : [1, 0];
      backdrop(c, x, y, WW, WH, DUSK0, DUSK1);
      c.fillStyle = '#4a3e32'; c.fillRect(x, y + 46, WW, 16);
      aa(c, x + 12 + q[0] * 30, y + 34, 0.46, Math.PI / 2);
      torch(c, x + 28, y + 34, 0.68, q[1], 40);
    } else if (k === 'btn') {
      q = lit ? ticking(f) : [1, 0];
      backdrop(c, x, y, WW, WH, WALL0, WALL1);
      coin(c, x + 78 - q[0] * 36, y + 31, 7, 2.2, 0.45, true);
      watch(c, x + 34, y + 31, 13, q[1] * TAU);
    } else if (k === 'lio') {
      q = lit ? charging(f) : 0.6;
      backdrop(c, x, y, WW, WH, WALL0, WALL1);
      c.fillStyle = TABLE; c.fillRect(x, y + 52, WW, 10);
      phone(c, x + 30, y + 30, 0.78, q, true);
      c.fillStyle = '#f4f6f8'; c.fillRect(x + 60, y + 57, 10, 5);
    } else {
      q = lit ? starting(f) : [0, 0];
      backdrop(c, x, y, WW, 40, SKY0, SKY1);
      c.fillStyle = GRASS; c.fillRect(x, y + 36, WW, 6);
      c.fillStyle = ROAD; c.fillRect(x, y + 42, WW, 20);
      c.fillStyle = ROADL; c.fillRect(x + 6 - q[1] * 12, y + 56, 14, 2); c.fillRect(x + 36 - q[1] * 12, y + 56, 14, 2); c.fillRect(x + 66 - q[1] * 12, y + 56, 14, 2);
      car(c, x + 24 + q[1] * 36, y + 50, 0.7, q[0], q[1] * 8, true);
    }
    c.restore();
  }
  var SAY = { alk: 'it lights a torch', btn: 'it powers a watch', lio: 'it charges up again', lea: 'it starts a car' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-batteries', BG, 0.6, function (e2) {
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

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    backdrop(c, x - 15, y - 15, 30, 30, WALL0, WALL1);
    if (k === 'alk') aa(c, x, y + 1, 0.46, 0.5);
    else if (k === 'btn') coin(c, x, y - 1, 10, 3, 0.5, true);
    else if (k === 'lio') pack(c, x, y + 1, 16, 22);
    else carbat(c, x, y + 8, 0.36);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which battery is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Batteries = GG.dr.kit('batteries', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.lighting = lighting; SET.ticking = ticking; SET.charging = charging; SET.starting = starting;
  GG.pickTable(SET, {
    key: 'batteries', pre: 'yb', per: PER_DAY, order: order, qs: QS, facts: GG.BATTERIES_FACTS, next: 'nextCard',
    intro: 'Alkaline, button cell, lithium-ion and lead-acid are four kinds of battery.',
    q: 'Which battery is it?',
    run: 'Off to find out\u2026', more: 'And a question about batteries:',
    at: 'the batteries board'
  });
  GG.tableBase(SET, { label: ['BATTERIES', 'batteries board'], prompt: ['Tap to look at the batteries board', 'Tap to look at today\u2019s batteries cards'], spot: [373, 1180, -300, 14, true, 2], key: 'batteries', pre: 'yb', hint: 'Near here there is a batteries board. Is each card about an alkaline battery, a button cell, a lithium-ion battery or a lead-acid battery?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a battery and a button cell on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; c.lineJoin = 'round';
      backdrop(c, -15, -47, 30, 28, WALL0, WALL1);
      aa(c, -6, -33, 0.42, 0); coin(c, 7, -30, 6, 2, 0.5, true);
    }], draw: ['yb-stage', GG.dr.scene(SET, 'screen-batteries', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
