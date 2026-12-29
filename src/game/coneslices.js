/* Guin's Garden - v1.385: Circle, ellipse, parabola or hyperbola?

   A cone slices board, the four curves you get by slicing a cone, the
   conic sections: on the left of the card, a picture about one of them:
   circle (slice a cone straight across, parallel to its base; every point
   on a circle is the same distance from its centre; an orbit with an
   eccentricity of zero is a circle), ellipse (slice a cone at a slant, all
   the way across, for a closed oval; Kepler showed in 1609 that each
   planet goes round the Sun in an ellipse; from any point on an ellipse,
   the distances to its two foci add up to the same, and the Sun sits at
   one of them), parabola (slice a cone parallel to its sloping side, for a
   curve that never closes; a thrown ball flies along one, as Galileo found
   in the early 1600s; satellite dishes are parabolas, gathering waves at
   one point) or hyperbola (slice through both halves of a double cone, for
   two separate curves; the shadow of the tip of a sundial's pointer can
   trace one over a day; comet Borisov came from beyond our Solar System
   in 2019 on a hyperbolic path); on the right, four little windows, where
   the card's one lights up in gold and comes to life. Each day three cards
   come up, one at a time, out of twelve, and she says which it is. The
   shape boards have circles and their parts, triangles, solids and angles,
   but none on the curves a cone makes.
   Checked (December 2026):
   - Wikipedia, Conic section: the circle comes when the cutting plane is
     parallel to the cone's base circle; ellipses when the cut is a closed
     curve; a parabola when the plane is parallel to exactly one line on
     the cone's side, and the curve is unbounded; a hyperbola when the plane
     cuts both halves of the cone, two separate unbounded curves; Apollonius
     of Perga, around 200 BC, used the names ellipse, parabola and
     hyperbola.
   - Wikipedia, Circle: all its points are the same distance from the
     centre.
   - NASA Science, Orbits and Kepler's Laws: each planet's orbit about the
     Sun is an ellipse, with the Sun's centre at one focus; Kepler published
     this in 1609 in Astronomia Nova; an ellipse's two foci are where the
     distances from any point on the curve add up to the same; eccentricity
     runs from zero (a circle) to one.
   - Wikipedia, Parabola: points the same distance from a line and a point,
     the focus; the parabolic path of thrown things was found by experiment
     in the early 17th century by Galileo; the jets of water in a fountain;
     parabolic mirrors in most modern reflecting telescopes and in satellite
     dishes, gathering light or radio waves at one point.
   - Wikipedia, Hyperbola: two pieces, called branches, mirror images of
     each other; the path of the shadow of the tip of a sundial's pointer
     can be a hyperbola; the path of a body with enough energy to escape is
     a hyperbola.
   - NASA (APOD, 2019, and Hubble, 2019), comet 2I/Borisov: its measured
     hyperbolic path and speed as it fell toward the Sun; the Sun's gravity
     cannot capture it, because of the shape of its orbit and its speed;
     the second object known from beyond the Solar System to pass through.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.coneslices = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,58,90,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9405;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cir', name: 'Circle', short: 'Circle', secret: 'Perfectly round' },
    { id: 'ell', name: 'Ellipse', short: 'Ellipse', secret: 'A closed oval' },
    { id: 'par', name: 'Parabola', short: 'Parabola', secret: 'One open curve' },
    { id: 'hyp', name: 'Hyperbola', short: 'Hyperbola', secret: 'Two open curves' }
  ];
  var CARDS = [
    { id: 'flatcut', k: 'cir', name: 'Cut flat across', ask: 'Slice a cone straight across, parallel to its round base, and look at the edge of the cut.',
      says: 'Circle! Every slice taken straight across a cone has a round edge.' },
    { id: 'onecentre', k: 'cir', name: 'One centre', ask: 'Every point on this curve is the same distance from one point in the middle.',
      says: 'Circle! That middle point is its centre, and that distance is its radius.' },
    { id: 'eccentric', k: 'cir', name: 'Eccentricity zero', ask: 'An orbit with an eccentricity of zero has this shape.',
      says: 'Circle! Eccentricity says how stretched an orbit is, from zero for this shape up towards one.' },
    { id: 'slant', k: 'ell', name: 'A slanting slice', ask: 'Slice a cone at a slant, right across from one side to the other, and the edge is a closed oval.',
      says: 'Ellipse! With no slant at all, the slice would be a circle instead.' },
    { id: 'planets', k: 'ell', name: 'Planet paths', ask: 'In 1609 Johannes Kepler showed that each planet goes round the Sun along this shape.',
      says: 'Ellipse! The Sun sits at a special point inside it, one of its two foci.' },
    { id: 'twofoci', k: 'ell', name: 'Two foci', ask: 'From any point on this closed curve, the distances to two special points inside it always add up to the same.',
      says: 'Ellipse! The two special points are called its foci.' },
    { id: 'sideways', k: 'par', name: 'Parallel to a side', ask: 'Slice a cone parallel to its sloping side, and the edge is a curve that never closes.',
      says: 'Parabola! Its two arms go on for ever and never join up.' },
    { id: 'thrown', k: 'par', name: 'A thrown ball', ask: 'A thrown ball flies along this curve, as Galileo found in the early 1600s.',
      says: 'Parabola! So do the jets of water in a fountain.' },
    { id: 'dish', k: 'par', name: 'Dish shape', ask: 'Satellite dishes and the big mirrors in most telescopes are this shape, so waves bounce to one point.',
      says: 'Parabola! That one point is called the focus.' },
    { id: 'twopieces', k: 'hyp', name: 'Two pieces', ask: 'Slice through both halves of a double cone, joined tip to tip, and you get two separate curves.',
      says: 'Hyperbola! Its two pieces, called branches, are mirror images of each other.' },
    { id: 'sundial', k: 'hyp', name: 'Sundial shadow tip', ask: 'Over a day, the shadow of the tip of a sundial\u2019s pointer can trace out this curve.',
      says: 'Hyperbola! The tip of the shadow moves along an open curve, never a closed loop.' },
    { id: 'passing', k: 'hyp', name: 'Just passing', ask: 'In 2019 comet Borisov came from beyond our Solar System and swung past the Sun on this kind of path.',
      says: 'Hyperbola! It was going too fast for the Sun\u2019s gravity to keep it.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'keplerq', q: 'Who showed in 1609 that planets go round the Sun in ellipses?',
      opts: ['Johannes Kepler', 'Isaac Newton', 'Galileo Galilei'], right: 0,
      why: 'Johannes Kepler published it in 1609, in a book called Astronomia Nova.' },
    { id: 'throwq', q: 'What curve does a thrown ball fly along?',
      opts: ['A parabola', 'A straight line', 'A circle'], right: 0,
      why: 'A thrown ball flies along a parabola, as Galileo found in the early 1600s.' },
    { id: 'piecesq', q: 'How many pieces does a hyperbola have?',
      opts: ['Two', 'One', 'Three'], right: 0,
      why: 'A hyperbola has two pieces, called branches, which are mirror images of each other.' },
    { id: 'circleq', q: 'How do you slice a cone to get a circle?',
      opts: ['Straight across, parallel to its base', 'Down through its tip', 'Parallel to its sloping side'], right: 0,
      why: 'A slice straight across a cone, parallel to its base, has a circle for its edge.' },
    { id: 'dishq', q: 'What shape is a satellite dish?',
      opts: ['A parabola', 'A sphere', 'A cylinder'], right: 0,
      why: 'Satellite dishes are parabolas, so the waves that hit them bounce to one point.' },
    { id: 'eccq', q: 'What is the eccentricity of a perfect circle?',
      opts: ['Zero', 'One', 'Ten'], right: 0,
      why: 'Eccentricity runs from zero, for a circle, up towards one for a long, thin ellipse.' },
    { id: 'namesq', q: 'Who gave the ellipse, the parabola and the hyperbola their names?',
      opts: ['Apollonius of Perga', 'Pythagoras', 'Euclid'], right: 0,
      why: 'Apollonius of Perga used those names about 2,200 years ago.' },
    { id: 'borisovq', q: 'What kind of path did comet Borisov follow past the Sun in 2019?',
      opts: ['A hyperbola', 'A perfect circle', 'A square'], right: 0,
      why: 'Comet Borisov came from beyond the Solar System on a hyperbolic path, too fast for the Sun to keep it.' }
  ];
  GG.CONESLICES_FACTS = [
    'Slice a cone and the edge of the cut is a circle, an ellipse, a parabola or a hyperbola. Together they are called conic sections.',
    'Every point on a circle is the same distance from its centre.',
    'A slice straight across a cone, parallel to its base, has a circle for its edge.',
    'A circle is an ellipse whose two foci are in the same place, at its centre.',
    'A slice at a slant, right across a cone, has an ellipse for its edge.',
    'In 1609 Johannes Kepler showed that each planet goes round the Sun in an ellipse, with the Sun at one of its two foci.',
    'From any point on an ellipse, the distances to its two foci always add up to the same.',
    'A slice parallel to a cone\u2019s sloping side has a parabola for its edge, a curve that never closes.',
    'Galileo found by experiment, in the early 1600s, that a thrown ball flies along a parabola.',
    'The jets of water in a fountain make parabolas.',
    'Satellite dishes and the mirrors in most big telescopes are parabolas, so the waves that hit them bounce to one point, the focus.',
    'A slice through both halves of a double cone gives a hyperbola, in two separate pieces called branches.',
    'Over a day, the shadow of the tip of a sundial\u2019s pointer can trace out a hyperbola.',
    'In 2019 comet Borisov came from beyond our Solar System on a hyperbolic path, too fast for the Sun\u2019s gravity to keep it.',
    'Apollonius of Perga gave the ellipse, the parabola and the hyperbola their names, about 2,200 years ago.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2a3a5a', CURVE = '#e8504a';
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
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  /* a cone standing on its base, its tip at (x, y0) and its base round y1, rx wide */
  function cone(c, x, y0, y1, rx, flip) {
    var g = c.createLinearGradient(x - rx, 0, x + rx, 0);
    g.addColorStop(0, '#b8c8e0'); g.addColorStop(0.45, '#eef2f8'); g.addColorStop(1, '#94a8c8');
    c.fillStyle = g; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + rx, y1);
    c.ellipse(x, y1, rx, rx * 0.25, 0, 0, Math.PI, !!flip); c.closePath(); c.fill();
    nib(c, '#6a7a98', 1.6); c.beginPath(); c.moveTo(x - rx, y1); c.lineTo(x, y0); c.lineTo(x + rx, y1); c.stroke();
    c.beginPath(); c.ellipse(x, y1, rx, rx * 0.25, 0, 0, Math.PI, !!flip); c.stroke();
  }
  function cut(c, x0, y0, x1, y1) { nib(c, CURVE, 2.6); c.setLineDash([6, 5]); sline(c, x0, y0, x1, y1); c.setLineDash([]); }
  function arrow(c, x0, y, x1) { nib(c, INK, 2.4); sline(c, x0, y, x1 - 4, y); poly(c, [x1, y, x1 - 8, y - 5, x1 - 8, y + 5], INK); }
  function curve(c, pts, col, w) { nib(c, col || CURVE, w || 3.2); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke(); }
  /* points along a parabola y = k (x - h)^2 + v, from x0 to x1 */
  function parab(h, v, k, x0, x1) { var P = [], n = 24; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; P.push([x, v + k * (x - h) * (x - h)]); } return P; }
  /* one branch of a hyperbola opening up (dir -1) or down (dir 1), its tip at (h, v) */
  function hypb(h, v, a, b, dir, span) { var P = [], n = 24; for (var i = 0; i <= n; i++) { var t = -span + 2 * span * i / n, x = h + b * Math.sinh(t), y = v + dir * a * (Math.cosh(t) - 1); P.push([x, y]); } return P; }
  function sun(c, x, y, r) {
    var g = c.createRadialGradient(x, y, r * 0.8, x, y, r * 1.9);
    g.addColorStop(0, 'rgba(255,220,110,0.75)'); g.addColorStop(1, 'rgba(255,220,110,0)');
    c.fillStyle = g; circ(c, x, y, r * 1.9);
    c.fillStyle = '#ffc830'; circ(c, x, y, r);
  }
  function dot(c, x, y, r, col) { c.fillStyle = col || INK; circ(c, x, y, r || 3); }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, P;
    backdrop(c, 18, 54, 184, 248, '#e8eef8', '#f6f8fc');
    if (id === 'flatcut') {
      cone(c, 62, 84, 236, 40);
      cut(c, 32, 160, 92, 160);
      arrow(c, 102, 160, 128);
      c.fillStyle = 'rgba(232,80,74,0.12)'; circ(c, 164, 160, 28);
      nib(c, CURVE, 3.2); c.beginPath(); c.arc(164, 160, 28, 0, TAU); c.stroke();
      tag(c, 'cut flat across', 110, 282);
    } else if (id === 'onecentre') {
      c.fillStyle = 'rgba(232,80,74,0.08)'; circ(c, 110, 158, 64);
      nib(c, CURVE, 3.2); c.beginPath(); c.arc(110, 158, 64, 0, TAU); c.stroke();
      nib(c, INK, 2);
      for (i = 0; i < 6; i++) { var a = i / 6 * TAU + 0.3; sline(c, 110, 158, 110 + Math.cos(a) * 64, 158 + Math.sin(a) * 64); dot(c, 110 + Math.cos(a) * 64, 158 + Math.sin(a) * 64, 4, INK); }
      dot(c, 110, 158, 5, GOLD); nib(c, INK, 1.4); c.beginPath(); c.arc(110, 158, 5, 0, TAU); c.stroke();
      tag(c, 'one centre', 110, 282);
    } else if (id === 'eccentric') {
      backdrop(c, 18, 54, 184, 248, '#16203a', '#2a3a5a');
      for (i = 0; i < 14; i++) dot(c, 24 + (i * 53) % 176, 62 + (i * 37) % 200, 1.2, '#f6f4ea');
      nib(c, 'rgba(255,255,255,0.75)', 2); c.setLineDash([5, 5]); c.beginPath(); c.arc(110, 160, 62, 0, TAU); c.stroke(); c.setLineDash([]);
      sun(c, 110, 160, 14);
      dot(c, 110 + 62 * Math.cos(-0.7), 160 + 62 * Math.sin(-0.7), 7, '#4a9ae8');
      tag(c, 'eccentricity zero', 110, 282);
    } else if (id === 'slant') {
      cone(c, 62, 84, 236, 40);
      cut(c, 34, 128, 96, 214);
      arrow(c, 106, 168, 128);
      c.fillStyle = 'rgba(232,80,74,0.12)'; ell(c, 164, 168, 24, 40, 0.3);
      nib(c, CURVE, 3.2); c.beginPath(); c.ellipse(164, 168, 24, 40, 0.3, 0, TAU); c.stroke();
      tag(c, 'a slanting slice', 110, 282);
    } else if (id === 'planets') {
      backdrop(c, 18, 54, 184, 248, '#16203a', '#2a3a5a');
      for (i = 0; i < 14; i++) dot(c, 24 + (i * 47) % 176, 64 + (i * 41) % 196, 1.2, '#f6f4ea');
      nib(c, 'rgba(255,255,255,0.75)', 2); c.setLineDash([5, 5]); c.beginPath(); c.ellipse(110, 160, 74, 58, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      sun(c, 110 - 46, 160, 12);
      dot(c, 110 + 74 * Math.cos(-1.1), 160 + 58 * Math.sin(-1.1), 6, '#4a9ae8');
      dot(c, 110 + 74 * Math.cos(2.2), 160 + 58 * Math.sin(2.2), 5, '#d8904a');
      tag(c, 'planet paths', 110, 282);
    } else if (id === 'twofoci') {
      var ex = 110, ey = 160, ra = 74, rb = 48, fx = Math.sqrt(ra * ra - rb * rb);
      c.fillStyle = 'rgba(232,80,74,0.08)'; ell(c, ex, ey, ra, rb);
      nib(c, CURVE, 3.2); c.beginPath(); c.ellipse(ex, ey, ra, rb, 0, 0, TAU); c.stroke();
      var pts = [[1.1, '#3a7ae8'], [3.9, '#2a9a5a']];
      for (i = 0; i < 2; i++) {
        var px = ex + ra * Math.cos(pts[i][0]), py = ey + rb * Math.sin(pts[i][0]);
        nib(c, pts[i][1], 2.2); sline(c, ex - fx, ey, px, py); sline(c, px, py, ex + fx, ey); dot(c, px, py, 4, pts[i][1]);
      }
      dot(c, ex - fx, ey, 5, INK); dot(c, ex + fx, ey, 5, INK);
      tag(c, 'two foci', 110, 282);
    } else if (id === 'sideways') {
      cone(c, 62, 84, 236, 40);
      cut(c, 50, 112, 86, 248);
      arrow(c, 104, 170, 128);
      P = parab(164, 114, 0.11, 134, 194);
      c.fillStyle = 'rgba(232,80,74,0.12)'; c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); c.closePath(); c.fill();
      curve(c, P);
      tag(c, 'parallel to a side', 110, 282);
    } else if (id === 'thrown') {
      backdrop(c, 18, 54, 184, 190, '#a8d4f0', '#e4f2fa');
      c.fillStyle = '#7ab060'; c.fillRect(18, 244, 184, 58);
      P = parab(110, 104, 0.0257, 32, 188);
      nib(c, 'rgba(255,255,255,0.95)', 2.4); c.setLineDash([5, 6]); c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); c.stroke(); c.setLineDash([]);
      for (i = 2; i <= 22; i += 4) { c.globalAlpha = 0.25 + i / 30; dot(c, P[i][0], P[i][1], 7, '#f09a2a'); }
      c.globalAlpha = 1;
      tag(c, 'a thrown ball', 110, 282);
    } else if (id === 'dish') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e4f2fa');
      var A = 0.006, x0 = 60, yc = 150, F = x0 + 1 / (4 * A);
      c.fillStyle = '#8a8a96'; c.fillRect(44, yc - 3, 16, 6); c.fillRect(42, yc, 8, 110); c.fillRect(28, 256, 36, 6);
      P = []; for (i = 0; i <= 24; i++) { var yy = yc - 60 + i * 5; P.push([x0 + A * (yy - yc) * (yy - yc), yy]); }
      curve(c, P, '#5a6a80', 7);
      nib(c, '#5a6a80', 2.4); sline(c, x0 + 6, yc - 26, F, yc); sline(c, x0 + 6, yc + 26, F, yc);
      nib(c, GOLD, 2.2);
      var rays = [-44, -24, 24, 44];
      for (i = 0; i < rays.length; i++) { var ry = yc + rays[i], rx = x0 + A * rays[i] * rays[i]; sline(c, 200, ry, rx, ry); sline(c, rx, ry, F, yc); }
      dot(c, F, yc, 5, '#3a6ac8');
      tag(c, 'dish shape', 110, 282);
    } else if (id === 'twopieces') {
      cone(c, 62, 160, 250, 36);
      c.save(); c.translate(0, 320); c.scale(1, -1); cone(c, 62, 160, 250, 36, true); c.restore();
      cut(c, 76, 64, 76, 258);
      arrow(c, 104, 160, 126);
      curve(c, hypb(164, 132, 18, 14, -1, 1.7));
      curve(c, hypb(164, 188, 18, 14, 1, 1.7));
      tag(c, 'two pieces', 110, 282);
    } else if (id === 'sundial') {
      backdrop(c, 18, 54, 184, 160, '#a8d4f0', '#e4f2fa');
      c.fillStyle = '#9ac080'; c.fillRect(18, 214, 184, 88);
      P = hypb(110, 227, 10, 34, -1, 1.25);
      for (i = 0; i <= 24; i += 2) dot(c, P[i][0], P[i][1], 2.6, INK);
      c.fillStyle = '#c8c0b0'; ell(c, 110, 254, 34, 10);
      poly(c, [96, 254, 124, 254, 100, 230], '#7a7a86');
      nib(c, 'rgba(46,58,90,0.35)', 3); sline(c, 100, 254, P[16][0], P[16][1]);
      tag(c, 'sundial shadow tip', 110, 282);
    } else if (id === 'passing') {
      backdrop(c, 18, 54, 184, 248, '#16203a', '#2a3a5a');
      for (i = 0; i < 16; i++) dot(c, 24 + (i * 59) % 176, 62 + (i * 43) % 196, 1.2, '#f6f4ea');
      sun(c, 120, 160, 12);
      P = []; for (i = 0; i <= 30; i++) { var t = -1.6 + 3.2 * i / 30; P.push([96 - 30 * (Math.cosh(t) - 1), 160 + 40 * Math.sinh(t)]); }
      nib(c, 'rgba(255,255,255,0.8)', 2); c.setLineDash([5, 5]); c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); c.stroke(); c.setLineDash([]);
      var cx = P[22][0], cy = P[22][1], ux = cx - 120, uy = cy - 160, ul = Math.hypot(ux, uy); ux /= ul; uy /= ul;
      /* the comet's tail points away from the Sun */
      poly(c, [cx - uy * 4, cy + ux * 4, cx + ux * 34 - uy * 8, cy + uy * 34 + ux * 8, cx + ux * 34 + uy * 8, cy + uy * 34 - ux * 8, cx + uy * 4, cy - ux * 4], 'rgba(200,230,255,0.45)');
      dot(c, cx, cy, 5, '#dceeff');
      poly(c, [P[30][0] + 2, P[30][1] - 2, P[30][0] - 10, P[30][1] - 4, P[30][0] - 2, P[30][1] - 14], '#ffffff');
      tag(c, 'just passing', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a3a5a';
  var IX = { cir: 238, ell: 284, par: 330, hyp: 376 }, IY = 86;
  var WX = { cir: 222, ell: 310, par: 222, hyp: 310 }, WY = { cir: 140, ell: 140, par: 206, hyp: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far round the circle the dot has gone, in radians: once round each go */
  function spin(t) { return beat(t) * TAU; }
  /* how far round its ellipse the planet has gone, in radians: once round each go */
  function orbit(t) { return beat(t) * TAU; }
  /* how far along its flight the thrown ball is, 0 to 1 */
  function toss(t) { return clamp(beat(t) / 0.8, 0, 1); }
  /* how far along its path past the Sun the comet is, from -1 (coming in) to 1 (going away) */
  function pass(t) { return clamp(beat(t) / 0.85, 0, 1) * 2 - 1; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var cx = x + WW / 2, cy = y + WH / 2;
    if (k === 'cir') {
      backdrop(c, x, y, WW, WH, '#e8eef8', '#f6f8fc');
      nib(c, CURVE, 2.4); c.beginPath(); c.arc(cx, cy, 22, 0, TAU); c.stroke();
      var a = lit ? spin(t) : -0.6;
      nib(c, INK, 1.6); sline(c, cx, cy, cx + Math.cos(a) * 22, cy + Math.sin(a) * 22);
      dot(c, cx, cy, 2.6, INK); dot(c, cx + Math.cos(a) * 22, cy + Math.sin(a) * 22, 3.6, GOLD);
    } else if (k === 'ell') {
      backdrop(c, x, y, WW, WH, '#16203a', '#2a3a5a');
      nib(c, 'rgba(255,255,255,0.7)', 1.4); c.beginPath(); c.ellipse(cx, cy, 34, 22, 0, 0, TAU); c.stroke();
      sun(c, cx - 25, cy, 5);
      var b = lit ? orbit(t) : -1;
      dot(c, cx + 34 * Math.cos(b), cy + 22 * Math.sin(b), 3.4, '#4a9ae8');
    } else if (k === 'par') {
      backdrop(c, x, y, WW, WH, '#a8d4f0', '#e4f2fa');
      c.fillStyle = '#7ab060'; c.fillRect(x, y + 52, WW, 10);
      var u = lit ? toss(t) : 0.5, bx = x + 10 + 64 * u, by = y + 50 - 40 * (1 - Math.pow(2 * u - 1, 2));
      nib(c, 'rgba(255,255,255,0.9)', 1.4); c.setLineDash([3, 4]); c.beginPath();
      for (var i = 0; i <= 16; i++) { var v = i / 16, px = x + 10 + 64 * v, py = y + 50 - 40 * (1 - Math.pow(2 * v - 1, 2)); if (i) c.lineTo(px, py); else c.moveTo(px, py); }
      c.stroke(); c.setLineDash([]);
      dot(c, bx, by, 4, '#f09a2a');
    } else {
      backdrop(c, x, y, WW, WH, '#16203a', '#2a3a5a');
      sun(c, cx + 8, cy, 5);
      nib(c, 'rgba(255,255,255,0.6)', 1.2); c.setLineDash([3, 4]); c.beginPath();
      for (var j = 0; j <= 20; j++) { var s = -1.6 + 3.2 * j / 20, qx = cx - 2 - 14 * (Math.cosh(s) - 1), qy = cy + 16 * Math.sinh(s); if (j) c.lineTo(qx, qy); else c.moveTo(qx, qy); }
      c.stroke(); c.setLineDash([]);
      var p = (lit ? pass(t) : -0.4) * 1.6, kx = cx - 2 - 14 * (Math.cosh(p) - 1), ky = cy + 16 * Math.sinh(p);
      var vx = kx - cx - 8, vy = ky - cy, vl = Math.hypot(vx, vy) || 1; vx /= vl; vy /= vl;
      poly(c, [kx - vy * 2, ky + vx * 2, kx + vx * 14 - vy * 4, ky + vy * 14 + vx * 4, kx + vx * 14 + vy * 4, ky + vy * 14 - vx * 4, kx + vy * 2, ky - vx * 2], 'rgba(200,230,255,0.45)');
      dot(c, kx, ky, 2.8, '#dceeff');
    }
    c.restore();
  }
  var SAY = { cir: 'a dot going round', ell: 'a planet in its orbit', par: 'a ball thrown up', hyp: 'a comet swinging by' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-coneslices', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef2f8'; c.fillRect(x - 15, y - 15, 30, 30);
    nib(c, CURVE, 2.4);
    if (k === 'cir') { c.beginPath(); c.arc(x, y, 9, 0, TAU); c.stroke(); }
    else if (k === 'ell') { c.beginPath(); c.ellipse(x, y, 11, 6.5, 0, 0, TAU); c.stroke(); }
    else if (k === 'par') curve(c, parab(x, y - 8, 0.12, x - 10, x + 10), CURVE, 2.4);
    else { curve(c, hypb(x, y - 3, 7, 5, -1, 1.5), CURVE, 2.2); curve(c, hypb(x, y + 3, 7, 5, 1, 1.5), CURVE, 2.2); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which curve is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.ConeSlices = GG.dr.kit('coneslices', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.spin = spin; SET.orbit = orbit; SET.toss = toss; SET.pass = pass;
  GG.pickTable(SET, {
    key: 'coneslices', pre: 'up', per: PER_DAY, order: order, qs: QS, facts: GG.CONESLICES_FACTS, next: 'nextCard',
    intro: 'Slice a cone, and the edge of the cut makes one of four curves: a circle, an ellipse, a parabola or a hyperbola.',
    q: 'Which curve is it?',
    run: 'Off to find out\u2026', more: 'And a question about cone slices:',
    at: 'the cone slices board'
  });
  GG.tableBase(SET, { label: ['CONE SLICES', 'cone slices board'], prompt: ['Tap to look at the curves a sliced cone makes', 'Tap to look at today\u2019s cone slices cards'], spot: [312, -300, -1180, 14, true, 2], key: 'coneslices', pre: 'up', hint: 'Near here there is a cone slices board. Is each card about a circle, an ellipse, a parabola or a hyperbola?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold cone and its slice on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2a3a5a'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2.4; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(-10, -20); c.lineTo(0, -46); c.lineTo(10, -20); c.stroke();
      c.beginPath(); c.ellipse(0, -20, 10, 3, 0, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.ellipse(0, -31, 5.6, 1.8, 0, 0, Math.PI * 2); c.stroke();
    }], draw: ['up-stage', GG.dr.scene(SET, 'screen-coneslices', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
