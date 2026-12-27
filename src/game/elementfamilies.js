/* Guin's Garden - v1.283: Alkali metal, halogen or noble gas?

   An element family board: on the left of the card, a picture of an
   element at work, like a soft metal cut with a knife, a swimming pool, a
   jar of dark crystals giving off a purple vapour, or party balloons
   floating up; on the right, a dark board with a little periodic table.
   Each day three cards come up, one at a time, out of twelve, and she says
   which family the element belongs to: the alkali metals (soft metals that
   react with water), the halogens (coloured and very reactive) or the
   noble gases (gases that hardly ever react). Then that family's column of
   the periodic table lights up, its elements come out one by one below,
   and the one the card is about turns gold.
   It goes with the metal board (v1.254), which sorts metals, non-metals
   and metalloids, and the atom board (v1.257), which names an atom's
   parts; neither names the families of the periodic table.
   Every fact was checked (December 2026):
   - OpenStax, Chemistry 2e, 2.5 "The periodic table": the table groups
     atoms with similar properties in the same vertical column; elements in
     groups often behave in a somewhat similar manner; the elements of group
     1 (except hydrogen) are the alkali metals, group 17 the halogens and
     group 18 the noble gases; helium, neon, argon, krypton, xenon and radon
     are gases, fluorine and chlorine gases, bromine a liquid and iodine a
     solid.
   - The Open University, OpenLearn, "Alkali metals": the alkali metals are
     lithium, sodium, potassium, rubidium, caesium and francium; they are
     very soft metals that can be cut with a knife; they react readily with
     air and moisture and so are stored under oil; lithium floats on water
     and reacts with it, giving off hydrogen gas; with potassium the heat
     comes so quickly that the hydrogen catches fire, and it burns with a
     lilac flame; going down the group from lithium to caesium the
     reactions get more and more frightening.
   - Chemguide (Jim Clark), "Group 7: the halogens": fluorine a very pale
     yellow gas, chlorine a yellow-green gas, bromine a dark red liquid with
     a red-brown vapour, iodine a dark grey solid with a purple vapour; the
     halogens get less reactive going down the group. "Group 0: the noble
     gases": group 0 is now called group 18; helium, neon, argon, krypton,
     xenon and radon exist as single atoms and are colourless and odourless;
     they are not completely unreactive (xenon fluoride was found in 1962).
   - Los Alamos National Laboratory, periodic table: fluorine is the most
     electronegative and reactive of all elements, a pale yellow gas;
     helium balloons are lighter than air; except for hydrogen, helium is
     the most abundant element in the universe; the first evidence of
     helium came during the solar eclipse of 1868, and its name comes from
     the Greek word for the Sun; neon glows reddish orange in a discharge
     tube, and advertising signs take the bulk of its use.
   - UCAR Center for Science Education, "Argon": argon makes up a little
     less than 1% of Earth's atmosphere, the third most abundant gas in it;
     it is an inert gas, one of the six noble gases.
   - US Geological Survey, Water Science School, "How does our swimming pool
     stay so clean?": chemicals such as chlorine are added to keep algae and
     dangerous bacteria from growing.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.elementfamilies = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,28,44,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6345;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'alk', name: 'Alkali metal', short: 'Alkali metal', secret: 'Soft, reacts with water' },
    { id: 'hal', name: 'Halogen', short: 'Halogen', secret: 'Coloured and reactive' },
    { id: 'nob', name: 'Noble gas', short: 'Noble gas', secret: 'Hardly ever reacts' }
  ];
  /* el: which of the family's elements the card is about, if one */
  var CARDS = [
    { id: 'knife', k: 'alk', name: 'Cuts with a knife', ask: 'A very soft metal that you could cut with a knife.',
      says: 'Alkali metal! The alkali metals are so soft that they can be cut with a knife.' },
    { id: 'oil', k: 'alk', name: 'Kept under oil', ask: 'A metal that is kept under oil, because it reacts with air and damp so readily.',
      says: 'Alkali metal! The alkali metals react so readily with air and damp that they are kept under oil.' },
    { id: 'float', k: 'alk', el: 'Li', name: 'It floats', ask: 'A metal that floats on water, giving off hydrogen gas as it reacts with it.',
      says: 'Alkali metal! Lithium floats on water and reacts with it, giving off hydrogen.' },
    { id: 'lilac', k: 'alk', el: 'K', name: 'A lilac flame', ask: 'A metal that reacts with water so fast that the hydrogen it gives off catches fire.',
      says: 'Alkali metal! Potassium reacts so fast that the hydrogen catches fire, burning with a lilac flame.' },
    { id: 'pool', k: 'hal', el: 'Cl', name: 'At the swimming pool', ask: 'An element added to swimming pools to keep algae and dangerous bacteria from growing.',
      says: 'Halogen! Chlorine is a halogen, added to swimming pools to keep them clean.' },
    { id: 'purple', k: 'hal', el: 'I', name: 'A purple vapour', ask: 'A dark grey solid that gives off a purple vapour.',
      says: 'Halogen! Iodine is a halogen: a dark grey solid with a purple vapour.' },
    { id: 'fierce', k: 'hal', el: 'F', name: 'The most reactive', ask: 'A pale yellow gas, the most reactive of all the elements.',
      says: 'Halogen! Fluorine is a halogen, and the most reactive element of all.' },
    { id: 'red', k: 'hal', el: 'Br', name: 'A dark red liquid', ask: 'A dark red liquid that gives off a red-brown vapour.',
      says: 'Halogen! Bromine is a halogen, a dark red liquid with a red-brown vapour.' },
    { id: 'balloon', k: 'nob', el: 'He', name: 'Up, up and away', ask: 'The gas in party balloons that float up, as it is lighter than air.',
      says: 'Noble gas! Helium is a noble gas, lighter than air, so helium balloons float up.' },
    { id: 'sign', k: 'nob', el: 'Ne', name: 'A glowing sign', ask: 'A gas that glows reddish orange in the glass tubes of advertising signs.',
      says: 'Noble gas! Neon glows reddish orange, and most of it is used for signs.' },
    { id: 'air', k: 'nob', el: 'Ar', name: 'Third in the air', ask: 'A gas that makes up a little less than one hundredth of the air.',
      says: 'Noble gas! Argon makes up a little less than 1% of the air, and it does not react with other things.' },
    { id: 'alone', k: 'nob', name: 'One by one', ask: 'A gas with no colour and no smell, whose atoms float about one by one.',
      says: 'Noble gas! The noble gases are made of single atoms, and they hardly ever react.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'column', q: 'In the periodic table, what do elements in the same column often do?',
      opts: ['Behave in a similar way', 'Melt at once', 'Weigh the same'], right: 0,
      why: 'Elements in the same column, called a group, often behave in a similar way.' },
    { id: 'oil', q: 'Why are the alkali metals kept under oil?',
      opts: ['They react with air and damp', 'They would melt', 'They float away'], right: 0,
      why: 'Alkali metals react so readily with air and damp that they are kept under oil.' },
    { id: 'alkdown', q: 'Going down the alkali metals, from lithium to caesium, what happens?',
      opts: ['They get more reactive', 'They get less reactive', 'They turn into gases'], right: 0,
      why: 'Going down the group, the alkali metals react with water more and more fiercely.' },
    { id: 'most', q: 'Which is the most reactive element of all?',
      opts: ['Fluorine', 'Helium', 'Platinum'], right: 0,
      why: 'Fluorine, a halogen, is the most reactive element of all.' },
    { id: 'haldown', q: 'Going down the halogens, from fluorine to iodine, what happens?',
      opts: ['They get less reactive', 'They get more reactive', 'They stop being solid'], right: 0,
      why: 'The halogens get less reactive going down the group.' },
    { id: 'eclipse', q: 'When was the first sign of helium found, in 1868?',
      opts: ['During an eclipse of the Sun', 'In a volcano\u2019s smoke', 'At the bottom of the sea'], right: 0,
      why: 'The first sign of helium was found during a solar eclipse in 1868, and its name comes from the Greek word for the Sun.' },
    { id: 'argon', q: 'Which noble gas makes up a little less than 1% of the air?',
      opts: ['Argon', 'Neon', 'Radon'], right: 0,
      why: 'Argon makes up a little less than 1% of the air, the third most common gas in it.' },
    { id: 'common', q: 'Apart from hydrogen, which element is the most common in the universe?',
      opts: ['Helium', 'Iron', 'Oxygen'], right: 0,
      why: 'Apart from hydrogen, helium is the most common element in the universe.' }
  ];
  GG.ELEMENT_FAMILY_FACTS = [
    'In the periodic table, elements in the same column, called a group, often behave in a similar way.',
    'The alkali metals are lithium, sodium, potassium, rubidium, caesium and francium.',
    'Alkali metals are so soft they can be cut with a knife. They are kept under oil, because they react with air and damp.',
    'All the alkali metals react with water, giving off hydrogen. Going down the group, they react more and more fiercely.',
    'Fluorine, chlorine, bromine and iodine are halogens. Going down the group, they get less reactive.',
    'Fluorine is a pale yellow gas, chlorine a yellow-green gas, bromine a dark red liquid and iodine a dark grey solid with a purple vapour.',
    'Fluorine is the most reactive of all the elements.',
    'The noble gases are helium, neon, argon, krypton, xenon and radon. They are made of single atoms, with no colour or smell.',
    'Argon makes up a little less than 1% of the air. It is the third most common gas in it.',
    'Apart from hydrogen, helium is the most common element in the universe. Its first sign was found during a solar eclipse in 1868.',
    'Neon glows reddish orange in a glass tube, and most neon is used for advertising signs.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, INK = '#2a2e3a', WHITE = '#ffffff', GLASS = 'rgba(220,236,255,0.55)';
  var BENCH = '#d8c8a8', WALL = '#eef0f4';
  function bench(c) { rect(c, WALL, 18, 54, 184, 248); rect(c, BENCH, 18, 236, 184, 66); nib(c, '#b8a480', 2); sline(c, 18, 236, 202, 236); }
  /* a glass jar from x0 to x1, its rim at y0 and its base at y1 */
  function jar(c, x0, x1, y0, y1) {
    nib(c, 'rgba(90,110,140,0.9)', 3); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0, y1 - 8); c.quadraticCurveTo(x0, y1, x0 + 8, y1);
    c.lineTo(x1 - 8, y1); c.quadraticCurveTo(x1, y1, x1, y1 - 8); c.lineTo(x1, y0); c.stroke();
  }
  /* a soft grey lump of metal */
  function lump(c, x, y, w, h) { c.fillStyle = '#9ea4ae'; ell(c, x, y, w, h); c.fillStyle = '#c4c8d0'; ell(c, x - w * 0.3, y - h * 0.35, w * 0.35, h * 0.25); }
  function bubbles(c, x, y, n) { nib(c, 'rgba(255,255,255,0.95)', 2); for (var i = 0; i < n; i++) { c.beginPath(); c.arc(x + (i % 3 - 1) * 12 + i * 2, y - i * 10, 3 + (i % 2), 0, TAU); c.stroke(); } }
  function flame(c, x, y, h, a, b) {
    c.fillStyle = a; c.beginPath(); c.moveTo(x - 16, y); c.quadraticCurveTo(x - 18, y - h * 0.6, x, y - h); c.quadraticCurveTo(x + 18, y - h * 0.6, x + 16, y); c.closePath(); c.fill();
    c.fillStyle = b; c.beginPath(); c.moveTo(x - 8, y); c.quadraticCurveTo(x - 9, y - h * 0.4, x, y - h * 0.6); c.quadraticCurveTo(x + 9, y - h * 0.4, x + 8, y); c.closePath(); c.fill();
  }
  function cloud(c, col, P) { c.fillStyle = col; P.forEach(function (p) { circ(c, p[0], p[1], p[2]); }); }
  function balloon(c, x, y, col) {
    nib(c, '#6a6e7a', 1.5); c.beginPath(); c.moveTo(x, y + 30); c.quadraticCurveTo(x - 8, y + 70, x + 4, y + 110); c.stroke();
    c.fillStyle = col; ell(c, x, y, 22, 28); poly(c, [[x - 4, y + 30], [x + 4, y + 30], [x, y + 26]]);
    c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, x - 8, y - 10, 5, 8);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, j;
    if (id === 'knife') {
      bench(c);
      /* a lump cut in two, with a bright cut face, and the knife */
      lump(c, 76, 220, 36, 20); lump(c, 146, 222, 28, 17);
      c.fillStyle = '#f4f7fc'; ell(c, 110, 218, 9, 17); ell(c, 120, 220, 6, 14);
      /* a table knife, its blade pressed down through the gap */
      c.fillStyle = '#d4d8e0'; c.beginPath(); c.moveTo(102, 132); c.lineTo(128, 132); c.lineTo(126, 196); c.quadraticCurveTo(114, 214, 104, 198); c.closePath(); c.fill();
      nib(c, '#6a707c', 2); c.stroke();
      nib(c, 'rgba(255,255,255,0.8)', 2); sline(c, 108, 138, 108, 194);
      c.fillStyle = '#6a3e22'; rect(c, '#6a3e22', 104, 76, 22, 58);
      c.fillStyle = '#c8a070'; circ(c, 115, 92, 2.5); circ(c, 115, 118, 2.5);
    } else if (id === 'oil') {
      bench(c);
      c.fillStyle = 'rgba(232,192,96,0.75)'; rect(c, c.fillStyle, 62, 132, 96, 102);
      lump(c, 92, 220, 18, 10); lump(c, 126, 222, 16, 9); lump(c, 108, 208, 14, 8);
      jar(c, 60, 160, 112, 236);
      c.fillStyle = '#5a6a8a'; rect(c, c.fillStyle, 56, 100, 108, 14);
    } else if (id === 'float') {
      bench(c);
      c.fillStyle = '#7ab4e8'; rect(c, c.fillStyle, 52, 150, 116, 84);
      jar(c, 50, 170, 110, 236);
      lump(c, 110, 150, 16, 7);
      bubbles(c, 92, 142, 3); bubbles(c, 130, 140, 3);
    } else if (id === 'lilac') {
      bench(c);
      c.fillStyle = '#c8ccd6'; ell(c, 110, 232, 66, 14); c.fillStyle = '#7ab4e8'; ell(c, 110, 228, 58, 9);
      flame(c, 110, 226, 92, '#c4a0f4', '#ece0ff');
      lump(c, 110, 226, 10, 5);
    } else if (id === 'pool') {
      rect(c, '#e6dccb', 18, 54, 184, 248);
      rect(c, '#3a9ad8', 30, 70, 160, 220);
      nib(c, 'rgba(255,255,255,0.35)', 1.5);
      for (i = 50; i < 190; i += 20) sline(c, i, 70, i, 290);
      for (j = 90; j < 290; j += 20) sline(c, 30, j, 190, j);
      for (i = 0; i < 2; i++) for (j = 0; j < 22; j++) { c.fillStyle = j % 2 ? '#e84a3a' : WHITE; circ(c, 83 + i * 54, 76 + j * 10, 3.5); }
      nib(c, '#c8ccd4', 4); sline(c, 176, 62, 176, 104); sline(c, 188, 62, 188, 104);
      for (j = 72; j < 104; j += 12) sline(c, 176, j, 188, j);
    } else if (id === 'purple') {
      bench(c);
      /* a haze of purple vapour filling the jar, thicker low down */
      var hz = c.createLinearGradient(0, 232, 0, 100);
      hz.addColorStop(0, 'rgba(140,70,200,0.75)'); hz.addColorStop(0.6, 'rgba(160,90,210,0.35)'); hz.addColorStop(1, 'rgba(170,110,220,0.05)');
      c.fillStyle = hz; c.fillRect(62, 98, 96, 136);
      nib(c, 'rgba(120,50,180,0.45)', 3);
      for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(74 + i * 28, 200); c.bezierCurveTo(64 + i * 28, 170, 92 + i * 28, 150, 80 + i * 28, 118); c.stroke(); }
      c.fillStyle = '#3a3a48';
      for (i = 0; i < 7; i++) poly(c, [[74 + i * 11, 232], [80 + i * 11, 214 - (i % 3) * 5], [88 + i * 11, 232]]);
      jar(c, 60, 160, 96, 236);
      c.fillStyle = '#5a6a8a'; rect(c, c.fillStyle, 56, 86, 108, 12);
    } else if (id === 'fierce') {
      bench(c);
      /* a round flask of pale yellow gas, stoppered */
      c.fillStyle = 'rgba(240,232,140,0.65)'; circ(c, 110, 186, 46);
      nib(c, 'rgba(90,110,140,0.9)', 3); c.beginPath(); c.arc(110, 186, 46, -1.35, 4.49); c.stroke();
      sline(c, 100, 141, 100, 108); sline(c, 120, 141, 120, 108);
      c.fillStyle = '#8a5a34'; rect(c, c.fillStyle, 97, 94, 26, 16);
      c.fillStyle = '#c8ccd6'; rect(c, c.fillStyle, 80, 230, 60, 8);
    } else if (id === 'red') {
      bench(c);
      /* a sealed glass tube: dark red liquid below, red-brown vapour above */
      c.fillStyle = 'rgba(176,90,58,0.45)'; rect(c, c.fillStyle, 92, 96, 36, 90);
      c.fillStyle = '#7a1a14'; rect(c, c.fillStyle, 92, 186, 36, 44);
      nib(c, 'rgba(90,110,140,0.9)', 3); c.beginPath(); c.moveTo(92, 104); c.lineTo(92, 226); c.quadraticCurveTo(92, 234, 100, 234); c.lineTo(120, 234); c.quadraticCurveTo(128, 234, 128, 226); c.lineTo(128, 104); c.quadraticCurveTo(110, 80, 92, 104); c.stroke();
      c.fillStyle = 'rgba(176,90,58,0.45)'; c.beginPath(); c.moveTo(94, 104); c.quadraticCurveTo(110, 84, 126, 104); c.closePath(); c.fill();
    } else if (id === 'balloon') {
      rect(c, '#bfe0f4', 18, 54, 184, 248);
      cloud(c, WHITE, [[60, 250, 18], [80, 244, 22], [104, 252, 16]]);
      balloon(c, 70, 120, '#e84a6a'); balloon(c, 120, 96, '#4a8ae8'); balloon(c, 158, 136, '#f0b42a');
    } else if (id === 'sign') {
      rect(c, '#2a2430', 18, 54, 184, 248);
      nib(c, '#3a3440', 2); for (j = 70; j < 300; j += 24) sline(c, 18, j, 202, j);
      /* a star of glowing tube */
      var S = [];
      for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 30 : 70; S.push([110 + r * Math.cos(a), 180 + r * Math.sin(a)]); }
      c.strokeStyle = 'rgba(255,120,70,0.35)'; c.lineWidth = 16; c.beginPath(); S.forEach(function (p, k) { if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke();
      c.strokeStyle = '#ff8a5a'; c.lineWidth = 6; c.stroke();
      c.strokeStyle = '#ffe0c8'; c.lineWidth = 2; c.stroke();
    } else if (id === 'air') {
      rect(c, '#bfe0f4', 18, 54, 184, 248);
      /* a hundred dots of air, one of them gold */
      for (i = 0; i < 10; i++) for (j = 0; j < 10; j++) { c.fillStyle = i === 6 && j === 3 ? '#e0a010' : 'rgba(60,110,170,0.75)'; circ(c, 38 + i * 16, 104 + j * 16, i === 6 && j === 3 ? 6.5 : 5); }
      nib(c, '#3a2010', 2); c.beginPath(); c.arc(38 + 6 * 16, 104 + 3 * 16, 9, 0, TAU); c.stroke();
    } else if (id === 'alone') {
      bench(c);
      jar(c, 48, 172, 92, 236);
      var A = [[72, 120], [130, 112], [98, 146], [150, 160], [68, 178], [118, 186], [88, 214], [146, 214], [124, 140], [70, 146]];
      A.forEach(function (p) { c.fillStyle = '#c8b8f0'; circ(c, p[0], p[1], 8); c.fillStyle = 'rgba(255,255,255,0.7)'; circ(c, p[0] - 3, p[1] - 3, 2.5); });
    }
    c.restore();
  }

  /* ---------- the board on the right: a little periodic table ---------- */
  var BG = '#1e2232', GOLD = '#ffd84a';
  var IX = { alk: 252, hal: 308, nob: 364 }, IY = 86;
  var X0 = 223, Y0 = 141, CX = 9.6, CY = 9;
  /* whether the table has a box at column col (1 to 18) and row r (1 to 7) */
  function cell(col, r) { return r === 1 ? col === 1 || col === 18 : r <= 3 ? col <= 2 || col >= 13 : true; }
  var FAM = {
    alk: { col: 1, r0: 2, els: ['Li', 'Na', 'K', 'Rb', 'Cs', 'Fr'] },
    hal: { col: 17, r0: 2, els: ['F', 'Cl', 'Br', 'I'] },
    nob: { col: 18, r0: 1, els: ['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn'] }
  };
  /* each element's tile: its colour and its letters' colour */
  var TILE = { F: ['#f0eaa0', INK], Cl: ['#c8e070', INK], Br: ['#8a2a20', WHITE], I: ['#3a3048', '#d8b0ff'], Ne: ['#ff8a5a', INK] };
  function sign(c, k, x, y) {
    c.fillStyle = '#121624'; circ(c, x, y, 13);
    var T = { alk: ['Na', '#c8ccd6'], hal: ['Cl', '#c8e070'], nob: ['He', '#e0d8ff'] }[k];
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = T[1]; c.fillText(T[0], x, y + 1);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-elementfamilies', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#121624'; e2.fillRect(218, 136, 180, 136);
      for (var col = 1; col <= 18; col++) for (var r = 1; r <= 7; r++) if (cell(col, r)) { e2.fillStyle = '#3a4058'; e2.fillRect(X0 + (col - 1) * CX, Y0 + (r - 1) * CY, CX - 1.2, CY - 1.2); }
    });
    if (e <= 0) return;
    var k = C.k, F2 = FAM[k], g = ease(clamp((e - 0.05) / 0.3, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1), i, n = F2.els.length;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    /* the family's column lights up, top to bottom */
    for (i = 0; i < n; i++) {
      var a = clamp(g * n - i, 0, 1);
      if (a <= 0) continue;
      c.globalAlpha = a; c.fillStyle = GOLD; c.fillRect(X0 + (F2.col - 1) * CX, Y0 + (F2.r0 - 1 + i) * CY, CX - 1.2, CY - 1.2);
    }
    /* then its elements come out below, one by one, and the card's own turns gold */
    var TW = 26, TG = 3, tx0 = 308 - (n * TW + (n - 1) * TG) / 2, ty = 216, m = clamp((e - 0.55) / 0.15, 0, 1);
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (i = 0; i < n; i++) {
      var p = ease(clamp((e - 0.3 - i * 0.04) / 0.12, 0, 1));
      if (p <= 0) continue;
      var el = F2.els[i], T = TILE[el] || (k === 'alk' ? ['#c8ccd6', INK] : ['#e0d8ff', INK]), x = tx0 + i * (TW + TG), y = ty + (1 - p) * 14;
      c.globalAlpha = p; rect(c, T[0], x, y, TW, 30);
      c.fillStyle = T[1]; c.fillText(el, x + TW / 2, y + 16);
      var mine = C.el ? C.el === el : true;
      if (mine && m > 0) { c.globalAlpha = p * m; nib(c, GOLD, 3); c.strokeRect(x - 1.5, y - 1.5, TW + 3, 33); }
    }
    c.globalAlpha = d;
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { alk: 'soft, and lively in water', hal: 'coloured and reactive', nob: 'gases that hardly react' };

  /* the key at the side: a family's best-known element */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which family?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SET = GG.ElementFamilies = GG.dr.kit('elementfamilies', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'elementfamilies', pre: 'ef', per: PER_DAY, order: order, qs: QS, facts: GG.ELEMENT_FAMILY_FACTS, next: 'nextCard',
    intro: 'Elements in the same column of the periodic table, called a group, behave alike. The alkali metals are soft and react with water, the halogens are coloured and very reactive, and the noble gases hardly ever react.',
    q: 'Which family of elements is it?',
    run: 'Watch the table\u2026', more: 'And a question about the families of elements:',
    at: 'the element family board'
  });
  GG.tableBase(SET, { label: ['ELEMENTS', 'element family board'], prompt: ['Tap to find out about three families of elements', 'Tap to look at today\u2019s element cards'], spot: [210, -300, -1180, 12, true, 2], key: 'elementfamilies', pre: 'ef', hint: 'Near here there is an element family board. Is each card about an alkali metal, a halogen or a noble gas?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a periodic table on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1e2232'; c.fillRect(-20, -48, 40, 30);
      for (var col = 0; col < 9; col++) for (var r = 0; r < 4; r++) if (r > 1 || col === 0 || col > 6 || (r === 1 && col < 2)) { c.fillStyle = col === 8 ? '#ffd84a' : '#5a6488'; c.fillRect(-18 + col * 4, -45 + r * 6, 3, 5); }
    }], draw: ['ef-stage', GG.dr.scene(SET, 'screen-elementfamilies', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
