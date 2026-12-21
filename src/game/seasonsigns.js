/* Guin's Garden - v1.148: Which season is it?

   A table with a season window. Each day three signs of the seasons show in
   it, one at a time, out of twelve: frogspawn, blossom, a queen bumblebee
   waking, bright flowers, the longest day, the hottest days, leaves turning,
   ripe conkers, swallows leaving, a bare tree, frost and the shortest day.
   She says which season each belongs to; then a pointer on the season
   wheel turns to it, and petals, sunshine, falling leaves or snowflakes
   drift across the window.

   Every fact was checked (December 2026). Months are the ones the UK uses,
   in the north of the world:
   - Oak National Academy, KS1 science, "Signs of spring", "Signs of
     summer", "Signs of autumn", "Signs of winter": a year has four seasons,
     each about three months long; spring is March, April and May (signs:
     more birdsong, buds on trees, early flowers such as daffodils); summer
     is June, July and August, the hottest season, full of bright colours,
     with flowers blooming; autumn is September, October and November, when
     the leaves of some trees change colour (orange); winter is December,
     January and February, the coldest season, when deciduous trees have no
     leaves or very few; deciduous trees lose their leaves once a year,
     evergreen trees keep theirs all year; a misconception is that it
     always snows in winter; winter weather can be snow, ice, frost, cold.
   - Woodland Trust, "First signs of spring in nature": blackthorn and crab
     apple blossom in March, cherry blossom in April; frogspawn visible
     across the UK by March; frogs re-emerge as temperatures warm; the
     first queen bumblebees emerge from hibernation around March.
   - Forestry England, "Signs of spring": queen bumblebees emerge from
     hibernation in March and April; frogs lay jelly-like eggs in clumps.
     "Autumn wildlife": swallows and house martins that spent spring and
     summer here head south in search of warmer weather; hedgehogs build
     nests from leaves and grass to hibernate.
   - Woodland Trust, "When are conkers ready": conkers are the seeds of the
     horse chestnut tree; they ripen in autumn and fall in September and
     October; the prickly outer cases often burst open, showing the shiny
     brown seeds inside.
   - NASA, "June Solstice Brings Summer, Winter Seasons": the June solstice
     is the longest day of the year in the Northern Hemisphere. NASA,
     "December Solstice Brings Winter, Summer Seasons": the December
     solstice brings the shortest day for the Northern Hemisphere (as in
     cycles.js).
   - NASA Space Place, "What causes the seasons?": Earth's tilted axis
     causes the seasons; the two halves of the world have their seasons at
     opposite times.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.seasonsigns = { days, right (days with all three
   right), best, day, got (that day's answers: sign id -> 'spring',
   'summer', 'autumn' or 'winter'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the gadget shelf */
  var WAIT = 2295;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  /* round the wheel clockwise from the top right; at is the middle of its quarter */
  var SEASONS = [
    { id: 'spring', name: 'Spring', months: 'Mar to May', at: -Math.PI / 4, col: '#8ccf6a' },
    { id: 'summer', name: 'Summer', months: 'Jun to Aug', at: Math.PI / 4, col: '#f2c84a' },
    { id: 'autumn', name: 'Autumn', months: 'Sep to Nov', at: 3 * Math.PI / 4, col: '#e0884a' },
    { id: 'winter', name: 'Winter', months: 'Dec to Feb', at: -3 * Math.PI / 4, col: '#9cc4e4' }
  ];
  var SIGNS = [
    { id: 'frogspawn', name: 'Frogspawn', season: 'spring', ask: 'Clumps of frogspawn in a pond.',
      says: 'Spring! As the weather warms, frogs wake from hibernation and lay their eggs in jelly-like clumps called frogspawn.' },
    { id: 'blossom', name: 'Blossom', season: 'spring', ask: 'A branch covered in pink and white blossom.',
      says: 'Spring! Blackthorn and crab apple trees are frothy with blossom in March, and cherry blossom follows in April.' },
    { id: 'bee', name: 'A queen bumblebee', season: 'spring', ask: 'A big queen bumblebee crawling out of the ground after a long sleep.',
      says: 'Spring! Queen bumblebees come out of hibernation in March and April and fly off to find flowers.' },
    { id: 'flowers', name: 'Bright flowers', season: 'summer', ask: 'A garden bursting with bright flowers in full bloom.',
      says: 'Summer! Summer is full of bright colours, with flowers blooming everywhere.' },
    { id: 'longest', name: 'The longest day', season: 'summer', ask: 'The longest day of the year, with the Sun high in the sky.',
      says: 'Summer! North of the equator, the June solstice is the longest day of the year.' },
    { id: 'hottest', name: 'The hottest days', season: 'summer', ask: 'The hottest days of the whole year.',
      says: 'Summer! Summer is the hottest season of the year.' },
    { id: 'leaves', name: 'Leaves turning', season: 'autumn', ask: 'The green leaves on some trees turning orange and brown.',
      says: 'Autumn! The leaves of some trees change colour in autumn, to orange and brown, before they fall.' },
    { id: 'conkers', name: 'Ripe conkers', season: 'autumn', ask: 'Prickly cases bursting open to show shiny brown conkers.',
      says: 'Autumn! Conkers are the seeds of the horse chestnut tree. They ripen in autumn and fall in September and October.' },
    { id: 'swallows', name: 'Swallows leaving', season: 'autumn', ask: 'Swallows gathering on a wire, ready to fly away south.',
      says: 'Autumn! Swallows that spent the spring and summer here fly south, to find warmer weather.' },
    { id: 'bare', name: 'A bare tree', season: 'winter', ask: 'A tree with no leaves at all on its branches.',
      says: 'Winter! Deciduous trees have no leaves, or very few, in winter. Evergreen trees keep theirs all year.' },
    { id: 'frost', name: 'Frost and ice', season: 'winter', ask: 'Frosty grass and a frozen puddle.',
      says: 'Winter! Winter is the coldest season, with frost and ice. It does not always snow, though.' },
    { id: 'shortest', name: 'The shortest day', season: 'winter', ask: 'The shortest day of the year, with the Sun low in the sky.',
      says: 'Winter! North of the equator, the December solstice is the shortest day of the year.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'four', q: 'How many seasons are there in a year?',
      opts: ['Four', 'Three', 'Twelve'], right: 0,
      why: 'There are four seasons in a year: spring, summer, autumn and winter. Each lasts about three months.' },
    { id: 'spring', q: 'Which three months are spring in the UK?',
      opts: ['March, April and May', 'June, July and August', 'December, January and February'], right: 0,
      why: 'In the UK, spring is March, April and May. It comes after winter and before summer.' },
    { id: 'decid', q: 'What is a deciduous tree?',
      opts: ['A tree that loses its leaves once a year', 'A tree that keeps its leaves all year round', 'A tree that only grows in the summer'], right: 0,
      why: 'Deciduous trees lose their leaves once a year, so in winter they have very few or none.' },
    { id: 'ever', q: 'What do we call a tree that keeps its leaves all year?',
      opts: ['Evergreen', 'Deciduous', 'Everleaf'], right: 0,
      why: 'Trees and bushes that do not lose their leaves in winter are called evergreen.' },
    { id: 'snow', q: 'Does it always snow in winter?',
      opts: ['No, winter can be rainy, frosty or dry too', 'Yes, every single day of winter', 'Yes, but only at night'], right: 0,
      why: 'It does not always snow in winter. Winter weather can be snow, ice, frost, rain or just cold.' },
    { id: 'why', q: 'Why does the Earth have seasons?',
      opts: ['Its axis is tilted', 'The Sun gets hotter and colder', 'The Moon blocks the Sun'], right: 0,
      why: 'The Earth has seasons because its axis is tilted, so through the year each half gets more sunlight, then less.' },
    { id: 'south', q: 'When it is summer in the north of the world, what season is it in the south?',
      opts: ['Winter', 'Summer', 'Spring'], right: 0,
      why: 'The northern and southern halves of the world have their seasons at opposite times.' },
    { id: 'swallow', q: 'Where do swallows go in autumn?',
      opts: ['South, to find warmer weather', 'Under the ground to sleep all winter', 'Nowhere, they stay all year'], right: 0,
      why: 'Swallows that spent the spring and summer here fly south in autumn, to find warmer weather.' }
  ];

  GG.SEASONSIGNS_FACTS = [
    'A year has four seasons: spring, summer, autumn and winter. Each lasts about three months.',
    'In the UK, spring is March, April and May; summer is June, July and August; autumn is September, October and November; and winter is December, January and February.',
    'Deciduous trees lose their leaves once a year, so they have very few or none in winter. Evergreen trees keep their leaves all year.',
    'Summer is the hottest season and winter is the coldest. It does not always snow in winter, though.',
    'The Earth has seasons because its axis is tilted. The northern and southern halves of the world have their seasons at opposite times.',
    'North of the equator, the June solstice is the longest day of the year and the December solstice is the shortest.',
    'In spring, frogs lay frogspawn and queen bumblebees wake from hibernation. In autumn, swallows fly south and hedgehogs build nests of leaves and grass to hibernate in.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function signOf(id) { for (var i = 0; i < SIGNS.length; i++) if (SIGNS[i].id === id) return SIGNS[i]; return null; }
  function seasonOf(id) { for (var i = 0; i < SEASONS.length; i++) if (SEASONS[i].id === id) return SEASONS[i]; return SEASONS[0]; }
  /* today's three: never all the same season */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('seasonsigns-order', SIGNS.length) : SIGNS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = SIGNS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.season === T.season; })) continue;
      out.push(T);
    }
    return out;
  }

  /* the round window, and the wheel beside it */
  var WX = 196, WY = 214, WR = 150, HX = 470, HY = 214, HR = 106;
  function sun(c, x, y, r, t) {
    var i;
    c.strokeStyle = '#f2b830'; c.lineWidth = 4; c.lineCap = 'round';
    for (i = 0; i < 10; i++) { var a = i * TAU / 10 + t * 0.4; c.beginPath(); c.moveTo(x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6)); c.lineTo(x + Math.cos(a) * (r + 16), y + Math.sin(a) * (r + 16)); c.stroke(); }
    c.lineCap = 'butt'; c.fillStyle = '#f8d040'; ell(c, x, y, r, r);
  }
  function flower(c, x, y, r, col, mid) {
    c.fillStyle = col;
    for (var k = 0; k < 5; k++) { var a = k * TAU / 5; ell(c, x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7, r * 0.6, r * 0.6); }
    c.fillStyle = mid || '#f2d24a'; ell(c, x, y, r * 0.4, r * 0.4);
  }
  /* a day's light: a bar of 24 hours, light in the middle */
  function dayBar(c, light, x, y, w) {
    c.fillStyle = '#26305a'; c.fillRect(x, y, w, 16);
    c.fillStyle = '#ffe58a'; c.fillRect(x + w * (0.5 - light / 2), y, w * light, 16);
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 1.5; c.strokeRect(x, y, w, 16);
  }
  function scene(c, S, t) {
    var i, x = WX, y = WY;
    if (S.id === 'frogspawn') {
      c.fillStyle = '#5a8aa0'; c.fillRect(x - WR, y - WR, WR * 2, WR * 2);
      c.fillStyle = '#6e9cb0'; for (i = 0; i < 5; i++) ell(c, x - 90 + i * 45, y - 110 + (i % 2) * 14, 30, 4);
      c.fillStyle = '#6aa04a'; ell(c, x + 90, y + 100, 40, 14, 0.3); ell(c, x - 100, y - 80, 30, 10, -0.4);
      for (i = 0; i < 46; i++) {
        var a = hz(i, 1) * TAU, d = Math.sqrt(hz(i, 2)) * 74, ex = x - 10 + Math.cos(a) * d, ey = y + 10 + Math.sin(a) * d * 0.8;
        c.fillStyle = 'rgba(230,240,240,0.55)'; ell(c, ex, ey, 11, 11);
        c.fillStyle = '#1a1a1a'; ell(c, ex + Math.sin(t * 2 + i) * 0.8, ey, 3.2, 3.2);
      }
    } else if (S.id === 'blossom') {
      c.fillStyle = '#bfe0f4'; c.fillRect(x - WR, y - WR, WR * 2, WR * 2);
      c.strokeStyle = '#6a4a30'; c.lineWidth = 9; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 150, y + 90); c.quadraticCurveTo(x - 20, y + 30, x + 120, y - 70); c.stroke();
      c.lineWidth = 5; c.beginPath(); c.moveTo(x - 40, y + 46); c.lineTo(x - 10, y - 40); c.moveTo(x + 40, y - 12); c.lineTo(x + 90, y + 40); c.stroke(); c.lineCap = 'butt';
      var P = [[-110, 64], [-70, 50], [-40, 40], [-20, 0], [-10, -40], [10, 20], [40, -12], [60, 10], [90, 40], [80, -40], [110, -66], [-60, 80], [20, -30], [120, -40]];
      for (i = 0; i < P.length; i++) flower(c, x + P[i][0], y + P[i][1], 13, i % 3 ? '#f8c8d8' : '#fdf2f6', '#e08aa8');
    } else if (S.id === 'bee') {
      c.fillStyle = '#cfe8f4'; c.fillRect(x - WR, y - WR, WR * 2, WR * 2);
      c.fillStyle = '#7a5a3a'; c.fillRect(x - WR, y + 40, WR * 2, WR);
      c.fillStyle = '#6aa04a'; for (i = 0; i < 12; i++) { c.fillRect(x - 140 + i * 24, y + 26 + (i % 3) * 3, 4, 16); }
      c.fillStyle = '#3a2a1a'; ell(c, x - 10, y + 70, 46, 18);
      /* the bee, half out of her hole */
      c.save(); c.translate(x - 4, y + 44); c.rotate(-0.35);
      c.fillStyle = 'rgba(220,235,245,0.7)'; ell(c, -10, -34, 26, 14, -0.5); ell(c, 14, -36, 26, 14, 0.5);
      c.fillStyle = '#1e1e1e'; ell(c, 0, 0, 34, 26);
      c.fillStyle = '#f2c230'; c.fillRect(-18, -22, 10, 44); c.fillStyle = '#f4f0e4'; ell(c, -30, 0, 10, 18);
      c.fillStyle = '#1e1e1e'; ell(c, 38, -4, 16, 15);
      c.strokeStyle = '#1e1e1e'; c.lineWidth = 3; c.beginPath(); c.moveTo(46, -14); c.lineTo(58, -30); c.moveTo(40, -16); c.lineTo(48, -34); c.stroke();
      c.restore();
      flower(c, x + 92, y - 30, 16, '#f2d24a', '#e08a30'); c.strokeStyle = '#4a8a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 92, y - 14); c.lineTo(x + 92, y + 40); c.stroke();
    } else if (S.id === 'flowers') {
      c.fillStyle = '#a8daf4'; c.fillRect(x - WR, y - WR, WR * 2, WR * 2);
      c.fillStyle = '#6ab04a'; c.fillRect(x - WR, y + 40, WR * 2, WR);
      var cols = ['#e8463a', '#f2d24a', '#a05ad8', '#f08ac0', '#f08a30', '#ffffff'];
      for (i = 0; i < 22; i++) {
        var fx = x - 136 + (i % 8) * 38 + (Math.floor(i / 8) % 2) * 18, fy = y + 10 + Math.floor(i / 8) * 40;
        c.strokeStyle = '#3a8a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx, fy + 50); c.stroke();
        flower(c, fx, fy, 12, cols[i % cols.length]);
      }
    } else if (S.id === 'longest' || S.id === 'shortest') {
      var long = S.id === 'longest';
      c.fillStyle = long ? '#9cd4f4' : '#c8d4e0'; c.fillRect(x - WR, y - WR, WR * 2, WR * 2);
      c.fillStyle = long ? '#6ab04a' : '#e8eef4'; c.fillRect(x - WR, y + 50, WR * 2, WR);
      /* the Sun's path across the sky: high and wide, or low and short */
      c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 3; c.setLineDash([7, 6]);
      c.beginPath(); c.ellipse(x, y + 50, long ? 140 : 80, long ? 150 : 52, 0, Math.PI, TAU); c.stroke(); c.setLineDash([]);
      sun(c, x, y + 50 - (long ? 150 : 52), 20, t);
      c.fillStyle = '#4a4a44'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('daylight', x, y + 74);
      dayBar(c, long ? 0.68 : 0.33, x - 90, y + 88, 180);
    } else if (S.id === 'hottest') {
      c.fillStyle = '#ffd88a'; c.fillRect(x - WR, y - WR, WR * 2, WR * 2);
      c.fillStyle = '#e8c070'; c.fillRect(x - WR, y + 60, WR * 2, WR);
      sun(c, x - 50, y - 60, 38, t);
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3;
      for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - 90 + i * 40, y + 90); for (var k = 0; k < 4; k++) c.quadraticCurveTo(x - 84 + i * 40 + (k % 2 ? -8 : 8), y + 80 - k * 12, x - 90 + i * 40, y + 70 - k * 12); c.stroke(); }
      /* a thermometer, nearly full */
      c.fillStyle = '#ffffff'; c.fillRect(x + 64, y - 100, 26, 170); ell(c, x + 77, y + 82, 22, 22);
      c.fillStyle = '#e8463a'; c.fillRect(x + 71, y - 80, 12, 160); ell(c, x + 77, y + 82, 16, 16);
    } else if (S.id === 'leaves') {
      c.fillStyle = '#d8e4ec'; c.fillRect(x - WR, y - WR, WR * 2, WR * 2);
      c.strokeStyle = '#6a4a30'; c.lineWidth = 8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 150, y - 60); c.quadraticCurveTo(x - 20, y - 80, x + 140, y - 20); c.stroke(); c.lineCap = 'butt';
      var L = [[-110, -50, '#e0882a'], [-70, -56, '#4a8a3a'], [-30, -60, '#c8582a'], [10, -58, '#e0a030'], [50, -50, '#8a5a2a'], [90, -38, '#e0702a'], [120, -26, '#6a9a3a']];
      for (i = 0; i < L.length; i++) { c.fillStyle = L[i][2]; c.save(); c.translate(x + L[i][0], y + L[i][1] + 22); c.rotate(0.3 * (i % 2 ? 1 : -1)); ell(c, 0, 0, 12, 22); c.restore(); }
      c.fillStyle = '#c8a060'; c.fillRect(x - WR, y + 90, WR * 2, WR);
      c.fillStyle = '#d0702a'; for (i = 0; i < 10; i++) ell(c, x - 120 + i * 26, y + 104 + (i % 3) * 6, 12, 6, i);
    } else if (S.id === 'conkers') {
      c.fillStyle = '#8a9a5a'; c.fillRect(x - WR, y - WR, WR * 2, WR * 2);
      c.fillStyle = '#9aaa6a'; for (i = 0; i < 9; i++) ell(c, x - 130 + i * 34, y - 100 + (i % 3) * 70, 16, 6, i);
      for (i = 0; i < 3; i++) {
        var cx = x - 70 + i * 70, cy = y + (i % 2 ? 40 : -10);
        /* the prickly case, split open, and the shiny conker */
        c.fillStyle = '#a8c050'; ell(c, cx - 22, cy, 28, 32, -0.3); ell(c, cx + 22, cy, 28, 32, 0.3);
        c.strokeStyle = '#7a9030'; c.lineWidth = 2;
        for (var s2 = 0; s2 < 10; s2++) { var sa = s2 * TAU / 10; c.beginPath(); c.moveTo(cx + Math.cos(sa) * 40, cy + Math.sin(sa) * 34); c.lineTo(cx + Math.cos(sa) * 50, cy + Math.sin(sa) * 42); c.stroke(); }
        c.fillStyle = '#f0f0d8'; ell(c, cx, cy, 24, 26);
        c.fillStyle = '#7a3a1a'; ell(c, cx, cy + 2, 21, 22);
        c.fillStyle = '#d8c8a0'; ell(c, cx, cy - 12, 12, 7);
        c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, cx - 7, cy + 4, 4, 8, -0.4);
      }
    } else if (S.id === 'swallows') {
      c.fillStyle = '#c4d8ea'; c.fillRect(x - WR, y - WR, WR * 2, WR * 2);
      c.strokeStyle = '#3a3a3a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - WR, y + 20); c.quadraticCurveTo(x, y + 44, x + WR, y + 20); c.stroke();
      for (i = 0; i < 6; i++) {
        var bx = x - 110 + i * 44, by = y + 20 + Math.sin((i + 0.5) / 6 * Math.PI) * 22;
        c.fillStyle = '#1e2a4a'; ell(c, bx, by - 12, 9, 13); ell(c, bx + 3, by - 26, 7, 7);
        c.fillStyle = '#c8463a'; ell(c, bx + 6, by - 23, 3, 3);
        c.fillStyle = '#f4ece0'; ell(c, bx + 2, by - 8, 5, 8);
        c.fillStyle = '#1e2a4a'; c.beginPath(); c.moveTo(bx - 4, by - 2); c.lineTo(bx - 10, by + 18); c.lineTo(bx - 3, by + 6); c.lineTo(bx + 2, by + 18); c.lineTo(bx + 2, by - 2); c.closePath(); c.fill();
      }
      for (i = 0; i < 3; i++) {
        var sx = x - 60 + i * 60, sy = y - 90 + (i % 2) * 24;
        c.strokeStyle = '#1e2a4a'; c.lineWidth = 4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(sx - 18, sy - 6); c.quadraticCurveTo(sx - 8, sy - 2, sx, sy + 2); c.quadraticCurveTo(sx + 8, sy - 2, sx + 18, sy - 6); c.stroke(); c.lineCap = 'butt';
      }
    } else if (S.id === 'bare') {
      c.fillStyle = '#c8ccd4'; c.fillRect(x - WR, y - WR, WR * 2, WR * 2);
      c.fillStyle = '#9aa08a'; c.fillRect(x - WR, y + 100, WR * 2, WR);
      c.strokeStyle = '#4a3a2a'; c.lineCap = 'round';
      (function br(bx, by, a, len, w, d) {
        var ex = bx + Math.cos(a) * len, ey = by + Math.sin(a) * len;
        c.lineWidth = w; c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.stroke();
        if (d > 0) { br(ex, ey, a - 0.45, len * 0.72, w * 0.66, d - 1); br(ex, ey, a + 0.4, len * 0.7, w * 0.66, d - 1); }
      })(x, y + 120, -Math.PI / 2, 80, 14, 5);
      c.lineCap = 'butt';
    } else if (S.id === 'frost') {
      c.fillStyle = '#dfe8f0'; c.fillRect(x - WR, y - WR, WR * 2, WR * 2);
      c.fillStyle = '#b8c8b0'; c.fillRect(x - WR, y - 40, WR * 2, WR * 2);
      c.strokeStyle = '#eef4f8'; c.lineWidth = 3;
      for (i = 0; i < 40; i++) { var gx = x - 145 + i * 7.4, gy = y - 40 + (i % 4) * 2; c.beginPath(); c.moveTo(gx, gy + 18); c.lineTo(gx + (i % 2 ? 3 : -3), gy); c.stroke(); }
      /* the frozen puddle, with cracks */
      c.fillStyle = '#c8e0f0'; ell(c, x, y + 50, 110, 46);
      c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, x - 30, y + 38, 40, 10, -0.2);
      c.strokeStyle = 'rgba(90,120,150,0.7)'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(x - 60, y + 40); c.lineTo(x - 10, y + 54); c.lineTo(x + 30, y + 44); c.lineTo(x + 70, y + 64); c.moveTo(x - 10, y + 54); c.lineTo(x - 4, y + 84); c.stroke();
      c.fillStyle = '#ffffff'; for (i = 0; i < 18; i++) ell(c, x - 130 + hz(i, 4) * 260, y - 30 + hz(i, 5) * 160, 1.6, 1.6);
    }
  }
  /* each season's weather, drifting across the window */
  function drift(c, id, f, t) {
    var i, k = ease(f / 0.4);
    c.save(); c.globalAlpha = k;
    for (i = 0; i < 16; i++) {
      var px = WX - WR + ((hz(i, 7) * 300 + t * (id === 'autumn' ? 50 : 30) * (0.6 + hz(i, 8))) % 300), py = WY - WR + ((hz(i, 9) * 300 + t * (id === 'winter' ? 40 : 60)) % 300);
      if (id === 'spring') { c.fillStyle = i % 2 ? '#f8c8d8' : '#ffffff'; ell(c, px, py, 5, 3, t + i); }
      else if (id === 'autumn') { c.fillStyle = i % 3 ? '#e0882a' : '#a8582a'; ell(c, px, py, 8, 4, t * 2 + i); }
      else if (id === 'winter') { c.fillStyle = '#ffffff'; ell(c, px, py, 3.5, 3.5); }
      else if (i < 8) { c.fillStyle = 'rgba(255,240,150,0.5)'; ell(c, px, py, 4, 4); }
    }
    c.restore();
  }
  function wheel(c, f, play, S) {
    var i, target = seasonOf(S.season), a0 = -Math.PI / 2, a = play ? a0 + (target.at - a0 + (target.at < a0 ? TAU : 0)) * ease(f / 0.6) : a0;
    for (i = 0; i < SEASONS.length; i++) {
      var Q = SEASONS[i], lit = play && f > 0.6 && Q === target;
      c.fillStyle = lit ? Q.col : 'rgba(255,255,255,0.75)';
      c.beginPath(); c.moveTo(HX, HY); c.arc(HX, HY, HR, Q.at - Math.PI / 4, Q.at + Math.PI / 4); c.closePath(); c.fill();
      c.strokeStyle = '#8a7a5a'; c.lineWidth = 2; c.stroke();
      var lx = HX + Math.cos(Q.at) * HR * 0.56, ly = HY + Math.sin(Q.at) * HR * 0.56;
      c.fillStyle = '#3a3a28'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(Q.name, lx, ly - 9, HR * 0.66);
      c.font = '700 14px Nunito, sans-serif'; c.fillStyle = '#5a5a48'; c.fillText(Q.months, lx, ly + 10, HR * 0.66);
    }
    /* the pointer: a marker going round outside the rim, so it never hides a name */
    c.fillStyle = '#3a3a28'; ell(c, HX, HY, 6, 6);
    c.save(); c.translate(HX + Math.cos(a) * (HR + 4), HY + Math.sin(a) * (HR + 4)); c.rotate(a);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(20, -12); c.lineTo(20, 12); c.closePath(); c.fill();
    c.restore();
    if (!play) { c.fillStyle = '#e09a10'; c.font = '800 30px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', HX, HY - HR - 34); }
  }

  /* ------------------------------------------------------------------ */
  var SS = GG.SeasonSigns = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, seasonsigns: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    SIGNS: SIGNS, SEASONS: SEASONS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 75, 1180, 300, 4, true, 2); },
    labelOf: function () { return ['SEASON', 'season window']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the season window' : 'Tap to look at today\u2019s season window';
    },

    /* ---------- in the world ---------- */
    /* a table with a round window on a stand, half blossom and half snow. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#8a6440'; c.fillRect(-2, -20, 4, 7); ell(c, 0, -32, 14, 14);
        c.fillStyle = '#9cd0ec'; ell(c, 0, -32, 11.5, 11.5);
        c.fillStyle = '#f8c8d8'; ell(c, -5, -35, 3, 3); ell(c, -2, -28, 2.5, 2.5);
        c.fillStyle = '#e0882a'; ell(c, 5, -36, 2.5, 1.6, 0.5);
        c.fillStyle = '#ffffff'; ell(c, 4, -27, 1.5, 1.5); ell(c, 7, -31, 1.2, 1.2);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('ss-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var S = v.run || (v.stage === 'guess' ? this.nextSign() : null), t = -1;
      if (!S && v.last) S = signOf(v.last);
      if (!S) S = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === S.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000;
      c.fillStyle = '#f4ead4'; c.fillRect(0, 0, CW, CH);
      c.save(); c.beginPath(); c.arc(WX, WY, WR, 0, TAU); c.clip();
      scene(c, S, tt);
      if (t >= 0) drift(c, S.season, f, t);
      c.restore();
      c.strokeStyle = '#8a6440'; c.lineWidth = 12; c.beginPath(); c.arc(WX, WY, WR + 2, 0, TAU); c.stroke();
      wheel(c, f, t >= 0, S);
      if (t >= RUN) {
        var ok = G[S.id] === S.season;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(378, 360, 184, 32);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(seasonOf(S.season).name + (ok ? '  \u2713' : '  \u2717'), 470, 376, 176);
      }
      /* the three signs along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === S ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.season; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(SS, {
    key: 'seasonsigns', pre: 'ss', per: PER_DAY, order: order, qs: QS, facts: GG.SEASONSIGNS_FACTS, next: 'nextSign',
    right: function (T) { return T.season; },
    choices: function () { return SEASONS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'The year has four seasons, each about three months long. These signs are for the north of the world, where the seasons come at the times on the wheel. ' : '') +
        'Sign ' + n + ' of 3: ' + T.ask + ' Which season is it?';
    },
    run: 'Watch the season wheel\u2026', more: 'And a question about the seasons:',
    rest: 'Those were today\u2019s three signs. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three signs for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the season window: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(SS, { key: 'seasonsigns', pre: 'ss', hint: 'Near here there is a season window. Spring, summer, autumn or winter?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
