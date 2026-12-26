/* Guin's Garden - v1.255: Face, edge or vertex?

   A solid shape board: on the left of the card, a picture of a solid
   shape, or something shaped like one, with one of its parts picked out,
   like the flat top of a box, the rims of a tin or the tip of a cone; on
   the right, a dark board with three little signs along the top. Each
   day three cards come up, one at a time, out of twelve, and she says
   whether the part is a face, an edge or a vertex. Then a gold cube shows
   its faces filling in one by one, its edges lighting up one after
   another, or its corners popping out one at a time.
   Every fact was checked (December 2026):
   - The Open University, OpenLearn (Everyday maths, 3D shapes): the sides
     of 3D shapes are called faces; 3D shapes also have edges and vertices
     (corners); a cube and a cuboid each have 6 faces, 12 edges and 8
     vertices; a square-based pyramid 5 faces, 8 edges and 5 vertices; a
     triangular-based pyramid 4 faces, 6 edges and 4 vertices; a
     triangular prism 5 faces, 9 edges and 6 vertices; a cylinder 2 edges
     and no vertices; a cone 1 edge and 1 vertex; a sphere has one curved
     face, so it has no edges or vertices.
   - Third Space Learning (What are 3D shapes): a face is a flat surface
     of a 3D object; an edge is where two faces meet; vertices are where
     edges meet, the corners of 3D shapes; the same counts for the cube,
     cuboid, both pyramids and the triangular prism; a cylinder has 2
     edges and a cone 1 edge and 1 vertex; a sphere has 1 curved surface,
     no faces and no edges.
   The two do not agree on whether a curved surface counts as a face, so
   no card or question asks how many faces a cylinder, cone or sphere has.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.shapeparts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,44,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5505;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'face', name: 'Face', short: 'Face', secret: 'A flat surface' },
    { id: 'edge', name: 'Edge', short: 'Edge', secret: 'Where faces meet' },
    { id: 'vertex', name: 'Vertex', short: 'Vertex', secret: 'A corner' }
  ];
  var CARDS = [
    { id: 'boxtop', k: 'face', name: 'The top of a box', ask: 'The flat top of a closed cardboard box.',
      says: 'Face! A face is a flat surface of a solid shape, like the top of a box.' },
    { id: 'dice', k: 'face', name: 'Six on a dice', ask: 'A dice is a cube, and it has six of these, each with spots on it.',
      says: 'Face! A cube has 6 faces, so a dice has six sides to land on.' },
    { id: 'base', k: 'face', name: 'A pyramid\u2019s base', ask: 'The flat square that a square-based pyramid stands on.',
      says: 'Face! The square base is one of a square-based pyramid\u2019s 5 faces.' },
    { id: 'tetra', k: 'face', name: 'Four triangles', ask: 'A triangular-based pyramid has four of these, and every one is a triangle.',
      says: 'Face! A triangular-based pyramid has 4 faces, all triangles.' },
    { id: 'walls', k: 'edge', name: 'Where walls meet', ask: 'The straight line where two walls of a room meet, from the floor up to the ceiling.',
      says: 'Edge! An edge is where two faces meet, like two walls of a room.' },
    { id: 'cube12', k: 'edge', name: 'Twelve on a cube', ask: 'A cube has twelve of these: four round the top, four round the bottom and four up the sides.',
      says: 'Edge! A cube has 12 edges.' },
    { id: 'tin', k: 'edge', name: 'Round a tin', ask: 'A tin shaped like a cylinder has two of these: one round its top and one round its bottom.',
      says: 'Edge! A cylinder has 2 edges, where its flat ends meet its curved side.' },
    { id: 'tent', k: 'edge', name: 'Nine on a tent', ask: 'A tent shaped like a triangular prism has nine of these.',
      says: 'Edge! A triangular prism has 9 edges.' },
    { id: 'corner', k: 'vertex', name: 'A box\u2019s corner', ask: 'The pointed corner of a box, where three of its edges meet.',
      says: 'Vertex! A vertex is a corner, where edges meet.' },
    { id: 'cube8', k: 'vertex', name: 'Eight on a cube', ask: 'A cube has eight of these: four on top and four underneath.',
      says: 'Vertex! A cube has 8 vertices, which is the word for more than one vertex.' },
    { id: 'cone', k: 'vertex', name: 'Tip of a cone', ask: 'The pointed tip at the top of a cone. A cone has just one.',
      says: 'Vertex! A cone has 1 vertex, at its tip.' },
    { id: 'pyr5', k: 'vertex', name: 'Five on a pyramid', ask: 'A square-based pyramid has five of these: four round its base and one at the top.',
      says: 'Vertex! A square-based pyramid has 5 vertices.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'cubefaces', q: 'How many faces does a cube have?',
      opts: ['6', '8', '12'], right: 0,
      why: 'A cube has 6 faces, 12 edges and 8 vertices.' },
    { id: 'sphere', q: 'How many edges does a sphere have?',
      opts: ['None', 'One', 'Two'], right: 0,
      why: 'A sphere is curved all over, so it has no edges and no vertices.' },
    { id: 'tetra', q: 'How many faces does a triangular-based pyramid have?',
      opts: ['4', '3', '5'], right: 0,
      why: 'It has 4 faces, 6 edges and 4 vertices.' },
    { id: 'prism', q: 'How many vertices does a triangular prism have?',
      opts: ['6', '5', '9'], right: 0,
      why: 'A triangular prism has 6 vertices, 5 faces and 9 edges.' },
    { id: 'pyredges', q: 'How many edges does a square-based pyramid have?',
      opts: ['8', '5', '4'], right: 0,
      why: 'Four round its base and four up to its top: 8 edges.' },
    { id: 'cuboid', q: 'Which shape has as many faces, edges and vertices as a cube?',
      opts: ['A cuboid', 'A sphere', 'A cone'], right: 0,
      why: 'A cuboid also has 6 faces, 12 edges and 8 vertices.' },
    { id: 'cylinder', q: 'Which shape has two edges and no vertices?',
      opts: ['A cylinder', 'A cube', 'A pyramid'], right: 0,
      why: 'A cylinder has an edge round each end, and no corners at all.' },
    { id: 'edge', q: 'What is an edge?',
      opts: ['Where two faces meet', 'A flat surface', 'A pointed tip'], right: 0,
      why: 'An edge is where two faces of a solid shape meet.' }
  ];
  GG.SHAPE_PART_FACTS = [
    'Solid shapes, or 3D shapes, have faces, edges and vertices.',
    'A face is a flat surface of a solid shape.',
    'An edge is where two faces meet.',
    'A vertex is a corner, where edges meet. More than one vertex are called vertices.',
    'A cube has 6 faces, 12 edges and 8 vertices. So does a cuboid.',
    'A square-based pyramid has 5 faces, 8 edges and 5 vertices.',
    'A triangular-based pyramid has 4 faces, 6 edges and 4 vertices.',
    'A triangular prism has 5 faces, 9 edges and 6 vertices.',
    'A sphere is curved all over, so it has no edges and no vertices.',
    'A cone has one edge, round its base, and one vertex, at its tip.',
    'A cylinder has two edges, one round each end, and no vertices.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', BENCH = '#d8ccb4', PICK = '#e8503a', INK = '#3a2a1a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* a box seen from the front and a little above and to the right: its
     front w by h with its top left corner at x, y, going back by dp. The
     eight corners, front then back (top left, top right, bottom right,
     bottom left); the one at the back, bottom left, is hidden */
  function boxPts(x, y, w, h, dp) {
    return [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x + dp, y - dp], [x + w + dp, y - dp], [x + w + dp, y + h - dp], [x + dp, y + h - dp]];
  }
  var BOXE = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  function hidden(e) { return e[0] === 7 || e[1] === 7; }
  /* fills the three faces we see: front, top and right side */
  function boxFill(c, P, front, top, side) {
    c.fillStyle = front; poly(c, [P[0][0], P[0][1], P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]]);
    c.fillStyle = top; poly(c, [P[0][0], P[0][1], P[4][0], P[4][1], P[5][0], P[5][1], P[1][0], P[1][1]]);
    c.fillStyle = side; poly(c, [P[1][0], P[1][1], P[5][0], P[5][1], P[6][0], P[6][1], P[2][0], P[2][1]]);
  }
  /* the edges: the seen ones in one stroke, the hidden ones dashed */
  function edges(c, P, E, col, w, hid) {
    nib(c, col, w); c.beginPath();
    E.forEach(function (e) { if (!hid(e)) { c.moveTo(P[e[0]][0], P[e[0]][1]); c.lineTo(P[e[1]][0], P[e[1]][1]); } });
    c.stroke();
    c.setLineDash([5, 5]); c.beginPath();
    E.forEach(function (e) { if (hid(e)) { c.moveTo(P[e[0]][0], P[e[0]][1]); c.lineTo(P[e[1]][0], P[e[1]][1]); } });
    c.stroke(); c.setLineDash([]);
  }
  /* a square-based pyramid: its base w across, going back by dp, its top
     H above the middle of the base. Corners: base front left, front right,
     back right, back left, then the top; the back left one is hidden */
  function pyrPts(x, y, w, dp, H) { return [[x, y], [x + w, y], [x + w + dp, y - dp], [x + dp, y - dp], [x + (w + dp) / 2, y - dp / 2 - H]]; }
  var PYRE = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]];
  function pyrHid(e) { return e[0] === 3 || e[1] === 3; }
  function pyrFill(c, P, front, side) {
    c.fillStyle = front; poly(c, [P[0][0], P[0][1], P[1][0], P[1][1], P[4][0], P[4][1]]);
    c.fillStyle = side; poly(c, [P[1][0], P[1][1], P[2][0], P[2][1], P[4][0], P[4][1]]);
  }
  /* a triangular prism lying down, like a tent: its front triangle w
     across and h tall, going back by dp. Corners: front left, front right,
     front top, then the same at the back; the back left one is hidden */
  function prismPts(x, y, w, h, dp) { return [[x, y], [x + w, y], [x + w / 2, y - h], [x + dp, y - dp * 0.6], [x + w + dp, y - dp * 0.6], [x + w / 2 + dp, y - h - dp * 0.6]]; }
  var PRE = [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]];
  function prHid(e) { return e[0] === 3 || e[1] === 3; }
  /* a dot, a ring round a picked out place */
  function ring(c, x, y, r) { nib(c, PICK, 3); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }
  function dot(c, x, y, r, col) { c.fillStyle = col || PICK; circ(c, x, y, r); }
  function pips(c, pts, r) { c.fillStyle = '#2a2a3a'; for (var i = 0; i < pts.length; i += 2) circ(c, pts[i], pts[i + 1], r); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var P, i;
    rect(c, BENCH, 18, 54, 184, 248);
    if (id === 'boxtop') {
      P = boxPts(46, 144, 104, 80, 40);
      boxFill(c, P, '#c89a5a', '#f0c860', '#a8783e');
      edges(c, P, BOXE, '#6a4a2a', 2.5, hidden);
      nib(c, PICK, 4); c.beginPath(); c.moveTo(P[0][0], P[0][1]); c.lineTo(P[4][0], P[4][1]); c.lineTo(P[5][0], P[5][1]); c.lineTo(P[1][0], P[1][1]); c.closePath(); c.stroke();
      words(c, 'a box', 110, 268, 17, INK);
    } else if (id === 'dice') {
      P = boxPts(54, 144, 86, 86, 34);
      boxFill(c, P, '#fafaf4', '#ececdf', '#d8d8c8');
      edges(c, P, BOXE.filter(function (e) { return !hidden(e); }), '#8a8a7a', 2, hidden);
      pips(c, [72, 162, 122, 162, 97, 187, 72, 212, 122, 212], 6);
      pips(c, [74, 132, 120, 116], 4.5);
      pips(c, [146, 140, 157, 157, 168, 174], 4.5);
      words(c, 'a dice', 110, 268, 17, INK);
    } else if (id === 'base' || id === 'pyr5') {
      P = pyrPts(34, 236, 106, 40, 120);
      if (id === 'base') { c.fillStyle = 'rgba(232,80,58,0.45)'; poly(c, [P[0][0], P[0][1], P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]]); }
      pyrFill(c, P, id === 'base' ? 'rgba(240,200,110,0.75)' : '#f0c86e', id === 'base' ? 'rgba(200,150,70,0.75)' : '#c8964a');
      edges(c, P, PYRE, '#6a4a2a', 2.5, pyrHid);
      if (id === 'base') { nib(c, PICK, 4); c.beginPath(); c.moveTo(P[0][0], P[0][1]); c.lineTo(P[1][0], P[1][1]); c.lineTo(P[2][0], P[2][1]); c.stroke(); words(c, 'its base', 110, 276, 17, INK); }
      else { for (i = 0; i < 5; i++) dot(c, P[i][0], P[i][1], 7); words(c, '5', 110, 282, 22, INK); }
    } else if (id === 'tetra') {
      var T = [[38, 238], [156, 238], [120, 204], [96, 92]];
      c.fillStyle = '#9ac8e8'; poly(c, [T[0][0], T[0][1], T[1][0], T[1][1], T[3][0], T[3][1]]);
      c.fillStyle = '#6aa0c8'; poly(c, [T[1][0], T[1][1], T[2][0], T[2][1], T[3][0], T[3][1]]);
      edges(c, T, [[0, 1], [1, 3], [0, 3], [1, 2], [2, 3], [0, 2]], '#2a4a6a', 2.5, function (e) { return e[0] === 0 && e[1] === 2; });
      words(c, 'tetrahedron', 110, 270, 17, INK);
    } else if (id === 'walls') {
      /* inside a room: the back wall, the left wall, the floor */
      rect(c, '#c8d8e8', 18, 54, 184, 248);
      c.fillStyle = '#a8bcd0'; poly(c, [18, 54, 90, 98, 90, 222, 18, 302]);
      c.fillStyle = '#d8c0a0'; poly(c, [18, 302, 90, 222, 202, 222, 202, 302]);
      nib(c, PICK, 5); sline(c, 90, 98, 90, 222);
      nib(c, '#7a8aa0', 2); sline(c, 90, 98, 202, 98); sline(c, 90, 222, 202, 222);
      words(c, 'a room', 146, 160, 17, '#2a3a4a');
    } else if (id === 'cube12' || id === 'cube8' || id === 'corner') {
      P = boxPts(48, 150, 92, id === 'corner' ? 70 : 92, 38);
      boxFill(c, P, id === 'corner' ? '#c89a5a' : 'rgba(200,220,240,0.6)', id === 'corner' ? '#e0b06a' : 'rgba(220,235,250,0.6)', id === 'corner' ? '#a8783e' : 'rgba(170,195,220,0.6)');
      edges(c, P, BOXE, id === 'cube12' ? PICK : '#4a5a6a', id === 'cube12' ? 4 : 2.5, hidden);
      if (id === 'cube8') for (i = 0; i < 8; i++) dot(c, P[i][0], P[i][1], 7);
      if (id === 'corner') { ring(c, P[1][0], P[1][1], 15); words(c, 'a box', 110, 268, 17, INK); }
      else words(c, id === 'cube12' ? '12' : '8', 110, 280, 22, INK);
    } else if (id === 'tin') {
      c.fillStyle = '#b8c4cc'; c.fillRect(62, 120, 96, 120); ell(c, 110, 240, 48, 16);
      c.fillStyle = '#6a9ac8'; c.fillRect(62, 150, 96, 60);
      c.fillStyle = '#d8e0e6'; ell(c, 110, 120, 48, 16);
      nib(c, PICK, 4); c.beginPath(); c.ellipse(110, 120, 48, 16, 0, 0, TAU); c.stroke();
      c.beginPath(); c.ellipse(110, 240, 48, 16, 0, 0, Math.PI); c.stroke();
      c.setLineDash([5, 5]); c.beginPath(); c.ellipse(110, 240, 48, 16, 0, Math.PI, TAU); c.stroke(); c.setLineDash([]);
      words(c, 'a tin', 110, 282, 17, INK);
    } else if (id === 'tent') {
      rect(c, '#bfe0f0', 18, 54, 184, 150); rect(c, '#8ab45a', 18, 204, 184, 98);
      P = prismPts(36, 240, 110, 104, 50);
      c.fillStyle = '#e8804a'; poly(c, [P[0][0], P[0][1], P[1][0], P[1][1], P[2][0], P[2][1]]);
      c.fillStyle = '#c8603a'; poly(c, [P[1][0], P[1][1], P[4][0], P[4][1], P[5][0], P[5][1], P[2][0], P[2][1]]);
      edges(c, P, PRE, '#6a2a1a', 3, prHid);
      c.fillStyle = '#7a3a2a'; poly(c, [91, 240, 80, 214, 102, 214]);
      words(c, '9', 110, 282, 22, INK);
    } else {
      /* a cone, its tip picked out */
      c.fillStyle = '#a8d070'; poly(c, [62, 236, 110, 96, 158, 236]); ell(c, 110, 236, 48, 15);
      c.fillStyle = 'rgba(0,0,0,0.12)'; poly(c, [110, 96, 158, 236, 132, 249]);
      nib(c, '#4a6a2a', 2.5); c.beginPath(); c.moveTo(62, 236); c.lineTo(110, 96); c.lineTo(158, 236); c.stroke();
      c.beginPath(); c.ellipse(110, 236, 48, 15, 0, 0, Math.PI); c.stroke();
      ring(c, 110, 96, 15);
      words(c, 'a cone', 110, 278, 17, INK);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#18202e';
  var IX = { face: 252, edge: 308, vertex: 364 }, IY = 86;
  var CUBE = boxPts(CX - 58, CY - 30, 92, 92, 36);
  function sign(c, k, x, y, col) {
    col = col || '#d8dce8';
    var Q = boxPts(x - 11, y - 5, 15, 15, 7);
    if (k === 'face') { c.fillStyle = col; poly(c, [Q[0][0], Q[0][1], Q[1][0], Q[1][1], Q[2][0], Q[2][1], Q[3][0], Q[3][1]]); }
    nib(c, col, 1.5); c.beginPath();
    BOXE.forEach(function (e) { if (!hidden(e)) { c.moveTo(Q[e[0]][0], Q[e[0]][1]); c.lineTo(Q[e[1]][0], Q[e[1]][1]); } });
    c.stroke();
    if (k === 'edge') { nib(c, col, 4); sline(c, Q[1][0], Q[1][1], Q[2][0], Q[2][1]); }
    if (k === 'vertex') { c.fillStyle = col; circ(c, Q[1][0], Q[1][1], 4); }
  }
  /* the cube's three seen faces and the order its parts light up in */
  var FACES = [[0, 1, 2, 3], [0, 4, 5, 1], [1, 5, 6, 2]];
  var LIT_E = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 5], [2, 6], [4, 5], [5, 6], [3, 7], [7, 4], [6, 7]];
  var LIT_V = [0, 1, 2, 3, 4, 5, 6, 7];
  function board(c, C, e, t) {
    GG.dr.signs(c, VX, 'screen-shapeparts', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i, u, P = CUBE;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    /* the cube, dim, with its hidden edges dashed */
    edges(c, P, BOXE, '#5a6478', 2, hidden);
    if (k === 'face') {
      /* its three seen faces fill in gold, one after another */
      for (i = 0; i < 3; i++) {
        u = clamp((t - 0.3 - i * 0.6) / 0.4, 0, 1); if (u <= 0) break;
        var F = FACES[i];
        c.fillStyle = 'rgba(255,216,74,' + (0.25 + 0.35 * u * (0.8 + 0.2 * Math.sin(t * 4 + i))).toFixed(3) + ')';
        poly(c, [P[F[0]][0], P[F[0]][1], P[F[1]][0], P[F[1]][1], P[F[2]][0], P[F[2]][1], P[F[3]][0], P[F[3]][1]]);
      }
    } else if (k === 'edge') {
      /* its twelve edges light up gold, one after another */
      nib(c, GOLD, 4);
      for (i = 0; i < 12; i++) {
        u = clamp((t - 0.3 - i * 0.2) / 0.2, 0, 1); if (u <= 0) break;
        var a = P[LIT_E[i][0]], b = P[LIT_E[i][1]];
        if (LIT_E[i][0] === 7 || LIT_E[i][1] === 7) c.setLineDash([5, 5]);
        sline(c, a[0], a[1], a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u);
        c.setLineDash([]);
      }
    } else {
      /* its eight corners pop out gold, one after another */
      c.fillStyle = GOLD;
      for (i = 0; i < 8; i++) {
        u = clamp((t - 0.3 - i * 0.3) / 0.25, 0, 1); if (u <= 0) break;
        var q = P[LIT_V[i]], r = 6 * (1 + 0.5 * Math.sin(u * Math.PI));
        c.globalAlpha = g * (LIT_V[i] === 7 ? 0.5 : 1); circ(c, q[0], q[1], r);
      }
      c.globalAlpha = g;
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { face: 'a flat surface', edge: 'where faces meet', vertex: 'a corner' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which part', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var VX = GG.ShapeParts = GG.dr.kit('shapeparts', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = VX.order, cardOf = VX.cardOf, kindOf = VX.kindOf;
  GG.pickTable(VX, {
    key: 'shapeparts', pre: 'vx', per: PER_DAY, order: order, qs: QS, facts: GG.SHAPE_PART_FACTS, next: 'nextCard',
    intro: 'Solid shapes have three kinds of part. A face is a flat surface, an edge is where two faces meet, and a vertex is a corner, where edges meet.',
    q: 'Is it a face, an edge or a vertex?',
    run: 'Watch the cube\u2026', more: 'And a question about solid shapes:',
    at: 'the solid shape board'
  });
  GG.tableBase(VX, { label: ['CORNERS', 'solid shape board'], prompt: ['Tap to find the faces, edges and corners of shapes', 'Tap to look at today\u2019s shape part cards'], spot: [182, -1180, -300, 9, true, 2], key: 'shapeparts', pre: 'vx', hint: 'Near here there is a solid shape board. Is each one a face, an edge or a vertex?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little gold cube on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.fillRect(-9, -31, 12, 12);
      c.fillStyle = '#ffe890'; c.beginPath(); c.moveTo(-9, -31); c.lineTo(-4, -36); c.lineTo(8, -36); c.lineTo(3, -31); c.closePath(); c.fill();
      c.fillStyle = '#d8b030'; c.beginPath(); c.moveTo(3, -31); c.lineTo(8, -36); c.lineTo(8, -24); c.lineTo(3, -19); c.closePath(); c.fill();
    }], draw: ['vx-stage', GG.dr.scene(VX, 'screen-shapeparts', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
