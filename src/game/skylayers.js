/* Guin's Garden - v1.170: Up through the sky

   A little table with a tall glass tower on it, banded blue from pale at the
   bottom to nearly black at the top: the layers of the air. Each day three
   cards come up, one at a time, out of twelve: rain and storms, water vapour,
   climbing a mountain, the ozone layer, a layer that warms as you go up, a
   shooting star, the coldest air, the highest clouds, the International
   Space Station, the aurora, air drifting off into space, and the very
   outside. She says which layer each one belongs to: the troposphere,
   stratosphere, mesosphere, thermosphere or exosphere. Then the picture
   comes alive and the tower at the side lights up that layer.
   Every fact was checked (December 2026), in the UCAR Center for Science
   Education's "Layers of Earth's Atmosphere": the troposphere is the lowest
   layer; nearly all weather occurs in it and most clouds appear there; 99%
   of the water vapour in the atmosphere is in it; air pressure drops and
   temperatures get colder as you climb higher in it; the ozone layer is in
   the stratosphere, its ozone absorbing ultraviolet light from the Sun and
   turning it into heat, and the stratosphere gets warmer the higher you go;
   most meteors burn up in the mesosphere; the coldest temperatures in
   Earth's atmosphere, about -90 degrees C, are near its top; the
   thermosphere can be hundreds or thousands of degrees, but its air is so
   thin it would feel freezing cold to us; the Karman line, about 100 km up,
   is in the thermosphere; auroras occur in the thermosphere; the air in the
   exosphere is very gradually leaking out into space. And in NASA Science's
   "Earth's Atmosphere: A Multi-layered Cake": the ozone layer shields us
   from ultraviolet radiation; scarce water vapour near the top of the
   mesosphere forms noctilucent clouds, the highest clouds in the
   atmosphere; the International Space Station orbits in the thermosphere;
   the exosphere is the outermost layer, so thin that particles escape into
   space; scientists commonly use the Karman line, 100 km up, as the edge of
   space. And NASA Space Place, "Earth's Atmosphere": the atmosphere is like
   a jacket for our planet; it keeps us warm, gives us oxygen to breathe and
   is where our weather happens.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.skylayers = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'tropo', 'strato',
   'meso', 'thermo' or 'exo'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease;
  var TAU = Math.PI * 2;
  var WAIT = 2955;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'tropo', name: 'Troposphere', secret: 'The lowest layer', col: '#9ccbea' },
    { id: 'strato', name: 'Stratosphere', secret: 'Holds the ozone layer', col: '#6a9ad0' },
    { id: 'meso', name: 'Mesosphere', secret: 'Where meteors burn up', col: '#4a6aa8' },
    { id: 'thermo', name: 'Thermosphere', secret: 'Thin air, very hot', col: '#33427a' },
    { id: 'exo', name: 'Exosphere', secret: 'The outermost layer', col: '#1e2246' }
  ];
  var CARDS = [
    { id: 'rain', k: 'tropo', name: 'Rain and storms', ask: 'Rain clouds and storms, the weather we see every day.',
      says: 'Troposphere! Nearly all weather happens in the troposphere, the lowest layer, and most clouds are there.' },
    { id: 'vapour', k: 'tropo', name: 'Water vapour', ask: 'Nearly all the water vapour in the air.',
      says: 'Troposphere! About 99 percent of the water vapour in the atmosphere is in the troposphere.' },
    { id: 'climb', k: 'tropo', name: 'Climbing higher', ask: 'The air pressure dropping, and the air getting colder, as you climb a mountain.',
      says: 'Troposphere! As you climb higher in the troposphere, the air pressure drops and it gets colder.' },
    { id: 'ozone', k: 'strato', name: 'The ozone layer', ask: 'The ozone layer, which soaks up the Sun\u2019s ultraviolet light.',
      says: 'Stratosphere! The ozone layer is in the stratosphere. It absorbs ultraviolet light from the Sun and shields us from it.' },
    { id: 'warmer', k: 'strato', name: 'Warmer going up', ask: 'A layer that gets warmer the higher you go, because its ozone turns ultraviolet light into heat.',
      says: 'Stratosphere! The stratosphere gets warmer the higher you go, because ozone absorbs the Sun\u2019s ultraviolet light and turns it into heat.' },
    { id: 'meteor', k: 'meso', name: 'A shooting star', ask: 'A shooting star: a meteor glowing as it falls.',
      says: 'Mesosphere! Most meteors burn up in the mesosphere.' },
    { id: 'cold', k: 'meso', name: 'The coldest air', ask: 'The coldest air in Earth\u2019s atmosphere, about minus 90 degrees Celsius.',
      says: 'Mesosphere! The coldest temperatures in Earth\u2019s atmosphere, about \u221290 \u00b0C, are near the top of the mesosphere.' },
    { id: 'nlc', k: 'meso', name: 'The highest clouds', ask: 'The highest clouds of all, called noctilucent clouds.',
      says: 'Mesosphere! Near the top of the mesosphere, a little water vapour makes noctilucent clouds, the highest clouds in the atmosphere.' },
    { id: 'iss', k: 'thermo', name: 'The Space Station', ask: 'The International Space Station, going round and round the Earth.',
      says: 'Thermosphere! The International Space Station orbits in the thermosphere.' },
    { id: 'aurora', k: 'thermo', name: 'The aurora', ask: 'An aurora, glowing curtains of light in the night sky.',
      says: 'Thermosphere! Auroras light up high in the thermosphere.' },
    { id: 'leak', k: 'exo', name: 'Air drifting away', ask: 'Air so thin that bits of it slowly drift off into space.',
      says: 'Exosphere! In the exosphere the air is so thin that bits of it slowly escape into space.' },
    { id: 'outer', k: 'exo', name: 'The very outside', ask: 'The outermost layer of all, where the air fades away into space.',
      says: 'Exosphere! The exosphere is the outermost layer of the atmosphere, fading away into space.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'weather', q: 'In which layer does nearly all our weather happen?',
      opts: ['The troposphere', 'The exosphere', 'The mesosphere'], right: 0,
      why: 'Nearly all weather happens in the troposphere, the lowest layer.' },
    { id: 'ozone', q: 'Which layer holds the ozone layer?',
      opts: ['The stratosphere', 'The troposphere', 'The thermosphere'], right: 0,
      why: 'The ozone layer is in the stratosphere, and it absorbs ultraviolet light from the Sun.' },
    { id: 'meteor', q: 'Where do most meteors burn up?',
      opts: ['In the mesosphere', 'In the stratosphere', 'On the ground'], right: 0,
      why: 'Most meteors burn up in the mesosphere.' },
    { id: 'iss', q: 'The International Space Station orbits in which layer?',
      opts: ['The thermosphere', 'The troposphere', 'The ozone layer'], right: 0,
      why: 'The International Space Station orbits in the thermosphere.' },
    { id: 'karman', q: 'Many scientists say space begins about how high up?',
      opts: ['100 kilometres', '2 kilometres', '1 million kilometres'], right: 0,
      why: 'Scientists often use the K\u00e1rm\u00e1n line, about 100 kilometres up, as the edge of space.' },
    { id: 'vapour', q: 'About how much of the air\u2019s water vapour is in the troposphere?',
      opts: ['About 99 percent', 'About 10 percent', 'None of it'], right: 0,
      why: 'About 99 percent of the water vapour in the atmosphere is in the troposphere.' },
    { id: 'cold', q: 'The coldest air in the atmosphere is near the top of which layer?',
      opts: ['The mesosphere', 'The exosphere', 'The stratosphere'], right: 0,
      why: 'The coldest temperatures, about \u221290 \u00b0C, are near the top of the mesosphere.' },
    { id: 'leak', q: 'In which layer does air slowly escape into space?',
      opts: ['The exosphere', 'The troposphere', 'The stratosphere'], right: 0,
      why: 'The air in the exosphere is so thin that bits of it slowly escape into space.' }
  ];
  GG.SKYLAYER_FACTS = [
    'Earth\u2019s atmosphere is like a jacket for the planet. It keeps us warm, gives us oxygen to breathe, and is where our weather happens.',
    'The atmosphere comes in layers. Going up, the main ones are the troposphere, stratosphere, mesosphere, thermosphere and exosphere.',
    'The troposphere is the lowest layer. Nearly all weather happens there, and it holds about 99 percent of the water vapour in the air.',
    'The stratosphere holds the ozone layer, which absorbs ultraviolet light from the Sun. The stratosphere gets warmer the higher you go.',
    'Most meteors burn up in the mesosphere. Near its top are the coldest temperatures in Earth\u2019s atmosphere, about \u221290 \u00b0C.',
    'The thermosphere can be hundreds or even thousands of degrees, but its air is so thin that it would feel freezing cold to us.',
    'The International Space Station orbits in the thermosphere, and auroras light up there too.',
    'Many scientists use the K\u00e1rm\u00e1n line, about 100 kilometres up, as the edge of space.',
    'The exosphere is the outermost layer. Its air is so thin that bits of it slowly escape into space.'
  ];
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function oval(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('skylayers-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  var label = GG.dr.cardLabel;
  /* a soft cloud of five puffs */
  function cloud(c, x, y, s, col) {
    c.fillStyle = col;
    oval(c, x, y, 46 * s, 18 * s); oval(c, x - 26 * s, y - 8 * s, 22 * s, 18 * s); oval(c, x + 4 * s, y - 18 * s, 26 * s, 22 * s);
    oval(c, x + 30 * s, y - 6 * s, 20 * s, 15 * s); oval(c, x - 46 * s, y + 2 * s, 14 * s, 10 * s);
  }
  /* a few stars, the same every time */
  function stars(c, n, y1, tw, t) {
    var r = GG.mulberry32 ? GG.mulberry32(97) : Math.random;
    for (var i = 0; i < n; i++) {
      var x = 14 + r() * 392, y = 44 + r() * (y1 - 44), k = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7) * tw;
      c.fillStyle = 'rgba(255,255,240,' + (0.35 + 0.5 * k).toFixed(3) + ')'; circ(c, x, y, 1 + (i % 3) * 0.5);
    }
  }
  /* a thermometer, filled to f (0 empty, 1 full), its liquid col */
  function thermo(c, x, y, h, f, col) {
    rect(c, '#f4f4f8', x - 9, y - h, 18, h); c.fillStyle = '#f4f4f8'; circ(c, x, y + 8, 14);
    rect(c, col, x - 4, y - h * clamp(f, 0, 1), 8, h * clamp(f, 0, 1) + 4); c.fillStyle = col; circ(c, x, y + 8, 9);
    nib(c, '#7a7a8a', 1.5); for (var i = 1; i < 6; i++) sline(c, x + 9, y - h * i / 6, x + 15, y - h * i / 6);
  }
  /* the curved edge of the Earth seen from high up, at the bottom */
  function limb(c, glow) {
    c.fillStyle = '#2a6ab0'; c.beginPath(); c.arc(210, 900, 640, 0, TAU); c.fill();
    c.fillStyle = '#4a9a5a'; oval(c, 150, 278, 80, 14, -0.05); oval(c, 300, 284, 60, 10, 0.05);
    nib(c, 'rgba(150,210,255,' + glow + ')', 8); c.beginPath(); c.arc(210, 900, 646, Math.PI * 1.25, Math.PI * 1.75); c.stroke();
  }
  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y, k;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'rain':
        rect(c, '#9aaab8', 10, 40, 400, 296); rect(c, '#6a9a4a', 10, 290, 400, 46);
        cloud(c, 140, 110, 1.2, '#6a7482'); cloud(c, 290, 96, 1.1, '#5e6878');
        nib(c, 'rgba(210,230,255,0.85)', 2);
        for (i = 0; i < 26; i++) { x = 70 + (i * 53) % 300; y = 130 + ((i * 37 + t * 220) % 160); if (e > 0 || i % 3 === 0) sline(c, x, y, x - 4, y + 12); }
        if (e > 0 && Math.sin(t * 5) > 0.85) { c.fillStyle = 'rgba(255,245,160,0.95)'; poly(c, [300, 116, 282, 170, 298, 170, 280, 226, 322, 158, 304, 158, 318, 116]); }
        c.fillStyle = 'rgba(150,180,210,' + (0.4 + 0.4 * e).toFixed(3) + ')'; oval(c, 210, 302, 60 + 30 * e, 6);
        break;
      case 'vapour':
        rect(c, '#bfe0f4', 10, 40, 400, 296); rect(c, '#3a7ab8', 10, 250, 400, 86);
        nib(c, '#6aa0d0', 2); for (i = 0; i < 6; i++) { y = 266 + i * 12; c.beginPath(); for (x = 14; x <= 406; x += 8) { var yy = y + Math.sin(x * 0.05 + t * 2 + i) * 2; if (x === 14) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke(); }
        c.fillStyle = '#f8d040'; circ(c, 360, 80, 24);
        for (i = 0; i < 9; i++) {
          u = ((t * 0.35 + i / 9) % 1); x = 60 + i * 38 + Math.sin(u * 9 + i) * 8; y = 246 - u * 150;
          c.fillStyle = 'rgba(255,255,255,' + ((1 - u) * (e > 0 ? 0.8 : 0.4)).toFixed(3) + ')'; oval(c, x, y, 6 + u * 6, 4 + u * 3);
        }
        cloud(c, 190, 92, 0.6 + 0.5 * e, 'rgba(255,255,255,' + (0.5 + 0.45 * e).toFixed(3) + ')');
        break;
      case 'climb':
        rect(c, '#c4e2f6', 10, 40, 400, 296);
        c.fillStyle = '#8a8072'; poly(c, [10, 336, 220, 70, 410, 336]);
        c.fillStyle = '#f4f8fc'; poly(c, [184, 116, 220, 70, 258, 118, 238, 110, 220, 124, 202, 110]);
        u = e > 0 ? clamp((t - 0.3) / 2.6, 0, 1) : 0;
        x = 70 + u * 136; y = 304 - u * 196;
        c.fillStyle = '#d84a4a'; rect(c, '#d84a4a', x - 5, y - 18, 10, 14); c.fillStyle = '#f0c8a0'; circ(c, x, y - 23, 5);
        nib(c, '#3a3a4a', 2.5); sline(c, x - 3, y - 4, x - 5, y + 4); sline(c, x + 3, y - 4, x + 6, y + 4);
        thermo(c, 350, 180, 110, 0.75 - 0.6 * u, '#d84a4a');
        c.fillStyle = 'rgba(255,255,255,0.75)';
        for (i = 0; i < 12; i++) { k = 8 + u * 22; circ(c, 40 + (i % 4) * k, 90 + Math.floor(i / 4) * k, 3); }
        break;
      case 'ozone':
        rect(c, '#1e2a5a', 10, 40, 400, 120); rect(c, '#9ccbea', 10, 160, 400, 176); rect(c, '#6a9a4a', 10, 310, 400, 26);
        c.fillStyle = '#f8d040'; circ(c, 60, 70, 22);
        for (i = 0; i < 14; i++) {
          x = 30 + i * 28; y = 132 + Math.sin(i * 1.9) * 8;
          c.fillStyle = 'rgba(120,200,255,' + (0.55 + 0.4 * e).toFixed(3) + ')'; circ(c, x, y, 5); circ(c, x + 8, y - 4, 5); circ(c, x + 8, y + 5, 5);
        }
        for (i = 0; i < 5; i++) {
          u = e > 0 ? (t * 0.6 + i / 5) % 1 : 0.55 + 0.45 * ((i * 3) % 5) / 4; x = 100 + i * 60; var y0 = 50, yh = y0 + Math.max(0.12, u) * (124 - y0);
          nib(c, 'rgba(190,120,255,' + (1 - (e > 0 ? u * 0.6 : 0)).toFixed(3) + ')', 3);
          c.beginPath(); for (k = 0; k <= 10; k++) { var yk = y0 + (yh - y0) * k / 10; if (k) c.lineTo(x + Math.sin(k * 1.6) * 5, yk); else c.moveTo(x, yk); } c.stroke();
          if (e > 0 && u > 0.85) { c.fillStyle = 'rgba(255,160,90,' + (e * 0.7).toFixed(3) + ')'; circ(c, x, 128, 8); }
        }
        break;
      case 'warmer':
        rect(c, '#5a8ac8', 10, 40, 400, 296);
        u = e > 0 ? clamp((t - 0.3) / 2.6, 0, 1) : 0;
        x = 140; y = 300 - u * 210;
        nib(c, '#e8e8ee', 1.5); sline(c, x, y + 30, x, y + 64);
        c.fillStyle = '#f4f4f8'; circ(c, x, y, 26); rect(c, '#d8a040', x - 7, y + 62, 14, 10);
        c.fillStyle = 'rgba(120,200,255,0.7)'; for (i = 0; i < 10; i++) { circ(c, 220 + (i % 5) * 34, 70 + Math.floor(i / 5) * 30 + Math.sin(i) * 6, 4); }
        thermo(c, 330, 270, 160, 0.25 + 0.6 * u, '#e85a3a');
        c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('higher', 380, 90); c.fillText('lower', 380, 300);
        nib(c, '#ffffff', 2.5); sline(c, 380, 100, 380, 284); c.fillStyle = '#ffffff'; poly(c, [372, 108, 380, 96, 388, 108]);
        break;
      case 'meteor':
        rect(c, '#141a3a', 10, 40, 400, 296); stars(c, 30, 300, 1, t);
        c.fillStyle = '#1e2a1e'; poly(c, [10, 336, 10, 300, 90, 280, 170, 304, 260, 276, 340, 298, 410, 284, 410, 336]);
        u = e > 0 ? clamp((t - 0.2) / 2.4, 0, 1) : 0.35;
        x = 90 + u * 230; y = 70 + u * 150; var fade = e > 0 ? 1 - Math.max(0, u - 0.7) / 0.3 : 1;
        var g = c.createLinearGradient(x - 120, y - 78, x, y);
        g.addColorStop(0, 'rgba(255,230,160,0)'); g.addColorStop(1, 'rgba(255,240,200,' + (0.9 * fade).toFixed(3) + ')');
        nib(c, g, 4); sline(c, x - 120, y - 78, x, y);
        c.fillStyle = 'rgba(255,250,220,' + fade.toFixed(3) + ')'; circ(c, x, y, 4 + 2 * fade);
        if (e > 0 && u > 0.6) { c.fillStyle = 'rgba(255,200,120,' + (fade * 0.8).toFixed(3) + ')'; for (i = 0; i < 5; i++) circ(c, x - 10 - i * 9, y - 4 - i * 7 + Math.sin(t * 9 + i) * 3, 1.5); }
        break;
      case 'cold':
        rect(c, '#2a3a6a', 10, 40, 400, 296); stars(c, 16, 200, 0.5, t);
        thermo(c, 120, 250, 170, 0.08, '#6ab0f0');
        c.fillStyle = '#ffffff'; cfont(c, '800 34px Nunito, sans-serif'); c.fillText('\u221290 \u00b0C', 280, 190);
        nib(c, 'rgba(220,240,255,' + (0.5 + 0.5 * e).toFixed(3) + ')', 2);
        for (i = 0; i < 7; i++) {
          x = 200 + (i * 67) % 190; y = 80 + (i * 43) % 220; var rr = 9 + (i % 3) * 3, a0 = t * 0.6 * (i % 2 ? 1 : -1);
          for (k = 0; k < 3; k++) { var a = a0 + k * Math.PI / 3; sline(c, x - Math.cos(a) * rr, y - Math.sin(a) * rr, x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
        }
        break;
      case 'nlc':
        g = c.createLinearGradient(0, 40, 0, 336); g.addColorStop(0, '#141e4a'); g.addColorStop(0.7, '#3a3a6a'); g.addColorStop(1, '#d88a4a');
        c.fillStyle = g; c.fillRect(10, 40, 400, 296); stars(c, 18, 160, 1, t);
        for (i = 0; i < 5; i++) {
          y = 110 + i * 22; k = 0.35 + (e > 0 ? 0.45 * e : 0);
          nib(c, 'rgba(170,220,255,' + (k * (1 - i * 0.12)).toFixed(3) + ')', 3);
          c.beginPath(); for (x = 30; x <= 390; x += 10) { var yw = y + Math.sin(x * 0.03 + i * 1.3 + t * 0.8) * 7; if (x === 30) c.moveTo(x, yw); else c.lineTo(x, yw); } c.stroke();
        }
        c.fillStyle = '#10141e'; poly(c, [10, 336, 10, 310, 120, 296, 230, 312, 330, 292, 410, 306, 410, 336]);
        break;
      case 'iss':
        rect(c, '#0e1028', 10, 40, 400, 296); stars(c, 34, 240, 0.6, t); limb(c, 0.6);
        u = e > 0 ? ((t * 0.12) % 1) : 0.3; x = 40 + u * 340; y = 120 + Math.sin(u * Math.PI) * -20;
        c.save(); c.translate(x, y); c.rotate(-0.12);
        rect(c, '#c8c8d0', -40, -2, 80, 4);
        for (i = -1; i <= 1; i += 2) { rect(c, '#2a4a8a', i * 26 - 12, -22, 10, 18); rect(c, '#2a4a8a', i * 26 - 12, 4, 10, 18); rect(c, '#2a4a8a', i * 40 - 5, -22, 10, 18); rect(c, '#2a4a8a', i * 40 - 5, 4, 10, 18); }
        rect(c, '#e8e8ee', -10, -6, 20, 12); rect(c, '#d0d0d8', -4, 6, 8, 8);
        c.restore();
        break;
      case 'aurora':
        rect(c, '#0e1430', 10, 40, 400, 296); stars(c, 26, 200, 1, t);
        for (i = 0; i < 4; i++) {
          k = (e > 0 ? 0.35 + 0.5 * e : 0.25) * (0.7 + 0.3 * Math.sin(t * 1.5 + i));
          g = c.createLinearGradient(0, 70, 0, 250);
          g.addColorStop(0, 'rgba(160,90,200,0)'); g.addColorStop(0.5, 'rgba(90,230,150,' + k.toFixed(3) + ')'); g.addColorStop(1, 'rgba(90,230,150,0)');
          c.fillStyle = g; c.beginPath();
          for (x = 10; x <= 410; x += 10) { y = 90 + i * 14 + Math.sin(x * 0.02 + t * (0.6 + i * 0.2) + i * 2) * 26; if (x === 10) c.moveTo(x, y); else c.lineTo(x, y); }
          for (x = 410; x >= 10; x -= 10) { y = 220 + i * 6 + Math.sin(x * 0.02 + t * (0.6 + i * 0.2) + i * 2) * 20; c.lineTo(x, y); }
          c.closePath(); c.fill();
        }
        c.fillStyle = '#0a0e14'; poly(c, [10, 336, 10, 296, 100, 270, 190, 300, 280, 266, 410, 294, 410, 336]);
        break;
      case 'leak':
        rect(c, '#06081a', 10, 40, 400, 296); stars(c, 30, 336, 0.6, t); limb(c, 0.8);
        /* bits of air, each drifting straight out from the Earth and
           fading as it goes */
        for (i = 0; i < 18; i++) {
          u = e > 0 ? ((t * 0.2 + ((i * 7) % 18) / 18) % 1) : (((i * 7) % 18) / 18) * 0.5;
          var ang = Math.PI * 1.36 + (i / 17) * Math.PI * 0.28, d = 652 + u * 250, al = 0.95 * (1 - u * 0.8);
          x = 210 + Math.cos(ang) * d; y = 900 + Math.sin(ang) * d;
          nib(c, 'rgba(160,210,255,' + (al * 0.45).toFixed(3) + ')', 3);
          sline(c, x, y, 210 + Math.cos(ang) * (d - 18), 900 + Math.sin(ang) * (d - 18));
          c.fillStyle = 'rgba(200,230,255,' + al.toFixed(3) + ')'; circ(c, x, y, 3.5);
        }
        break;
      default:
        rect(c, '#06081a', 10, 40, 400, 296); stars(c, 40, 336, 0.6, t);
        k = e > 0 ? 0.25 + 0.5 * e * (0.8 + 0.2 * Math.sin(t * 2)) : 0.2;
        for (i = 6; i >= 1; i--) { c.fillStyle = 'rgba(140,190,255,' + (k * (1 - i / 7) * 0.5).toFixed(3) + ')'; circ(c, 210, 188, 70 + i * 12); }
        c.fillStyle = '#2a6ab0'; circ(c, 210, 188, 70);
        c.fillStyle = '#4a9a5a'; oval(c, 186, 170, 26, 18, 0.4); oval(c, 236, 206, 20, 14, -0.3);
        c.fillStyle = 'rgba(255,255,255,0.75)'; oval(c, 222, 156, 22, 6, 0.2); oval(c, 182, 214, 18, 5, -0.2);
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#2e4a72'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8a070', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    picture(c, C, play ? t : 0, play ? clamp((t - 0.3) / 0.6, 0, 1) : 0);
    c.restore();
  }

  /* the tower at the side: the five layers, the lowest at the bottom, the
     one it is in lit up */
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a3a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which layer?', 508, 104, 160);
    var y0 = 116, bh = 40, on;
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[KINDS.length - 1 - i], y = y0 + i * bh;
      on = K.id === C.k;
      rect(c, K.col, 432, y, 152, bh);
      c.fillStyle = i < 2 ? '#e8ecf8' : (i < 4 ? '#ffffff' : '#1a2a3a');
      cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.name, 508, y + bh / 2 + 1, 144);
    }
    for (i = 0; i < KINDS.length; i++) if (KINDS[KINDS.length - 1 - i].id === C.k) {
      nib(c, 'rgba(255,214,90,' + (0.5 + 0.5 * e).toFixed(3) + ')', 4); c.strokeRect(434, y0 + i * bh + 2, 148, bh - 4);
    }
    c.fillStyle = '#2a2a3a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var SK = GG.SkyLayers = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, skylayers: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 97, 1180, -300, 5, true, 2); },
    labelOf: function () { return ['SKY', 'sky tower']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find the layers of the sky' : 'Tap to look at today\u2019s sky cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a tall tower of blue bands on it. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        var cols = ['#9ccbea', '#6a9ad0', '#4a6aa8', '#33427a', '#1e2246'];
        for (var i = 0; i < 5; i++) rect(c, cols[i], -7, -20 - i * 6, 14, 6);
        nib(c, 'rgba(255,255,255,0.7)', 1); c.strokeRect(-7, -44, 14, 30);
        c.fillStyle = '#ffffff'; oval(c, -2, -18, 3.5, 1.6); oval(c, 1, -19, 2.5, 1.6);
        c.fillStyle = '#fff8d0'; circ(c, 3, -40, 0.9); circ(c, -3, -38, 0.7);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('ky-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0c040'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(SK, {
    key: 'skylayers', pre: 'ky', per: PER_DAY, order: order, qs: QS, facts: GG.SKYLAYER_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'The air around the Earth comes in layers. Going up, they are the troposphere, stratosphere, mesosphere, thermosphere and exosphere. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which layer is it in?';
    },
    run: 'Up through the sky\u2026', more: 'And a question about the sky:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the sky tower: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(SK, { key: 'skylayers', pre: 'ky', hint: 'Near here there is a little table with a tall blue tower. Which layer of the sky is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
