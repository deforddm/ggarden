/* Guin's Garden - v1.140: Three kinds of rock.

   A table with a shelf of rocks. Each day three rocks come down, one at a
   time, one of each kind: igneous (granite, basalt, obsidian or pumice),
   sedimentary (sandstone, limestone or chalk) or metamorphic (marble, slate
   or gneiss). She looks at the rock and says what kind it is, then watches
   how it was made: magma or lava cooling, layers settling and being
   pressed, or an older rock changed by heat and pressure.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "How can we identify different
     types of rock?": metamorphic rock is formed when heat and pressure
     inside the Earth change igneous and sedimentary rock; sedimentary rock
     is formed when pressure from layers of sediment causes the sediment to
     compact and cement; igneous rock is formed when magma or lava cools; a
     geologist is a scientist who studies rocks.
   - British Geological Survey, "Rocks and minerals": igneous rocks form by
     the cooling of magma; slow cooling underground lets granite's crystals
     grow quite large and easily seen, and rapid cooling at the surface
     gives small crystals; sedimentary rocks form from sediment deposited
     in layers (strata) that are compacted and cemented; a sandstone is a
     sedimentary rock; shells compressed together form limestone; when
     limestone is metamorphosed it becomes harder and more crystalline and
     changes into marble; shale may change into slate.
   - Wellcome Explorify, "Rocks: tackle the tricky bits": igneous rocks are
     made of interlocking crystals that fit tightly together; coarse grains
     in granite (slow cooling) and grains too fine to see without a lens in
     basalt (fast cooling, as are obsidian's); sedimentary rocks are made
     from broken fragments or grains of older rock, often in layers;
     metamorphic slate forms from shale, marble from limestone and gneiss
     from granite; rocks are made of one or more minerals.
   - Royal Geographical Society, "A guide to rock types": granite, basalt,
     obsidian and pumice are igneous; limestone, chalk, sandstone and shale
     are sedimentary; slate, marble, schist and gneiss are metamorphic;
     slate's layers can be easily split apart.
   - geology.com, "Chalk": chalk is a variety of limestone made mainly of
     the shells of tiny marine animals and the remains of marine algae,
     settled on the sea floor; usually white or light grey; the White
     Cliffs of Dover are chalk. "Gneiss": a banded metamorphic rock, with
     light and dark bands; granite can change into gneiss under heat and
     pressure. Merriam-Webster, "gneiss": pronounced like "nice". Obsidian
     and pumice as in rocks.js (v1.33): obsidian is lava
     that cooled so fast no crystals formed; pumice is frothy, gassy lava
     that cooled so fast its bubbles were trapped.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.rocktypes = { days, right (days with all three right),
   best, day, got (that day's answers: rock id -> 'igneous', 'sedimentary'
   or 'metamorphic'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the growing box */
  var WAIT = 2055;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var KINDS = [
    { id: 'igneous', name: 'Igneous' },
    { id: 'sedimentary', name: 'Sedimentary' },
    { id: 'metamorphic', name: 'Metamorphic' }
  ];
  /* how: what the picture of how it was made shows */
  var ROCKS = [
    { id: 'granite', name: 'Granite', kind: 'igneous', how: 'deep',
      ask: 'Granite: big, speckled crystals of pink, white and black, fitted tightly together.',
      says: 'Igneous! Granite formed from magma that cooled slowly, deep underground, so its crystals had time to grow big.',
      cap: 'Magma cools slowly, deep underground' },
    { id: 'basalt', name: 'Basalt', kind: 'igneous', how: 'lava',
      ask: 'Basalt: dark and hard, with grains too tiny to see without a hand lens.',
      says: 'Igneous! Basalt formed from lava that cooled quickly at the surface, so its crystals stayed too small to see.',
      cap: 'Lava cools quickly at the surface' },
    { id: 'obsidian', name: 'Obsidian', kind: 'igneous', how: 'lava',
      ask: 'Obsidian: shiny black glass, with no grains or crystals at all.',
      says: 'Igneous! Obsidian is lava that cooled so fast that no crystals had time to form, so it is a natural glass.',
      cap: 'Lava cools very fast, too fast for crystals' },
    { id: 'pumice', name: 'Pumice', kind: 'igneous', how: 'froth',
      ask: 'Pumice: pale, very light for its size, and full of tiny holes.',
      says: 'Igneous! Pumice formed when frothy, gassy lava cooled so fast that its bubbles were trapped inside.',
      cap: 'Frothy lava cools fast, trapping bubbles' },
    { id: 'sandstone', name: 'Sandstone', kind: 'sedimentary', how: 'sand',
      ask: 'Sandstone: gritty grains of sand, in stripes of slightly different colours.',
      says: 'Sedimentary! Sandstone is made of grains of sand that settled in layers, then were pressed and cemented together.',
      cap: 'Sand settles in layers, then is pressed together' },
    { id: 'limestone', name: 'Limestone', kind: 'sedimentary', how: 'shells',
      ask: 'Limestone: pale grey, with the shapes of old shells in it.',
      says: 'Sedimentary! Limestone is often made of shells that piled up on the sea floor and were pressed together.',
      cap: 'Shells pile up on the sea floor, then are pressed together' },
    { id: 'chalk', name: 'Chalk', kind: 'sedimentary', how: 'tiny',
      ask: 'Chalk: white and very fine, like the White Cliffs of Dover.',
      says: 'Sedimentary! Chalk is a kind of limestone, made from the tiny shells of sea creatures that settled on the sea floor.',
      cap: 'Tiny shells settle on the sea floor, layer on layer' },
    { id: 'marble', name: 'Marble', kind: 'metamorphic', how: 'change', from: 'limestone',
      ask: 'Marble: pale and hard, made of crystals packed tightly together.',
      says: 'Metamorphic! Marble was once limestone. Heat and pressure deep underground made it harder and full of crystals.',
      cap: 'Heat and pressure change limestone into marble' },
    { id: 'slate', name: 'Slate', kind: 'metamorphic', how: 'change', from: 'shale',
      ask: 'Slate: dark grey and hard, in thin, flat layers that split apart easily.',
      says: 'Metamorphic! Slate was once shale, a rock made of mud. Heat and pressure changed it into slate.',
      cap: 'Heat and pressure change shale into slate' },
    { id: 'gneiss', name: 'Gneiss', kind: 'metamorphic', how: 'change', from: 'granite',
      ask: 'Gneiss (say \u201cnice\u201d): crystals in bands of light and dark, like stripes.',
      says: 'Metamorphic! Some gneiss was once granite. Heat and pressure squeezed its crystals into light and dark bands.',
      cap: 'Heat and pressure change granite into gneiss' }
  ];
  /* the picture plays for this long, then it holds */
  var RUN = 3.6, HOLD = 2.4;

  var QS = [
    { id: 'igneous', q: 'How does igneous rock form?',
      opts: ['When magma or lava cools and hardens', 'When layers of sand are pressed together', 'When an old rock is heated and squeezed'], right: 0,
      why: 'Igneous rock forms when magma or lava cools.' },
    { id: 'sedim', q: 'How does sedimentary rock form?',
      opts: ['Layers of sediment are pressed and cemented', 'Lava cools quickly at the surface of the ground', 'Heat inside the Earth melts an older rock'], right: 0,
      why: 'Sedimentary rock forms when layers of sediment, such as sand, mud or shells, are pressed and cemented together.' },
    { id: 'meta', q: 'How does metamorphic rock form?',
      opts: ['Heat and pressure change an older rock', 'Sand settles at the bottom of a lake', 'Lava flows out of a volcano and cools'], right: 0,
      why: 'Metamorphic rock forms when heat and pressure inside the Earth change an older rock.' },
    { id: 'geol', q: 'What kind of scientist studies rocks?',
      opts: ['A geologist', 'A botanist', 'An astronomer'], right: 0,
      why: 'A geologist is a scientist who studies rocks. A botanist studies plants, and an astronomer studies stars and planets.' },
    { id: 'crystal', q: 'Why does granite have big crystals?',
      opts: ['Its magma cooled slowly, deep underground', 'It was squeezed flat under heavy layers', 'Its lava cooled very fast in the open air'], right: 0,
      why: 'Granite\u2019s magma cooled slowly, deep underground, so its crystals had time to grow big.' },
    { id: 'marble', q: 'Which rock was once limestone?',
      opts: ['Marble', 'Slate', 'Basalt'], right: 0,
      why: 'Heat and pressure change limestone into marble. Slate was once shale, and basalt is igneous.' },
    { id: 'mineral', q: 'What are rocks made of?',
      opts: ['One or more minerals', 'Old bones and shells', 'Dried mud and water'], right: 0,
      why: 'Rocks are made of one or more minerals.' },
    { id: 'chalk', q: 'What is chalk made from?',
      opts: ['Tiny shells of sea creatures', 'Lava that cooled very quickly', 'Sand that was heated and squeezed'], right: 0,
      why: 'Chalk is a kind of limestone, made mostly from the tiny shells of sea creatures.' }
  ];

  GG.ROCKTYPE_FACTS = [
    'Geologists sort rocks into three kinds by how they were made: igneous, sedimentary and metamorphic. A geologist is a scientist who studies rocks.',
    'Igneous rock forms when magma or lava cools and hardens. Granite, basalt, obsidian and pumice are igneous.',
    'Magma that cools slowly underground grows big crystals, as in granite. Lava that cools quickly at the surface has tiny ones, as in basalt.',
    'Sedimentary rock forms when layers of sediment, such as sand, mud or shells, are pressed and cemented together. Sandstone, limestone and chalk are sedimentary.',
    'Chalk is a kind of limestone, made from the tiny shells of sea creatures. The White Cliffs of Dover are chalk.',
    'Metamorphic rock forms when heat and pressure inside the Earth change an older rock. Marble was once limestone, slate was once shale, and some gneiss was once granite.',
    'Rocks are made of one or more minerals.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function rockOf(id) { for (var i = 0; i < ROCKS.length; i++) if (ROCKS[i].id === id) return ROCKS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: one of each kind */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('rocktypes-order', ROCKS.length) : ROCKS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var R = ROCKS[o[i]];
      if (!out.some(function (U) { return U.kind === R.kind; })) out.push(R);
    }
    return out;
  }
  /* the same speckles every time for each rock */
  function rnd(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function seedOf(id) { var h = 7; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0; return h; }
  function mix(a, b, f) {
    var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), o = [16, 8, 0].map(function (s) { return Math.round(((A >> s) & 255) * (1 - f) + ((B >> s) & 255) * f); });
    return 'rgb(' + o.join(',') + ')';
  }

  /* a rock's outline, a lumpy rounded shape, as a path */
  function lump(c, x, y, w, h, id) {
    var r = rnd(seedOf(id) + 3), n = 11, i, pts = [];
    for (i = 0; i < n; i++) { var a = i * TAU / n, k = 0.86 + r() * 0.16; pts.push([x + Math.cos(a) * w / 2 * k, y + Math.sin(a) * h / 2 * k]); }
    c.beginPath();
    for (i = 0; i < n; i++) {
      var p = pts[i], q = pts[(i + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
      if (i === 0) c.moveTo(mx, my); else c.quadraticCurveTo(p[0], p[1], mx, my);
    }
    var p0 = pts[0], p1 = pts[1]; c.quadraticCurveTo(p0[0], p0[1], (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2);
    c.closePath();
  }
  var BASE = { granite: '#d8b8a8', basalt: '#3c3c42', obsidian: '#141418', pumice: '#d8d4c6', sandstone: '#d8ae6c', limestone: '#c8c4b4',
    chalk: '#f4f2ea', marble: '#eeece6', slate: '#4a5260', gneiss: '#b8b0a4', shale: '#6a6458' };
  /* one rock sample at (x, y), w by h */
  function rock(c, id, x, y, w, h) {
    var r = rnd(seedOf(id)), i, k;
    c.save();
    c.fillStyle = 'rgba(40,30,20,0.25)'; ell(c, x, y + h * 0.46, w * 0.46, h * 0.1);
    lump(c, x, y, w, h, id); c.fillStyle = BASE[id] || '#999'; c.fill();
    c.save(); lump(c, x, y, w, h, id); c.clip();
    if (id === 'granite') {
      var gc = ['#f0a8a0', '#fafaf4', '#2a2a2a', '#e09088', '#f4f0ea'];
      for (i = 0; i < 90; i++) { c.fillStyle = gc[i % gc.length]; var gx = x + (r() - 0.5) * w, gy = y + (r() - 0.5) * h, gs = 3 + r() * 7; c.beginPath(); c.moveTo(gx, gy - gs); c.lineTo(gx + gs, gy); c.lineTo(gx + gs * 0.3, gy + gs); c.lineTo(gx - gs, gy + gs * 0.2); c.closePath(); c.fill(); }
    } else if (id === 'basalt') {
      for (i = 0; i < 260; i++) { c.fillStyle = r() < 0.5 ? '#4a4a52' : '#2e2e34'; c.fillRect(x + (r() - 0.5) * w, y + (r() - 0.5) * h, 1.6, 1.6); }
    } else if (id === 'obsidian') {
      c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 6; c.beginPath(); c.arc(x - w * 0.12, y - h * 0.05, h * 0.32, Math.PI * 1.1, Math.PI * 1.5); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 3; for (k = 0; k < 3; k++) { c.beginPath(); c.arc(x + w * 0.3, y + h * 0.1, 14 + k * 9, Math.PI * 0.9, Math.PI * 1.4); c.stroke(); }
    } else if (id === 'pumice') {
      for (i = 0; i < 120; i++) { c.fillStyle = r() < 0.7 ? '#9a968a' : '#b8b4a8'; ell(c, x + (r() - 0.5) * w, y + (r() - 0.5) * h, 1.5 + r() * 3.5, 1 + r() * 2.5); }
    } else if (id === 'sandstone' || id === 'shale') {
      var bands = id === 'sandstone' ? ['#d8ae6c', '#c89858', '#e4c088', '#cfa060', '#dcb47a'] : ['#6a6458', '#5e584c', '#767064'];
      var bh = h / (id === 'sandstone' ? 7 : 12);
      for (k = 0; k * bh < h + bh; k++) { c.fillStyle = bands[k % bands.length]; c.beginPath(); c.moveTo(x - w, y - h / 2 + k * bh); c.quadraticCurveTo(x, y - h / 2 + k * bh + 6, x + w, y - h / 2 + k * bh - 3); c.lineTo(x + w, y - h / 2 + (k + 1) * bh); c.lineTo(x - w, y - h / 2 + (k + 1) * bh); c.fill(); }
      if (id === 'sandstone') for (i = 0; i < 260; i++) { c.fillStyle = r() < 0.5 ? 'rgba(120,80,30,0.35)' : 'rgba(255,240,200,0.5)'; c.fillRect(x + (r() - 0.5) * w, y + (r() - 0.5) * h, 1.5, 1.5); }
    } else if (id === 'limestone') {
      for (i = 0; i < 80; i++) { c.fillStyle = 'rgba(150,145,130,0.5)'; c.fillRect(x + (r() - 0.5) * w, y + (r() - 0.5) * h, 2, 2); }
      c.strokeStyle = '#8a8676'; c.lineWidth = 2;
      for (i = 0; i < 6; i++) {
        var sx = x + (r() - 0.5) * w * 0.75, sy = y + (r() - 0.5) * h * 0.7, ss = 7 + r() * 7;
        if (i % 2) { c.beginPath(); for (k = 0; k < 30; k++) { var a = k * 0.42, rr = ss * k / 30; if (k) c.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); else c.moveTo(sx, sy); } c.stroke(); }
        else { c.beginPath(); c.moveTo(sx, sy + ss); for (k = -2; k <= 2; k++) { c.moveTo(sx, sy + ss); c.lineTo(sx + k * ss * 0.4, sy - ss * 0.6); } c.stroke(); c.beginPath(); c.arc(sx, sy + ss * 0.2, ss * 0.95, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
      }
    } else if (id === 'chalk') {
      for (i = 0; i < 160; i++) { c.fillStyle = 'rgba(200,196,180,0.5)'; c.fillRect(x + (r() - 0.5) * w, y + (r() - 0.5) * h, 1.2, 1.2); }
      c.strokeStyle = 'rgba(190,186,170,0.6)'; c.lineWidth = 1.5; for (k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x - w, y - h / 2 + k * h / 4); c.lineTo(x + w, y - h / 2 + k * h / 4 + 4); c.stroke(); }
    } else if (id === 'marble') {
      for (i = 0; i < 140; i++) { c.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.9)' : 'rgba(210,206,198,0.7)'; var mx = x + (r() - 0.5) * w, my = y + (r() - 0.5) * h, ms = 2 + r() * 3; c.fillRect(mx, my, ms, ms * 0.8); }
      c.strokeStyle = 'rgba(140,138,134,0.55)'; c.lineWidth = 2.5;
      for (k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x - w / 2, y - h * 0.3 + k * h * 0.28); c.bezierCurveTo(x - w * 0.15, y - h * 0.45 + k * h * 0.3, x + w * 0.1, y + k * h * 0.12, x + w / 2, y - h * 0.15 + k * h * 0.3); c.stroke(); }
    } else if (id === 'slate') {
      c.strokeStyle = 'rgba(30,34,42,0.7)'; c.lineWidth = 1.5;
      for (k = 0; k < 14; k++) { var ly = y - h / 2 + k * h / 13; c.beginPath(); c.moveTo(x - w, ly); c.lineTo(x + w, ly + 2); c.stroke(); }
      c.strokeStyle = 'rgba(160,170,184,0.5)'; c.lineWidth = 1; for (k = 0; k < 14; k++) { var ly2 = y - h / 2 + k * h / 13 + 2; c.beginPath(); c.moveTo(x - w, ly2); c.lineTo(x + w, ly2 + 2); c.stroke(); }
    } else if (id === 'gneiss') {
      var gb = h / 9;
      for (k = 0; k < 11; k++) {
        c.fillStyle = k % 2 ? '#3a3632' : '#e4dcd0';
        c.beginPath(); var by = y - h / 2 - gb + k * gb;
        c.moveTo(x - w, by); for (i = 0; i <= 8; i++) c.lineTo(x - w / 2 + i * w / 8, by + Math.sin(i * 0.9 + k) * 5);
        c.lineTo(x + w, by + gb * (k % 2 ? 0.6 : 1.4)); for (i = 8; i >= 0; i--) c.lineTo(x - w / 2 + i * w / 8, by + gb * (k % 2 ? 0.6 : 1.4) + Math.sin(i * 0.9 + k + 1) * 5);
        c.closePath(); c.fill();
      }
      for (i = 0; i < 40; i++) { c.fillStyle = 'rgba(240,160,150,0.7)'; c.fillRect(x + (r() - 0.5) * w, y + (r() - 0.5) * h, 3, 2); }
    }
    /* a soft light from the top left */
    var gr = c.createLinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2);
    gr.addColorStop(0, 'rgba(255,255,255,0.22)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.22)');
    c.fillStyle = gr; c.fillRect(x - w, y - h, w * 2, h * 2);
    c.restore();
    lump(c, x, y, w, h, id); c.strokeStyle = 'rgba(40,30,20,0.45)'; c.lineWidth = 2; c.stroke();
    c.restore();
  }
  function qmark(c, x, y) { c.fillStyle = '#c89020'; c.font = '800 54px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', x, y); }
  function arrow(c, x0, y0, x1, y1, col) {
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - Math.cos(a) * 10, y1 - Math.sin(a) * 10); c.stroke();
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - Math.cos(a - 0.5) * 18, y1 - Math.sin(a - 0.5) * 18); c.lineTo(x1 - Math.cos(a + 0.5) * 18, y1 - Math.sin(a + 0.5) * 18); c.closePath(); c.fill();
    c.lineCap = 'butt';
  }

  /* how it was made, in the box from (L, T), W by H; f from 0 to 1 */
  var L = 16, T = 44, W = 300, H = 300;
  function how(c, R, f) {
    var i, k, r = rnd(seedOf(R.id) + 11), cx = L + W / 2;
    c.save(); c.beginPath(); c.rect(L, T, W, H); c.clip();
    if (R.how === 'deep') {
      /* ground in layers, a pocket of magma deep down that cools and grows crystals */
      c.fillStyle = '#cfe6f2'; c.fillRect(L, T, W, 40);
      var lay = ['#8a6a48', '#7a5c3e', '#6a5038', '#5a4430', '#4e3a2a'];
      for (k = 0; k < 5; k++) { c.fillStyle = lay[k]; c.fillRect(L, T + 40 + k * 52, W, 52); }
      c.fillStyle = '#5aa040'; c.fillRect(L, T + 36, W, 6);
      var hot = 1 - ease(f);
      c.fillStyle = mix('#f07a20', '#d8b8a8', ease(f)); ell(c, cx, T + 210, 96, 54);
      if (hot > 0.05) { c.fillStyle = 'rgba(255,220,80,' + (0.6 * hot) + ')'; ell(c, cx, T + 210, 60, 30); }
      var nC = Math.floor(70 * ease((f - 0.2) / 0.8)), gc = ['#f0a8a0', '#fafaf4', '#2a2a2a'];
      for (i = 0; i < nC; i++) { var a = r() * TAU, d = Math.sqrt(r()), gs = 2 + 5 * ease((f - 0.2) / 0.8) * (0.5 + r()); c.fillStyle = gc[i % 3]; c.fillRect(cx + Math.cos(a) * d * 84 - gs / 2, T + 210 + Math.sin(a) * d * 44 - gs / 2, gs, gs); }
      c.fillStyle = '#fff'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(f < 0.5 ? 'hot magma' : 'slowly cooling', cx, T + 282);
    } else if (R.how === 'lava' || R.how === 'froth') {
      /* a volcano, with lava running down its side and cooling */
      c.fillStyle = '#cfe6f2'; c.fillRect(L, T, W, H);
      c.fillStyle = '#7a6a5a'; c.beginPath(); c.moveTo(L - 10, T + H); c.lineTo(cx - 34, T + 110); c.lineTo(cx + 34, T + 110); c.lineTo(L + W + 10, T + H); c.fill();
      c.fillStyle = '#5aa040'; c.fillRect(L, T + H - 14, W, 14);
      var g = ease(f / 0.6), cool = ease((f - 0.3) / 0.7);
      var to = R.id === 'obsidian' ? '#141418' : R.id === 'pumice' ? '#d8d4c6' : '#3c3c42';
      c.strokeStyle = mix('#f07a20', to, cool); c.lineWidth = 22; c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(cx, T + 112);
      var steps = 12;
      for (i = 1; i <= steps * g; i++) { var t = i / steps; c.lineTo(cx + 22 * t * steps / 3 + Math.sin(i) * 6, T + 112 + 160 * t); }
      c.stroke(); c.lineCap = 'butt'; c.lineJoin = 'miter';
      c.fillStyle = mix('#f07a20', '#7a6a5a', cool); ell(c, cx, T + 112, 30, 8);
      if (R.how === 'froth' && f > 0.25) { c.fillStyle = 'rgba(120,116,104,0.8)'; for (i = 0; i < 30; i++) { var bt = r(); if (bt < g) ell(c, cx + 22 * bt * 4 + (r() - 0.5) * 14, T + 112 + 160 * bt + (r() - 0.5) * 12, 2 + r() * 2, 1.6 + r() * 1.5); } }
      if (f < 0.5) { c.fillStyle = 'rgba(160,150,140,0.5)'; for (i = 0; i < 4; i++) ell(c, cx - 10 + i * 8, T + 80 - i * 16 - f * 40, 16 + i * 4, 12 + i * 3); }
      c.fillStyle = '#3a3028'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(f < 0.5 ? 'hot lava' : 'cooling fast', cx, T + 26);
    } else if (R.how === 'sand' || R.how === 'shells' || R.how === 'tiny') {
      /* water, with sediment drifting down and building layers, then pressed */
      c.fillStyle = '#8ec4dc'; c.fillRect(L, T, W, H);
      c.fillStyle = 'rgba(255,255,255,0.25)'; for (i = 0; i < 3; i++) c.fillRect(L, T + 8 + i * 6, W, 2);
      var cols = R.how === 'sand' ? ['#d8ae6c', '#c89858', '#e4c088', '#cfa060'] : R.how === 'shells' ? ['#c8c4b4', '#bcb8a8', '#d0ccbe'] : ['#f4f2ea', '#ecead8', '#f8f6ee'];
      var nL = Math.floor(1 + 5 * ease(f / 0.8)), bot = T + H, lh = 22, press = ease((f - 0.8) / 0.2);
      for (k = 0; k < nL; k++) { c.fillStyle = cols[k % cols.length]; c.fillRect(L, bot - (k + 1) * (lh - 6 * press), W, lh - 6 * press + 1); }
      if (R.how === 'shells') { c.strokeStyle = '#8a8676'; c.lineWidth = 1.5; for (k = 0; k < nL; k++) for (i = 0; i < 4; i++) { var sx2 = L + 30 + i * 72 + (k % 2) * 30, sy2 = bot - (k + 0.5) * (lh - 6 * press); c.beginPath(); c.arc(sx2, sy2 + 4, 7, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } }
      var top = bot - nL * (lh - 6 * press);
      if (f < 0.85) for (i = 0; i < 40; i++) {
        var px = L + r() * W, ph = (r() + f * 3) % 1, py = T + 30 + ph * (top - T - 30);
        c.fillStyle = cols[i % cols.length];
        if (R.how === 'shells') { c.strokeStyle = '#8a8676'; c.lineWidth = 1.5; c.beginPath(); c.arc(px, py, 5, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
        else ell(c, px, py, R.how === 'tiny' ? 1.6 : 2.4, R.how === 'tiny' ? 1.6 : 2);
      }
      if (press > 0) { arrow(c, cx - 60, T + 40, cx - 60, top - 10, '#b0583a'); arrow(c, cx + 60, T + 40, cx + 60, top - 10, '#b0583a'); }
      c.fillStyle = '#1e3a4a'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(press > 0 ? 'pressed together' : R.how === 'sand' ? 'sand settling' : R.how === 'tiny' ? 'tiny shells settling' : 'shells settling', cx, T + 26);
    } else if (R.how === 'change') {
      /* deep underground: the old rock, heated from below and squeezed from the sides, becomes the new one */
      c.fillStyle = '#5a4430'; c.fillRect(L, T, W, H);
      c.fillStyle = 'rgba(0,0,0,0.12)'; for (k = 0; k < 6; k++) c.fillRect(L, T + k * 52, W, 3);
      var heat = ease(f / 0.4), ch = ease((f - 0.25) / 0.6);
      var gr = c.createLinearGradient(0, T + H, 0, T + H - 130);
      gr.addColorStop(0, 'rgba(240,90,30,' + (0.75 * heat) + ')'); gr.addColorStop(1, 'rgba(240,90,30,0)');
      c.fillStyle = gr; c.fillRect(L, T + H - 130, W, 130);
      var sq = 1 - 0.12 * ch;
      c.globalAlpha = 1 - ch; rock(c, R.from, cx, T + 150, 170 * sq, 110); c.globalAlpha = ch; rock(c, R.id, cx, T + 150, 170 * sq, 110); c.globalAlpha = 1;
      if (f > 0.15) { arrow(c, L + 8, T + 150, cx - 96 * sq, T + 150, '#f0c040'); arrow(c, L + W - 8, T + 150, cx + 96 * sq, T + 150, '#f0c040'); arrow(c, cx, T + 14, cx, T + 86, '#f0c040'); }
      c.fillStyle = '#fff'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(ch < 0.5 ? (R.from.charAt(0).toUpperCase() + R.from.slice(1)) : R.name, cx, T + 222);
      c.fillText('heat and pressure', cx, T + 282);
    }
    c.restore();
    c.strokeStyle = 'rgba(60,40,20,0.5)'; c.lineWidth = 3; c.strokeRect(L, T, W, H);
  }

  /* ------------------------------------------------------------------ */
  var RT = GG.RockTypes = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, rocktypes: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    ROCKS: ROCKS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 67, 1180, -300, 4, true, 2); },
    labelOf: function () { return ['ROCKS', 'rock shelf']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the rock shelf' : 'Tap to look at today\u2019s rock shelf';
    },

    /* ---------- in the world ---------- */
    /* a table with three rocks on it, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#d8b8a8'; ell(c, -12, -17.5, 6, 4);
        c.fillStyle = '#2a2a2a'; c.fillRect(-14, -19, 1.5, 1.5); c.fillStyle = '#f0a8a0'; c.fillRect(-10, -18, 1.5, 1.5);
        c.fillStyle = '#d8ae6c'; ell(c, 1, -18, 6, 4.5); c.fillStyle = '#c89858'; c.fillRect(-4, -18, 10, 1.2); c.fillRect(-4, -20.5, 10, 1);
        c.fillStyle = '#4a5260'; ell(c, 13, -17, 5.5, 3.5); c.fillStyle = 'rgba(30,34,42,0.8)'; c.fillRect(8.5, -17.5, 9, 0.8);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('rt-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var R = v.run || (v.stage === 'guess' ? this.nextRock() : null), t = -1;
      if (!R && v.last) R = rockOf(v.last);
      if (!R) R = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === R.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got();
      /* the shelf: a wooden back, and the rock on a cloth on the right */
      c.fillStyle = '#e8d8bc'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#d8c4a0'; for (i = 0; i < 6; i++) c.fillRect(0, 40 + i * 64, CW, 3);
      c.fillStyle = '#7a9a6a'; c.fillRect(332, 286, 252, 58);
      c.fillStyle = '#6a8a5a'; c.fillRect(332, 340, 252, 4);
      rock(c, R.id, 458, 222, 214, 148);
      c.fillStyle = 'rgba(255,255,255,0.9)'; c.fillRect(380, 356, 156, 30);
      c.fillStyle = '#3a3a28'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(R.name, 458, 371, 148);
      if (t >= 0) how(c, R, f);
      else {
        c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(L, T, W, H);
        c.strokeStyle = 'rgba(60,40,20,0.35)'; c.lineWidth = 3; c.strokeRect(L, T, W, H);
        qmark(c, L + W / 2, T + H / 2 - 16);
        c.fillStyle = '#5a4a38'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('How was it made?', L + W / 2, T + H / 2 + 34, W - 20);
      }
      if (t >= RUN) {
        var ok = G[R.id] === R.kind;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(366, 52, 184, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(kindOf(R.kind).name + (ok ? '  \u2713' : '  \u2717'), 458, 69, 176);
      }
      /* the three rocks along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === R ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.kind; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.15)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(RT, {
    key: 'rocktypes', pre: 'rt', per: PER_DAY, order: order, qs: QS, facts: GG.ROCKTYPE_FACTS, next: 'nextRock',
    right: function (R) { return R.kind; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, R) {
      return (n === 1 ? 'Rocks come in three kinds, from how they were made. Igneous rock cooled from hot, melted rock. Sedimentary rock was made of layers, pressed together. Metamorphic rock was changed by heat and pressure. ' : '') +
        'Rock ' + n + ' of 3: ' + R.ask + ' What kind of rock is it?';
    },
    run: 'How was it made\u2026', more: 'And a question about rocks:',
    rest: 'Those were today\u2019s three rocks. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three rocks for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the rock shelf: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(RT, { key: 'rocktypes', pre: 'rt', hint: 'Near here there is a rock shelf. Is each rock igneous, sedimentary or metamorphic?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
