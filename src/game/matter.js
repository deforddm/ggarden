/* Guin's Garden - v1.213: Element, compound or mixture?

   A particle viewer on a stand: a magnifier that shows what a thing is
   made of, right down to its tiny particles. Each day three cards come
   up, one at a time, out of twelve: pure gold, pure copper, pure iron and
   oxygen gas; water, carbon dioxide, rust and salt; air, sea water,
   granite and salt stirred into a glass of water. She says whether it is
   an element, a compound or a mixture. Then the viewer zooms in on it and
   its particles appear: all one kind of atom, atoms of different elements
   joined in groups, or different things mixed but not joined.
   Every fact was checked (December 2026):
   - OpenStax, Chemistry 2e, 1.2 "Phases and Classification of Matter":
     elements are pure substances that cannot be broken down into simpler
     substances by chemical changes; iron, silver, gold, aluminium, sulfur,
     oxygen and copper are familiar examples of the more than 100 known
     elements; compounds are pure substances made of two or more elements;
     water is hydrogen and oxygen combined in a 2 to 1 ratio; the
     properties of combined elements differ from the uncombined elements;
     sodium and chlorine combine to form sodium chloride, table salt, a
     white crystalline solid; a mixture is two or more types of matter
     present in varying amounts; air and a solution of salt in water are
     homogeneous mixtures (solutions), the same throughout.
   - Oak National Academy, KS3 "Compounds and their formation": a compound
     is two or more different elements chemically bonded through a
     chemical reaction, and usually has completely different properties
     from its elements (sodium metal and chlorine gas are both dangerous);
     all matter is made of atoms; molecules of water, molecules of oxygen
     (O2) and a sample of one metal such as iron are pure substances, and
     air (oxygen, nitrogen, argon, carbon dioxide and more) and sea water
     are not.
   - Oak National Academy, KS3 "Gases in the atmosphere": Earth's
     atmosphere is 78% nitrogen and 21% oxygen; a mixture is substances
     physically mixed that can be separated.
   - Oak National Academy, KS2 "Rusting: an irreversible change": rust is
     a new, reddish brown, rough material formed when iron or steel reacts
     with oxygen in the air and water, and the change cannot easily be
     undone. Chemguide, "Rusting": rust can be thought of as a hydrated
     iron(III) oxide.
   - UCAR Center for Science Education, "Carbon Dioxide": a molecule of
     carbon dioxide is one carbon atom and two oxygen atoms; you breathe
     it out.
   - British Geological Survey, "Rocks and minerals": a rock is a solid
     collection of minerals; granite is mostly made from different
     proportions of quartz, feldspar and mica.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.matter = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,34,52,0.76)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 4245;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'element', name: 'Element', short: 'Element', secret: 'One kind of atom' },
    { id: 'compound', name: 'Compound', short: 'Compound', secret: 'Elements joined' },
    { id: 'mixture', name: 'Mixture', short: 'Mixture', secret: 'Mixed, not joined' }
  ];
  var CARDS = [
    { id: 'gold', k: 'element', name: 'Pure gold', ask: 'A shiny bar of pure gold, made of gold atoms and nothing else.',
      says: 'Element! Gold is one of the more than 100 known elements.' },
    { id: 'copper', k: 'element', name: 'Pure copper', ask: 'A lump of pure copper, a reddish brown metal made of copper atoms only.',
      says: 'Element! Copper is an element: just one kind of atom.' },
    { id: 'iron', k: 'element', name: 'Pure iron', ask: 'A grey bar of pure iron, a metal made of iron atoms only.',
      says: 'Element! A sample of one metal, like pure iron, is an element.' },
    { id: 'oxygen', k: 'element', name: 'Oxygen gas', ask: 'Oxygen, the gas you need to breathe. Its particles are pairs of oxygen atoms, and nothing else.',
      says: 'Element! Oxygen is an element, even when its atoms go about in pairs.' },
    { id: 'water', k: 'compound', name: 'Water', ask: 'Water. Each of its tiny particles is two hydrogen atoms joined to one oxygen atom.',
      says: 'Compound! Water is hydrogen and oxygen joined together, two to one.' },
    { id: 'co2', k: 'compound', name: 'Carbon dioxide', ask: 'The gas you breathe out. Each particle is one carbon atom joined to two oxygen atoms.',
      says: 'Compound! Carbon dioxide is carbon and oxygen joined together.' },
    { id: 'rust', k: 'compound', name: 'Rust', ask: 'Reddish brown rust, a new substance made when iron joins with oxygen, with water about.',
      says: 'Compound! Rust is iron and oxygen joined together, a kind of iron oxide.' },
    { id: 'salt', k: 'compound', name: 'Salt', ask: 'White salt crystals, made of the elements sodium and chlorine joined together.',
      says: 'Compound! Salt is sodium chloride, and it is very different from sodium or chlorine.' },
    { id: 'air', k: 'mixture', name: 'Air', ask: 'Air: nitrogen, oxygen, argon and carbon dioxide, all moving about together but not joined.',
      says: 'Mixture! Air is a mixture of gases, mostly nitrogen and oxygen.' },
    { id: 'sea', k: 'mixture', name: 'Sea water', ask: 'Salty sea water: water with salt in it, but not joined to it.',
      says: 'Mixture! Sea water is water with salt mixed in.' },
    { id: 'granite', k: 'mixture', name: 'Granite', ask: 'Granite, a speckled rock made of crystals of quartz, feldspar and mica in different amounts.',
      says: 'Mixture! Granite is a mix of minerals: quartz, feldspar and mica.' },
    { id: 'glass', k: 'mixture', name: 'Salt in water', ask: 'A spoonful of salt stirred into a glass of water until you cannot see it any more.',
      says: 'Mixture! Salt stirred into water makes a mixture called a solution.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'element', q: 'What is an element made of?',
      opts: ['Only one kind of atom', 'Two kinds of atom joined', 'Lots of things mixed together'], right: 0,
      why: 'An element is made of only one kind of atom, like gold, copper, iron or oxygen.' },
    { id: 'water', q: 'Which elements are joined together in water?',
      opts: ['Hydrogen and oxygen', 'Carbon and oxygen', 'Sodium and chlorine'], right: 0,
      why: 'Water is hydrogen and oxygen joined, two hydrogen atoms to every oxygen atom.' },
    { id: 'air', q: 'Which gas makes up most of the air?',
      opts: ['Nitrogen', 'Oxygen', 'Carbon dioxide'], right: 0,
      why: 'About 78 parts in every 100 of the air are nitrogen, and 21 are oxygen.' },
    { id: 'co2', q: 'What is a carbon dioxide particle made of?',
      opts: ['One carbon and two oxygen atoms', 'Two carbon atoms', 'One oxygen atom'], right: 0,
      why: 'A carbon dioxide particle is one carbon atom joined to two oxygen atoms.' },
    { id: 'props', q: 'How is a compound different from the elements it is made from?',
      opts: ['It is usually very different', 'It is always exactly the same', 'It is half of each one'], right: 0,
      why: 'A compound usually has very different properties. Sodium and chlorine are both dangerous, but together they make salt.' },
    { id: 'rust', q: 'What does iron need to rust?',
      opts: ['Oxygen and water', 'Only sunshine', 'Darkness and cold'], right: 0,
      why: 'Rust forms when iron or steel meets oxygen from the air and water.' },
    { id: 'granite', q: 'Which minerals are mixed together in granite?',
      opts: ['Quartz, feldspar and mica', 'Gold, copper and iron', 'Salt and chalk'], right: 0,
      why: 'Granite is mostly quartz, feldspar and mica, in different amounts.' },
    { id: 'mixture', q: 'What makes a mixture different from a compound?',
      opts: ['Its parts are mixed, not joined', 'Its parts are joined together', 'It has only one kind of atom'], right: 0,
      why: 'In a mixture the parts are only mixed, not joined, so they can be separated again.' }
  ];
  GG.MATTER_FACTS = [
    'Everything is made of tiny particles called atoms.',
    'An element is made of only one kind of atom. There are more than 100 known elements, like iron, gold, copper and oxygen.',
    'A compound is two or more different elements, chemically joined together.',
    'Water is a compound: hydrogen and oxygen joined, two hydrogen atoms to every oxygen atom.',
    'A carbon dioxide particle is one carbon atom joined to two oxygen atoms. It is a gas you breathe out.',
    'A compound is usually very different from the elements it is made from. Sodium and chlorine are both dangerous, but joined together they make salt.',
    'Rust is a new substance, made when iron or steel meets oxygen and water. It is reddish brown and rough, and it cannot easily be turned back into iron.',
    'A mixture is two or more substances mixed together but not joined, so they can be separated again.',
    'Air is a mixture of gases: about 78 parts in every 100 are nitrogen and 21 are oxygen.',
    'Salt stirred into water makes a mixture that looks the same all through. It is called a solution.',
    'Granite is a rock made of the minerals quartz, feldspar and mica, mixed in different amounts.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('matter', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  /* the picture on the left, the viewer's round window on the right */
  var PX0 = 22, PX1 = 182, PY0 = 56, PY1 = 300, PMX = 102;
  var VX = 300, VY = 182, VR = 96;
  /* each kind of atom: colour and size */
  var ATOM = {
    O: ['#e0483a', 8], H: ['#f6f6f2', 5.5], C: ['#3a3a40', 8.5], N: ['#4a7ad8', 8], Ar: ['#b07ad8', 7.5],
    Na: ['#9a6ad0', 7.5], Cl: ['#5ac84a', 9], Fe: ['#9a6a54', 9], Au: ['#e8c030', 10], Cu: ['#d8783a', 10], I: ['#8a909a', 10],
    q: ['#e8e8ec', 7], f: ['#e8a0a0', 7], m: ['#3a3a40', 7]
  };
  function atom(c, k, x, y, s) {
    var A = ATOM[k], r = A[1] * (s || 1);
    c.fillStyle = A[0]; circ(c, x, y, r);
    nib(c, 'rgba(30,30,40,0.45)', 1); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.45)'; circ(c, x - r * 0.35, y - r * 0.35, r * 0.3);
  }
  /* a joined group of atoms: [kind, dx, dy] round x, y, turned by a */
  function group(c, G, x, y, a) {
    var ca = Math.cos(a), sa = Math.sin(a), i, g;
    nib(c, 'rgba(60,60,70,0.7)', 2.5);
    for (i = 1; i < G.length; i++) { g = G[i]; sline(c, x, y, x + g[1] * ca - g[2] * sa, y + g[1] * sa + g[2] * ca); }
    for (i = 1; i < G.length; i++) { g = G[i]; atom(c, g[0], x + g[1] * ca - g[2] * sa, y + g[1] * sa + g[2] * ca); }
    atom(c, G[0][0], x, y);
  }
  var WATER = [['O'], ['H', -9, 7], ['H', 9, 7]], CO2 = [['C'], ['O', -14, 0], ['O', 14, 0]], O2 = [['O'], ['O', 13, 0]], N2 = [['N'], ['N', 13, 0]];
  /* a seeded spread of points inside the window, the same every frame */
  function spots(n, seed) {
    var P = [], s = seed, i;
    function r() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    for (i = 0; i < n; i++) { var a = r() * TAU, d = Math.sqrt(r()) * (VR - 18); P.push([VX + Math.cos(a) * d, VY + Math.sin(a) * d, r() * TAU, r()]); }
    return P;
  }
  /* where a particle drifts to at time t (a gas or a liquid): round the
     window's middle, some one way and some the other, in and out a little,
     so none ever leaves the window */
  function drift(p, t, sp) {
    var dx = p[0] - VX, dy = p[1] - VY, d = Math.sqrt(dx * dx + dy * dy);
    var a = Math.atan2(dy, dx) + t * sp / 60 * (p[3] > 0.5 ? 1 : -0.8);
    d = Math.min(VR - 16, Math.max(8, d * (0.85 + 0.15 * Math.sin(t * 2 + p[2] * 3))));
    return [VX + Math.cos(a) * d, VY + Math.sin(a) * d];
  }
  /* a tightly packed solid of one kind of atom (or two, taking turns) */
  function lattice(c, a, b, t, step) {
    var i, j, k = 0, sh = Math.sin(t * 9) * 0.8;
    for (j = -6; j <= 6; j++) for (i = -6; i <= 6; i++) {
      var x = VX + i * step + (j % 2 ? step / 2 : 0), y = VY + j * step * 0.87;
      if ((x - VX) * (x - VX) + (y - VY) * (y - VY) > (VR + 8) * (VR + 8)) continue;
      atom(c, b && (i + j) % 2 ? b : a, x + (k++ % 2 ? sh : -sh), y);
    }
  }
  var GAS = spots(14, 11), LIQ = spots(12, 23), ION = spots(5, 37);
  var VIEW = {
    gold: function (c, t) { lattice(c, 'Au', null, t, 21); },
    copper: function (c, t) { lattice(c, 'Cu', null, t, 21); },
    iron: function (c, t) { lattice(c, 'I', null, t, 21); },
    oxygen: function (c, t) { for (var i = 0; i < 9; i++) { var p = drift(GAS[i], t, 30); group(c, O2, p[0], p[1], GAS[i][2] + t); } },
    water: function (c, t) { for (var i = 0; i < 12; i++) { var p = drift(LIQ[i], t, 8); group(c, WATER, p[0] + Math.sin(t * 5 + i) * 2, p[1], LIQ[i][2] + Math.sin(t * 2 + i) * 0.4); } },
    co2: function (c, t) { for (var i = 0; i < 9; i++) { var p = drift(GAS[i], t, 30); group(c, CO2, p[0], p[1], GAS[i][2] + t * 0.8); } },
    rust: function (c, t) {
      var i, j, sh = Math.sin(t * 9) * 0.7;
      for (j = -5; j <= 5; j++) for (i = -5; i <= 5; i++) {
        var x = VX + i * 19, y = VY + j * 19;
        if ((x - VX) * (x - VX) + (y - VY) * (y - VY) > (VR + 6) * (VR + 6)) continue;
        if ((i + j * 2 + 20) % 5 < 2) atom(c, 'Fe', x + sh, y, 1); else atom(c, 'O', x - sh, y, 0.9);
      }
    },
    salt: function (c, t) { lattice(c, 'Cl', 'Na', t, 20); },
    air: function (c, t) {
      for (var i = 0; i < 14; i++) {
        var p = drift(GAS[i], t, 32);
        if (i < 10) group(c, N2, p[0], p[1], GAS[i][2] + t);
        else if (i < 13) group(c, O2, p[0], p[1], GAS[i][2] + t);
        else atom(c, 'Ar', p[0], p[1]);
      }
    },
    sea: function (c, t) { VIEW.glass(c, t); },
    granite: function (c, t) {
      /* three kinds of crystal side by side, each its own little lattice */
      var R2 = [['q', -1, -1], ['f', 1, -1], ['m', 0, 1], ['f', -1, 1], ['q', 1, 1]], i, j, k;
      for (k = 0; k < R2.length; k++) {
        var cx = VX + R2[k][1] * 46, cy = VY + R2[k][2] * 44;
        for (j = -1; j <= 1; j++) for (i = -1; i <= 1; i++) atom(c, R2[k][0], cx + i * 15 + Math.sin(t * 9 + k) * 0.6, cy + j * 15, 1);
      }
    },
    glass: function (c, t) {
      var i, p;
      for (i = 0; i < 10; i++) { p = drift(LIQ[i], t, 8); group(c, WATER, p[0] + Math.sin(t * 5 + i) * 2, p[1], LIQ[i][2] + Math.sin(t * 2 + i) * 0.4); }
      for (i = 0; i < 5; i++) { p = drift(ION[i], t, 10); atom(c, i % 2 ? 'Na' : 'Cl', p[0], p[1]); }
    }
  };

  /* the thing itself, on the left */
  function shine(c, x, y, w, h) { c.fillStyle = 'rgba(255,255,255,0.45)'; poly(c, [x, y, x + w * 0.3, y, x + w * 0.1, y + h, x - w * 0.2, y + h]); }
  function bar(c, top, mid, low, t) {
    c.fillStyle = mid; poly(c, [PMX - 50, 220, PMX + 50, 220, PMX + 66, 262, PMX - 66, 262]);
    c.fillStyle = top; poly(c, [PMX - 40, 196, PMX + 40, 196, PMX + 50, 220, PMX - 50, 220]);
    c.fillStyle = low; c.fillRect(PMX - 66, 262, 132, 6);
    shine(c, PMX - 20 + Math.sin(t * 1.5) * 14, 199, 18, 20);
  }
  function sea(c, t, y0) {
    var i, x;
    c.fillStyle = '#3a8ac8'; c.fillRect(PX0, y0, PX1 - PX0, PY1 - y0);
    nib(c, '#a8d8f0', 2.5);
    for (i = 0; i < 4; i++) { c.beginPath(); for (x = PX0; x <= PX1; x += 6) { var y = y0 + 16 + i * 30 + Math.sin(x * 0.08 + t * 2 + i) * 4; if (x === PX0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); }
  }
  /* the specks in the granite: quartz, feldspar and mica, scattered */
  var GRAN = (function () {
    var P = [], s = 7;
    function r() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    while (P.length < 46) {
      var x = PMX - 56 + r() * 112, y = 150 + r() * 112;
      if (y > 156 + Math.abs(x - PMX) * 0.35 && y < 262) P.push([x, y]);
    }
    return P;
  })();
  var PICS = {
    gold: function (c, t) { bar(c, '#f8dc68', '#e0b030', '#b08820', t); },
    copper: function (c, t) {
      c.fillStyle = '#c8642a'; poly(c, [PMX - 56, 260, PMX - 40, 208, PMX + 6, 192, PMX + 52, 214, PMX + 60, 262]);
      c.fillStyle = '#e08850'; poly(c, [PMX - 40, 208, PMX + 6, 192, PMX + 52, 214, PMX + 4, 226]);
      shine(c, PMX - 6 + Math.sin(t * 1.5) * 12, 200, 14, 18);
    },
    iron: function (c, t) { bar(c, '#b8bcc4', '#8a9098', '#62686e', t); },
    oxygen: function (c, t) {
      /* a glass jar of gas with its lid on */
      c.fillStyle = 'rgba(200,230,250,0.55)'; c.fillRect(PMX - 40, 120, 80, 150);
      nib(c, '#6a8aa8', 3); c.strokeRect(PMX - 40, 120, 80, 150);
      rect(c, '#6a8aa8', PMX - 46, 110, 92, 12);
      c.fillStyle = 'rgba(255,255,255,0.6)';
      for (var i = 0; i < 6; i++) circ(c, PMX - 26 + (i * 13) % 52, 250 - ((t * 24 + i * 23) % 120), 3 + (i % 3));
    },
    water: function (c, t) {
      var s = 1 + 0.04 * Math.sin(t * 3);
      c.fillStyle = '#4aa8e8'; c.beginPath(); c.moveTo(PMX, 120); c.quadraticCurveTo(PMX + 56 * s, 210, PMX, 240); c.quadraticCurveTo(PMX - 56 * s, 210, PMX, 120); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.55)'; ell(c, PMX - 16, 200, 7, 16, 0.3);
      nib(c, '#4aa8e8', 2.5); for (var i = 0; i < 2; i++) { c.beginPath(); c.ellipse(PMX, 280, 20 + i * 18 + (t * 12) % 18, 5 + i * 3, 0, 0, TAU); c.stroke(); }
    },
    co2: function (c, t) {
      /* a breath on a cold day */
      c.fillStyle = '#e8c8a8'; circ(c, 60, 180, 30);
      c.fillStyle = '#5a3a2a'; c.beginPath(); c.arc(60, 172, 31, Math.PI * 1.05, Math.PI * 1.95); c.fill();
      c.fillStyle = '#3a3a3a'; circ(c, 72, 176, 3);
      c.fillStyle = '#a8584a'; ell(c, 86, 194, 4, 3);
      c.fillStyle = 'rgba(255,255,255,0.8)';
      for (var i = 0; i < 4; i++) { var f = ((t * 0.6 + i * 0.25) % 1); c.globalAlpha = 1 - f; circ(c, 100 + f * 70, 192 - f * 20 + Math.sin(f * 6 + i) * 4, 8 + f * 14); }
      c.globalAlpha = 1;
    },
    rust: function (c, t) {
      /* a rusty chain */
      for (var i = 0; i < 4; i++) {
        var y = 110 + i * 46;
        nib(c, i % 2 ? '#8a5a3a' : '#a8643a', 10);
        c.beginPath(); c.ellipse(PMX + (i % 2 ? 4 : -4), y, i % 2 ? 8 : 18, 26, 0, 0, TAU); c.stroke();
      }
      c.fillStyle = '#c87a3a'; for (var k = 0; k < 10; k++) circ(c, PMX - 20 + (k * 17) % 40, 110 + (k * 41) % 160, 3);
      c.fillStyle = '#9a5a2a'; for (var j = 0; j < 3; j++) circ(c, PMX - 30 + j * 26, 282 + ((t * 10 + j * 7) % 12), 2.5);
    },
    salt: function (c, t) {
      var i;
      for (i = 0; i < 12; i++) {
        var x = PMX - 44 + (i % 4) * 28 + (Math.floor(i / 4) % 2) * 12, y = 262 - Math.floor(i / 4) * 24, s = 10 + (i * 7) % 6;
        rect(c, '#f4f4f8', x - s, y - s, s * 2, s * 2); rect(c, '#d8dce8', x - s, y + s * 0.3, s * 2, s * 0.7);
        nib(c, '#b8bcc8', 1); c.strokeRect(x - s, y - s, s * 2, s * 2);
      }
      c.fillStyle = 'rgba(255,255,255,' + (0.5 + 0.5 * Math.sin(t * 4)) + ')'; circ(c, PMX + 18, 196, 3);
    },
    air: function (c, t) {
      var g = c.createLinearGradient(0, PY0, 0, PY1);
      g.addColorStop(0, '#8ac8f0'); g.addColorStop(1, '#d8eef8');
      c.fillStyle = g; c.fillRect(PX0, PY0, PX1 - PX0, PY1 - PY0);
      c.fillStyle = '#ffffff'; var cx = 60 + (t * 10) % 140; circ(c, cx, 110, 18); circ(c, cx + 20, 104, 22); circ(c, cx + 40, 112, 16);
      nib(c, 'rgba(255,255,255,0.9)', 3); c.lineCap = 'round';
      for (var i = 0; i < 4; i++) { var y = 170 + i * 30, x = PX0 + ((t * 60 + i * 40) % 200) - 30; sline(c, x, y, x + 40, y); }
    },
    sea: function (c, t) { rect(c, '#bfe4f4', PX0, PY0, PX1 - PX0, 90); sea(c, t, PY0 + 90); },
    granite: function (c, t) {
      c.fillStyle = '#a8a4a0'; poly(c, [PMX - 66, 268, PMX - 58, 170, PMX - 10, 132, PMX + 50, 150, PMX + 68, 268]);
      var C = ['#f0eeea', '#e8a8a0', '#2a2a2e'];
      for (var i = 0; i < 46; i++) { var p = GRAN[i]; c.fillStyle = C[i % 3]; c.fillRect(p[0], p[1], 5 + (i % 4), 4 + (i % 3)); }
    },
    glass: function (c, t) {
      c.fillStyle = 'rgba(150,200,240,0.5)'; poly(c, [PMX - 44, 150, PMX + 44, 150, PMX + 36, 276, PMX - 36, 276]);
      nib(c, '#7a9ab8', 3); c.beginPath(); c.moveTo(PMX - 50, 120); c.lineTo(PMX - 38, 280); c.lineTo(PMX + 38, 280); c.lineTo(PMX + 50, 120); c.stroke();
      /* the spoon, stirring */
      var a = Math.sin(t * 3) * 0.25;
      c.save(); c.translate(PMX, 150); c.rotate(a);
      rect(c, '#c8ccd4', -3, -70, 6, 90); c.fillStyle = '#c8ccd4'; ell(c, 0, 26, 10, 7);
      c.restore();
      c.fillStyle = '#ffffff'; for (var i = 0; i < 4; i++) { var f = (t * 0.5 + i * 0.25) % 1; c.globalAlpha = 1 - f; c.fillRect(PMX - 24 + i * 14, 160 + f * 100, 4, 4); }
      c.globalAlpha = 1;
    }
  };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#1e2234', '#d6d8e2', true);
    var e = play ? ease(clamp((t - 0.4) / 1.1, 0, 1)) : 0;
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#eef0f6'); g.addColorStop(1, '#e0e4ee');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    /* the picture, in its frame */
    rect(c, '#f8f8fa', PX0, PY0, PX1 - PX0, PY1 - PY0);
    c.save(); c.beginPath(); c.rect(PX0, PY0, PX1 - PX0, PY1 - PY0); c.clip();
    PICS[C.id](c, play ? t : 0.8);
    c.restore();
    nib(c, '#9aa0b0', 2); c.strokeRect(PX0, PY0, PX1 - PX0, PY1 - PY0);
    /* the viewer's window: misty until she answers, then the particles */
    nib(c, 'rgba(90,100,130,0.5)', 2); c.setLineDash([4, 5]);
    sline(c, PX1, PY0 + 40, VX - VR * 0.7, VY - VR * 0.7); sline(c, PX1, PY1 - 40, VX - VR * 0.7, VY + VR * 0.7);
    c.setLineDash([]);
    c.save(); c.beginPath(); c.arc(VX, VY, VR, 0, TAU); c.clip();
    rect(c, '#f4f6fa', VX - VR, VY - VR, VR * 2, VR * 2);
    if (e > 0) { c.globalAlpha = e; VIEW[C.id](c, play ? t : 0); c.globalAlpha = 1; }
    c.fillStyle = 'rgba(200,206,222,' + 0.85 * (1 - e) + ')'; c.fillRect(VX - VR, VY - VR, VR * 2, VR * 2);
    c.restore();
    nib(c, '#3a4058', 7); c.beginPath(); c.arc(VX, VY, VR + 3, 0, TAU); c.stroke();
    nib(c, '#7a82a0', 2); c.beginPath(); c.arc(VX, VY, VR + 7, 0, TAU); c.stroke();
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, kindOf(C.k).name.toLowerCase(), VX, 312);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: each kind's own little particle picture */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#f4f6fa', x - 16, y - 16, 32, 32);
    if (id === 'element') { [[-7, -6], [6, -6], [-7, 7], [6, 7]].forEach(function (p) { c.fillStyle = '#e8c030'; circ(c, x + p[0], y + p[1], 5.5); }); }
    else if (id === 'compound') {
      nib(c, 'rgba(60,60,70,0.7)', 2); sline(c, x, y - 2, x - 8, y + 6); sline(c, x, y - 2, x + 8, y + 6);
      c.fillStyle = '#e0483a'; circ(c, x, y - 2, 7); c.fillStyle = '#f6f6f2'; circ(c, x - 8, y + 6, 4.5); circ(c, x + 8, y + 6, 4.5);
      nib(c, 'rgba(30,30,40,0.45)', 1); c.beginPath(); c.arc(x - 8, y + 6, 4.5, 0, TAU); c.stroke(); c.beginPath(); c.arc(x + 8, y + 6, 4.5, 0, TAU); c.stroke();
    } else {
      c.fillStyle = '#4a7ad8'; circ(c, x - 9, y - 6, 4.5); circ(c, x - 2, y - 6, 4.5);
      c.fillStyle = '#e0483a'; circ(c, x + 8, y + 6, 5);
      c.fillStyle = '#b07ad8'; circ(c, x - 6, y + 8, 4.5);
    }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'What is it?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var XM = GG.Matter = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 140, -1180, -300, 5, true, 2); },
    labelOf: function () { return ['ATOMS', 'particle viewer']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out what things are made of' : 'Tap to look at today\u2019s particle cards';
    },

    /* ---------- in the world ---------- */
    /* a round magnifier window on a stand. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#3a4058'; c.fillRect(-2, -22, 4, 10);
        c.fillStyle = '#3a4058'; c.beginPath(); c.arc(0, -32, 12, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#f4f6fa'; c.beginPath(); c.arc(0, -32, 9, 0, Math.PI * 2); c.fill();
        var P = [['#e0483a', -3, -34], ['#f6f6f2', -7, -30], ['#f6f6f2', 1, -30], ['#4a7ad8', 4, -36], ['#4a7ad8', 6, -31]];
        P.forEach(function (p) { c.fillStyle = p[0]; c.beginPath(); c.arc(p[1], p[2], 2.2, 0, Math.PI * 2); c.fill(); });
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'xm-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(XM, {
    key: 'matter', pre: 'xm', per: PER_DAY, order: order, qs: QS, facts: GG.MATTER_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'An element is made of only one kind of atom. A compound is different elements joined together. A mixture is things mixed together but not joined. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it an element, a compound or a mixture?';
    },
    run: 'Watch the particle viewer\u2026', more: 'And a question about what things are made of:',
    at: 'the particle viewer'
  });
  GG.tableBase(XM, { key: 'matter', pre: 'xm', hint: 'Near here there is a particle viewer. Is each thing an element, a compound or a mixture?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
