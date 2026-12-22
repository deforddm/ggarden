/* Guin's Garden - v1.193: Weather or climate?

   A climate calendar on a stand: a calendar page with a little sun and a
   rain cloud on it. Each day three cards come up, one at a time, out of
   twelve: a rainstorm, snow for two days, rain then snow, rain a few
   blocks away, a record hot day, one hot afternoon, a cold and snowy
   January, a hot and humid July, a 30-year average, sorting places into
   deserts and tundras, the Big Island's climate zones, and what you
   expect. She says whether it is weather or climate. Then a time line
   under the picture shows how long it is about: a day or so for weather,
   30 years or more for climate.
   Every fact was checked (December 2026):
   - NOAA NESDIS, "What's the Difference Between Weather and Climate?":
     weather is a specific event, like a rainstorm or a hot day, over a
     short time; climate is the average weather of a place over a long
     time, 30 years or more; last week it snowed for two days straight is
     weather; it can rain in one place and stay dry a few blocks away;
     places are grouped into climates such as tundra, desert and rain
     forest, mainly by temperature and rainfall; the Big Island of Hawaii
     has 10 or 11 climate zones in about 4,000 square miles (about 10,000
     square kilometres).
   - NOAA, "What's the difference between climate and weather?": weather
     and climate describe the same thing at different time scales; weather
     can change from minute to minute, it can be raining one minute and
     snowing the next; climate is the average, usually over 30 years or
     more; we expect the Northeast to be cold and snowy in January and the
     South hot and humid in July; "Climate is what you expect, weather is
     what you get"; "We just hit a record high for this day".
   - NOAA, "Understanding Climate Normals": Climate Normals are 30-year
     averages of things like temperature and rainfall, updated every 10
     years; farmers and gardeners use them, such as the usual first and
     last freeze dates, to plan crops and growing seasons.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.climate = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3645;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'weather', name: 'Weather', short: 'Weather', secret: 'Hours or days' },
    { id: 'climate', name: 'Climate', short: 'Climate', secret: '30 years or more' }
  ];
  /* look: rain, snow, mix (rain then snow), street (rain here, dry there),
     record (a thermometer at its top), hot (a hot sun), jan and jul (a
     stack of calendar pages, one for each year), graph (30 years of bars
     and their average), zones (tundra, desert, rain forest), island
     (zones on an island), expect (what you expect beside what you get) */
  var CARDS = [
    { id: 'storm', k: 'weather', name: 'A rainstorm', look: 'rain', ask: 'A rainstorm that soaks the garden this afternoon.',
      says: 'Weather! A rainstorm is weather: something that happens over a short time.' },
    { id: 'snowdays', k: 'weather', name: 'Two days of snow', look: 'snow', ask: 'Last week it snowed for two days straight.',
      says: 'Weather! Snow for a couple of days is weather. Climate is the average over 30 years or more.' },
    { id: 'mix', k: 'weather', name: 'Rain, then snow', look: 'mix', ask: 'It was raining one minute and snowing the next.',
      says: 'Weather! Weather can change from minute to minute.' },
    { id: 'blocks', k: 'weather', name: 'A few blocks away', look: 'street', ask: 'Rain on one street while it stays dry a few blocks away.',
      says: 'Weather! The weather can be different just a few blocks apart.' },
    { id: 'record', k: 'weather', name: 'A record high', look: 'record', ask: 'The news says: we just hit a record high for this day.',
      says: 'Weather! One hot day is weather, even a record-breaking one.' },
    { id: 'hot', k: 'weather', name: 'One hot afternoon', look: 'hot', ask: 'A hot, sunny afternoon, just this once.',
      says: 'Weather! A hot day is weather: what the air is doing at one time.' },
    { id: 'january', k: 'climate', name: 'Snowy in January', look: 'jan', ask: 'In the northeast of the United States, January is usually cold and snowy, year after year.',
      says: 'Climate! What a place is usually like, year after year, is its climate.' },
    { id: 'july', k: 'climate', name: 'Humid in July', look: 'jul', ask: 'In the south of the United States, July is usually hot and humid, year after year.',
      says: 'Climate! A hot, humid July every year is part of the South\u2019s climate.' },
    { id: 'average', k: 'climate', name: 'Thirty years', look: 'graph', ask: 'The average temperature of one place, worked out over 30 years.',
      says: 'Climate! Climate is the average weather over a long time, usually 30 years or more.' },
    { id: 'zones', k: 'climate', name: 'Desert or tundra', look: 'zones', ask: 'Calling a place a desert, a tundra or a rain forest, from its usual temperature and rain.',
      says: 'Climate! Places are sorted into climates mainly by their usual temperature and rainfall.' },
    { id: 'island', k: 'climate', name: 'Ten or eleven zones', look: 'island', ask: 'One island in Hawaii has 10 or 11 of these, each with its own usual weather.',
      says: 'Climate! The Big Island of Hawaii has 10 or 11 different climate zones.' },
    { id: 'expect', k: 'climate', name: 'What you expect', look: 'expect', ask: 'What you expect a place to be like, not what you get on one day.',
      says: 'Climate! People say: climate is what you expect, weather is what you get.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'climate', q: 'What is climate?',
      opts: ['The average weather over many years', 'Today\u2019s weather', 'One big storm'], right: 0,
      why: 'Climate is the average weather of a place over a long time, usually 30 years or more.' },
    { id: 'weather', q: 'What is weather?',
      opts: ['What the air is doing now', 'The average over 30 years or more', 'The shape of the land'], right: 0,
      why: 'Weather is what the air is doing at one place over a short time, like a rainstorm or a hot day.' },
    { id: 'long', q: 'Over how long is weather usually averaged to find a place\u2019s climate?',
      opts: ['30 years or more', 'One week', 'One afternoon'], right: 0,
      why: 'Climate is usually worked out over 30 years or more.' },
    { id: 'normals', q: 'How often does NOAA work out its 30-year averages again?',
      opts: ['Every 10 years', 'Every day', 'Every 1,000 years'], right: 0,
      why: 'NOAA\u2019s 30-year averages, called Climate Normals, are updated every 10 years.' },
    { id: 'saying', q: 'Climate is what you expect. And weather is\u2026?',
      opts: ['What you get', 'What you wish for', 'What you forget'], right: 0,
      why: 'People say: climate is what you expect, weather is what you get.' },
    { id: 'zones', q: 'How many climate zones does the Big Island of Hawaii have?',
      opts: ['10 or 11', 'Just 1', 'About 500'], right: 0,
      why: 'The Big Island of Hawaii has 10 or 11 different climate zones.' },
    { id: 'blocks', q: 'Can the weather be different just a few blocks away?',
      opts: ['Yes', 'No, never', 'Only in deserts'], right: 0,
      why: 'Yes: it can rain on one street while it stays dry a few blocks away.' },
    { id: 'sort', q: 'How are places sorted into climates like desert or tundra?',
      opts: ['Mostly by temperature and rainfall', 'By how many people live there', 'By the colour of the soil'], right: 0,
      why: 'Places are sorted into climates mainly by their usual temperature and rainfall.' }
  ];
  GG.CLIMATE_FACTS = [
    'Weather is what the air is doing at one place over a short time: a rainstorm, a hot day or a snowfall.',
    'Climate is the average weather of a place over a long time, usually 30 years or more.',
    'Weather can change from minute to minute. It can be raining one minute and snowing the next.',
    'Weather can be different just a few blocks apart: raining on one street and dry a short way off.',
    'A saying goes: climate is what you expect, weather is what you get.',
    'Places are sorted into climates such as tundra, desert and rain forest, mainly by their usual temperature and rainfall.',
    'The Big Island of Hawaii has 10 or 11 different climate zones in an area of about 10,000 square kilometres.',
    'NOAA works out 30-year averages called Climate Normals and updates them every 10 years. Farmers and gardeners use them, like the usual dates of the first and last freeze, to plan what to grow.',
    'In the northeast of the United States, January is usually cold and snowy, and in the south, July is usually hot and humid. That is their climate.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('climate', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336, GY = 236;
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function cloud(c, x, y, s, col) {
    c.fillStyle = col || '#ffffff';
    ell(c, x, y, 34 * s, 18 * s); ell(c, x - 26 * s, y + 6 * s, 22 * s, 14 * s); ell(c, x + 28 * s, y + 6 * s, 24 * s, 14 * s); ell(c, x - 6 * s, y - 12 * s, 22 * s, 16 * s);
  }
  function sun(c, x, y, r) {
    nib(c, '#f6b52a', 3); c.lineCap = 'round';
    for (var i = 0; i < 10; i++) { var a = i / 10 * TAU; sline(c, x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6), x + Math.cos(a) * (r + 15), y + Math.sin(a) * (r + 15)); }
    c.fillStyle = '#f8c838'; circ(c, x, y, r); c.fillStyle = '#fde27a'; circ(c, x - r * 0.25, y - r * 0.25, r * 0.45);
  }
  function rain(c, x0, x1, y0, y1, t, R0) {
    nib(c, 'rgba(60,110,190,0.8)', 2.2); c.lineCap = 'round';
    for (var i = 0; i < 26; i++) { var x = x0 + R0() * (x1 - x0), y = y0 + ((R0() * (y1 - y0)) + t * 160) % (y1 - y0); sline(c, x, y, x - 3, y + 11); }
  }
  function snowfall(c, x0, x1, y0, y1, t, R0) {
    c.fillStyle = '#ffffff';
    for (var i = 0; i < 30; i++) { var x = x0 + R0() * (x1 - x0) + Math.sin(t * 2 + i) * 4, y = y0 + ((R0() * (y1 - y0)) + t * 40) % (y1 - y0); circ(c, x, y, 2.6); }
  }
  function ground(c, col, top) { rect(c, col || '#6aa84a', L, GY, R - L, BOT - GY); if (top) rect(c, top, L, GY, R - L, 8); }
  function house(c, x, y, s, wall) {
    rect(c, wall || '#e8d4b0', x - 26 * s, y - 34 * s, 52 * s, 34 * s);
    c.fillStyle = '#b4543a'; poly(c, [x - 32 * s, y - 34 * s, x, y - 58 * s, x + 32 * s, y - 34 * s]);
    rect(c, '#6a4a30', x - 7 * s, y - 20 * s, 14 * s, 20 * s); rect(c, '#9fd0ee', x + 10 * s, y - 26 * s, 10 * s, 10 * s);
  }
  /* a calendar page: month name on top, a grid of days, an icon on each */
  function page(c, x, y, w, h, month, icon) {
    rect(c, '#fbfaf4', x, y, w, h); rect(c, '#c0453a', x, y, w, 26);
    c.fillStyle = '#ffffff'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText(month, x + w / 2, y + 14, w - 10);
    nib(c, 'rgba(0,0,0,0.12)', 1); c.strokeRect(x, y, w, h);
    var cw = (w - 12) / 7, rh = (h - 36) / 4;
    for (var r = 0; r < 4; r++) for (var k = 0; k < 7; k++) {
      var cx = x + 6 + cw * (k + 0.5), cy = y + 32 + rh * (r + 0.5);
      if (icon === 'snow') { c.fillStyle = '#7ab0e0'; circ(c, cx, cy, 3.2); }
      else { c.fillStyle = '#f3a62a'; circ(c, cx, cy, 3.4); }
    }
  }
  function thermo(c, x, y, h, f) {
    rect(c, '#ffffff', x - 9, y, 18, h); nib(c, '#7a7a7a', 2); c.strokeRect(x - 9, y, 18, h);
    c.fillStyle = '#e0402a'; circ(c, x, y + h + 10, 15); c.fillRect(x - 5, y + h * (1 - f), 10, h * f + 6);
    nib(c, '#9a9a9a', 1.5); for (var i = 1; i < 6; i++) sline(c, x + 9, y + h * i / 6, x + 15, y + h * i / 6);
  }
  function label(c, s, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, 300) + 18;
    c.fillStyle = 'rgba(30,26,20,0.72)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, 300);
  }
  /* the time line along the bottom: for weather one day of a week lit up,
     for climate thirty years all lit up and a line for their average */
  function timeline(c, k, e) {
    var x0 = 26, x1 = 394, y = 300;
    rect(c, 'rgba(255,255,255,0.9)', 18, 270, 384, 58);
    if (k === 'weather') {
      for (var i = 0; i < 7; i++) {
        var bx = x0 + i * (x1 - x0) / 7;
        rect(c, i === 3 ? 'rgba(240,176,48,' + (0.4 + 0.6 * e) + ')' : '#e4e4dc', bx + 2, y - 18, (x1 - x0) / 7 - 4, 22);
      }
      c.fillStyle = '#3a2a10'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('one day out of a week', 210, y + 16, 360);
    } else {
      var n = Math.round(30 * e), R0 = rng(9);
      for (i = 0; i < 30; i++) {
        var hx = x0 + i * (x1 - x0) / 30, hh = 10 + R0() * 12;
        rect(c, i < n ? '#6aa0d8' : '#e4e4dc', hx + 1, y + 4 - hh, (x1 - x0) / 30 - 2, hh);
      }
      if (e > 0.9) { nib(c, '#c0453a', 2.5); sline(c, x0, y - 13, x1, y - 13); }
      c.fillStyle = '#3a2a10'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('30 years, and their average', 210, y + 16, 360);
    }
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#2e3a48'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c4ccd4', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var look = C.look, R0 = rng(23), tt = play ? t : 0, e = play ? ease(clamp((t - 0.4) / 1.2, 0, 1)) : 0, i;
    var grey = look === 'rain' || look === 'snow' || look === 'mix' || look === 'street';
    var sky = c.createLinearGradient(0, TOP, 0, GY);
    sky.addColorStop(0, grey ? '#9aa8b8' : '#8ec8ee'); sky.addColorStop(1, grey ? '#ccd4dc' : '#dff0fa');
    c.fillStyle = sky; c.fillRect(L, TOP, R - L, BOT - TOP);
    switch (look) {
      case 'rain':
        ground(c); house(c, 300, GY, 1.2);
        cloud(c, 150, 86, 1.6, '#7c8898'); cloud(c, 290, 74, 1.2, '#8a96a6');
        rain(c, 30, 380, 104, GY, tt, R0);
        break;
      case 'snow':
        ground(c, '#eef4fa'); house(c, 300, GY, 1.2); c.fillStyle = '#ffffff'; poly(c, [264, GY - 41, 300, GY - 70, 336, GY - 41, 300, GY - 62]);
        cloud(c, 140, 84, 1.5, '#b8c2ce');
        snowfall(c, 20, 400, 100, GY, tt, R0);
        break;
      case 'mix':
        ground(c, '#7aa860');
        cloud(c, 210, 82, 2, '#8a96a6');
        rain(c, 40, 200, 108, GY, tt, R0); snowfall(c, 220, 390, 108, GY, tt, rng(31));
        nib(c, 'rgba(255,255,255,0.7)', 2); c.setLineDash([6, 6]); sline(c, 210, 110, 210, GY); c.setLineDash([]);
        break;
      case 'street':
        ground(c, '#8a8a84'); rect(c, '#a8a89e', L, GY + 18, R - L, 10);
        house(c, 90, GY, 1); house(c, 330, GY, 1, '#d8e4f0');
        cloud(c, 100, 80, 1.3, '#7c8898'); rain(c, 30, 170, 98, GY, tt, R0);
        sun(c, 330, 84, 22);
        break;
      case 'record':
        ground(c, '#b8b06a'); sun(c, 110, 100, 34);
        thermo(c, 300, 66, 140, play ? 0.75 + 0.2 * e : 0.92);
        if (play) { c.fillStyle = '#c0453a'; cfont(c, '900 16px Nunito, sans-serif'); c.fillText('record!', 300, 54, 120); }
        break;
      case 'hot':
        ground(c, '#9ab85a'); sun(c, 210, 104, 42);
        for (i = 0; i < 3; i++) { nib(c, 'rgba(255,255,255,0.5)', 2); c.beginPath(); c.moveTo(60 + i * 120, GY - 6); c.quadraticCurveTo(70 + i * 120, GY - 20, 60 + i * 120, GY - 34); c.stroke(); }
        break;
      case 'jan': case 'jul':
        /* a pile of pages, one for every year */
        for (i = 5; i >= 0; i--) page(c, 120 + i * 9, 70 - i * 5, 180, 150, look === 'jan' ? 'January' : 'July', look === 'jan' ? 'snow' : 'sun');
        ground(c, look === 'jan' ? '#eef4fa' : '#7ab04a');
        break;
      case 'graph':
        rect(c, '#fbfaf4', 40, 60, 340, 170);
        for (i = 0; i < 30; i++) { var bh = 36 + R0() * 44; rect(c, '#e08a5a', 52 + i * 10.8, 220 - bh, 8, bh); }
        nib(c, '#c0453a', 3); c.setLineDash([10, 6]); sline(c, 48, 162, 372, 162); c.setLineDash([]);
        c.fillStyle = '#3a2a10'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('30 years of temperatures', 210, 80, 300);
        c.fillStyle = '#c0453a'; c.fillText('- - -  the average', 210, 104, 300);
        ground(c, '#7ab04a');
        break;
      case 'zones':
        /* tundra, desert and rain forest side by side */
        rect(c, '#e8eef2', L, 60, 130, GY - 60); rect(c, '#f0d494', 143, 60, 130, GY - 60); rect(c, '#3e8a44', 276, 60, 134, GY - 60);
        c.fillStyle = '#a8b4a0'; ell(c, 70, 200, 40, 12);
        sun(c, 208, 146, 18); c.fillStyle = '#d8b060'; poly(c, [150, GY, 200, 190, 260, GY]);
        c.fillStyle = '#2a6a30'; for (i = 0; i < 5; i++) ell(c, 300 + i * 22, 120 + (i % 2) * 20, 22, 30);
        ground(c, '#6a5a44');
        c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
        c.fillText('tundra', 75, 100, 120); c.fillText('desert', 208, 100, 120); c.fillStyle = '#ffffff'; c.fillText('rain forest', 343, 100, 124);
        break;
      case 'island':
        rect(c, '#3a86b8', L, TOP, R - L, BOT - TOP);
        var Z = ['#3e8a44', '#7ab04a', '#c8b46a', '#a89a8a', '#e8eef2'];
        for (i = 0; i < Z.length; i++) { c.fillStyle = Z[i]; ell(c, 210 + i * 8, 170 - i * 4, 150 - i * 28, 104 - i * 19); }
        break;
      case 'expect':
        /* what you expect: a sunny July page; what you get today: rain */
        page(c, 40, 70, 150, 130, 'July', 'sun');
        rect(c, '#9aa8b8', 230, 70, 150, 130); cloud(c, 305, 104, 0.9, '#7c8898'); rain(c, 240, 370, 116, 200, tt, R0);
        c.fillStyle = '#3a2a10'; cfont(c, '800 15px Nunito, sans-serif');
        c.fillText('what you expect', 115, 216, 150); c.fillText('what you get today', 305, 216, 150);
        ground(c, '#7ab04a');
        break;
    }
    if (play && e > 0) { c.save(); c.globalAlpha = e; timeline(c, C.k, e); c.restore(); }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, C.k === 'weather' ? 'what the air is doing now' : 'what it is usually like', 210, 252);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side */
  function icon(c, id, x, y) {
    c.save();
    if (id === 'weather') { cloud(c, x, y - 2, 0.42, '#8a96a6'); nib(c, '#3a6eb8', 2); sline(c, x - 6, y + 8, x - 8, y + 14); sline(c, x + 4, y + 8, x + 2, y + 14); }
    else { rect(c, '#fbfaf4', x - 13, y - 13, 26, 26); rect(c, '#c0453a', x - 13, y - 13, 26, 7); nib(c, 'rgba(0,0,0,0.25)', 1); c.strokeRect(x - 13, y - 13, 26, 26); c.fillStyle = '#f3a62a'; circ(c, x, y + 4, 4); }
    c.restore();
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which one?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 160 + i * 80, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 432, y - 30, 152, 60);
      icon(c, K.id, 458, y - 8);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 528, y - 8, 100);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, '700 15px Nunito, sans-serif'); c.fillText(K.secret, 508, y + 18, 150);
    }
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var CV = GG.Climate = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, climate: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 120, -300, -1180, 5, true, 2); },
    labelOf: function () { return ['CLIMATE', 'climate calendar']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out what is weather and what is climate' : 'Tap to look at today\u2019s weather and climate cards';
    },

    /* ---------- in the world ---------- */
    /* a calendar page on a little easel, with a sun and a rain cloud on
       it. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        GG.dr.nib(c, '#7a5a3a', 2); GG.dr.sline(c, -10, -14, -6, -40); GG.dr.sline(c, 10, -14, 6, -40);
        c.fillStyle = '#fbfaf4'; c.fillRect(-13, -42, 26, 24);
        c.fillStyle = '#c0453a'; c.fillRect(-13, -42, 26, 6);
        GG.dr.nib(c, 'rgba(0,0,0,0.3)', 0.8); c.strokeRect(-13, -42, 26, 24);
        c.fillStyle = '#f3a62a'; c.beginPath(); c.arc(-5, -28, 4, 0, TAU); c.fill();
        c.fillStyle = '#8a96a6'; c.beginPath(); c.ellipse(5, -29, 5, 3, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(7, -31, 3.5, 2.5, 0, 0, TAU); c.fill();
        GG.dr.nib(c, '#3a6eb8', 1.2); GG.dr.sline(c, 4, -26, 3, -23); GG.dr.sline(c, 7, -26, 6, -23);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('cv-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(CV, {
    key: 'climate', pre: 'cv', per: PER_DAY, order: order, qs: QS, facts: GG.CLIMATE_FACTS, next: 'nextCard',
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Weather is what the air is doing over a short time, like today\u2019s rain. Climate is what a place is usually like, averaged over 30 years or more. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it weather or climate?';
    },
    run: 'Watch the time line\u2026', more: 'And a question about weather and climate:',
    note: function (D, qn) { return 'Days at the climate calendar: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(CV, { key: 'climate', pre: 'cv', hint: 'Near here there is a little climate calendar. Is each card weather or climate?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
