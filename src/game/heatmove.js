/* Guin's Garden - v1.172: How does heat travel?

   A little table with a metal spoon in a pot, a pinwheel over a warm
   lamp, and a little red lamp shining on a block. Each day three cards
   come up, one at a time, out of twelve: a spoon in a pot on a hot stove,
   a hot pan handle, warm ground and the air just above it, cool ground at
   night, a rising bubble of warm air, a boiling pot, a puffy cloud, a
   breeze, a campfire, sunshine, a dark road and invisible warm rays. She
   says how the heat travels: by conduction, convection or radiation. Then
   the picture comes alive.
   Every fact was checked (December 2026), in NOAA's JetStream, "The
   Transfer of Heat Energy": standing by a campfire, the side nearest the
   fire warms while the other does not, and the air has nothing to do with
   it - that is radiation, the transfer of heat energy through space by
   electromagnetic radiation; infrared radiation produces the warm feeling
   on our bodies; dark coloured objects such as asphalt absorb radiant
   energy faster than light coloured ones, and radiate it faster too;
   conduction is the transfer of heat energy from one substance to another
   or within a substance - a metal spoon left in a pot heated on a stove
   soon has a hot handle, from molecule to molecule or atom to atom; it is
   very effective in metals, and air conducts heat poorly; convection is
   the transfer of heat energy in a fluid, seen as the circulation in a
   boiling liquid; air in the atmosphere acts as a fluid; the warmed ground
   makes a bubble of air warmer than the air around it, which rises and
   cools; the rising air is replaced by cooler air, which we feel as wind;
   these movements can be small, like local cumulus clouds. And in the UCAR
   Center for Science Education's "Conduction": conduction is one of the
   three main ways heat energy moves, with radiation and convection; it is
   collisions between neighbouring atoms or molecules; a frying pan over an
   open camp stove - the fire makes its molecules vibrate faster, they
   collide with their neighbours, and the heat reaches the rest of the pan,
   so a metal handle gets hot; metals are good conductors of heat, air and
   water are poor ones, called insulators, so many pans have insulated
   handles; in the day sunlight heats the ground, which heats the air
   directly above it by conduction, only a few centimetres up, and at night
   heat flows from the warmer air down into the cooler ground.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.heatmove = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'cond', 'conv' or
   'rad'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3015;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cond', name: 'Conduction', secret: 'Atom to atom', col: '#e8803a' },
    { id: 'conv', name: 'Convection', secret: 'Carried by a fluid', col: '#3aa0d8' },
    { id: 'rad', name: 'Radiation', secret: 'Through space', col: '#e8c030' }
  ];
  var CARDS = [
    { id: 'spoon', k: 'cond', name: 'A spoon in a pot', ask: 'A metal spoon left standing in a pot on a hot stove, its handle soon getting hot.',
      says: 'Conduction! Heat passes from atom to atom along the metal, so after a short time the spoon\u2019s handle gets hot.' },
    { id: 'pan', k: 'cond', name: 'A hot pan handle', ask: 'The metal handle of a pan over a camp stove getting too hot to touch.',
      says: 'Conduction! The fire makes the pan\u2019s molecules vibrate faster, and they bump their neighbours, all the way along to the handle.' },
    { id: 'ground', k: 'cond', name: 'Warm ground', ask: 'Sunny ground warming the air just above it, only a few centimetres up.',
      says: 'Conduction! In the day the ground heats the air right above it. Air is a poor conductor, so it only reaches a few centimetres up.' },
    { id: 'night', k: 'cond', name: 'Cool ground at night', ask: 'At night, warmer air passing its heat down into the cooler ground.',
      says: 'Conduction! At night the ground cools, and heat flows from the warmer air just above it into the cooler ground.' },
    { id: 'bubble', k: 'conv', name: 'A rising bubble', ask: 'A bubble of warm air rising up from the sunny ground.',
      says: 'Convection! The ground warms the air above it into a bubble warmer than the air around it, and the bubble rises.' },
    { id: 'boil', k: 'conv', name: 'A boiling pot', ask: 'Liquid going round and round in a pot as it boils.',
      says: 'Convection! Convection carries heat through a fluid, like the liquid going round and round in a boiling pot.' },
    { id: 'cloud', k: 'conv', name: 'A puffy cloud', ask: 'Warm air rising and cooling, making a small puffy cumulus cloud.',
      says: 'Convection! Rising bubbles of warm air can make small cumulus clouds.' },
    { id: 'wind', k: 'conv', name: 'A breeze', ask: 'Cooler air moving in to take the place of warm air that has risen.',
      says: 'Convection! As warm air rises, cooler air moves in to take its place, and we feel it as wind.' },
    { id: 'fire', k: 'rad', name: 'By a campfire', ask: 'Standing by a campfire, the side of you nearest the fire getting warm.',
      says: 'Radiation! The side nearest the fire warms while the other side does not, and the air in between has nothing to do with it.' },
    { id: 'sun', k: 'rad', name: 'Sunshine', ask: 'The Sun\u2019s heat reaching the Earth, all the way across space.',
      says: 'Radiation! Radiation carries heat energy through space, from the Sun to the Earth.' },
    { id: 'road', k: 'rad', name: 'A dark road', ask: 'A dark road soaking up sunshine faster than the pale ground beside it.',
      says: 'Radiation! Dark things like a road absorb the Sun\u2019s energy faster than light-coloured things, and give it off faster too.' },
    { id: 'infra', k: 'rad', name: 'Invisible warm rays', ask: 'Invisible infrared light, giving you a warm feeling on your skin.',
      says: 'Radiation! It is infrared radiation that makes the warm feeling on our bodies.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'metal', q: 'Which of these is a good conductor of heat?',
      opts: ['Metal', 'Air', 'Water'], right: 0,
      why: 'Metals are good conductors of heat. Air and water are poor conductors.' },
    { id: 'insul', q: 'Things that conduct heat poorly, like air, are called...',
      opts: ['insulators', 'magnets', 'engines'], right: 0,
      why: 'Air and water are poor conductors of heat, and are called insulators.' },
    { id: 'fluid', q: 'Convection carries heat through...',
      opts: ['a fluid, like air', 'a solid block of stone', 'a sheet of paper'], right: 0,
      why: 'Convection is how heat moves through a fluid, and the air acts as a fluid.' },
    { id: 'space', q: 'Which way can heat travel across empty space?',
      opts: ['Radiation', 'Conduction', 'Convection'], right: 0,
      why: 'Radiation carries heat energy through space, like the Sun\u2019s heat reaching the Earth.' },
    { id: 'handle', q: 'Why do many pans have insulated handles?',
      opts: ['Metal conducts heat well', 'To make them heavier', 'To make them shiny'], right: 0,
      why: 'Metals are good conductors of heat, so a metal handle would get hot. Many pans have insulated handles.' },
    { id: 'dark', q: 'Which warms up faster in the sunshine?',
      opts: ['A dark road', 'A white wall', 'A pale stone'], right: 0,
      why: 'Dark things absorb the Sun\u2019s energy faster than light-coloured things.' },
    { id: 'rise', q: 'What does a bubble of warm air near the ground do?',
      opts: ['It rises', 'It sinks', 'It freezes'], right: 0,
      why: 'A bubble of air warmer than the air around it rises, and cools as it goes.' },
    { id: 'infra', q: 'Which kind of light makes the warm feeling on your skin?',
      opts: ['Infrared', 'Ultraviolet', 'Green light'], right: 0,
      why: 'It is infrared radiation that makes the warm feeling on our bodies.' }
  ];
  GG.HEATMOVE_FACTS = [
    'Heat moves from place to place in three main ways: conduction, convection and radiation.',
    'Conduction passes heat from atom to atom, or molecule to molecule. A metal spoon left in a pot on a hot stove soon has a hot handle.',
    'Metals are good conductors of heat. Air and water are poor conductors, called insulators, and many pans have insulated handles.',
    'In the day the sunny ground warms the air just above it by conduction, only a few centimetres up.',
    'Convection carries heat through a fluid, like air or a boiling liquid. Warm air rises, and cooler air moves in to take its place, which we feel as wind.',
    'Rising bubbles of warm air can make small puffy cumulus clouds.',
    'Radiation carries heat through space, from the Sun to the Earth. By a campfire, the side of you nearest the fire gets warm, and the air has nothing to do with it.',
    'It is infrared radiation that makes the warm feeling on our bodies.',
    'Dark things like roads soak up the Sun\u2019s energy faster than light-coloured things, and give it off faster too.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('heatmove-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  /* warm colour from cool (0) to hot (1) */
  function warm(h, a) {
    var r = Math.round(90 + 165 * h), g = Math.round(110 + 40 * h - 60 * h * h), b = Math.round(200 - 170 * h);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + (a == null ? 1 : a) + ')';
  }
  /* a wavy ray from (x0,y0) to (x1,y1), dashes moving along it */
  function ray(c, x0, y0, x1, y1, t, col) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, i;
    nib(c, col, 3); c.beginPath();
    for (i = 0; i <= 24; i++) { var u = i / 24, w = Math.sin(u * 18 - t * 9) * 4; var x = x0 + dx * u - uy * w, y = y0 + dy * u + ux * w; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
    c.stroke();
  }
  function cloud(c, x, y, s, col) {
    c.fillStyle = col;
    oval(c, x, y, 40 * s, 15 * s); oval(c, x - 22 * s, y - 7 * s, 20 * s, 16 * s); oval(c, x + 4 * s, y - 16 * s, 24 * s, 20 * s); oval(c, x + 26 * s, y - 5 * s, 18 * s, 13 * s);
  }
  function flame(c, x, y, s, t) {
    var f = 1 + 0.12 * Math.sin(t * 11);
    c.fillStyle = '#e8501a'; pen(c, x - 18 * s, y); c.quadraticCurveTo(x - 20 * s, y - 30 * s * f, x, y - 52 * s * f); c.quadraticCurveTo(x + 20 * s, y - 30 * s * f, x + 18 * s, y); shut(c);
    c.fillStyle = '#f8c030'; pen(c, x - 9 * s, y); c.quadraticCurveTo(x - 10 * s, y - 18 * s * f, x, y - 30 * s * f); c.quadraticCurveTo(x + 10 * s, y - 18 * s * f, x + 9 * s, y); shut(c);
  }
  function stove(c, x, y) {
    rect(c, '#5a5a62', x - 70, y, 140, 16); rect(c, '#3a3a40', x - 60, y + 16, 8, 30); rect(c, '#3a3a40', x + 52, y + 16, 8, 30);
  }
  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y, h;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'spoon':
        rect(c, '#f4ece0', 10, 40, 400, 296);
        stove(c, 200, 262);
        rect(c, '#8a8a96', 130, 146, 140, 92); rect(c, '#a8a8b4', 124, 140, 152, 10);
        flame(c, 175, 262, 0.45, t); flame(c, 225, 262, 0.45, t + 1);
        h = e > 0 ? e : 0;
        for (i = 0; i < 10; i++) { u = i / 9; var hh = clamp(h * 1.6 - u, 0, 1); c.fillStyle = warm(0.15 + 0.85 * hh); x = 230 + u * 64; y = 210 - u * 120; circ(c, x, y, 7); }
        nib(c, 'rgba(60,60,70,0.4)', 2); sline(c, 230, 210, 294, 90);
        if (e > 0) for (i = 0; i < 6; i++) { u = ((t * 0.5 + i / 6) % 1) * h; c.fillStyle = 'rgba(255,90,40,0.8)'; circ(c, 230 + u * 64, 210 - u * 120, 3); }
        break;
      case 'pan':
        rect(c, '#c8e0f0', 10, 40, 400, 200); rect(c, '#9a8a6a', 10, 240, 400, 96);
        rect(c, '#6a6a72', 120, 246, 90, 10); rect(c, '#4a4a52', 126, 256, 6, 40); rect(c, '#4a4a52', 198, 256, 6, 40);
        flame(c, 165, 246, 0.55, t);
        c.fillStyle = '#5a5a64'; oval(c, 165, 222, 58, 12);
        h = e > 0 ? e : 0;
        for (i = 0; i < 12; i++) { u = i / 11; c.fillStyle = warm(0.2 + 0.8 * clamp(h * 1.5 - u, 0, 1)); circ(c, 223 + u * 120, 220 - u * 20, 6); }
        if (e > 0) { nib(c, 'rgba(255,120,60,' + (0.5 * h).toFixed(3) + ')', 2); for (i = 0; i < 3; i++) { y = 200 - i * 8 - ((t * 20) % 8); sline(c, 330, y, 336, y - 6); } }
        break;
      case 'ground':
        rect(c, '#bfe4f8', 10, 40, 400, 210); rect(c, '#b88a5a', 10, 250, 400, 86);
        c.fillStyle = '#f8d040'; circ(c, 70, 84, 24);
        nib(c, 'rgba(248,208,64,0.7)', 3); for (i = 0; i < 4; i++) sline(c, 90 + i * 10, 104 + i * 6, 110 + i * 34, 240);
        h = e > 0 ? e : 0.2;
        for (i = 0; i < 30; i++) { x = 20 + (i * 37) % 380; y = 244 - (i % 5) * 6 - (e > 0 ? Math.sin(t * 6 + i) * 2 : 0); c.fillStyle = warm(clamp(h - (i % 5) * 0.18, 0.1, 1), 0.85); circ(c, x, y, 4); }
        c.fillStyle = '#2a4a6a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('only a few centimetres up', 270, 198);
        break;
      case 'night':
        rect(c, '#1e2850', 10, 40, 400, 210); rect(c, '#5a4a3a', 10, 250, 400, 86);
        c.fillStyle = '#f4f0d0'; circ(c, 340, 86, 18); c.fillStyle = '#1e2850'; circ(c, 348, 80, 16);
        for (i = 0; i < 30; i++) { x = 20 + (i * 37) % 380; y = 232 - (i % 5) * 6; c.fillStyle = warm(0.55 - (i % 5) * 0.02, 0.7); circ(c, x, y, 4); }
        if (e > 0) for (i = 0; i < 8; i++) { u = (t * 0.6 + i / 8) % 1; x = 40 + i * 48; c.fillStyle = 'rgba(255,140,70,' + (0.8 * (1 - u)).toFixed(3) + ')'; circ(c, x, 236 + u * 30, 3.5); }
        break;
      case 'bubble':
        rect(c, '#bfe4f8', 10, 40, 400, 230); rect(c, '#7ab85a', 10, 270, 400, 66);
        c.fillStyle = '#f8d040'; circ(c, 360, 80, 22);
        u = e > 0 ? clamp((t - 0.2) / 2.6, 0, 1) : 0;
        x = 200; y = 250 - u * 170; var R = 30 + u * 6;
        c.fillStyle = warm(0.75 - 0.4 * u, 0.55); circ(c, x, y, R);
        nib(c, 'rgba(255,255,255,0.8)', 2); c.beginPath(); c.arc(x, y, R, 0, TAU); c.stroke();
        if (e > 0) { nib(c, 'rgba(255,255,255,0.7)', 3); for (i = -1; i <= 1; i += 2) { sline(c, x + i * 60, y + 50, x + i * 60, y + 20); poly(c, [x + i * 60 - 6, y + 26, x + i * 60, y + 16, x + i * 60 + 6, y + 26]); } }
        break;
      case 'boil':
        rect(c, '#f4ece0', 10, 40, 400, 296);
        stove(c, 200, 282); flame(c, 180, 282, 0.5, t); flame(c, 220, 282, 0.5, t + 1);
        rect(c, '#8a8a96', 110, 140, 180, 142); rect(c, '#bfe0f4', 118, 156, 164, 122);
        for (i = 0; i < 14; i++) {
          u = ((e > 0 ? t * 0.35 : 0) + i / 14) % 1; var a = u * TAU, side = i % 2 ? 1 : -1;
          x = 200 + side * (40 + Math.cos(a) * 30); y = 216 - Math.sin(a) * 46;
          c.fillStyle = warm(0.5 - 0.4 * Math.sin(a), 0.85); circ(c, x, y, 5);
        }
        if (e > 0) { c.fillStyle = 'rgba(255,255,255,0.8)'; for (i = 0; i < 6; i++) { u = (t * 0.8 + i / 6) % 1; circ(c, 140 + i * 24, 272 - u * 110, 3 + u * 2); } }
        break;
      case 'cloud':
        rect(c, '#bfe4f8', 10, 40, 400, 240); rect(c, '#7ab85a', 10, 280, 400, 56);
        u = e > 0 ? clamp((t - 0.2) / 2.6, 0, 1) : 0;
        for (i = 0; i < 5; i++) { var uu = (e > 0 ? (t * 0.3 + i / 5) % 1 : i / 5 * 0.6); c.fillStyle = warm(0.7 - 0.5 * uu, 0.45 * (1 - uu)); circ(c, 200 + Math.sin(i * 2) * 20, 270 - uu * 170, 14 + uu * 8); }
        cloud(c, 200, 96, 0.6 + 0.8 * u, 'rgba(255,255,255,' + (0.5 + 0.5 * u).toFixed(3) + ')');
        break;
      case 'wind':
        rect(c, '#bfe4f8', 10, 40, 400, 240); rect(c, '#7ab85a', 10, 280, 400, 56);
        c.fillStyle = warm(0.75, 0.4); circ(c, 290, 150 - (e > 0 ? ((t * 20) % 40) : 0), 30);
        nib(c, '#2a7a2a', 3); for (i = 0; i < 12; i++) { x = 30 + i * 18; var bend = e > 0 ? 6 + 4 * Math.sin(t * 6 + i) : 0; sline(c, x, 282, x + bend, 266); }
        if (e > 0) {
          nib(c, 'rgba(90,150,220,0.9)', 3);
          for (i = 0; i < 3; i++) { u = (t * 0.5 + i / 3) % 1; x = 30 + u * 230; y = 230 + i * 14; sline(c, x, y, x + 40, y); poly(c, [x + 40, y - 6, x + 50, y, x + 40, y + 6]); }
          nib(c, 'rgba(240,140,80,0.8)', 3); sline(c, 290, 200, 290, 110); c.fillStyle = 'rgba(240,140,80,0.8)'; poly(c, [282, 116, 290, 102, 298, 116]);
        }
        break;
      case 'fire':
        rect(c, '#1e2448', 10, 40, 400, 230); rect(c, '#3a4a2a', 10, 270, 400, 66);
        nib(c, '#6a4a2a', 6); sline(c, 120, 290, 180, 270); sline(c, 120, 270, 180, 290);
        flame(c, 150, 278, 1, t);
        x = 300; y = 250;
        rect(c, e > 0 ? warm(0.3 + 0.6 * e) : '#7a8aa8', x - 22, y - 90, 18, 70);
        rect(c, '#5a6a88', x - 4, y - 90, 18, 70);
        c.fillStyle = '#f0c8a0'; circ(c, x - 4, y - 108, 16);
        rect(c, '#3a4058', x - 18, y - 20, 12, 40); rect(c, '#3a4058', x - 2, y - 20, 12, 40);
        if (e > 0) for (i = 0; i < 3; i++) ray(c, 180, 220 + i * 16, 272, 200 + i * 16, t + i, 'rgba(255,170,60,' + (0.7 * e).toFixed(3) + ')');
        break;
      case 'sun':
        rect(c, '#060a1e', 10, 40, 400, 296);
        for (i = 0; i < 24; i++) { c.fillStyle = 'rgba(255,255,240,0.6)'; circ(c, 20 + (i * 53) % 380, 50 + (i * 31) % 270, 1 + (i % 3) * 0.5); }
        c.fillStyle = '#f8c030'; circ(c, 60, 110, 40); c.fillStyle = 'rgba(248,192,48,0.25)'; circ(c, 60, 110, 56);
        c.fillStyle = '#2a6ab0'; circ(c, 340, 250, 46); c.fillStyle = '#4a9a5a'; oval(c, 326, 236, 16, 12, 0.4); oval(c, 356, 262, 12, 9, -0.3);
        if (e > 0) for (i = 0; i < 3; i++) ray(c, 104, 120 + i * 14, 300, 224 + i * 14, t + i * 0.7, 'rgba(255,210,90,' + (0.8 * e).toFixed(3) + ')');
        break;
      case 'road':
        rect(c, '#bfe4f8', 10, 40, 400, 170); rect(c, '#e8dcc0', 10, 210, 400, 126);
        c.fillStyle = '#3a3a40'; poly(c, [170, 210, 250, 210, 330, 336, 90, 336]);
        c.fillStyle = '#f8d040'; circ(c, 350, 80, 24);
        h = e > 0 ? e : 0;
        for (i = 0; i < 5; i++) { nib(c, 'rgba(255,200,120,' + (0.6 * h * (0.5 + 0.5 * Math.sin(t * 4 + i))).toFixed(3) + ')', 2.5); c.beginPath(); for (u = 0; u <= 1.001; u += 0.1) { x = 150 + i * 30 + Math.sin(u * 10 + t * 5) * 4; y = 300 - u * 80; if (u === 0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); }
        if (e > 0) for (i = 0; i < 2; i++) ray(c, 330, 104, 200 + i * 60, 240, t + i, 'rgba(255,210,90,' + (0.6 * e).toFixed(3) + ')');
        break;
      default:
        rect(c, '#2a2030', 10, 40, 400, 296);
        rect(c, '#5a5a62', 40, 150, 70, 100); rect(c, 'rgba(255,80,40,' + (e > 0 ? 0.6 + 0.3 * Math.sin(t * 5) : 0.35).toFixed(3) + ')', 48, 160, 54, 80);
        /* an open hand held up to the heater */
        c.fillStyle = '#f0c8a0';
        for (i = 0; i < 4; i++) oval(c, 306 + i * 16, 150 - (i === 1 || i === 2 ? 8 : 0), 7.5, 24);
        oval(c, 330, 214, 34, 44); oval(c, 292, 222, 9, 22, -0.6); rect(c, '#f0c8a0', 312, 250, 36, 50);
        if (e > 0) {
          c.fillStyle = 'rgba(255,140,90,' + (0.35 * e).toFixed(3) + ')'; oval(c, 330, 200, 42, 64);
          for (i = 0; i < 4; i++) ray(c, 112, 170 + i * 20, 282, 160 + i * 22, t + i * 0.5, 'rgba(255,90,60,' + (0.55 * e).toFixed(3) + ')');
        }
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#5a3a2e'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8a070', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    picture(c, C, play ? t : 0, play ? clamp((t - 0.3) / 0.6, 0, 1) : 0);
    c.restore();
  }

  /* the key at the side: the three ways, each with its little sign, the one it is lit up */
  function sign(c, id, x, y, t) {
    var i;
    if (id === 'cond') { for (i = 0; i < 5; i++) { c.fillStyle = warm(1 - i / 5); circ(c, x - 20 + i * 10, y, 4.5); } }
    else if (id === 'conv') { nib(c, '#3aa0d8', 3); c.beginPath(); c.ellipse(x, y, 18, 11, 0, 0.3, TAU - 0.3); c.stroke(); c.fillStyle = '#3aa0d8'; poly(c, [x + 16, y - 9, x + 22, y - 2, x + 12, y - 1]); }
    else { nib(c, '#e8a020', 2.5); c.beginPath(); for (i = 0; i <= 12; i++) { var xx = x - 22 + i * 4, yy = y + Math.sin(i * 1.4) * 5; if (i) c.lineTo(xx, yy); else c.moveTo(xx, yy); } c.stroke(); }
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#3a2a20'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('How does it travel?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 150 + i * 62, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 26, 156, 54);
      sign(c, K.id, 508, y - 8, 0);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.name, 508, y + 14, 150);
    }
    c.fillStyle = '#3a2a20'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var HM = GG.HeatMove = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, heatmove: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 99, 1180, 300, 5, true, 2); },
    labelOf: function () { return ['HEAT', 'heat table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out how heat travels' : 'Tap to look at today\u2019s heat cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a pot and its spoon, and a little red lamp. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        rect(c, '#8a8a96', -16, -24, 14, 10); rect(c, '#a8a8b4', -17, -25.5, 16, 2);
        GG.dr.nib(c, '#c8c8d0', 1.4); GG.dr.sline(c, -6, -25, -1, -34);
        rect(c, '#5a5a62', 6, -28, 10, 14); rect(c, '#e8503a', 7.5, -26.5, 7, 7);
        c.fillStyle = 'rgba(255,120,60,0.35)'; circ(c, 11, -23, 7);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('hm-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(HM, {
    key: 'heatmove', pre: 'hm', per: PER_DAY, order: order, qs: QS, facts: GG.HEATMOVE_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Heat moves in three main ways: conduction, convection and radiation. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' How does the heat travel?';
    },
    run: 'Watch the heat\u2026', more: 'And a question about heat:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the heat table: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(HM, { key: 'heatmove', pre: 'hm', hint: 'Near here there is a little table with a pot, a spoon and a little red lamp. How does the heat travel on each card?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
