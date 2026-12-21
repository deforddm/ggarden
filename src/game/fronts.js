/* Guin's Garden - v1.179: Which kind of weather front?

   A little table with a model weather map: a board with a blue line of
   triangles and a red line of half circles across it. Each day three cards
   come up, one at a time, out of twelve: cold air pushing in, a blue line
   with triangles, storms and then clear skies, warm air moving in, a red
   line with half circles, clouds lowering before rain, a front that has
   stopped, a red and blue line, rain that stays put, a cold front catching
   up, a purple line, and a storm grown to its mature stage. She says which
   kind of front it is: a cold front, a warm front, a stationary front or
   an occluded front. Then the picture comes alive.
   Every fact was checked (December 2026), in NOAA's JetStream page "How to
   read surface weather maps" and NOAA NESDIS's "How to read a weather
   map": a cold front is the leading edge of a cold air mass pushing out a
   warmer one, drawn as a blue line with triangles pointing the way it
   moves; a line of thunderstorms often sweeps across just ahead of it, and
   after it passes the wind shifts, it turns colder and the skies clear; a
   warm front is the leading edge of a warm air mass replacing a colder
   one, drawn as a red line with half-moons pointing the way it moves; as
   it comes, the clouds lower and thicken, bringing several hours of light
   to moderate rain; a stationary front is one that is not moving, drawn
   as an alternating red and blue line, with triangles on the blue parts
   and half-moons on the other side on the red parts, and it can bring long
   periods of rain that stay in one place; cold fronts typically move
   faster than warm fronts and can catch up with them, making an occluded
   front, drawn as a purple line with triangles and half-moons on the side
   it moves towards; occluded fronts are usually a sign that the weather
   system has reached its mature stage; on weather maps high pressure is a
   blue H and low pressure a red L, and air generally flows from high
   pressure towards low pressure.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.fronts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'cold', 'warm', 'still'
   or 'occl'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3225;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var BLUE = '#2f6ad0', RED = '#d83a2a', PURPLE = '#8a3ab0', MAP = '#eef2e4', LAND = '#d8e4c4', SEA = '#bcd8ee', SKY = '#bfe3f6';
  var KINDS = [
    { id: 'cold', name: 'Cold front', short: 'Cold', secret: 'Cold air pushes in' },
    { id: 'warm', name: 'Warm front', short: 'Warm', secret: 'Warm air moves in' },
    { id: 'still', name: 'Stationary front', short: 'Stationary', secret: 'It is not moving' },
    { id: 'occl', name: 'Occluded front', short: 'Occluded', secret: 'Cold catches up with warm' }
  ];
  var CARDS = [
    { id: 'push', k: 'cold', name: 'Cold air pushes in', ask: 'The edge of a mass of cold air, pushing in and taking the place of warmer air.',
      says: 'Cold front! A cold front is the leading edge of cold air pushing out warmer air.' },
    { id: 'tri', k: 'cold', name: 'Blue triangles', ask: 'On a weather map it is a blue line with triangles pointing the way it moves.',
      says: 'Cold front! Weather maps show a cold front as a blue line with triangles pointing the way it moves.' },
    { id: 'storm', k: 'cold', name: 'Storms, then clear', ask: 'A line of thunderstorms sweeps across. Then the wind changes, it turns colder and the sky clears.',
      says: 'Cold front! Thunderstorms often sweep across just ahead of a cold front. After it passes, it turns colder and the skies clear.' },
    { id: 'move', k: 'warm', name: 'Warm air moves in', ask: 'The edge of a mass of warm air, moving in and taking the place of colder air.',
      says: 'Warm front! A warm front is the leading edge of warm air replacing colder air.' },
    { id: 'half', k: 'warm', name: 'Red half circles', ask: 'On a weather map it is a red line with half circles pointing the way it moves.',
      says: 'Warm front! Weather maps show a warm front as a red line with half circles pointing the way it moves.' },
    { id: 'lower', k: 'warm', name: 'Clouds come lower', ask: 'The clouds get lower and thicker, and then hours of light to moderate rain fall.',
      says: 'Warm front! Clouds lower and thicken as a warm front comes, bringing several hours of light to moderate rain.' },
    { id: 'stop', k: 'still', name: 'Not moving', ask: 'A front between cold air and warm air that has stopped moving.',
      says: 'Stationary front! A stationary front is one that is not moving.' },
    { id: 'redblue', k: 'still', name: 'Red and blue', ask: 'On a weather map it is a line that goes red, blue, red, blue, with triangles on one side and half circles on the other.',
      says: 'Stationary front! Weather maps show a stationary front as a red and blue line, with triangles on one side and half circles on the other.' },
    { id: 'stay', k: 'still', name: 'Rain that stays', ask: 'Rain that goes on for a long time in the same place, because the front is not moving away.',
      says: 'Stationary front! A stationary front can bring long spells of rain that stay in one place.' },
    { id: 'catch', k: 'occl', name: 'Catching up', ask: 'A fast cold front catches up with a slower warm front ahead of it.',
      says: 'Occluded front! Cold fronts usually move faster than warm fronts, and an occluded front forms when one catches up.' },
    { id: 'purple', k: 'occl', name: 'A purple line', ask: 'On a weather map it is a purple line with triangles and half circles, all on the side it is moving towards.',
      says: 'Occluded front! Weather maps show an occluded front as a purple line with triangles and half circles on the side it moves towards.' },
    { id: 'mature', k: 'occl', name: 'A grown-up storm', ask: 'A sign that the big storm system it belongs to has grown to its mature stage.',
      says: 'Occluded front! An occluded front is usually a sign that its weather system has reached its mature stage.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'colour', q: 'Which colour is a cold front on a weather map?',
      opts: ['Blue', 'Red', 'Purple'], right: 0,
      why: 'Weather maps show a cold front as a blue line with triangles.' },
    { id: 'shape', q: 'What shapes are drawn along a warm front?',
      opts: ['Half circles', 'Triangles', 'Squares'], right: 0,
      why: 'Weather maps show a warm front as a red line with half circles pointing the way it moves.' },
    { id: 'occl', q: 'An occluded front forms when...',
      opts: ['a cold front catches up with a warm front', 'the Sun sets', 'the wind stops'], right: 0,
      why: 'Cold fronts usually move faster than warm fronts, and an occluded front forms when one catches up.' },
    { id: 'still', q: 'A stationary front is one that is...',
      opts: ['not moving', 'spinning', 'moving very fast'], right: 0,
      why: 'A stationary front is one that is not moving.' },
    { id: 'purple', q: 'Which front is drawn as a purple line?',
      opts: ['Occluded front', 'Cold front', 'Stationary front'], right: 0,
      why: 'Weather maps show an occluded front as a purple line with triangles and half circles.' },
    { id: 'lower', q: 'As a warm front comes, the clouds...',
      opts: ['lower and thicken', 'vanish', 'turn green'], right: 0,
      why: 'Clouds lower and thicken as a warm front comes, bringing several hours of light to moderate rain.' },
    { id: 'storm', q: 'What often sweeps across just ahead of a cold front?',
      opts: ['Thunderstorms', 'A rainbow and a heatwave', 'Fog'], right: 0,
      why: 'A line of thunderstorms often sweeps across just ahead of a cold front.' },
    { id: 'faster', q: 'Which usually moves faster?',
      opts: ['A cold front', 'A warm front', 'They are the same'], right: 0,
      why: 'Cold fronts usually move faster than warm fronts, so they can catch up with them.' }
  ];
  GG.FRONT_FACTS = [
    'A front is the edge of a mass of air pushing against another. Cold, warm, stationary and occluded fronts are four kinds.',
    'A cold front is the leading edge of cold air pushing out warmer air. Weather maps show it as a blue line with triangles pointing the way it moves.',
    'Thunderstorms often sweep across just ahead of a cold front. After it passes, the wind changes, it turns colder and the skies clear.',
    'A warm front is the leading edge of warm air replacing colder air. Weather maps show it as a red line with half circles pointing the way it moves.',
    'As a warm front comes, the clouds lower and thicken, bringing several hours of light to moderate rain.',
    'A stationary front is one that is not moving. It is drawn as a red and blue line, and can bring long spells of rain that stay in one place.',
    'Cold fronts usually move faster than warm fronts. When one catches up, it makes an occluded front, drawn as a purple line.',
    'An occluded front is usually a sign that its weather system has reached its mature stage.',
    'On weather maps, high pressure is a blue H and low pressure a red L. Air usually flows from high pressure towards low pressure.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('fronts', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8, x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10, x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10]);
  }
  /* a front along a path of points; kind 'cold', 'warm', 'still' or 'occl';
     side 1 or -1 says which side the symbols go (the way it moves) */
  function front(c, P, kind, side, s) {
    var i, L = [0], tot = 0, n = P.length / 2;
    s = s || 1;
    for (i = 1; i < n; i++) { tot += Math.hypot(P[i * 2] - P[i * 2 - 2], P[i * 2 + 1] - P[i * 2 - 1]); L.push(tot); }
    function at(d) {
      for (var k = 1; k < n; k++) if (L[k] >= d || k === n - 1) {
        var f = (d - L[k - 1]) / Math.max(0.001, L[k] - L[k - 1]), x0 = P[k * 2 - 2], y0 = P[k * 2 - 1], x1 = P[k * 2], y1 = P[k * 2 + 1];
        var len = Math.hypot(x1 - x0, y1 - y0) || 1;
        return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, (x1 - x0) / len, (y1 - y0) / len];
      }
      return [P[0], P[1], 1, 0];
    }
    var SP = 36 * s, seg = 0, d;
    for (d = 0; d < tot; d += SP) {
      var a = at(d), b = at(Math.min(tot, d + SP)), stillRed = kind === 'still' && seg % 2 === 1;
      var col = kind === 'cold' ? BLUE : kind === 'warm' ? RED : kind === 'occl' ? PURPLE : (stillRed ? RED : BLUE);
      nib(c, col, 4 * s); sline(c, a[0], a[1], b[0], b[1]);
      var m = at(d + SP / 2), nx = -m[3] * side, ny = m[2] * side, r = 9 * s;
      var tri = kind === 'cold' || (kind === 'still' && !stillRed) || (kind === 'occl' && seg % 2 === 0);
      var sd = kind === 'still' && stillRed ? -1 : 1;
      c.fillStyle = col;
      if (tri) poly(c, [m[0] - m[2] * r, m[1] - m[3] * r, m[0] + m[2] * r, m[1] + m[3] * r, m[0] + nx * sd * r * 1.3, m[1] + ny * sd * r * 1.3]);
      else { var ang = Math.atan2(ny * sd, nx * sd); c.beginPath(); c.arc(m[0], m[1], r, ang - Math.PI / 2, ang + Math.PI / 2); c.closePath(); c.fill(); }
      seg++;
    }
  }
  function mapBg(c) {
    rect(c, SEA, 10, 40, 400, 296);
    c.fillStyle = LAND; poly(c, [40, 40, 410, 40, 410, 300, 330, 336, 120, 336, 60, 290, 30, 200, 50, 120]);
    nib(c, 'rgba(120,140,110,0.5)', 1.5); for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(60 + i * 90, 40); c.quadraticCurveTo(100 + i * 90, 190, 70 + i * 90, 336); c.stroke(); }
  }
  function cloud(c, x, y, s, col) {
    c.fillStyle = col || '#ffffff';
    oval(c, x, y, 34 * s, 14 * s); circ(c, x - 14 * s, y - 8 * s, 14 * s); circ(c, x + 10 * s, y - 12 * s, 17 * s);
  }
  function rain(c, x0, x1, y0, y1, t, a) {
    nib(c, 'rgba(70,120,200,' + (a == null ? 0.8 : a) + ')', 2);
    for (var i = 0; i < 16; i++) { var x = x0 + (i * 37) % Math.max(10, x1 - x0), y = y0 + ((i * 29 + t * 160) % Math.max(10, y1 - y0)); sline(c, x, y, x - 2, y + 10); }
  }
  function letter(c, ch, x, y, col) { c.fillStyle = col; cfont(c, '800 30px Nunito, sans-serif'); c.fillText(ch, x, y); }

  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y, play = e > 0, tt = play ? t : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'push':
        rect(c, 'rgba(250,200,150,1)', 10, 40, 400, 296); rect(c, '#8aa86a', 10, 316, 400, 20);
        u = play ? ease(clamp((t - 0.2) / 2.2, 0, 1)) : 0;
        x = 120 + 150 * u;
        c.fillStyle = 'rgba(110,160,230,0.95)'; c.beginPath(); c.moveTo(10, 316); c.lineTo(10, 150); c.quadraticCurveTo(x - 40, 160, x, 316); c.closePath(); c.fill();
        cloud(c, x - 10, 110, 1.1, '#e8eef6'); cloud(c, x + 10, 80, 0.8, '#f4f6fa');
        if (play) for (i = 0; i < 3; i++) { y = 200 + i * 34; arrow(c, 30 + ((t * 40 + i * 30) % 60), y, 70 + ((t * 40 + i * 30) % 60), y, 'rgba(255,255,255,' + (0.9 * e).toFixed(3) + ')', 3); arrow(c, x + 30, 290 - i * 30, x + 50, 250 - i * 30, 'rgba(200,90,40,' + (0.9 * e).toFixed(3) + ')', 3); }
        c.fillStyle = '#ffffff'; cfont(c, '800 17px Nunito, sans-serif'); c.fillText('cold air', 64, 140); c.fillStyle = '#8a3a10'; c.fillText('warm air', 340, 80);
        break;
      case 'tri':
        mapBg(c);
        u = play ? t * 14 : 0;
        front(c, [90 + u, 50, 150 + u, 140, 170 + u, 230, 150 + u, 330], 'cold', -1);
        letter(c, 'L', 250, 120, RED);
        if (play) arrow(c, 210 + u, 230, 250 + u, 230, 'rgba(47,106,208,' + (0.8 * e).toFixed(3) + ')', 3);
        break;
      case 'storm':
        rect(c, SKY, 10, 40, 400, 296); rect(c, '#8aa86a', 10, 300, 400, 36);
        u = play ? clamp((t - 0.2) / 2.6, 0, 1) : 0;
        x = 120 + 220 * u;
        c.fillStyle = '#d8e8f4'; c.fillRect(10, 40, Math.max(0, x - 70), 260);
        cloud(c, x, 110, 1.8, '#5a6272'); cloud(c, x + 30, 90, 1.3, '#6a7282');
        rain(c, x - 50, x + 50, 140, 300, tt);
        if (play && Math.floor(t * 4) % 3 === 0) { nib(c, '#ffe04a', 4); c.beginPath(); c.moveTo(x, 140); c.lineTo(x - 12, 190); c.lineTo(x + 4, 190); c.lineTo(x - 10, 250); c.stroke(); }
        if (play) { c.fillStyle = 'rgba(40,70,120,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('colder and clear', 90, 80); }
        break;
      case 'move':
        rect(c, 'rgba(180,215,245,1)', 10, 40, 400, 296); rect(c, '#8aa86a', 10, 316, 400, 20);
        u = play ? ease(clamp((t - 0.2) / 2.2, 0, 1)) : 0;
        x = 80 + 140 * u;
        c.fillStyle = 'rgba(245,170,110,0.92)'; c.beginPath(); c.moveTo(10, 316); c.lineTo(x, 316); c.lineTo(x + 330, 60); c.lineTo(10, 60); c.closePath(); c.fill();
        for (i = 0; i < 4; i++) { c.fillStyle = 'rgba(240,244,250,0.9)'; oval(c, x + 70 + i * 70, 260 - i * 56, 46, 10); }
        if (play) for (i = 0; i < 3; i++) arrow(c, 40 + i * 50, 290 - i * 60, 80 + i * 50, 270 - i * 60, 'rgba(200,80,30,' + (0.9 * e).toFixed(3) + ')', 3);
        c.fillStyle = '#8a3a10'; cfont(c, '800 17px Nunito, sans-serif'); c.fillText('warm air', 90, 100); c.fillStyle = '#ffffff'; c.fillText('cold air', 350, 300);
        break;
      case 'half':
        mapBg(c);
        u = play ? t * 12 : 0;
        front(c, [80, 200 - u, 170, 170 - u, 270, 160 - u, 380, 180 - u], 'warm', -1);
        letter(c, 'L', 60, 240, RED);
        if (play) arrow(c, 230, 120 - u, 230, 90 - u, 'rgba(216,58,42,' + (0.8 * e).toFixed(3) + ')', 3);
        break;
      case 'lower':
        rect(c, '#c8d4e0', 10, 40, 400, 296); rect(c, '#8aa86a', 10, 300, 400, 36);
        u = play ? ease(clamp((t - 0.2) / 2.2, 0, 1)) : 0;
        for (i = 0; i < 5; i++) { c.fillStyle = 'rgba(' + (230 - i * 20 - u * 40) + ',' + (234 - i * 20 - u * 40) + ',' + (240 - i * 18 - u * 30) + ',0.95)'; oval(c, 210, 70 + i * 22 + u * 40, 200, 12 + u * 8); }
        if (u > 0.5) rain(c, 20, 400, 170 + u * 20, 300, tt, (u - 0.5) * 1.6);
        nib(c, '#3a4a5a', 2); sline(c, 380, 60, 380, 60 + 110 * u); arrow(c, 380, 60, 380, 60 + 110 * u + 2, '#3a4a5a', 2);
        break;
      case 'stop':
        mapBg(c);
        front(c, [40, 210, 140, 190, 260, 200, 400, 180], 'still', 1);
        c.fillStyle = 'rgba(47,106,208,0.9)'; cfont(c, '800 17px Nunito, sans-serif'); c.fillText('cold air', 210, 110);
        c.fillStyle = 'rgba(216,58,42,0.9)'; c.fillText('warm air', 210, 290);
        if (play) {
          var cl = (t * 1.5) % TAU;
          c.fillStyle = '#ffffff'; circ(c, 360, 90, 26); nib(c, '#3a3a3a', 3); c.beginPath(); c.arc(360, 90, 26, 0, TAU); c.stroke();
          sline(c, 360, 90, 360 + Math.cos(cl - Math.PI / 2) * 18, 90 + Math.sin(cl - Math.PI / 2) * 18); sline(c, 360, 90, 372, 90);
        }
        break;
      case 'redblue':
        rect(c, MAP, 10, 40, 400, 296);
        front(c, [20, 200, 410, 200], 'still', 1, 1.7);
        if (play) { c.fillStyle = 'rgba(40,40,40,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('triangles on one side,', 210, 100); c.fillText('half circles on the other', 210, 300); }
        break;
      case 'stay':
        rect(c, '#c0ccd8', 10, 40, 400, 296); rect(c, '#7a9a5a', 10, 290, 400, 46);
        cloud(c, 210, 100, 2.2, '#7a8292'); cloud(c, 120, 110, 1.4, '#8a92a2'); cloud(c, 300, 110, 1.4, '#8a92a2');
        rain(c, 60, 360, 130, 290, tt);
        /* a little house, under the rain the whole time */
        c.fillStyle = '#e8d8b8'; c.fillRect(190, 250, 40, 40); c.fillStyle = '#a84a3a'; poly(c, [184, 252, 210, 228, 236, 252]);
        if (play) { rect(c, 'rgba(255,255,255,' + (0.9 * e).toFixed(3) + ')', 280, 300, 124, 28); c.fillStyle = 'rgba(30,40,60,' + e.toFixed(3) + ')'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('still raining' + '...'.slice(0, 1 + Math.floor(t * 2) % 3), 342, 319); }
        break;
      case 'catch':
        mapBg(c);
        u = play ? ease(clamp((t - 0.2) / 2.2, 0, 1)) : 0;
        x = 100 + 130 * u;
        front(c, [x, 60, x + 30, 190, x + 10, 320], 'cold', -1);
        front(c, [250 + 30 * u, 60, 290 + 30 * u, 190, 270 + 30 * u, 320], 'warm', -1);
        if (u > 0.95) { c.fillStyle = 'rgba(138,58,176,0.25)'; oval(c, 270, 190, 50, 130); }
        if (play) { arrow(c, x - 40, 190, x - 6, 190, 'rgba(47,106,208,0.85)', 3); c.fillStyle = 'rgba(40,40,40,' + e.toFixed(3) + ')'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText(u > 0.95 ? 'caught up!' : 'faster', 120, 70); }
        break;
      case 'purple':
        rect(c, MAP, 10, 40, 400, 296);
        u = play ? t * 10 : 0;
        front(c, [20, 230 - u, 140, 190 - u, 280, 180 - u, 410, 150 - u], 'occl', -1, 1.5);
        if (play) arrow(c, 210, 130 - u, 210, 96 - u, 'rgba(138,58,176,' + (0.8 * e).toFixed(3) + ')', 3);
        break;
      default:
        mapBg(c);
        /* the swirl of a grown-up storm, round its low */
        nib(c, 'rgba(255,255,255,0.85)', 10);
        c.save(); c.translate(150, 150); c.rotate(play ? -t * 0.4 : 0);
        c.beginPath(); for (i = 0; i <= 60; i++) { var a = i * 0.21, r = 8 + i * 1.6; if (i) c.lineTo(Math.cos(a) * r, Math.sin(a) * r); else c.moveTo(Math.cos(a) * r, Math.sin(a) * r); } c.stroke();
        c.restore();
        letter(c, 'L', 150, 162, RED);
        front(c, [166, 160, 220, 200], 'occl', 1);
        front(c, [220, 200, 330, 170, 390, 150], 'warm', -1);
        front(c, [220, 200, 240, 270, 210, 330], 'cold', -1);
        if (play) { rect(c, 'rgba(255,255,255,' + (0.9 * e).toFixed(3) + ')', 250, 290, 150, 30); c.fillStyle = 'rgba(40,40,40,' + e.toFixed(3) + ')'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('a mature storm', 325, 310); }
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#3a4a5a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8d0d8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    picture(c, C, play ? t : 0, play ? clamp((t - 0.3) / 0.6, 0, 1) : 0);
    c.restore();
  }

  /* the key at the side: the four kinds, each with its own symbol, the one it is lit up */
  function sign(c, id, x, y) { c.lineCap = 'round'; front(c, [x - 20, y + 6, x + 20, y + 6], id, -1, 0.55); c.lineCap = 'butt'; }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which front?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 140 + i * 48, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 22, 156, 44);
      sign(c, K.id, 456, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.short, 530, y + 1, 106);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var FR = GG.Fronts = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, fronts: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 106, -1180, 300, 5, true, 2); },
    labelOf: function () { return ['FRONTS', 'weather map board']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which kind of front' : 'Tap to look at today\u2019s weather front cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a weather map board: a blue line of triangles and a red line of half circles. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#6a5a4a'; c.fillRect(-1, -22, 2, 6);
        c.fillStyle = '#fafaf4'; c.fillRect(-15, -40, 30, 20);
        GG.dr.nib(c, '#8a7a6a', 1); c.strokeRect(-15, -40, 30, 20);
        GG.dr.nib(c, BLUE, 1.2); GG.dr.sline(c, -12, -34, 12, -34);
        c.fillStyle = BLUE; for (var i = 0; i < 3; i++) poly(c, [-10 + i * 8, -34, -6 + i * 8, -34, -8 + i * 8, -37.5]);
        GG.dr.nib(c, RED, 1.2); GG.dr.sline(c, -12, -26, 12, -26);
        c.fillStyle = RED; for (i = 0; i < 3; i++) { c.beginPath(); c.arc(-8 + i * 8, -26, 2, Math.PI, TAU); c.fill(); }
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('fr-stage');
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
  GG.pickTable(FR, {
    key: 'fronts', pre: 'fr', per: PER_DAY, order: order, qs: QS, facts: GG.FRONT_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Cold fronts, warm fronts, stationary fronts and occluded fronts are four kinds of weather front. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of front is it?';
    },
    run: 'Watch the weather\u2026', more: 'And a question about weather fronts:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the weather map board: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(FR, { key: 'fronts', pre: 'fr', hint: 'Near here there is a little weather map board, with a blue line of triangles and a red line of half circles. Which kind of front is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
