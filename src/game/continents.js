/* Guin's Garden - v1.166: Which continent?

   A little table with a globe on it. Each day three cards come up, one at
   a time, out of fourteen famous places and things on Earth: Mount
   Everest, the Sahara, the Nile, the Rocky Mountains, the Great Lakes, the
   Andes, the Amazon, the Alps, the rivers of Europe, Antarctica's ice, the
   Great Barrier Reef, the koala and more. She says which of the seven
   continents each one is on. Then a pin drops onto a map of the world,
   the mountains, river, reef or ice are drawn in, and the continent lights
   up.

   Every fact was checked (December 2026):
   - National Geographic Education, "Continent" (encyclopedic entry, and
     its 5th-grade version): the continents from largest to smallest are
     Asia, Africa, North America, South America, Antarctica, Europe and
     Australia; Asia is the largest and the most mountainous, with more
     than 50 of the highest peaks in the world; Mount Everest, in Nepal and
     China, is the highest point on Earth at more than 8,700 metres; the
     Sahara covers much of North Africa and is the world's largest hot
     desert; the Nile, the world's longest river, is in Africa; the
     Rockies are North America's largest mountain chain; the Great Lakes
     form the planet's largest area of fresh water; the Andes is the
     longest mountain range on any continent; the Amazon in northern South
     America is the largest river in the world; Antarctica is the windiest,
     driest and iciest place on Earth, almost completely covered with ice
     that can be as much as 3.2 km thick, and has no permanent human
     population: the people who live and work there are scientific
     researchers and support staff; Europe's most famous mountain range is
     the Alps, in an arc across the south; early Europeans learned the
     river systems of the Volga, Danube, Don, Rhine and Po; Australia is
     the smallest continent; the Great Barrier Reef, off mainland
     Australia's north-east coast, is the world's largest coral reef
     ecosystem; isolated from other continents, Australia's animals became
     creatures unique to Australia, like the koala and the platypus.

   The map is drawn here by hand from rough outlines, so it is a picture
   of the continents, not a chart. Sparkles: 1 for each day's three, 1
   more when all three were right, and 1 for each of eight questions
   answered (one a day, after the three). Saved: Save.data.continents =
   { days, right (days with all three right), best, day, got (that day's
   answers: card id -> continent id), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the music stand */
  var WAIT = 2835;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var KINDS = [
    { id: 'asia', name: 'Asia', secret: 'The largest of all', col: '#e8a040' },
    { id: 'africa', name: 'Africa', secret: 'The 2nd largest', col: '#e07050' },
    { id: 'namer', name: 'North America', secret: 'The 3rd largest', col: '#60b060' },
    { id: 'samer', name: 'South America', secret: 'The 4th largest', col: '#b0c040' },
    { id: 'antarc', name: 'Antarctica', secret: 'The 5th largest', col: '#a8d0e8' },
    { id: 'europe', name: 'Europe', secret: 'The 6th largest', col: '#9a80d0' },
    { id: 'austr', name: 'Australia', secret: 'The smallest of all', col: '#e070a8' }
  ];
  /* at: where its pin goes (longitude, latitude) */
  var CARDS = [
    { id: 'everest', k: 'asia', name: 'Mount Everest', at: [87, 28], ask: 'The highest point on Earth, more than 8,700 metres high.',
      says: 'Asia! Mount Everest, in Nepal and China, is the highest point on Earth.' },
    { id: 'peaks', k: 'asia', name: 'The highest peaks', at: [80, 35], ask: 'More than 50 of the highest mountain peaks in the world are here.',
      says: 'Asia! Asia is the most mountainous continent, with more than 50 of the world\u2019s highest peaks.' },
    { id: 'sahara', k: 'africa', name: 'The Sahara', at: [8, 23], ask: 'The world\u2019s largest hot desert, covering much of the north of this continent.',
      says: 'Africa! The Sahara covers much of North Africa. It is the world\u2019s largest hot desert.' },
    { id: 'nile', k: 'africa', name: 'The River Nile', at: [32, 24], ask: 'The longest river in the world flows here.',
      says: 'Africa! The Nile, the world\u2019s longest river, is in Africa.' },
    { id: 'rockies', k: 'namer', name: 'The Rocky Mountains', at: [-112, 45], ask: 'Young mountains in the west: the largest mountain chain on this continent.',
      says: 'North America! The Rockies are North America\u2019s largest mountain chain.' },
    { id: 'lakes', k: 'namer', name: 'The Great Lakes', at: [-84, 45], ask: 'Big lakes that together form the largest area of fresh water on the planet.',
      says: 'North America! The Great Lakes form the planet\u2019s largest area of fresh water.' },
    { id: 'andes', k: 'samer', name: 'The Andes', at: [-69, -25], ask: 'The longest mountain range on any continent.',
      says: 'South America! The Andes is the longest mountain range on any continent.' },
    { id: 'amazon', k: 'samer', name: 'The Amazon', at: [-60, -3], ask: 'The largest river in the world, across the north of this continent.',
      says: 'South America! The Amazon, in northern South America, is the largest river in the world.' },
    { id: 'ice', k: 'antarc', name: 'The thickest ice', at: [40, -77], ask: 'Almost all of it is covered in ice, in places 3.2 kilometres thick.',
      says: 'Antarctica! It is the windiest, driest and iciest place on Earth, almost all covered with ice.' },
    { id: 'nobody', k: 'antarc', name: 'Nobody lives here', at: [-60, -78], ask: 'No one lives here all the time: only scientists, and the people who help them.',
      says: 'Antarctica! It has no permanent human population. The people there are scientists and the staff who support them.' },
    { id: 'alps', k: 'europe', name: 'The Alps', at: [10, 46.5], ask: 'This continent\u2019s most famous mountains, in an arc across the south.',
      says: 'Europe! The Alps are Europe\u2019s most famous mountain range.' },
    { id: 'rivers', k: 'europe', name: 'The Danube and Rhine', at: [19, 46], ask: 'The Volga, the Danube, the Don, the Rhine and the Po are its rivers.',
      says: 'Europe! The Volga, Danube, Don, Rhine and Po are rivers of Europe.' },
    { id: 'reef', k: 'austr', name: 'A great coral reef', at: [148, -18], ask: 'The world\u2019s largest coral reef ecosystem, off the north-east coast.',
      says: 'Australia! The Great Barrier Reef, off its north-east coast, is the world\u2019s largest coral reef ecosystem.' },
    { id: 'koala', k: 'austr', name: 'The koala', at: [146, -30], ask: 'The koala and the platypus are animals found only on this continent.',
      says: 'Australia! Cut off from the other continents, its animals became creatures unique to Australia, like the koala.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'big', q: 'Which is the largest continent?',
      opts: ['Asia', 'Europe', 'Australia'], right: 0,
      why: 'Asia is the largest continent, and Australia is the smallest.' },
    { id: 'small', q: 'Which is the smallest continent?',
      opts: ['Australia', 'Antarctica', 'Africa'], right: 0,
      why: 'Australia is the smallest of the seven continents.' },
    { id: 'count', q: 'How many continents are there?',
      opts: ['Seven', 'Five', 'Twelve'], right: 0,
      why: 'There are seven: Asia, Africa, North America, South America, Antarctica, Europe and Australia.' },
    { id: 'desert', q: 'What is the Sahara?',
      opts: ['The largest hot desert', 'A long river', 'A range of mountains'], right: 0,
      why: 'The Sahara, which covers much of North Africa, is the world\u2019s largest hot desert.' },
    { id: 'top', q: 'What is the highest point on Earth?',
      opts: ['Mount Everest', 'The Alps', 'The Rocky Mountains'], right: 0,
      why: 'Mount Everest, in Nepal and China, is the highest point on Earth, at more than 8,700 metres.' },
    { id: 'long', q: 'Which is the longest river in the world?',
      opts: ['The Nile', 'The Rhine', 'The Danube'], right: 0,
      why: 'The Nile, in Africa, is the world\u2019s longest river.' },
    { id: 'thick', q: 'How thick can the ice on Antarctica be?',
      opts: ['As much as 3.2 kilometres', '3 centimetres', '30 metres'], right: 0,
      why: 'Antarctica is almost completely covered with ice, which can be as much as 3.2 kilometres thick.' },
    { id: 'windy', q: 'Which is the windiest, driest and iciest place on Earth?',
      opts: ['Antarctica', 'Africa', 'Europe'], right: 0,
      why: 'Antarctica is the windiest, driest and iciest place on Earth.' }
  ];

  GG.CONTINENT_FACTS = [
    'There are seven continents. From largest to smallest: Asia, Africa, North America, South America, Antarctica, Europe and Australia.',
    'Asia is the most mountainous continent. Mount Everest, in Nepal and China, is the highest point on Earth, at more than 8,700 metres.',
    'The Sahara covers much of North Africa. It is the world\u2019s largest hot desert. The Nile, the world\u2019s longest river, is in Africa too.',
    'The Rockies are North America\u2019s largest mountain chain, and the Great Lakes form the planet\u2019s largest area of fresh water.',
    'The Andes in South America is the longest mountain range on any continent. The Amazon is the largest river in the world.',
    'Antarctica is the windiest, driest and iciest place on Earth. Its ice can be as much as 3.2 kilometres thick.',
    'No one lives in Antarctica all the time. The people there are scientists and the staff who support them.',
    'Europe\u2019s most famous mountain range is the Alps. The Volga, Danube, Don, Rhine and Po are some of its rivers.',
    'Australia is the smallest continent. The Great Barrier Reef, off its north-east coast, is the world\u2019s largest coral reef ecosystem.'
  ];

  /* ---------- the map: rough outlines, longitude and latitude in pairs ---------- */
  var LAND = {
    namer: [
      [-168, 66, -156, 71, -140, 70, -128, 70, -110, 68, -90, 69, -85, 66, -94, 60, -90, 57, -82, 52, -79, 56, -77, 62, -70, 60, -65, 60, -62, 56,
        -56, 52, -60, 47, -53, 47, -66, 44, -70, 42, -74, 40, -76, 35, -81, 31, -80, 27, -80, 25, -82, 26, -83, 29, -89, 30, -94, 29, -97, 26,
        -97, 22, -91, 19, -87, 21, -88, 16, -84, 15, -83, 10, -77, 8.5, -80, 7, -85, 10, -92, 15, -105, 20, -106, 23, -112, 29, -114, 31,
        -117, 32, -121, 35, -124, 40, -124, 48, -128, 51, -135, 58, -145, 60, -152, 58, -158, 57, -165, 54, -162, 58, -165, 62],
      [-73, 78, -60, 82, -30, 83, -20, 78, -22, 70, -40, 65, -44, 60, -50, 64, -55, 70]
    ],
    samer: [
      [-77, 8.5, -72, 12, -64, 10.5, -60, 8, -52, 5, -50, 0, -44, -2.5, -35, -5, -35, -9, -39, -15, -41, -22, -48, -26, -53, -34, -58, -35,
        -57, -38, -62, -39, -65, -42, -66, -47, -69, -51, -68, -55, -72, -53, -75, -48, -74, -42, -72, -30, -70, -18, -76, -14, -81, -6,
        -80, -2, -79, 2]
    ],
    africa: [
      [-17, 21, -17.5, 14.7, -15, 11, -12, 7, -8, 4.5, -2, 5, 5, 6, 9, 4, 9.5, 1, 13, -6, 12, -17, 15, -27, 18, -33, 20, -35, 26, -34,
        32, -29, 35, -24, 40, -16, 40, -10, 40, -3, 43, 2, 48, 5, 51, 11, 44, 11, 43, 12.5, 39, 16, 37, 21, 34, 27, 32.5, 30, 30, 31,
        25, 32, 19, 30.5, 15, 32, 10, 34, 10, 37, 3, 37, -2, 35.5, -6, 36, -9, 32, -10, 29, -13, 27.5],
      [44, -25, 47, -25, 50, -15, 49, -12, 44, -17]
    ],
    europe: [
      [-9, 37, -9, 43, -2, 43.5, -1.5, 46, -4.5, 48, -1, 49.5, 2, 51, 4, 52, 5, 53.3, 8.5, 54, 8.6, 57, 10.5, 57.7, 10.5, 55, 13, 54.5,
        18, 54.8, 21, 55, 21, 57, 24, 59.4, 30, 60, 25, 60, 22, 61, 21, 63, 25, 65, 22, 65.8, 18, 63, 17, 60, 18, 59.3, 16, 56.5, 13, 55.5,
        11, 58, 11, 59, 6, 58, 5, 61, 8, 63, 12, 65, 15, 68, 18, 69.5, 25, 71, 31, 70, 33, 69, 40, 68, 36, 66, 35, 64.5, 40, 64.5, 44, 66,
        44, 68, 53, 68.5, 60, 69, 59, 60, 58, 52, 51.5, 47, 47, 43.5, 40, 43.3, 37, 45, 33.5, 44.4, 31, 46.6, 29.5, 45, 28, 43, 28, 41.5,
        26, 40.5, 23, 40.5, 24, 38, 22, 36.5, 21, 38, 19.5, 40, 19, 42, 16, 43.5, 13.5, 45.5, 12.3, 45.3, 12.5, 44, 14, 42, 16, 41.5,
        18.5, 40, 17, 39, 16.5, 38, 15.6, 38.5, 14, 41, 12, 42, 10, 44, 7, 43.6, 3, 43.3, 3, 42, 0.5, 40.5, -0.5, 38.5, -2, 36.7, -5.5, 36,
        -7, 37],
      [-5.7, 50, 1.4, 51.2, 1.7, 52.7, 0, 53.5, -1.5, 55, -2, 57, -3, 58.6, -5, 58.6, -6, 56.5, -5, 55, -3, 54.5, -4.5, 53.3, -5.3, 51.7, -3, 51.4],
      [-6, 52.2, -6, 54, -7.5, 55.3, -10, 54, -10, 51.5],
      [-24, 65.5, -22, 66.4, -15, 66.5, -13.5, 65, -18, 63.4, -22.5, 63.8],
      [12.5, 38, 15.6, 38.3, 15, 36.7]
    ],
    asia: [
      [60, 69, 66, 69, 69, 72.5, 73, 68, 80, 73, 87, 75, 100, 77.5, 113, 74, 130, 71.5, 140, 72.5, 150, 71, 160, 70, 170, 70, 180, 69,
        190, 66, 180, 65, 178, 62.5, 170, 60, 163, 59, 163, 56, 159, 52, 156.7, 51, 156, 57, 160, 61, 155, 59, 143, 59.3, 137, 54, 141, 52,
        140, 48, 135, 43, 130, 42.5, 129.5, 36, 126.5, 34.5, 126, 37.5, 125, 39.5, 121.5, 39, 122, 40.5, 119, 39, 122.5, 37, 120, 35, 122, 31,
        121.5, 28, 119, 25, 117, 23.5, 114, 22.3, 110, 21, 108, 21.5, 106.5, 19, 108.5, 14.5, 109, 11.5, 105, 8.6, 105, 10, 103, 10.5,
        100.5, 13.5, 99.5, 10, 100.4, 7, 103.5, 1.5, 101.5, 2.8, 98.5, 8, 98.5, 13, 97.5, 16.5, 94.5, 16, 94, 19, 92, 21, 91, 22.5, 89, 21.8,
        87, 21.5, 85, 19.5, 82, 17, 80, 15.5, 80, 13, 79.8, 10.3, 77.5, 8, 76, 10, 74.8, 13, 73, 17, 72.8, 19, 72.5, 21, 70, 21, 68.5, 23.5,
        66.5, 25.3, 61.5, 25.2, 57.5, 25.7, 56.3, 27, 54, 26.7, 51.5, 27.9, 48.5, 30, 48, 29, 50, 26.5, 51.5, 25.5, 54.5, 24.2, 56, 25.5,
        56.4, 24.7, 58.5, 23.6, 59.8, 22.5, 57.8, 19, 55, 17, 52, 15.8, 48.5, 14, 45, 12.8, 43.5, 12.7, 42.7, 15, 40, 20, 38.5, 23.5, 36, 26.5,
        34.9, 29.5, 32.6, 29.9, 32.3, 31.3, 34.5, 31.6, 35, 33, 36, 35, 36, 36.8, 32, 36.2, 30, 36.3, 27.5, 37, 26.5, 39, 26.2, 40.2, 29, 41.1,
        31, 41.1, 35, 42, 38, 41, 41.5, 41.6, 40, 43.3, 47, 43.5, 51.5, 47, 58, 52, 59, 60],
      [80, 10, 82, 7.5, 81, 6, 80, 6.2, 79.7, 8],
      [130, 31, 131, 34, 135, 34.5, 140, 35, 141, 38, 141.5, 41.5, 140, 40.5, 139.5, 38, 136.5, 37, 133, 35.5, 131, 34.5],
      [140, 42, 141.5, 45.5, 145.5, 43.3, 143, 42],
      [95.5, 5.5, 98, 4, 104, -1, 106, -6, 105, -5.8, 101, -2, 97, 2],
      [109, 1.5, 111, 1.5, 116.5, 7, 119, 5, 117.5, 1, 116, -4, 111, -3, 109, -1],
      [106, -6, 114.5, -7.7, 114.5, -8.7, 106, -7.3],
      [120, 18.5, 122, 18.5, 124, 13, 121, 14, 120, 16],
      [122, 8, 126, 7.5, 126, 6, 122, 7]
    ],
    austr: [
      [113.5, -22, 114, -26, 115, -34, 118, -35, 123, -34, 129, -31.5, 131, -31.5, 135, -34.5, 138, -35.5, 139.5, -37.5, 141, -38.4,
        144, -38.2, 146.5, -39, 150, -37.5, 153, -31, 153.5, -28, 153, -25, 150.5, -22.5, 146, -19, 145.5, -15, 143.5, -14, 142.5, -10.7,
        141.5, -13, 141.5, -17, 140, -17.5, 136, -15.5, 136.8, -12, 132, -11.3, 130, -12.5, 129.5, -15, 126, -14, 122, -17.5, 121, -19.5,
        117, -20.7],
      [144.6, -40.7, 148.3, -40.9, 148, -43.2, 146, -43.6, 145, -42]
    ],
    antarc: [
      [-180, -78, -160, -77.5, -150, -76, -130, -74, -110, -74, -100, -73, -80, -73, -75, -70, -68, -66, -60, -63, -57, -63.5, -62, -68,
        -60, -73, -60, -75, -50, -78, -35, -78, -25, -75.5, -10, -71.5, 0, -70, 20, -70, 40, -69, 60, -67, 80, -67.5, 100, -66, 120, -66.5,
        140, -66.5, 160, -70.5, 170, -72, 180, -78, 200, -77.5, 200, -90, -180, -90]
    ],
    /* not part of the puzzle: New Guinea and New Zealand */
    other: [
      [131, -1, 135, -3.5, 141, -2.6, 147, -6, 150.5, -10.5, 147, -10, 143, -9, 138, -8, 135, -4.5],
      [172.7, -34.4, 175, -37, 178.5, -37.7, 176.8, -39.5, 175, -41.6, 174.6, -39.8],
      [174, -41, 172.7, -40.5, 166.5, -45.8, 168.5, -46.6, 171, -44.5, 173.5, -42.5]
    ]
  };
  var WATER = [[47, 45, 50, 46.5, 53, 45, 51, 41, 53, 40, 54, 37, 51, 36.6, 49, 37.5, 49.5, 40.5, 47.5, 42]];   // the Caspian Sea
  var MX0 = 14, MY0 = 64, SX = 1.08, SY = 1.5, LON0 = -170, LAT0 = 82, MW = 390, MH = 243;
  function mx(lon) { return MX0 + (lon - LON0) * SX; }
  function my(lat) { return MY0 + (LAT0 - lat) * SY; }
  function shape(c, P) {
    c.beginPath(); c.moveTo(mx(P[0]), my(P[1]));
    for (var i = 2; i < P.length; i += 2) c.lineTo(mx(P[i]), my(P[i + 1]));
    c.closePath(); c.fill();
  }
  /* the rivers and ranges a card draws in, longitude and latitude */
  var LINES = {
    nile: [31, 31, 31, 28, 32.5, 24, 33, 19, 32.5, 15.5, 32.5, 12, 31.5, 9, 31, 4, 32.5, 1],
    amazon: [-50, -0.5, -55, -2, -60, -3, -65, -3.5, -70, -4, -73, -4.5],
    rivers: [10, 48, 14, 48.3, 17, 48, 19, 47.5, 20, 45.3, 22.5, 44.5, 26, 44, 28.5, 45],
    rhine: [9, 47.6, 7.6, 48.5, 7, 50.5, 6.2, 51.8, 4.5, 52]
  };
  var RANGES = {
    everest: [[87, 28], [84, 29], [81, 30], [91, 28], [95, 28.5], [78, 32], [75, 35]],
    peaks: [[87, 28], [84, 29], [81, 30], [91, 28], [95, 28.5], [78, 32], [75, 35], [72, 37], [80, 36]],
    rockies: [[-120, 55], [-116, 51], [-113, 47], [-110, 44], [-107, 40], [-106, 36], [-118, 58]],
    andes: [[-75, 0], [-77, -5], [-76, -10], [-72, -15], [-69, -20], [-68, -25], [-70, -30], [-70, -35], [-71, -40], [-72, -45]],
    alps: [[7, 45.8], [9, 46.3], [11, 46.8], [13, 47], [15, 47.2], [6.5, 44.5]]
  };

  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function oval(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('continents-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  var label = GG.dr.cardLabel;
  function polyline(c, P, n) {
    var m = Math.max(2, Math.round(n * P.length / 2));
    c.beginPath(); c.moveTo(mx(P[0]), my(P[1]));
    for (var i = 1; i < m && i * 2 < P.length; i++) c.lineTo(mx(P[i * 2]), my(P[i * 2 + 1]));
    c.stroke();
  }
  function peak(c, x, y, s) {
    c.fillStyle = '#7a6a5a'; pen(c, x - 6 * s, y + 4 * s); c.lineTo(x, y - 6 * s); c.lineTo(x + 6 * s, y + 4 * s); shut(c);
    c.fillStyle = '#ffffff'; pen(c, x - 2.2 * s, y - 2.3 * s); c.lineTo(x, y - 6 * s); c.lineTo(x + 2.2 * s, y - 2.3 * s); shut(c);
  }
  /* what the card shows on the map, coming in as e goes 0 to 1 */
  function mark(c, C, e, t) {
    var i, R = RANGES[C.id];
    if (R) for (i = 0; i < R.length; i++) { var s = clamp(e * R.length - i, 0, 1); if (s > 0) peak(c, mx(R[i][0]), my(R[i][1]), 0.55 + 0.45 * s); }
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (C.id === 'nile' || C.id === 'amazon') { nib(c, '#2a70d0', 3); polyline(c, LINES[C.id], e); }
    if (C.id === 'rivers') { nib(c, '#2a70d0', 2.5); polyline(c, LINES.rivers, e); polyline(c, LINES.rhine, e); }
    if (C.id === 'sahara') {
      c.fillStyle = 'rgba(240,210,120,' + (0.85 * e).toFixed(3) + ')'; oval(c, mx(10), my(22), 44 * e + 1, 13 * e + 1);
      nib(c, 'rgba(200,150,60,' + (0.8 * e).toFixed(3) + ')', 1.2);
      for (i = 0; i < 5; i++) { c.beginPath(); c.arc(mx(-6 + i * 8), my(20 + (i % 2) * 4), 4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    }
    if (C.id === 'lakes') {
      c.fillStyle = '#2a70d0';
      var L = [[-88, 47.5, 6, 2], [-87, 44, 2, 4], [-82.5, 44.8, 2.5, 3], [-81, 42.2, 4, 1.4], [-77.8, 43.6, 3, 1.2]];
      for (i = 0; i < L.length; i++) if (e * L.length > i) oval(c, mx(L[i][0]), my(L[i][1]), L[i][2] * SX, L[i][3] * SY);
    }
    if (C.id === 'reef') {
      nib(c, '#ffe070', 3); c.setLineDash([4, 3]);
      polyline(c, [144.5, -11, 146.5, -14.5, 148, -17.5, 150, -20, 152, -22, 153.5, -24], e); c.setLineDash([]);
    }
    if (C.id === 'ice') { c.fillStyle = 'rgba(255,255,255,' + (0.85 * e).toFixed(3) + ')'; oval(c, mx(40), my(-76), 120 * e, 8 * e + 0.5); }
    if (C.id === 'nobody' && e > 0) {
      var hx = mx(-60), hy = my(-78) - 6;
      c.globalAlpha = e; rect(c, '#e85040', hx - 7, hy - 5, 14, 8); c.fillStyle = '#c03a2a'; pen(c, hx - 8, hy - 5); c.lineTo(hx, hy - 10); c.lineTo(hx + 8, hy - 5); shut(c);
      nib(c, '#5a5a5a', 1); sline(c, hx + 10, hy + 3, hx + 10, hy - 14); rect(c, '#40a0e0', hx + 10, hy - 14, 7, 5); c.globalAlpha = 1;
    }
    if (C.id === 'koala' && e > 0) {
      var kx = mx(146) + 26, ky = my(-30) - 4, s2 = 0.6 + 0.4 * e;
      c.fillStyle = '#9a9aa2'; circ(c, kx - 7 * s2, ky - 6 * s2, 5 * s2); circ(c, kx + 7 * s2, ky - 6 * s2, 5 * s2); circ(c, kx, ky, 8 * s2);
      c.fillStyle = '#e8d8e0'; circ(c, kx - 7 * s2, ky - 6 * s2, 2.5 * s2); circ(c, kx + 7 * s2, ky - 6 * s2, 2.5 * s2);
      c.fillStyle = '#2a2a2e'; oval(c, kx, ky + 1.5 * s2, 2.4 * s2, 3.2 * s2); circ(c, kx - 3.5 * s2, ky - 2 * s2, 1.1); circ(c, kx + 3.5 * s2, ky - 2 * s2, 1.1);
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }
  /* a pin dropping onto the place */
  function pin(c, x, y, d) {
    var py = y - 70 * (1 - ease(d));
    if (d <= 0) return;
    c.fillStyle = 'rgba(0,0,0,0.25)'; oval(c, x, y, 4 * d, 1.6 * d);
    nib(c, '#5a5a5a', 1.6); sline(c, x, py, x, py - 14);
    c.fillStyle = '#e83a3a'; circ(c, x, py - 16, 5.5);
    c.fillStyle = 'rgba(255,255,255,0.7)'; circ(c, x - 1.6, py - 17.6, 1.6);
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    var g = c.createLinearGradient(0, 0, 0, CH);
    g.addColorStop(0, '#2e4a5e'); g.addColorStop(1, '#1e3446');
    c.fillStyle = g; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8a070', MX0 - 8, MY0 - 8, MW + 16, MH + 16);
    rect(c, '#4a90c8', MX0, MY0, MW, MH);
    c.save();
    c.beginPath(); c.rect(MX0, MY0, MW, MH); c.clip();
    nib(c, 'rgba(255,255,255,0.12)', 1);
    for (var lo = -150; lo <= 180; lo += 30) sline(c, mx(lo), MY0, mx(lo), MY0 + MH);
    for (var la = -60; la <= 60; la += 30) sline(c, MX0, my(la), MX0 + MW, my(la));
    var lit = play ? ease(clamp((t - 1.2) / 0.8, 0, 1)) : 0;
    for (var k in LAND) {
      var on = k === C.k, A = LAND[k], kd = on ? kindOf(k) : null;
      c.fillStyle = '#7aae6a';
      for (var i = 0; i < A.length; i++) shape(c, A[i]);
      if (on && lit > 0) {
        c.globalAlpha = lit; c.fillStyle = kd.col;
        for (i = 0; i < A.length; i++) shape(c, A[i]);
        c.globalAlpha = 1;
      }
    }
    c.fillStyle = '#4a90c8'; shape(c, WATER[0]);
    if (play) mark(c, C, clamp((t - 0.6) / 1.2, 0, 1), t);
    c.restore();
    if (play) pin(c, mx(C.at[0]), my(C.at[1]), clamp(t / 0.6, 0, 1));
  }

  /* the key at the side: the seven continents, the one it is lit up */
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 84, 170, 272);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which continent?', 505, 102, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 128 + i * 31, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 426, y - 14, 158, 28);
      c.fillStyle = K.col; circ(c, 440, y, 7);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.textAlign = 'left'; c.fillText(K.name, 454, y, 126); c.textAlign = 'center';
    }
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 505, 342, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var CT = GG.Continents = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, continents: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY, LAND: LAND,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 93, 1180, 300, 5, true, 2); },
    labelOf: function () { return ['GLOBE', 'globe table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find the continents' : 'Tap to look at today\u2019s places';
    },

    /* ---------- in the world ---------- */
    /* a little table with a globe on a stand. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        rect(c, '#6a4a2a', -6, -15, 12, 2.5);
        nib(c, '#b89040', 1.2); c.beginPath(); c.arc(0, -26, 11.5, Math.PI * 0.6, Math.PI * 1.9); c.stroke();
        rect(c, '#6a4a2a', -1, -15.5, 2, 3);
        c.fillStyle = '#4a90c8'; circ(c, 0, -26, 10);
        c.fillStyle = '#7aae6a'; oval(c, -4, -29, 3.5, 4.5, 0.3); oval(c, 3.5, -24, 3, 5, -0.2); oval(c, -2, -19.5, 2.5, 1.5);
        c.fillStyle = 'rgba(255,255,255,0.35)'; oval(c, -4, -31, 3, 2, -0.5);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('ct-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now();
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 505, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(CT, {
    key: 'continents', pre: 'ct', per: PER_DAY, order: order, qs: QS, facts: GG.CONTINENT_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'There are seven continents: Asia, Africa, North America, South America, Antarctica, Europe and Australia. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which continent is it on?';
    },
    run: 'Watch the map\u2026', more: 'And a question about the world:',
    rest: 'Those were today\u2019s three places. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three places for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the globe: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(CT, { key: 'continents', pre: 'ct', hint: 'Near here there is a little globe on a table. Which continent is each famous place on?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
