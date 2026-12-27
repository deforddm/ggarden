/* Guin's Garden - v1.311: Diamond, ruby, sapphire or emerald?

   A gem board: on the left of the card, a picture about one of four
   gemstones, like a famous blue diamond glowing red in the dark, a ruby in
   the sunshine, sapphires of every colour or an emerald by the pyramids;
   on the right, a dark velvet tray with the four, where the card's gem
   lights up and sparkles. Each day three cards come up, one at a time,
   out of twelve, and she says which gem the card is about: a diamond, a
   ruby, a sapphire or an emerald. The hardness board puts diamond at the
   top of the Mohs scale, but no table tells the gems apart.
   Every fact was checked (December 2026):
   - GIA (Gemological Institute of America), "Diamond": the only gem made
     of one single element, carbon; the hardest material on earth, 10 on
     the Mohs scale; forms only about 100 miles beneath the surface, most
     of them more than a billion years ago, deep in the mantle; the
     birthstone for April.
   - GIA, "Ruby": the most valuable variety of corundum, which also
     includes sapphire; pure corundum is colourless; chromium causes ruby's
     red; fine ruby glows red in sunlight thanks to red fluorescence;
     Mohs 9; the birthstone for July, and the gem of the 15th and 40th
     anniversaries.
   - GIA, "Sapphire": corundum of every colour but red (red is ruby),
     including violet, green, yellow, orange, pink and purple; often has
     fine needles of rutile inside, called silk; Mohs 9; the birthstone for
     September, and the gem of the 5th and 45th anniversaries.
   - GIA, "Emerald": the bluish green to green variety of beryl, the
     mineral that includes aquamarine; dealers call its inclusions its
     jardin, or garden; Mohs 7.5 to 8; the birthstone for May; the first
     known emerald mines were in Egypt, and the oldest emeralds are from
     South Africa.
   - Smithsonian National Museum of Natural History, news release on the
     Hope Diamond's glow: the 45.52-carat blue Hope Diamond, centrepiece of
     the National Gem Collection, gives a fiery red glow after ultraviolet
     light that goes on for more than a minute.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.gems = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,16,34,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7185;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'diamond', name: 'Diamond', short: 'Diamond', secret: 'Pure carbon' },
    { id: 'ruby', name: 'Ruby', short: 'Ruby', secret: 'Red corundum' },
    { id: 'sapphire', name: 'Sapphire', short: 'Sapphire', secret: 'Corundum, not red' },
    { id: 'emerald', name: 'Emerald', short: 'Emerald', secret: 'Green beryl' }
  ];
  var CARDS = [
    { id: 'carbon', k: 'diamond', name: 'One element only', ask: 'It is the only gem made of just one element: carbon.',
      says: 'Diamond! Diamond is the only gem made of a single element, carbon.' },
    { id: 'hardest', k: 'diamond', name: 'Hardest in nature', ask: 'It is the hardest material in nature, 10 on the Mohs scale.',
      says: 'Diamond! Diamond is 10 on the Mohs scale, the hardest of all.' },
    { id: 'hope', k: 'diamond', name: 'A red glow after UV', ask: 'A famous blue one at the Smithsonian glows fiery red for more than a minute after ultraviolet light shines on it.',
      says: 'Diamond! The blue Hope Diamond glows red after ultraviolet light.' },
    { id: 'chromium', k: 'ruby', name: 'A touch of chromium', ask: 'A trace of the element chromium gives this gem its red colour.',
      says: 'Ruby! A trace of chromium makes ruby red.' },
    { id: 'july', k: 'ruby', name: 'For July birthdays', ask: 'It is the birthstone for July, and the gem of the 40th anniversary.',
      says: 'Ruby! Ruby is the birthstone for July.' },
    { id: 'sunglow', k: 'ruby', name: 'Glowing in sunlight', ask: 'The finest ones glow an even deeper red in sunlight, because they fluoresce.',
      says: 'Ruby! The finest rubies glow red in sunlight.' },
    { id: 'notred', k: 'sapphire', name: 'Any colour but red', ask: 'It can be blue, pink, yellow, green, violet or orange: any colour except red.',
      says: 'Sapphire! Sapphire comes in every colour but red.' },
    { id: 'silk', k: 'sapphire', name: 'Needles called silk', ask: 'It often has fine needles of another mineral inside it, which gemmologists call silk.',
      says: 'Sapphire! The fine needles inside a sapphire are called silk.' },
    { id: 'sept', k: 'sapphire', name: 'September birthdays', ask: 'It is the birthstone for September, and the gem of the 5th and 45th anniversaries.',
      says: 'Sapphire! Sapphire is the birthstone for September.' },
    { id: 'beryl', k: 'emerald', name: 'Kin to aquamarine', ask: 'It is the same mineral as aquamarine, beryl, but green instead of blue.',
      says: 'Emerald! Emerald and aquamarine are both kinds of the mineral beryl.' },
    { id: 'garden', k: 'emerald', name: 'A garden inside', ask: 'Gem dealers call the marks trapped inside it its jardin, French for garden.',
      says: 'Emerald! The marks inside an emerald are called its jardin, or garden.' },
    { id: 'egypt', k: 'emerald', name: 'First mined in Egypt', ask: 'The first known mines for this green gem were in Egypt.',
      says: 'Emerald! The first known emerald mines were in Egypt.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'carbon', q: 'What is a diamond made of?',
      opts: ['Carbon', 'Iron', 'Glass'], right: 0,
      why: 'Diamond is the only gem made of a single element: carbon.' },
    { id: 'red', q: 'What makes a ruby red?',
      opts: ['A trace of chromium', 'Red paint', 'Rust'], right: 0,
      why: 'A trace of the element chromium gives ruby its red colour.' },
    { id: 'name', q: 'What is red corundum called?',
      opts: ['A ruby', 'An emerald', 'A diamond'], right: 0,
      why: 'Ruby and sapphire are both corundum: a red one is a ruby, and every other colour is a sapphire.' },
    { id: 'beryl', q: 'Which mineral is emerald a kind of?',
      opts: ['Beryl', 'Quartz', 'Corundum'], right: 0,
      why: 'Emerald is the green variety of beryl, the same mineral as aquamarine.' },
    { id: 'mohs', q: 'How hard is diamond on the Mohs scale?',
      opts: ['10, the hardest', '7, like quartz', '1, like talc'], right: 0,
      why: 'Diamond is 10 on the Mohs scale, the hardest material in nature.' },
    { id: 'garden', q: 'What do gem dealers call the marks inside an emerald?',
      opts: ['Its garden', 'Its map', 'Its shadow'], right: 0,
      why: 'They call them its jardin, French for garden.' },
    { id: 'sept', q: 'Which month has sapphire as its birthstone?',
      opts: ['September', 'March', 'June'], right: 0,
      why: 'Sapphire is the birthstone for September.' },
    { id: 'hope', q: 'What does the blue Hope Diamond do after ultraviolet light shines on it?',
      opts: ['It glows red for over a minute', 'It turns from blue to a bright grass green', 'It goes soft'], right: 0,
      why: 'After ultraviolet light, the Hope Diamond glows fiery red for more than a minute.' }
  ];
  GG.GEM_FACTS = [
    'Diamond is the only gem made of a single element: carbon. It is the hardest material in nature, 10 on the Mohs scale, and the birthstone for April.',
    'Most diamonds formed more than a billion years ago, about 100 miles (160 km) below the surface, deep in the Earth\u2019s mantle, where it is very hot and the pressure is huge.',
    'The blue Hope Diamond, 45.52 carats, is the centrepiece of the National Gem Collection at the Smithsonian\u2019s National Museum of Natural History. After ultraviolet light, it glows fiery red for more than a minute.',
    'Ruby and sapphire are the same mineral, corundum, which has no colour at all when it is pure. A red one is a ruby, and every other colour is a sapphire. Both are 9 on the Mohs scale.',
    'A trace of chromium gives ruby its red colour, and the finest rubies glow red in sunlight. Ruby is the birthstone for July.',
    'Sapphires come in blue, violet, green, yellow, orange, pink and purple. Many have fine needles of another mineral inside, called silk. Sapphire is the birthstone for September.',
    'Emerald is the green variety of beryl, the same mineral as aquamarine. It is 7.5 to 8 on the Mohs scale, and the birthstone for May.',
    'Emeralds usually have marks inside them, which gem dealers like to call their jardin, French for garden.',
    'The first known emerald mines were in Egypt, and the oldest emeralds come from South Africa.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var GC = { diamond: ['#e8f4fa', '#b8d4e4', '#ffffff'], ruby: ['#d8203a', '#8a0c20', '#ff8a9a'], sapphire: ['#2850c8', '#14286a', '#8ab0ff'], emerald: ['#18a060', '#0a5a34', '#7ae0a8'] };
  /* a cut gem of kind k, centred at (x, y), r across; lit: sparkling */
  function gem(c, k, x, y, r, lit, col) {
    var C = col || GC[k], i, a;
    c.save(); c.lineJoin = 'round';
    if (k === 'emerald') {
      /* a step-cut rectangle with cut corners */
      var w = r * 1.5, h = r * 1.05, q = r * 0.3;
      var out = [x - w / 2 + q, y - h / 2, x + w / 2 - q, y - h / 2, x + w / 2, y - h / 2 + q, x + w / 2, y + h / 2 - q, x + w / 2 - q, y + h / 2, x - w / 2 + q, y + h / 2, x - w / 2, y + h / 2 - q, x - w / 2, y - h / 2 + q];
      c.fillStyle = C[1]; c.beginPath(); for (i = 0; i < out.length; i += 2) c[i ? 'lineTo' : 'moveTo'](out[i], out[i + 1]); c.closePath(); c.fill();
      c.fillStyle = C[0]; c.fillRect(x - w / 2 + q, y - h / 2 + q * 0.8, w - 2 * q, h - 1.6 * q);
      c.fillStyle = C[2]; c.globalAlpha = 0.5; c.fillRect(x - w / 2 + q * 1.6, y - h / 2 + q * 1.4, w - 3.2 * q, h - 2.8 * q); c.globalAlpha = 1;
      nib(c, 'rgba(255,255,255,0.35)', Math.max(1, r * 0.04)); sline(c, x - w / 2, y - h / 2 + q, x - w / 2 + q, y - h / 2 + q * 0.8); sline(c, x + w / 2, y - h / 2 + q, x + w / 2 - q, y - h / 2 + q * 0.8);
    } else if (k === 'diamond') {
      /* a brilliant, seen from the side: a flat top, a crown and a point */
      var tw = r * 0.55, cw = r, ty = y - r * 0.45, gy = y - r * 0.15, py = y + r * 0.75;
      c.fillStyle = C[1]; c.beginPath(); c.moveTo(x - cw, gy); c.lineTo(x + cw, gy); c.lineTo(x, py); c.closePath(); c.fill();
      c.fillStyle = C[0]; c.beginPath(); c.moveTo(x - tw, ty); c.lineTo(x + tw, ty); c.lineTo(x + cw, gy); c.lineTo(x - cw, gy); c.closePath(); c.fill();
      nib(c, 'rgba(120,150,180,0.7)', Math.max(1, r * 0.035));
      for (i = -2; i <= 2; i++) { sline(c, x + i * cw / 2.5, gy, x, py); }
      sline(c, x - tw, ty, x - cw * 0.45, gy); sline(c, x + tw, ty, x + cw * 0.45, gy); sline(c, x, ty, x - cw * 0.2, gy); sline(c, x, ty, x + cw * 0.2, gy);
    } else {
      /* an oval (ruby) or a cushion (sapphire), from above, with facets */
      var rx = r * (k === 'ruby' ? 0.95 : 0.9), ry = r * (k === 'ruby' ? 0.72 : 0.8);
      c.fillStyle = C[1];
      if (k === 'ruby') ell(c, x, y, rx, ry);
      else { c.beginPath(); c.moveTo(x - rx + r * 0.25, y - ry); c.lineTo(x + rx - r * 0.25, y - ry); c.quadraticCurveTo(x + rx, y - ry, x + rx, y - ry + r * 0.25); c.lineTo(x + rx, y + ry - r * 0.25); c.quadraticCurveTo(x + rx, y + ry, x + rx - r * 0.25, y + ry); c.lineTo(x - rx + r * 0.25, y + ry); c.quadraticCurveTo(x - rx, y + ry, x - rx, y + ry - r * 0.25); c.lineTo(x - rx, y - ry + r * 0.25); c.quadraticCurveTo(x - rx, y - ry, x - rx + r * 0.25, y - ry); c.fill(); }
      c.fillStyle = C[0]; ell(c, x, y, rx * 0.62, ry * 0.62);
      nib(c, 'rgba(255,255,255,0.3)', Math.max(1, r * 0.035));
      for (i = 0; i < 8; i++) { a = i * TAU / 8; sline(c, x + Math.cos(a) * rx * 0.62, y + Math.sin(a) * ry * 0.62, x + Math.cos(a) * rx * 0.97, y + Math.sin(a) * ry * 0.97); }
    }
    /* a gleam */
    c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.moveTo(x - r * 0.35, y - r * 0.25); c.lineTo(x - r * 0.15, y - r * 0.33); c.lineTo(x - r * 0.25, y - r * 0.12); c.closePath(); c.fill();
    if (lit) for (i = 0; i < 4; i++) { a = i * TAU / 4 + 0.4; spark(c, x + Math.cos(a) * r * 1.15, y + Math.sin(a) * r * 0.9, r * 0.22); }
    c.restore();
  }
  function spark(c, x, y, s) {
    c.fillStyle = '#ffffff';
    c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + s * 0.25, y - s * 0.25); c.lineTo(x + s, y); c.lineTo(x + s * 0.25, y + s * 0.25); c.lineTo(x, y + s); c.lineTo(x - s * 0.25, y + s * 0.25); c.lineTo(x - s, y); c.lineTo(x - s * 0.25, y - s * 0.25); c.closePath(); c.fill();
  }
  function halo(c, x, y, r, rgb, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  /* a calendar page with one day ringed, for a birthstone */
  function calendar(c, x, y, w, h, top) {
    rect(c, '#f6f2ea', x, y, w, h); c.fillStyle = top; c.fillRect(x, y, w, h * 0.2);
    c.fillStyle = '#c8c0b4'; for (var r = 0; r < 4; r++) for (var q = 0; q < 7; q++) c.fillRect(x + 8 + q * (w - 16) / 7, y + h * 0.28 + r * (h * 0.66) / 4, (w - 16) / 7 - 4, h * 0.66 / 4 - 5);
    nib(c, '#9a9088', 3); sline(c, x + w * 0.3, y - 6, x + w * 0.3, y + 8); sline(c, x + w * 0.7, y - 6, x + w * 0.7, y + 8);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { carbon: '#1c1a2a', hardest: '#24202e', hope: '#0c0a14', chromium: '#2a1a20', july: '#e8d8b0', sunglow: '#8ac8f0',
    notred: '#1e1a2c', silk: '#101830', sept: '#d8b890', beryl: '#1a2a2a', garden: '#0e2018', egypt: '#e8c88a' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, j, x, y;
    if (id === 'carbon') {
      /* carbon atoms, each joined to four others, behind the gem */
      nib(c, 'rgba(160,200,230,0.6)', 3);
      var P = [];
      for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) P.push([42 + i * 46 + (j % 2) * 23, 80 + j * 48]);
      P.forEach(function (p) { P.forEach(function (q) { var d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d > 1 && d < 54) sline(c, p[0], p[1], q[0], q[1]); }); });
      c.fillStyle = '#4a4a5a'; P.forEach(function (p) { circ(c, p[0], p[1], 7); });
      c.fillStyle = '#7a7a8a'; P.forEach(function (p) { circ(c, p[0] - 2, p[1] - 2, 3); });
      halo(c, 110, 250, 50, '220,240,255', 0.5);
      gem(c, 'diamond', 110, 250, 40, true);
    } else if (id === 'hardest') {
      /* the ten steps of the Mohs scale, rising, the diamond on the top one */
      for (i = 0; i < 10; i++) {
        var sx = 20 + i * 17, sh = 22 + i * 19;
        c.fillStyle = i === 9 ? '#f4e6a8' : 'rgba(200,190,220,' + (0.3 + i * 0.05) + ')';
        c.fillRect(sx, 300 - sh, 16, sh);
      }
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#f4f0f8'; c.fillText('1', 28, 288);
      c.fillStyle = '#2a2236'; c.fillText('10', 181, 288);
      halo(c, 181, 86, 36, '220,240,255', 0.6);
      gem(c, 'diamond', 181, 90, 17, true);
    } else if (id === 'hope') {
      /* a case in a dark hall, the blue diamond glowing red */
      c.fillStyle = '#2a2a34'; c.fillRect(48, 210, 124, 92);
      c.fillStyle = 'rgba(200,220,240,0.12)'; c.fillRect(56, 110, 108, 100);
      nib(c, 'rgba(200,220,240,0.4)', 2); c.strokeRect(56, 110, 108, 100);
      halo(c, 110, 166, 70, '255,60,40', 0.65);
      gem(c, 'diamond', 110, 166, 26, false, ['#5a88d8', '#24489a', '#a8c8ff']);
      c.fillStyle = '#c8b070'; c.fillRect(70, 196, 80, 6);
    } else if (id === 'chromium') {
      /* the element chromium's square, and the red gem */
      rect(c, '#d0d4dc', 40, 76, 64, 64); c.fillStyle = '#2a3040'; c.font = '800 28px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Cr', 72, 112);
      c.font = '700 15px Nunito, sans-serif'; c.fillText('24', 58, 88);
      c.fillStyle = '#e8b0b8'; for (i = 0; i < 7; i++) { circ(c, 96 + i * 5, 150 + i * 9, 3); }
      halo(c, 128, 236, 54, '255,60,80', 0.5);
      gem(c, 'ruby', 128, 236, 40, true);
    } else if (id === 'july') {
      calendar(c, 40, 80, 140, 120, '#d8203a');
      nib(c, '#d8203a', 4); c.beginPath(); c.arc(40 + 8 + 4 * 128 / 7 + 6, 80 + 120 * 0.28 + 2 * 120 * 0.66 / 4 + 8, 14, 0, TAU); c.stroke();
      /* summer: the Sun */
      c.fillStyle = '#ffc830'; circ(c, 172, 236, 16);
      gem(c, 'ruby', 82, 252, 30, true);
    } else if (id === 'sunglow') {
      c.fillStyle = '#ffe070'; circ(c, 60, 92, 26);
      nib(c, 'rgba(255,230,120,0.8)', 4); for (i = 0; i < 4; i++) sline(c, 80 + i * 8, 112 + i * 6, 112 + i * 4, 206 - i * 4);
      c.fillStyle = '#7a5a40'; c.fillRect(18, 262, 184, 40);
      halo(c, 126, 226, 64, '255,40,70', 0.7);
      gem(c, 'ruby', 126, 226, 38, true);
    } else if (id === 'notred') {
      var SC = [['#2850c8', '#14286a', '#8ab0ff'], ['#e870b0', '#a83070', '#ffc0e0'], ['#e8c820', '#a88a10', '#fff0a0'], ['#30a070', '#18604a', '#a0f0c8'], ['#8050d0', '#4a2888', '#d0b0ff'], ['#f08a30', '#a85010', '#ffd0a0']];
      for (i = 0; i < 6; i++) gem(c, 'sapphire', 64 + (i % 2) * 92, 98 + Math.floor(i / 2) * 76, 28, false, SC[i]);
    } else if (id === 'silk') {
      /* close up, through a magnifying glass: fine needles crossing */
      c.fillStyle = '#2850c8'; circ(c, 110, 170, 82);
      c.fillStyle = '#3a64dc'; circ(c, 110, 170, 60);
      c.save(); c.beginPath(); c.arc(110, 170, 80, 0, TAU); c.clip();
      nib(c, 'rgba(230,240,255,0.7)', 1.5);
      for (j = 0; j < 3; j++) { var an = j * Math.PI / 3; for (i = -5; i <= 5; i++) { var ox = Math.cos(an + Math.PI / 2) * i * 14, oy = Math.sin(an + Math.PI / 2) * i * 14; sline(c, 110 + ox - Math.cos(an) * 30, 170 + oy - Math.sin(an) * 30, 110 + ox + Math.cos(an) * 30, 170 + oy + Math.sin(an) * 30); } }
      c.restore();
      nib(c, '#c8ccd4', 8); c.beginPath(); c.arc(110, 170, 84, 0, TAU); c.stroke();
      nib(c, '#6a4a2a', 12); sline(c, 168, 230, 196, 262);
    } else if (id === 'sept') {
      calendar(c, 40, 80, 140, 120, '#2850c8');
      nib(c, '#2850c8', 4); c.beginPath(); c.arc(40 + 8 + 2 * 128 / 7 + 6, 80 + 120 * 0.28 + 1 * 120 * 0.66 / 4 + 8, 14, 0, TAU); c.stroke();
      /* autumn leaves */
      var LC = ['#d86a20', '#c84a20', '#e8a030'];
      for (i = 0; i < 4; i++) { c.fillStyle = LC[i % 3]; c.save(); c.translate(150 + (i % 2) * 24, 230 + i * 14); c.rotate(i); ell(c, 0, 0, 12, 7); c.restore(); }
      gem(c, 'sapphire', 82, 252, 30, true);
    } else if (id === 'beryl') {
      /* two six-sided crystals of beryl: one green, one blue */
      var crystal = function (x0, h, cols) {
        c.fillStyle = cols[1]; c.fillRect(x0 - 22, 280 - h, 44, h);
        c.fillStyle = cols[0]; c.fillRect(x0 - 10, 280 - h, 20, h);
        c.fillStyle = cols[2]; c.beginPath(); c.moveTo(x0 - 22, 280 - h); c.lineTo(x0 - 10, 280 - h - 8); c.lineTo(x0 + 10, 280 - h - 8); c.lineTo(x0 + 22, 280 - h); c.lineTo(x0 + 10, 280 - h + 6); c.lineTo(x0 - 10, 280 - h + 6); c.closePath(); c.fill();
      };
      c.fillStyle = '#4a4a46'; c.fillRect(18, 278, 184, 24);
      crystal(76, 170, GC.emerald);
      crystal(150, 120, ['#7ac8e8', '#3a8ab0', '#c0ecff']);
    } else if (id === 'garden') {
      c.fillStyle = '#18a060'; c.fillRect(34, 84, 152, 196);
      c.fillStyle = '#20b870'; c.fillRect(52, 102, 116, 160);
      /* the marks inside, like plants growing */
      nib(c, 'rgba(10,70,40,0.8)', 2.5);
      for (i = 0; i < 6; i++) {
        x = 64 + i * 18; y = 250 - (i % 3) * 10;
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 4, y - 40, x + 6, y - 70 - (i % 2) * 20); c.stroke();
        for (j = 1; j < 4; j++) { var ly = y - j * 18; sline(c, x + 1, ly, x - 9, ly - 8); sline(c, x + 1, ly, x + 11, ly - 6); }
      }
      c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(56, 106, 30, 8);
    } else if (id === 'egypt') {
      c.fillStyle = '#c89a5a'; c.beginPath(); c.moveTo(30, 230); c.lineTo(86, 140); c.lineTo(142, 230); c.closePath(); c.fill();
      c.fillStyle = '#b08448'; c.beginPath(); c.moveTo(86, 140); c.lineTo(142, 230); c.lineTo(100, 230); c.closePath(); c.fill();
      c.fillStyle = '#d4a868'; c.beginPath(); c.moveTo(120, 230); c.lineTo(160, 168); c.lineTo(200, 230); c.closePath(); c.fill();
      c.fillStyle = '#ffe08a'; circ(c, 170, 86, 16);
      c.fillStyle = '#d8b070'; c.fillRect(18, 230, 184, 72);
      halo(c, 80, 266, 40, '60,220,140', 0.5);
      gem(c, 'emerald', 80, 266, 26, true);
    }
    c.restore();
  }

  /* ---------- the board on the right: the four gems on a velvet tray ---------- */
  var BG = '#1e1022';
  var IX = { diamond: 238, ruby: 284, sapphire: 330, emerald: 376 }, IY = 86;
  var GX = { diamond: 262, ruby: 352, sapphire: 262, emerald: 352 }, GY = { diamond: 176, ruby: 176, sapphire: 238, emerald: 238 };
  var GLOW = { diamond: '230,244,255', ruby: '255,60,80', sapphire: '80,130,255', emerald: '60,220,140' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-gems', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      rect(e2, '#3a1a3e', 222, 140, 172, 128);
      e2.fillStyle = '#4a2450'; KINDS.forEach(function (K) { ell(e2, GX[K.id], GY[K.id] + 6, 34, 24); });
      KINDS.forEach(function (K) { e2.globalAlpha = 0.6; gem(e2, K.id, GX[K.id], GY[K.id], 22, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    halo(c, GX[k], GY[k], 40 + 3 * Math.sin(t * 4), GLOW[k], 0.6);
    gem(c, k, GX[k], GY[k], 22 + 2 * g, true);
    nib(c, GOLD, 2); c.beginPath(); c.ellipse(GX[k], GY[k] + 6, 36, 26, 0, 0, TAU); c.stroke();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6eef8'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { diamond: 'only carbon', ruby: 'red corundum', sapphire: 'corundum, not red', emerald: 'green beryl' };

  /* the key at the side: a little gem of each kind */
  function sign(c, k, x, y) {
    c.fillStyle = '#3a1a3e'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    gem(c, k, x, y + (k === 'diamond' ? 1 : 0), k === 'emerald' ? 11 : 12, false);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Gems = GG.dr.kit('gems', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'gems', pre: 'gj', per: PER_DAY, order: order, qs: QS, facts: GG.GEM_FACTS, next: 'nextCard',
    intro: 'Diamond, ruby, sapphire and emerald are four precious gems. Diamond is carbon, ruby and sapphire are both the mineral corundum, and emerald is the mineral beryl.',
    q: 'Which gem is the card about?',
    run: 'Watch the tray\u2026', more: 'And a question about gems:',
    at: 'the gem board'
  });
  GG.tableBase(SET, { label: ['GEMS', 'gem board'], prompt: ['Tap to look at the gems', 'Tap to look at today\u2019s gem cards'], spot: [238, -1180, 300, 13, true, 2], key: 'gems', pre: 'gj', hint: 'Near here there is a gem board. Is each card about a diamond, a ruby, a sapphire or an emerald?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a red gem. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#3a1a3e'; c.fillRect(-18, -46, 36, 30);
      gem(c, 'ruby', 0, -31, 10, false);
    }], draw: ['gj-stage', GG.dr.scene(SET, 'screen-gems', BG, '#f6eef8', '#faf4fa', '#f6eef8', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
