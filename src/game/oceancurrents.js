/* Guin's Garden - v1.400: Gulf Stream, Kuroshio, Humboldt or Circumpolar?

   An ocean currents board, four of the great currents of the sea: on the
   left of the card, a picture of something about one of them: the Gulf
   Stream (a warm, swift current of the Atlantic; it starts in the Gulf of
   Mexico and flows out through the Straits of Florida; Benjamin
   Franklin's chart of it was printed in London in 1769; it makes Western
   and Northern Europe warmer and milder than they would otherwise be),
   the Kuroshio (a warm current flowing north on the west side of the
   North Pacific, then along the southern edge of Japan; named the Black
   Current for the deep blue look of its waters; the Pacific's version of
   the Gulf Stream), the Humboldt Current (cold and low in salt, flowing
   north along the west coast of South America; named after Alexander von
   Humboldt, who reported measuring it in his book Cosmos in 1846; largely
   why the Atacama Desert is so dry) or the Antarctic Circumpolar Current
   (it flows from west to east right round Antarctica; at the Drake
   Passage it carries about 135 times as much water as all the world's
   rivers put together; it joins the Atlantic, Pacific and Indian
   Oceans); on the right, four little maps, where the card's one lights up
   in gold and its water flows: round the tip of Florida and up the coast,
   along the islands of Japan, north up the coast of South America, and
   right round Antarctica. Each day three cards come up, one at a time,
   out of twelve, and she says which it is. The sea boards have waves,
   tides and currents, the ocean zones and the sea floor, but none on the
   great currents themselves.
   Checked (December 2026):
   - Wikipedia, Gulf Stream: a warm and swift Atlantic ocean current; it
     originates in the Gulf of Mexico and flows through the Straits of
     Florida, and moves toward Northwest Europe as the North Atlantic
     Current; its maximum speed is typically about 2.5 m/s; Franklin's
     Gulf Stream chart was printed in 1769 in London; it makes Western
     Europe and especially Northern Europe warmer and milder than it
     otherwise would be; it is part of the North Atlantic Gyre; the
     Florida Current keeps an average temperature of at least 24 °C in
     winter.
   - Wikipedia, Kuroshio Current: a north-flowing, warm ocean current on
     the west side of the North Pacific; it flows along the southern
     margin of Japan; named for the deep blue appearance of its waters,
     and called the Black Current; the Pacific analogue of the Gulf
     Stream; it carries 65 Sv (65 million cubic metres a second) south-east
     of Japan; its average sea-surface temperature is about 24 °C.
   - Wikipedia, Humboldt Current: also called the Peru Current; a cold,
     low-salinity current that flows north along the western coast of
     South America, from southern Chile to northern Peru; named after the
     German naturalist Alexander von Humboldt, who reported measurements
     of it in his book Cosmos in 1846; upwelling brings water up to the
     surface; it cools the climate of Chile, Peru and Ecuador, and is
     largely responsible for the dryness of the Atacama Desert.
   - Wikipedia, Antarctic Circumpolar Current: it flows clockwise (as seen
     from the South Pole) from west to east around Antarctica; also called
     the West Wind Drift; at the Drake Passage, between South America and
     the Antarctic Peninsula, it carries around 135 Sv, about 135 times the
     flow of all the world's rivers combined; it connects the Atlantic,
     Pacific and Indian Oceans; it keeps warm ocean waters away from
     Antarctica.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.oceancurrents = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,64,88,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9855;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'gs', name: 'Gulf Stream', short: 'Gulf Stream', secret: 'Warm, in the Atlantic' },
    { id: 'ku', name: 'Kuroshio', short: 'Kuroshio', secret: 'The Black Current' },
    { id: 'hu', name: 'Humboldt Current', short: 'Humboldt', secret: 'Cold, going north' },
    { id: 'ac', name: 'Circumpolar Current', short: 'Circumpolar', secret: 'Round Antarctica' }
  ];
  var CARDS = [
    { id: 'florida', k: 'gs', name: 'Through Florida', ask: 'This warm current flows out past the tip of Florida, through the Straits of Florida, and on up the coast.',
      says: 'Gulf Stream! It starts in the Gulf of Mexico.' },
    { id: 'chart', k: 'gs', name: 'A chart from 1769', ask: 'Benjamin Franklin\u2019s chart of this swift current was printed in London in 1769.',
      says: 'Gulf Stream! Its fastest water usually flows at about 2.5 metres a second.' },
    { id: 'milder', k: 'gs', name: 'Milder in Europe', ask: 'It helps make Western Europe, and Northern Europe most of all, warmer and milder than they would otherwise be.',
      says: 'Gulf Stream! Near Europe it is called the North Atlantic Current.' },
    { id: 'deepblue', k: 'ku', name: 'Named for deep blue', ask: 'Its name means the black current, for the deep blue look of its waters.',
      says: 'Kuroshio! Its water is about 24 \u00b0C at the surface, on average over the year.' },
    { id: 'japan', k: 'ku', name: 'Along Japan', ask: 'This warm current flows north on the west side of the North Pacific, then along the southern edge of an island country.',
      says: 'Kuroshio! It flows along the southern edge of Japan, curving as it goes.' },
    { id: 'twin', k: 'ku', name: 'The Pacific twin', ask: 'It is the Pacific Ocean\u2019s version of the most famous warm current in the Atlantic.',
      says: 'Kuroshio! It is the Pacific\u2019s answer to the Gulf Stream.' },
    { id: 'salty', k: 'hu', name: 'Not very salty', ask: 'A cold current, with less salt in its water than most seawater, that flows north along the west coast of a continent.',
      says: 'Humboldt Current! It flows from southern Chile to northern Peru.' },
    { id: 'cosmos', k: 'hu', name: 'A book called Cosmos', ask: 'It is named after a German naturalist, who wrote about measuring this cold current in his book Cosmos in 1846.',
      says: 'Humboldt Current! It is named after Alexander von Humboldt.' },
    { id: 'desert', k: 'hu', name: 'Keeps a desert dry', ask: 'This cold current is the main reason the Atacama Desert, in northern Chile, is so dry.',
      says: 'Humboldt Current! It cools the weather in Chile, Peru and Ecuador.' },
    { id: 'ring', k: 'ac', name: 'A ring of water', ask: 'It flows from west to east right round the icy continent at the bottom of the world.',
      says: 'Circumpolar Current! Its other name is the West Wind Drift.' },
    { id: 'rivers', k: 'ac', name: '135 times the rivers', ask: 'Where it squeezes between South America and the icy continent, it carries about 135 times as much water as all the world\u2019s rivers together.',
      says: 'Circumpolar Current! That narrow gap is called the Drake Passage.' },
    { id: 'oceans', k: 'ac', name: 'Three oceans joined', ask: 'It links the Atlantic, the Pacific and the Indian Oceans, flowing past all three.',
      says: 'Circumpolar Current! It keeps warm ocean water away from Antarctica.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'gulfq', q: 'Where does the Gulf Stream start?',
      opts: ['The Gulf of Mexico', 'The North Sea', 'The Red Sea'], right: 0,
      why: 'The Gulf Stream starts in the Gulf of Mexico and flows out through the Straits of Florida.' },
    { id: 'chartq', q: 'Whose chart of the Gulf Stream was printed in London in 1769?',
      opts: ['Benjamin Franklin', 'Isaac Newton', 'Ada Lovelace'], right: 0,
      why: 'Benjamin Franklin\u2019s chart of the Gulf Stream was printed in London in 1769.' },
    { id: 'blueq', q: 'What is the Kuroshio named for?',
      opts: ['Its deep blue water', 'Its icebergs', 'Its tall waves'], right: 0,
      why: 'The Kuroshio, the black current, is named for the deep blue look of its waters.' },
    { id: 'japanq', q: 'Along which country does the Kuroshio flow?',
      opts: ['Japan', 'Iceland', 'Brazil'], right: 0,
      why: 'The Kuroshio flows along the southern edge of Japan.' },
    { id: 'coldq', q: 'Is the Humboldt Current warm or cold?',
      opts: ['Cold', 'Warm', 'Hot'], right: 0,
      why: 'The Humboldt Current is cold, and it cools the weather in Chile, Peru and Ecuador.' },
    { id: 'desertq', q: 'Which desert is so dry largely because of the Humboldt Current?',
      opts: ['Atacama', 'Sahara', 'Kalahari'], right: 0,
      why: 'The cold Humboldt Current is the main reason the Atacama Desert, in northern Chile, is so dry.' },
    { id: 'wayq', q: 'Which way does the Antarctic Circumpolar Current flow?',
      opts: ['West to east', 'East to west', 'North to south'], right: 0,
      why: 'The Antarctic Circumpolar Current flows from west to east, right round Antarctica.' },
    { id: 'riversq', q: 'How much water does the Antarctic Circumpolar Current carry at the Drake Passage?',
      opts: ['135 times all the rivers', 'As much as one river', 'Half a river'], right: 0,
      why: 'At the Drake Passage, the Antarctic Circumpolar Current carries about 135 times as much water as all the world\u2019s rivers.' }
  ];
  GG.OCEANCURRENTS_FACTS = [
    'The Gulf Stream is a warm and swift current in the Atlantic Ocean.',
    'The Gulf Stream is part of the North Atlantic Gyre, a great loop of currents.',
    'In winter, the warm water flowing past Florida averages at least 24 \u00b0C.',
    'Near Europe, the Gulf Stream is called the North Atlantic Current.',
    'The Kuroshio is a warm current that flows north on the west side of the North Pacific Ocean.',
    'South-east of Japan, the Kuroshio carries 65 million cubic metres of water every second.',
    'The Humboldt Current is also called the Peru Current.',
    'In the Humboldt Current, cold water rises from deep down up to the surface.',
    'The Humboldt Current cools the weather in Chile, Peru and Ecuador.',
    'The Antarctic Circumpolar Current is also called the West Wind Drift.',
    'Seen from the South Pole, the Antarctic Circumpolar Current flows clockwise.',
    'The Antarctic Circumpolar Current keeps warm ocean water away from Antarctica.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SEA = '#7ab8e0', SEAD = '#5a9ccc', LAND = '#a8cf7a', LANDD = '#7aa85a', SAND = '#e8cf8a', SANDD = '#d4b46a', ICE = '#f4f8fc', ICED = '#c8d8e8';
  var WARM = '#f0662e', BLACK = '#1c2a78', COLD = '#dcf8ff', COLDD = '#2a8ab8';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* a smooth line through pts (open), or a smooth closed shape */
  function smooth(c, pts, closed) {
    var n = pts.length, i, m;
    c.beginPath();
    if (closed) {
      m = [(pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2]; c.moveTo(m[0], m[1]);
      for (i = 0; i < n; i++) { var q = pts[(i + 1) % n]; c.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + q[0]) / 2, (pts[i][1] + q[1]) / 2); }
      c.closePath(); return;
    }
    c.moveTo(pts[0][0], pts[0][1]);
    for (i = 1; i < n - 1; i++) c.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    c.lineTo(pts[n - 1][0], pts[n - 1][1]);
  }
  function land(c, pts, col) { c.fillStyle = col || LAND; smooth(c, pts, true); c.fill(); }
  /* the point a fraction u of the way along pts, and the way it heads there */
  function along(pts, u) {
    var L = [0], i, tot;
    for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    tot = L[L.length - 1]; var d = clamp(u, 0, 1) * tot;
    for (i = 1; i < pts.length; i++) if (L[i] >= d || i === pts.length - 1) break;
    var f = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1), a = pts[i - 1], b = pts[i];
    return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, ang: Math.atan2(b[1] - a[1], b[0] - a[0]) };
  }
  /* a broad current along pts, w wide, in col, with an arrowhead at its end */
  function current(c, pts, col, w, edge) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (edge) { nib(c, edge, w + 3); smooth(c, pts.slice(0, -1).concat([along(pts, 0.94)].map(function (p) { return [p.x, p.y]; }))); c.stroke(); }
    nib(c, col, w); smooth(c, pts.slice(0, -1).concat([along(pts, 0.94)].map(function (p) { return [p.x, p.y]; }))); c.stroke();
    var e = pts[pts.length - 1], a = along(pts, 0.93).ang, h = w * 1.2;
    c.save(); c.translate(e[0], e[1]); c.rotate(a);
    if (edge) { c.fillStyle = edge; c.beginPath(); c.moveTo(2, 0); c.lineTo(-h * 1.5 - 1.5, -h - 1.5); c.lineTo(-h * 1.5 - 1.5, h + 1.5); c.closePath(); c.fill(); }
    c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.lineTo(-h * 1.5, -h); c.lineTo(-h * 1.5, h); c.closePath(); c.fill();
    c.restore();
  }
  /* the water flowing along pts: n little dashes moving with time t, sp of the way round each second */
  function flow(c, pts, t, col, n, r, sp, edge) {
    var e0 = pts[0], e1 = pts[pts.length - 1], loop = Math.abs(e0[0] - e1[0]) + Math.abs(e0[1] - e1[1]) < 0.01;
    for (var k = 0; k < n; k++) {
      var u = ((t * sp + k / n) % 1 + 1) % 1, p = along(pts, u), fade = loop ? 1 : Math.min(1, u / 0.12, (1 - u) / 0.12);
      c.save(); c.globalAlpha *= Math.max(0, fade); c.translate(p.x, p.y); c.rotate(p.ang);
      if (edge) { c.fillStyle = edge; ell(c, 0, 0, r * 1.9 + 1, r + 1); }
      c.fillStyle = col; ell(c, 0, 0, r * 1.9, r);
      c.restore();
    }
  }
  /* a white sun with rays */
  function sun(c, x, y, r) {
    nib(c, '#ffd84a', 3); for (var k = 0; k < 8; k++) { var a = k * TAU / 8; sline(c, x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3, x + Math.cos(a) * r * 1.8, y + Math.sin(a) * r * 1.8); }
    c.fillStyle = '#ffd84a'; circ(c, x, y, r);
  }
  /* the maps, in the card picture's own space (18 to 202 across, 54 to 302 down) */
  var FLORIDA = [[-80, 20], [124, 20], [124, 54], [122, 84], [114, 112], [106, 138], [104, 162], [110, 188], [112, 208], [106, 226], [98, 230], [90, 220], [84, 200], [74, 186], [58, 180], [40, 184], [-80, 180]];
  var GULFPATH = [[26, 226], [56, 238], [90, 250], [120, 244], [132, 220], [134, 188], [140, 150], [152, 112], [170, 80], [194, 58]];
  var HONSHU = [[64, 186], [100, 168], [132, 142], [156, 112], [168, 84], [172, 50]];
  var KUROPATH = [[36, 262], [70, 240], [100, 220], [136, 196], [168, 180], [202, 170]];
  function japan(c) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    nib(c, LANDD, 25); smooth(c, HONSHU); c.stroke();
    nib(c, LAND, 22); smooth(c, HONSHU); c.stroke();
    c.fillStyle = LANDD; ell(c, 50, 216, 15, 21, 0.2); ell(c, 96, 196, 15, 9, -0.4);
    c.fillStyle = LAND; ell(c, 50, 216, 13.5, 19.5, 0.2); ell(c, 96, 196, 13.5, 7.5, -0.4);
    c.fillStyle = LAND; ell(c, 196, 40, 22, 16, -0.3);
  }
  var SOUTHAM = [[118, 20], [320, 20], [320, 330], [150, 330], [140, 290], [132, 250], [124, 210], [118, 170], [112, 130], [110, 96], [114, 60]];
  var HUMPATH = [[98, 262], [94, 224], [90, 184], [86, 144], [88, 104], [96, 62]];
  function southAm(c, desert) {
    land(c, SOUTHAM, LAND);
    if (desert) { c.save(); smooth(c, SOUTHAM, true); c.clip(); land(c, [[86, 100], [146, 100], [160, 150], [150, 222], [96, 234], [88, 170]], SAND); c.fillStyle = SANDD; ell(c, 136, 150, 12, 4); ell(c, 128, 190, 10, 3.5); c.restore(); }
  }
  /* Antarctica seen from above the South Pole, its middle at (x,y), r across, with its peninsula reaching towards South America */
  function antarctica(c, x, y, r) {
    var pts = [];
    for (var i = 0; i < 24; i++) { var a = i / 24 * TAU, rr2 = r * (1 + 0.12 * Math.sin(3 * a + 0.5) + 0.07 * Math.cos(5 * a)); pts.push([x + Math.cos(a) * rr2, y + Math.sin(a) * rr2]); }
    c.fillStyle = ICED; smooth(c, pts, true); c.fill();
    c.save(); c.translate(x, y); c.fillStyle = ICED;
    c.beginPath(); c.moveTo(-r * 0.62, -r * 0.42); c.quadraticCurveTo(-r * 0.95, -r * 0.75, -r * 1.18, -r * 1.02); c.quadraticCurveTo(-r * 1.0, -r * 0.62, -r * 0.42, -r * 0.62); c.closePath(); c.fill();
    c.restore();
    c.fillStyle = ICE; c.save(); c.translate(x - 1, y - 1); c.scale(0.94, 0.94); c.translate(-x, -y); smooth(c, pts, true); c.fill(); c.restore();
    c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, x - r * 0.25, y - r * 0.2, r * 0.3, r * 0.18, -0.3);
  }
  /* arrows round a ring, clockwise on the page, r from (x,y), n of them, turned on by a (radians) */
  function ringArrows(c, x, y, r, n, a, col, w, edge) {
    for (var k = 0; k < n; k++) {
      var a0 = a + k * TAU / n, a1 = a0 + TAU / n * 0.62, pts = [];
      for (var j = 0; j <= 8; j++) { var b = a0 + (a1 - a0) * j / 8; pts.push([x + Math.cos(b) * r, y + Math.sin(b) * r]); }
      current(c, pts, col, w, edge);
    }
  }
  function ringPath(x, y, r, a) { var pts = []; for (var j = 0; j <= 48; j++) { var b = a + j / 48 * TAU; pts.push([x + Math.cos(b) * r, y + Math.sin(b) * r]); } return pts; }
  /* ---------- the pictures on the left, painted once ---------- */
  function seaBack(c, col) { c.fillStyle = col || SEA; c.fillRect(18, 54, 184, 248); }
  function waveLines(c, x0, x1, y, n, col) {
    nib(c, col || 'rgba(255,255,255,0.45)', 1.5);
    for (var i = 0; i < n; i++) { var xx = x0 + (x1 - x0) * (i + 0.5) / n; c.beginPath(); c.arc(xx, y + (i % 2) * 18, 5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'florida') {
      seaBack(c); waveLines(c, 140, 196, 200, 3); waveLines(c, 24, 70, 250, 2);
      land(c, FLORIDA);
      current(c, GULFPATH, WARM, 13, '#ffffff');
      tag(c, 'through Florida', 110, 282);
    } else if (id === 'chart') {
      backdrop(c, 18, 54, 184, 248, '#e8e0d0', '#d8ccb4');
      /* an old chart on paper: a coast, the band of the current across the sea, a compass rose and a little sailing ship */
      c.fillStyle = '#f2e4bc'; rr(c, 32, 92, 156, 160, 6); c.fill();
      nib(c, '#b8945a', 3); rr(c, 32, 92, 156, 160, 6); c.stroke();
      nib(c, '#8a6a3a', 2); smooth(c, [[46, 100], [58, 134], [52, 170], [64, 206], [56, 246]]); c.stroke();
      c.fillStyle = 'rgba(138,106,58,0.25)'; c.beginPath(); c.moveTo(32, 100); c.lineTo(46, 100); smooth(c, [[46, 100], [58, 134], [52, 170], [64, 206], [56, 246]]); c.lineTo(32, 246); c.closePath();
      c.save(); c.globalAlpha = 0.75; current(c, [[70, 236], [92, 204], [104, 170], [124, 140], [150, 120], [178, 108]], '#5a4632', 15); c.restore();
      nib(c, '#8a6a3a', 1.5); c.beginPath(); c.arc(150, 212, 15, 0, TAU); c.stroke();
      c.fillStyle = '#8a6a3a'; c.beginPath(); c.moveTo(150, 194); c.lineTo(154, 212); c.lineTo(150, 230); c.lineTo(146, 212); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(132, 212); c.lineTo(150, 208); c.lineTo(168, 212); c.lineTo(150, 216); c.closePath(); c.fill();
      c.fillStyle = '#7a5a3a'; c.beginPath(); c.moveTo(86, 166); c.lineTo(108, 166); c.lineTo(104, 172); c.lineTo(90, 172); c.closePath(); c.fill();
      nib(c, '#7a5a3a', 1.2); sline(c, 97, 166, 97, 146);
      c.fillStyle = '#fff8e8'; c.beginPath(); c.moveTo(98, 148); c.lineTo(108, 162); c.lineTo(98, 162); c.closePath(); c.fill();
      box(c, '1769', 110, 76, 70);
      tag(c, 'a chart from 1769', 110, 282);
    } else if (id === 'milder') {
      seaBack(c); waveLines(c, 30, 120, 110, 4);
      /* the coast of Europe on the right, green and sunny, with the warm water arriving */
      land(c, [[150, 20], [320, 20], [320, 330], [172, 330], [166, 260], [176, 224], [160, 190], [168, 152], [152, 118], [158, 84]]);
      current(c, [[24, 246], [60, 236], [96, 214], [124, 186], [146, 160], [160, 146]], WARM, 13, '#ffffff');
      sun(c, 182, 76, 9);
      c.fillStyle = '#f4ece0'; c.fillRect(176, 196, 20, 16); c.fillStyle = '#c84a3a'; c.beginPath(); c.moveTo(173, 197); c.lineTo(186, 186); c.lineTo(199, 197); c.closePath(); c.fill();
      c.fillStyle = '#7a5a3a'; c.fillRect(183, 203, 6, 9);
      c.fillStyle = '#5a9a3a'; circ(c, 182, 124, 9); c.fillStyle = '#7a5a3a'; c.fillRect(180, 130, 4, 10);
      var fl = [[170, 236, '#e8566a'], [184, 244, '#f4d04a'], [194, 232, '#ffffff'], [178, 256, '#b06ad8']];
      fl.forEach(function (f) { nib(c, '#5a8a3a', 1.5); sline(c, f[0], f[1], f[0], f[1] + 8); c.fillStyle = f[2]; circ(c, f[0], f[1], 3.2); c.fillStyle = '#f4d04a'; circ(c, f[0], f[1], 1.2); });
      tag(c, 'milder in Europe', 110, 282);
    } else if (id === 'deepblue') {
      backdrop(c, 18, 54, 184, 70, '#bfe0f4', '#e8f4fa');
      /* the sea, with a broad band of very deep blue water across it, and a little sailing boat */
      backdrop(c, 18, 124, 184, 178, '#7ac0e8', '#5aa8d8');
      var g = c.createLinearGradient(0, 160, 0, 236); g.addColorStop(0, 'rgba(28,42,120,0)'); g.addColorStop(0.25, BLACK); g.addColorStop(0.75, BLACK); g.addColorStop(1, 'rgba(28,42,120,0)');
      c.fillStyle = g; c.fillRect(18, 160, 184, 76);
      waveLines(c, 24, 196, 136, 6); waveLines(c, 24, 196, 186, 6, 'rgba(160,190,255,0.5)'); waveLines(c, 24, 196, 250, 6);
      c.fillStyle = '#c86a3a'; c.beginPath(); c.moveTo(126, 130); c.lineTo(164, 130); c.lineTo(158, 140); c.lineTo(132, 140); c.closePath(); c.fill();
      nib(c, '#6a4a2a', 2); sline(c, 145, 130, 145, 88);
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(147, 90); c.lineTo(166, 126); c.lineTo(147, 126); c.closePath(); c.fill();
      c.fillStyle = '#f4ece0'; c.beginPath(); c.moveTo(143, 96); c.lineTo(143, 126); c.lineTo(128, 126); c.closePath(); c.fill();
      tag(c, 'named for deep blue', 110, 282);
    } else if (id === 'japan') {
      seaBack(c); waveLines(c, 24, 90, 110, 3); waveLines(c, 120, 196, 236, 3);
      japan(c);
      current(c, KUROPATH, BLACK, 12, '#ffffff');
      tag(c, 'along Japan', 110, 282);
    } else if (id === 'twin') {
      backdrop(c, 18, 54, 184, 248, '#e4ecf4', '#d4dfec');
      /* two oceans, side by side, each with a warm current flowing north up its west side and then out across it */
      [[28, WARM], [116, BLACK]].forEach(function (P) {
        var x = P[0];
        c.save(); rr(c, x, 86, 76, 160, 8); c.clip();
        c.fillStyle = SEA; c.fillRect(x, 86, 76, 160);
        land(c, [[x - 20, 70], [x + 18, 70], [x + 22, 120], [x + 14, 170], [x + 20, 210], [x + 12, 260], [x - 20, 260]]);
        land(c, [[x + 60, 70], [x + 100, 70], [x + 100, 260], [x + 70, 260], [x + 66, 200], [x + 72, 150], [x + 62, 110]], SAND);
        current(c, [[x + 30, 236], [x + 32, 196], [x + 28, 160], [x + 34, 124], [x + 46, 104], [x + 62, 96]], P[1], 9, '#ffffff');
        c.restore();
        nib(c, '#8a9ab0', 2); rr(c, x, 86, 76, 160, 8); c.stroke();
      });
      nib(c, GOLD, 4); sline(c, 106, 156, 114, 156); sline(c, 106, 166, 114, 166);
      tag(c, 'the Pacific twin', 110, 282);
    } else if (id === 'salty') {
      seaBack(c); waveLines(c, 24, 80, 226, 2);
      southAm(c, false);
      current(c, HUMPATH, COLD, 12, COLDD);
      /* a salt shaker tipping, with only a few grains */
      c.save(); c.translate(52, 98); c.rotate(2.5);
      c.fillStyle = '#f4f4f8'; rr(c, -11, -18, 22, 32, 5); c.fill(); nib(c, '#9aa0b0', 1.5); rr(c, -11, -18, 22, 32, 5); c.stroke();
      c.fillStyle = '#b8bcc8'; rr(c, -11, -24, 22, 9, 3); c.fill();
      c.fillStyle = '#6a7080'; circ(c, -5, -20, 1.2); circ(c, 0, -20, 1.2); circ(c, 5, -20, 1.2);
      c.restore();
      c.fillStyle = '#ffffff'; c.fillRect(62, 128, 3, 3); c.fillRect(56, 140, 3, 3); c.fillRect(66, 150, 3, 3);
      tag(c, 'not very salty', 110, 282);
    } else if (id === 'cosmos') {
      backdrop(c, 18, 54, 184, 248, '#e8eef4', '#d8e2ec');
      /* a big old book called Cosmos, and a thermometer in cold water */
      c.fillStyle = '#e8dcc4'; c.fillRect(48, 108, 112, 140);
      c.fillStyle = '#2a6a4a'; rr(c, 42, 102, 112, 140, 5); c.fill();
      nib(c, '#e8c060', 2.5); rr(c, 52, 112, 92, 120, 3); c.stroke();
      words(c, 'COSMOS', 98, 160, 17, '#f4d880');
      nib(c, '#e8c060', 1.5); sline(c, 66, 182, 130, 182); sline(c, 74, 192, 122, 192);
      c.fillStyle = SEA; rr(c, 150, 200, 44, 46, 8); c.fill(); waveLines(c, 152, 192, 210, 2);
      c.fillStyle = '#ffffff'; rr(c, 166, 110, 14, 120, 7); c.fill(); nib(c, '#9aa0b0', 1.5); rr(c, 166, 110, 14, 120, 7); c.stroke();
      c.fillStyle = '#4a8ad8'; circ(c, 173, 226, 8); c.fillRect(170, 196, 6, 30);
      nib(c, '#9aa0b0', 1); for (var m = 0; m < 6; m++) sline(c, 166, 124 + m * 16, 171, 124 + m * 16);
      box(c, '1846', 110, 76, 70);
      tag(c, 'a book called Cosmos', 110, 282);
    } else if (id === 'desert') {
      backdrop(c, 18, 54, 184, 248, '#bfe0f4', '#e4f2fa');
      /* the sea on the left with the cold current flowing north; on the right, a dry desert in the sun, with no clouds over it */
      c.fillStyle = SEA; c.fillRect(18, 54, 184, 248); waveLines(c, 24, 90, 236, 3);
      land(c, SOUTHAM, SAND);
      c.fillStyle = SANDD; ell(c, 150, 200, 26, 9); ell(c, 182, 168, 22, 8); ell(c, 160, 244, 30, 10);
      c.fillStyle = '#c8a060'; ell(c, 172, 118, 18, 6); ell(c, 136, 150, 12, 4);
      sun(c, 172, 82, 10);
      c.fillStyle = '#ffffff'; ell(c, 46, 76, 16, 7); ell(c, 60, 72, 12, 7);
      current(c, HUMPATH, COLD, 12, COLDD);
      tag(c, 'keeps a desert dry', 110, 282);
    } else if (id === 'ring') {
      seaBack(c, '#4a86c4');
      antarctica(c, 110, 158, 42);
      ringArrows(c, 110, 158, 70, 6, 0.3, COLD, 9, COLDD);
      tag(c, 'a ring of water', 110, 282);
    } else if (id === 'rivers') {
      backdrop(c, 18, 54, 184, 248, '#e6eef4', '#d6e2ec');
      /* little rivers on the left, all together only a thin stream, beside the current's huge band */
      c.fillStyle = LAND; c.fillRect(18, 96, 66, 170);
      nib(c, '#4a9ad8', 2);
      for (var r = 0; r < 5; r++) { c.beginPath(); c.moveTo(24 + r * 12, 104); c.quadraticCurveTo(30 + r * 10, 150, 50, 196); c.stroke(); }
      nib(c, '#4a9ad8', 3.5); sline(c, 50, 196, 52, 262);
      c.fillStyle = '#3a7ac8'; c.fillRect(96, 96, 98, 170);
      nib(c, 'rgba(220,248,255,0.8)', 3);
      for (var j = 0; j < 5; j++) { var yy = 116 + j * 32; c.beginPath(); c.moveTo(108, yy); c.lineTo(176, yy); c.stroke(); c.fillStyle = 'rgba(220,248,255,0.8)'; c.beginPath(); c.moveTo(184, yy); c.lineTo(174, yy - 6); c.lineTo(174, yy + 6); c.closePath(); c.fill(); }
      box(c, '135', 145, 76, 60);
      box(c, '1', 51, 76, 40);
      tag(c, '135 times the rivers', 110, 282);
    } else if (id === 'oceans') {
      seaBack(c, '#4a86c4');
      /* three oceans meeting round Antarctica, each its own blue, the current flowing past all three */
      var cols = ['#3a78b8', '#5a96d0', '#4a8ac8'];
      for (var s = 0; s < 3; s++) { c.fillStyle = cols[s]; c.beginPath(); c.moveTo(110, 158); c.arc(110, 158, 260, -Math.PI / 2 + s * TAU / 3, -Math.PI / 2 + (s + 1) * TAU / 3); c.closePath(); c.fill(); }
      nib(c, 'rgba(255,255,255,0.6)', 2);
      for (s = 0; s < 3; s++) { var a = -Math.PI / 2 + s * TAU / 3; sline(c, 110 + Math.cos(a) * 82, 158 + Math.sin(a) * 82, 110 + Math.cos(a) * 200, 158 + Math.sin(a) * 200); }
      antarctica(c, 110, 158, 38);
      ringArrows(c, 110, 158, 64, 6, 0.1, COLD, 8, COLDD);
      tag(c, 'three oceans joined', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four little maps, one for each ---------- */
  var BG = '#1c4058';
  var IX = { gs: 238, ku: 284, hu: 330, ac: 376 }, IY = 86;
  var WX = { gs: 222, ku: 310, hu: 222, ac: 310 }, WY = { gs: 140, ku: 140, hu: 206, ac: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = SEA; c.fillRect(x, y, WW, WH);
    var tt = +t || 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'ac') {
      /* Antarctica from above, its water flowing right round it, clockwise */
      c.fillStyle = '#4a86c4'; c.fillRect(x, y, WW, WH);
      var cx = x + WW / 2, cy = y + WH / 2 + 1;
      antarctica(c, cx, cy, 13);
      if (lit) { c.save(); c.globalAlpha *= 0.35; nib(c, COLD, 5); c.beginPath(); c.arc(cx, cy, 23, 0, TAU); c.stroke(); c.restore(); flow(c, ringPath(cx, cy, 23, 0), tt, COLD, 10, 1.7, 0.18, COLDD); }
      else ringArrows(c, cx, cy, 23, 4, 0.3, COLD, 3.5, COLDD);
    } else {
      /* a little map, the card picture's own drawn small, with its current flowing */
      var s = 0.3, oy = k === 'ku' ? -8 : k === 'hu' ? -6 : -2, ox = k === 'hu' ? 10 : 14;
      c.save(); c.translate(x + ox - 18 * s, y + oy - 54 * s); c.scale(s, s);
      if (k === 'gs') { land(c, FLORIDA); }
      else if (k === 'ku') { japan(c); }
      else { southAm(c, true); }
      var P = k === 'gs' ? GULFPATH : k === 'ku' ? KUROPATH : HUMPATH, col = k === 'gs' ? WARM : k === 'ku' ? BLACK : COLD, ed = k === 'hu' ? COLDD : null;
      if (lit) { c.save(); c.globalAlpha *= 0.3; nib(c, col, 16); smooth(c, P); c.stroke(); c.restore(); flow(c, P, tt, col, 9, 5.5, 0.35, ed || '#ffffff'); }
      else current(c, P, col, 11, ed || '#ffffff');
      c.restore();
    }
    c.restore();
  }
  var SAY = { gs: 'round Florida, north', ku: 'past Japan, then east', hu: 'north, up the coast', ac: 'all round Antarctica' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-oceancurrents', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = SEA; c.fillRect(x - 15, y - 15, 30, 30);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'gs') { c.fillStyle = LAND; c.fillRect(x - 15, y - 15, 9, 30); current(c, [[x - 6, y + 10], [x - 2, y], [x + 2, y - 6], [x + 9, y - 10]], WARM, 4, '#ffffff'); }
    else if (k === 'ku') { nib(c, LAND, 7); sline(c, x - 12, y + 4, x + 6, y - 12); current(c, [[x - 10, y + 12], [x - 2, y + 6], [x + 6, y], [x + 12, y - 2]], BLACK, 4, '#ffffff'); }
    else if (k === 'hu') { c.fillStyle = SAND; c.fillRect(x + 4, y - 15, 12, 30); current(c, [[x - 3, y + 12], [x - 4, y + 2], [x - 3, y - 10]], COLD, 4, COLDD); }
    else { c.fillStyle = '#4a86c4'; c.fillRect(x - 15, y - 15, 30, 30); c.fillStyle = ICE; circ(c, x, y, 6); nib(c, COLD, 2.5); c.beginPath(); c.arc(x, y, 10.5, 0, TAU); c.stroke(); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which current is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.OceanCurrents = GG.dr.kit('oceancurrents', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat;
  GG.pickTable(SET, {
    key: 'oceancurrents', pre: 've', per: PER_DAY, order: order, qs: QS, facts: GG.OCEANCURRENTS_FACTS, next: 'nextCard',
    intro: 'The Gulf Stream, the Kuroshio, the Humboldt Current and the Antarctic Circumpolar Current are four of the great ocean currents, which carry seawater across the world.',
    q: 'Which current is it?',
    run: 'Off to find out\u2026', more: 'And a question about ocean currents:',
    at: 'the ocean currents board'
  });
  GG.tableBase(SET, { label: ['OCEAN CURRENTS', 'ocean currents board'], prompt: ['Tap to look at ocean currents', 'Tap to look at today\u2019s ocean current cards'], spot: [327, 1180, 300, 14, true, 2], key: 'oceancurrents', pre: 've', hint: 'Near here there is an ocean currents board. Is each card about the Gulf Stream, the Kuroshio, the Humboldt Current or the Antarctic Circumpolar Current?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a map and a warm current. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = SEA; c.fillRect(-15, -47, 30, 28);
      c.fillStyle = LAND; c.fillRect(-15, -47, 8, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      current(c, [[-6, -22], [-3, -32], [2, -38], [10, -42]], WARM, 3.5, '#ffffff');
    }], draw: ['ve-stage', GG.dr.scene(SET, 'screen-oceancurrents', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
