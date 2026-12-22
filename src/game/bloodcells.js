/* Guin's Garden - v1.206: Red cell, white cell or platelet?

   A blood cell model on a stand: a big red disc, a white ball and a few
   tiny purple bits. Each day three cards come up, one at a time, out of
   twelve: carrying oxygen, making blood red, a dented disc, carbon dioxide
   back to the lungs, fighting germs, making antibodies, more of them when
   you are ill, squeezing through a vessel's wall, a plug at a cut, tiny
   bits of cells, the smallest of the three and lasting about nine days.
   She says which part of the blood does it. Then, in the round magnified
   view of a blood vessel beside the picture, that kind lights up and does
   its job: the red cells carry little bubbles of gas, a white cell sees off
   a germ, or the platelets clump together in a gap in the vessel's wall.
   Every fact was checked (December 2026):
   - Nemours KidsHealth, "Blood": plasma is a yellowish fluid; red blood
     cells are shaped like slightly indented, flattened disks and contain
     haemoglobin, a protein that carries oxygen; blood gets its bright red
     colour when haemoglobin picks up oxygen in the lungs; each red cell
     lives for about four months, and the body makes new ones each day;
     red cells are made in the bone marrow, the inside part of bones;
     different types of white blood cells fight germs, such as bacteria
     and viruses, and some make antibodies, special proteins that
     recognise foreign materials; blood has far fewer white cells than red
     cells, though the body can make more to fight an infection; platelets
     help in clotting: when a blood vessel breaks they gather there and
     help seal off the leak; they survive only about nine days in the
     bloodstream and are replaced by new ones made by the bone marrow.
   - MSD Manual (Home edition), "Components of Blood": plasma is more than
     half of the blood's volume and mostly water; red cells are about 40%
     of it, their haemoglobin gives blood its colour and carries oxygen,
     and they carry carbon dioxide back to the lungs; there are five main
     types of white blood cell, mainly defending the body against
     infection, about 1 for every 600 to 700 red cells, and many can pass
     through the walls of blood vessels into other tissues; platelets are
     smaller than red or white cells and gather at a bleeding site,
     clumping together to form a plug.
   - Johns Hopkins Medicine, "Facts About Blood": red cells carry oxygen
     from the lungs to the body; white cells fight infection; platelets'
     main job is clotting, grouping into a plug in the hole of a vessel;
     platelets are much smaller than the other blood cells; blood cells
     are made in the bone marrow.
   - American Society of Hematology, "Blood Basics": blood is about 55%
     plasma and 45% cells; plasma is a mixture of water, sugar, fat,
     protein and salts; a red cell is a disc with a flattened centre,
     40 to 45% of the blood, and survives about 120 days; blood looks red
     because of the large number of red cells, which return carbon dioxide
     to the lungs to be breathed out; white cells are about 1% of the
     blood, and B cells make antibodies; platelets are not cells but small
     pieces of cells; blood is about 7 to 8% of the body's weight.
   - American Red Cross, "Blood Components": platelets are small,
     colourless cell fragments; plasma is about 55% of the blood, about
     92% water, and yellowish.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.bloodcells = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,16,24,0.74)');
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 4035;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'red', name: 'Red cell', short: 'Red cell', secret: 'Carries oxygen' },
    { id: 'white', name: 'White cell', short: 'White cell', secret: 'Fights germs' },
    { id: 'plate', name: 'Platelet', short: 'Platelet', secret: 'Helps blood clot' }
  ];
  var CARDS = [
    { id: 'oxygen', k: 'red', name: 'Carrying oxygen', ask: 'Picks up oxygen in the lungs and carries it to every part of the body.',
      says: 'Red cell! Red blood cells carry oxygen from the lungs to the rest of the body.' },
    { id: 'colour', k: 'red', name: 'Making blood red', ask: 'There are so many of these in blood that they make it look red.',
      says: 'Red cell! Red blood cells hold haemoglobin, which makes blood red, and there are lots of them.' },
    { id: 'disc', k: 'red', name: 'A dented disc', ask: 'Shaped like a flattened disc, dented in the middle.',
      says: 'Red cell! A red blood cell is a flattened disc, dented in the middle on both sides.' },
    { id: 'co2', k: 'red', name: 'Carbon dioxide back', ask: 'Takes carbon dioxide back to the lungs, so you can breathe it out.',
      says: 'Red cell! Red blood cells bring carbon dioxide back to the lungs to be breathed out.' },
    { id: 'germs', k: 'white', name: 'Fighting germs', ask: 'Fights germs, like bacteria and viruses, that get into the body.',
      says: 'White cell! White blood cells fight germs, such as bacteria and viruses.' },
    { id: 'antibody', k: 'white', name: 'Making antibodies', ask: 'Makes antibodies, special proteins that find germs and other things that should not be there.',
      says: 'White cell! Some white blood cells make antibodies, proteins that find germs.' },
    { id: 'ill', k: 'white', name: 'More when ill', ask: 'When you have an infection, the body makes more of these to fight it.',
      says: 'White cell! The body makes more white blood cells when it is fighting an infection.' },
    { id: 'wall', k: 'white', name: 'Through the walls', ask: 'Can squeeze through the walls of blood vessels to get into other parts of the body.',
      says: 'White cell! Many white blood cells can pass through the walls of blood vessels.' },
    { id: 'plug', k: 'plate', name: 'A plug at a cut', ask: 'When a blood vessel is cut, these gather there and clump together to make a plug.',
      says: 'Platelet! Platelets gather where blood is leaking and clump together into a plug, which helps blood clot.' },
    { id: 'bits', k: 'plate', name: 'Tiny bits of cells', ask: 'Not really a whole cell at all, just a small piece of one.',
      says: 'Platelet! Platelets are not whole cells, just small pieces of cells.' },
    { id: 'small', k: 'plate', name: 'The smallest of all', ask: 'Much smaller than the other things floating in your blood.',
      says: 'Platelet! Platelets are much smaller than red and white blood cells.' },
    { id: 'days', k: 'plate', name: 'About nine days', ask: 'Lasts only about nine days in the blood before new ones take over.',
      says: 'Platelet! A platelet lasts only about nine days, and the bone marrow keeps making new ones.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'made', q: 'Where are blood cells made?',
      opts: ['In the bone marrow', 'In the tips of your hair', 'In the heart'], right: 0,
      why: 'Blood cells are made in the bone marrow, inside your bones.' },
    { id: 'plasma', q: 'What is the liquid part of blood called?',
      opts: ['Plasma', 'Platelets', 'Marrow'], right: 0,
      why: 'The liquid part of blood is plasma, a yellowish liquid that is mostly water.' },
    { id: 'red', q: 'What makes blood red?',
      opts: ['Haemoglobin in red cells', 'Platelets', 'White cells'], right: 0,
      why: 'Red blood cells hold haemoglobin, which is red. There are so many red cells that blood looks red.' },
    { id: 'fewer', q: 'Does blood have more red cells or more white cells?',
      opts: ['Far more red cells', 'Far more white cells', 'Just the same number'], right: 0,
      why: 'There is only about one white blood cell for every 600 to 700 red blood cells.' },
    { id: 'months', q: 'How long does a red blood cell last?',
      opts: ['About four months', 'About four minutes', 'About forty years'], right: 0,
      why: 'A red blood cell lasts about four months, about 120 days. Your body makes new ones every day.' },
    { id: 'half', q: 'How much of your blood is plasma?',
      opts: ['A bit more than half', 'Almost none', 'All of it'], right: 0,
      why: 'Plasma is a bit more than half of your blood. The rest is mostly red blood cells.' },
    { id: 'water', q: 'What is plasma mostly made of?',
      opts: ['Water', 'Sugar', 'Oil'], right: 0,
      why: 'Plasma is mostly water, with some sugar, fat, protein and salts in it.' },
    { id: 'weight', q: 'How much of your body\u2019s weight is blood?',
      opts: ['About 7 to 8 per cent', 'About half of your weight', 'Almost none of it'], right: 0,
      why: 'Blood is about 7 to 8 per cent of your body\u2019s weight.' }
  ];
  GG.BLOOD_CELL_FACTS = [
    'Blood is a yellowish liquid called plasma, with red blood cells, white blood cells and platelets floating in it.',
    'Plasma is a bit more than half of your blood, and it is mostly water.',
    'Red blood cells are flattened discs, dented in the middle. They are about 40 to 45 per cent of your blood.',
    'Red blood cells hold haemoglobin, a protein that carries oxygen from the lungs to the rest of the body.',
    'Red blood cells take carbon dioxide back to the lungs, and you breathe it out.',
    'A red blood cell lasts about four months, about 120 days. Your body makes new ones every day.',
    'White blood cells fight germs, like bacteria and viruses. There are five main kinds of them.',
    'There is only about one white blood cell for every 600 to 700 red blood cells.',
    'Platelets are small pieces of cells. They gather where blood is leaking and clump together into a plug.',
    'A platelet lasts only about nine days in the blood.',
    'Blood cells are made in the bone marrow, inside your bones.',
    'Blood is about 7 to 8 per cent of your body\u2019s weight.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('bloodcells', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var GLOW = '#ffd84a', SKIN = '#e8b896';
  var RED = '#d8343c', DENT = '#ee7078', WHITE = '#f6f2fc', NUC = '#7a56b0', PLATE = '#b88ad8';
  /* the round magnified view: its middle and size, and the blood vessel
     across it, with its top and bottom walls */
  var LX = 292, LY = 186, LR = 94, VT = LY - 46, VB = LY + 46;
  /* the gap in the bottom wall that the platelets mend */
  var GAP = LX + 20;

  /* the still parts, painted once (for each screen sharpness): the
     background, the lens and the vessel in it */
  function paintBack(c) {
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#fbeef0'); g.addColorStop(1, '#f0dce2');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    /* the lens's ring and handle */
    c.fillStyle = '#7a6a72'; poly(c, [LX + 58, LY + 74, LX + 74, LY + 58, LX + 106, LY + 90, LX + 90, LY + 106]);
    c.fillStyle = '#9a8a92'; circ(c, LX, LY, LR + 10);
    c.save(); c.beginPath(); c.arc(LX, LY, LR, 0, TAU); c.clip();
    c.fillStyle = '#f6c8cc'; c.fillRect(LX - LR, LY - LR, LR * 2, LR * 2);
    /* the vessel: plasma between two walls */
    c.fillStyle = '#f4dc9a'; c.fillRect(LX - LR, VT, LR * 2, VB - VT);
    c.fillStyle = '#e08a94'; c.fillRect(LX - LR, VT - 12, LR * 2, 12); c.fillRect(LX - LR, VB, LR * 2, 12);
    nib(c, 'rgba(150,50,70,0.35)', 1.5);
    for (var i = -6; i <= 6; i++) { sline(c, LX + i * 16, VT - 12, LX + i * 16 + 8, VT); sline(c, LX + i * 16, VB, LX + i * 16 + 8, VB + 12); }
    c.restore();
    nib(c, '#5a4a52', 3); c.beginPath(); c.arc(LX, LY, LR, 0, TAU); c.stroke();
  }
  function back(c) {
    var S = GG.cardStore('screen-bloodcells'), d = BC._dpr || 1;
    if (S.key !== d) {
      if (S.cv) { S.cv.width = S.cv.height = 1; }
      var cv = document.createElement('canvas');
      cv.width = Math.round((R - L) * d); cv.height = Math.round((BOT - TOP) * d);
      var x = cv.getContext('2d'); x.scale(d, d); x.translate(-L, -TOP); paintBack(x);
      S.cv = cv; S.key = d;
    }
    c.drawImage(S.cv, L, TOP, R - L, BOT - TOP);
  }

  /* the three kinds, each drawn round x, y */
  function redCell(c, x, y, s, a) {
    c.fillStyle = RED; ell(c, x, y, 11 * s, 9 * s, a || 0);
    c.fillStyle = DENT; ell(c, x, y, 5 * s, 4 * s, a || 0);
  }
  function whiteCell(c, x, y, s) {
    c.fillStyle = WHITE; circ(c, x, y, 15 * s);
    nib(c, '#b8a8d0', 1.5); c.beginPath(); c.arc(x, y, 15 * s, 0, TAU); c.stroke();
    c.fillStyle = NUC; circ(c, x - 5 * s, y - 2 * s, 5 * s); circ(c, x + 2 * s, y - 5 * s, 4.5 * s); circ(c, x + 4 * s, y + 4 * s, 4.5 * s);
  }
  function platelet(c, x, y, s, a) { c.fillStyle = PLATE; ell(c, x, y, 4.5 * s, 2.8 * s, a || 0); }
  /* what flows along the vessel: kind, height in it, where it starts,
     speed (lens widths a second) and a turn */
  var FLOW = [
    ['red', -28, 0.02, 0.11, 0.3], ['red', 6, 0.12, 0.13, -0.4], ['red', 30, 0.25, 0.1, 0.8], ['red', -12, 0.37, 0.12, -0.2],
    ['red', 22, 0.48, 0.11, 0.5], ['red', -32, 0.56, 0.1, -0.7], ['red', 0, 0.68, 0.13, 0.2], ['red', 28, 0.8, 0.12, -0.3],
    ['red', -20, 0.9, 0.11, 0.6], ['red', 14, 0.97, 0.1, -0.5],
    ['white', -4, 0.3, 0.07, 0], ['white', 16, 0.83, 0.065, 0],
    ['plate', 36, 0.07, 0.12, 0.4], ['plate', -36, 0.2, 0.14, -0.6], ['plate', 10, 0.44, 0.13, 0.9],
    ['plate', -24, 0.62, 0.12, -0.2], ['plate', 34, 0.74, 0.14, 0.6], ['plate', -8, 0.92, 0.13, -0.9]
  ];
  function flowX(f, t) { return LX - LR - 20 + (((f[2] + t * f[3]) % 1) + 1) % 1 * (LR * 2 + 40); }
  function lens(c, C, t, play, e) {
    var lit = play ? C.k : null, i, f, x, y;
    c.save(); c.beginPath(); c.arc(LX, LY, LR - 1.5, 0, TAU); c.clip();
    /* the platelets' plug in the gap, growing as they arrive */
    if (lit === 'plate') {
      c.fillStyle = '#f6c8cc'; c.fillRect(GAP - 12, VB, 24, 12);
      var n = Math.round(9 * e);
      for (i = 0; i < n; i++) platelet(c, GAP - 9 + (i % 3) * 9, VB + 9 - Math.floor(i / 3) * 6, 1.2, i * 0.7);
    }
    for (i = 0; i < FLOW.length; i++) {
      f = FLOW[i]; x = flowX(f, t); y = LY + f[1];
      if (f[0] === 'red') redCell(c, x, y, 1, f[4]);
      else if (f[0] === 'white') whiteCell(c, x, y, 1);
      else platelet(c, x, y, 1, f[4]);
      if (lit === f[0] && e > 0) {
        c.save(); c.globalAlpha = e;
        nib(c, GLOW, 3); c.beginPath(); c.arc(x, y, f[0] === 'white' ? 19 : f[0] === 'red' ? 14 : 8, 0, TAU); c.stroke();
        /* little bubbles of oxygen (blue) or carbon dioxide (grey) riding on the red cells */
        if (lit === 'red') { c.fillStyle = C.id === 'co2' ? '#8a8a96' : '#4aa0f0'; circ(c, x - 6, y - 11, 3); circ(c, x + 7, y - 10, 3); }
        c.restore();
      }
    }
    /* a germ that a white cell sees off: it fades away as the cell meets it */
    if (lit === 'white') {
      var w = FLOW[10], wx = flowX(w, t) + 30, gone = clamp((t - 1.2) / 1.2, 0, 1);
      c.save(); c.globalAlpha = e * (1 - gone); germ(c, wx, LY - 6, 0.6, t); c.restore();
      if (gone > 0 && gone < 1) {
        c.save(); c.globalAlpha = 1 - gone; c.fillStyle = GLOW;
        for (i = 0; i < 6; i++) circ(c, wx + Math.cos(i) * 18 * (1 + gone), LY - 6 + Math.sin(i) * 18 * (1 + gone), 2.5);
        c.restore();
      }
    }
    c.restore();
  }
  function words(c, s, x, y) {
    cfont(c, '900 15px Nunito, sans-serif');
    c.fillStyle = '#6a2a10'; c.fillText(s, x, y, 120);
  }

  /* ---------- the twelve pictures, on the left, each moving with t ---------- */
  var PX = 100, PY = 170;
  function germ(c, x, y, s, t) {
    c.fillStyle = '#5ab84a'; circ(c, x, y, 18 * s);
    nib(c, '#3a8a2a', 3 * s); c.lineCap = 'round';
    for (var i = 0; i < 8; i++) {
      var a = i / 8 * TAU + Math.sin((t || 0) * 2) * 0.1;
      sline(c, x + Math.cos(a) * 18 * s, y + Math.sin(a) * 18 * s, x + Math.cos(a) * 26 * s, y + Math.sin(a) * 26 * s);
      c.fillStyle = '#3a8a2a'; circ(c, x + Math.cos(a) * 27 * s, y + Math.sin(a) * 27 * s, 3 * s);
    }
    c.fillStyle = 'rgba(255,255,255,0.3)'; circ(c, x - 6 * s, y - 6 * s, 5 * s);
  }
  function lungs(c) {
    nib(c, '#c86a7a', 6); c.lineCap = 'round'; sline(c, PX, 84, PX, 120); sline(c, PX, 120, PX - 20, 136); sline(c, PX, 120, PX + 20, 136);
    c.fillStyle = '#e88a9a'; ell(c, PX - 30, 166, 28, 50); ell(c, PX + 30, 166, 28, 50);
    c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, PX - 38, 150, 8, 18); ell(c, PX + 22, 150, 8, 18);
  }
  var PICS = {
    oxygen: function (c, t) {
      lungs(c);
      for (var i = 0; i < 6; i++) {
        var f = ((t * 0.4 + i / 6) % 1);
        c.save(); c.globalAlpha = 1 - f * 0.5; c.fillStyle = '#4aa0f0';
        circ(c, PX + (i % 2 ? 1 : -1) * 30 * f, 60 + 110 * f, 5); c.restore();
      }
      nib(c, '#c8303c', 4); c.beginPath(); c.moveTo(PX, 222); c.quadraticCurveTo(PX + 40, 252, PX + 76, 236); c.stroke();
      c.fillStyle = '#c8303c'; poly(c, [PX + 82, 232, PX + 66, 228, PX + 72, 246]);
    },
    colour: function (c, t) {
      var b = 1 + 0.04 * Math.sin(t * 3);
      c.save(); c.translate(PX, 176); c.scale(b, b);
      c.fillStyle = '#c81e2a'; c.beginPath(); c.moveTo(0, -72); c.bezierCurveTo(10, -40, 46, -10, 46, 22); c.bezierCurveTo(46, 50, 24, 66, 0, 66); c.bezierCurveTo(-24, 66, -46, 50, -46, 22); c.bezierCurveTo(-46, -10, -10, -40, 0, -72); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, -20, 14, 8, 16, 0.3);
      c.restore();
      c.fillStyle = '#ffffff'; var s = 4 + 2 * Math.sin(t * 5);
      poly(c, [PX + 44, 98 - s, PX + 47, 98, PX + 44, 98 + s, PX + 41, 98]); poly(c, [PX + 44 - s, 98, PX + 44, 95, PX + 44 + s, 98, PX + 44, 101]);
    },
    disc: function (c, t) {
      /* seen from above, and cut through the middle */
      var a = Math.sin(t * 1.5) * 0.15;
      c.save(); c.translate(PX, 128); c.rotate(a);
      c.fillStyle = '#b8b0bc'; circ(c, 0, 0, 40); c.fillStyle = '#d8d2dc'; circ(c, 0, 0, 17);
      c.restore();
      c.fillStyle = '#b8b0bc'; c.beginPath();
      c.moveTo(PX - 52, 218); c.bezierCurveTo(PX - 52, 196, PX - 24, 198, PX, 208); c.bezierCurveTo(PX + 24, 198, PX + 52, 196, PX + 52, 218);
      c.bezierCurveTo(PX + 52, 240, PX + 24, 238, PX, 228); c.bezierCurveTo(PX - 24, 238, PX - 52, 240, PX - 52, 218); c.fill();
      nib(c, '#8a8290', 2); c.setLineDash([4, 5]); sline(c, PX, 176, PX, 198); c.setLineDash([]);
    },
    co2: function (c, t) {
      c.fillStyle = SKIN; circ(c, PX - 28, 160, 40);
      c.fillStyle = '#5a3a22'; c.beginPath(); c.arc(PX - 28, 156, 41, Math.PI * 1.05, Math.PI * 1.9); c.fill();
      c.fillStyle = '#2a2a2a'; circ(c, PX - 6, 150, 5);
      c.fillStyle = '#a8505a'; ell(c, PX + 8, 178, 6, 7);
      for (var i = 0; i < 5; i++) {
        var f = ((t * 0.5 + i / 5) % 1);
        c.save(); c.globalAlpha = 1 - f; c.fillStyle = '#9a9aa6'; circ(c, PX + 18 + 64 * f, 178 - 18 * f + Math.sin(f * 9 + i) * 6, 6 + 6 * f); c.restore();
      }
    },
    germs: function (c, t) {
      germ(c, PX - 34, 130 + Math.sin(t * 2) * 6, 0.9, t);
      germ(c, PX + 36, 200 + Math.sin(t * 2 + 1) * 6, 0.75, t);
      c.save(); c.translate(PX + 30, 118); c.rotate(0.5 + Math.sin(t * 1.5) * 0.2);
      c.fillStyle = '#9a5ac8'; GG.dr.qbox(c, -26, -9, 52, 18, 9); c.fill();
      nib(c, '#7a3aa8', 2); for (var i = -1; i <= 1; i++) sline(c, i * 14, -9, i * 14 - 4, -16);
      c.restore();
      c.save(); c.translate(PX - 30, 224); c.rotate(-0.4);
      c.fillStyle = '#9a5ac8'; GG.dr.qbox(c, -22, -8, 44, 16, 8); c.fill();
      c.restore();
    },
    antibody: function (c, t) {
      germ(c, PX, 170, 1.2, t);
      nib(c, '#3a6ad8', 5); c.lineCap = 'round';
      for (var i = 0; i < 5; i++) {
        var a = i / 5 * TAU - 0.6, f = clamp((t * 0.5 + i * 0.12) % 1.4, 0, 1), d = 92 - 46 * f;
        c.save(); c.translate(PX + Math.cos(a) * d, 170 + Math.sin(a) * d); c.rotate(a + Math.PI / 2);
        sline(c, 0, 0, 0, 14); sline(c, 0, 0, -8, -10); sline(c, 0, 0, 8, -10);
        c.restore();
      }
    },
    ill: function (c, t) {
      /* a thermometer, its column climbing, and a box of tissues */
      rect(c, '#ffffff', PX - 56, 86, 22, 150); nib(c, '#8a8a9a', 2); c.strokeRect(PX - 56, 86, 22, 150);
      var h = 60 + 70 * ((Math.sin(t * 1.2) + 1) / 2);
      c.fillStyle = '#e8384a'; c.fillRect(PX - 49, 236 - h, 8, h); circ(c, PX - 45, 244, 15);
      nib(c, '#8a8a9a', 1.5); for (var i = 0; i < 8; i++) sline(c, PX - 34, 100 + i * 16, PX - 40, 100 + i * 16);
      rect(c, '#7ab8e8', PX - 6, 190, 76, 50); c.fillStyle = '#5a98c8'; c.fillRect(PX - 6, 190, 76, 8);
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(PX + 18, 192); c.quadraticCurveTo(PX + 30, 150 + Math.sin(t * 2) * 4, PX + 46, 192); c.fill();
    },
    wall: function (c, t) {
      /* a vessel wall with a gap, and a soft blob squeezing through it */
      rect(c, '#e08a94', 24, 158, 56, 24); rect(c, '#e08a94', 120, 158, 56, 24);
      nib(c, 'rgba(150,50,70,0.4)', 2); sline(c, 24, 158, 80, 158); sline(c, 120, 158, 176, 158);
      var f = (t * 0.35) % 1, y = 96 + 150 * f, sq = Math.max(0.45, 1 - Math.max(0, 1 - Math.abs(y - 170) / 40) * 0.55);
      c.fillStyle = '#d8d0e0'; ell(c, PX, y, 22 * sq, 22 / sq * 0.9);
      nib(c, '#a89ab8', 2); c.beginPath(); c.ellipse(PX, y, 22 * sq, 22 / sq * 0.9, 0, 0, TAU); c.stroke();
      c.fillStyle = '#7a6a8a'; poly(c, [PX - 8, 238, PX + 8, 238, PX, 252]);
    },
    plug: function (c, t) {
      /* a finger with a small cut, the drops slowing as it seals */
      c.fillStyle = SKIN; GG.dr.qbox(c, PX - 30, 80, 60, 180, 30); c.fill();
      c.fillStyle = '#f4d4c0'; GG.dr.qbox(c, PX - 18, 88, 36, 34, 14); c.fill();
      nib(c, '#c81e2a', 4); c.lineCap = 'round'; sline(c, PX - 14, 170, PX + 12, 160);
      var f = (t * 0.4) % 1, n = 1 - clamp(t / 6, 0, 0.8);
      c.fillStyle = '#c81e2a'; circ(c, PX + 2, 172 + 50 * f, 6 * n);
    },
    bits: function (c, t) {
      /* a big cell with little pieces pinching off it and drifting away */
      c.fillStyle = '#c8c0d0'; circ(c, PX, 136, 44);
      c.fillStyle = '#a89ab8'; circ(c, PX - 6, 130, 16);
      for (var i = 0; i < 5; i++) {
        var f = ((t * 0.35 + i / 5) % 1), a = -0.4 + i * 0.6;
        c.save(); c.globalAlpha = 1 - f * 0.4; c.fillStyle = '#c8c0d0';
        ell(c, PX + Math.sin(a) * 40 * (1 + f), 176 + 70 * f, 7, 4.5, a); c.restore();
      }
    },
    small: function (c, t) {
      /* a ruler, and a magnifying glass over a tiny speck */
      rect(c, '#f0d890', 24, 232, 152, 22); nib(c, '#8a7a4a', 1.5);
      for (var i = 0; i <= 14; i++) sline(c, 28 + i * 10, 232, 28 + i * 10, i % 5 ? 240 : 246);
      c.fillStyle = '#6a5a7a'; circ(c, PX + 4, 214, 1.5);
      var b = Math.sin(t * 1.4) * 6;
      nib(c, '#5a4a52', 7); sline(c, PX + 40 + b, 160, PX + 70 + b, 196);
      c.fillStyle = 'rgba(220,240,255,0.7)'; circ(c, PX + 4 + b, 128, 46);
      nib(c, '#5a4a52', 5); c.beginPath(); c.arc(PX + 4 + b, 128, 46, 0, TAU); c.stroke();
      c.fillStyle = '#6a5a7a'; ell(c, PX + 4 + b, 128, 14, 8);
      nib(c, 'rgba(90,74,82,0.4)', 1.5); c.setLineDash([3, 4]); sline(c, PX + 4, 212, PX + 4 + b, 174); c.setLineDash([]);
    },
    days: function (c, t) {
      /* a calendar, its days ticked off one by one up to nine */
      rect(c, '#ffffff', 26, 86, 148, 160); rect(c, '#e8384a', 26, 86, 148, 30);
      c.fillStyle = '#ffffff'; circ(c, 56, 86, 6); circ(c, 144, 86, 6);
      var n = Math.min(9, Math.floor(t * 3) + 1);
      for (var i = 0; i < 12; i++) {
        var x = 44 + (i % 4) * 36, y = 136 + Math.floor(i / 4) * 36;
        nib(c, '#c8c0d0', 2); c.strokeRect(x - 12, y - 12, 24, 24);
        if (i < n) { nib(c, '#3a8a5a', 3.5); c.lineCap = 'round'; sline(c, x - 7, y, x - 2, y + 6); sline(c, x - 2, y + 6, x + 8, y - 7); }
      }
      cfont(c, '900 18px Nunito, sans-serif'); c.fillStyle = '#ffffff'; c.fillText(n + (n === 1 ? ' day' : ' days'), PX, 102, 120);
    }
  };
  var SAYS = { red: 'red blood cells do it', white: 'white blood cells do it', plate: 'platelets do it' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#40202a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#d8c4ca', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var e = play ? ease(clamp((t - 0.3) / 1.2, 0, 1)) : 0;
    back(c);
    PICS[C.id](c, play ? t : 0.8);
    lens(c, C, play ? t : 0.8, play, e);
    if (play) {
      c.save(); c.globalAlpha = e;
      words(c, kindOf(C.k).name.toLowerCase() + 's', LX, 64);
      c.restore();
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 314);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: each kind as it looks in the blood */
  function icon(c, id, x, y) {
    c.save();
    c.fillStyle = '#f4dc9a'; c.fillRect(x - 16, y - 16, 32, 32);
    if (id === 'red') redCell(c, x, y, 1.15);
    else if (id === 'white') whiteCell(c, x, y, 0.9);
    else { platelet(c, x - 6, y - 5, 1.2, 0.4); platelet(c, x + 6, y + 1, 1.2, -0.5); platelet(c, x - 2, y + 8, 1.2, 1.2); }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which one does it?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var BC = GG.BloodCells = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 133, 1180, -300, 5, true, 2); },
    labelOf: function () { return ['BLOOD', 'blood cell model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find which part of the blood does each job' : 'Tap to look at today\u2019s blood cards';
    },

    /* ---------- in the world ---------- */
    /* a blood cell model on a stand: a big red disc, a white ball and a
       few purple specks. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#7a6a72'; c.fillRect(-1, -14, 3, 6);
        c.fillStyle = '#d8343c'; c.beginPath(); c.ellipse(-4, -27, 14, 10, -0.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ee7078'; c.beginPath(); c.ellipse(-4, -27, 6, 4, -0.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#f6f2fc'; c.beginPath(); c.arc(11, -18, 7, 0, Math.PI * 2); c.fill();
        GG.dr.nib(c, '#b8a8d0', 1); c.stroke();
        c.fillStyle = '#7a56b0'; c.beginPath(); c.arc(10, -19, 2.6, 0, Math.PI * 2); c.arc(13, -16, 2.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#b88ad8'; c.beginPath(); c.ellipse(-14, -14, 3, 2, 0.4, 0, Math.PI * 2); c.ellipse(-9, -11, 3, 2, -0.5, 0, Math.PI * 2); c.fill();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'bc-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(BC, {
    key: 'bloodcells', pre: 'bc', per: PER_DAY, order: order, qs: QS, facts: GG.BLOOD_CELL_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Your blood is a liquid called plasma, with red blood cells, white blood cells and platelets floating in it. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it a red cell, a white cell or a platelet?';
    },
    run: 'Watch the blood\u2026', more: 'And a question about blood:',
    at: 'the blood cell model'
  });
  GG.tableBase(BC, { key: 'bloodcells', pre: 'bc', hint: 'Near here there is a blood cell model. Which part of the blood does each job on the cards?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
