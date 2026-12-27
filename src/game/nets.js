/* Guin's Garden - v1.282: Cube, prism, pyramid or cylinder?

   A net board: on the left of the card, a flat pattern drawn on paper,
   like six squares in a cross, three rectangles with a triangle at each
   end, a square with a triangle on every side, or a rectangle with a
   circle above and below it; on the right, a dark board. Each day three
   cards come up, one at a time, out of twelve, and she says which solid
   shape the pattern folds up into: a cube, a triangular prism, a
   square-based pyramid or a cylinder. Then the board lays that card's net
   out flat and folds it up, face by face, into its solid, turning it a
   little so she can see it from the side.
   It goes with the solid shape board (v1.228), which sorts curved solids,
   and the shape parts board (v1.255), which names faces, edges and
   corners; neither shows a solid laid out flat.
   Every fact was checked (December 2026):
   - Wolfram MathWorld, "Net": a net is a plane diagram in which the edges
     of a polyhedron are shown, also called a development or pattern; the
     cube has 11 distinct nets, the tetrahedron 2 and the octahedron 11,
     the same as the cube, as a solid and its dual have the same number;
     nets are not unique, and one net can fold into more than one solid,
     so a net should say which edges are joined.
   - MathWorld, "Cube": six square faces meeting at right angles, eight
     vertices and 12 edges.
   - MathWorld, "Triangular prism": two triangular bases and three
     rectangular sides; it has nine distinct nets.
   - MathWorld, "Pyramid": one face, the base, a polygon, and all the
     other faces triangles meeting at a common vertex, the apex; "Square
     pyramid": a pyramid with a square base and four triangles.
   - MathWorld, "Octahedron": eight equilateral triangle faces; "Tetrahedron":
     four triangular faces.
   - MathWorld, "Dice": the most common die is a six-sided cube numbered
     1 to 6, with opposite faces always summing to seven.
   - OpenStax, Contemporary Mathematics, 10.7 "Volume and surface area": a
     right cylinder has congruent circles as its top and base; cut down
     the side and rolled out flat, its side is a rectangle whose length is
     the circumference of the circular base; its surface area is the two
     circles and the rectangle.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.nets = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,36,54,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 6315;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cube', name: 'Cube', short: 'Cube', secret: 'Six square faces' },
    { id: 'prism', name: 'Prism', short: 'Prism', secret: 'Two triangle ends' },
    { id: 'pyr', name: 'Pyramid', short: 'Pyramid', secret: 'Four triangles meet' },
    { id: 'cyl', name: 'Cylinder', short: 'Cylinder', secret: 'Two circles, a tube' }
  ];
  var CARDS = [
    { id: 'cross', k: 'cube', name: 'A cross shape', ask: 'Six squares joined in the shape of a cross.',
      says: 'Cube! Six squares like these fold up into a cube, each square one of its faces.' },
    { id: 'steps', k: 'cube', name: 'Like a staircase', ask: 'Six squares joined in pairs that step down like a staircase.',
      says: 'Cube! A cube has 11 different nets, and this staircase is one of them.' },
    { id: 'dice', k: 'cube', name: 'Spots from 1 to 6', ask: 'A flat pattern for a dice, with spots from 1 to 6 on its squares.',
      says: 'Cube! A dice is a cube, and the spots on its opposite faces always add up to 7.' },
    { id: 'row', k: 'prism', name: 'Three in a row', ask: 'Three rectangles in a row, with a triangle above and below the middle one.',
      says: 'Prism! The rectangles fold round into a tube with three sides, and the triangles close its ends.' },
    { id: 'apart', k: 'prism', name: 'Triangles apart', ask: 'Three rectangles in a row, with a triangle above one end rectangle and below the other.',
      says: 'Prism! Its triangles can sit on different rectangles, and it still folds into a triangular prism.' },
    { id: 'nine', k: 'prism', name: 'Nine ways to lay out', ask: 'Two triangles and three rectangles, which can be laid out flat in nine different ways.',
      says: 'Prism! A triangular prism has nine different nets.' },
    { id: 'star', k: 'pyr', name: 'A four-pointed star', ask: 'A square with a triangle on each of its four sides.',
      says: 'Pyramid! The four triangles fold up over the square and meet at one point.' },
    { id: 'fan', k: 'pyr', name: 'Fanned out', ask: 'Four triangles fanned out round one point, with a square below one of them.',
      says: 'Pyramid! The triangles fold round to meet at their shared point, and the square closes the bottom.' },
    { id: 'apex', k: 'pyr', name: 'Halfway folded', ask: 'A square, with four triangles leaning in to meet at one point.',
      says: 'Pyramid! A pyramid\u2019s triangle faces all meet at one point, called its apex.' },
    { id: 'roll', k: 'cyl', name: 'Ready to roll', ask: 'A rectangle with a circle touching its top and another touching its bottom.',
      says: 'Cylinder! The rectangle rolls round into a tube, and the two circles close its ends.' },
    { id: 'label', k: 'cyl', name: 'Peeled off', ask: 'A paint tin\u2019s paper label, peeled off and laid flat, with its round lid and base.',
      says: 'Cylinder! Unroll the curved side of a cylinder and it lies flat as a rectangle.' },
    { id: 'around', k: 'cyl', name: 'Just long enough', ask: 'A rectangle exactly as long as the distance round each of the two circles beside it.',
      says: 'Cylinder! The rectangle is as long as the circles\u2019 circumference, so it wraps round them exactly.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'what', q: 'What is the net of a solid shape?',
      opts: ['A flat pattern that folds up into it', 'A box to keep it in', 'A drawing of it from above'], right: 0,
      why: 'A net is a flat pattern of a solid\u2019s faces that folds up to make it.' },
    { id: 'cubenets', q: 'How many different nets does a cube have?',
      opts: ['11', '24', '6'], right: 0,
      why: 'A cube has 11 different nets, each made of six squares.' },
    { id: 'prismnets', q: 'How many different nets does a triangular prism have?',
      opts: ['9', '11', '2'], right: 0,
      why: 'A triangular prism has nine different nets.' },
    { id: 'tetra', q: 'A tetrahedron is a solid made of four triangles. How many different nets does it have?',
      opts: ['2', '11', '6'], right: 0,
      why: 'A tetrahedron has just two different nets.' },
    { id: 'octa', q: 'An octahedron has eight triangle faces. How many different nets does it have?',
      opts: ['11', '8', '43,380'], right: 0,
      why: 'An octahedron has 11 nets, the same number as a cube.' },
    { id: 'dice', q: 'On an ordinary dice, what do the spots on two opposite faces add up to?',
      opts: ['7', '6', '12'], right: 0,
      why: 'On a dice, the spots on opposite faces always add up to 7.' },
    { id: 'side', q: 'Unroll the curved side of a cylinder. What shape does it make?',
      opts: ['A rectangle', 'A circle', 'A triangle'], right: 0,
      why: 'The curved side of a cylinder unrolls into a rectangle.' },
    { id: 'long', q: 'How long is the rectangle in a cylinder\u2019s net?',
      opts: ['As long as the distance round its circles', 'As long as the cylinder is tall', 'Half as long as its circles are wide'], right: 0,
      why: 'The rectangle is as long as the circumference of the circles, so it wraps round them exactly.' }
  ];
  GG.NET_FACTS = [
    'A net is a flat pattern of a solid\u2019s faces. Fold it up along its edges and it makes the solid.',
    'A cube has six square faces, 12 edges and eight corners. It has 11 different nets.',
    'A triangular prism has two triangle ends and three rectangle sides. It has nine different nets.',
    'A pyramid has a base, and triangle faces that all meet at one point, called its apex.',
    'A square-based pyramid has a square base and four triangle faces.',
    'A tetrahedron is a solid made of four triangles. It has just two different nets.',
    'An octahedron has eight triangle faces and 11 nets, the same number as a cube.',
    'A cylinder\u2019s net is a rectangle and two circles, one circle for each end.',
    'Unroll the curved side of a cylinder and it lies flat as a rectangle, as long as the distance round its circles.',
    'On an ordinary dice, which is a cube, the spots on opposite faces always add up to 7.',
    'Some nets can fold up into more than one solid, so a net should show which edges join.'
  ];

  /* ---------- nets: faces in flat units, each hinged to the face before it ---------- */
  var TAU = Math.PI * 2, R3 = Math.sqrt(3), INK = '#1e2434', GOLD = '#ffd84a';
  var COLS = ['#7ab8ec', '#f0b45a', '#8ad08a', '#e88aa8', '#b49aec', '#f0dc6a'];
  function sq(x, y) { return [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]; }
  /* a face: [corners, parent, hinge start, hinge end, angle, colour, edges to draw] */
  function F(p, par, a, b, ang, col, ed) { return { p: p, par: par, a: a, b: b, ang: ang, col: col, ed: ed }; }
  var Q = Math.PI / 2;
  var CROSS = [F(sq(0, 0), -1, 0, 0, 0, 0), F(sq(-1, 0), 0, [0, 0], [0, 1], Q, 1), F(sq(1, 0), 0, [1, 0], [1, 1], Q, 2),
    F(sq(0, -1), 0, [0, 0], [1, 0], Q, 3), F(sq(0, 1), 0, [0, 1], [1, 1], Q, 4), F(sq(0, 2), 4, [0, 2], [1, 2], Q, 5)];
  var STEPS = [F(sq(1, 1), -1, 0, 0, 0, 0), F(sq(1, 0), 0, [1, 1], [2, 1], Q, 1), F(sq(0, 0), 1, [1, 0], [1, 1], Q, 2),
    F(sq(2, 1), 0, [2, 1], [2, 2], Q, 3), F(sq(2, 2), 3, [2, 2], [3, 2], Q, 4), F(sq(3, 2), 4, [3, 2], [3, 3], Q, 5)];
  /* a triangular prism: sides 1 long, 1.4 deep */
  var PH = 1.4, TH = R3 / 2, P3 = Math.PI * 2 / 3;
  function bx(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
  var ROW = [F(bx(0, 0, 1, PH), -1, 0, 0, 0, 0), F(bx(-1, 0, 0, PH), 0, [0, 0], [0, PH], P3, 1), F(bx(1, 0, 2, PH), 0, [1, 0], [1, PH], P3, 2),
    F([[0, 0], [1, 0], [0.5, -TH]], 0, [0, 0], [1, 0], Q, 3), F([[0, PH], [1, PH], [0.5, PH + TH]], 0, [0, PH], [1, PH], Q, 3)];
  var APART = [F(bx(0, 0, 1, PH), -1, 0, 0, 0, 0), F(bx(-1, 0, 0, PH), 0, [0, 0], [0, PH], P3, 1), F(bx(1, 0, 2, PH), 0, [1, 0], [1, PH], P3, 2),
    F([[-1, 0], [0, 0], [-0.5, -TH]], 1, [-1, 0], [0, 0], Q, 3), F([[1, PH], [2, PH], [1.5, PH + TH]], 2, [1, PH], [2, PH], Q, 3)];
  var SAME = [F(bx(0, 0, 1, PH), -1, 0, 0, 0, 0), F(bx(-1, 0, 0, PH), 0, [0, 0], [0, PH], P3, 1), F(bx(1, 0, 2, PH), 0, [1, 0], [1, PH], P3, 2),
    F([[-1, 0], [0, 0], [-0.5, -TH]], 1, [-1, 0], [0, 0], Q, 3), F([[-1, PH], [0, PH], [-0.5, PH + TH]], 1, [-1, PH], [0, PH], Q, 3)];
  /* a square-based pyramid: base 1, slant height 0.9 */
  var SL = 0.9, PA = Math.acos(-0.5 / SL), PH2 = SL * Math.sin(PA);
  var STAR = [F(bx(-0.5, -0.5, 0.5, 0.5), -1, 0, 0, 0, 0),
    F([[-0.5, -0.5], [0.5, -0.5], [0, -0.5 - SL]], 0, [-0.5, -0.5], [0.5, -0.5], PA, 1),
    F([[0.5, -0.5], [0.5, 0.5], [0.5 + SL, 0]], 0, [0.5, -0.5], [0.5, 0.5], PA, 2),
    F([[0.5, 0.5], [-0.5, 0.5], [0, 0.5 + SL]], 0, [0.5, 0.5], [-0.5, 0.5], PA, 3),
    F([[-0.5, 0.5], [-0.5, -0.5], [-0.5 - SL, 0]], 0, [-0.5, 0.5], [-0.5, -0.5], PA, 4)];
  /* the fan: four triangles round their shared point, the square below the third */
  var FAN = (function () {
    var e = Math.sqrt(SL * SL + 0.25), th = 2 * Math.atan(0.5 / SL), a0 = Math.PI / 2 + 2.5 * th, P = [0, 0], q = [], i;
    for (i = 0; i <= 4; i++) q.push([e * Math.cos(a0 - i * th), e * Math.sin(a0 - i * th)]);
    /* the fold between two side faces: the angle between their outward normals */
    var g = Math.acos(0.25 / (PH2 * PH2 + 0.25));
    var m = [(q[2][0] + q[3][0]) / 2, (q[2][1] + q[3][1]) / 2], ux = q[3][0] - q[2][0], uy = q[3][1] - q[2][1];
    var sqr = [q[2], q[3], [q[3][0] + uy, q[3][1] - ux], [q[2][0] + uy, q[2][1] - ux]];
    if (sqr[2][0] * m[0] + sqr[2][1] * m[1] < m[0] * m[0] + m[1] * m[1]) sqr = [q[2], q[3], [q[3][0] - uy, q[3][1] + ux], [q[2][0] - uy, q[2][1] + ux]];
    return [F(sqr, -1, 0, 0, 0, 0), F([P, q[2], q[3]], 0, q[2], q[3], PA, 2),
      F([P, q[1], q[2]], 1, P, q[2], g, 1), F([P, q[3], q[4]], 1, P, q[3], g, 3), F([P, q[0], q[1]], 2, P, q[1], g, 4)];
  })();
  /* a cylinder: radius 0.5, 1.2 long, its side in 15 strips that curl out from the middle one */
  var CR = 0.5, CL = 1.2, NS = 15;
  var CYL = (function () {
    var W = TAU * CR, w = W / NS, mid = (NS - 1) / 2, L = [], i, idx = {};
    function strip(i) { return bx(i * w, 0, (i + 1) * w, CL); }
    L.push(F(strip(mid), -1, 0, 0, 0, 0, [1, 0, 1, 0])); idx[mid] = 0;
    for (i = mid + 1; i < NS; i++) { idx[i] = L.length; L.push(F(strip(i), idx[i - 1], [i * w, 0], [i * w, CL], TAU / NS, 0, [1, i === NS - 1 ? 1 : 0, 1, 0])); }
    for (i = mid - 1; i >= 0; i--) { idx[i] = L.length; L.push(F(strip(i), idx[i + 1], [(i + 1) * w, 0], [(i + 1) * w, CL], TAU / NS, 0, [1, 0, 1, i === 0 ? 1 : 0])); }
    function disc(cy) { var P = []; for (var j = 0; j < 28; j++) P.push([W / 2 + CR * Math.cos(j / 28 * TAU), cy + CR * Math.sin(j / 28 * TAU)]); return P; }
    L.push(F(disc(-CR), 0, [mid * w, 0], [(mid + 1) * w, 0], Q, 1));
    L.push(F(disc(CL + CR), 0, [mid * w, CL], [(mid + 1) * w, CL], Q, 1));
    return L;
  })();
  /* each face lifts towards the viewer: the side of its hinge its middle is on says which way */
  [CROSS, STEPS, ROW, APART, SAME, STAR, FAN, CYL].forEach(function (N) {
    N.forEach(function (f) {
      var cx = 0, cy = 0;
      f.p.forEach(function (q) { cx += q[0]; cy += q[1]; });
      cx /= f.p.length; cy /= f.p.length;
      if (f.par < 0) return;
      var ux = f.b[0] - f.a[0], uy = f.b[1] - f.a[1], l = Math.hypot(ux, uy);
      f.u = [ux / l, uy / l];
      f.sg = (ux * (cy - f.a[1]) - uy * (cx - f.a[0])) > 0 ? 1 : -1;
    });
  });
  var NET = { cross: CROSS, steps: STEPS, dice: CROSS, row: ROW, apart: APART, nine: ROW, star: STAR, fan: FAN, apex: STAR, roll: CYL, label: CYL, around: CYL };
  var KNET = { cube: CROSS, prism: ROW, pyr: STAR, cyl: CYL };
  /* the corners of every face, folded by the fraction t of each hinge's angle */
  function fold(N, t) {
    var cs = N.map(function (f) { return f.par < 0 ? null : [Math.cos(f.ang * f.sg * t), Math.sin(f.ang * f.sg * t)]; });
    return N.map(function (f) {
      return f.p.map(function (q) {
        var x = q[0], y = q[1], z = 0, g = f, k = N.indexOf(f);
        while (g.par >= 0) {
          var co = cs[k][0], si = cs[k][1], ux = g.u[0], uy = g.u[1], vx = x - g.a[0], vy = y - g.a[1], vz = z;
          var d = (ux * vx + uy * vy) * (1 - co);
          x = g.a[0] + vx * co + uy * vz * si + ux * d;
          y = g.a[1] + vy * co - ux * vz * si + uy * d;
          z = vz * co + (ux * vy - uy * vx) * si;
          k = g.par; g = N[k];
        }
        return [x, y, z];
      });
    });
  }
  /* the cylinder's strips: their own colour along the edges they share, to hide the joins */
  function seams(c, f, S) {
    c.strokeStyle = COLS[f.col]; c.lineWidth = 1.2; c.lineCap = 'butt'; c.beginPath();
    for (var j = 0; j < S.length; j++) if (!f.ed[j]) { c.moveTo(S[j][0], S[j][1]); c.lineTo(S[(j + 1) % S.length][0], S[(j + 1) % S.length][1]); }
    c.stroke(); c.lineCap = 'round';
  }
  /* the edges' colour, from dark ink (0) to gold (1) */
  function edgeCol(g) {
    if (g <= 0) return INK;
    if (g >= 1) return GOLD;
    var A = [30, 36, 52], B = [255, 216, 74];
    return 'rgb(' + A.map(function (v, i) { return Math.round(v + (B[i] - v) * g); }).join(',') + ')';
  }
  /* draws a net folded by t, centred on (cx, cy), s pixels to a unit, seen from b
     above the ground (b = 90 degrees looks straight down) and turned by w, its
     edges gold by the fraction gold */
  function show(c, N, t, cx, cy, s, b, w, gold, lw) {
    var ec = edgeCol(gold);
    var P = fold(N, t), gx = 0, gy = 0, gz = 0, n = 0, sb = Math.sin(b), cb = Math.cos(b), sw = Math.sin(w), cw = Math.cos(w);
    P.forEach(function (F2) { F2.forEach(function (q) { gx += q[0]; gy += q[1]; gz += q[2]; n++; }); });
    gx /= n; gy /= n; gz /= n;
    var faces = P.map(function (F2, i) {
      var dep = 0, S = F2.map(function (q) {
        var x = q[0] - gx, y = q[1] - gy, z = q[2] - gz, x1 = x * cw - y * sw, y1 = x * sw + y * cw;
        dep += y1 * cb + z * sb;
        return [cx + s * x1, cy + s * (y1 * sb - z * cb)];
      });
      /* how squarely the face looks at us, from its first three corners */
      var A = F2[0], B = F2[1], C3 = F2[2], ax = B[0] - A[0], ay = B[1] - A[1], az = B[2] - A[2], bx2 = C3[0] - A[0], by = C3[1] - A[1], bz = C3[2] - A[2];
      var nx = ay * bz - az * by, ny = az * bx2 - ax * bz, nz = ax * by - ay * bx2, nl = Math.hypot(nx, ny, nz) || 1;
      var ny1 = nx * sw + ny * cw, lit = Math.abs((ny1 * cb + nz * sb) / nl);
      return { i: i, S: S, d: dep / S.length, lit: lit };
    }).sort(function (A, B) { return A.d - B.d; });
    c.lineJoin = 'round';
    faces.forEach(function (o) {
      var f = N[o.i], S = o.S, j;
      c.fillStyle = COLS[f.col]; c.beginPath(); c.moveTo(S[0][0], S[0][1]);
      for (j = 1; j < S.length; j++) c.lineTo(S[j][0], S[j][1]);
      c.closePath(); c.fill();
      if (o.lit < 0.98) { c.fillStyle = 'rgba(10,14,30,' + (0.42 * (1 - o.lit)).toFixed(3) + ')'; c.fill(); }
      if (f.ed) seams(c, f, S);
      c.strokeStyle = ec; c.lineWidth = lw; c.beginPath();
      for (j = 0; j < S.length; j++) {
        if (f.ed && !f.ed[j]) continue;
        var A = S[j], B = S[(j + 1) % S.length];
        c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]);
      }
      c.stroke();
    });
  }
  /* a net laid flat on paper, with its fold lines dashed */
  function flat(c, N, cx, cy, s) {
    var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    N.forEach(function (f) { f.p.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }); });
    var ox = cx - s * (x0 + x1) / 2, oy = cy - s * (y0 + y1) / 2;
    N.forEach(function (f) {
      c.fillStyle = COLS[f.col]; c.beginPath();
      f.p.forEach(function (q, j) { if (j) c.lineTo(ox + s * q[0], oy + s * q[1]); else c.moveTo(ox + s * q[0], oy + s * q[1]); });
      c.closePath(); c.fill();
      if (f.ed) seams(c, f, f.p.map(function (q) { return [ox + s * q[0], oy + s * q[1]]; }));
      nib(c, INK, 2.5); c.beginPath();
      f.p.forEach(function (q, j) {
        if (f.ed && !f.ed[j]) return;
        var r = f.p[(j + 1) % f.p.length];
        c.moveTo(ox + s * q[0], oy + s * q[1]); c.lineTo(ox + s * r[0], oy + s * r[1]);
      });
      c.stroke();
    });
    /* the fold lines, but not the side's curl */
    nib(c, 'rgba(255,255,255,0.95)', 2); c.setLineDash([5, 4]);
    N.forEach(function (f) { if (f.par >= 0 && !(N === CYL && f.col === 0)) sline(c, ox + s * f.a[0], oy + s * f.a[1], ox + s * f.b[0], oy + s * f.b[1]); });
    c.setLineDash([]);
    return [ox, oy];
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var PAPER = '#f4ecd8';
  function paper(c) {
    rect(c, '#c8a878', 18, 54, 184, 248);
    rect(c, PAPER, 26, 62, 168, 232);
    nib(c, 'rgba(120,150,190,0.22)', 1);
    for (var x = 34; x < 194; x += 12) sline(c, x, 62, x, 294);
    for (var y = 70; y < 294; y += 12) sline(c, 26, y, 194, y);
  }
  /* the spots on a dice face, n of them, round (x, y) */
  var PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  function pips(c, x, y, n, s) { c.fillStyle = INK; PIPS[n].forEach(function (p) { circ(c, x + p[0] * s * 0.26, y + p[1] * s * 0.26, s * 0.09); }); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    paper(c);
    var o;
    if (id === 'cross') flat(c, CROSS, 110, 178, 46);
    else if (id === 'steps') flat(c, STEPS, 110, 178, 38);
    else if (id === 'dice') {
      /* white faces; opposite faces add up to 7 */
      var W6 = CROSS.map(function (f) { return F(f.p, f.par, f.a, f.b, f.ang, 0); });
      var keep = COLS[0]; COLS[0] = '#ffffff';
      o = flat(c, W6, 110, 178, 46);
      COLS[0] = keep;
      [[0, 0, 1], [-1, 0, 3], [1, 0, 4], [0, -1, 2], [0, 1, 5], [0, 2, 6]].forEach(function (p) { pips(c, o[0] + 46 * (p[0] + 0.5), o[1] + 46 * (p[1] + 0.5), p[2], 46); });
    } else if (id === 'row') flat(c, ROW, 110, 178, 52);
    else if (id === 'apart') flat(c, APART, 110, 178, 52);
    else if (id === 'nine') {
      flat(c, ROW, 68, 118, 22); flat(c, APART, 152, 118, 22); flat(c, SAME, 110, 232, 22);
    } else if (id === 'star') flat(c, STAR, 110, 178, 58);
    else if (id === 'fan') flat(c, FAN, 110, 178, 54);
    else if (id === 'apex') show(c, STAR, 0.72, 110, 186, 74, 0.5, -0.3, 0, 2.5);
    else if (id === 'roll') flat(c, CYL, 110, 178, 50);
    else if (id === 'label') {
      /* the label: a paint drip and a stripe; the lid and the base, grey metal */
      var LW = TAU * 25, x0 = 110 - LW / 2;
      rect(c, '#f0e6c8', x0, 150, LW, 58); rect(c, '#3a7ac0', x0, 168, LW, 22);
      c.fillStyle = '#e04a3a'; c.beginPath(); c.moveTo(x0, 150); c.lineTo(x0 + LW, 150); c.lineTo(x0 + LW, 158);
      for (var i = 10; i >= 0; i--) c.lineTo(x0 + LW * i / 10, 158 + (i % 3 === 1 ? 9 : 2));
      c.closePath(); c.fill();
      nib(c, INK, 2.5); c.strokeRect(x0, 150, LW, 58);
      [[110, 116], [110, 242]].forEach(function (p, j) {
        c.fillStyle = '#b8bcc6'; circ(c, p[0], p[1], 25);
        nib(c, INK, 2.5); c.beginPath(); c.arc(p[0], p[1], 25, 0, TAU); c.stroke();
        nib(c, '#8a8e9a', 2); c.beginPath(); c.arc(p[0], p[1], j ? 12 : 19, 0, TAU); c.stroke();
      });
    } else if (id === 'around') {
      o = flat(c, CYL, 110, 186, 44);
      /* the distance round the top circle, unrolled along the rectangle's top edge */
      var r = 44 * CR, cx0 = 110, cy0 = o[1] - r;
      nib(c, '#3a2010', 6); c.beginPath(); c.arc(cx0, cy0, r + 6, Math.PI / 2, Math.PI / 2 + TAU * 0.92); c.stroke();
      nib(c, '#e0a010', 3); c.beginPath(); c.arc(cx0, cy0, r + 6, Math.PI / 2, Math.PI / 2 + TAU * 0.92); c.stroke();
      /* and the same distance, straight, along the rectangle */
      var y = o[1] + 44 * CL / 2, xa = o[0] + 6, xb = o[0] + 44 * TAU * CR - 6;
      nib(c, '#3a2010', 6); sline(c, xa, y, xb, y); nib(c, '#e0a010', 3); sline(c, xa, y, xb, y);
      c.fillStyle = '#e0a010'; circ(c, xa, y, 5); circ(c, xb, y, 5); circ(c, cx0, cy0 + r + 6, 5);
    }
    c.restore();
  }

  /* ---------- the board on the right: the card's net folds up ---------- */
  var BG = '#1c2436';
  var IX = { cube: 238, prism: 284, pyr: 330, cyl: 376 }, IY = 86;
  /* each kind's sign: its solid, small and folded */
  var SS = { cube: 12, prism: 11, pyr: 15, cyl: 13 };
  /* how each solid is seen once folded: from how high, turned how far */
  var VIEW = { cube: [0.62, -0.8], prism: [0.62, -0.8], pyr: [0.42, -0.35], cyl: [0.62, -0.8] };
  function sign(c, k, x, y) {
    c.fillStyle = '#0e1420'; circ(c, x, y, 15);
    show(c, KNET[k], 1, x, y, SS[k], VIEW[k][0], VIEW[k][1], 0, 1.2);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-nets', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#0e1420'; e2.fillRect(218, 136, 180, 136);
    });
    if (e <= 0) return;
    var k = C.k, f = ease(clamp((e - 0.12) / 0.48, 0, 1)), m = clamp((e - 0.62) / 0.2, 0, 1), d = clamp((e - 0.6) / 0.25, 0, 1);
    var N = NET[C.id], sc = { cube: 30, prism: 34, pyr: 38, cyl: 32 }[k];
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    /* it starts flat, seen from straight above, and tips over to be seen from
       the side as it folds; its edges turn gold, and once it stands still it is
       painted once and copied */
    var V = VIEW[k], b = Math.PI / 2 - (Math.PI / 2 - V[0]) * f, w = (V[1] + 0.2) * f - 0.2 * m;
    var solid = function (e2) { show(e2, N, f, 308, 204, sc * (1 + 0.6 * f), b, w, m, 2 + 0.5 * m); };
    if (m >= 1) GG.dr.still(c, 'screen-nets', 'solid', C.id, SET._dpr || 1, 218, 136, 180, 136, solid);
    else { c.save(); c.beginPath(); c.rect(218, 136, 180, 136); c.clip(); solid(c); c.restore(); }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { cube: 'six squares fold up', prism: 'triangles at both ends', pyr: 'triangles meet at a point', cyl: 'a rectangle rolls round' };

  /* the key at the side: the four solids */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which solid?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Nets = GG.dr.kit('nets', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'nets', pre: 'ne', per: PER_DAY, order: order, qs: QS, facts: GG.NET_FACTS, next: 'nextCard',
    intro: 'A net is a flat pattern that folds up into a solid shape. Squares can make a cube, triangles and rectangles a prism, a square and triangles a pyramid, and a rectangle with two circles a cylinder.',
    q: 'Which solid does this net fold up into?',
    run: 'Watch it fold up\u2026', more: 'And a question about nets:',
    at: 'the net board'
  });
  GG.tableBase(SET, { label: ['NETS', 'net board'], prompt: ['Tap to fold up some nets', 'Tap to look at today\u2019s nets'], spot: [209, 300, -1180, 11, true, 2], key: 'nets', pre: 'ne', hint: 'Near here there is a net board. Does each flat pattern fold up into a cube, a prism, a pyramid or a cylinder?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a cross of six squares on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1c2436'; c.fillRect(-18, -50, 36, 36);
      c.fillStyle = '#7ab8ec';
      [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1], [0, 2]].forEach(function (p) { c.fillRect(-3.5 + p[0] * 8, -41 + p[1] * 8, 7, 7); });
    }], draw: ['ne-stage', GG.dr.scene(SET, 'screen-nets', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
