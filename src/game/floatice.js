/* Guin's Garden - v1.312: Sea ice, iceberg or ice shelf?

   A floating ice board: on the left of the card, a picture about one of
   three kinds of ice that float in the polar seas, like tiny crystals in
   dark water, a great liner in 1912 or a grand piano beside a chunk of
   ice; on the right, a polar coast cut through at the waterline, with an
   ice shelf reaching out from the land, an iceberg and a thin sheet of sea
   ice, where the card's ice lights up in gold. Each day three cards come
   up, one at a time, out of twelve, and she says which ice the card is
   about: sea ice, an iceberg or an ice shelf. The glacier table has an
   ice sheet and icebergs breaking off a tidewater glacier, but no table
   tells floating ice apart.
   Every fact was checked (December 2026):
   - NASA Earth Observatory, "Sea ice": sea ice is frozen seawater that
     floats on the ocean surface; icebergs are not sea ice, they are
     floating fragments of glaciers or ice shelves; ice shelves partly rest
     on land and partly float; seawater first forms tiny crystals just
     millimetres wide called frazil, and in calm seas thin sheets so smooth
     they look oily, called nilas; ice stops thickening through heat loss
     at 3 to 4 metres (10 to 13 feet), after which it grows only by
     collisions and ridge-building; Arctic sea ice reaches its maximum
     extent each March and its minimum each September.
   - NOAA National Ocean Service, "What is an iceberg?": ice that broke
     off from glaciers or shelf ice and is floating in open water; bergy
     bits are medium to large fragments; growlers are smaller fragments,
     roughly the size of a truck or a grand piano.
   - NOAA JetStream, "Icebergs": icebergs are blocks of fresh-water ice
     that break off from glaciers; the Titanic struck an iceberg in the
     North Atlantic late on 14 April 1912; U.S. Coast Guard ice patrols
     began after it sank.
   - U.S. Coast Guard Navigation Center, International Ice Patrol: the
     sinking of the Titanic on 15 April 1912 established the International
     Ice Patrol, which monitors the iceberg danger in the North Atlantic.
   - USGS: ninety per cent of an iceberg is below the waterline.
   - National Snow and Ice Data Center, "Ice shelves": extensions of thick
     land ice that flow out over a cold coastal ocean, 50 to 600 metres
     (160 to 2,000 feet) thick; most fringe the Antarctic coast, which has
     15 major ice shelf areas; the largest are as big as Texas or France.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.floatice = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(10,26,44,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7215;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sea', name: 'Sea ice', short: 'Sea ice', secret: 'Frozen seawater' },
    { id: 'berg', name: 'Iceberg', short: 'Iceberg', secret: 'A broken-off piece' },
    { id: 'shelf', name: 'Ice shelf', short: 'Ice shelf', secret: 'Land ice, afloat' }
  ];
  var CARDS = [
    { id: 'frozen', k: 'sea', name: 'The sea, frozen', ask: 'It is seawater that has frozen right where it is, floating on the ocean.',
      says: 'Sea ice! Sea ice is frozen seawater, floating on the ocean.' },
    { id: 'frazil', k: 'sea', name: 'Tiny crystals first', ask: 'It starts as tiny crystals of ice just millimetres wide, called frazil.',
      says: 'Sea ice! Sea ice starts as tiny crystals called frazil.' },
    { id: 'march', k: 'sea', name: 'Most in March', ask: 'In the Arctic it covers the most sea each March and the least each September.',
      says: 'Sea ice! Arctic sea ice is biggest in March and smallest in September.' },
    { id: 'ridges', k: 'sea', name: 'Piled into ridges', ask: 'The cold stops making it thicker at about 3 or 4 metres, but pieces crash together and pile up into ridges.',
      says: 'Sea ice! Sea ice grows 3 or 4 metres thick, then piles up into ridges.' },
    { id: 'fresh', k: 'berg', name: 'Fresh water, afloat', ask: 'It is a piece of a glacier that broke off and now floats in open water. It is made of fresh water.',
      says: 'Iceberg! Icebergs are pieces of glaciers, made of fresh water.' },
    { id: 'ninety', k: 'berg', name: 'Mostly out of sight', ask: 'Ninety per cent of it is hidden below the waterline.',
      says: 'Iceberg! Nine tenths of an iceberg is below the waterline.' },
    { id: 'liner', k: 'berg', name: 'A liner in 1912', ask: 'Late on 14 April 1912, a great liner struck one in the North Atlantic.',
      says: 'Iceberg! The Titanic struck an iceberg on 14 April 1912.' },
    { id: 'growler', k: 'berg', name: 'Called growlers', ask: 'Its smallest pieces, about the size of a lorry or a grand piano, are called growlers.',
      says: 'Iceberg! The smallest bits of an iceberg are called growlers.' },
    { id: 'onland', k: 'shelf', name: 'Partly on land', ask: 'It rests partly on land and partly floats on the sea.',
      says: 'Ice shelf! An ice shelf rests partly on land and partly floats.' },
    { id: 'france', k: 'shelf', name: 'As big as France', ask: 'The biggest ones, in Antarctica, are as big as France.',
      says: 'Ice shelf! The biggest ice shelves are as big as France.' },
    { id: 'deep', k: 'shelf', name: '600 metres thick', ask: 'It can be up to 600 metres (2,000 feet) thick, and reach far out over the sea from the coast.',
      says: 'Ice shelf! Ice shelves can be 600 metres thick.' },
    { id: 'fringe', k: 'shelf', name: 'Round Antarctica', ask: 'Most of them fringe the coast of Antarctica, which has 15 big areas of them.',
      says: 'Ice shelf! Most ice shelves fringe the coast of Antarctica.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'what', q: 'What is sea ice?',
      opts: ['Frozen seawater', 'Fallen snow', 'A broken glacier'], right: 0,
      why: 'Sea ice is seawater that has frozen, floating on the ocean.' },
    { id: 'berg', q: 'Where do icebergs come from?',
      opts: ['Glaciers and ice shelves', 'Frozen rain', 'Frozen seawater'], right: 0,
      why: 'Icebergs are pieces of glaciers or ice shelves that broke off and float in open water.' },
    { id: 'under', q: 'How much of an iceberg is below the waterline?',
      opts: ['About nine tenths', 'About half', 'None of it'], right: 0,
      why: 'Ninety per cent of an iceberg is below the waterline.' },
    { id: 'shelf', q: 'Which rests partly on land and partly floats?',
      opts: ['An ice shelf', 'An iceberg', 'Sea ice'], right: 0,
      why: 'An ice shelf rests partly on land and partly floats on the sea.' },
    { id: 'march', q: 'When does Arctic sea ice cover the most sea?',
      opts: ['In March', 'In September', 'In June'], right: 0,
      why: 'Arctic sea ice usually covers the most sea each March and the least each September.' },
    { id: 'growl', q: 'What are the smallest pieces of an iceberg called?',
      opts: ['Growlers', 'Snowballs', 'Pebbles'], right: 0,
      why: 'The smallest pieces, about the size of a lorry or a grand piano, are called growlers.' },
    { id: 'patrol', q: 'What began after the Titanic sank in 1912?',
      opts: ['The International Ice Patrol', 'The first ships to sail', 'Maps of the sea'], right: 0,
      why: 'The International Ice Patrol, which watches for icebergs in the North Atlantic, was set up because the Titanic sank.' },
    { id: 'frazil', q: 'What are the tiny first crystals of sea ice called?',
      opts: ['Frazil', 'Snowflakes', 'Hail'], right: 0,
      why: 'Sea ice starts as tiny crystals of ice just millimetres wide, called frazil.' }
  ];
  GG.FLOATICE_FACTS = [
    'Sea ice is seawater that has frozen. It floats on the ocean surface.',
    'Sea ice starts as tiny crystals just millimetres wide, called frazil. In calm water they join into thin sheets so smooth they look oily, called nilas.',
    'The cold stops making sea ice thicker at about 3 to 4 metres (10 to 13 feet). After that it grows only where pieces crash together and pile up into ridges.',
    'Arctic sea ice usually covers the most sea each March and the least each September.',
    'Icebergs are not sea ice. They are pieces of glaciers or ice shelves that broke off and float in open water, and they are made of fresh water.',
    'Ninety per cent of an iceberg is below the waterline.',
    'Middling pieces of iceberg are called bergy bits. Smaller ones, about the size of a lorry or a grand piano, are called growlers.',
    'The Titanic struck an iceberg in the North Atlantic late on 14 April 1912. Because it sank, the International Ice Patrol was set up to watch for icebergs there.',
    'An ice shelf is thick land ice that has flowed out over the sea: it rests partly on land and partly floats. Ice shelves are 50 to 600 metres (160 to 2,000 feet) thick.',
    'Most ice shelves fringe the coast of Antarctica, which has 15 major ice shelf areas. The biggest are as big as Texas or France.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var ICE = '#eef6fb', ICE2 = '#c4dcea', DEEP = '#1e4a72', SKY = '#0e2236';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function waves(c, x0, x1, y, col) {
    nib(c, col || 'rgba(255,255,255,0.25)', 1.5);
    for (var x = x0; x < x1; x += 22) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 5, y - 3, x + 10, y); c.stroke(); }
  }
  /* an iceberg cut through at the waterline y: a little peak above, nine
     tenths below; s scales it */
  var BERG_UP = [-14, 0, -8, -16, -2, -10, 4, -22, 10, -8, 16, 0];
  var BERG_DN = [-24, 0, 26, 0, 34, 22, 26, 54, 4, 66, -20, 56, -32, 26];
  function berg(c, x, y, s, under) {
    var i, P = [];
    if (under !== false) {
      for (i = 0; i < BERG_DN.length; i += 2) P.push(x + BERG_DN[i] * s, y + BERG_DN[i + 1] * s);
      c.fillStyle = 'rgba(196,220,234,0.55)'; poly(c, P);
    }
    P = []; for (i = 0; i < BERG_UP.length; i += 2) P.push(x + BERG_UP[i] * s, y + BERG_UP[i + 1] * s);
    c.fillStyle = ICE; poly(c, P);
    c.fillStyle = ICE2; poly(c, [x + 4 * s, y - 22 * s, x + 10 * s, y - 8 * s, x + 16 * s, y, x + 6 * s, y]);
  }
  /* a liner of about 1912: a long dark hull, a white top and four funnels */
  function liner(c, x, y, s) {
    c.fillStyle = '#1a1a22'; poly(c, [x - 60 * s, y - 10 * s, x + 64 * s, y - 10 * s, x + 56 * s, y + 6 * s, x - 54 * s, y + 6 * s]);
    c.fillStyle = '#e8e4dc'; c.fillRect(x - 44 * s, y - 18 * s, 92 * s, 8 * s);
    for (var i = 0; i < 4; i++) {
      var fx = x - 30 * s + i * 20 * s;
      c.fillStyle = '#d8a040'; c.fillRect(fx, y - 34 * s, 8 * s, 16 * s);
      c.fillStyle = '#1a1a22'; c.fillRect(fx, y - 34 * s, 8 * s, 4 * s);
    }
    c.fillStyle = '#ffe9a0'; for (i = 0; i < 9; i++) c.fillRect(x - 40 * s + i * 10 * s, y - 15 * s, 3 * s, 3 * s);
  }
  /* a grand piano from the side, lid up */
  function piano(c, x, y, s) {
    c.fillStyle = '#16161c';
    c.beginPath(); c.moveTo(x - 30 * s, y - 20 * s); c.lineTo(x + 6 * s, y - 20 * s); c.quadraticCurveTo(x + 34 * s, y - 20 * s, x + 34 * s, y - 8 * s); c.lineTo(x + 34 * s, y - 4 * s); c.lineTo(x - 30 * s, y - 4 * s); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x - 26 * s, y - 20 * s); c.lineTo(x + 30 * s, y - 44 * s); c.lineTo(x + 32 * s, y - 40 * s); c.lineTo(x - 22 * s, y - 20 * s); c.closePath(); c.fill();
    c.fillRect(x - 28 * s, y - 4 * s, 4 * s, 20 * s); c.fillRect(x + 28 * s, y - 4 * s, 4 * s, 20 * s);
    c.fillStyle = '#f4f0e8'; c.fillRect(x - 34 * s, y - 14 * s, 8 * s, 4 * s);
  }
  /* a person standing, for size */
  function person(c, x, y, h) {
    c.fillStyle = '#e05a3a'; c.fillRect(x - h * 0.12, y - h * 0.78, h * 0.24, h * 0.42);
    c.fillStyle = '#2a3a5a'; c.fillRect(x - h * 0.11, y - h * 0.36, h * 0.09, h * 0.36); c.fillRect(x + h * 0.02, y - h * 0.36, h * 0.09, h * 0.36);
    c.fillStyle = '#f0c8a0'; circ(c, x, y - h * 0.88, h * 0.11);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { frozen: '#9cc8e6', frazil: '#0c1c2e', march: '#10243a', ridges: '#a8cce4', fresh: '#9cc8e6', ninety: '#123a5e', liner: '#060c1c', growler: '#7ab0d4',
    onland: '#0e2236', france: '#10243a', deep: '#0e2236', fringe: '#10243a' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (id === 'frozen') {
      /* a frozen sea seen from a ship's deck: white floes, dark cracks of water */
      c.fillStyle = DEEP; c.fillRect(18, 150, 184, 152);
      var F = [[18, 160, 90, 156, 110, 190, 30, 210], [100, 164, 202, 158, 202, 200, 124, 196], [18, 220, 70, 214, 96, 260, 18, 268], [86, 210, 150, 206, 170, 250, 104, 256], [160, 214, 202, 210, 202, 262, 178, 258], [18, 276, 120, 270, 132, 302, 18, 302], [130, 266, 202, 270, 202, 302, 142, 302]];
      F.forEach(function (p) { c.fillStyle = ICE; poly(c, p); c.fillStyle = ICE2; poly(c, [p[4], p[5], p[6], p[7], (p[4] + p[6]) / 2, (p[5] + p[7]) / 2 - 4]); });
      c.fillStyle = '#e8f2f8'; c.fillRect(18, 140, 184, 12);
    } else if (id === 'frazil') {
      /* through a lens: tiny crystals of ice in dark water, and a ruler in millimetres */
      c.fillStyle = '#1e4a72'; circ(c, 110, 160, 80);
      c.save(); c.beginPath(); c.arc(110, 160, 78, 0, TAU); c.clip();
      for (i = 0; i < 46; i++) {
        x = 40 + ((i * 53) % 140); y = 90 + ((i * 37) % 140);
        c.fillStyle = 'rgba(238,246,251,0.9)'; ell(c, x, y, 5, 2);
        nib(c, 'rgba(238,246,251,0.6)', 1); sline(c, x - 7, y, x + 7, y);
      }
      c.restore();
      nib(c, '#c8ccd4', 6); c.beginPath(); c.arc(110, 160, 80, 0, TAU); c.stroke();
      rect(c, '#f2e8c8', 30, 262, 160, 26);
      nib(c, '#3a3020', 1.5); for (i = 0; i <= 15; i++) sline(c, 38 + i * 9.6, 262, 38 + i * 9.6, i % 5 ? 270 : 276);
      c.fillStyle = '#3a3020'; c.fillText('mm', 172, 280);
    } else if (id === 'march') {
      /* the Arctic seen from above in March and in September: the white grows and shrinks */
      [[66, 'March', 46], [154, 'September', 26]].forEach(function (m) {
        c.fillStyle = '#2a5a86'; circ(c, m[0], 150, 40);
        c.fillStyle = ICE; ell(c, m[0], 150, m[2] * 0.8, m[2] * 0.72);
        nib(c, '#c8d8e4', 2); c.beginPath(); c.arc(m[0], 150, 40, 0, TAU); c.stroke();
        c.fillStyle = '#f4f8fa'; c.fillText(m[1], m[0], 210);
      });
      nib(c, '#ffd84a', 3); sline(c, 98, 250, 122, 250); c.fillStyle = '#ffd84a'; poly(c, [122, 244, 132, 250, 122, 256]);
      c.fillStyle = '#c8d8e4'; c.fillText('most', 66, 250); c.fillText('least', 160, 250);
    } else if (id === 'ridges') {
      /* a flat sheet of sea ice, a person for size, and a ridge where pieces piled up */
      c.fillStyle = '#5a8ab0'; c.fillRect(18, 224, 184, 78);
      c.fillStyle = ICE; c.fillRect(18, 200, 184, 24);
      c.fillStyle = ICE2; c.fillRect(18, 216, 184, 8);
      /* the ridge: blocks of broken ice, tilted and piled up */
      var B = [[118, 200, 0.5], [134, 196, -0.4], [150, 190, 0.3], [166, 194, -0.6], [182, 200, 0.4], [142, 178, -0.2], [160, 172, 0.5], [128, 184, 0.7]];
      B.forEach(function (b, j) {
        c.save(); c.translate(b[0], b[1]); c.rotate(b[2]);
        c.fillStyle = j % 2 ? ICE : '#ffffff'; c.fillRect(-12, -9, 24, 12);
        c.fillStyle = ICE2; c.fillRect(-12, 0, 24, 3);
        c.restore();
      });
      person(c, 60, 200, 34);
    } else if (id === 'fresh') {
      /* a glacier reaching the sea, and a piece that broke off floating away */
      c.fillStyle = DEEP; c.fillRect(18, 214, 184, 88);
      c.fillStyle = '#6a6a72'; poly(c, [18, 214, 18, 100, 60, 90, 80, 214]);
      c.fillStyle = ICE; poly(c, [18, 120, 70, 112, 104, 150, 104, 214, 18, 214]);
      c.fillStyle = ICE2; poly(c, [70, 112, 104, 150, 104, 214, 92, 214, 88, 150]);
      berg(c, 158, 214, 1.4, true);
      waves(c, 110, 202, 230);
      /* a water drop: fresh water */
      c.fillStyle = '#8ad0ff'; c.beginPath(); c.moveTo(166, 92); c.quadraticCurveTo(180, 116, 166, 124); c.quadraticCurveTo(152, 116, 166, 92); c.fill();
    } else if (id === 'ninety') {
      /* an iceberg cut through at the waterline: a little above, most below */
      c.fillStyle = '#244a6a'; c.fillRect(18, 54, 184, 64);
      c.fillStyle = '#1a5480'; c.fillRect(18, 118, 184, 184);
      berg(c, 110, 118, 2.6, true);
      nib(c, 'rgba(255,255,255,0.7)', 2); sline(c, 18, 118, 202, 118);
    } else if (id === 'liner') {
      /* a starry night on the North Atlantic: a great liner and an iceberg ahead */
      c.fillStyle = '#ffffff'; for (i = 0; i < 26; i++) { var hx = Math.sin(i * 12.9898) * 43758.5453, hy = Math.sin(i * 78.233) * 12345.6789; circ(c, 24 + (hx - Math.floor(hx)) * 176, 62 + (hy - Math.floor(hy)) * 110, i % 4 ? 1 : 1.8); }
      c.fillStyle = '#0c1a30'; c.fillRect(18, 216, 184, 86);
      liner(c, 76, 216, 0.95);
      berg(c, 172, 216, 1.3, false);
      waves(c, 18, 202, 236, 'rgba(255,255,255,0.18)');
    } else if (id === 'growler') {
      /* a grand piano beside a small chunk of ice in the water: about the same size */
      c.fillStyle = '#b88a5a'; c.fillRect(18, 220, 90, 82); nib(c, 'rgba(90,60,30,0.4)', 1.5); for (i = 0; i < 4; i++) sline(c, 18, 236 + i * 18, 108, 236 + i * 18);
      piano(c, 64, 220, 1.1);
      c.fillStyle = DEEP; c.fillRect(108, 214, 94, 88);
      berg(c, 156, 214, 1.05, true);
      waves(c, 112, 202, 228);
    } else if (id === 'onland') {
      /* land under the ice on the left, and the ice reaching out over the sea */
      c.fillStyle = DEEP; c.fillRect(18, 190, 184, 112);
      c.fillStyle = '#5a5048'; poly(c, [18, 302, 18, 150, 70, 162, 110, 230, 110, 302]);
      c.fillStyle = ICE; poly(c, [18, 120, 80, 130, 120, 160, 202, 164, 202, 212, 110, 214, 70, 162, 18, 150]);
      c.fillStyle = ICE2; poly(c, [110, 214, 202, 212, 202, 196, 112, 198]);
      nib(c, GOLD, 2.5); c.setLineDash([5, 5]); sline(c, 110, 150, 110, 240); c.setLineDash([]);
      waves(c, 120, 202, 232);
    } else if (id === 'france') {
      /* Antarctica, a big ice shelf in a bay of it, and a dotted France-sized six-sided shape beside it for size */
      c.fillStyle = '#2a5a86'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = ICE; poly(c, [30, 96, 90, 80, 140, 98, 150, 150, 136, 214, 80, 236, 34, 200, 24, 140]);
      c.fillStyle = '#cfe6f2'; poly(c, [90, 130, 136, 124, 146, 168, 96, 176]);
      nib(c, GOLD, 3); c.beginPath(); c.moveTo(90, 130); c.lineTo(136, 124); c.lineTo(146, 168); c.lineTo(96, 176); c.closePath(); c.stroke();
      nib(c, '#ffffff', 2.5); c.setLineDash([4, 4]);
      c.beginPath(); for (i = 0; i < 6; i++) { var a = i * TAU / 6; c[i ? 'lineTo' : 'moveTo'](166 + Math.cos(a) * 26, 250 + Math.sin(a) * 26); } c.closePath(); c.stroke();
      c.setLineDash([]);
      c.fillStyle = '#ffffff'; c.fillText('France', 166, 290);
    } else if (id === 'deep') {
      /* a very thick slab of floating ice and a measuring pole beside it */
      c.fillStyle = '#163a5c'; c.fillRect(18, 54, 184, 40);
      c.fillStyle = DEEP; c.fillRect(18, 94, 184, 208);
      c.fillStyle = ICE; c.fillRect(18, 70, 130, 40);
      c.fillStyle = 'rgba(196,220,234,0.8)'; c.fillRect(18, 110, 130, 170);
      nib(c, 'rgba(255,255,255,0.7)', 2); sline(c, 18, 94, 202, 94);
      rect(c, '#f2e8c8', 160, 70, 16, 210);
      nib(c, '#3a3020', 1.5); for (i = 0; i <= 6; i++) sline(c, 160, 70 + i * 35, 170, 70 + i * 35);
      c.fillStyle = '#f4f8fa'; c.textAlign = 'left'; c.fillText('600 m', 140, 296); c.textAlign = 'center';
    } else if (id === 'fringe') {
      /* Antarctica from above, with pale ice shelves round its coast */
      c.fillStyle = '#2a5a86'; c.fillRect(18, 54, 184, 248);
      var P = [110, 92, 150, 104, 178, 140, 184, 186, 162, 230, 120, 258, 74, 244, 44, 204, 38, 152, 66, 108];
      c.fillStyle = '#cfe6f2';
      for (i = 0; i < P.length; i += 2) { if ((i / 2) % 2 === 0) ell(c, P[i] + (P[i] - 110) * 0.12, P[i + 1] + (P[i + 1] - 176) * 0.12, 16, 11); }
      c.fillStyle = ICE; poly(c, P);
    }
    c.restore();
  }

  /* ---------- the board on the right: a polar coast cut through at the waterline ---------- */
  var BG = '#0e2236';
  var IX = { sea: 262, berg: 308, shelf: 354 }, IY = 86;
  var WL = 200;
  var SHELF = [218, 150, 236, 152, 300, 186, 300, 222, 252, 226, 218, 214], LAND = [218, 272, 218, 156, 236, 160, 262, 272];
  var SEA = [350, 197, 398, 197, 398, 203, 350, 203];
  function scene(c, on) {
    c.fillStyle = '#123050'; c.fillRect(218, 136, 180, WL - 136);
    c.fillStyle = DEEP; c.fillRect(218, WL, 180, 272 - WL);
    c.fillStyle = '#5a5048'; poly(c, LAND);
    c.fillStyle = on === 'shelf' ? '#fff6d0' : ICE; poly(c, SHELF);
    c.fillStyle = ICE2; poly(c, [252, 226, 300, 222, 300, 214, 254, 218]);
    berg(c, 326, WL, 0.85, true);
    c.fillStyle = ICE; poly(c, SEA); c.fillStyle = ICE2; c.fillRect(350, 201, 48, 2);
    c.fillStyle = DEEP; c.fillRect(372, 196, 3, 8);
    waves(c, 304, 398, WL + 12);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-floatice', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.save(); e2.beginPath(); e2.rect(218, 136, 180, 136); e2.clip();
      e2.globalAlpha = 0.7; scene(e2, null);
      e2.restore(); e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), i, P;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    nib(c, GOLD, 3);
    if (k === 'shelf') { P = SHELF; }
    else if (k === 'sea') { P = SEA; }
    else { P = []; for (i = 0; i < BERG_UP.length; i += 2) P.push(326 + BERG_UP[i] * 0.85, WL + BERG_UP[i + 1] * 0.85); for (i = BERG_DN.length - 2; i >= 0; i -= 2) P.push(326 + BERG_DN[i] * 0.85, WL + BERG_DN[i + 1] * 0.85); }
    c.fillStyle = 'rgba(255,216,74,' + (0.22 + 0.06 * Math.sin(t * 4)) + ')';
    c.beginPath(); c.moveTo(P[0], P[1]); for (i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); c.stroke();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef4f8'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { sea: 'frozen seawater', berg: 'a broken-off piece', shelf: 'land ice, afloat' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = '#2a5a86'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    c.fillStyle = DEEP; c.fillRect(x - 15, y + 2, 30, 14);
    if (k === 'sea') { c.fillStyle = ICE; c.fillRect(x - 15, y - 1, 13, 4); c.fillRect(x + 1, y - 1, 14, 4); }
    else if (k === 'berg') { berg(c, x, y + 2, 0.42, true); }
    else { c.fillStyle = '#5a5048'; poly(c, [x - 15, y + 16, x - 15, y - 6, x - 6, y + 16]); c.fillStyle = ICE; poly(c, [x - 15, y - 10, x - 8, y - 8, x + 12, y - 1, x + 12, y + 6, x - 15, y + 4]); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FloatIce = GG.dr.kit('floatice', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'floatice', pre: 'fi', per: PER_DAY, order: order, qs: QS, facts: GG.FLOATICE_FACTS, next: 'nextCard',
    intro: 'Three kinds of ice float in the polar seas. Sea ice is the sea itself, frozen. An iceberg is a piece of a glacier that broke off. An ice shelf is land ice that has flowed out over the sea.',
    q: 'Which ice is the card about?',
    run: 'Watch the coast\u2026', more: 'And a question about floating ice:',
    at: 'the floating ice board'
  });
  GG.tableBase(SET, { label: ['ICE', 'floating ice board'], prompt: ['Tap to look at ice that floats', 'Tap to look at today\u2019s floating ice cards'], spot: [239, 300, -1180, 13, true, 2], key: 'floatice', pre: 'fi', hint: 'Near here there is a floating ice board. Is each card about sea ice, an iceberg or an ice shelf?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark blue board on a stand, with an iceberg. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#123050'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = DEEP; c.fillRect(-18, -30, 36, 14);
      berg(c, 0, -30, 0.5, true);
    }], draw: ['fi-stage', GG.dr.scene(SET, 'screen-floatice', BG, '#eef4f8', '#f4f8fa', '#eef4f8', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
