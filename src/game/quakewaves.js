/* Guin's Garden - v1.198: P wave, S wave or surface wave?

   A seismograph on a stand: a little drum of paper turning under a pen,
   with a zigzag line drawn on it. Each day three cards come up, one at a
   time, out of twelve: the first wave to arrive, rock squeezed and
   stretched, a wave through water, the sounds you hear, the second wave
   to arrive, a shaken rope, a wave stopped by molten rock, the shadow on
   the far side of the Earth, the last wave to arrive, the biggest shaking,
   ground rolling like the sea and ground shaking side to side. She says
   whether it is a P wave, an S wave or a surface wave. Then the picture
   shows the wave on its way.
   Every fact was checked (December 2026):
   - USGS Earthquake Hazards Program, "Body waves inside the earth" (the
     1906 earthquake pages): in P or compressional waves the rock vibrates
     in the direction the wave travels; P waves travel fastest and are the
     first to arrive; sound waves are P waves at a high enough frequency to
     hear with your ear; in S or shear waves the rock moves across the
     direction the wave travels, like shaking a rope tied down at one or
     both ends; in rock, S waves travel at about 60% of the speed of P
     waves and always arrive after them; the slowest and last to arrive
     are surface waves, which are generally the largest recorded from an
     earthquake; Love waves are named after A.E.H. Love.
   - British Geological Survey, "How are earthquakes detected?": a
     seismogram is a record of the ground motions caused by seismic waves,
     made by a seismograph or seismometer; P-waves are a series of
     compressions and dilations along the direction of travel, the P for
     primary because they travel fastest, about 5 to 7 km/s in the crust,
     and they pass through liquids and gases; S stands for shear or
     secondary; S-waves do not travel through fluids (the liquid outer
     core, air, water or magma); there are two kinds of surface wave: Love
     waves move the ground side to side and Rayleigh waves move it in a
     way like water waves; surface waves arrive last, and they cause the
     shaking that makes buildings fail and fall.
   - IRIS (Incorporated Research Institutions for Seismology), "Seismic
     Wave Motions: 4 waves animated": P waves move through both liquid and
     solid rock; S waves will not travel through liquids like water, molten
     rock or the Earth's outer core; Love waves move parallel to the
     Earth's surface and across the direction the wave travels.
   - Natural Resources Canada, "Seismic Waves": Rayleigh waves follow the
     surface of the Earth, where P and S waves travel deep in the Earth.
   - Steven Earle, Physical Geology (BCcampus, CC BY 4.0), 9.1: S-waves do
     not travel through the liquid outer core, so they leave a shadow on
     Earth's far side.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.quakewaves = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3795;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'p', name: 'P wave', short: 'P wave', secret: 'Pushes and pulls' },
    { id: 's', name: 'S wave', short: 'S wave', secret: 'Shakes across' },
    { id: 'surface', name: 'Surface wave', short: 'Surface', secret: 'Rolls along the top' }
  ];
  var CARDS = [
    { id: 'first', k: 'p', name: 'First to arrive', look: 'first', ask: 'The fastest earthquake wave of all, so it is always the first to reach a seismograph.',
      says: 'P wave! P stands for primary. It travels fastest, so it is the first to arrive.' },
    { id: 'squeeze', k: 'p', name: 'Push and pull', look: 'squeeze', ask: 'It squeezes and stretches the rock, back and forth along the way the wave is going.',
      says: 'P wave! It pushes and pulls the rock in the same direction the wave travels.' },
    { id: 'water', k: 'p', name: 'Through water', look: 'water', ask: 'It can travel through liquids like water and molten rock, as well as through solid rock.',
      says: 'P wave! It can pass through solid rock, through liquids and even through the air.' },
    { id: 'sound', k: 'p', name: 'Sound is one', look: 'sound', ask: 'The sounds you hear travel as this same kind of wave, only with much quicker wiggles.',
      says: 'P wave! Sound waves are P waves that wiggle quickly enough for your ears to hear.' },
    { id: 'second', k: 's', name: 'Second to arrive', look: 'second', ask: 'It moves through rock at a bit more than half the speed of the fastest wave, so it always comes second.',
      says: 'S wave! In rock it travels at about 60% of the speed of a P wave, so it always arrives after it.' },
    { id: 'rope', k: 's', name: 'Like a shaken rope', look: 'rope', ask: 'It shakes the rock up and down or side to side, across the way it is going, like a rope tied at one end.',
      says: 'S wave! It shakes the rock across the way the wave travels, like a wiggled rope.' },
    { id: 'stopped', k: 's', name: 'Stopped by liquid', look: 'stopped', ask: 'Water and molten rock stop it: this wave cannot travel through liquids at all.',
      says: 'S wave! S waves cannot travel through liquids, like water or molten rock.' },
    { id: 'shadow', k: 's', name: 'A shadow far away', look: 'shadow', ask: 'It never reaches the far side of the Earth, because the Earth\u2019s liquid outer core stops it.',
      says: 'S wave! The liquid outer core stops S waves, leaving a shadow on the far side of the Earth.' },
    { id: 'last', k: 'surface', name: 'Last to arrive', look: 'last', ask: 'The slowest earthquake wave, so it is always the last to reach a seismograph.',
      says: 'Surface wave! Surface waves are the slowest, so they arrive last.' },
    { id: 'biggest', k: 'surface', name: 'The biggest shaking', look: 'biggest', ask: 'Usually the biggest shaking an earthquake makes, the kind that can make buildings fall.',
      says: 'Surface wave! Surface waves usually make the biggest shaking, the kind that makes buildings fall.' },
    { id: 'roll', k: 'surface', name: 'Rolling like the sea', look: 'roll', ask: 'It travels only along the top of the ground, rolling it up and down like a wave on the sea.',
      says: 'Surface wave! A Rayleigh wave rolls the ground along, like a wave on water.' },
    { id: 'side', k: 'surface', name: 'Side to side on top', look: 'side', ask: 'It travels only along the top of the ground, shaking it from side to side.',
      says: 'Surface wave! A Love wave shakes the ground from side to side as it travels along the top.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'first', q: 'Which earthquake wave arrives first?',
      opts: ['The P wave', 'The S wave', 'The surface wave'], right: 0,
      why: 'P waves travel fastest, so they are the first to arrive. The P stands for primary.' },
    { id: 'liquid', q: 'Which wave cannot travel through liquids?',
      opts: ['The S wave', 'The P wave', 'Neither of them'], right: 0,
      why: 'S waves cannot travel through liquids like water or molten rock. P waves can.' },
    { id: 'sound', q: 'The sounds you hear travel as which kind of wave?',
      opts: ['P waves', 'S waves', 'Surface waves'], right: 0,
      why: 'Sound waves are P waves that wiggle quickly enough for your ears to hear.' },
    { id: 'slowest', q: 'Which earthquake waves are the slowest?',
      opts: ['Surface waves', 'P waves', 'S waves'], right: 0,
      why: 'Surface waves are the slowest, so they are the last to arrive.' },
    { id: 'biggest', q: 'Which waves usually make the biggest shaking?',
      opts: ['Surface waves', 'P waves', 'Sound waves'], right: 0,
      why: 'Surface waves usually make the biggest shaking, the kind that can make buildings fall.' },
    { id: 'core', q: 'What stops S waves deep inside the Earth?',
      opts: ['The liquid outer core', 'The solid crust', 'Nothing at all'], right: 0,
      why: 'S waves cannot get through the liquid outer core, so they leave a shadow on the far side of the Earth.' },
    { id: 'tool', q: 'What records the shaking from earthquake waves?',
      opts: ['A seismograph', 'A thermometer', 'A rain gauge'], right: 0,
      why: 'A seismograph records the shaking. Its record is called a seismogram.' },
    { id: 'rope', q: 'Shaking a rope tied at one end is like which wave?',
      opts: ['An S wave', 'A P wave', 'A surface wave'], right: 0,
      why: 'S waves shake the rock across the way they travel, like a wiggled rope.' }
  ];
  GG.QUAKE_WAVE_FACTS = [
    'An earthquake sends waves of shaking through the ground. They are called seismic waves.',
    'A seismograph records the shaking from earthquake waves. Its record is called a seismogram.',
    'P waves travel fastest, so they are the first to arrive. The P stands for primary.',
    'P waves squeeze and stretch the rock along the way they travel. They can pass through solid rock, liquids and even the air.',
    'Sound waves are P waves that wiggle quickly enough for your ears to hear.',
    'In the Earth\u2019s crust, P waves travel about 5 to 7 kilometres every second.',
    'S waves shake the rock across the way they travel, like a rope wiggled at one end. The S stands for secondary or shear.',
    'In rock, S waves travel at about 60% of the speed of P waves, so they always arrive after them.',
    'S waves cannot travel through liquids like water or molten rock. The Earth\u2019s outer core is liquid, so S waves leave a shadow on the far side of the Earth.',
    'Surface waves travel only along the top of the ground. They are the slowest, so they arrive last.',
    'Surface waves usually make the biggest shaking, the kind that can make buildings fall.',
    'There are two kinds of surface wave. Love waves shake the ground from side to side, and Rayleigh waves roll it along like waves on water.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('quakewaves', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var GY = 120;            /* the top of the ground in the cut-away pictures */
  /* the cut-away: sky, grass, then layers of rock */
  function ground(c, surf) {
    rect(c, '#bfe0f4', L, TOP, R - L, GY - TOP + 4);
    rect(c, '#9a7650', L, GY, R - L, BOT - GY);
    c.fillStyle = '#8a6844'; c.fillRect(L, 196, R - L, 40);
    c.fillStyle = '#7a5c3c'; c.fillRect(L, 270, R - L, BOT - 270);
    if (!surf) { rect(c, '#6a9a4a', L, GY, R - L, 8); }
  }
  /* the earthquake, deep down at the left: a little burst */
  function quake(c, x, y, glow) {
    c.fillStyle = 'rgba(255,200,80,' + (0.35 + 0.4 * glow) + ')'; circ(c, x, y, 14 + 6 * glow);
    c.fillStyle = '#e8502e';
    var p = [];
    for (var i = 0; i < 16; i++) { var a = i / 16 * TAU, r = i % 2 ? 5 : 11; p.push(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    poly(c, p);
  }
  /* a wave front leaving the earthquake at x0 and travelling right: how far
     it has got by time t, and how strongly a point at x moves */
  function front(t, sp) { return 20 + sp * t; }
  function amp(x, f) { return clamp((f - x) / 30, 0, 1); }
  /* rows of little dots in the rock, each moved by the wave */
  function dots(c, kind, t, play, opts) {
    opts = opts || {};
    var f = play ? front(t, 150) : -99, x, y, dx, dy, a, ph;
    for (var r = 0; r < 6; r++) {
      y = 150 + r * 30;
      for (var i = 0; i < 16; i++) {
        x = 34 + i * 24;
        a = amp(x, f); ph = TAU * (x / 96 - t * 1.4);
        if (opts.stop && x > opts.stop) a = 0;
        dx = 0; dy = 0;
        if (kind === 'p') dx = 9 * a * Math.sin(ph);
        else if (kind === 's') dy = 9 * a * Math.sin(ph);
        var liquid = opts.band && x > opts.band[0] && x < opts.band[1];
        c.fillStyle = liquid ? 'rgba(255,255,255,0.85)' : '#4a3424';
        circ(c, x + dx, y + dy, 3.4);
        if (opts.lines && r === 0) { nib(c, 'rgba(74,52,36,0.5)', 2); sline(c, x + dx, 140, x + dx, 310); }
      }
    }
  }
  /* an arrow along the ground and the words for it */
  function arrow(c, x1, y, x2, s) {
    nib(c, '#ffffff', 3); sline(c, x1, y, x2, y);
    c.fillStyle = '#ffffff'; poly(c, [x2 + 10, y, x2 - 2, y - 7, x2 - 2, y + 7]);
    if (s) { cfont(c, '800 15px Nunito, sans-serif'); c.fillText(s, (x1 + x2) / 2, y - 14, 240); }
  }
  /* a little house; tilt in radians */
  function house(c, x, y, tilt, sc) {
    sc = sc || 1;
    c.save(); c.translate(x, y); c.rotate(tilt || 0); c.scale(sc, sc);
    rect(c, '#f4ecd8', -18, -26, 36, 26);
    c.fillStyle = '#c8503a'; poly(c, [-23, -25, 0, -44, 23, -25]);
    rect(c, '#7a5038', -5, -14, 10, 14);
    rect(c, '#8ec8ea', 8, -21, 7, 7);
    c.restore();
  }
  function tree(c, x, y, lean) {
    c.save(); c.translate(x, y); c.rotate(lean || 0);
    rect(c, '#7a5a3a', -3, -22, 6, 22);
    c.fillStyle = '#4e8a3a'; circ(c, 0, -32, 14); circ(c, -8, -24, 9); circ(c, 8, -24, 9);
    c.restore();
  }
  /* the seismograph's paper and the line its pen draws: quiet, then small
     quick wiggles (P), bigger ones (S) and the biggest, slowest (surface) */
  var PA = 120, SA = 205, UA = 285;
  function traceY(x) {
    var y = 0;
    if (x < PA) y = Math.sin(x * 1.7) * 0.8;
    else if (x < SA) y = 9 * Math.min(1, (x - PA) / 10) * Math.sin((x - PA) * 1.05) * (1 - 0.4 * (x - PA) / (SA - PA));
    else if (x < UA) y = 22 * Math.min(1, (x - SA) / 10) * Math.sin((x - SA) * 0.62) * (1 - 0.3 * (x - SA) / (UA - SA));
    else y = 50 * Math.min(1, (x - UA) / 18) * Math.sin((x - UA) * 0.3) * (1 - 0.35 * (x - UA) / (R - 20 - UA));
    return y;
  }
  function seismogram(c, which, t, play) {
    rect(c, '#e8e4d8', L, TOP, R - L, BOT - TOP);
    rect(c, '#fffdf4', 24, 64, 372, 200);
    nib(c, 'rgba(120,150,190,0.35)', 1);
    for (var gx = 24; gx <= 396; gx += 31) sline(c, gx, 64, gx, 264);
    for (var gy = 64; gy <= 264; gy += 25) sline(c, 24, gy, 396, gy);
    var hl = which === 'first' ? [PA - 4, SA] : which === 'second' ? [SA - 4, UA] : [UA - 4, 394];
    c.fillStyle = 'rgba(255,214,80,0.45)'; c.fillRect(hl[0], 70, hl[1] - hl[0], 188);
    var upto = play ? 30 + (R - 40) * clamp(t / 2.2, 0, 1) : R - 20;
    nib(c, '#2a2a3a', 2.2); c.lineJoin = 'round';
    c.beginPath();
    for (var x = 30; x <= upto; x += 1.5) { var y = 164 + traceY(x); if (x === 30) c.moveTo(x, y); else c.lineTo(x, y); }
    c.stroke();
    /* the pen */
    var py = 164 + traceY(upto);
    nib(c, '#c8402e', 3); sline(c, upto, py, upto + 30, py - 40);
    c.fillStyle = '#c8402e'; circ(c, upto, py, 3.5);
    c.fillStyle = '#4a4a5a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText('time \u2192', 340, 290, 100);
    c.fillText('seismogram', 90, 290, 140);
    if (play && t > 2.3) {
      c.save(); c.globalAlpha = clamp((t - 2.3) / 0.4, 0, 1);
      c.fillStyle = '#2a4a8a'; cfont(c, '800 16px Nunito, sans-serif');
      c.fillText('P', (PA + SA) / 2 - 10, 86, 40); c.fillText('S', (SA + UA) / 2 - 8, 86, 40); c.fillText('surface', (UA + R - 20) / 2, 86, 100);
      c.restore();
    }
  }
  /* a cut-away of the whole Earth with the S waves from an earthquake at
     the top; the liquid outer core stops them, leaving a shadow below */
  var EX = 210, EY = 176, ER = 122;
  function globe(c, t, play) {
    rect(c, '#0e1430', L, TOP, R - L, BOT - TOP);
    c.fillStyle = '#7a5a3a'; circ(c, EX, EY, ER);
    c.fillStyle = '#c8743a'; circ(c, EX, EY, ER - 5);
    c.fillStyle = '#f0a030'; circ(c, EX, EY, ER * 0.55);
    c.fillStyle = '#f8d860'; circ(c, EX, EY, ER * 0.19);
    var e = play ? ease(clamp((t - 0.2) / 1.6, 0, 1)) : 1;
    /* the shadow on the far side, from 103 degrees round to 180 */
    var sh = play ? clamp((t - 1.6) / 0.6, 0, 1) : 1;
    c.save(); c.globalAlpha = sh;
    nib(c, 'rgba(14,16,40,0.62)', 26); c.beginPath(); c.arc(EX, EY, ER - 16, (13 / 180) * Math.PI, (167 / 180) * Math.PI); c.stroke();
    c.restore();
    var qx = EX, qy = EY - ER + 8, i, th, sx, sy, k;
    nib(c, 'rgba(255,255,255,0.9)', 2);
    for (i = -12; i <= 12; i++) {
      if (!i || Math.abs(i) === 7 || Math.abs(i) === 9 || Math.abs(i) === 11) continue;
      th = i * 15 * Math.PI / 180;
      sx = EX + Math.sin(th) * ER; sy = EY - Math.cos(th) * ER;
      k = Math.abs(i) * 15;
      var ex = sx, ey = sy;
      if (k > 100) {
        /* this one heads into the core and stops at its edge */
        var dx = sx - qx, dy = sy - qy, len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len;
        var bx = qx - EX, by = qy - EY, b = bx * ux + by * uy, cc = bx * bx + by * by - ER * 0.55 * ER * 0.55;
        var s = -b - Math.sqrt(Math.max(0, b * b - cc));
        ex = qx + ux * s; ey = qy + uy * s;
      }
      sline(c, qx, qy, qx + (ex - qx) * e, qy + (ey - qy) * e);
      if (k > 100 && e >= 1) { nib(c, '#ffffff', 2.5); sline(c, ex - 4, ey - 4, ex + 4, ey + 4); sline(c, ex - 4, ey + 4, ex + 4, ey - 4); nib(c, 'rgba(255,255,255,0.9)', 2); }
    }
    quake(c, qx, qy, 0.5 + 0.5 * Math.sin(t * 5));
    c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText('liquid outer core', EX, EY + 34, 120);
    c.save(); c.globalAlpha = sh; c.fillText('no S waves here', EX, EY + ER - 16, 200); c.restore();
  }
  function label(c, s, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, 300) + 18;
    c.fillStyle = 'rgba(20,20,30,0.72)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, 300);
  }
  var SAYS = { p: 'a P wave pushes and pulls', s: 'an S wave shakes across', surface: 'a surface wave rolls along the top' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#2e2a24'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8ccd8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var look = C.look, i, x, y, f, a, ph;
    switch (look) {
      case 'first': case 'second': case 'last':
        seismogram(c, look, t, play);
        break;
      case 'squeeze':
        ground(c);
        dots(c, 'p', t, play, { lines: true });
        quake(c, 22, 300, play ? 0.5 + 0.5 * Math.sin(t * 6) : 0);
        arrow(c, 120, 86, 290, 'the way the wave goes');
        break;
      case 'water':
        ground(c);
        rect(c, '#4a8ac8', 196, GY, 64, BOT - GY);
        c.fillStyle = 'rgba(255,255,255,0.3)'; for (i = 0; i < 6; i++) c.fillRect(204, 140 + i * 32, 48, 2);
        dots(c, 'p', t, play, { band: [196, 260] });
        quake(c, 22, 300, play ? 0.5 + 0.5 * Math.sin(t * 6) : 0);
        c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('water', 228, 96, 80);
        tree(c, 80, GY); house(c, 340, GY);
        break;
      case 'stopped':
        ground(c);
        rect(c, '#e8702e', 196, GY, 64, BOT - GY);
        c.fillStyle = 'rgba(255,220,120,0.5)'; for (i = 0; i < 6; i++) circ(c, 212 + (i % 2) * 28, 150 + i * 30, 6);
        dots(c, 's', t, play, { band: [196, 260], stop: 196 });
        quake(c, 22, 300, play ? 0.5 + 0.5 * Math.sin(t * 6) : 0);
        c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('molten rock', 228, 96, 110);
        tree(c, 80, GY); house(c, 340, GY);
        break;
      case 'sound':
        rect(c, '#bfe0f4', L, TOP, R - L, BOT - TOP);
        rect(c, '#6a9a4a', L, 296, R - L, BOT - 296);
        /* a little loudspeaker on a post, and the air squeezed and stretched in front of it */
        rect(c, '#5a5a66', 46, 236, 6, 60);
        rect(c, '#3a3a46', 24, 150, 50, 86);
        c.fillStyle = '#8a8a96'; circ(c, 49, 180, 16); c.fillStyle = '#2a2a34'; circ(c, 49, 180, 6);
        c.fillStyle = '#8a8a96'; circ(c, 49, 216, 9);
        f = play ? front(t, 160) + 60 : -99;
        for (i = 0; i < 26; i++) {
          x = 92 + i * 12;
          a = clamp((f - x) / 30, 0, 1); ph = TAU * (x / 60 - t * 2);
          var sq = 0.5 + 0.5 * Math.sin(ph);
          nib(c, 'rgba(40,70,120,' + (0.18 + 0.55 * a * sq) + ')', 3);
          sline(c, x, 120, x, 270);
        }
        c.fillStyle = '#2a3a5a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('sound in the air', 250, 96, 200);
        break;
      case 'rope':
        ground(c);
        /* a post at the right, and a rope tied to it */
        rect(c, '#6a4a2a', 372, 150, 14, 160);
        f = play ? front(t, 170) + 30 : -99;
        nib(c, '#e8d8a8', 5); c.lineCap = 'round'; c.lineJoin = 'round';
        c.beginPath();
        for (x = 40; x <= 372; x += 4) {
          a = clamp((f - x) / 40, 0, 1) * clamp((372 - x) / 40, 0, 1);
          y = 210 + 30 * a * Math.sin(TAU * (x / 140 - t * 1.2));
          if (x === 40) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
        /* the hand holding its end: a mitten and a sleeve */
        y = 210 + (play ? 30 * Math.sin(TAU * (40 / 140 - t * 1.2)) : 0);
        rect(c, '#4a6ab8', L, y - 9, 22, 18);
        c.fillStyle = '#f0c8a0'; circ(c, 38, y, 11); circ(c, 44, y - 8, 5);
        c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('a rope tied to a post', 210, 96, 260);
        break;
      case 'shadow':
        globe(c, t, play);
        break;
      case 'biggest': case 'roll':
        ground(c, true);
        f = play ? front(t, 140) : -99;
        var big = look === 'biggest' ? 14 : 9;
        var surf = function (xx) { var aa = clamp((f - xx) / 40, 0, 1); return aa * big * Math.sin(TAU * (xx / 130 - t * 0.9)); };
        /* the grassy top, rolling */
        c.fillStyle = '#bfe0f4'; c.beginPath(); c.moveTo(L, TOP);
        for (x = L; x <= R; x += 4) c.lineTo(x, GY + surf(x));
        c.lineTo(R, TOP); c.closePath(); c.fill();
        nib(c, '#6a9a4a', 8); c.beginPath();
        for (x = L; x <= R; x += 4) { if (x === L) c.moveTo(x, GY + 4 + surf(x)); else c.lineTo(x, GY + 4 + surf(x)); }
        c.stroke();
        /* dots near the top go round in loops; deeper ones hardly move */
        for (var r = 0; r < 6; r++) {
          y = 150 + r * 30;
          var deep = Math.exp(-(y - GY) / 60);
          for (i = 0; i < 16; i++) {
            x = 34 + i * 24; a = clamp((f - x) / 40, 0, 1) * deep; ph = TAU * (x / 130 - t * 0.9);
            c.fillStyle = '#4a3424'; circ(c, x + 7 * a * Math.cos(ph), y + big * 0.8 * a * Math.sin(ph), 3.4);
          }
        }
        var tilt = function (xx) { return (surf(xx + 6) - surf(xx - 6)) / 12; };
        if (look === 'biggest') {
          house(c, 150, GY + surf(150), Math.atan(tilt(150)) * 1.1, 1.1);
          house(c, 300, GY + surf(300), Math.atan(tilt(300)) * 1.1, 1.3);
          if (play && t > 1.2) { c.fillStyle = '#c8503a'; for (i = 0; i < 3; i++) poly(c, [292 + i * 9, GY - 4 + ((t * 40 + i * 13) % 20), 299 + i * 9, GY - 6 + ((t * 40 + i * 13) % 20), 297 + i * 9, GY + ((t * 40 + i * 13) % 20)]); }
        } else {
          tree(c, 120, GY + surf(120), Math.atan(tilt(120)));
          tree(c, 300, GY + surf(300), Math.atan(tilt(300)));
        }
        quake(c, 22, 300, play ? 0.5 + 0.5 * Math.sin(t * 6) : 0);
        break;
      case 'side':
        /* the ground seen from above: a road with fence posts along it */
        rect(c, '#7aae5a', L, TOP, R - L, BOT - TOP);
        c.fillStyle = 'rgba(255,255,255,0.14)'; for (i = 0; i < 30; i++) circ(c, 20 + ((i * 97 + 13) % 31) * 12.4, 50 + ((i * 61 + 7) % 23) * 11.6, 3);
        f = play ? front(t, 150) : -99;
        var off = function (xx) { var aa = clamp((f - xx) / 40, 0, 1); return aa * 16 * Math.sin(TAU * (xx / 130 - t * 0.9)); };
        c.fillStyle = '#8a8a86'; c.beginPath();
        for (x = L; x <= R; x += 4) c.lineTo(x, 166 + off(x));
        for (x = R; x >= L; x -= 4) c.lineTo(x, 226 + off(x));
        c.closePath(); c.fill();
        nib(c, '#f4f0d8', 3); c.setLineDash([14, 12]); c.beginPath();
        for (x = L; x <= R; x += 4) { if (x === L) c.moveTo(x, 196 + off(x)); else c.lineTo(x, 196 + off(x)); }
        c.stroke(); c.setLineDash([]);
        nib(c, '#8a6a42', 3); [150, 242].forEach(function (fy) { c.beginPath(); for (x = L; x <= R; x += 4) { if (x === L) c.moveTo(x, fy + off(x)); else c.lineTo(x, fy + off(x)); } c.stroke(); });
        for (i = 0; i < 20; i++) { x = 20 + i * 20; rect(c, '#5a3a1e', x - 4, 146 + off(x), 8, 8); rect(c, '#5a3a1e', x - 4, 238 + off(x), 8, 8); }
        c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('seen from above', 210, 96, 200);
        if (play) arrow(c, 130, 286, 290, '');
        break;
    }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 314);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side */
  function icon(c, id, x, y) {
    c.save();
    c.fillStyle = '#9a7650'; c.fillRect(x - 16, y - 16, 32, 32);
    var i;
    if (id === 'p') { nib(c, '#4a3424', 2); var xs = [-13, -10, -7, -4, 4, 9, 13]; for (i = 0; i < xs.length; i++) sline(c, x + xs[i], y - 11, x + xs[i], y + 11); }
    else if (id === 's') { nib(c, '#4a3424', 2.5); c.beginPath(); for (i = -14; i <= 14; i++) { var yy = y + 8 * Math.sin(i / 14 * TAU); if (i === -14) c.moveTo(x + i, yy); else c.lineTo(x + i, yy); } c.stroke(); }
    else { c.fillStyle = '#bfe0f4'; c.fillRect(x - 16, y - 16, 32, 14); nib(c, '#6a9a4a', 4); c.beginPath(); for (i = -16; i <= 16; i++) { var y2 = y - 2 + 4 * Math.sin(i / 16 * TAU); if (i === -16) c.moveTo(x + i, y2); else c.lineTo(x + i, y2); } c.stroke(); }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'How does it shake?', kindOf(C.k).secret, function (e) {
      for (var i = 0; i < KINDS.length; i++) {
        var K = KINDS[i], y = 150 + i * 62, on = K.id === C.k;
        if (on) GG.dr.keyLit(c, e, 428, y - 24, 160, 48);
        icon(c, K.id, 452, y);
        c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 528, y, 110);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  var QW = GG.QuakeWaves = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 125, 300, -1180, 5, true, 2); },
    labelOf: function () { return ['QUAKES', 'seismograph']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which earthquake wave each card is' : 'Tap to look at today\u2019s earthquake wave cards';
    },

    /* ---------- in the world ---------- */
    /* a little box on a stand with a drum of paper turning under a pen,
       a zigzag line drawn on it. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#4a5a6e'; c.fillRect(-14, -24, 28, 9);
        c.fillStyle = '#fffdf4'; c.beginPath(); c.ellipse(0, -30, 13, 7, 0, 0, TAU); c.fill();
        c.fillStyle = '#e8e4d8'; c.fillRect(-13, -30, 26, 7);
        GG.dr.nib(c, '#2a2a3a', 1.2); c.beginPath(); c.moveTo(-11, -27); c.lineTo(-7, -27); c.lineTo(-5, -31); c.lineTo(-3, -23); c.lineTo(-1, -33); c.lineTo(1, -22); c.lineTo(3, -30); c.lineTo(5, -26); c.lineTo(11, -27); c.stroke();
        GG.dr.nib(c, '#6a6a76', 2); GG.dr.sline(c, 12, -44, 12, -24); GG.dr.sline(c, 12, -44, 2, -36);
        c.fillStyle = '#c8402e'; c.beginPath(); c.arc(2, -35, 2.2, 0, TAU); c.fill();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'qk-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(QW, {
    key: 'quakewaves', pre: 'qk', per: PER_DAY, order: order, qs: QS, facts: GG.QUAKE_WAVE_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'An earthquake sends out three kinds of wave: P waves push and pull, S waves shake across, and surface waves roll along the top of the ground. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it a P wave, an S wave or a surface wave?';
    },
    run: 'Watch the wave\u2026', more: 'And a question about earthquake waves:',
    at: 'the seismograph'
  });
  GG.tableBase(QW, { key: 'quakewaves', pre: 'qk', hint: 'Near here there is a seismograph. Is each card a P wave, an S wave or a surface wave?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
