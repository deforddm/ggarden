/* Guin's Garden - v1.334: Hottest, coldest, wettest or windiest?

   A weather records board: on the left of the card, a picture about one of
   four kinds of weather record, like the hottest air ever measured, the
   coldest, the most rain or the fastest gust of wind; on the right, four
   windows, one for each, where the card's one lights up in gold (the sun
   blazes over the sand, snow drifts over the ice, rain pours on the hills,
   a tree bends in the gale). Each day three cards come up, one at a time,
   out of twelve, and she says which record it belongs to. The garden has
   boards for kinds of weather, storms, fronts, rain, snow and hail, and the
   climate; this one is about the weather at its most extreme. Every fact
   was checked (December 2026):
   - World Meteorological Organization, World Weather and Climate Extremes
     Archive, table of world records (25 July 2025): highest temperature
     56.7 C (134 F), Furnace Creek (Greenland Ranch), California, 10 July
     1913; lowest temperature -89.2 C (-128.6 F), Vostok, Antarctica, 21
     July 1983; greatest 24-hour rainfall 1.825 m, Foc-Foc, 7-8 January
     1966; greatest 12-month rainfall 26.47 m, Cherrapunji, India, August
     1860 to July 1861; highest average annual rainfall 11.872 m,
     Mawsynram, India; highest wind gust (not a tornado) 113.2 m/s (253
     mph), Barrow Island, Australia, 10 April 1996; heaviest hailstone 1.02
     kg, Gopalganj district, Bangladesh, 14 April 1986. Its page on the
     lowest temperature: Vostok is 3,420 m up; the cold came from no
     sunshine, clear skies, calm air and the height.
   - US National Park Service, Death Valley, "Weather and Climate": 134 F
     at Furnace Creek on July 10, 1913; ground at 201 F on July 15, 1972;
     a long, narrow basin 282 feet (86 m) below sea level, walled by high,
     steep mountains; clear, dry air lets sunlight heat the ground; 154
     days in a row at 100 F or more in 2001; less than 2 inches (5 cm) of
     rain in an average year.
   - American Geophysical Union, "Coldest place on Earth is colder than
     scientists thought" (25 June 2018): satellites found hollows in the
     ice of the East Antarctic Plateau down to -98 C (-144 F); cold, dense,
     dry air sinks into them and is trapped.
   - UNESCO World Heritage tentative list, "Jingkieng jri: Living Root
     Bridge Cultural Landscapes" (17 February 2022): grown by Khasi
     communities in Meghalaya, near Cherrapunji, from the roots of fig
     trees, each root guided over many years, in the wettest region on
     Earth.
   - NOAA, National Weather Service Heritage, "The Mount Washington
     Observatory": a gust of 231 mph on April 12, 1934, the world record
     for almost 62 years, until Barrow Island in 1996.
   - Australian Antarctic Division, Mawson's Huts, "Windy, windier": at
     Cape Denison on 30 July 1913, by Douglas Mawson's account, the wind
     averaged 97 miles per hour for six consecutive hours.
   Nothing here is sad: no harm the weather did is told. Sparkles: 1 for
   each day's three, 1 more when all three were right, and 1 for each of
   eight questions answered (one a day, after the three). Saved:
   Save.data.weatherrecords = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,38,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7875;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'hot', name: 'Hottest', short: 'Hottest', secret: 'Highest temperature' },
    { id: 'cold', name: 'Coldest', short: 'Coldest', secret: 'Lowest temperature' },
    { id: 'wet', name: 'Wettest', short: 'Wettest', secret: 'The most rain' },
    { id: 'wind', name: 'Windiest', short: 'Windiest', secret: 'The fastest wind' }
  ];
  var CARDS = [
    { id: 'dv1913', k: 'hot', name: 'Death Valley, 1913', ask: 'At Furnace Creek, in Death Valley, California, the air reached 56.7 \u00b0C (134 \u00b0F) on 10 July 1913.',
      says: 'Hottest! It is the highest air temperature on record.' },
    { id: 'ground', k: 'hot', name: 'Ground at 94 \u00b0C', ask: 'The bare ground at Furnace Creek, in Death Valley, reached 201 \u00b0F, about 94 \u00b0C, on 15 July 1972.',
      says: 'Hottest! Sunshine through clear, dry air heats the ground.' },
    { id: 'days', k: 'hot', name: '154 days in a row', ask: 'In 2001, Death Valley had 154 days in a row of 100 \u00b0F (38 \u00b0C) or more.',
      says: 'Hottest! The valley lies 86 metres below sea level.' },
    { id: 'vostok', k: 'cold', name: 'Vostok, 1983', ask: 'At Vostok, a research station in Antarctica, the air fell to \u221289.2 \u00b0C (\u2212128.6 \u00b0F) on 21 July 1983.',
      says: 'Coldest! It is the lowest air temperature on record.' },
    { id: 'high', k: 'cold', name: '3,420 metres up', ask: 'A station 3,420 metres up on the ice, in the dark of a polar winter, under clear, calm skies.',
      says: 'Coldest! With no sunshine at all, the heat drained away into the clear sky.' },
    { id: 'sat', k: 'cold', name: 'Spotted by satellite', ask: 'Satellites found small hollows in the ice of East Antarctica where the snow reached \u221298 \u00b0C (\u2212144 \u00b0F).',
      says: 'Coldest! Cold, heavy air sinks into the hollows and stays there.' },
    { id: 'mawsynram', k: 'wet', name: 'Nearly 12 metres', ask: 'In an average year, 11,872 mm of rain falls on Mawsynram, in India: nearly 12 metres.',
      says: 'Wettest! No place has more rain in an average year on record.' },
    { id: 'roots', k: 'wet', name: 'Bridges of roots', ask: 'In the hills near Cherrapunji, in India, Khasi people grow bridges across streams from the living roots of fig trees.',
      says: 'Wettest! These hills are called the wettest region on Earth.' },
    { id: 'oneday', k: 'wet', name: '1.8 metres in a day', ask: 'In 24 hours in January 1966, 1,825 mm of rain fell at Foc-Foc, on an island in the Indian Ocean.',
      says: 'Wettest! It is the most rain on record in one day.' },
    { id: 'barrow', k: 'wind', name: 'A 408 km/h gust', ask: 'As a tropical cyclone passed Barrow Island, Australia, on 10 April 1996, one gust reached 408 km/h (253 mph).',
      says: 'Windiest! It is the fastest gust on record, apart from tornadoes.' },
    { id: 'washington', k: 'wind', name: 'Mount Washington', ask: 'Watchers on top of Mount Washington, in the USA, measured a gust of 372 km/h (231 mph) on 12 April 1934.',
      says: 'Windiest! It was the world record for almost 62 years.' },
    { id: 'denison', k: 'wind', name: '97 mph for six hours', ask: 'At Cape Denison in Antarctica, on 30 July 1913, the wind blew at an average of 97 miles per hour for six hours.',
      says: 'Windiest! The explorer Douglas Mawson wrote it down.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'where', q: 'Where was the highest air temperature on record measured?',
      opts: ['Death Valley, California', 'Vostok, Antarctica', 'Mount Washington'], right: 0,
      why: 'The air at Furnace Creek, in Death Valley, reached 56.7 \u00b0C on 10 July 1913.' },
    { id: 'why', q: 'Why does Death Valley get so hot?',
      opts: ['It is a low valley walled by mountains', 'It is close to the sea', 'It is high on a mountain'], right: 0,
      why: 'It is a long, narrow basin 86 metres below sea level, walled in by high, steep mountains.' },
    { id: 'vostok', q: 'Where is Vostok, where the air fell to \u221289.2 \u00b0C?',
      opts: ['Antarctica', 'The Sahara', 'Hawaii'], right: 0,
      why: 'Vostok is a research station 3,420 metres up on the ice of Antarctica.' },
    { id: 'hollows', q: 'What did satellites find in the ice of East Antarctica?',
      opts: ['Hollows even colder than Vostok', 'Hot springs', 'Lakes of lava'], right: 0,
      why: 'In some hollows the snow reached \u221298 \u00b0C, as cold, heavy air sank into them.' },
    { id: 'rain', q: 'Which place has the most rain in an average year?',
      opts: ['Mawsynram, India', 'Death Valley', 'The Sahara Desert'], right: 0,
      why: 'In an average year, 11,872 mm of rain falls on Mawsynram.' },
    { id: 'bridges', q: 'What do Khasi people grow their bridges from?',
      opts: ['Roots of fig trees', 'Ice and snow', 'Stones from the river bed'], right: 0,
      why: 'They guide the living roots of fig trees across streams, over many years.' },
    { id: 'gust', q: 'How fast was the gust on Barrow Island in 1996?',
      opts: ['408 km/h', '40 km/h', '4 km/h'], right: 0,
      why: 'One gust reached 408 km/h as a tropical cyclone passed.' },
    { id: 'long', q: 'For how long was Mount Washington\u2019s 1934 gust the world record?',
      opts: ['Almost 62 years', 'One week', 'Just a single day'], right: 0,
      why: 'Its gust of 372 km/h was the record for almost 62 years, until 1996.' }
  ];
  GG.WEATHERRECORDS_FACTS = [
    'In 2025, the highest air temperature on record was 56.7 \u00b0C (134 \u00b0F), at Furnace Creek in Death Valley, California, on 10 July 1913.',
    'Death Valley is a long, narrow basin 86 metres below sea level, walled in by high, steep mountains. Clear, dry air lets the sunshine heat the ground.',
    'The bare ground at Furnace Creek, in Death Valley, reached 201 \u00b0F, about 94 \u00b0C, on 15 July 1972.',
    'In 2001, Death Valley had 154 days in a row of 100 \u00b0F (38 \u00b0C) or more. Less than 5 cm of rain falls there in an average year.',
    'In 2025, the lowest air temperature on record was \u221289.2 \u00b0C (\u2212128.6 \u00b0F), at Vostok in Antarctica, on 21 July 1983.',
    'Vostok is 3,420 metres up on the ice. Its record cold came in the dark of winter, with no sunshine, clear skies and calm air.',
    'Satellites have found hollows in the ice of East Antarctica where the snow reaches \u221298 \u00b0C. Cold, heavy air sinks into them and stays there.',
    'In 2025, the most rain on record in 12 months was 26.47 metres, at Cherrapunji, India, from August 1860 to July 1861.',
    'Mawsynram, in India, has the most rain in an average year on record: 11,872 mm.',
    'In 2025, the most rain on record in 24 hours was 1,825 mm, at Foc-Foc, on an island in the Indian Ocean, in January 1966.',
    'Khasi people in the hills of Meghalaya, India, grow living bridges from the roots of fig trees, guiding each root across a stream over many years.',
    'In 2025, the fastest gust of wind on record, apart from tornadoes, was 408 km/h (253 mph), on Barrow Island, Australia, on 10 April 1996.',
    'On Mount Washington, in the USA, watchers measured a gust of 372 km/h (231 mph) on 12 April 1934. It was the world record for almost 62 years.',
    'In 2025, the heaviest hailstone on record weighed 1.02 kg. It fell in Bangladesh on 14 April 1986.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var HOTSKY = '#fbe2a0', SAND = '#e8b46a', SAND2 = '#d09a50', SUN = '#ffc82a', RED = '#e0303a';
  var ICE = '#eef4fa', ICE2 = '#c8d8ea', NIGHT = '#1a2a4a', BLUE = '#3a6ad0';
  var RAINSKY = '#9aa8b8', HILL = '#4a8a4a', HILL2 = '#3a7040', SEA = '#3a7ab8', WINDSKY = '#bfe0f4', ROCK = '#7a6a64';
  /* a scatter that looks random but is the same every time */
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#1c2630'; c.fillText(txt, x, y);
  }
  /* a thermometer: its bulb at (x, y), its tube h tall, filled f of the way up */
  function thermo(c, x, y, h, f, col) {
    c.fillStyle = '#ffffff'; c.fillRect(x - 5, y - h, 10, h); circ(c, x, y - h, 5); circ(c, x, y, 10);
    nib(c, '#3a4450', 1.6); c.beginPath(); c.arc(x, y, 10, -Math.PI / 2 + 0.55, Math.PI * 1.5 - 0.55); c.stroke();
    sline(c, x - 5, y - 8.4, x - 5, y - h); sline(c, x + 5, y - 8.4, x + 5, y - h); c.beginPath(); c.arc(x, y - h, 5, Math.PI, TAU); c.stroke();
    c.fillStyle = col; circ(c, x, y, 7); c.fillRect(x - 2.5, y - 4 - (h - 4) * f, 5, (h - 4) * f + 4);
    nib(c, '#3a4450', 1.2); for (var i = 1; i < 6; i++) sline(c, x + 5, y - 6 - i * (h - 8) / 6, x + 9, y - 6 - i * (h - 8) / 6);
  }
  function sun(c, x, y, r, t) {
    nib(c, SUN, 3);
    for (var i = 0; i < 10; i++) { var a = i * TAU / 10 + (t || 0) * 0.3; sline(c, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), x + Math.cos(a) * (r + 11), y + Math.sin(a) * (r + 11)); }
    c.fillStyle = SUN; circ(c, x, y, r);
  }
  function snowflake(c, x, y, r) {
    for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3; sline(c, x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r); }
  }
  function rain(c, x0, y0, w, h, n, t, col) {
    nib(c, col || '#e8f0ff', 1.8);
    for (var i = 0; i < n; i++) {
      var x = x0 + rnd(i, 1) * w, y = y0 + (rnd(i, 2) * h + (t || 0) * 90) % h;
      sline(c, x, y, x - 2, y + 8);
    }
  }
  function cloud(c, x, y, s, col) { c.fillStyle = col || '#ffffff'; circ(c, x, y, 12 * s); circ(c, x + 14 * s, y + 3 * s, 10 * s); circ(c, x - 14 * s, y + 3 * s, 9 * s); c.fillRect(x - 22 * s, y + 3 * s, 46 * s, 9 * s); }
  function gusts(c, x, y, w, t, col) {
    nib(c, col || '#ffffff', 2.4);
    for (var i = 0; i < 3; i++) {
      var yy = y + i * 14, xx = x + (((t || 0) * 40 + i * 30) % (w + 40)) - 40;
      c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 34, yy); c.quadraticCurveTo(xx + 44, yy, xx + 44, yy - 6); c.quadraticCurveTo(xx + 44, yy - 11, xx + 39, yy - 11); c.stroke();
    }
  }
  /* a palm tree, bent by the wind (b: how far) */
  function palm(c, x, y, s, b) {
    nib(c, '#8a5a34', 5 * s); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 4 * s, y - 30 * s, x - 6 * s + b * 18 * s, y - 52 * s); c.stroke();
    var tx = x - 6 * s + b * 18 * s, ty = y - 52 * s;
    nib(c, '#3a8a3a', 4 * s);
    for (var i = 0; i < 5; i++) { var a = -2.6 + i * 0.55 + b * 0.5; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a) * 14 * s, ty + Math.sin(a) * 14 * s - 4 * s, tx + Math.cos(a) * 26 * s + b * 10 * s, ty + Math.sin(a) * 20 * s + 6 * s); c.stroke(); }
  }
  function stars(c, x0, y0, w, h, n) { c.fillStyle = '#ffffff'; for (var i = 0; i < n; i++) circ(c, x0 + rnd(i, 3) * w, y0 + rnd(i, 4) * h, 1.2 + (i % 3) * 0.4); }
  function hut(c, x, y, s) {
    c.fillStyle = '#d84a3a'; c.fillRect(x - 16 * s, y - 14 * s, 32 * s, 14 * s);
    c.fillStyle = '#8a2a20'; poly(c, [x - 18 * s, y - 14 * s, x, y - 22 * s, x + 18 * s, y - 14 * s]);
    c.fillStyle = '#ffe08a'; c.fillRect(x - 10 * s, y - 10 * s, 6 * s, 5 * s); c.fillRect(x + 4 * s, y - 10 * s, 6 * s, 5 * s);
    nib(c, '#3a4450', 1.4 * s); sline(c, x + 12 * s, y - 18 * s, x + 12 * s, y - 34 * s); sline(c, x + 8 * s, y - 30 * s, x + 16 * s, y - 30 * s);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { dv1913: HOTSKY, ground: HOTSKY, days: '#fff4dc', vostok: NIGHT, high: NIGHT, sat: '#0e1830', mawsynram: RAINSKY, roots: RAINSKY, oneday: RAINSKY, barrow: '#8ab0c8', washington: WINDSKY, denison: '#c8d8e8' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'dv1913') {
      sun(c, 160, 110, 18, 0);
      c.fillStyle = '#b8805a'; poly(c, [18, 230, 50, 170, 80, 200, 110, 160, 150, 210, 180, 180, 202, 200, 202, 240, 18, 240]);
      c.fillStyle = SAND; c.fillRect(18, 230, 184, 72);
      c.fillStyle = SAND2; ell(c, 70, 260, 50, 8); ell(c, 160, 280, 40, 6);
      thermo(c, 60, 250, 120, 0.95, RED);
      tag(c, '10 July 1913', 130, 286);
    } else if (id === 'ground') {
      sun(c, 50, 100, 18, 0.5);
      c.fillStyle = SAND; c.fillRect(18, 200, 184, 102);
      c.fillStyle = SAND2; for (i = 0; i < 7; i++) ell(c, 30 + i * 28, 240 + (i % 3) * 18, 10, 3);
      nib(c, 'rgba(255,255,255,0.75)', 2.4);
      for (i = 0; i < 4; i++) { x = 100 + i * 24; c.beginPath(); c.moveTo(x, 196); c.quadraticCurveTo(x + 8, 184, x, 172); c.quadraticCurveTo(x - 8, 160, x, 148); c.stroke(); }
      thermo(c, 160, 250, 110, 0.85, RED);
      tag(c, 'about 94 \u00b0C', 110, 286);
    } else if (id === 'days') {
      /* a calendar page full of suns */
      c.fillStyle = '#ffffff'; c.fillRect(34, 96, 152, 160);
      rect(c, '#e0603a', 34, 96, 152, 26);
      nib(c, '#c8b8a0', 1);
      for (i = 0; i < 6; i++) sline(c, 34, 122 + i * 22.3, 186, 122 + i * 22.3);
      for (i = 1; i < 7; i++) sline(c, 34 + i * 21.7, 122, 34 + i * 21.7, 256);
      for (y = 0; y < 6; y++) for (x = 0; x < 7; x++) { c.fillStyle = SUN; circ(c, 45 + x * 21.7, 133 + y * 22.3, 6); }
      tag(c, '154 days', 110, 286);
    } else if (id === 'vostok') {
      stars(c, 18, 60, 184, 120, 22);
      c.fillStyle = ICE; poly(c, [18, 220, 110, 206, 202, 220, 202, 302, 18, 302]);
      c.fillStyle = ICE2; ell(c, 70, 250, 40, 5); ell(c, 150, 270, 36, 5);
      hut(c, 120, 222, 1.2);
      thermo(c, 50, 260, 110, 0.06, BLUE);
      tag(c, '\u221289.2 \u00b0C', 130, 286);
    } else if (id === 'high') {
      stars(c, 18, 60, 184, 100, 20);
      c.fillStyle = '#f4f0d0'; circ(c, 170, 86, 12); c.fillStyle = NIGHT; circ(c, 176, 82, 11);
      c.fillStyle = ICE; c.beginPath(); c.moveTo(18, 302); c.quadraticCurveTo(110, 120, 202, 302); c.closePath(); c.fill();
      c.fillStyle = ICE2; c.beginPath(); c.moveTo(110, 211); c.quadraticCurveTo(160, 230, 202, 302); c.lineTo(150, 302); c.quadraticCurveTo(140, 250, 110, 211); c.fill();
      hut(c, 110, 213, 0.9);
      nib(c, '#ffffff', 2); c.setLineDash([5, 5]); sline(c, 40, 214, 40, 298); c.setLineDash([]);
      c.fillStyle = '#ffffff'; poly(c, [34, 220, 46, 220, 40, 210]);
      tag(c, '3,420 m', 64, 130);
    } else if (id === 'sat') {
      stars(c, 18, 60, 184, 120, 18);
      c.fillStyle = ICE; c.beginPath(); c.arc(110, 520, 300, 0, TAU); c.fill();
      c.fillStyle = '#a8bcd8'; ell(c, 70, 248, 16, 5); ell(c, 128, 236, 14, 4); ell(c, 170, 256, 12, 4);
      /* the satellite, with its panels */
      c.fillStyle = '#c0c8d0'; c.fillRect(100, 104, 20, 14);
      c.fillStyle = '#3a5ab0'; c.fillRect(70, 106, 26, 10); c.fillRect(124, 106, 26, 10);
      nib(c, '#ffffff', 1); for (i = 0; i < 3; i++) { sline(c, 78 + i * 7, 106, 78 + i * 7, 116); sline(c, 132 + i * 7, 106, 132 + i * 7, 116); }
      c.fillStyle = 'rgba(255,240,140,0.25)'; poly(c, [104, 118, 116, 118, 176, 252, 50, 252]);
      tag(c, '\u221298 \u00b0C', 110, 286);
    } else if (id === 'mawsynram') {
      cloud(c, 70, 78, 1.6, '#6a7888'); cloud(c, 150, 74, 1.4, '#6a7888');
      c.fillStyle = HILL; poly(c, [18, 302, 18, 200, 60, 170, 100, 196, 140, 166, 202, 200, 202, 302]);
      c.fillStyle = HILL2; poly(c, [18, 302, 18, 240, 90, 226, 202, 250, 202, 302]);
      rain(c, 18, 96, 184, 200, 40, 0);
      /* a rain gauge, full to the brim */
      c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(150, 196, 26, 60);
      c.fillStyle = '#4a8ad8'; c.fillRect(152, 200, 22, 54);
      nib(c, '#3a4450', 1.4); c.strokeRect(150, 196, 26, 60);
      tag(c, '11,872 mm', 80, 286);
    } else if (id === 'roots') {
      rain(c, 18, 60, 184, 120, 26, 0.3);
      c.fillStyle = HILL; c.fillRect(18, 170, 50, 132); c.fillRect(152, 170, 50, 132);
      c.fillStyle = SEA; c.fillRect(68, 250, 84, 52);
      c.fillStyle = '#ffffff'; for (i = 0; i < 4; i++) ell(c, 82 + i * 20, 262 + (i % 2) * 14, 6, 1.6);
      /* two fig trees, and the roots woven between them */
      rect(c, '#7a5a3a', 30, 90, 16, 84); rect(c, '#7a5a3a', 174, 90, 16, 84);
      c.fillStyle = '#3a8a3a'; circ(c, 38, 90, 24); circ(c, 182, 90, 24);
      nib(c, '#8a6a44', 4);
      for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(44, 150 + i * 6); c.quadraticCurveTo(110, 222 + i * 6, 176, 150 + i * 6); c.stroke(); }
      nib(c, '#6a4a2a', 2); for (i = 0; i < 6; i++) { x = 66 + i * 18; sline(c, x, 186 + Math.abs(i - 2.5) * -6, x + 6, 222); }
      tag(c, 'Meghalaya, India', 110, 286);
    } else if (id === 'oneday') {
      cloud(c, 110, 90, 2.2, '#5a6878');
      rain(c, 50, 120, 120, 120, 34, 0.7);
      c.fillStyle = SEA; c.fillRect(18, 240, 184, 62);
      c.fillStyle = HILL; c.beginPath(); c.moveTo(50, 244); c.quadraticCurveTo(110, 196, 170, 244); c.closePath(); c.fill();
      /* a measuring stick, 1.8 m */
      rect(c, '#ffffff', 176, 120, 12, 124); nib(c, '#3a4450', 1.4); c.strokeRect(176, 120, 12, 124);
      for (i = 0; i <= 9; i++) sline(c, 176, 120 + i * 13.6, 182, 120 + i * 13.6);
      tag(c, '1,825 mm', 90, 286);
    } else if (id === 'barrow') {
      /* the cyclone's swirl of cloud, and the island under it */
      nib(c, 'rgba(255,255,255,0.8)', 6);
      for (i = 0; i < 3; i++) { c.beginPath(); c.arc(110, 120, 20 + i * 16, i * 1.2, i * 1.2 + 4.4); c.stroke(); }
      c.fillStyle = SEA; c.fillRect(18, 220, 184, 82);
      c.fillStyle = '#e0c080'; ell(c, 110, 232, 70, 14);
      palm(c, 96, 232, 1.1, 1);
      gusts(c, 30, 186, 160, 0.4, '#ffffff');
      tag(c, '408 km/h', 110, 286);
    } else if (id === 'washington') {
      c.fillStyle = ROCK; poly(c, [18, 302, 18, 250, 90, 160, 130, 160, 202, 240, 202, 302]);
      c.fillStyle = '#ffffff'; poly(c, [90, 160, 130, 160, 142, 176, 78, 176]);
      /* the stone weather station on the top */
      c.fillStyle = '#9a9aa0'; c.fillRect(96, 132, 28, 30);
      c.fillStyle = '#5a5a60'; c.fillRect(104, 142, 8, 8); c.fillRect(104, 152, 8, 10);
      nib(c, '#3a4450', 2); sline(c, 118, 132, 118, 104); sline(c, 110, 108, 126, 108);
      c.fillStyle = '#3a4450'; circ(c, 110, 108, 3); circ(c, 126, 108, 3);
      gusts(c, 24, 78, 170, 0.2, '#ffffff');
      tag(c, '12 April 1934', 110, 286);
    } else if (id === 'denison') {
      c.fillStyle = ICE; c.fillRect(18, 210, 184, 92);
      c.fillStyle = SEA; c.fillRect(140, 230, 62, 72);
      /* the expedition's wooden hut */
      c.fillStyle = '#8a6a44'; c.fillRect(46, 186, 50, 28);
      c.fillStyle = '#6a4a2a'; poly(c, [40, 188, 71, 166, 102, 188]);
      c.fillStyle = 'rgba(255,255,255,0.85)'; for (i = 0; i < 26; i++) ell(c, 20 + rnd(i, 5) * 180, 80 + rnd(i, 6) * 130, 4, 1.2);
      gusts(c, 30, 120, 170, 0.6, '#ffffff');
      tag(c, '97 mph', 110, 286);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1c2630';
  var IX = { hot: 238, cold: 284, wet: 330, wind: 376 }, IY = 86;
  var WX = { hot: 222, cold: 310, wet: 222, wind: 310 }, WY = { hot: 140, cold: 140, wet: 206, wind: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? t : 0, i;
    if (k === 'hot') {
      c.fillStyle = HOTSKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = SAND; c.fillRect(x, y + 44, WW, 18);
      sun(c, x + 42, y + 22, lit ? 9 + Math.sin(f * 3) * 1.2 : 9, f);
      if (lit) { nib(c, 'rgba(255,255,255,0.7)', 1.6); for (i = 0; i < 3; i++) { var hx = x + 16 + i * 26, hy = y + 40 - ((f * 10 + i * 5) % 10); c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(hx + 4, hy - 4, hx, hy - 8); c.stroke(); } }
    } else if (k === 'cold') {
      c.fillStyle = NIGHT; c.fillRect(x, y, WW, WH);
      c.fillStyle = ICE; c.fillRect(x, y + 44, WW, 18);
      stars(c, x + 4, y + 4, WW - 8, 20, 6);
      nib(c, '#ffffff', 1.4);
      for (i = 0; i < 6; i++) { var sx = x + 6 + rnd(i, 7) * (WW - 12), sy = y + 6 + (rnd(i, 8) * 38 + (lit ? f * 12 : 0)) % 38; snowflake(c, sx, sy, 3); }
    } else if (k === 'wet') {
      c.fillStyle = RAINSKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = HILL; c.beginPath(); c.moveTo(x, y + WH); c.quadraticCurveTo(x + 30, y + 34, x + 60, y + 48); c.quadraticCurveTo(x + 76, y + 40, x + WW, y + 44); c.lineTo(x + WW, y + WH); c.closePath(); c.fill();
      cloud(c, x + 42, y + 10, 0.9, '#6a7888');
      rain(c, x + 6, y + 20, WW - 12, 38, 14, lit ? f : 0);
    } else {
      c.fillStyle = WINDSKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = HILL; c.fillRect(x, y + 50, WW, 12);
      palm(c, x + 30, y + 52, 0.7, lit ? 0.6 + 0.4 * Math.sin(f * 4) : 0.6);
      gusts(c, x, y + 16, WW, lit ? f * 2 : 0.5, '#ffffff');
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-weatherrecords', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], 0, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t, true);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef2f6'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { hot: 'a scorching valley', cold: 'deep in the polar ice', wet: 'rain and more rain', wind: 'a fierce gust of wind' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'hot' ? HOTSKY : k === 'cold' ? NIGHT : k === 'wet' ? RAINSKY : WINDSKY; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'hot') { c.fillStyle = SUN; circ(c, x, y, 7); nib(c, SUN, 2); for (var i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, x + Math.cos(a) * 9, y + Math.sin(a) * 9, x + Math.cos(a) * 12, y + Math.sin(a) * 12); } }
    else if (k === 'cold') { nib(c, '#ffffff', 2); snowflake(c, x, y, 9); }
    else if (k === 'wet') { c.fillStyle = '#2a6ad0'; c.beginPath(); c.moveTo(x, y - 10); c.quadraticCurveTo(x + 9, y + 2, x, y + 8); c.quadraticCurveTo(x - 9, y + 2, x, y - 10); c.fill(); }
    else { nib(c, '#2a4a6a', 2.2); for (var j = 0; j < 3; j++) { c.beginPath(); c.moveTo(x - 11, y - 6 + j * 6); c.lineTo(x + 6 - j * 3, y - 6 + j * 6); c.stroke(); } }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which record?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.WeatherRecords = GG.dr.kit('weatherrecords', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'weatherrecords', pre: 'jq', per: PER_DAY, order: order, qs: QS, facts: GG.WEATHERRECORDS_FACTS, next: 'nextCard',
    intro: 'Here are four kinds of weather record: the hottest, the coldest, the wettest and the windiest weather ever measured.',
    q: 'Which record is it?',
    run: 'Off to find out\u2026', more: 'And a question about weather records:',
    at: 'the weather records board'
  });
  GG.tableBase(SET, { label: ['RECORDS', 'weather records board'], prompt: ['Tap to look at four weather records', 'Tap to look at today\u2019s weather records'], spot: [261, 1180, 300, 14, true, 2], key: 'weatherrecords', pre: 'jq', hint: 'Near here there is a weather records board. Is each card about the hottest, coldest, wettest or windiest weather?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a thermometer and the sun on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = HOTSKY; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = SUN; circ(c, 8, -36, 6);
      c.fillStyle = '#ffffff'; c.fillRect(-10, -42, 5, 20); circ(c, -7.5, -20, 4);
      c.fillStyle = RED; c.fillRect(-9, -36, 3, 14); circ(c, -7.5, -20, 3);
    }], draw: ['jq-stage', GG.dr.scene(SET, 'screen-weatherrecords', BG, '#eef2f6', '#f6f8fa', '#eef2f6', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
