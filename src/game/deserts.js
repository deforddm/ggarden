/* Guin's Garden - v1.178: Which kind of desert?

   A little table with a model desert: a sand dune under a hot sun. Each
   day three cards come up, one at a time, out of twelve: dry winds clearing
   the clouds, the Sahara, sunshine on the sand, land behind the mountains,
   rain on one side, the Turpan Depression, a cold current along a western
   coast, fog rolling in from the sea, the Atacama, a land too cold for
   much rain or snow, bare rock and gravel, and the Dry Valleys of
   Antarctica. She says which kind of desert it is: a trade wind desert, a
   rain shadow desert, a coastal desert or a polar desert. Then the picture
   comes alive.
   Every fact was checked (December 2026), in the US Geological Survey's
   "Deserts: Geology and Resources", its page on the types of deserts:
   deserts are classified by their geographical location and dominant
   weather pattern; the trade winds heat up as they move towards the
   Equator, dissipate cloud cover and let more sunlight heat the land; the
   Sahara, in North Africa, is a trade wind desert and has had temperatures
   as high as 57 degrees C; rain shadow deserts form because tall mountain
   ranges keep moisture-rich clouds from reaching the land on the far
   (leeward) side, as the air rising over the mountains loses its water;
   the Turpan Depression, by the Tian Shan in China, is in a rain shadow
   desert; coastal deserts are generally on the western edges of
   continents near the Tropics of Cancer and Capricorn, beside cold ocean
   currents; winter fogs made by upwelling cold currents often blanket
   coastal deserts and block the sunshine; morning fog moistens the dunes of
   the Namib, and crescent-shaped dunes are common there; the Atacama, in
   South America, is Earth's driest desert, where measurable rain (1 mm or
   more) may fall as rarely as once every 5 to 20 years; polar deserts get
   less than 250 mm of precipitation a year, and their warmest month
   averages below 10 degrees C; they cover nearly 5 million square
   kilometres, mostly bedrock or gravel plains; freezing and thawing make
   patterns on the ground there, up to 5 metres across; the Dry Valleys of
   Antarctica have been free of ice for thousands of years.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.deserts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'trade', 'shadow',
   'coast' or 'polar'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3195;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var SAND = '#e8c47a', SAND2 = '#d4a85a', SKY = '#bfe3f6', HOT = '#f6e2b0', SEA = '#2f6a9a', ROCK = '#7a7a84', GREY = '#9a968c';
  var KINDS = [
    { id: 'trade', name: 'Trade wind desert', short: 'Trade wind', secret: 'Dry winds clear the clouds' },
    { id: 'shadow', name: 'Rain shadow desert', short: 'Rain shadow', secret: 'Mountains block the rain' },
    { id: 'coast', name: 'Coastal desert', short: 'Coastal', secret: 'A cold sea beside it' },
    { id: 'polar', name: 'Polar desert', short: 'Polar', secret: 'Very cold and dry' }
  ];
  var CARDS = [
    { id: 'wind', k: 'trade', name: 'Dry winds', ask: 'Dry winds warm up as they blow towards the Equator, and clear the clouds away as they go.',
      says: 'Trade wind desert! The trade winds warm up as they blow towards the Equator, and clear away the clouds.' },
    { id: 'sahara', k: 'trade', name: 'The Sahara', ask: 'The Sahara, in North Africa, where it has been as hot as 57 \u00b0C.',
      says: 'Trade wind desert! The Sahara, in North Africa, is a trade wind desert. It has been as hot as 57 \u00b0C.' },
    { id: 'sun', k: 'trade', name: 'Sunshine on sand', ask: 'With the clouds blown away, more sunshine reaches the ground and heats the land.',
      says: 'Trade wind desert! With the clouds cleared away by the trade winds, more sunshine reaches the ground and heats it.' },
    { id: 'block', k: 'shadow', name: 'Behind the mountains', ask: 'Tall mountains stop the clouds full of rain from reaching the land on their far side.',
      says: 'Rain shadow desert! Tall mountains stop clouds full of rain from reaching the land behind them.' },
    { id: 'drop', k: 'shadow', name: 'Rain on one side', ask: 'Air rising over a mountain range drops its rain on one side, and the other side stays dry.',
      says: 'Rain shadow desert! Air rising over the mountains loses its water on the way up, so the far side stays dry.' },
    { id: 'turpan', k: 'shadow', name: 'Turpan Depression', ask: 'The Turpan Depression in China, a dry land behind the tall Tian Shan mountains.',
      says: 'Rain shadow desert! The Turpan Depression, by the Tian Shan mountains in China, is a rain shadow desert.' },
    { id: 'west', k: 'coast', name: 'A cold current', ask: 'A desert on the western edge of a continent, near the Tropic of Cancer or Capricorn, with a cold ocean current running past it.',
      says: 'Coastal desert! Coastal deserts are usually on the western edges of continents, beside cold ocean currents.' },
    { id: 'fog', k: 'coast', name: 'Fog from the sea', ask: 'Thick fog from the cold sea rolls over the sand dunes and blocks out the sunshine.',
      says: 'Coastal desert! Cold ocean currents make fogs that often cover coastal deserts. Morning fog dampens the dunes of the Namib.' },
    { id: 'atacama', k: 'coast', name: 'The Atacama', ask: 'The Atacama, in South America, where enough rain to measure may fall only once every 5 to 20 years.',
      says: 'Coastal desert! The Atacama is the driest desert on Earth. Enough rain to measure may fall only once every 5 to 20 years.' },
    { id: 'cold', k: 'polar', name: 'Cold and dry', ask: 'Less than 250 mm of rain and snow a year, and even the warmest month averages below 10 \u00b0C.',
      says: 'Polar desert! Polar deserts get less than 250 mm of rain and snow a year, and their warmest month averages below 10 \u00b0C.' },
    { id: 'gravel', k: 'polar', name: 'Rock and gravel', ask: 'Wide, cold plains of bare rock and gravel, where freezing and thawing make patterns in the ground.',
      says: 'Polar desert! Polar deserts are mostly bare rock or gravel plains, and freezing and thawing make patterns in the ground, up to 5 metres across.' },
    { id: 'valley', k: 'polar', name: 'The Dry Valleys', ask: 'The Dry Valleys of Antarctica, which have been free of ice for thousands of years.',
      says: 'Polar desert! The Dry Valleys of Antarctica are a polar desert, free of ice for thousands of years.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'sahara', q: 'Which of these is a trade wind desert?',
      opts: ['The Sahara', 'The Atacama', 'The Dry Valleys'], right: 0,
      why: 'The Sahara, in North Africa, is a trade wind desert. It has been as hot as 57 \u00b0C.' },
    { id: 'shadow', q: 'What makes a rain shadow desert dry?',
      opts: ['Mountains block the rain clouds', 'A cold sea', 'Too much sun'], right: 0,
      why: 'Tall mountains stop clouds full of rain from reaching the land behind them.' },
    { id: 'driest', q: 'Which is the driest desert on Earth?',
      opts: ['The Atacama', 'The Sahara', 'The Sonoran'], right: 0,
      why: 'The Atacama, in South America, is the driest desert on Earth.' },
    { id: 'polar', q: 'Polar deserts get less than how much rain and snow a year?',
      opts: ['250 mm', '2 metres', '25 metres'], right: 0,
      why: 'Polar deserts get less than 250 mm of rain and snow a year.' },
    { id: 'west', q: 'Coastal deserts are usually on which edge of a continent?',
      opts: ['The western edge', 'The eastern edge', 'The middle'], right: 0,
      why: 'Coastal deserts are usually on the western edges of continents, beside cold ocean currents.' },
    { id: 'trade', q: 'As the trade winds blow towards the Equator, they...',
      opts: ['warm up and clear the clouds', 'freeze', 'bring snow'], right: 0,
      why: 'The trade winds warm up as they blow towards the Equator, and clear away the clouds.' },
    { id: 'fog', q: 'What do the cold currents beside a coastal desert make?',
      opts: ['Fog', 'Sand dunes', 'Volcanoes'], right: 0,
      why: 'Cold ocean currents make fogs that often cover coastal deserts and block out the sunshine.' },
    { id: 'kinds', q: 'Deserts are sorted into kinds by where they are and their...',
      opts: ['usual weather', 'colour of sand', 'tallest dune'], right: 0,
      why: 'Deserts are sorted into kinds by where they are and by their usual weather.' }
  ];
  GG.DESERT_FACTS = [
    'Deserts are sorted into kinds by where they are and by their usual weather. Trade wind, rain shadow, coastal and polar deserts are four of the kinds.',
    'The trade winds warm up as they blow towards the Equator. They clear away the clouds, so more sunshine reaches the ground.',
    'The Sahara, in North Africa, is a trade wind desert. It has been as hot as 57 \u00b0C.',
    'In a rain shadow desert, tall mountains stop clouds full of rain from reaching the land behind them.',
    'Coastal deserts are usually on the western edges of continents, near the Tropics of Cancer and Capricorn, beside cold ocean currents.',
    'The Atacama, in South America, is the driest desert on Earth. Enough rain to measure may fall there only once every 5 to 20 years.',
    'The Namib, in Africa, is a coastal desert with crescent-shaped sand dunes and morning fog.',
    'Polar deserts get less than 250 mm of rain and snow a year, and their warmest month averages below 10 \u00b0C.',
    'Polar deserts cover nearly 5 million square kilometres of Earth, mostly bare rock or gravel plains.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('deserts', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8, x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10, x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10]);
  }
  function sun(c, x, y, r, t) {
    c.fillStyle = 'rgba(255,220,90,0.35)'; circ(c, x, y, r * 1.6);
    nib(c, '#f6b830', 3);
    for (var i = 0; i < 10; i++) { var a = i * TAU / 10 + t * 0.4; sline(c, x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 1.2, x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * 1.5); }
    c.fillStyle = '#ffd34a'; circ(c, x, y, r);
  }
  function cloud(c, x, y, s, col) {
    c.fillStyle = col || '#ffffff';
    oval(c, x, y, 34 * s, 14 * s); circ(c, x - 14 * s, y - 8 * s, 14 * s); circ(c, x + 10 * s, y - 12 * s, 17 * s);
  }
  /* rolling dunes from x0 to x1, their tops near y */
  function dunes(c, x0, x1, y, col, col2, ph) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x0, 336);
    for (var x = x0; x <= x1; x += 10) c.lineTo(x, y + Math.sin(x * 0.03 + (ph || 0)) * 14 + Math.sin(x * 0.011) * 10);
    c.lineTo(x1, 336); c.closePath(); c.fill();
    if (col2) { nib(c, col2, 2); for (var i = 0; i < 5; i++) { var xx = x0 + 20 + i * (x1 - x0 - 40) / 4; c.beginPath(); c.moveTo(xx - 16, y + 40); c.quadraticCurveTo(xx, y + 34, xx + 16, y + 40); c.stroke(); } }
  }
  function mountain(c, x, base, w, h, col) {
    c.fillStyle = col || ROCK; poly(c, [x - w, base, x, base - h, x + w, base]);
    c.fillStyle = '#ffffff'; poly(c, [x - w * 0.28, base - h * 0.72, x, base - h, x + w * 0.28, base - h * 0.72, x + w * 0.1, base - h * 0.66, x - w * 0.08, base - h * 0.74]);
  }
  function rain(c, x0, x1, y0, y1, t, a) {
    nib(c, 'rgba(70,120,200,' + (a == null ? 0.8 : a) + ')', 2);
    for (var i = 0; i < 18; i++) { var x = x0 + (i * 37) % Math.max(10, x1 - x0), y = y0 + ((i * 29 + t * 160) % Math.max(10, y1 - y0)); sline(c, x, y, x - 2, y + 10); }
  }
  function thermo(c, x, y, h, f, label) {
    GG.dr.rect(c, '#ffffff', x - 9, y - h, 18, h + 6);
    c.fillStyle = '#ffffff'; circ(c, x, y + 10, 14);
    c.fillStyle = '#e8503a'; circ(c, x, y + 10, 10); c.fillRect(x - 4, y - h * f, 8, h * f + 10);
    if (label) { c.fillStyle = '#3a2a1a'; cfont(c, '800 18px Nunito, sans-serif'); c.fillText(label, x, y - h - 16); }
  }
  function snowflake(c, x, y, r) {
    nib(c, '#ffffff', 2); c.beginPath();
    for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3; c.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    c.stroke();
  }

  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y, play = e > 0, tt = play ? t : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'wind':
        rect(c, SKY, 10, 40, 400, 296);
        dunes(c, 10, 410, 270, SAND, SAND2, 0);
        u = play ? clamp((t - 0.2) / 2.4, 0, 1) : 0;
        for (i = 0; i < 4; i++) { c.save(); c.globalAlpha = 1 - u * (0.4 + i * 0.15); cloud(c, 80 + i * 90 + u * 60, 90 + (i % 2) * 30, 0.9); c.restore(); }
        if (play) for (i = 0; i < 4; i++) { var w = (t * 0.5 + i / 4) % 1; x = 20 + w * 330; y = 170 + i * 22; arrow(c, x, y, x + 46, y, 'rgba(200,120,40,' + (0.9 * e).toFixed(3) + ')', 3); }
        if (play) { c.fillStyle = 'rgba(90,60,20,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('towards the Equator \u2192', 290, 318); }
        break;
      case 'sahara':
        rect(c, HOT, 10, 40, 400, 296);
        sun(c, 90, 100, 30, tt);
        dunes(c, 10, 410, 250, '#e6b45a', null, 1.2); dunes(c, 10, 410, 290, '#d89a44', '#c08030', 2.6);
        u = play ? ease(clamp((t - 0.2) / 2, 0, 1)) : 0.3;
        thermo(c, 330, 210, 120, 0.3 + 0.65 * u, play && u > 0.98 ? '57 \u00b0C' : '');
        if (play) { c.fillStyle = 'rgba(90,50,10,' + e.toFixed(3) + ')'; cfont(c, '800 18px Nunito, sans-serif'); c.fillText('the Sahara', 150, 318); }
        break;
      case 'sun':
        rect(c, '#9fd4f4', 10, 40, 400, 296);
        dunes(c, 10, 410, 250, SAND, SAND2, 0.5);
        sun(c, 210, 96, 34, tt);
        if (play) {
          for (i = 0; i < 7; i++) { u = (t * 0.7 + i / 7) % 1; x = 60 + i * 50; c.fillStyle = 'rgba(255,220,90,' + (0.8 * e).toFixed(3) + ')'; circ(c, 210 + (x - 210) * u, 130 + 120 * u, 4); }
          nib(c, 'rgba(255,255,255,' + (0.6 * e).toFixed(3) + ')', 2);
          for (i = 0; i < 6; i++) { x = 50 + i * 64; c.beginPath(); for (var j = 0; j <= 8; j++) { y = 250 - j * 6; var xx = x + Math.sin(j * 0.9 + t * 5 + i) * 4; if (j) c.lineTo(xx, y); else c.moveTo(xx, y); } c.stroke(); }
        }
        break;
      case 'block':
        rect(c, SKY, 10, 40, 400, 296);
        rect(c, '#6aa85a', 10, 290, 200, 46); rect(c, SAND, 210, 290, 200, 46);
        mountain(c, 210, 300, 110, 210);
        u = play ? ease(clamp((t - 0.2) / 1.8, 0, 1)) : 0;
        cloud(c, 40 + 70 * u, 150, 1.2, '#c8d0dc'); cloud(c, 20 + 60 * u, 110, 0.9, '#d8dee8');
        if (play && u > 0.9) rain(c, 60, 140, 170, 290, t);
        if (play) { c.fillStyle = 'rgba(90,60,20,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('dry', 340, 318); }
        break;
      case 'drop':
        rect(c, SKY, 10, 40, 400, 296);
        rect(c, '#5a9a4a', 10, 280, 200, 56); rect(c, SAND2, 210, 280, 200, 56);
        mountain(c, 210, 290, 140, 200, '#6a6a74');
        cloud(c, 110, 110, 1.3, '#b8c2d0');
        rain(c, 50, 170, 130, 280, tt, play ? 0.85 : 0.4);
        if (play) {
          u = (t * 0.4) % 1;
          nib(c, 'rgba(90,140,200,' + (0.9 * e).toFixed(3) + ')', 3); c.setLineDash([8, 8]); c.lineDashOffset = -t * 30;
          c.beginPath(); c.moveTo(30, 250); c.quadraticCurveTo(200, 30, 380, 200); c.stroke(); c.setLineDash([]);
          c.fillStyle = 'rgba(255,255,255,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('wet', 70, 316); c.fillStyle = 'rgba(90,60,20,' + e.toFixed(3) + ')'; c.fillText('dry', 340, 316);
        }
        break;
      case 'turpan':
        rect(c, '#c8b88a', 10, 40, 400, 296);
        c.fillStyle = '#b09a6a'; oval(c, 210, 260, 160, 50);
        c.fillStyle = '#a08a5a'; oval(c, 210, 266, 90, 24);
        for (i = 0; i < 7; i++) mountain(c, 40 + i * 56, 150, 44, 90 + (i % 3) * 16, i % 2 ? '#7a7a84' : '#6a6a74');
        for (i = 0; i < 3; i++) cloud(c, 80 + i * 130 + (play ? Math.sin(t + i) * 8 : 0), 64, 0.7, '#e4e8ee');
        if (play) { rect(c, 'rgba(255,255,255,' + (0.9 * e).toFixed(3) + ')', 70, 288, 280, 34); c.fillStyle = 'rgba(60,40,20,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('Turpan Depression, China', 210, 310); }
        break;
      case 'west':
        rect(c, '#2a5a8a', 10, 40, 400, 296);
        c.fillStyle = SAND; poly(c, [210, 40, 410, 40, 410, 336, 190, 336, 200, 260, 180, 180, 205, 110]);
        c.fillStyle = SAND2; for (i = 0; i < 8; i++) circ(c, 260 + (i * 47) % 130, 70 + (i * 61) % 240, 6);
        for (i = 0; i < 4; i++) { u = ((play ? t * 0.35 : 0) + i / 4) % 1; y = 320 - u * 270; x = 160 + Math.sin(y * 0.02) * 10; arrow(c, x, y + 30, x, y, 'rgba(140,220,255,0.95)', 5); }
        nib(c, 'rgba(255,255,255,0.5)', 1.5); c.setLineDash([6, 6]); sline(c, 10, 140, 410, 140); c.setLineDash([]);
        c.fillStyle = 'rgba(255,255,255,0.85)'; cfont(c, '700 16px Nunito, sans-serif'); c.fillText('Tropic', 60, 132);
        if (play) { c.fillStyle = 'rgba(220,245,255,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('cold current', 90, 240); c.fillStyle = 'rgba(90,60,20,' + e.toFixed(3) + ')'; c.fillText('west coast', 300, 318); }
        break;
      case 'fog':
        rect(c, '#b8c8d4', 10, 40, 400, 296);
        rect(c, SEA, 10, 240, 130, 96);
        dunes(c, 120, 410, 220, SAND, SAND2, 0.3);
        u = play ? clamp((t - 0.1) / 2.4, 0, 1) : 0;
        for (i = 0; i < 7; i++) { c.fillStyle = 'rgba(245,248,252,' + (0.55 + 0.1 * (i % 3)).toFixed(2) + ')'; oval(c, 30 + i * 40 + u * 180, 200 + (i % 3) * 16, 60, 18); }
        c.fillStyle = 'rgba(255,255,255,0.5)'; circ(c, 340, 80, 26);
        break;
      case 'atacama':
        rect(c, '#d8e8f2', 10, 40, 400, 296);
        rect(c, '#c89a6a', 10, 220, 400, 116);
        nib(c, '#9a6a44', 2);
        for (i = 0; i < 10; i++) { x = 30 + i * 40; c.beginPath(); c.moveTo(x, 230); c.lineTo(x + 12, 260); c.lineTo(x - 6, 290); c.lineTo(x + 10, 330); c.stroke(); sline(c, x + 12, 260, x + 38, 270); }
        rect(c, '#ffffff', 250, 70, 130, 110);
        c.fillStyle = '#e8503a'; c.fillRect(250, 70, 130, 22);
        c.fillStyle = '#3a2a1a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('rain to measure', 315, 120); c.fillText('once every', 315, 142); c.fillText('5 to 20 years', 315, 164);
        if (play) { u = clamp((t - 0.6) / 1.4, 0, 1); x = 110; y = 70 + u * 150; c.fillStyle = 'rgba(70,130,220,' + (u < 1 ? 1 : Math.max(0, 1 - (t - 2) * 2)).toFixed(3) + ')'; c.beginPath(); c.moveTo(x, y - 12); c.quadraticCurveTo(x + 9, y, x, y + 6); c.quadraticCurveTo(x - 9, y, x, y - 12); c.fill(); }
        if (play) { c.fillStyle = 'rgba(60,40,20,' + e.toFixed(3) + ')'; cfont(c, '800 17px Nunito, sans-serif'); c.fillText('the Atacama', 210, 316); }
        break;
      case 'cold':
        rect(c, '#c8d4e0', 10, 40, 400, 296); rect(c, GREY, 10, 270, 400, 66);
        for (i = 0; i < 6; i++) { u = ((tt * 0.2) + i / 6) % 1; snowflake(c, 40 + i * 60, 60 + u * 200, 5); }
        u = play ? ease(clamp((t - 0.2) / 1.6, 0, 1)) : 0;
        thermo(c, 110, 220, 120, 0.5 - 0.25 * u, play ? 'below 10 \u00b0C' : '');
        rect(c, 'rgba(255,255,255,0.8)', 250, 110, 60, 150); rect(c, 'rgba(80,140,220,0.8)', 250, 250 - 14 * u, 60, 10 + 14 * u);
        nib(c, '#5a6a7a', 2); sline(c, 250, 110, 250, 260); sline(c, 310, 110, 310, 260); sline(c, 250, 260, 310, 260);
        if (play) { c.fillStyle = 'rgba(30,40,60,' + e.toFixed(3) + ')'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('under 250 mm a year', 280, 300); }
        break;
      case 'gravel':
        rect(c, '#c8d4e0', 10, 40, 400, 110); rect(c, '#8a867c', 10, 150, 400, 186);
        for (i = 0; i < 60; i++) { c.fillStyle = i % 3 ? '#a8a296' : '#6a665c'; circ(c, 20 + (i * 53) % 380, 160 + (i * 37) % 170, 2 + (i % 3)); }
        u = play ? clamp((t - 0.3) / 2, 0, 1) : 0.15;
        nib(c, 'rgba(60,56,50,' + (0.3 + 0.6 * u).toFixed(3) + ')', 3);
        for (i = 0; i < 12; i++) { x = 50 + (i % 4) * 100 + (Math.floor(i / 4) % 2) * 50; y = 180 + Math.floor(i / 4) * 54; c.beginPath(); for (var k = 0; k <= 6; k++) { var a = k * TAU / 6; var r = 30 * (0.5 + 0.5 * u); if (k) c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.5); else c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.5); } c.stroke(); }
        mountain(c, 330, 150, 70, 60, '#7a7a84');
        break;
      default:
        rect(c, '#bcd8ee', 10, 40, 400, 296);
        /* bare brown valley sides, with ice only up on the tops */
        c.fillStyle = '#6a5848'; poly(c, [10, 336, 10, 110, 70, 90, 150, 170, 200, 280]); poly(c, [410, 336, 410, 100, 340, 84, 260, 170, 220, 280]);
        c.fillStyle = '#f2f6fa'; poly(c, [10, 110, 70, 90, 110, 130, 80, 150, 40, 140, 10, 150]); poly(c, [410, 100, 340, 84, 300, 126, 330, 148, 370, 136, 410, 146]);
        c.fillStyle = '#d0dce6'; poly(c, [10, 150, 40, 140, 80, 150, 60, 158, 10, 162]); poly(c, [410, 146, 370, 136, 330, 148, 354, 156, 410, 158]);
        c.fillStyle = '#8a6a50'; poly(c, [10, 336, 10, 300, 120, 286, 210, 280, 300, 286, 410, 300, 410, 336]);
        for (i = 0; i < 30; i++) { c.fillStyle = i % 2 ? '#7a5a40' : '#9a7a5a'; circ(c, 30 + (i * 41) % 360, 300 + (i * 13) % 32, 3); }
        if (play) { u = (t * 0.6) % 1; nib(c, 'rgba(255,255,255,' + (0.6 * e).toFixed(3) + ')', 2); for (i = 0; i < 4; i++) { x = 60 + ((i * 90 + u * 90) % 300); sline(c, x, 300, x + 30, 296); } }
        if (play) { rect(c, 'rgba(255,255,255,' + (0.9 * e).toFixed(3) + ')', 80, 46, 260, 34); c.fillStyle = 'rgba(40,50,70,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('Dry Valleys, Antarctica', 210, 68); }
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#6a4a2a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#d8b884', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    picture(c, C, play ? t : 0, play ? clamp((t - 0.3) / 0.6, 0, 1) : 0);
    c.restore();
  }

  /* the key at the side: the four kinds, each with its little sign, the one it is lit up */
  function sign(c, id, x, y) {
    if (id === 'trade') { c.fillStyle = '#ffd34a'; circ(c, x + 8, y - 8, 8); arrow(c, x - 18, y + 8, x + 8, y + 8, '#c87828', 3); }
    else if (id === 'shadow') { c.fillStyle = ROCK; poly(c, [x - 14, y + 14, x + 2, y - 14, x + 18, y + 14]); cloud(c, x - 14, y - 4, 0.35, '#b8c2d0'); }
    else if (id === 'coast') { c.fillStyle = SEA; c.fillRect(x - 20, y + 2, 18, 12); c.fillStyle = SAND; poly(c, [x - 2, y + 14, x - 2, y + 2, x + 8, y - 4, x + 20, y + 2, x + 20, y + 14]); }
    else { c.fillStyle = GREY; c.fillRect(x - 20, y + 6, 40, 8); snowflake(c, x, y - 6, 8); c.fillStyle = '#7a8a9a'; circ(c, x, y - 6, 2); }
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which desert?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 140 + i * 48, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 22, 156, 44);
      sign(c, K.id, 456, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.short, 528, y + 1, 110);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var DS = GG.Deserts = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, deserts: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 105, 1180, 300, 5, true, 2); },
    labelOf: function () { return ['DESERT', 'desert model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which kind of desert' : 'Tap to look at today\u2019s desert cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a sand dune under a hot sun. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#ffd34a'; circ(c, 9, -33, 4.5);
        c.fillStyle = '#e8c47a'; c.beginPath(); c.moveTo(-16, -16); c.quadraticCurveTo(-4, -34, 4, -26); c.quadraticCurveTo(10, -20, 16, -16); c.closePath(); c.fill();
        c.fillStyle = '#d4a85a'; c.beginPath(); c.moveTo(-4, -16); c.quadraticCurveTo(2, -26, 4, -26); c.quadraticCurveTo(10, -20, 16, -16); c.closePath(); c.fill();
        GG.dr.nib(c, '#c89848', 0.8); GG.dr.sline(c, -10, -19, -4, -20); GG.dr.sline(c, -7, -17, -1, -18);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('ds-stage');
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
  GG.pickTable(DS, {
    key: 'deserts', pre: 'ds', per: PER_DAY, order: order, qs: QS, facts: GG.DESERT_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Trade wind deserts, rain shadow deserts, coastal deserts and polar deserts are four kinds of desert. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of desert is it?';
    },
    run: 'Watch the desert\u2026', more: 'And a question about deserts:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the desert model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(DS, { key: 'deserts', pre: 'ds', hint: 'Near here there is a little model of a desert, with a sand dune under a hot sun. Which kind of desert is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
