/* Guin's Garden - v1.199: Wave, tide or current?

   A wave tank on a stand: a little glass box of blue water with a wave
   curling along the top. Each day three cards come up, one at a time, out
   of twelve: ripples made by the wind, a bobbing toy duck, surf on the
   beach, a tsunami, the sea twice a day up and down the beach, the pull of
   the Moon, the tidal range, the most reliable thing in the world, the
   Gulf Stream, a rip current, water carried thousands of miles and a slow,
   cold, salty flow. She says whether it is a wave, a tide or a current.
   Then the picture shows the water moving.
   Every fact was checked (December 2026):
   - NOAA National Ocean Service, "Why does the ocean have waves?": waves
     are created by energy passing through water, causing it to move in a
     circular motion; waves are most commonly caused by wind, which as it
     blows across the surface makes wave crests; waves transmit energy, not
     water, across the ocean and can travel across a whole ocean basin;
     underwater disturbances that displace a lot of water quickly, such as
     earthquakes, landslides or volcanic eruptions, make very long waves
     called tsunamis, which are not related to the tides.
   - NOAA JetStream, "Waves": strong wind blowing for a long time makes
     large waves; waves run ashore, increasing up to 1.5 times their
     height in deep water, and break up as surf. "Rip Currents": rip
     currents are powerful, channelled currents of water flowing away from
     shore, typically 1 to 2 feet a second; a rip current is a horizontal
     motion, like a treadmill carrying people away from the shoreline, not
     something that pulls you under, and it is not a tide.
   - NOAA National Ocean Service, "What's the difference between a tide and
     a current?": tides go up and down, currents move left and right;
     tides are driven by the gravitational force of the Moon and Sun.
     "What is a current?": currents are the movement of water from one
     place to another, driven by wind, water density differences and
     tides; winds drive currents at or near the surface that circulate
     water for thousands of miles; currents driven by differences in
     temperature and saltiness (thermohaline circulation) occur deep and
     shallow and move much more slowly than surface currents; currents
     drive warm water from the Equator and cold water from the poles
     around the Earth, and the warm Gulf Stream brings milder winter
     weather to Bergen, Norway, than to New York, much further south.
     "How many high tides are there per day?": in most places, two high
     tides and two low tides a day, which typically are not equal.
     "Tides and Water Levels", What are Tides: tides are one of the most
     reliable phenomena in the world; the difference in height between
     high tide and low tide is the tidal range.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.seamoves = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3825;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'wave', name: 'Wave', short: 'Wave', secret: 'Energy rippling by' },
    { id: 'tide', name: 'Tide', short: 'Tide', secret: 'Rises and falls' },
    { id: 'current', name: 'Current', short: 'Current', secret: 'Flows somewhere' }
  ];
  var CARDS = [
    { id: 'wind', k: 'wave', name: 'Made by the wind', look: 'wind', ask: 'Ripples and crests that form when the wind blows across the top of the sea.',
      says: 'Wave! Most ocean waves are made by the wind blowing across the water.' },
    { id: 'duck', k: 'wave', name: 'The bobbing duck', look: 'duck', ask: 'As it passes, a floating toy duck just bobs round in a little circle and stays where it was.',
      says: 'Wave! Waves carry energy across the sea, not the water itself. The water mostly goes round in circles.' },
    { id: 'surf', k: 'wave', name: 'Surf on the beach', look: 'surf', ask: 'Near the shore it grows taller and taller, then breaks into foamy surf.',
      says: 'Wave! As waves run up a beach they grow taller, then break into surf.' },
    { id: 'tsunami', k: 'wave', name: 'A tsunami', look: 'tsunami', ask: 'A very long one, made when an earthquake under the sea shoves a lot of water quickly.',
      says: 'Wave! A tsunami is a very long wave made by an earthquake, a landslide or a volcanic eruption.' },
    { id: 'twice', k: 'tide', name: 'Twice a day', look: 'twice', ask: 'In most places, the sea creeps up the beach and back down again twice every day.',
      says: 'Tide! Most places have two high tides and two low tides a day.' },
    { id: 'moon', k: 'tide', name: 'Pulled by the Moon', look: 'moon', ask: 'The sea rising and falling because of the pull of the Moon and the Sun.',
      says: 'Tide! Tides are driven by the pull of gravity from the Moon and the Sun.' },
    { id: 'range', k: 'tide', name: 'The tidal range', look: 'range', ask: 'The difference in height between the sea at its highest and at its lowest.',
      says: 'Tide! The difference between high tide and low tide is called the tidal range.' },
    { id: 'reliable', k: 'tide', name: 'Always on time', look: 'reliable', ask: 'Its highs and lows come so regularly that it is one of the most reliable things in the world.',
      says: 'Tide! Tides are one of the most reliable things in the whole world.' },
    { id: 'gulf', k: 'current', name: 'The Gulf Stream', look: 'gulf', ask: 'A flow of warm seawater that gives Bergen in Norway milder winters than New York, much further south.',
      says: 'Current! Currents carry warm water away from the Equator. The warm Gulf Stream gives Bergen milder winters.' },
    { id: 'rip', k: 'current', name: 'A rip current', look: 'rip', ask: 'A strong, narrow flow of water rushing away from the beach, out to sea.',
      says: 'Current! A rip current flows away from the shore. It carries swimmers out, but it does not pull them under.' },
    { id: 'far', k: 'current', name: 'Thousands of miles', look: 'far', ask: 'Seawater pushed along by the wind, travelling for thousands of miles round the ocean.',
      says: 'Current! Winds drive currents near the surface that carry water for thousands of miles.' },
    { id: 'deep', k: 'current', name: 'Cold, salty and slow', look: 'deep', ask: 'A slow flow of seawater, driven by differences in how cold and how salty the water is.',
      says: 'Current! Differences in temperature and saltiness drive currents that move much more slowly than surface ones.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'wind', q: 'What makes most ocean waves?',
      opts: ['The wind', 'The Moon', 'Whales'], right: 0,
      why: 'Most ocean waves are made by the wind blowing across the water.' },
    { id: 'pull', q: 'What pulls on the sea to make the tides?',
      opts: ['The Moon and the Sun', 'The wind', 'Fish'], right: 0,
      why: 'Tides are driven by the pull of gravity from the Moon and the Sun.' },
    { id: 'energy', q: 'What do waves carry across the ocean?',
      opts: ['Energy', 'Seawater', 'Sand'], right: 0,
      why: 'Waves carry energy, not water. The water itself mostly goes round in circles.' },
    { id: 'twice', q: 'In most places, how many high tides come each day?',
      opts: ['Two', 'One', 'Ten'], right: 0,
      why: 'Most places have two high tides and two low tides a day.' },
    { id: 'rip', q: 'Which way does a rip current flow?',
      opts: ['Away from the shore', 'Up into the sky', 'Straight down'], right: 0,
      why: 'A rip current flows away from the shore, like a treadmill. It does not pull swimmers under.' },
    { id: 'gulf', q: 'Which warm current gives Norway milder winters?',
      opts: ['The Gulf Stream', 'The Amazon River', 'The North Wind'], right: 0,
      why: 'The warm Gulf Stream gives Bergen in Norway milder winters than New York, much further south.' },
    { id: 'tsunami', q: 'What can make a tsunami?',
      opts: ['An earthquake under the sea', 'A rainbow', 'A full moon'], right: 0,
      why: 'Tsunamis are made by earthquakes, landslides or volcanic eruptions. They have nothing to do with the tides.' },
    { id: 'range', q: 'What is the tidal range?',
      opts: ['The gap between high and low tide', 'How far a tide can travel round the whole world', 'A row of hills by the sea'], right: 0,
      why: 'The difference in height between high tide and low tide is called the tidal range.' }
  ];
  GG.SEA_MOVE_FACTS = [
    'Seawater moves in three main ways: waves ripple across the top, tides rise and fall, and currents carry water from place to place.',
    'Most ocean waves are made by the wind blowing across the water. A strong wind blowing for a long time makes big waves.',
    'Waves carry energy, not water, across the ocean. The water itself mostly moves round in circles.',
    'As waves run up a beach they grow taller, up to one and a half times their height in deep water, then break into surf.',
    'A tsunami is a very long wave made when an earthquake, a landslide or a volcanic eruption moves a lot of water quickly.',
    'Tides are the sea rising and falling, driven by the pull of gravity from the Moon and the Sun.',
    'In most places there are two high tides and two low tides a day, and the highs and lows are usually not the same height.',
    'The difference in height between high tide and low tide is called the tidal range.',
    'Winds drive currents near the surface, some carrying water for thousands of miles round the ocean.',
    'Currents driven by differences in how cold and salty the water is flow deep and shallow, much more slowly than surface currents.',
    'Currents carry warm water from the Equator and cold water from the poles. The warm Gulf Stream gives Bergen in Norway milder winters than New York.',
    'A rip current is a strong, narrow current flowing away from the shore. It carries swimmers out like a treadmill, but it does not pull them under.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('seamoves', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  /* the side view: sky, the sea with its top at y = top(x), and a sandy
     seabed rising to a beach at the right */
  function side(c, top, beach) {
    var g = c.createLinearGradient(0, TOP, 0, 200);
    g.addColorStop(0, '#9fd2f0'); g.addColorStop(1, '#dff0fa');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    var w = c.createLinearGradient(0, 120, 0, BOT);
    w.addColorStop(0, '#3a8ec8'); w.addColorStop(1, '#1e4e88');
    c.fillStyle = w; c.beginPath(); c.moveTo(L, BOT);
    for (var x = L; x <= R; x += 4) c.lineTo(x, top(x));
    c.lineTo(R, BOT); c.closePath(); c.fill();
    nib(c, 'rgba(255,255,255,0.55)', 2); c.beginPath();
    for (x = L; x <= R; x += 4) { if (x === L) c.moveTo(x, top(x)); else c.lineTo(x, top(x)); }
    c.stroke();
    c.fillStyle = '#e6cf98';
    if (beach) poly(c, [L, BOT, L, 312, 230, 300, R, 168, R, BOT]);
    else poly(c, [L, BOT, L, 312, R, 312, R, BOT]);
  }
  function wavy(base, amp, len, sp, t, from) {
    return function (x) { var a = from == null ? 1 : clamp((from - x) / 60, 0, 1); return base + amp * a * Math.sin(TAU * (x / len - sp * t)); };
  }
  /* a toy duck floating on the water */
  function duck(c, x, y) {
    c.fillStyle = '#f4c430'; ell(c, x, y - 6, 15, 9); circ(c, x + 10, y - 17, 7);
    c.fillStyle = '#e8862e'; poly(c, [x + 16, y - 18, x + 24, y - 16, x + 16, y - 14]);
    c.fillStyle = '#2a2a2a'; circ(c, x + 12, y - 19, 1.6);
  }
  /* a striped post on the beach with a high-tide and a low-tide mark */
  function post(c, x, hi, lo, words) {
    rect(c, '#8a6a42', x - 5, 90, 10, 230);
    for (var y = 100; y < 310; y += 20) rect(c, '#f4ecd8', x - 5, y, 10, 8);
    nib(c, '#c8402e', 3); sline(c, x - 14, hi, x + 14, hi); sline(c, x - 14, lo, x + 14, lo);
    if (words) {
      c.fillStyle = '#7a2a1e'; cfont(c, '800 15px Nunito, sans-serif');
      c.fillText('high', x + 40, hi, 60); c.fillText('low', x + 36, lo, 60);
    }
  }
  /* a little burst for the earthquake */
  function quake(c, x, y, glow) {
    c.fillStyle = 'rgba(255,200,80,' + (0.35 + 0.4 * glow) + ')'; circ(c, x, y, 13 + 5 * glow);
    var p = [];
    for (var i = 0; i < 16; i++) { var a = i / 16 * TAU, r = i % 2 ? 4.5 : 10; p.push(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    c.fillStyle = '#e8502e'; poly(c, p);
  }
  function arrowHead(c, x, y, a, s, col) {
    c.fillStyle = col; poly(c, [x + Math.cos(a) * s, y + Math.sin(a) * s, x + Math.cos(a + 2.5) * s, y + Math.sin(a + 2.5) * s, x + Math.cos(a - 2.5) * s, y + Math.sin(a - 2.5) * s]);
  }
  /* the top view: sea, with land drawn by the picture itself */
  function above(c) {
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#2a6aa8'); g.addColorStop(1, '#3a86c0');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
  }
  function label(c, s, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, 300) + 18;
    c.fillStyle = 'rgba(20,20,30,0.72)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, 300);
  }
  function words(c, s, x, y, col) {
    c.fillStyle = col || '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText(s, x, y, 240);
  }
  var SAYS = { wave: 'a wave carries energy along', tide: 'a tide rises and falls', current: 'a current carries water along' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#20344a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8ccd8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var look = C.look, i, x, y, f, a, lv;
    var tt = play ? t : 0;
    switch (look) {
      case 'wind':
        side(c, wavy(170, play ? 8 * clamp(t / 1.2, 0.2, 1) : 3, 90, 0.5, tt));
        /* gusts of wind sweeping across */
        nib(c, 'rgba(255,255,255,0.9)', 3); c.lineCap = 'round';
        for (i = 0; i < 4; i++) {
          x = L + ((i * 110 + tt * 120) % 440) - 20; y = 70 + (i % 2) * 34;
          c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 30, y - 8, x + 50, y + 8, x + 80, y); c.arc(x + 80, y - 7, 7, Math.PI / 2, -Math.PI * 0.4, true); c.stroke();
        }
        words(c, 'wind', 340, 58, '#2a4a6a');
        break;
      case 'duck':
        f = wavy(170, 12, 140, 0.45, tt);
        side(c, f);
        /* the duck goes round a little loop and stays where it was */
        a = TAU * (200 / 140 - 0.45 * tt);
        x = 200 + (play ? 9 * Math.cos(a) : 0); y = f(200);
        nib(c, 'rgba(255,255,255,0.8)', 2); c.setLineDash([5, 5]); c.beginPath(); c.arc(200, 170, 12, 0, TAU); c.stroke(); c.setLineDash([]);
        duck(c, x, y);
        if (play) { nib(c, '#ffffff', 3); sline(c, 60, 250, 300, 250); arrowHead(c, 306, 250, 0, 10, '#ffffff'); words(c, 'the wave moves on', 180, 230); }
        break;
      case 'surf':
        side(c, function (xx) {
          var h = 4 + 26 * clamp((xx - 120) / 160, 0, 1);
          return 190 - (xx > 200 ? (xx - 200) * 0.05 : 0) + (play ? h : 4) * Math.sin(TAU * (xx / 110 - 0.5 * tt));
        }, true);
        /* white foam where it breaks on the beach */
        c.fillStyle = 'rgba(255,255,255,0.9)';
        for (i = 0; i < 9; i++) circ(c, 300 + i * 8 + 4 * Math.sin(tt * 4 + i), 196 - i * 2 + 3 * Math.cos(tt * 5 + i), 5 + (i % 3));
        break;
      case 'tsunami':
        f = play ? 60 + 85 * t : -99;
        side(c, function (xx) { var d = (xx - f) / 70; return 150 - (play ? 24 * Math.exp(-d * d / 1.6) : 0); });
        /* the seabed steps where the earthquake moved it */
        c.fillStyle = '#c8b480'; poly(c, [30, 312, 30, 300 - (play ? 10 * clamp(t * 3, 0, 1) : 0), 80, 300 - (play ? 10 * clamp(t * 3, 0, 1) : 0), 80, 312]);
        quake(c, 56, 322, play ? 0.5 + 0.5 * Math.sin(t * 7) : 0);
        words(c, 'earthquake', 64, 276);
        break;
      case 'twice': case 'moon': case 'range':
        /* the sea level rises and falls against the post */
        var hi = 176, lo = 236;
        lv = play ? (look === 'twice' ? (hi + lo) / 2 + (lo - hi) / 2 * Math.cos(TAU * t / 1.8) : lo + (hi - lo) * Math.sin(Math.PI * clamp(t / 3, 0, 1))) : lo;
        side(c, wavy(lv, 2, 70, 0.4, tt), true);
        post(c, 330, hi, lo, look === 'range');
        if (look === 'range') {
          nib(c, '#2a4a6a', 3); sline(c, 296, hi + 4, 296, lo - 4); arrowHead(c, 296, hi, -Math.PI / 2, 9, '#2a4a6a'); arrowHead(c, 296, lo, Math.PI / 2, 9, '#2a4a6a');
          words(c, 'tidal range', 330, 70, '#2a4a6a');
        }
        if (look === 'moon') {
          x = 90 + (play ? 120 * clamp(t / 3, 0, 1) : 0);
          c.fillStyle = '#f4f0dc'; circ(c, x, 76, 18); c.fillStyle = 'rgba(160,150,120,0.35)'; circ(c, x - 5, 72, 5); circ(c, x + 6, 82, 3.5);
          if (play) { nib(c, 'rgba(255,255,255,0.75)', 2); c.setLineDash([4, 6]); for (i = -1; i <= 1; i++) sline(c, x + i * 10, 100, x + i * 30, lv - 6); c.setLineDash([]); }
          words(c, 'Moon', x, 112, '#2a4a6a');
        }
        if (look === 'twice') {
          /* the sun crossing the sky through the day */
          x = 40 + (play ? 300 * clamp(t / 3.6, 0, 1) : 0);
          c.fillStyle = '#f8d040'; circ(c, x, 70 - 18 * Math.sin(Math.PI * (x - 40) / 300), 13);
          words(c, 'one day', 180, 120, '#2a4a6a');
        }
        break;
      case 'reliable':
        /* a page with the sea level drawn hour by hour: the same smooth
           ups and downs, again and again */
        rect(c, '#eef4f8', L, TOP, R - L, BOT - TOP);
        rect(c, '#fffdf6', 30, 60, 360, 210);
        nib(c, 'rgba(90,130,170,0.3)', 1);
        for (x = 30; x <= 390; x += 30) sline(c, x, 60, x, 270);
        for (y = 60; y <= 270; y += 30) sline(c, 30, y, 390, y);
        var upto = play ? 40 + 340 * clamp(t / 2.4, 0, 1) : 380;
        nib(c, '#2a6aa8', 3); c.lineJoin = 'round'; c.beginPath();
        for (x = 40; x <= upto; x += 3) { y = 165 + 70 * Math.cos(TAU * (x - 40) / 170); if (x === 40) c.moveTo(x, y); else c.lineTo(x, y); }
        c.stroke();
        words(c, 'sea level', 90, 290, '#2a4a6a'); words(c, 'time \u2192', 340, 290, '#2a4a6a');
        break;
      case 'gulf':
        above(c);
        /* the land on each side, the Equator, and the warm water flowing north-east */
        c.fillStyle = '#8ab86a'; poly(c, [L, TOP, 110, TOP, 96, 120, 120, 170, 70, 230, 60, 300, 30, BOT, L, BOT]);
        poly(c, [R, TOP, 300, TOP, 290, 80, 330, 120, 320, 180, 360, 250, R, 270]);
        nib(c, 'rgba(255,255,255,0.6)', 2); c.setLineDash([8, 6]); sline(c, L, 294, R, 294); c.setLineDash([]);
        words(c, 'Equator', 350, 280);
        c.fillStyle = '#2a2a2a'; circ(c, 104, 150, 4); circ(c, 302, 76, 4);
        words(c, 'New York', 58, 132); words(c, 'Bergen', 250, 62);
        nib(c, 'rgba(240,110,60,0.9)', 12); c.lineCap = 'round'; c.beginPath(); c.moveTo(130, 290); c.bezierCurveTo(110, 220, 170, 150, 286, 98); c.stroke();
        arrowHead(c, 292, 95, -0.45, 14, 'rgba(240,110,60,0.95)');
        if (play) { c.fillStyle = '#fff0c0'; for (i = 0; i < 6; i++) { var p = ((t * 0.35 + i / 6) % 1), q = 1 - p; circ(c, q * q * q * 130 + 3 * q * q * p * 110 + 3 * q * p * p * 170 + p * p * p * 286, q * q * q * 290 + 3 * q * q * p * 220 + 3 * q * p * p * 150 + p * p * p * 98, 4); } }
        words(c, 'warm water', 214, 220);
        break;
      case 'rip':
        above(c);
        /* the beach at the foot, surf along it, and a gap where the water rushes back out */
        rect(c, '#e6cf98', L, 262, R - L, BOT - 262);
        c.fillStyle = 'rgba(255,255,255,0.85)';
        for (x = L; x < R; x += 10) if (x < 180 || x > 250) { var yy = 200 + 6 * Math.sin(x / 20 + tt * 3); c.fillRect(x, yy, 9, 5); c.fillRect(x + 4, yy + 26, 9, 4); }
        c.fillStyle = 'rgba(40,90,150,0.6)'; poly(c, [190, 262, 240, 262, 236, 120, 194, 120]);
        nib(c, '#ffffff', 3);
        for (i = 0; i < 3; i++) { y = 250 - ((i * 50 + tt * 60) % 150); sline(c, 215, y, 215, y - 22); arrowHead(c, 215, y - 26, -Math.PI / 2, 8, '#ffffff'); }
        /* a beach ball carried out */
        y = play ? 250 - 120 * clamp(t / 3, 0, 1) : 250;
        c.fillStyle = '#e8402e'; circ(c, 238 - 20 * (play ? clamp(t / 3, 0, 1) : 0), y, 10); c.fillStyle = '#ffffff'; poly(c, [238 - 20 * (play ? clamp(t / 3, 0, 1) : 0), y - 10, 233 - 20 * (play ? clamp(t / 3, 0, 1) : 0), y, 243 - 20 * (play ? clamp(t / 3, 0, 1) : 0), y]);
        words(c, 'beach', 52, 284, '#7a5a2a'); words(c, 'seen from above', 300, 62);
        break;
      case 'far':
        above(c);
        c.fillStyle = '#8ab86a'; poly(c, [L, TOP, 46, TOP, 40, 180, 56, BOT, L, BOT]); poly(c, [R, TOP, 370, TOP, 380, 200, 364, BOT, R, BOT]);
        /* a great loop of water going round the ocean, pushed by the winds */
        nib(c, 'rgba(255,255,255,0.5)', 3); c.beginPath(); c.ellipse(208, 190, 130, 88, 0, 0, TAU); c.stroke();
        for (i = 0; i < 4; i++) { var aa = i / 4 * TAU + 0.4; arrowHead(c, 208 + Math.cos(aa) * 130, 190 + Math.sin(aa) * 88, aa + Math.PI / 2, 9, 'rgba(255,255,255,0.8)'); }
        if (play) { c.fillStyle = '#fff6d0'; for (i = 0; i < 10; i++) { var b = (t * 0.25 + i / 10) * TAU; circ(c, 208 + Math.cos(b) * 130, 190 + Math.sin(b) * 88, 4); } }
        nib(c, '#e8f4ff', 3); c.lineCap = 'round';
        for (i = 0; i < 3; i++) { x = 120 + i * 70 + (tt * 30) % 30; sline(c, x, 76, x + 40, 76); arrowHead(c, x + 46, 76, 0, 7, '#e8f4ff'); }
        words(c, 'wind', 340, 58);
        break;
      case 'deep':
        /* a slice down through the sea: cold, salty water sinks at one side
           and creeps slowly along the bottom */
        c.fillStyle = '#cfe6f6'; c.fillRect(L, TOP, R - L, 30);
        var gd = c.createLinearGradient(0, 70, 0, BOT);
        gd.addColorStop(0, '#2a78b8'); gd.addColorStop(1, '#0e2a5a');
        c.fillStyle = gd; c.fillRect(L, 70, R - L, BOT - 70);
        c.fillStyle = '#c8b480'; c.fillRect(L, 314, R - L, BOT - 314);
        c.fillStyle = 'rgba(180,230,255,0.35)'; poly(c, [40, 70, 110, 70, 104, 300, 46, 300]);
        nib(c, '#e8f6ff', 4); c.lineCap = 'round';
        sline(c, 75, 96, 75, 250); arrowHead(c, 75, 258, Math.PI / 2, 10, '#e8f6ff');
        sline(c, 110, 290, 340, 290); arrowHead(c, 348, 290, 0, 10, '#e8f6ff');
        if (play) { c.fillStyle = '#ffffff'; for (i = 0; i < 6; i++) { var s = (t * 0.12 + i / 6) % 1; if (s < 0.4) circ(c, 75, 96 + s / 0.4 * 160, 3.5); else circ(c, 110 + (s - 0.4) / 0.6 * 230, 278, 3.5); } }
        words(c, 'cold and salty', 170, 120); words(c, 'slow', 250, 266);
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
    c.fillStyle = '#3a86c0'; c.fillRect(x - 16, y - 16, 32, 32);
    var i;
    if (id === 'wave') { nib(c, '#ffffff', 3); c.beginPath(); for (i = -14; i <= 14; i++) { var yy = y + 6 * Math.sin(i / 14 * TAU); if (i === -14) c.moveTo(x + i, yy); else c.lineTo(x + i, yy); } c.stroke(); }
    else if (id === 'tide') { rect(c, '#8a6a42', x - 3, y - 14, 6, 28); nib(c, '#ffffff', 2.5); sline(c, x + 9, y - 8, x + 9, y + 8); arrowHead(c, x + 9, y - 11, -Math.PI / 2, 5, '#ffffff'); arrowHead(c, x + 9, y + 11, Math.PI / 2, 5, '#ffffff'); }
    else { nib(c, '#ffffff', 3.5); sline(c, x - 12, y + 4, x + 6, y - 2); arrowHead(c, x + 10, y - 4, -0.3, 7, '#ffffff'); }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'How does it move?', kindOf(C.k).secret, function (e) {
      for (var i = 0; i < KINDS.length; i++) {
        var K = KINDS[i], y = 150 + i * 62, on = K.id === C.k;
        if (on) GG.dr.keyLit(c, e, 428, y - 24, 160, 48);
        icon(c, K.id, 452, y);
        c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 528, y, 110);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  var SM = GG.SeaMoves = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 126, -300, -1180, 5, true, 2); },
    labelOf: function () { return ['SLOSH', 'wave tank']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out how the sea moves on each card' : 'Tap to look at today\u2019s moving water cards';
    },

    /* ---------- in the world ---------- */
    /* a little glass tank on a stand, blue water inside with a wave
       curling along the top. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#3a86c0'; c.beginPath(); c.moveTo(-15, -16); c.lineTo(-15, -26);
        for (var x = -15; x <= 15; x += 2) c.lineTo(x, -28 + 3 * Math.sin(x / 5));
        c.lineTo(15, -16); c.closePath(); c.fill();
        GG.dr.nib(c, '#ffffff', 1.4); c.beginPath(); for (x = -15; x <= 15; x += 2) { if (x === -15) c.moveTo(x, -28 + 3 * Math.sin(x / 5)); else c.lineTo(x, -28 + 3 * Math.sin(x / 5)); } c.stroke();
        c.fillStyle = 'rgba(210,235,255,0.25)'; c.fillRect(-16, -38, 32, 22);
        GG.dr.nib(c, 'rgba(230,245,255,0.9)', 1.4); c.strokeRect(-16, -38, 32, 22);
        c.fillStyle = '#f4c430'; c.beginPath(); c.ellipse(4, -29, 4, 2.6, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(7, -32, 2.2, 0, Math.PI * 2); c.fill();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'wv-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(SM, {
    key: 'seamoves', pre: 'wv', per: PER_DAY, order: order, qs: QS, facts: GG.SEA_MOVE_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Seawater moves in three main ways: waves ripple across the top, tides rise and fall, and currents carry water from place to place. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it a wave, a tide or a current?';
    },
    run: 'Watch the water\u2026', more: 'And a question about the sea:',
    at: 'the wave tank'
  });
  GG.tableBase(SM, { key: 'seamoves', pre: 'wv', hint: 'Near here there is a wave tank. Is each card a wave, a tide or a current?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
