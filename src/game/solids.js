/* Guin's Garden - v1.228: Sphere, cylinder or cone?

   A shapes board: on the left, a thing she knows, like a basketball, a
   drum or a party hat; on the right, a dark board with three little
   shapes along the top. Each day three cards come up, one at a time, out
   of twelve, and she says which solid shape the thing is: a sphere, a
   cylinder or a cone. Then the shape itself grows on the board and turns
   so its faces show: a sphere curved all over, a cylinder with a circle
   at each end lit gold, or a cone with its one circle and its point.
   Every fact was checked (December 2026):
   - OpenStax, Prealgebra, 9.6 Solve Geometry Applications: Volume and
     Surface Area: a sphere is the shape of a basketball, like a
     three-dimensional circle, and its size is set by its radius (a beach
     ball is another); a cylinder is a solid with two parallel circles of
     the same size at the top and bottom, called its bases, and it has
     three surfaces, the top, the bottom and the side (a drum is one); a
     cone is a solid with one circular base and a vertex, and its height is
     the distance from the base to the vertex (a party hat is one); the
     volume of a cone is exactly one third of the volume of a cylinder with
     the same base and height.
   - The other things are everyday shapes: a globe and a marble are balls,
     a candle, a cardboard tube and an AA battery are round rods with flat
     ends, and a wizard's hat, the sharpened tip of a pencil and a sheet of
     paper rolled to a point narrow from a circle to a point.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.solids = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,30,48,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4695;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sphere', name: 'Sphere', short: 'Sphere', secret: 'Curved all over' },
    { id: 'cyl', name: 'Cylinder', short: 'Cylinder', secret: 'Two circle ends' },
    { id: 'cone', name: 'Cone', short: 'Cone', secret: 'A circle and a point' }
  ];
  var CARDS = [
    { id: 'basket', k: 'sphere', name: 'A basketball', ask: 'A basketball, ready to bounce.',
      says: 'Sphere! A sphere is the shape of a basketball: like a circle, but in three dimensions.' },
    { id: 'beach', k: 'sphere', name: 'A beach ball', ask: 'A blown-up beach ball.',
      says: 'Sphere! It is curved all over, with no flat faces, no edges and no corners.' },
    { id: 'globe', k: 'sphere', name: 'A globe', ask: 'A globe of the Earth on its stand.',
      says: 'Sphere! The size of a sphere is set by its radius, the distance from its centre to its surface.' },
    { id: 'marble', k: 'sphere', name: 'A marble', ask: 'A glass marble.',
      says: 'Sphere! A marble is a tiny glass sphere, so it can roll in any direction.' },
    { id: 'drum', k: 'cyl', name: 'A drum', ask: 'A drum with two drumsticks.',
      says: 'Cylinder! It has two circles of the same size, one at the top and one at the bottom.' },
    { id: 'candle', k: 'cyl', name: 'A candle', ask: 'A tall, round candle.',
      says: 'Cylinder! The two flat circles at its ends are called its bases.' },
    { id: 'tube', k: 'cyl', name: 'A cardboard tube', ask: 'The cardboard tube from inside a roll of paper.',
      says: 'Cylinder! A cylinder has three surfaces: the top, the bottom and the curved side.' },
    { id: 'battery', k: 'cyl', name: 'A battery', ask: 'An AA battery.',
      says: 'Cylinder! Its two ends are circles of the same size, joined by its curved side.' },
    { id: 'party', k: 'cone', name: 'A party hat', ask: 'A pointed party hat.',
      says: 'Cone! A cone has one circular base and a point, called its vertex.' },
    { id: 'wizard', k: 'cone', name: 'A wizard\u2019s hat', ask: 'A tall, pointed wizard\u2019s hat.',
      says: 'Cone! Its height is the distance from its round base up to the point.' },
    { id: 'pencil', k: 'cone', name: 'A pencil tip', ask: 'The sharpened tip of a pencil.',
      says: 'Cone! The sharpener shaves the round pencil down to a point.' },
    { id: 'paper', k: 'cone', name: 'A rolled paper', ask: 'A sheet of paper rolled up into a point.',
      says: 'Cone! A cone holds a third as much as a cylinder with the same base and height.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'cylfaces', q: 'How many flat faces does a cylinder have?',
      opts: ['Two', 'One', 'None'], right: 0,
      why: 'A cylinder has two flat faces, the circles at its top and bottom.' },
    { id: 'sphfaces', q: 'How many flat faces does a sphere have?',
      opts: ['None', 'One', 'Two'], right: 0,
      why: 'A sphere has no flat faces: it is curved all over.' },
    { id: 'vertex', q: 'What is the point of a cone called?',
      opts: ['The vertex', 'The base', 'The face'], right: 0,
      why: 'The point of a cone is its vertex. Its round flat face is its base.' },
    { id: 'bases', q: 'What are the top and bottom of a cylinder called?',
      opts: ['The bases', 'The vertices', 'The edges'], right: 0,
      why: 'The two circles at the top and bottom of a cylinder are its bases.' },
    { id: 'radius', q: 'What sets the size of a sphere?',
      opts: ['Its radius', 'Its corners', 'Its edges'], right: 0,
      why: 'A sphere\u2019s size is set by its radius. It has no corners or edges.' },
    { id: 'third', q: 'A cone and a cylinder have the same base and height. How much does the cone hold?',
      opts: ['A third as much', 'Half as much', 'Twice as much'], right: 0,
      why: 'The cone holds exactly a third as much as the cylinder.' },
    { id: 'circle3d', q: 'Which shape is like a circle in three dimensions?',
      opts: ['A sphere', 'A cylinder', 'A cone'], right: 0,
      why: 'A sphere is like a three-dimensional circle, the shape of a basketball.' },
    { id: 'surfaces', q: 'How many surfaces does a cylinder have?',
      opts: ['Three', 'Two', 'One'], right: 0,
      why: 'A cylinder has three surfaces: the top, the bottom and the curved side.' }
  ];
  GG.SOLIDS_FACTS = [
    'A sphere is the shape of a basketball, like a circle in three dimensions.',
    'A sphere is curved all over. It has no flat faces, no edges and no corners.',
    'The size of a sphere is set by its radius: the distance from its centre to its surface.',
    'A cylinder has two circles of the same size at its top and bottom, called its bases.',
    'A cylinder has three surfaces: the top, the bottom and the curved side.',
    'A drum is a cylinder.',
    'A cone has one circular base and a point, called its vertex.',
    'The height of a cone is the distance from its base up to its vertex.',
    'A cone holds exactly a third as much as a cylinder with the same base and height.',
    'A party hat is a cone.'
  ];

  /* ---------- the things on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function grad(c, x, y, r, a, b) { var g = c.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
  /* a round rod standing up: x, top y, bottom y, half width, colours side and top */
  function rod(c, x, y0, y1, w, side, top) {
    var g = c.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, side[0]); g.addColorStop(0.45, side[1]); g.addColorStop(1, side[2]);
    c.fillStyle = g; c.fillRect(x - w, y0, w * 2, y1 - y0); ell(c, x, y1, w, w * 0.3);
    c.fillStyle = top; ell(c, x, y0, w, w * 0.3);
  }
  /* a cone standing up: x, tip y, base y, half width, colours */
  function pointy(c, x, y0, y1, w, side) {
    var g = c.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, side[0]); g.addColorStop(0.45, side[1]); g.addColorStop(1, side[2]);
    c.fillStyle = g; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + w, y1); c.ellipse(x, y1, w, w * 0.3, 0, 0, Math.PI); c.closePath(); c.fill();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var x = 110, y = 180;
    if (id === 'basket') {
      rect(c, '#c8a878', 18, 54, 184, 248); rect(c, '#a8845a', 18, 250, 184, 52);
      c.fillStyle = 'rgba(0,0,0,0.2)'; ell(c, x, 256, 54, 9);
      c.fillStyle = grad(c, x, y, 66, '#f09a4a', '#c0581a'); circ(c, x, y, 66);
      nib(c, '#2a1a10', 3); c.beginPath(); c.moveTo(x - 66, y); c.lineTo(x + 66, y); c.moveTo(x, y - 66); c.lineTo(x, y + 66); c.stroke();
      c.beginPath(); c.ellipse(x - 70, y, 40, 62, 0, -1.2, 1.2); c.stroke(); c.beginPath(); c.ellipse(x + 70, y, 40, 62, 0, Math.PI - 1.2, Math.PI + 1.2); c.stroke();
    } else if (id === 'beach') {
      rect(c, '#bfe0f4', 18, 54, 184, 180); rect(c, '#f0dca0', 18, 234, 184, 68);
      var cols = ['#e84a4a', '#ffffff', '#3a8ae0', '#ffd84a', '#ffffff', '#4ac06a'];
      for (var i = 0; i < 6; i++) { c.fillStyle = cols[i]; c.beginPath(); c.moveTo(x, y); c.ellipse(x, y, 64, 64, 0, -Math.PI / 2 + i * TAU / 6, -Math.PI / 2 + (i + 1) * TAU / 6); c.closePath(); c.fill(); }
      c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, x - 22, y - 24, 16, 10, -0.6);
      c.fillStyle = '#ffffff'; circ(c, x, y - 64, 6);
    } else if (id === 'globe') {
      rect(c, '#e4e0d8', 18, 54, 184, 248);
      nib(c, '#8a6a3a', 5); c.beginPath(); c.arc(x, y - 6, 76, 2.2, 4.4, true); c.stroke(); rect(c, '#8a6a3a', x - 4, 250, 8, 28); c.fillStyle = '#6a4a2a'; ell(c, x, 280, 40, 9);
      c.fillStyle = grad(c, x, y - 6, 64, '#6ab4f0', '#1a5a9a'); circ(c, x, y - 6, 64);
      c.fillStyle = '#5aa04a'; ell(c, x - 18, y - 30, 22, 14, 0.4); ell(c, x + 20, y + 10, 16, 24, -0.2); ell(c, x - 30, y + 24, 12, 8);
    } else if (id === 'marble') {
      rect(c, '#e8e0f0', 18, 54, 184, 248);
      c.fillStyle = 'rgba(0,0,0,0.15)'; ell(c, x + 6, y + 66, 50, 8);
      c.fillStyle = grad(c, x, y, 60, 'rgba(200,240,255,0.95)', 'rgba(60,140,200,0.9)'); circ(c, x, y, 60);
      nib(c, '#e8503a', 7); c.beginPath(); c.moveTo(x - 40, y + 20); c.bezierCurveTo(x - 10, y - 40, x + 10, y + 40, x + 40, y - 20); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.75)'; ell(c, x - 22, y - 26, 12, 7, -0.6);
    } else if (id === 'drum') {
      rect(c, '#e8d8c0', 18, 54, 184, 248);
      rod(c, x, 140, 250, 62, ['#8a1a1a', '#d04040', '#7a1414'], '#f4ead8');
      nib(c, '#f0e0b0', 2.5); c.beginPath(); for (var k = 0; k <= 8; k++) { var zx = x - 60 + k * 15; c.lineTo(zx, k % 2 ? 236 : 154); } c.stroke();
      nib(c, '#e8c890', 2); c.beginPath(); c.ellipse(x, 140, 62, 18.6, 0, 0, TAU); c.stroke();
      nib(c, '#a87a4a', 5); sline(c, 60, 100, 100, 132); sline(c, 166, 92, 128, 128); c.fillStyle = '#f4ead8'; circ(c, 100, 132, 6); circ(c, 128, 128, 6);
    } else if (id === 'candle') {
      rect(c, '#2a2a3a', 18, 54, 184, 248);
      c.fillStyle = 'rgba(255,220,120,0.25)'; circ(c, x, 96, 40);
      rod(c, x, 120, 270, 28, ['#d8c8a8', '#fff8e8', '#c8b898'], '#fff4dc');
      nib(c, '#2a2a2a', 2); sline(c, x, 120, x, 108);
      c.fillStyle = '#ffb030'; c.beginPath(); c.moveTo(x, 78); c.quadraticCurveTo(x + 12, 100, x, 110); c.quadraticCurveTo(x - 12, 100, x, 78); c.fill();
      c.fillStyle = '#fff0a0'; ell(c, x, 102, 4, 7);
    } else if (id === 'tube') {
      rect(c, '#dfe6e8', 18, 54, 184, 248);
      rod(c, x, 120, 260, 40, ['#a07a4a', '#d0a874', '#8a6a3e'], '#6a4a2a');
      c.fillStyle = '#c8a06a'; ell(c, x, 120, 30, 9);
      c.fillStyle = '#5a3a1a'; ell(c, x, 120, 26, 7);
      nib(c, 'rgba(90,60,30,0.6)', 2); c.beginPath(); c.moveTo(x - 40, 150); c.lineTo(x + 40, 200); c.moveTo(x - 40, 200); c.lineTo(x + 40, 250); c.stroke();
    } else if (id === 'battery') {
      rect(c, '#e4eaf0', 18, 54, 184, 248);
      rod(c, x, 96, 270, 30, ['#1a1a1a', '#4a4a4a', '#141414'], '#c0c0c8');
      c.fillStyle = '#c08a2a'; c.fillRect(x - 30, 96, 60, 70); ell(c, x, 96, 30, 9);
      c.fillStyle = '#c0c0c8'; ell(c, x, 96, 30, 9); rect(c, '#b0b0b8', x - 9, 84, 18, 12); ell(c, x, 84, 9, 3);
      c.fillStyle = '#ffffff'; c.font = '900 30px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('+', x, 130);
    } else if (id === 'party') {
      rect(c, '#f4e4f4', 18, 54, 184, 248);
      pointy(c, x, 86, 258, 56, ['#3a7ad0', '#6aa8f0', '#2a5aa0']);
      nib(c, '#ffd84a', 5); for (var s = 0; s < 3; s++) { var sy = 140 + s * 40, sw = 56 * (sy - 86) / 172; sline(c, x - sw + 3, sy + 6, x + sw - 3, sy - 6); }
      c.fillStyle = '#e84a8a'; circ(c, x, 82, 11);
    } else if (id === 'wizard') {
      rect(c, '#2a2a4a', 18, 54, 184, 248);
      c.fillStyle = '#4a3a8a'; ell(c, x, 262, 84, 18);
      pointy(c, x, 66, 260, 52, ['#3a2a7a', '#6a5ab8', '#2a1a5a']);
      c.fillStyle = '#ffd84a'; [[96, 180, 7], [122, 214, 5], [110, 140, 4], [92, 236, 4]].forEach(function (p) { c.beginPath(); for (var j = 0; j < 10; j++) { var a = -Math.PI / 2 + j * Math.PI / 5, r = j % 2 ? p[2] * 0.45 : p[2]; c.lineTo(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r); } c.closePath(); c.fill(); });
    } else if (id === 'pencil') {
      rect(c, '#f0ece0', 18, 54, 184, 248);
      c.save(); c.translate(x, y); c.rotate(-0.5);
      rect(c, '#f2c230', -120, -18, 110, 36); rect(c, '#d9a820', -120, 6, 110, 12);
      c.fillStyle = '#e8c89a'; c.beginPath(); c.moveTo(-10, -18); c.lineTo(46, 0); c.lineTo(-10, 18); c.closePath(); c.fill();
      c.fillStyle = '#3a3a3a'; c.beginPath(); c.moveTo(30, -5); c.lineTo(46, 0); c.lineTo(30, 5); c.closePath(); c.fill();
      c.restore();
    } else {
      rect(c, '#e8eef2', 18, 54, 184, 248);
      pointy(c, x, 90, 250, 54, ['#d8d4c8', '#ffffff', '#c8c4b8']);
      nib(c, 'rgba(120,120,140,0.5)', 1.5); c.beginPath(); c.moveTo(x, 90); c.quadraticCurveTo(x + 20, 190, x - 30, 252); c.stroke();
      nib(c, 'rgba(80,90,120,0.5)', 1.5); for (var q = 0; q < 4; q++) sline(c, x - 30 + q * 8, 200 + q * 10, x + 10 + q * 8, 200 + q * 10);
    }
  }

  /* ---------- the board on the right ---------- */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300, MX = 308, MY = 200, BG = '#1c1e30';
  var IX = { sphere: 252, cyl: 308, cone: 364 }, IY = 86;
  /* the shape itself, round 0, 0: r its radius, h its height, tilt how far
     its ends are seen (0 side on, 1 from above); hot lights its flat faces */
  function solid(c, k, r, h, tilt, hot, gold) {
    var ry = r * tilt, fill = 'rgba(150,180,240,0.35)', edge = 'rgba(220,235,255,0.95)';
    c.lineJoin = 'round';
    if (k === 'sphere') {
      c.fillStyle = grad(c, 0, 0, r, 'rgba(200,220,255,0.7)', 'rgba(70,100,180,0.45)'); circ(c, 0, 0, r);
      nib(c, edge, 2.5); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
      nib(c, 'rgba(220,235,255,0.5)', 1.5); c.beginPath(); c.ellipse(0, 0, r, ry, 0, 0, TAU); c.stroke();
      c.beginPath(); c.ellipse(0, 0, r * Math.abs(Math.cos(hot * 3)), r, 0, 0, TAU); c.stroke();
      return;
    }
    var yb = h / 2, yt = -h / 2;
    if (k === 'cyl') {
      c.fillStyle = fill; c.beginPath(); c.moveTo(-r, yt); c.lineTo(-r, yb); c.ellipse(0, yb, r, ry, 0, Math.PI, 0, true); c.lineTo(r, yt); c.closePath(); c.fill();
      nib(c, edge, 2.5); sline(c, -r, yt, -r, yb); sline(c, r, yt, r, yb);
      c.beginPath(); c.ellipse(0, yb, r, ry, 0, 0, Math.PI); c.stroke();
      c.setLineDash([5, 5]); c.beginPath(); c.ellipse(0, yb, r, ry, 0, Math.PI, TAU); c.stroke(); c.setLineDash([]);
      c.fillStyle = gold ? 'rgba(255,216,74,' + (0.35 + 0.4 * hot) + ')' : fill; ell(c, 0, yt, r, ry);
      nib(c, gold ? GOLD : edge, 2.5); c.beginPath(); c.ellipse(0, yt, r, ry, 0, 0, TAU); c.stroke();
      if (gold) { nib(c, 'rgba(255,216,74,' + (0.4 + 0.5 * hot) + ')', 3); c.setLineDash([5, 5]); c.beginPath(); c.ellipse(0, yb, r, ry, 0, Math.PI, TAU); c.stroke(); c.setLineDash([]); nib(c, GOLD, 3); c.beginPath(); c.ellipse(0, yb, r, ry, 0, 0, Math.PI); c.stroke(); }
    } else {
      c.fillStyle = fill; c.beginPath(); c.moveTo(0, yt); c.lineTo(r, yb); c.ellipse(0, yb, r, ry, 0, 0, Math.PI); c.closePath(); c.fill();
      nib(c, edge, 2.5); sline(c, 0, yt, -r, yb); sline(c, 0, yt, r, yb);
      c.setLineDash([5, 5]); c.beginPath(); c.ellipse(0, yb, r, ry, 0, Math.PI, TAU); c.stroke(); c.setLineDash([]);
      c.fillStyle = gold ? 'rgba(255,216,74,' + (0.3 + 0.4 * hot) + ')' : 'rgba(0,0,0,0)'; ell(c, 0, yb, r, ry);
      nib(c, gold ? GOLD : edge, 2.5); c.beginPath(); c.ellipse(0, yb, r, ry, 0, 0, Math.PI); c.stroke();
      if (gold) { c.fillStyle = GOLD; circ(c, 0, yt, 4 + 2 * hot); }
    }
  }
  function board(c, C, e, t) {
    /* the board and its three little shapes, painted once */
    GG.dr.still(c, 'screen-solids', 'board', 'signs', SO._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) {
      rect(e2, BG, BX0, BY0, BX1 - BX0, BY1 - BY0);
      e2.fillStyle = 'rgba(255,255,255,0.07)'; e2.fillRect(BX0 + 10, IY - 24, BX1 - BX0 - 20, 48);
      e2.globalAlpha = 0.6; KINDS.forEach(function (K) { e2.save(); e2.translate(IX[K.id], IY); solid(e2, K.id, 12, 22, 0.3, 0, false); e2.restore(); });
    });
    if (e <= 0) return;
    var k = C.k, a = clamp(e * 3, 0, 1), g = ease(clamp(e * 2.2, 0, 1)), hot = 0.5 + 0.5 * Math.sin(t * 4);
    /* its little shape lights up */
    c.globalAlpha = a; nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 20, 0, TAU); c.stroke();
    /* the big shape grows and tips, so its ends show */
    var tilt = 0.12 + 0.28 * (0.5 + 0.5 * Math.sin(t * 1.3)), s = 0.4 + 0.6 * g;
    c.save(); c.translate(MX - 14, MY + 10); c.scale(s, s); solid(c, k, k === 'sphere' ? 60 : 48, 100, tilt, k === 'sphere' ? t * 0.5 : hot, e > 0.4); c.restore();
    /* and the names of its parts */
    if (e > 0.55) {
      c.globalAlpha = clamp((e - 0.55) / 0.2, 0, 1);
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
      /* (beside the shape, to its right) */
      if (k === 'cyl') { c.fillText('base', MX + 70, MY - 40); c.fillText('base', MX + 70, MY + 60); }
      else if (k === 'cone') { c.fillText('vertex', MX + 34, MY - 44); c.fillText('base', MX + 70, MY + 60); }
      else { c.fillStyle = '#cfe0ff'; c.fillText('curved all over', MX, MY + 86); }
    }
    c.globalAlpha = 1;
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  var SAY = { sphere: 'curved all over', cyl: 'two circle ends', cone: 'a circle and a point' };
  function scene(c, C, t, play) {
    GG.dr.frame(c, BG, '#e4e4f0', true);
    GG.dr.backdrop(c, '#f0f0f8', '#e2e2ee');
    GG.dr.still(c, 'screen-solids', 'thing', C.id, SO._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C.id); });
    board(c, C, play ? clamp((t - 0.4) / 2.2, 0, 1) : 0, t);
    if (play) GG.dr.lateLabel(c, label, t, SAY[C.k], 110, 318);
    c.restore();
  }

  /* the key at the side: the three shapes */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    c.save(); c.translate(x, y); solid(c, id, 10, 20, 0.3, 0, false); c.restore();
  }
  var effect = GG.dr.keyFx('Its shape', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SO = GG.Solids = GG.dr.kit('solids', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SO.order, cardOf = SO.cardOf, kindOf = SO.kindOf;
  GG.pickTable(SO, {
    key: 'solids', pre: 'so', per: PER_DAY, order: order, qs: QS, facts: GG.SOLIDS_FACTS, next: 'nextCard',
    intro: 'Some solid shapes have curved surfaces. A sphere is curved all over, like a ball. A cylinder has a circle at each end, like a drum. A cone has one circle and a point, like a party hat.',
    q: 'Is it a sphere, a cylinder or a cone?',
    run: 'Watch its shape\u2026', more: 'And a question about shapes:',
    at: 'the shapes board'
  });
  GG.tableBase(SO, { label: ['SHAPES', 'shapes board'], prompt: ['Tap to find out about solid shapes', 'Tap to look at today\u2019s shape cards'], spot: [155, 300, -1180, 7, true, 2], key: 'solids', pre: 'so', hint: 'Near here there is a shapes board. Is each thing a sphere, a cylinder or a cone?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a ball, a can and a cone on a board on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#e8803a'; c.beginPath(); c.arc(-10, -26, 5, 0, TAU); c.fill();
      c.fillStyle = '#6aa8f0'; c.fillRect(-3, -34, 7, 12);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.moveTo(11, -38); c.lineTo(16, -22); c.lineTo(6, -22); c.closePath(); c.fill();
    }], draw: ['so-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
