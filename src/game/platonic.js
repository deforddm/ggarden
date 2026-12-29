/* Guin's Garden - v1.434: Which Platonic solid?

   A board of four of the Platonic solids: the tetrahedron, the
   octahedron, the dodecahedron and the icosahedron (the fifth, the cube,
   is on the solid shapes board). Each day three cards come up, each about
   one of them, and she says which solid it is about. On the board on the
   right, the card's solid turns slowly round in the light, so she can see
   all its faces.

   Sources (Wikipedia, Platonic solid):
   - a Platonic solid is a convex, regular polyhedron: its faces are
     identical regular polygons, and the same number of faces meet at each
     vertex; there are only five;
   - tetrahedron: 4 triangular faces, 4 vertices, 6 edges; octahedron: 8
     triangular faces, 6 vertices, 12 edges; dodecahedron: 12 pentagonal
     faces, 20 vertices, 30 edges; icosahedron: 20 triangular faces, 12
     vertices, 30 edges; cube: 6 square faces, 8 vertices, 12 edges;
   - Plato associated earth with the cube, air with the octahedron and
     water with the icosahedron, and remarked of the dodecahedron that it
     was used for arranging the constellations on the whole heaven;
   - the last book of Euclid's Elements (Book XIII) is devoted to them;
   - the dual of each is another Platonic solid: the tetrahedron is its
     own, the cube and octahedron are a pair, and the dodecahedron and
     icosahedron are a pair;
   - Euler's observation that V - E + F = 2;
   - Kepler, Mysterium Cosmographicum (1596): the five solids set inside
     one another, with spheres between, as a model of the Solar System;
   - the tetrahedron, cube and octahedron all occur in crystal structures;
     Haeckel described radiolarians whose skeletons are shaped like
     regular polyhedra; atmospheric models use geodesic grids based on an
     icosahedron.
   (The cube, prism, pyramid and cylinder are on the solid shapes board,
   and faces, edges and corners on the parts of a shape board, so this
   board keeps to the other four Platonic solids.)

   Other files: index.html (#screen-platonic), css/style.css (#xo-stage),
   src/data/changelog.js and the notebook's topic list (Shapes and
   measures, with the tools for finding the way at sea). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,74,90,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10875;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'tet', name: 'Tetrahedron', short: 'Tetrahedron', secret: '4 triangle faces' },
    { id: 'oct', name: 'Octahedron', short: 'Octahedron', secret: '8 triangle faces' },
    { id: 'dod', name: 'Dodecahedron', short: 'Dodecahedron', secret: '12 pentagon faces' },
    { id: 'ico', name: 'Icosahedron', short: 'Icosahedron', secret: '20 triangle faces' }
  ];
  var CARDS = [
    { id: 'fourtri', k: 'tet', name: 'Fewest faces', ask: 'It has just four faces, all of them triangles: the fewest faces of any Platonic solid.',
      says: 'Tetrahedron! It has 4 corners and 6 edges.' },
    { id: 'selfpartner', k: 'tet', name: 'Its own partner', ask: 'Each Platonic solid has a partner shape. This one\u2019s partner is the very same shape as itself.',
      says: 'Tetrahedron! Each of the others has a different partner.' },
    { id: 'tripyramid', k: 'tet', name: 'A triangle pyramid', ask: 'It looks like a pyramid with a triangle for its base, instead of a square.',
      says: 'Tetrahedron! Three faces meet at each corner.' },
    { id: 'eighttri', k: 'oct', name: 'Eight triangles', ask: 'It has eight faces, all triangles, with four of them meeting at every corner.',
      says: 'Octahedron! It has 6 corners and 12 edges.' },
    { id: 'platoair', k: 'oct', name: 'Plato\u2019s air', ask: 'The Greek thinker Plato linked it with air, one of the elements people then thought everything was made of.',
      says: 'Octahedron! He linked the cube with earth.' },
    { id: 'cubepartner', k: 'oct', name: 'Partner of the cube', ask: 'It is the cube\u2019s partner: join up the middles of a cube\u2019s six faces, and you get this shape.',
      says: 'Octahedron! It looks like two square pyramids, base to base.' },
    { id: 'twelvepent', k: 'dod', name: 'Twelve pentagons', ask: 'Its twelve faces are all pentagons, shapes with five sides.',
      says: 'Dodecahedron! It is the only Platonic solid with pentagons.' },
    { id: 'twentycorners', k: 'dod', name: 'Twenty corners', ask: 'It has 20 corners, more than any other Platonic solid, and 30 edges.',
      says: 'Dodecahedron! Three faces meet at each corner.' },
    { id: 'wholeheaven', k: 'dod', name: 'For the whole heaven', ask: 'Plato wrote that this shape was used for arranging the constellations across the whole heaven.',
      says: 'Dodecahedron! Its partner is the icosahedron.' },
    { id: 'twentytri', k: 'ico', name: 'Twenty triangles', ask: 'It has twenty faces, all triangles: the most faces of any Platonic solid.',
      says: 'Icosahedron! Five triangles meet at each corner.' },
    { id: 'platowater', k: 'ico', name: 'Plato\u2019s water', ask: 'The Greek thinker Plato linked it with water, one of the elements people then thought everything was made of.',
      says: 'Icosahedron! It has 12 corners and 30 edges.' },
    { id: 'airgrid', k: 'ico', name: 'A grid for the air', ask: 'Some computer models of the air all round the Earth cover the whole globe with a grid based on this shape.',
      says: 'Icosahedron! Its partner is the dodecahedron.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'howmanyq', q: 'How many Platonic solids are there?',
      opts: ['Five', 'Three', 'Seven'], right: 0,
      why: 'There are only five: the tetrahedron, the cube, the octahedron, the dodecahedron and the icosahedron.' },
    { id: 'dodcornersq', q: 'How many corners does a dodecahedron have?',
      opts: ['20', '12', '30'], right: 0,
      why: 'A dodecahedron has 20 corners, 12 faces and 30 edges.' },
    { id: 'dodshapeq', q: 'What shape is each face of a dodecahedron?',
      opts: ['Pentagon', 'Triangle', 'Square'], right: 0,
      why: 'Its twelve faces are all pentagons.' },
    { id: 'octpartnerq', q: 'Which solid is the octahedron\u2019s partner?',
      opts: ['Cube', 'Sphere', 'Cone'], right: 0,
      why: 'The cube and the octahedron are partners.' },
    { id: 'icocornersq', q: 'How many corners does an icosahedron have?',
      opts: ['12', '20', '30'], right: 0,
      why: 'An icosahedron has 12 corners, 20 faces and 30 edges.' },
    { id: 'platonameq', q: 'Which Greek thinker are the Platonic solids named after?',
      opts: ['Plato', 'Homer', 'Aesop'], right: 0,
      why: 'They are named after Plato, who wrote about them.' },
    { id: 'euclidq', q: 'Whose great book of geometry, the Elements, ends with a part all about them?',
      opts: ['Euclid', 'Newton', 'Darwin'], right: 0,
      why: 'The last book of Euclid\u2019s Elements is about the Platonic solids.' },
    { id: 'keplerq', q: 'In 1596 Johannes Kepler set the five solids one inside another, as a model of what?',
      opts: ['The Solar System', 'A cathedral', 'A clock'], right: 0,
      why: 'Kepler used them in a model of the Solar System.' }
  ];
  GG.PLATONIC_FACTS = [
    'A Platonic solid has faces that are all the same regular shape, with the same number of faces meeting at every corner.',
    'There are only five Platonic solids: the tetrahedron, the cube, the octahedron, the dodecahedron and the icosahedron.',
    'The cube is the fifth Platonic solid, with 6 square faces, 8 corners and 12 edges.',
    'A tetrahedron has 4 faces, 4 corners and 6 edges.',
    'An octahedron has 8 faces, 6 corners and 12 edges.',
    'A dodecahedron has 12 faces, 20 corners and 30 edges.',
    'An icosahedron has 20 faces, 12 corners and 30 edges.',
    'For every Platonic solid, the corners take away the edges, add the faces, always make 2.',
    'The tetrahedron, the cube and the octahedron are all found in the shapes of crystals.',
    'Ernst Haeckel drew tiny sea creatures called radiolarians, some with skeletons shaped like Platonic solids.',
    'Plato linked the cube with earth, the octahedron with air and the icosahedron with water.',
    'The dodecahedron and the icosahedron are partners: join up the middles of the faces of one, and you get the other.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var PHI = (1 + Math.sqrt(5)) / 2;
  var COL = { tet: [232, 120, 96], oct: [96, 168, 224], dod: [150, 112, 214], ico: [92, 184, 128] };
  var SKY0 = '#eef4f8', SKY1 = '#d8e4ee', NIGHT0 = '#141c44', NIGHT1 = '#2a3466';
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
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  function poly(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); }
  /* ---------- the four solids, as corners and faces ---------- */
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  /* put each face's corners in order round it, seen from outside */
  function orderFace(V, f) {
    var m = [0, 0, 0]; f.forEach(function (i) { m[0] += V[i][0] / f.length; m[1] += V[i][1] / f.length; m[2] += V[i][2] / f.length; });
    var n = norm(m), u = norm(sub(V[f[0]], m)), w = cross(n, u);
    return f.slice().sort(function (a, b) { var pa = sub(V[a], m), pb = sub(V[b], m); return Math.atan2(dot(pa, w), dot(pa, u)) - Math.atan2(dot(pb, w), dot(pb, u)); });
  }
  /* every set of k corners that are all one edge apart from each other, as faces */
  function trisOf(V, edge) {
    var F = [], n = V.length, e2 = edge * edge, close = function (a, b) { var d = sub(V[a], V[b]); return Math.abs(dot(d, d) - e2) < 1e-6; };
    for (var a = 0; a < n; a++) for (var b = a + 1; b < n; b++) if (close(a, b)) for (var c3 = b + 1; c3 < n; c3++) if (close(a, c3) && close(b, c3)) F.push(orderFace(V, [a, b, c3]));
    return F;
  }
  var SOLID = {};
  (function () {
    var T = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(norm);
    SOLID.tet = { V: T, F: trisOf(T, Math.hypot(sub(T[0], T[1])[0], sub(T[0], T[1])[1], sub(T[0], T[1])[2])) };
    var O = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    SOLID.oct = { V: O, F: trisOf(O, Math.SQRT2) };
    var I = [], s, t2;
    for (s = -1; s <= 1; s += 2) for (t2 = -1; t2 <= 1; t2 += 2) { I.push([0, s, t2 * PHI]); I.push([s, t2 * PHI, 0]); I.push([t2 * PHI, 0, s]); }
    var IF = trisOf(I, 2); I = I.map(norm);
    SOLID.ico = { V: I, F: IF };
    /* the dodecahedron is the icosahedron's partner: a corner at the middle of each of its faces */
    var D = IF.map(function (f) { return norm([I[f[0]][0] + I[f[1]][0] + I[f[2]][0], I[f[0]][1] + I[f[1]][1] + I[f[2]][1], I[f[0]][2] + I[f[1]][2] + I[f[2]][2]]); });
    var DF = I.map(function (v, vi) { var f = []; IF.forEach(function (g, gi) { if (g.indexOf(vi) >= 0) f.push(gi); }); return orderFace(D, f); });
    SOLID.dod = { V: D, F: DF };
  })();
  var LIGHT = norm([-0.45, 0.6, 0.7]);
  /* turn a corner by ay round the up axis, then tip it by ax */
  function turn(v, ay, ax) {
    var x = v[0] * Math.cos(ay) + v[2] * Math.sin(ay), z = -v[0] * Math.sin(ay) + v[2] * Math.cos(ay), y = v[1];
    return [x, y * Math.cos(ax) - z * Math.sin(ax), y * Math.sin(ax) + z * Math.cos(ax)];
  }
  /* draw solid k, its middle at (x, y), r out to each corner, turned by ay
     and tipped by ax; the faces facing away are hidden, and the others
     shaded by how much they face the light; dots marks the corners in gold */
  function solid(c, k, x, y, r, ay, ax, opt) {
    var S = SOLID[k], col = (opt && opt.col) || COL[k], pre = opt && opt.pre, P = S.V.map(function (v) { if (opt && opt.flip) v = [-v[0], -v[1], -v[2]]; return turn(pre ? turn(v, pre[0], pre[1]) : v, ay, ax); }), fs = [];
    S.F.forEach(function (f, fi) {
      var m = [0, 0, 0]; f.forEach(function (i) { m[0] += P[i][0]; m[1] += P[i][1]; m[2] += P[i][2]; });
      var n = norm(m);
      if (n[2] > 0.02) fs.push({ f: f, z: n[2], b: 0.5 + 0.5 * Math.max(0, dot(n, LIGHT)), fi: fi });
    });
    fs.sort(function (a, b) { return a.z - b.z; });
    c.lineJoin = 'round';
    fs.forEach(function (F) {
      var pts = F.f.map(function (i) { return [x + P[i][0] * r, y - P[i][1] * r]; }), hi = opt && (opt.hi === F.fi || (opt.hi === 'front' && F === fs[fs.length - 1]));
      var b = F.b, cc = hi ? [255, 216, 74] : col;
      c.fillStyle = 'rgb(' + Math.round(cc[0] * b) + ',' + Math.round(cc[1] * b) + ',' + Math.round(cc[2] * b) + ')';
      poly(c, pts); c.fill();
      nib(c, 'rgba(255,255,255,0.55)', Math.max(0.6, r * 0.025)); poly(c, pts); c.stroke();
    });
    if (opt && opt.dots) {
      c.fillStyle = GOLD;
      P.forEach(function (p) { if (p[2] > -0.05) circ(c, x + p[0] * r, y - p[1] * r, Math.max(1.2, r * 0.05)); });
    }
    return P;
  }
  /* the edges of solid k as thin lines (a wire frame), all of them */
  function wire(c, k, x, y, r, ay, ax, colr, wdt, pre) {
    var S = SOLID[k], P = S.V.map(function (v) { return turn(pre ? turn(v, pre[0], pre[1]) : v, ay, ax); }), done = {};
    nib(c, colr, wdt);
    S.F.forEach(function (f) {
      for (var i = 0; i < f.length; i++) {
        var a = f[i], b = f[(i + 1) % f.length], key = Math.min(a, b) + '-' + Math.max(a, b);
        if (done[key]) continue; done[key] = 1;
        sline(c, x + P[a][0] * r, y - P[a][1] * r, x + P[b][0] * r, y - P[b][1] * r);
      }
    });
  }
  /* a cube's edges, its corners at (+-1, +-1, +-1) * r / sqrt(3) */
  function cubeWire(c, x, y, r, ay, ax, colr, wdt) {
    var V = [], s = r / Math.sqrt(3), i, j;
    for (i = 0; i < 8; i++) V.push(turn([(i & 1 ? 1 : -1), (i & 2 ? 1 : -1), (i & 4 ? 1 : -1)], ay, ax));
    nib(c, colr, wdt);
    for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) { var d = i ^ j; if (d === 1 || d === 2 || d === 4) sline(c, x + V[i][0] * s, y - V[i][1] * s, x + V[j][0] * s, y - V[j][1] * s); }
  }
  function stars(c, x, y, w, h, n) {
    c.fillStyle = 'rgba(255,255,255,0.85)';
    for (var i = 0; i < n; i++) circ(c, x + (i * 47) % w, y + (i * 29 + (i % 3) * 11) % h, 0.8 + (i % 3) * 0.4);
  }
  /* the turn that stands the tetrahedron on one face, a corner straight up */
  var UPRIGHT = [-Math.PI / 4, -Math.atan2(Math.sqrt(2 / 3), Math.sqrt(1 / 3))];
  function shadow(c, x, y, rx) { c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, x, y, rx, rx * 0.22); }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'fourtri') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      shadow(c, 110, 236, 60);
      solid(c, 'tet', 110, 168, 78, 1.0, 0.35, { pre: UPRIGHT });
      tag(c, 'fewest faces', 110, 282);
    } else if (id === 'selfpartner') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      solid(c, 'tet', 110, 168, 26, 1.0, 0.35, { pre: UPRIGHT, flip: true });
      wire(c, 'tet', 110, 168, 80, 1.0, 0.35, 'rgba(160,70,50,0.85)', 2.4, UPRIGHT);
      tag(c, 'its own partner', 110, 282);
    } else if (id === 'tripyramid') {
      backdrop(c, 18, 54, 184, 248, '#9ad0f0', '#e6f2fa');
      c.fillStyle = '#e8cc8a'; c.fillRect(18, 214, 184, 88);
      shadow(c, 112, 220, 58);
      solid(c, 'tet', 110, 160, 72, 1.1, 0.3, { pre: UPRIGHT, col: [226, 180, 110] });
      tag(c, 'a triangle pyramid', 110, 282);
    } else if (id === 'eighttri') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      shadow(c, 110, 254, 50);
      solid(c, 'oct', 110, 160, 86, 0.4, 0.28);
      tag(c, 'eight triangles', 110, 282);
    } else if (id === 'platoair') {
      backdrop(c, 18, 54, 184, 248, '#8ac4e8', '#e0f2fa');
      nib(c, 'rgba(255,255,255,0.85)', 3);
      [[30, 90], [130, 76], [40, 230], [140, 240]].forEach(function (q) { c.beginPath(); c.moveTo(q[0], q[1]); c.bezierCurveTo(q[0] + 20, q[1] - 10, q[0] + 40, q[1] + 10, q[0] + 56, q[1]); c.stroke(); c.beginPath(); c.arc(q[0] + 56, q[1] - 7, 7, Math.PI / 2, Math.PI * 1.9, true); c.stroke(); });
      solid(c, 'oct', 110, 164, 70, 0.7, 0.3);
      tag(c, 'Plato\u2019s air', 110, 282);
    } else if (id === 'cubepartner') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      cubeWire(c, 110, 164, 62 * Math.sqrt(3), 0.5, 0.4, 'rgba(60,90,130,0.25)', 2);
      solid(c, 'oct', 110, 164, 62, 0.5, 0.4);
      cubeWire(c, 110, 164, 62 * Math.sqrt(3), 0.5, 0.4, 'rgba(40,70,110,0.75)', 2.2);
      tag(c, 'partner of the cube', 110, 282);
    } else if (id === 'twelvepent') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      shadow(c, 110, 248, 56);
      solid(c, 'dod', 110, 164, 76, 0.3, 0.45, { hi: 'front' });
      tag(c, 'twelve pentagons', 110, 282);
    } else if (id === 'twentycorners') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      solid(c, 'dod', 110, 174, 68, 0.9, 0.3, { dots: true });
      box(c, '20', 110, 80, 60);
      tag(c, 'twenty corners', 110, 282);
    } else if (id === 'wholeheaven') {
      backdrop(c, 18, 54, 184, 248, NIGHT0, NIGHT1);
      stars(c, 18, 54, 184, 248, 40);
      nib(c, 'rgba(200,214,255,0.6)', 1.2);
      [[34, 80, 54, 96], [54, 96, 76, 88], [76, 88, 92, 104], [150, 74, 168, 90], [168, 90, 186, 82], [168, 90, 176, 110]].forEach(function (q) { sline(c, q[0], q[1], q[2], q[3]); });
      c.fillStyle = '#ffffff'; [[34, 80], [54, 96], [76, 88], [92, 104], [150, 74], [168, 90], [186, 82], [176, 110]].forEach(function (q) { circ(c, q[0], q[1], 2); });
      solid(c, 'dod', 110, 182, 64, 0.6, 0.35, { col: [176, 150, 236] });
      tag(c, 'for the whole heaven', 110, 282);
    } else if (id === 'twentytri') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      shadow(c, 110, 250, 56);
      solid(c, 'ico', 110, 164, 78, 0.35, 0.3);
      tag(c, 'twenty triangles', 110, 282);
    } else if (id === 'platowater') {
      backdrop(c, 18, 54, 184, 248, '#a8d8f0', '#e6f4fa');
      backdrop(c, 18, 200, 184, 102, '#4a9ad0', '#2a6aa8');
      nib(c, 'rgba(255,255,255,0.7)', 2);
      for (i = 0; i < 6; i++) { var wy = 214 + i * 12, wx = 24 + (i % 2) * 30; for (var j = 0; j < 4; j++) { c.beginPath(); c.arc(wx + j * 48, wy, 9, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); } }
      solid(c, 'ico', 110, 150, 60, 0.8, 0.3);
      tag(c, 'Plato\u2019s water', 110, 282);
    } else if (id === 'airgrid') {
      backdrop(c, 18, 54, 184, 248, NIGHT0, NIGHT1);
      stars(c, 18, 54, 184, 248, 24);
      globe(c, 110, 166, 78, 0.5, 0.3);
      tag(c, 'a grid for the air', 110, 282);
    }
    c.restore();
  }
  /* the Earth, its middle at (x, y), r across, with a grid on it made from
     an icosahedron's edges, bent round the globe */
  function globe(c, x, y, r, ay, ax) {
    var g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
    g.addColorStop(0, '#6ab8f0'); g.addColorStop(1, '#2a6ab0');
    c.fillStyle = g; circ(c, x, y, r);
    c.fillStyle = '#5aa85a';
    [[-0.4, -0.3, 0.32, 0.22, 0.4], [0.3, 0.1, 0.26, 0.36, -0.3], [-0.1, 0.5, 0.22, 0.12, 0.2]].forEach(function (q) { ell(c, x + q[0] * r, y + q[1] * r, q[2] * r, q[3] * r, q[4]); });
    var S = SOLID.ico, done = {};
    nib(c, 'rgba(255,240,170,0.85)', Math.max(1, r * 0.022));
    S.F.forEach(function (f) {
      for (var i = 0; i < 3; i++) {
        var a = f[i], b = f[(i + 1) % 3], key = Math.min(a, b) + '-' + Math.max(a, b);
        if (done[key]) continue; done[key] = 1;
        var prev = null;
        for (var s = 0; s <= 12; s++) {
          var u = s / 12, p = turn(norm([S.V[a][0] * (1 - u) + S.V[b][0] * u, S.V[a][1] * (1 - u) + S.V[b][1] * u, S.V[a][2] * (1 - u) + S.V[b][2] * u]), ay, ax);
          if (prev && p[2] > 0 && prev[2] > 0) sline(c, x + prev[0] * r, y - prev[1] * r, x + p[0] * r, y - p[1] * r);
          prev = p;
        }
      }
    });
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e4a5a';
  var IX = { tet: 238, oct: 284, dod: 330, ico: 376 }, IY = 86;
  var WX = { tet: 222, oct: 310, dod: 222, ico: 310 }, WY = { tet: 140, oct: 140, dod: 206, ico: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far the solid has turned round its upright, in radians: half a turn in each go */
  function turning(f) { return 0.4 + ease(clamp(+f || 0, 0, 1)) * Math.PI; }
  /* how far it is tipped towards her, so she sees its top: a little more part way */
  function tipping(f) { return 0.3 + 0.12 * Math.sin(clamp(+f || 0, 0, 1) * Math.PI); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, ay = turning(f), ax = tipping(f);
    c.lineCap = 'round'; c.lineJoin = 'round';
    backdrop(c, x, y, WW, WH, SKY0, SKY1);
    shadow(c, x + 42, y + 56, 20);
    if (k === 'tet') solid(c, 'tet', x + 42, y + 34, 25, ay, ax, { pre: UPRIGHT });
    else solid(c, k, x + 42, y + 30, k === 'oct' ? 25 : 24, ay, ax);
    c.restore();
  }
  var SAY = { tet: 'four faces', oct: 'eight faces', dod: 'twelve faces', ico: 'twenty faces' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-platonic', BG, 0.6, function (e2) {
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

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    backdrop(c, x - 15, y - 15, 30, 30, SKY0, SKY1);
    if (k === 'tet') solid(c, 'tet', x, y + 2, 12, 1.0, 0.35, { pre: UPRIGHT });
    else solid(c, k, x, y, 11.5, 0.5, 0.35);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which solid is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Platonic = GG.dr.kit('platonic', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.turning = turning; SET.tipping = tipping; SET.SOLID = SOLID;
  GG.pickTable(SET, {
    key: 'platonic', pre: 'xo', per: PER_DAY, order: order, qs: QS, facts: GG.PLATONIC_FACTS, next: 'nextCard',
    intro: 'The tetrahedron, the octahedron, the dodecahedron and the icosahedron are four of the five Platonic solids.',
    q: 'Which solid is it?',
    run: 'Off to find out\u2026', more: 'And a question about the Platonic solids:',
    at: 'the Platonic solids board'
  });
  GG.tableBase(SET, { label: ['PLATONIC SOLIDS', 'Platonic solids board'], prompt: ['Tap to look at the Platonic solids', 'Tap to look at today\u2019s Platonic solids cards'], spot: [361, 1180, -300, 14, true, 2], key: 'platonic', pre: 'xo', hint: 'Near here there is a Platonic solids board. Is each card about the tetrahedron, the octahedron, the dodecahedron or the icosahedron?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with an icosahedron on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      backdrop(c, -15, -47, 30, 28, SKY0, SKY1);
      c.lineCap = 'round'; c.lineJoin = 'round';
      solid(c, 'ico', 0, -33, 11, 0.5, 0.35);
    }], draw: ['xo-stage', GG.dr.scene(SET, 'screen-platonic', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
