/* Guin's Garden - v1.173: Which kind of storm?

   A little table with a toy storm cloud and its yellow lightning bolt,
   and a snowflake beside it. Each day three cards come up, one at a
   time, out of twelve: a rain shower with a rumble of thunder, flashes in
   a dark cloud, a cloud growing taller and taller, a narrow spinning
   column of air, spinning storms on the plains, about 1,200 a year, a
   storm born over warm sea, a calm eye, winds of 74 miles an hour, a
   white-out, snow lifted off the ground and three hours of blowing snow.
   She says which kind of storm it is: a thunderstorm, a tornado, a
   hurricane or a blizzard. Then the picture comes alive. The pictures are
   gentle: weather seen from far off, from above, on a dial or a clock.
   Every fact was checked (December 2026), in NOAA's National Severe Storms
   Laboratory, Severe Weather 101: a thunderstorm is a rain shower during
   which you hear thunder; since thunder comes from lightning, all
   thunderstorms have lightning; a thunderstorm needs moisture, unstable
   air that keeps rising, and lift; a growing thunderstorm is a cumulus
   cloud that becomes a towering cumulus; there are about 16 million
   thunderstorms around the world each year, and about 100,000 in the
   U.S.; a blizzard is blowing snow and wind that make it very hard to
   see, and heavy snow is not needed - a ground blizzard is when strong
   winds pick up snow that has already fallen; it counts as a blizzard
   with winds over 35 miles an hour and blowing snow cutting how far you
   can see to a quarter of a mile or less, for at least three hours. In
   NOAA's "Tornadoes 101": a tornado is a narrow, violently rotating
   column of air that extends from the base of a thunderstorm to the
   ground; tornadoes come from thunderstorms; about 1,200 tornadoes happen
   in the U.S. each year; Tornado Alley, from eastern South Dakota,
   Nebraska, Kansas and Oklahoma to northern Texas and eastern Colorado,
   has the most in the U.S.; they can happen in any state, on any day, at
   any hour. And in NOAA SciJinks, "How does a hurricane form?":
   hurricanes form near the equator over warm ocean water, at least 80 °F
   (about 27 °C) in the top 50 metres; the name hurricane is used only for
   storms in the Atlantic and the eastern Pacific, and elsewhere the same
   kind of storm is a typhoon or a cyclone; a tropical storm is officially
   a hurricane once its winds reach 74 miles an hour; the eye in the middle
   is calm, about 5 to 30 miles across, with the winds twisting round it.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.storms = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'thunder', 'tornado',
   'hurricane' or 'blizzard'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3045;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'thunder', name: 'Thunderstorm', secret: 'Thunder and lightning', col: '#6a5ac8' },
    { id: 'tornado', name: 'Tornado', secret: 'A spinning column of air', col: '#7a8a6a' },
    { id: 'hurricane', name: 'Hurricane', secret: 'Born over warm sea', col: '#2a8ac8' },
    { id: 'blizzard', name: 'Blizzard', secret: 'Wind and blowing snow', col: '#8aa8c8' }
  ];
  var CARDS = [
    { id: 'rumble', k: 'thunder', name: 'A rumble of thunder', ask: 'A rain shower during which you can hear a rumble of thunder.',
      says: 'Thunderstorm! A thunderstorm is a rain shower during which you hear thunder.' },
    { id: 'flash', k: 'thunder', name: 'A flash in the cloud', ask: 'A dark, rainy cloud with flashes of lightning in it.',
      says: 'Thunderstorm! Thunder comes from lightning, so every thunderstorm has lightning.' },
    { id: 'tower', k: 'thunder', name: 'A towering cloud', ask: 'On a warm, damp day, a puffy cumulus cloud growing taller and taller until rain falls from it.',
      says: 'Thunderstorm! A thunderstorm starts as a cumulus cloud that grows into a towering one, fed by warm, damp air rising.' },
    { id: 'column', k: 'tornado', name: 'A spinning column', ask: 'A narrow column of air spinning very fast, reaching from the bottom of a storm cloud down to the ground.',
      says: 'Tornado! A tornado is a narrow column of spinning air that reaches from the base of a thunderstorm to the ground.' },
    { id: 'plains', k: 'tornado', name: 'On the plains', ask: 'Spinning storms seen most often in the U.S. on the plains between South Dakota and northern Texas.',
      says: 'Tornado! The plains from South Dakota down to northern Texas, called Tornado Alley, have the most tornadoes in the U.S.' },
    { id: 'count', k: 'tornado', name: 'About 1,200 a year', ask: 'Spinning storms that touch down in the U.S. about 1,200 times a year, at any hour of any day.',
      says: 'Tornado! About 1,200 tornadoes happen in the U.S. each year, and they can happen in any state, on any day, at any hour.' },
    { id: 'warm', k: 'hurricane', name: 'Over warm sea', ask: 'A huge spinning storm that forms near the equator over warm ocean water.',
      says: 'Hurricane! Hurricanes form near the equator over ocean water that is 27 \u00b0C (80 \u00b0F) or warmer.' },
    { id: 'eye', k: 'hurricane', name: 'A calm eye', ask: 'A giant storm with a calm, clear middle, and winds twisting round it.',
      says: 'Hurricane! The calm middle of a hurricane is its eye, about 8 to 48 kilometres (5 to 30 miles) across.' },
    { id: 'speed', k: 'hurricane', name: 'Winds of 74 mph', ask: 'A tropical storm whose winds have grown to 74 miles an hour.',
      says: 'Hurricane! Once a tropical storm\u2019s winds reach 74 miles (119 kilometres) an hour, it is officially a hurricane.' },
    { id: 'white', k: 'blizzard', name: 'A white-out', ask: 'Strong wind and blowing snow, making it so hard to see that everything looks white.',
      says: 'Blizzard! A blizzard is strong wind and blowing snow that make it very hard to see.' },
    { id: 'ground', k: 'blizzard', name: 'Snow off the ground', ask: 'Strong winds picking up snow that is already lying on the ground, with no new snow falling.',
      says: 'Blizzard! When the wind picks up snow that has already fallen, it is called a ground blizzard. It needs no new snow at all.' },
    { id: 'hours', k: 'blizzard', name: 'Three hours or more', ask: 'Winds over 35 miles an hour and blowing snow, so you cannot see a quarter of a mile, for three hours or more.',
      says: 'Blizzard! Winds over 35 miles an hour and blowing snow, cutting how far you can see to a quarter of a mile or less, for at least three hours.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'thunder', q: 'Where does thunder come from?',
      opts: ['Lightning', 'Falling hail', 'The wind'], right: 0,
      why: 'Thunder comes from lightning, so every thunderstorm has lightning.' },
    { id: 'spin', q: 'A tornado reaches from the ground up to...',
      opts: ['the base of a thunderstorm', 'the top of a mountain', 'a rainbow'], right: 0,
      why: 'A tornado is a narrow column of spinning air that reaches from the base of a thunderstorm to the ground.' },
    { id: 'warm', q: 'Hurricanes form over...',
      opts: ['warm ocean water', 'cold, snowy mountains', 'dry deserts'], right: 0,
      why: 'Hurricanes form near the equator over warm ocean water.' },
    { id: 'eye', q: 'What is the calm middle of a hurricane called?',
      opts: ['The eye', 'The tail', 'The nose'], right: 0,
      why: 'The calm middle of a hurricane is called the eye, and the winds twist round it.' },
    { id: 'mph', q: 'A tropical storm is officially a hurricane once its winds reach...',
      opts: ['74 miles an hour', '20 miles an hour', '5 miles an hour'], right: 0,
      why: 'Once a tropical storm\u2019s winds reach 74 miles an hour, it is officially a hurricane.' },
    { id: 'need', q: 'Does a blizzard need new snow to be falling?',
      opts: ['No, blowing snow is enough', 'Yes, always', 'Only at night'], right: 0,
      why: 'Strong winds picking up snow that has already fallen make a ground blizzard, with no new snow at all.' },
    { id: 'many', q: 'Which kind of storm happens about 16 million times a year around the world?',
      opts: ['Thunderstorms', 'Hurricanes', 'Blizzards'], right: 0,
      why: 'There are about 16 million thunderstorms around the world each year.' },
    { id: 'names', q: 'The name hurricane is used for storms in the Atlantic and...',
      opts: ['the eastern Pacific', 'the Indian Ocean and the seas round Australia', 'the Arctic Ocean'], right: 0,
      why: 'The name hurricane is used in the Atlantic and the eastern Pacific. Elsewhere the same kind of storm is called a typhoon or a cyclone.' }
  ];
  GG.STORM_FACTS = [
    'A thunderstorm is a rain shower during which you hear thunder. Thunder comes from lightning, so every thunderstorm has lightning.',
    'A thunderstorm needs damp air, air that keeps on rising, and something to lift it. It starts as a cumulus cloud that grows into a towering one.',
    'There are about 16 million thunderstorms around the world each year, and about 100,000 in the U.S.',
    'A tornado is a narrow column of air spinning very fast, reaching from the base of a thunderstorm to the ground.',
    'About 1,200 tornadoes happen in the U.S. each year. They can happen in any state, on any day, at any hour.',
    'Hurricanes form near the equator over warm ocean water. The name hurricane is used in the Atlantic and eastern Pacific, and elsewhere they are called typhoons or cyclones.',
    'A tropical storm becomes a hurricane once its winds reach 74 miles (119 kilometres) an hour.',
    'The eye in the middle of a hurricane is calm, about 8 to 48 kilometres (5 to 30 miles) across.',
    'A blizzard is strong wind and blowing snow that make it very hard to see, for at least three hours. It needs no new snow: wind picking up fallen snow makes a ground blizzard.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('storms-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function cloud(c, x, y, s, col) {
    c.fillStyle = col;
    oval(c, x, y, 40 * s, 15 * s); oval(c, x - 22 * s, y - 7 * s, 20 * s, 16 * s); oval(c, x + 4 * s, y - 16 * s, 24 * s, 20 * s); oval(c, x + 26 * s, y - 5 * s, 18 * s, 13 * s);
  }
  /* a yellow lightning bolt, top at (x,y) */
  function bolt(c, x, y, s, col) {
    c.fillStyle = col || '#f8d840';
    poly(c, [x, y, x + 10 * s, y, x + 4 * s, y + 16 * s, x + 12 * s, y + 16 * s, x - 4 * s, y + 40 * s, x + 1 * s, y + 22 * s, x - 7 * s, y + 22 * s]);
  }
  /* rain from y0 to y1 across x0..x1; moves when t is running */
  function rain(c, x0, x1, y0, y1, t, a) {
    nib(c, 'rgba(200,220,255,' + a + ')', 1.6);
    var H = y1 - y0, i;
    c.beginPath();
    for (i = 0; i < 26; i++) {
      var x = x0 + ((i * 37) % (x1 - x0)), y = y0 + ((i * 53 + t * 260) % H);
      c.moveTo(x, y); c.lineTo(x - 3, Math.min(y1, y + 12));
    }
    c.stroke();
  }
  /* a narrow funnel of spinning air from (x,y0) down to y1 */
  function funnel(c, x, y0, y1, w, t, col) {
    var H = y1 - y0, i, sway = function (u) { return Math.sin(u * 3 + t * 1.5) * 6 * u; };
    c.fillStyle = col;
    c.beginPath();
    for (i = 0; i <= 10; i++) { var u = i / 10; c.lineTo(x - w * (1 - 0.82 * u) + sway(u), y0 + H * u); }
    for (i = 10; i >= 0; i--) { u = i / 10; c.lineTo(x + w * (1 - 0.82 * u) + sway(u), y0 + H * u); }
    c.closePath(); c.fill();
    nib(c, 'rgba(255,255,255,0.35)', 1.5);
    c.beginPath();
    for (i = 0; i < 6; i++) {
      var v = ((i / 6) + t * 0.8) % 1, yy = y0 + H * v, ww = w * (1 - 0.82 * v);
      c.moveTo(x - ww + sway(v), yy); c.quadraticCurveTo(x + sway(v), yy + 4, x + ww + sway(v), yy - 2);
    }
    c.stroke();
  }
  /* a six-armed snowflake */
  function flake(c, x, y, r, col) {
    nib(c, col, Math.max(1.4, r / 6));
    c.beginPath();
    for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    c.stroke();
  }
  /* a spiral of cloud arms round (x,y), turned by rot */
  function spiral(c, x, y, R, rot, eye) {
    var j, i;
    c.fillStyle = 'rgba(255,255,255,0.35)'; circ(c, x, y, R * 0.82);
    for (j = 0; j < 4; j++) {
      for (var pass = 0; pass < 2; pass++) {
        nib(c, pass ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)', pass ? R * 0.08 : R * 0.2);
        c.beginPath();
        for (i = 0; i <= 16; i++) {
          var s = i / 16, a = rot + j * TAU / 4 + s * 3.6, r = eye + s * (R - eye);
          var px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
          if (i) c.lineTo(px, py); else c.moveTo(px, py);
        }
        c.stroke();
      }
    }
    c.fillStyle = 'rgba(255,255,255,0.75)'; circ(c, x, y, eye * 1.9);
  }
  /* streaks of blowing snow moving right */
  function blowing(c, y0, y1, t, n, a) {
    nib(c, 'rgba(255,255,255,' + a + ')', 2.2);
    c.beginPath();
    for (var i = 0; i < n; i++) {
      var x = 10 + ((i * 71 + t * 420) % 420) - 10, y = y0 + ((i * 29) % (y1 - y0)) + Math.sin(t * 3 + i) * 3;
      c.moveTo(x, y); c.lineTo(x + 18, y + 2);
    }
    c.stroke();
  }
  function tree(c, x, y, s) {
    rect(c, '#6a4a2a', x - 3 * s, y - 10 * s, 6 * s, 10 * s);
    c.fillStyle = '#2a6a4a'; poly(c, [x - 22 * s, y - 10 * s, x + 22 * s, y - 10 * s, x, y - 60 * s]);
    c.fillStyle = '#ffffff'; poly(c, [x - 10 * s, y - 38 * s, x + 10 * s, y - 38 * s, x, y - 60 * s]);
  }
  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y, play = e > 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'rumble':
        rect(c, '#8a96a8', 10, 40, 400, 250); rect(c, '#5a7a4a', 10, 290, 400, 46);
        cloud(c, 210, 112, 2.6, '#5a6070');
        rain(c, 110, 320, 140, 290, t, 0.8);
        if (play) {
          for (i = 0; i < 3; i++) {
            u = (t * 0.7 + i / 3) % 1;
            nib(c, 'rgba(255,240,200,' + (0.8 * (1 - u) * e).toFixed(3) + ')', 3);
            c.beginPath(); c.arc(210, 112, 60 + u * 130, -0.5, 0.5); c.stroke();
            c.beginPath(); c.arc(210, 112, 60 + u * 130, Math.PI - 0.5, Math.PI + 0.5); c.stroke();
          }
          c.fillStyle = 'rgba(255,240,200,' + (0.9 * e).toFixed(3) + ')'; cfont(c, '800 24px Nunito, sans-serif');
          c.fillText('rumble\u2026', 210 + Math.sin(t * 30) * 1.5, 220);
        }
        break;
      case 'flash':
        u = play ? ((t * 1.3) % 1 < 0.3 ? 1 - ((t * 1.3) % 1) / 0.6 : 0) : 0;
        rect(c, '#1e2448', 10, 40, 400, 250); rect(c, '#24342a', 10, 290, 400, 46);
        cloud(c, 210, 120, 2.6, 'rgb(' + Math.round(70 + 150 * u) + ',' + Math.round(76 + 150 * u) + ',' + Math.round(96 + 140 * u) + ')');
        rain(c, 110, 320, 150, 290, t, 0.6);
        if (u > 0.3) { c.save(); c.globalAlpha = u; bolt(c, 220, 140, 2.2); c.restore(); }
        if (!play) bolt(c, 220, 140, 1.2, 'rgba(248,216,64,0.5)');
        break;
      case 'tower':
        u = play ? clamp((t - 0.2) / 2.4, 0, 1) : 0.15;
        rect(c, '#a8d4f0', 10, 40, 400, 250); rect(c, '#6aa84a', 10, 290, 400, 46);
        c.fillStyle = '#f8d040'; circ(c, 360, 80, 20);
        for (i = 0; i < 5; i++) {
          var hh = 0.25 + 0.75 * u, yy = 210 - i * 26 * hh * 1.4, s = (1 - i * 0.12) * (1.4 + 0.6 * u);
          cloud(c, 190 + (i % 2) * 8, yy, s, i ? '#ffffff' : (u > 0.75 ? '#8a90a0' : '#f0f4f8'));
        }
        if (play) {
          nib(c, 'rgba(240,140,80,0.8)', 3);
          for (i = 0; i < 3; i++) { y = 286 - ((t * 40 + i * 20) % 60); x = 150 + i * 40; sline(c, x, y, x, y - 20); c.fillStyle = 'rgba(240,140,80,0.8)'; poly(c, [x - 6, y - 16, x, y - 26, x + 6, y - 16]); }
          if (u > 0.75) rain(c, 150, 240, 228, 290, t, ((u - 0.75) * 3.2).toFixed(3));
        }
        break;
      case 'column':
        u = play ? clamp(0.35 + e * 0.65, 0, 1) : 0.35;
        rect(c, '#9aa8b8', 10, 40, 400, 230); rect(c, '#d0b468', 10, 270, 400, 66);
        nib(c, '#b89a50', 1.5); for (i = 0; i < 8; i++) sline(c, 10, 284 + i * 7, 410, 284 + i * 7);
        c.fillStyle = '#5a6272'; rect(c, '#5a6272', 10, 40, 400, 74); for (i = 0; i < 9; i++) circ(c, 20 + i * 50, 112, 26);
        funnel(c, 240, 124, 124 + 148 * u, 26, t, 'rgba(110,118,130,0.92)');
        if (u > 0.95) { c.fillStyle = 'rgba(190,160,110,0.6)'; oval(c, 240 + Math.sin(3 + t * 1.5) * 6, 268, 26 + Math.sin(t * 8) * 3, 8); }
        break;
      case 'plains':
        rect(c, '#bfe0f4', 10, 40, 400, 200); rect(c, '#d8bc70', 10, 240, 400, 96);
        nib(c, '#c0a050', 1.5); for (i = 0; i < 10; i++) sline(c, 10, 250 + i * 9, 410, 250 + i * 9);
        c.fillStyle = '#2a4a6a'; cfont(c, '800 15px Nunito, sans-serif');
        c.fillText('the plains, from South Dakota to northern Texas', 210, 318, 380);
        var n = play ? Math.min(5, Math.floor(e * 5.99)) : 1;
        for (i = 0; i < n; i++) {
          x = 60 + i * 72; y = 140 + (i % 2) * 22;
          cloud(c, x, y, 0.9, '#7a8292');
          funnel(c, x + 2, y + 10, 238, 7, t + i, 'rgba(120,126,138,0.85)');
        }
        break;
      case 'count':
        rect(c, '#dfe8f0', 10, 40, 400, 296);
        u = play ? e : 0;
        n = Math.round(1200 * u);
        c.fillStyle = '#2a3a5a'; cfont(c, '800 44px Nunito, sans-serif');
        c.fillText(n >= 1000 ? Math.floor(n / 1000) + ',' + ('00' + (n % 1000)).slice(-3) : String(n), 210, 92);
        cfont(c, '800 15px Nunito, sans-serif'); c.fillText('a year in the U.S., about', 210, 126);
        for (i = 0; i < 12; i++) {
          x = 70 + (i % 6) * 56; y = 170 + Math.floor(i / 6) * 80;
          var on = i < Math.round(12 * u);
          cloud(c, x, y, 0.7, on ? '#6a7282' : 'rgba(106,114,130,0.2)');
          if (on) funnel(c, x + 2, y + 8, y + 58, 6, t + i, 'rgba(110,118,130,0.85)');
        }
        c.fillStyle = '#5a6a8a'; cfont(c, '700 15px Nunito, sans-serif'); c.fillText('each one here stands for 100', 210, 326);
        break;
      case 'warm':
        u = play ? clamp((t - 0.2) / 2.4, 0, 1) : 0.1;
        rect(c, '#2a7ab0', 10, 40, 400, 296);
        rect(c, '#48b4b0', 10, 150, 400, 80);
        nib(c, 'rgba(255,255,255,0.7)', 2); c.setLineDash([8, 8]); sline(c, 10, 190, 410, 190); c.setLineDash([]);
        c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('equator', 50, 180);
        spiral(c, 190, 150, 24 + 76 * u, t * 0.8, 6 + 6 * u);
        /* a thermometer in the warm water */
        rect(c, '#f4f4f4', 340, 150, 16, 120); c.fillStyle = '#f4f4f4'; circ(c, 348, 276, 14);
        rect(c, '#e8503a', 344, 230 - 70 * (play ? e : 0.5), 8, 46 + 70 * (play ? e : 0.5)); c.fillStyle = '#e8503a'; circ(c, 348, 276, 10);
        c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('27 \u00b0C or more', 348, 132);
        break;
      case 'eye':
        rect(c, '#1a4a7a', 10, 40, 400, 296);
        c.fillStyle = '#4a8a4a'; oval(c, 60, 300, 70, 40, 0.3);
        spiral(c, 210, 186, 130, play ? t * 0.7 : 0, 16);
        c.fillStyle = '#1a4a7a'; circ(c, 210, 186, 12);
        if (play) {
          nib(c, 'rgba(255,214,90,' + e.toFixed(3) + ')', 3); c.beginPath(); c.arc(210, 186, 20, 0, TAU); c.stroke();
          sline(c, 228, 168, 300, 92);
          c.fillStyle = 'rgba(255,240,180,' + e.toFixed(3) + ')'; cfont(c, '800 18px Nunito, sans-serif'); c.fillText('the calm eye', 330, 80);
        }
        break;
      case 'speed':
        rect(c, '#8a9ab8', 10, 40, 400, 296);
        var v = play ? 20 + 60 * clamp((t - 0.2) / 2.4, 0, 1) : 40, X = 210, Y = 270, R = 130;
        spiral(c, 60, 90, 36, t * (0.4 + v / 40), 5);
        c.fillStyle = '#f4f6fa'; c.beginPath(); c.arc(X, Y, R, Math.PI, TAU); c.closePath(); c.fill();
        for (i = 0; i <= 10; i++) {
          var a = Math.PI + Math.PI * i / 10;
          nib(c, '#3a4a6a', 3); sline(c, X + Math.cos(a) * (R - 16), Y + Math.sin(a) * (R - 16), X + Math.cos(a) * (R - 4), Y + Math.sin(a) * (R - 4));
          c.fillStyle = '#3a4a6a'; cfont(c, '700 15px Nunito, sans-serif'); c.fillText(String(i * 10), X + Math.cos(a) * (R - 30), Y + Math.sin(a) * (R - 30));
        }
        a = Math.PI + Math.PI * 0.74;
        nib(c, '#e8503a', 5); sline(c, X + Math.cos(a) * (R - 22), Y + Math.sin(a) * (R - 22), X + Math.cos(a) * (R - 2), Y + Math.sin(a) * (R - 2));
        a = Math.PI + Math.PI * v / 100;
        nib(c, '#2a2a3a', 5); sline(c, X, Y, X + Math.cos(a) * (R - 28), Y + Math.sin(a) * (R - 28)); c.fillStyle = '#2a2a3a'; circ(c, X, Y, 8);
        c.fillStyle = '#2a2a3a'; cfont(c, '800 18px Nunito, sans-serif'); c.fillText(Math.round(v) + ' mph', X, Y + 30);
        if (v >= 74) { c.fillStyle = '#e8503a'; cfont(c, '800 18px Nunito, sans-serif'); c.fillText('a hurricane now', X, 112); }
        break;
      case 'white':
        rect(c, '#c8d4e0', 10, 40, 400, 220); rect(c, '#f4f8fc', 10, 260, 400, 76);
        tree(c, 110, 270, 1.4); tree(c, 300, 266, 1.1);
        nib(c, '#8a6a4a', 4); for (i = 0; i < 6; i++) sline(c, 170 + i * 20, 290, 170 + i * 20, 262); sline(c, 166, 272, 274, 272);
        u = play ? e : 0.15;
        blowing(c, 50, 330, t, 60, (0.6 + 0.3 * u).toFixed(3));
        c.fillStyle = 'rgba(244,248,252,' + (0.72 * u).toFixed(3) + ')'; c.fillRect(10, 40, 400, 296);
        if (play) blowing(c, 50, 330, t + 0.5, 40, 0.9);
        break;
      case 'ground':
        rect(c, '#8cc8f0', 10, 40, 400, 200); c.fillStyle = '#f8d040'; circ(c, 340, 86, 22);
        c.fillStyle = '#f4f8fc'; pen(c, 10, 240); for (i = 0; i <= 8; i++) c.quadraticCurveTo(30 + i * 50, 226 + (i % 2) * 8, 60 + i * 50, 240); c.lineTo(410, 336); c.lineTo(10, 336); shut(c);
        if (play) {
          for (i = 0; i < 40; i++) {
            u = (t * 0.9 + i / 40) % 1; x = 10 + u * 400; y = 238 - Math.sin(u * Math.PI) * (12 + (i % 5) * 6) - (i % 3) * 3;
            c.fillStyle = 'rgba(255,255,255,' + (0.9 * e).toFixed(3) + ')'; circ(c, x, y, 2 + (i % 3));
          }
          nib(c, 'rgba(90,130,190,0.8)', 3);
          for (i = 0; i < 2; i++) { x = 60 + ((t * 120 + i * 200) % 300); y = 160 + i * 30; sline(c, x, y, x + 50, y); poly(c, [x + 50, y - 6, x + 60, y, x + 50, y + 6]); }
        }
        break;
      default:
        rect(c, '#d8e0e8', 10, 40, 400, 296);
        blowing(c, 50, 330, play ? t : 0, 50, 0.85);
        /* a clock, three hours shaded */
        x = 130; y = 186;
        c.fillStyle = '#ffffff'; circ(c, x, y, 74);
        nib(c, '#3a4a6a', 4); c.beginPath(); c.arc(x, y, 74, 0, TAU); c.stroke();
        u = play ? clamp((t - 0.2) / 2.2, 0, 1) : 0;
        if (u > 0) { c.fillStyle = 'rgba(90,140,220,0.45)'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 68, -Math.PI / 2, -Math.PI / 2 + Math.PI / 2 * u); c.closePath(); c.fill(); }
        for (i = 0; i < 12; i++) { var aa = i * TAU / 12; nib(c, '#3a4a6a', 3); sline(c, x + Math.cos(aa) * 60, y + Math.sin(aa) * 60, x + Math.cos(aa) * 68, y + Math.sin(aa) * 68); }
        aa = -Math.PI / 2 + Math.PI / 2 * u;
        nib(c, '#2a2a3a', 4); sline(c, x, y, x + Math.cos(aa) * 52, y + Math.sin(aa) * 52); sline(c, x, y, x, y - 36);
        c.fillStyle = '#2a3a5a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('at least 3 hours', x, y + 98);
        /* a windsock blown straight out */
        nib(c, '#5a5a62', 4); sline(c, 236, 300, 236, 120);
        var fl = play ? 0.9 + 0.1 * Math.sin(t * 12) : 0.5;
        for (i = 0; i < 4; i++) rect(c, i % 2 ? '#ffffff' : '#e8603a', 238 + i * 20 * fl, 124 + i * 2, 20 * fl + 1, 26 - i * 4);
        c.fillStyle = '#2a3a5a'; c.fillText('winds over 35 mph', 330, 200);
        c.fillText('see a quarter of', 330, 240); c.fillText('a mile or less', 330, 260);
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#3a4a6a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#a8b8d0', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    picture(c, C, play ? t : 0, play ? clamp((t - 0.3) / 0.6, 0, 1) : 0);
    c.restore();
  }

  /* the key at the side: the four kinds, each with its little sign, the one it is lit up */
  function sign(c, id, x, y) {
    if (id === 'thunder') { cloud(c, x, y - 2, 0.42, '#6a7080'); bolt(c, x + 2, y + 2, 0.4); }
    else if (id === 'tornado') { funnel(c, x, y - 12, y + 12, 9, 0, '#7a8292'); }
    else if (id === 'hurricane') { nib(c, '#2a8ac8', 2.5); c.beginPath(); for (var i = 0; i <= 16; i++) { var a = i * 0.7, r = 2 + i * 0.75; if (i) c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); else c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.stroke(); }
    else flake(c, x, y, 11, '#5a8ac8');
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a3a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which storm?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 140 + i * 48, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 22, 156, 44);
      sign(c, K.id, 452, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.name, 526, y + 1, 110);
    }
    c.fillStyle = '#2a2a3a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var SW = GG.Storms = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, storms: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 100, -1180, 300, 5, true, 2); },
    labelOf: function () { return ['STORM', 'storm table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which kind of storm' : 'Tap to look at today\u2019s storm cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a toy storm cloud, its lightning bolt, and a snowflake. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        GG.dr.nib(c, '#6a5a4a', 1.6); GG.dr.sline(c, -6, -14, -6, -24);
        cloud(c, -6, -28, 0.36, '#6a7080'); bolt(c, -4, -27, 0.36);
        flake(c, 10, -24, 6, '#8ab8e8');
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('sw-stage');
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
  GG.pickTable(SW, {
    key: 'storms', pre: 'sw', per: PER_DAY, order: order, qs: QS, facts: GG.STORM_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Four big kinds of storm: thunderstorms, tornadoes, hurricanes and blizzards. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of storm is it?';
    },
    run: 'Watch the storm\u2026', more: 'And a question about storms:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the storm table: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(SW, { key: 'storms', pre: 'sw', hint: 'Near here there is a little table with a toy storm cloud and a snowflake. Which kind of storm is on each card?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
