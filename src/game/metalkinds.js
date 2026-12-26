/* Guin's Garden - v1.254: Metal, non-metal or metalloid?

   An element board: on the left of the card, a picture of an element or
   something it does, like copper drawn out into wire, a jar of gas, a
   diamond or a silicon computer chip; on the right, a dark board with
   three little signs along the top. Each day three cards come up, one at
   a time, out of twelve, and she says whether it is a metal, a non-metal
   or a metalloid. Then a gold bar is drawn out into a long wire, gold
   bubbles of gas rise, or a gold spark crawls, dimmer, across a chip.
   Every fact was checked (December 2026):
   - OpenStax, Chemistry 2e, 2.5 The Periodic Table: elements are sorted
     into metals (shiny, malleable, good conductors of heat and
     electricity), nonmetals (dull-looking, poor conductors of heat and
     electricity) and metalloids (which conduct heat and electricity
     moderately well, and have some properties of each); many elements are
     malleable (able to be deformed without breaking) and ductile (can be
     drawn into wires); copper is a metal; mercury is a metal, and a
     liquid; carbon, sulfur and iodine are nonmetals and solids, bromine a
     nonmetal and a liquid; the metalloids are boron, silicon, germanium,
     arsenic, antimony, tellurium and astatine.
   - OpenStax, Chemistry 2e, 18.3 Structure and General Properties of the
     Metalloids: silicon, germanium and others are lustrous, metallic-
     looking solids that do not conduct electricity as well as metals, so
     they are semiconductors; silicon makes up nearly one fourth of the mass
     of Earth's crust, second only to oxygen; pure silicon is needed for
     transistors, computer chips and solar cells; boric oxide is needed to
     make heat-resistant borosilicate glass.
   - OpenStax, Chemistry 2e, 18.4 Structure and General Properties of the
     Nonmetals: more than half the nonmetals are gases, one (bromine) is a
     liquid, and the rest are solids; diamond, a form of carbon, is very
     hard, colourless and clear when pure; graphite, another form of
     carbon, is soft, slippery and grey-black, and conducts electricity;
     the commonest form of sulfur is yellow; oxygen and nitrogen are gases
     made of two atoms each.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.metalkinds = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,34,48,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5475;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'metal', name: 'Metal', short: 'Metal', secret: 'Shiny, bends, conducts' },
    { id: 'non', name: 'Non-metal', short: 'Non-metal', secret: 'Many are gases' },
    { id: 'semi', name: 'Metalloid', short: 'Metalloid', secret: 'Some of each' }
  ];
  var CARDS = [
    { id: 'wire', k: 'metal', name: 'Drawn into wire', ask: 'An element that can be pulled out into long, thin wires without breaking.',
      says: 'Metal! Metals are ductile: they can be drawn out into wires, like copper wire.' },
    { id: 'bend', k: 'metal', name: 'Bends, not breaks', ask: 'You can hammer or bend it into a new shape, and it does not break.',
      says: 'Metal! Metals are malleable: they can be bent and shaped without breaking.' },
    { id: 'shiny', k: 'metal', name: 'Shiny and conducts', ask: 'A shiny element that carries heat and electricity well.',
      says: 'Metal! Metals are shiny, and good conductors of heat and electricity.' },
    { id: 'mercury', k: 'metal', name: 'A liquid one', ask: 'Mercury, which is a liquid at room temperature, yet still belongs in this group.',
      says: 'Metal! Mercury is a metal, though it is a liquid at room temperature.' },
    { id: 'gas', k: 'non', name: 'Mostly gases', ask: 'More than half of the elements in this group are gases, like oxygen and nitrogen.',
      says: 'Non-metal! More than half of the non-metals are gases, like oxygen and nitrogen.' },
    { id: 'diamond', k: 'non', name: 'A diamond', ask: 'Diamond: a very hard, clear crystal made of carbon.',
      says: 'Non-metal! Diamond is carbon, a non-metal, and it is very hard and clear when pure.' },
    { id: 'graphite', k: 'non', name: 'Soft and slippery', ask: 'Graphite: a soft, slippery, grey-black form of carbon that even carries electricity.',
      says: 'Non-metal! Graphite is carbon, a non-metal, and yet it conducts electricity.' },
    { id: 'sulfur', k: 'non', name: 'Yellow sulfur', ask: 'Sulfur, whose commonest form is a yellow solid.',
      says: 'Non-metal! Sulfur is a non-metal, and its commonest form is yellow.' },
    { id: 'chip', k: 'semi', name: 'Computer chips', ask: 'Pure silicon, which is needed to make computer chips and solar cells.',
      says: 'Metalloid! Pure silicon is needed for computer chips, transistors and solar cells.' },
    { id: 'semicon', k: 'semi', name: 'A semiconductor', ask: 'It looks like a metal, but it does not carry electricity as well as a metal does.',
      says: 'Metalloid! Metalloids look metallic but conduct electricity less well, so they are semiconductors.' },
    { id: 'crust', k: 'semi', name: 'In the crust', ask: 'Second only to oxygen, it makes up nearly a quarter of the mass of Earth\u2019s crust.',
      says: 'Metalloid! Silicon makes up nearly a quarter of the mass of Earth\u2019s crust.' },
    { id: 'boron', k: 'semi', name: 'Heat-proof glass', ask: 'Boron, whose oxide is needed to make glass that can take great heat.',
      says: 'Metalloid! Boron oxide is needed to make heat-resistant borosilicate glass.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'wire', q: 'What is the word for a metal that can be drawn into wires?',
      opts: ['Ductile', 'Brittle', 'Liquid'], right: 0,
      why: 'Ductile means it can be drawn out into wires, as metals can.' },
    { id: 'malleable', q: 'What does malleable mean?',
      opts: ['It can be bent without breaking', 'It glows in the dark', 'It floats on water'], right: 0,
      why: 'A malleable element can be bent or hammered into shape without breaking.' },
    { id: 'gases', q: 'What are more than half of the non-metals?',
      opts: ['Gases', 'Liquids', 'Metals'], right: 0,
      why: 'More than half of the non-metals are gases. One, bromine, is a liquid.' },
    { id: 'mercury', q: 'Which metal is a liquid at room temperature?',
      opts: ['Mercury', 'Aluminium', 'Copper'], right: 0,
      why: 'Mercury is a metal, but it is a liquid at room temperature.' },
    { id: 'chips', q: 'Which element is needed to make computer chips?',
      opts: ['Silicon', 'Nitrogen', 'Helium'], right: 0,
      why: 'Pure silicon, a metalloid, is needed for computer chips.' },
    { id: 'crust', q: 'Which element makes up the most of Earth\u2019s crust?',
      opts: ['Oxygen', 'Silicon', 'Gold'], right: 0,
      why: 'Oxygen comes first. Silicon is second, with nearly a quarter of the crust\u2019s mass.' },
    { id: 'graphite', q: 'Which form of carbon conducts electricity?',
      opts: ['Graphite', 'Diamond', 'Neither'], right: 0,
      why: 'Graphite conducts electricity, though carbon is a non-metal.' },
    { id: 'semi', q: 'Why are metalloids called semiconductors?',
      opts: ['They conduct electricity less well than metals', 'They are half metal and half gas', 'They only work at night'], right: 0,
      why: 'They look like metals but do not conduct electricity as well as metals do.' }
  ];
  GG.METAL_KIND_FACTS = [
    'The elements can be sorted into three kinds: metals, non-metals and metalloids.',
    'Metals are shiny, and good conductors of heat and electricity.',
    'Metals are malleable: they can be bent or hammered into shape without breaking. They are ductile too: they can be drawn out into wires.',
    'Mercury is a metal, but it is a liquid at room temperature.',
    'Non-metals look dull and are poor conductors of heat and electricity, though there are surprises: graphite, a form of carbon, conducts electricity.',
    'More than half of the non-metals are gases, one, bromine, is a liquid, and the rest are solids.',
    'Diamond and graphite are both carbon. Diamond is very hard and clear; graphite is soft, slippery and grey-black.',
    'The commonest form of sulfur, a non-metal, is yellow.',
    'Metalloids conduct heat and electricity moderately well, and have some of the properties of metals and some of non-metals.',
    'Metalloids such as silicon and germanium look like metals, but do not conduct electricity as well, so they are called semiconductors.',
    'Silicon makes up nearly a quarter of the mass of Earth\u2019s crust, second only to oxygen. Pure silicon is needed for computer chips and solar cells.',
    'The metalloids include boron, silicon, germanium, antimony and tellurium.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', STEEL = '#aab4c0', COPPER = '#c87a4a', BENCH = '#d8ccb4';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* a little light bulb: lit 0 to 1 */
  function bulb(c, x, y, lit) {
    if (lit > 0) { c.fillStyle = 'rgba(255,230,120,' + (0.35 * lit).toFixed(3) + ')'; circ(c, x, y, 26); }
    c.fillStyle = lit > 0 ? 'rgb(255,' + Math.round(200 + 40 * lit) + ',' + Math.round(80 + 60 * (1 - lit)) + ')' : '#e8eef4'; circ(c, x, y, 14);
    rect(c, '#8a8a8a', x - 7, y + 12, 14, 9);
  }
  /* a battery standing up, its + end at the top */
  function batt(c, x, y) { rect(c, '#3a3a3a', x - 9, y - 14, 18, 28); rect(c, '#d8a040', x - 9, y - 14, 18, 9); rect(c, '#3a3a3a', x - 4, y - 18, 8, 4); }
  /* a chip seen from above, its pins along two sides */
  function chip(c, x, y, s, col, pin) {
    rect(c, pin || '#c8c8c8', x - s * 0.9, y - s * 0.7, s * 1.8, s * 1.4);
    c.fillStyle = col; c.fillRect(x - s * 0.7, y - s * 0.7, s * 1.4, s * 1.4);
    c.fillStyle = 'rgba(255,255,255,0.15)'; c.fillRect(x - s * 0.5, y - s * 0.5, s, s);
    c.fillStyle = pin || '#c8c8c8'; for (var i = 0; i < 4; i++) { c.fillRect(x - s * 0.95, y - s * 0.6 + i * s * 0.36, s * 0.25, s * 0.14); c.fillRect(x + s * 0.7, y - s * 0.6 + i * s * 0.36, s * 0.25, s * 0.14); }
  }
  function gem(c, x, y, s, col) {
    c.fillStyle = col || '#e8f4fc'; poly(c, [x - s, y - s * 0.3, x - s * 0.55, y - s * 0.8, x + s * 0.55, y - s * 0.8, x + s, y - s * 0.3, x, y + s]);
    nib(c, 'rgba(80,120,160,0.6)', 1.5); c.beginPath(); c.moveTo(x - s, y - s * 0.3); c.lineTo(x + s, y - s * 0.3); c.moveTo(x - s * 0.55, y - s * 0.8); c.lineTo(x - s * 0.25, y - s * 0.3); c.lineTo(x, y + s); c.lineTo(x + s * 0.25, y - s * 0.3); c.lineTo(x + s * 0.55, y - s * 0.8); c.stroke();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    rect(c, BENCH, 18, 54, 184, 248);
    if (id === 'wire') {
      rect(c, COPPER, 30, 150, 50, 30); c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(30, 152, 50, 6);
      nib(c, COPPER, 4); c.beginPath(); c.moveTo(80, 165); c.lineTo(110, 165);
      for (i = 0; i < 40; i++) { var a = i * 0.5; c.lineTo(140 + Math.cos(a) * 30, 165 + Math.sin(a) * 30 + i * 0.6); } c.stroke();
      words(c, 'copper wire', 110, 260, 17, '#3a2a1a');
    } else if (id === 'bend') {
      nib(c, STEEL, 8); c.beginPath(); c.moveTo(34, 232); c.lineTo(124, 232); c.quadraticCurveTo(164, 232, 172, 186); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(40, 228, 70, 2);
      nib(c, '#7a5a3a', 9); sline(c, 104, 206, 150, 112);
      rect(c, '#5a6470', 80, 202, 46, 22);
      nib(c, '#3a2a1a', 2); sline(c, 72, 218, 62, 210); sline(c, 134, 218, 144, 210);
      words(c, 'bends', 80, 266, 17, '#3a2a1a');
    } else if (id === 'shiny') {
      rect(c, STEEL, 34, 200, 152, 24); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(40, 204, 140, 4);
      nib(c, '#3a3a3a', 3); c.beginPath(); c.moveTo(40, 200); c.lineTo(40, 130); c.lineTo(96, 130); c.moveTo(180, 200); c.lineTo(180, 130); c.lineTo(124, 130); c.stroke();
      bulb(c, 110, 122, 1); batt(c, 40, 165);
      words(c, 'shiny', 110, 262, 17, '#3a2a1a');
    } else if (id === 'mercury') {
      c.fillStyle = '#9aa6b4'; for (i = 0; i < 7; i++) ell(c, 50 + (i * 23) % 120, 200 + (i * 17) % 50, 8 + (i % 3) * 5, 5 + (i % 3) * 3);
      c.fillStyle = 'rgba(255,255,255,0.7)'; for (i = 0; i < 7; i++) ell(c, 46 + (i * 23) % 120, 197 + (i * 17) % 50, 3 + (i % 3), 1.6);
      words(c, 'mercury', 110, 110, 18, '#3a2a1a'); words(c, 'a liquid', 110, 136, 16, '#3a2a1a');
    } else if (id === 'gas') {
      rect(c, '#cfe6f4', 18, 54, 184, 248);
      nib(c, '#7a8a9a', 3); c.beginPath(); c.moveTo(60, 110); c.lineTo(60, 270); c.lineTo(160, 270); c.lineTo(160, 110); c.stroke();
      nib(c, 'rgba(255,255,255,0.9)', 2); for (i = 0; i < 9; i++) { c.beginPath(); c.arc(76 + (i * 29) % 70, 130 + (i * 37) % 120, 5 + (i % 3) * 2, 0, TAU); c.stroke(); }
      words(c, 'oxygen', 110, 86, 17, '#2a3a4a');
    } else if (id === 'diamond') {
      rect(c, '#2a3248', 18, 54, 184, 248);
      gem(c, 110, 160, 52);
      c.fillStyle = 'rgba(255,255,255,0.9)'; poly(c, [150, 112, 154, 102, 158, 112, 168, 116, 158, 120, 154, 130, 150, 120, 140, 116]);
      words(c, 'carbon', 110, 262, 17, '#ffffff');
    } else if (id === 'graphite') {
      rect(c, '#4a4a50', 36, 190, 70, 30); c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(36, 194, 70, 4); c.fillRect(36, 204, 70, 3);
      nib(c, '#3a3a3a', 3); c.beginPath(); c.moveTo(36, 205); c.lineTo(28, 205); c.lineTo(28, 120); c.lineTo(96, 120); c.moveTo(106, 205); c.lineTo(180, 205); c.lineTo(180, 120); c.lineTo(124, 120); c.stroke();
      bulb(c, 110, 112, 0.8); batt(c, 28, 162);
      words(c, 'graphite', 72, 244, 17, '#3a2a1a'); words(c, 'carbon', 72, 266, 16, '#3a2a1a');
    } else if (id === 'sulfur') {
      c.fillStyle = '#e8d030'; for (i = 0; i < 6; i++) { var x = 52 + (i % 3) * 52, y = 150 + Math.floor(i / 3) * 56; poly(c, [x - 22, y + 14, x - 12, y - 18, x + 14, y - 22, x + 24, y + 8, x + 4, y + 22]); }
      c.fillStyle = 'rgba(255,255,255,0.4)'; for (i = 0; i < 6; i++) { var x2 = 52 + (i % 3) * 52, y2 = 150 + Math.floor(i / 3) * 56; poly(c, [x2 - 12, y2 - 18, x2 + 14, y2 - 22, x2 + 2, y2 - 6]); }
      words(c, 'sulfur', 110, 266, 17, '#3a2a1a');
    } else if (id === 'chip') {
      rect(c, '#2a6a3a', 18, 54, 184, 248);
      nib(c, '#c8a84a', 2); for (i = 0; i < 6; i++) { sline(c, 30, 80 + i * 36, 70, 80 + i * 36); sline(c, 150, 80 + i * 36, 190, 80 + i * 36); }
      chip(c, 110, 170, 50, '#2a2a30');
      words(c, 'silicon', 110, 270, 17, '#ffffff');
    } else if (id === 'semicon') {
      rect(c, '#5a6470', 40, 196, 140, 26); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(46, 200, 128, 3);
      nib(c, '#3a3a3a', 3); c.beginPath(); c.moveTo(40, 209); c.lineTo(30, 209); c.lineTo(30, 130); c.lineTo(96, 130); c.moveTo(180, 209); c.lineTo(190, 209); c.lineTo(190, 130); c.lineTo(124, 130); c.stroke();
      bulb(c, 110, 122, 0.35); batt(c, 30, 170);
      words(c, 'a little light', 110, 264, 16, '#3a2a1a');
    } else if (id === 'crust') {
      rect(c, '#bfe0f4', 18, 54, 184, 70);
      rect(c, '#8a6a4a', 18, 124, 184, 178);
      c.fillStyle = '#c8b07a'; c.beginPath(); c.moveTo(110, 214); c.arc(110, 214, 58, -Math.PI / 2, -Math.PI / 2 + TAU * 0.27); c.closePath(); c.fill();
      nib(c, '#f4ecd8', 3); c.beginPath(); c.arc(110, 214, 58, 0, TAU); c.stroke();
      words(c, 'nearly', 110, 86, 15, '#2a3a4a'); words(c, 'a quarter', 110, 106, 15, '#2a3a4a');
      words(c, 'of the crust', 110, 288, 15, '#ffffff');
    } else {
      rect(c, '#e8eef4', 18, 54, 184, 248);
      c.fillStyle = '#ff9a3a'; poly(c, [96, 270, 110, 236, 124, 270]); c.fillStyle = '#ffd84a'; poly(c, [102, 270, 110, 250, 118, 270]);
      rect(c, '#6a6a6a', 70, 222, 80, 8);
      c.fillStyle = 'rgba(180,220,240,0.6)'; c.fillRect(80, 140, 60, 82);
      nib(c, '#6a8aa8', 2); c.beginPath(); c.moveTo(80, 120); c.lineTo(80, 222); c.lineTo(140, 222); c.lineTo(140, 120); c.stroke();
      words(c, 'heat-proof', 110, 86, 16, '#2a3a4a'); words(c, 'glass', 110, 106, 16, '#2a3a4a');
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#1e2230';
  var IX = { metal: 252, non: 308, semi: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dce8';
    if (k === 'metal') { rect(c, col, x - 14, y - 6, 28, 12); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(x - 12, y - 4, 24, 2); return; }
    if (k === 'non') { nib(c, col, 2); for (var i = 0; i < 3; i++) { c.beginPath(); c.arc(x - 8 + i * 8, y + 4 - i * 6, 4 + i, 0, TAU); c.stroke(); } return; }
    chip(c, x, y, 11, BG, col);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, MK, 'screen-metalkinds', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i, u;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'metal') {
      /* a gold bar drawn out into a long wire */
      var w = clamp(t / 2, 0, 1);
      rect(c, GOLD, CX - 80, CY - 14, 40 - 20 * w, 28);
      nib(c, GOLD, 4); c.beginPath(); c.moveTo(CX - 80 + 40 - 20 * w, CY); c.lineTo(CX - 40 + 120 * w, CY); c.stroke();
      c.fillStyle = 'rgba(255,255,255,' + (0.4 + 0.4 * Math.sin(t * 4)).toFixed(3) + ')'; c.fillRect(CX - 78, CY - 10, 36 - 20 * w, 3);
    } else if (k === 'non') {
      /* gold bubbles of gas rise and spread out */
      nib(c, GOLD, 2.5);
      c.beginPath();
      for (i = 0; i < 10; i++) { u = (t * 0.35 + i / 10) % 1; var bx = CX - 60 + (i * 37) % 120 + Math.sin(t * 2 + i) * 6, by = CY + 50 - u * 110, r = 5 + (i % 3) * 3; c.moveTo(bx + r, by); c.arc(bx, by, r, 0, TAU); }
      c.stroke();
    } else {
      /* a gold spark crawls across a chip, glowing only half as bright */
      chip(c, CX, CY, 40, '#3a3a48', GOLD);
      u = (t * 0.5) % 1;
      c.fillStyle = 'rgba(255,216,74,0.55)'; circ(c, CX - 80 + u * 160, CY + 46, 6);
      nib(c, 'rgba(255,216,74,0.5)', 3); sline(c, CX - 80, CY + 46, CX + 80, CY + 46);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { metal: 'shiny and bends', non: 'often a gas', semi: 'conducts less well' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which kind', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var MK = GG.MetalKinds = GG.dr.kit('metalkinds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = MK.order, cardOf = MK.cardOf, kindOf = MK.kindOf;
  GG.pickTable(MK, {
    key: 'metalkinds', pre: 'nm', per: PER_DAY, order: order, qs: QS, facts: GG.METAL_KIND_FACTS, next: 'nextCard',
    intro: 'The elements can be sorted into metals, non-metals and metalloids. Metals are shiny, bend without breaking and carry heat and electricity well. Many non-metals are gases. Metalloids have some of each.',
    q: 'Is it a metal, a non-metal or a metalloid?',
    run: 'Watch it\u2026', more: 'And a question about the elements:',
    at: 'the element board'
  });
  GG.tableBase(MK, { label: ['ELEMENTS', 'element board'], prompt: ['Tap to find out about metals, non-metals and metalloids', 'Tap to look at today\u2019s element cards'], spot: [181, 1180, -300, 9, true, 2], key: 'metalkinds', pre: 'nm', hint: 'Near here there is an element board. Is each one a metal, a non-metal or a metalloid?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little gold bar on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.fillRect(-11, -35, 22, 9);
      c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(-9, -34, 18, 2);
    }], draw: ['nm-stage', GG.dr.scene(MK, 'screen-metalkinds', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
