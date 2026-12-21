/* Guin's Garden - v1.181: Which kind of plate boundary?

   A little table with a model of two pieces of Earth's crust, with a red
   glowing crack between them. Each day three cards come up, one at a
   time, out of twelve: a ridge down the middle of the Atlantic, an island
   splitting in two, a valley in Africa being stretched, a narrow sea that
   opened up, mountains where an ocean plate dives under South America,
   mountains piled up where India ran into Asia, the deepest trench in the
   ocean, a curved chain of volcanic islands, a long crack across
   California, a fence torn in two by an earthquake, zig-zag ridges on the
   sea floor and old volcanic rocks carried far along a fault. She says
   whether the plates there are pulling apart, pushing together or sliding
   past each other. Then the picture comes alive, and a little sign in the
   corner shows which way the plates move.
   Every fact was checked (December 2026), in the US Geological Survey's
   "This Dynamic Earth" ("Understanding plate motions") and the US National
   Park Service's "Transform Plate Boundaries": most movement happens along
   the narrow zones between plates; at divergent boundaries (spreading
   centres) plates move apart and new crust is made by magma pushing up
   from the mantle, sometimes erupting as volcanoes; the Mid-Atlantic Ridge
   spreads at about 2.5 cm a year on average; Iceland is splitting along
   the spreading centre between the North American and Eurasian Plates; a
   new spreading centre may be developing under Africa along the East
   African Rift; spreading tore Saudi Arabia away from the rest of Africa,
   forming the Red Sea; at convergent boundaries plates move towards each
   other and crust is destroyed, one plate usually sinking under the other
   (subduction); the oceanic Nazca Plate is pushing into and being
   subducted under South America, building the Andes and their volcanoes;
   trenches are the deepest parts of the ocean floor and are made by
   subduction; the Challenger Deep, at the southern end of the Marianas
   Trench, goes down nearly 11,000 m, deeper than Mount Everest rises; where
   one ocean plate sinks under another, chains of volcanoes called island
   arcs form, such as the Marianas and the Aleutian Islands; when two
   continents meet head-on neither sinks, because continental rock is
   relatively light, and the crust buckles and is pushed up; India ran
   into Asia about 50 million years ago, raising the Himalayas; at
   transform boundaries plates slide past each other sideways and crust is
   neither made nor destroyed; most transform faults are on the ocean
   floor, where they offset spreading ridges into zig-zags; the grinding
   causes shallow earthquakes; along the San Andreas Fault the Pacific
   Plate has been grinding past the North American Plate for 10 million
   years at about 5 cm a year; in the 1906 earthquake a fence at Point
   Reyes was offset by 5 m; volcanic rocks at Pinnacles National Park have
   been moved about 305 km to the north-west.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.plateedges = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'apart', 'together' or
   'past'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3285;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var SKY = '#bcd8ee', SEA = '#3a7ab8', DEEP = '#24507e', OCEAN = '#5a5a66', LAND = '#a8845a', LAND2 = '#8a6a44',
    MANTLE = '#c8643a', MAGMA = '#ff8a2a', GRASS = '#6aa84a', DESERT = '#d8b878', SNOW = '#f4f6fa';
  var KINDS = [
    { id: 'apart', name: 'Pulling apart', short: 'Pulling apart', secret: 'New crust is made' },
    { id: 'together', name: 'Pushing together', short: 'Pushing together', secret: 'One sinks or both crumple' },
    { id: 'past', name: 'Sliding past', short: 'Sliding past', secret: 'Crust grinds sideways' }
  ];
  var CARDS = [
    { id: 'ridge', k: 'apart', name: 'Mid-Atlantic Ridge', ask: 'A long line of mountains under the middle of the Atlantic Ocean, where the sea floor slowly gets wider.',
      says: 'Pulling apart! The Mid-Atlantic Ridge is a spreading centre. On average it widens by about 2.5 centimetres a year.' },
    { id: 'iceland', k: 'apart', name: 'Iceland', ask: 'An island that is slowly splitting in two along a line of cracks.',
      says: 'Pulling apart! Iceland is splitting along the spreading centre between the North American and Eurasian Plates.' },
    { id: 'rift', k: 'apart', name: 'East African Rift', ask: 'A long valley in Africa where the land is being stretched, and a new spreading centre may be starting.',
      says: 'Pulling apart! A new spreading centre may be forming under Africa, along the East African Rift.' },
    { id: 'redsea', k: 'apart', name: 'Red Sea', ask: 'A narrow sea that opened up when a piece of land was torn away from Africa.',
      says: 'Pulling apart! Spreading tore Saudi Arabia away from the rest of Africa, and the Red Sea filled the gap.' },
    { id: 'andes', k: 'together', name: 'Andes', ask: 'Tall mountains and volcanoes along the edge of South America, where an ocean plate dives under the land.',
      says: 'Pushing together! The Nazca Plate is pushing into South America and sinking under it, which builds the Andes.' },
    { id: 'himalayas', k: 'together', name: 'Himalayas', ask: 'Very high mountains that were pushed up where India ran into Asia.',
      says: 'Pushing together! India ran into Asia about 50 million years ago. Neither sank, so the crust buckled up into the Himalayas.' },
    { id: 'trench', k: 'together', name: 'Mariana Trench', ask: 'The deepest place in the ocean, a long trench where one ocean plate sinks under another.',
      says: 'Pushing together! The Challenger Deep, at the south end of the Mariana Trench, goes down nearly 11,000 metres.' },
    { id: 'arc', k: 'together', name: 'Aleutian Islands', ask: 'A curved chain of volcanic islands, made where one ocean plate slides down under another.',
      says: 'Pushing together! Chains of volcanoes called island arcs, like the Aleutian Islands, form where one ocean plate sinks under another.' },
    { id: 'fault', k: 'past', name: 'San Andreas Fault', ask: 'A long crack across California where two plates grind sideways past each other.',
      says: 'Sliding past! At the San Andreas Fault the Pacific Plate grinds past the North American Plate, about 5 centimetres a year.' },
    { id: 'fence', k: 'past', name: 'A fence torn in two', ask: 'A fence cut in two by a big earthquake, with one half moved 5 metres sideways.',
      says: 'Sliding past! In the 1906 earthquake the ground slid sideways along the San Andreas Fault and moved a fence at Point Reyes 5 metres.' },
    { id: 'zigzag', k: 'past', name: 'Zig-zag ridges', ask: 'Cracks on the sea floor that cut across a spreading ridge and shift it into a zig-zag.',
      says: 'Sliding past! Most of these faults are on the ocean floor, where they shift spreading ridges into zig-zags.' },
    { id: 'journey', k: 'past', name: 'Rocks on a journey', ask: 'Old volcanic rocks that have been carried hundreds of kilometres from where they formed.',
      says: 'Sliding past! Volcanic rocks at Pinnacles National Park have been carried about 305 kilometres to the north-west.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'new', q: 'Where is new crust made?',
      opts: ['Where plates pull apart', 'Where plates slide past', 'Nowhere at all'], right: 0,
      why: 'Where plates pull apart, melted rock pushes up from below and makes new crust.' },
    { id: 'trench', q: 'How are the deepest parts of the ocean floor made?',
      opts: ['By one plate sinking under another', 'By whales digging', 'By rivers'], right: 0,
      why: 'Trenches, the deepest parts of the ocean floor, are made where one plate sinks under another.' },
    { id: 'deep', q: 'The Challenger Deep goes down nearly 11,000 metres. Is that more or less than Mount Everest is high?',
      opts: ['More', 'Less', 'Exactly the same'], right: 0,
      why: 'The Challenger Deep goes deeper into the Earth than Mount Everest rises above the sea.' },
    { id: 'shake', q: 'What happens where plates grind past each other?',
      opts: ['Earthquakes', 'New volcanoes', 'New sea floor'], right: 0,
      why: 'Where plates slide past each other, the grinding causes shallow earthquakes.' },
    { id: 'light', q: 'When India ran into Asia, why did neither plate sink?',
      opts: ['Land rock is too light', 'The sea was too shallow', 'It was too cold'], right: 0,
      why: 'Continental rock is quite light, so neither plate sank. The crust buckled and was pushed up instead.' },
    { id: 'speed', q: 'About how fast does the Mid-Atlantic Ridge widen?',
      opts: ['About 2.5 cm a year', 'About 2.5 m a day', 'About 2.5 km a year'], right: 0,
      why: 'On average the Mid-Atlantic Ridge widens by about 2.5 centimetres a year.' },
    { id: 'neither', q: 'Where plates slide past each other, crust is...',
      opts: ['neither made nor destroyed', 'made', 'melted'], right: 0,
      why: 'Where plates slide past each other, crust is neither made nor destroyed.' },
    { id: 'nazca', q: 'Which plate is sinking under South America?',
      opts: ['The Nazca Plate', 'The Eurasian Plate', 'The Arabian Plate'], right: 0,
      why: 'The Nazca Plate, under the Pacific Ocean, is sinking under South America.' }
  ];
  GG.PLATEEDGE_FACTS = [
    'Earth\u2019s outer shell is broken into huge pieces called plates, which move very slowly. Most of the action happens where they meet.',
    'Where plates pull apart, melted rock pushes up from below and makes new crust. Sometimes it erupts as volcanoes.',
    'The Mid-Atlantic Ridge, under the middle of the Atlantic Ocean, widens by about 2.5 centimetres a year on average.',
    'Where plates push together, one usually sinks under the other. That makes trenches, the deepest parts of the ocean floor.',
    'The Challenger Deep, at the south end of the Mariana Trench, goes down nearly 11,000 metres: deeper than Mount Everest is high.',
    'When India ran into Asia about 50 million years ago, neither plate sank, because land rock is quite light. The crust buckled and was pushed up into the Himalayas.',
    'Where plates slide past each other, crust is neither made nor destroyed. The grinding causes shallow earthquakes.',
    'Along the San Andreas Fault, the Pacific Plate has been grinding past the North American Plate for about 10 million years.',
    'In the 1906 San Francisco earthquake, the ground slid sideways and moved a fence at Point Reyes by 5 metres.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('plateedges', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), s = (w || 4) * 2.2;
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * s, y1 + Math.sin(a) * s, x1 + Math.cos(a + 2.4) * s * 1.2, y1 + Math.sin(a + 2.4) * s * 1.2, x1 + Math.cos(a - 2.4) * s * 1.2, y1 + Math.sin(a - 2.4) * s * 1.2]);
  }
  function shape(c, pts, col, line) {
    c.fillStyle = col; poly(c, pts);
    if (line) { nib(c, line, 1.5); c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.stroke(); }
  }
  function label(c, s, x, y, col, mw) {
    cfont(c, '800 16px Nunito, sans-serif');
    nib(c, 'rgba(0,0,0,0.45)', 4); c.strokeText(s, x, y, mw || 200);
    c.fillStyle = col || '#ffffff'; c.fillText(s, x, y, mw || 200);
  }
  function volcano(c, x, y, w, h, col) {
    shape(c, [x - w / 2, y, x - 7, y - h, x + 7, y - h, x + w / 2, y], col || '#6a5a52', 'rgba(0,0,0,0.25)');
    c.fillStyle = '#d24a1a'; poly(c, [x - 7, y - h, x + 7, y - h, x + 4, y - h + 5, x - 4, y - h + 5]);
  }
  function puff(c, x, y, t, a) {
    for (var i = 0; i < 4; i++) {
      var u = ((t * 0.5 + i / 4) % 1);
      c.fillStyle = 'rgba(120,120,130,' + ((1 - u) * 0.6 * a).toFixed(3) + ')';
      circ(c, x + Math.sin(u * 5 + i) * 6 + u * 14, y - u * 46, 6 + u * 10);
    }
  }
  function waves(c, x, y, w, t) {
    nib(c, 'rgba(255,255,255,0.5)', 2);
    for (var i = 0; i < w / 40; i++) { var wx = x + i * 40 + ((t * 12) % 40); c.beginPath(); c.moveTo(wx, y); c.quadraticCurveTo(wx + 8, y - 4, wx + 16, y); c.stroke(); }
  }
  function stripes(c, x, y, w, h, col) {
    nib(c, col, 1.5);
    for (var yy = y + 10; yy < y + h; yy += 14) sline(c, x, yy, x + w, yy);
  }
  /* a little sign: which way the plates move, centred on x, y (about 56 by 34) */
  function motion(c, x, y, k, a) {
    var col = 'rgba(40,40,40,' + a.toFixed(3) + ')';
    c.save(); c.globalAlpha *= a;
    if (k === 'apart') {
      rect(c, LAND, x - 27, y - 8, 22, 12); rect(c, LAND, x + 5, y - 8, 22, 12); rect(c, MAGMA, x - 4, y - 8, 8, 12);
      arrow(c, x - 8, y + 12, x - 22, y + 12, col, 2); arrow(c, x + 8, y + 12, x + 22, y + 12, col, 2);
    } else if (k === 'together') {
      rect(c, LAND, x - 27, y - 4, 26, 8); rect(c, LAND2, x + 1, y - 4, 26, 8);
      shape(c, [x - 12, y - 4, x, y - 14, x + 12, y - 4], LAND2);
      arrow(c, x - 24, y + 12, x - 10, y + 12, col, 2); arrow(c, x + 24, y + 12, x + 10, y + 12, col, 2);
    } else {
      rect(c, LAND, x - 27, y - 8, 54, 7); rect(c, LAND2, x - 27, y + 1, 54, 7);
      nib(c, '#d24a1a', 2); sline(c, x - 27, y, x + 27, y);
      arrow(c, x + 10, y - 14, x - 10, y - 14, col, 2); arrow(c, x - 10, y + 15, x + 10, y + 15, col, 2);
    }
    c.restore();
  }
  /* points round an ellipse, from angle a0 to a1 */
  function arc(cx, cy, rx, ry, a0, a1, n) {
    var out = [];
    for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; out.push(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry); }
    return out;
  }
  function flat(list) { var out = []; for (var i = 0; i < list.length; i++) out.push(list[i][0], list[i][1]); return out; }
  function rev(list) { return list.slice().reverse(); }
  /* the land on one side of a line through (x0, y0) and (x1, y1): side -1 left, 1 right; moved by (dx, dy) */
  function side(c, x0, y0, x1, y1, s, dx, dy, draw) {
    c.save();
    c.beginPath();
    var far = 900, nx = (y1 - y0), ny = -(x1 - x0), L = Math.sqrt(nx * nx + ny * ny); nx = nx / L * far * s; ny = ny / L * far * s;
    var ux = (x1 - x0) / L * far, uy = (y1 - y0) / L * far;
    c.moveTo(x0 - ux + dx, y0 - uy + dy); c.lineTo(x1 + ux + dx, y1 + uy + dy); c.lineTo(x1 + ux + nx + dx, y1 + uy + ny + dy); c.lineTo(x0 - ux + nx + dx, y0 - uy + ny + dy); c.closePath();
    c.clip(); c.translate(dx, dy); draw(c); c.restore();
  }

  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y, g, d, play = e > 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'ridge':
        rect(c, SEA, 10, 40, 400, 140); waves(c, 10, 52, 400, t);
        rect(c, MANTLE, 10, 225, 400, 111);
        g = 6 + (play ? Math.min(t, 3) * 6 : 0);
        c.fillStyle = MAGMA; poly(c, [210 - g, 336, 210 - g, 170, 210 + g, 170, 210 + g, 336]);
        for (i = 0; i < 5; i++) { u = ((play ? t * 0.4 : 0) + i / 5) % 1; c.fillStyle = 'rgba(255,220,120,' + (0.9 - u * 0.6).toFixed(3) + ')'; circ(c, 210 + Math.sin(i * 2.1) * g * 0.4, 330 - u * 150, 5); }
        shape(c, [10, 196, 150 - g, 186, 210 - g, 162, 210 - g, 225, 10, 225], OCEAN, 'rgba(0,0,0,0.3)');
        shape(c, [410, 196, 270 + g, 186, 210 + g, 162, 210 + g, 225, 410, 225], OCEAN, 'rgba(0,0,0,0.3)');
        stripes(c, 10, 186, 400, 38, 'rgba(255,255,255,0.12)');
        arrow(c, 140, 208, 60, 208, '#ffffff', 5); arrow(c, 280, 208, 360, 208, '#ffffff', 5);
        if (play) { c.globalAlpha = e; label(c, 'new sea floor', 210, 140); label(c, 'melted rock', 210, 290, '#fff4d0'); c.globalAlpha = 1; }
        break;
      case 'iceland':
        rect(c, SEA, 10, 40, 400, 296); waves(c, 10, 70, 400, t); waves(c, 10, 310, 400, t + 1);
        d = play ? Math.min(t, 3) * 4 : 0;
        var R = [[215, 85], [205, 122], [222, 160], [200, 198], [224, 236], [206, 270], [215, 295]];
        nib(c, MAGMA, 2 * d + 3); c.beginPath(); c.moveTo(R[0][0], R[0][1]); for (i = 1; i < R.length; i++) c.lineTo(R[i][0], R[i][1]); c.stroke();
        var Lh = arc(215, 190, 175, 105, -Math.PI / 2, -Math.PI * 1.5, 18).concat(flat(rev(R)));
        var Rh = arc(215, 190, 175, 105, -Math.PI / 2, Math.PI / 2, 18).concat(flat(rev(R)));
        c.save(); c.translate(-d, 0); shape(c, Lh, '#7e8c6a', 'rgba(0,0,0,0.3)'); c.fillStyle = SNOW; oval(c, 120, 140, 34, 14); oval(c, 90, 220, 22, 10); c.restore();
        c.save(); c.translate(d, 0); shape(c, Rh, '#7e8c6a', 'rgba(0,0,0,0.3)'); c.fillStyle = SNOW; oval(c, 310, 150, 40, 15); oval(c, 330, 236, 24, 10); c.restore();
        arrow(c, 150 - d, 268, 90 - d, 268, '#ffffff', 5); arrow(c, 280 + d, 268, 340 + d, 268, '#ffffff', 5);
        if (play) { c.globalAlpha = e; label(c, 'North American Plate', 118 - d, 188, '#ffffff', 150); label(c, 'Eurasian Plate', 318 + d, 188, '#ffffff', 150); c.globalAlpha = 1; }
        break;
      case 'rift':
        rect(c, SKY, 10, 40, 400, 120);
        d = 6 + (play ? Math.min(t, 2.5) * 12 : 0);
        shape(c, [10, 150, 160, 150, 186, 336, 10, 336], LAND, 'rgba(0,0,0,0.3)');
        shape(c, [260, 150, 410, 150, 410, 336, 234, 336], LAND, 'rgba(0,0,0,0.3)');
        shape(c, [160, 150 + d, 260, 150 + d, 234, 336, 186, 336], LAND2, 'rgba(0,0,0,0.3)');
        stripes(c, 10, 160, 400, 176, 'rgba(60,40,20,0.25)');
        rect(c, GRASS, 10, 146, 150, 6); rect(c, GRASS, 260, 146, 150, 6);
        c.fillStyle = SEA; oval(c, 210, 150 + d + 2, 34, 5);
        volcano(c, 330, 148, 70, 40, '#7a6a5a');
        if (play) puff(c, 330, 104, t, e);
        arrow(c, 130, 110, 50, 110, '#3a2a1a', 5); arrow(c, 290, 110, 370, 110, '#3a2a1a', 5);
        if (play) { c.globalAlpha = e; label(c, 'rift valley', 210, 134 + d * 0.3); c.globalAlpha = 1; }
        break;
      case 'redsea':
        rect(c, SEA, 10, 40, 400, 296);
        d = 10 + (play ? Math.min(t, 3) * 7 : 0);
        var A = [[150, 40], [168, 90], [176, 140], [196, 190], [212, 240], [232, 290], [246, 336]];
        var lft = [10, 40], rgt = [410, 40];
        for (i = 0; i < A.length; i++) lft.push(A[i][0] - d, A[i][1]);
        lft.push(10, 336);
        for (i = 0; i < A.length; i++) rgt.push(A[i][0] + d, A[i][1]);
        rgt.push(410, 336);
        shape(c, lft, DESERT, 'rgba(0,0,0,0.3)'); shape(c, rgt, DESERT, 'rgba(0,0,0,0.3)');
        c.fillStyle = 'rgba(160,120,70,0.35)'; oval(c, 80, 120, 30, 12); oval(c, 330, 250, 36, 14); oval(c, 60, 260, 22, 10);
        arrow(c, 120, 220, 64, 236, '#3a2a1a', 5); arrow(c, 280, 150, 336, 134, '#3a2a1a', 5);
        if (play) { c.globalAlpha = e; label(c, 'Africa', 80, 300); label(c, 'Arabia', 340, 80); c.save(); c.translate(196, 196); c.rotate(1.25); label(c, 'Red Sea', 0, 6, '#ffffff'); c.restore(); c.globalAlpha = 1; }
        break;
      case 'andes':
        rect(c, SKY, 10, 40, 400, 110); rect(c, MANTLE, 10, 210, 400, 126);
        shape(c, [10, 150, 168, 150, 168, 182, 10, 182], SEA);
        u = play ? (t * 10) % 40 : 0;
        shape(c, [10, 182, 160, 186, 232, 238, 312, 336, 262, 336, 206, 268, 150, 222, 10, 218], OCEAN, 'rgba(0,0,0,0.3)');
        nib(c, 'rgba(255,255,255,0.35)', 2); for (i = 0; i < 5; i++) { x = 20 + ((i * 40 + u) % 160); sline(c, x, 190, x + 10, 190); }
        shape(c, [168, 150, 200, 136, 410, 136, 410, 250, 300, 258, 240, 240, 162, 184], LAND, 'rgba(0,0,0,0.3)');
        shape(c, [220, 138, 256, 90, 286, 138], '#8a7a6a'); shape(c, [300, 138, 340, 82, 380, 138], '#8a7a6a');
        c.fillStyle = SNOW; poly(c, [248, 100, 256, 90, 264, 100]); poly(c, [332, 92, 340, 82, 348, 92]);
        volcano(c, 296, 138, 46, 38, '#6a5a52');
        if (play) {
          u = clamp(t / 2, 0, 1);
          c.fillStyle = 'rgba(255,138,42,' + (0.5 + 0.4 * e).toFixed(3) + ')'; circ(c, 270 + u * 20, 290 - u * 150, 7);
          puff(c, 296, 96, t, e);
        }
        arrow(c, 60, 166, 140, 166, '#ffffff', 5);
        nib(c, 'rgba(255,255,255,0.8)', 3); c.setLineDash([8, 8]); sline(c, 200, 258, 262, 318); c.setLineDash([]);
        if (play) { c.globalAlpha = e; label(c, 'ocean plate', 80, 205); label(c, 'South America', 350, 200, '#ffffff', 110); c.globalAlpha = 1; }
        break;
      case 'himalayas':
        rect(c, SKY, 10, 40, 400, 296);
        g = play ? Math.min(t, 3) * 5 : 0;
        var H = 50 + (play ? ease(Math.min(t, 3) / 3) : 0) * 110;
        shape(c, [10, 236, 196 + g, 236, 196 + g, 336, 10, 336], LAND, 'rgba(0,0,0,0.3)');
        shape(c, [224 - g, 236, 410, 236, 410, 336, 224 - g, 336], LAND2, 'rgba(0,0,0,0.3)');
        stripes(c, 10, 236, 400, 100, 'rgba(60,40,20,0.25)');
        var P = [120, 238, 150, 238 - H * 0.55, 172, 238 - H * 0.75, 196, 238 - H, 214, 238 - H * 0.7, 236, 238 - H * 0.95, 262, 238 - H * 0.6, 290, 238 - H * 0.45, 316, 238];
        shape(c, P, '#8a7a6a', 'rgba(0,0,0,0.3)');
        c.fillStyle = SNOW; for (i = 2; i < P.length - 2; i += 2) if (238 - P[i + 1] > 60) poly(c, [P[i] - 8, P[i + 1] + 12, P[i], P[i + 1], P[i] + 8, P[i + 1] + 12]);
        nib(c, 'rgba(60,40,20,0.3)', 2); for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(150, 230 - i * 14); c.quadraticCurveTo(210, 200 - i * 14 - H * 0.3, 290, 230 - i * 14); c.stroke(); }
        arrow(c, 40, 290, 120, 290, '#ffffff', 5); arrow(c, 380, 290, 300, 290, '#ffffff', 5);
        if (play) { c.globalAlpha = e; label(c, 'India', 70, 320); label(c, 'Asia', 350, 320); c.globalAlpha = 1; }
        break;
      case 'trench':
        rect(c, SKY, 10, 40, 400, 18); rect(c, SEA, 10, 58, 400, 20);
        rect(c, DEEP, 10, 78, 400, 258); waves(c, 10, 66, 400, t);
        rect(c, MANTLE, 10, 300, 400, 36);
        u = play ? (t * 8) % 36 : 0;
        shape(c, [10, 186, 150, 190, 196, 246, 262, 336, 222, 336, 170, 266, 130, 224, 10, 222], OCEAN, 'rgba(0,0,0,0.3)');
        nib(c, 'rgba(255,255,255,0.3)', 2); for (i = 0; i < 4; i++) { x = 20 + ((i * 36 + u) % 130); sline(c, x, 196, x + 10, 196); }
        shape(c, [204, 244, 214, 196, 410, 190, 410, 300, 290, 300, 262, 290], '#6a6a76', 'rgba(0,0,0,0.3)');
        volcano(c, 330, 192, 120, 136, '#6a5a52');
        if (play) puff(c, 330, 46, t, e);
        nib(c, 'rgba(255,255,255,0.85)', 2); c.setLineDash([6, 6]); sline(c, 196, 58, 196, 240); c.setLineDash([]);
        arrow(c, 196, 200, 196, 242, 'rgba(255,255,255,0.85)', 2);
        arrow(c, 40, 176, 120, 176, '#ffffff', 5);
        if (play) { c.globalAlpha = e; label(c, 'nearly 11,000 m', 100, 120); c.globalAlpha = 1; }
        break;
      case 'arc':
        rect(c, SEA, 10, 40, 400, 296); waves(c, 10, 300, 400, t);
        nib(c, DEEP, 10); c.beginPath(); c.arc(210, -100, 330, Math.PI / 2 - 0.62, Math.PI / 2 + 0.62); c.stroke();
        for (i = 0; i < 7; i++) {
          var a = Math.PI / 2 - 0.5 + i / 6, ix = 210 + Math.cos(a) * 300, iy = -100 + Math.sin(a) * 300;
          c.fillStyle = '#7e8c6a'; oval(c, ix, iy + 6, 22, 11);
          volcano(c, ix, iy + 6, 26, 18, '#6a5a52');
          if (play && i % 3 === 1) puff(c, ix, iy - 12, t + i, e);
        }
        for (i = 0; i < 3; i++) { x = 90 + i * 80; arrow(c, x, 330, x, 272, '#ffffff', 5); }
        nib(c, 'rgba(255,255,255,0.6)', 3); c.setLineDash([8, 8]); for (i = 0; i < 3; i++) { x = 90 + i * 80; sline(c, x, 252, x, 196); } c.setLineDash([]);
        if (play) { c.globalAlpha = e; label(c, 'trench', 352, 236); label(c, 'ocean plate', 340, 312, '#ffffff', 120); c.globalAlpha = 1; }
        break;
      case 'fault':
        d = play ? Math.min(t, 3) * 7 : 0;
        side(c, 110, 40, 310, 336, -1, -d * 0.56, -d * 0.83, function (c) { land(c, 0); });
        side(c, 110, 40, 310, 336, 1, d * 0.56, d * 0.83, function (c) { land(c, 1); });
        nib(c, '#5a3a2a', 3); sline(c, 100, 25, 320, 351);
        arrow(c, 150, 230, 104, 162, '#ffffff', 5); arrow(c, 270, 150, 316, 218, '#ffffff', 5);
        if (play) { c.globalAlpha = e; label(c, 'Pacific Plate', 90, 300); label(c, 'North American Plate', 300, 112, '#ffffff', 170); c.globalAlpha = 1; }
        break;
      case 'fence':
        rect(c, '#8cc070', 10, 40, 400, 296);
        c.fillStyle = 'rgba(70,120,50,0.35)'; for (i = 0; i < 24; i++) oval(c, 20 + (i * 67) % 380, 50 + (i * 41) % 280, 10, 4);
        d = play ? ease(clamp((t - 0.6) / 1.2, 0, 1)) * 50 : 0;
        var shake = play && t > 0.4 && t < 1.8 ? Math.sin(t * 60) * 2 : 0;
        nib(c, '#5a3a2a', 4); c.beginPath(); c.moveTo(206, 40); for (i = 1; i <= 8; i++) c.lineTo(206 + (i % 2 ? 6 : -6) + shake, 40 + i * 37); c.stroke();
        fence(c, 20, 200, 196, d > 0);
        fence(c, 216, 200 - d + shake, 400, d > 0, true);
        if (d > 12) {
          arrow(c, 236, 200 - d / 2, 236, 200 - 6, '#ffffff', 3); arrow(c, 236, 200 - d / 2, 236, 200 - d + 6, '#ffffff', 3);
          c.globalAlpha = e; label(c, '5 m', 270, 200 - d / 2 + 6); c.globalAlpha = 1;
        }
        break;
      case 'zigzag':
        rect(c, '#2a4a6e', 10, 40, 400, 296);
        u = play ? (t * 6) % 24 : 0;
        nib(c, 'rgba(255,255,255,0.12)', 2);
        for (i = 0; i < 6; i++) { x = (i * 24 + u) % 140; sline(c, 140 - x, 40, 140 - x, 130); sline(c, 140 + x, 40, 140 + x, 130); sline(c, 250 - x, 130, 250 - x, 236); sline(c, 250 + x, 130, 250 + x, 236); sline(c, 170 - x, 236, 170 - x, 336); sline(c, 170 + x, 236, 170 + x, 336); }
        nib(c, 'rgba(255,255,255,0.25)', 2); c.setLineDash([6, 8]); sline(c, 10, 130, 140, 130); sline(c, 250, 130, 410, 130); sline(c, 10, 236, 170, 236); sline(c, 250, 236, 410, 236); c.setLineDash([]);
        var glow = play ? 0.6 + 0.4 * Math.sin(t * 5) : 0.6;
        nib(c, 'rgba(255,214,90,' + glow.toFixed(3) + ')', 6); sline(c, 140, 130, 250, 130); sline(c, 170, 236, 250, 236);
        nib(c, MAGMA, 6); sline(c, 140, 40, 140, 130); sline(c, 250, 130, 250, 236); sline(c, 170, 236, 170, 336);
        arrow(c, 180, 118, 210, 118, '#ffffff', 3); arrow(c, 210, 142, 180, 142, '#ffffff', 3);
        arrow(c, 230, 224, 200, 224, '#ffffff', 3); arrow(c, 200, 248, 230, 248, '#ffffff', 3);
        if (play) { c.globalAlpha = e; label(c, 'ridge', 100, 116, '#ffd0a0'); label(c, 'sliding past', 195, 186, '#ffe7a0'); c.globalAlpha = 1; }
        break;
      case 'journey':
        rect(c, '#c8b48a', 10, 40, 400, 296);
        c.fillStyle = 'rgba(140,110,70,0.3)'; for (i = 0; i < 14; i++) oval(c, 30 + (i * 83) % 360, 60 + (i * 53) % 260, 16, 6);
        nib(c, '#5a3a2a', 3); sline(c, 120, 30, 300, 350);
        u = play ? ease(clamp(t / 2.6, 0, 1)) : 0;
        x = 226 - u * 170 * 0.49; y = 292 - u * 170 * 0.87;
        rocks(c, 300, 292);
        nib(c, 'rgba(90,60,40,0.6)', 3); c.setLineDash([4, 8]); sline(c, 226, 292, x, y); c.setLineDash([]);
        rocks(c, x, y);
        arrow(c, 150, 120, 120, 66, '#ffffff', 5); arrow(c, 290, 220, 320, 274, '#ffffff', 5);
        if (play) { c.globalAlpha = e; label(c, 'about 305 km', 300, 186, '#ffffff', 160); c.globalAlpha = 1; }
        break;
    }
  }
  function land(c, s) {
    rect(c, s ? '#c8b48a' : '#bcae80', -20, 20, 460, 340);
    c.fillStyle = 'rgba(90,130,60,0.45)'; for (var i = 0; i < 12; i++) oval(c, 20 + (i * 97 + s * 40) % 380, 60 + (i * 59) % 260, 18, 8);
    rect(c, '#7a7a80', -20, 182, 460, 16); nib(c, '#f4e070', 2); c.setLineDash([10, 10]); sline(c, -20, 190, 440, 190); c.setLineDash([]);
  }
  function fence(c, x0, y, x1, broke, flip) {
    nib(c, '#7a5a3a', 3); sline(c, x0, y - 10, x1, y - 10); sline(c, x0, y + 4, x1, y + 4);
    for (var x = flip ? x0 + 4 : x0; x <= x1; x += 26) { rect(c, '#6a4a2a', x - 3, y - 20, 6, 30); }
    if (broke) { nib(c, '#7a5a3a', 3); sline(c, flip ? x0 : x1, y - 10, flip ? x0 + 6 : x1 - 6, y - 16); }
  }
  function rocks(c, x, y) {
    c.fillStyle = '#7a4a4a'; oval(c, x, y, 34, 18);
    c.fillStyle = '#5a3636';
    for (var i = 0; i < 4; i++) poly(c, [x - 22 + i * 14, y + 2, x - 18 + i * 14, y - 22 - (i % 2) * 8, x - 12 + i * 14, y + 2]);
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#3a3446'; c.fillRect(0, 0, CW, CH);
    rect(c, '#b8b0c4', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    var e = play ? clamp((t - 0.3) / 0.6, 0, 1) : 0;
    picture(c, C, play ? t : 0, e);
    /* once answered, a little sign in the corner shows which way the plates move */
    if (e > 0) { c.globalAlpha = e; rect(c, 'rgba(255,255,255,0.88)', 14, 44, 66, 46); motion(c, 47, 64, C.k, 1); c.globalAlpha = 1; }
    c.restore();
  }

  /* the key at the side: the three kinds, each with its little sign, the one it is lit up */
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which way?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 146 + i * 66, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 30, 156, 60);
      motion(c, 508, y - 8, K.id, 1);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.short, 508, y + 22, 150);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var PE = GG.PlateEdges = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, plateedges: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 108, -300, -1180, 5, true, 2); },
    labelOf: function () { return ['PLATES', 'plate boundary model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which kind of plate boundary' : 'Tap to look at today\u2019s plate boundary cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with two pieces of crust and a red glowing crack between them, under a strip of sea. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#8a7a6a'; c.fillRect(-13, -36, 12, 19);
        c.fillStyle = '#a8845a'; c.fillRect(1, -36, 12, 19);
        c.fillStyle = '#ff8a2a'; c.fillRect(-1.5, -36, 3, 19);
        c.fillStyle = '#3a7ab8'; c.fillRect(-13, -41, 26, 5);
        GG.dr.nib(c, 'rgba(0,0,0,0.35)', 0.8); c.strokeRect(-13, -41, 26, 24);
        GG.dr.nib(c, '#ffffff', 1.2); GG.dr.sline(c, -4, -27, -10, -27); GG.dr.sline(c, 4, -27, 10, -27);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('pe-stage');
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
  GG.pickTable(PE, {
    key: 'plateedges', pre: 'pe', per: PER_DAY, order: order, qs: QS, facts: GG.PLATEEDGE_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Earth\u2019s outer shell is broken into huge plates. Where two plates meet, they pull apart, push together or slide past each other. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of plate boundary is it?';
    },
    run: 'Watch the plates\u2026', more: 'And a question about plates:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the plate boundary model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(PE, { key: 'plateedges', pre: 'pe', hint: 'Near here there is a little model of two pieces of Earth\u2019s crust, with a red glowing crack between them. Which kind of plate boundary is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
