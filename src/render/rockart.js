/* Guin's Garden - v1.33: pictures of the rocks in her Rock Book.

   draw(c, id, x, y, s, seed) paints one rock, about s pixels across,
   centred on x, y. Every rock is drawn from shapes, so it looks the same at
   any size; the seed only nudges its outline, so two basalts are not twins.
   Each is drawn as it looks in the hand: basalt with its gas holes, granite
   with its three kinds of grain, quartz as six-sided points, calcite as a
   slanted box, mica as a stack of sheets, pyrite as striped cubes, hematite
   in grape-like bumps, gypsum as a clear blade, agate with its bands, a
   thunderegg broken open to show its star. */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;

  function rng(seed) { return GG.mulberry32 ? GG.mulberry32(Math.floor(seed * 1e6) + 7) : Math.random; }

  /* an uneven pebble outline, as a list of points */
  function outline(x, y, rx, ry, seed, n, jag) {
    var R = rng(seed), pts = [];
    var ph = R() * TAU;
    for (var i = 0; i < n; i++) {
      var a = i / n * TAU;
      var k = 1 + (Math.sin(a * 2 + ph) * 0.06) + (Math.sin(a * 3 + ph * 2) * 0.04) + (R() - 0.5) * jag;
      pts.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]);
    }
    return pts;
  }
  function smooth(c, pts) {
    var n = pts.length;
    c.beginPath();
    var m0 = [(pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2];
    c.moveTo(m0[0], m0[1]);
    for (var i = 0; i < n; i++) {
      var p = pts[i], q = pts[(i + 1) % n];
      c.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    c.closePath();
  }
  function poly(c, pts) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
  }
  function shade(c, x, y, rx, ry, lite, mid, dark) {
    var g = c.createRadialGradient(x - rx * 0.35, y - ry * 0.45, Math.min(rx, ry) * 0.1, x, y, Math.max(rx, ry) * 1.15);
    g.addColorStop(0, lite); g.addColorStop(0.55, mid); g.addColorStop(1, dark);
    return g;
  }
  function gloss(c, x, y, rx, ry, a) {
    c.save();
    c.globalAlpha = a;
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.ellipse(x - rx * 0.32, y - ry * 0.42, rx * 0.28, ry * 0.14, -0.5, 0, TAU);
    c.fill();
    c.globalAlpha = a * 0.7;
    c.beginPath();
    c.arc(x - rx * 0.05, y - ry * 0.55, Math.max(1, rx * 0.06), 0, TAU);
    c.fill();
    c.restore();
  }
  /* a soft shadow on the ground */
  function shadow(c, x, y, rx) {
    c.save();
    c.fillStyle = 'rgba(40,30,20,0.22)';
    c.beginPath();
    c.ellipse(x + rx * 0.08, y, rx * 1.02, rx * 0.26, 0, 0, TAU);
    c.fill();
    c.restore();
  }

  var D = {};

  D.basalt = function (c, x, y, s, seed) {
    var rx = s * 0.48, ry = s * 0.34, R = rng(seed + 1);
    var pts = outline(x, y, rx, ry, seed, 12, 0.16);
    smooth(c, pts);
    c.fillStyle = shade(c, x, y, rx, ry, '#5d6066', '#3a3c41', '#202226'); c.fill();
    c.save(); smooth(c, pts); c.clip();
    /* the very fine grain */
    var n = Math.round(s * s / 18);
    for (var i = 0; i < n; i++) {
      c.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.16)';
      var px = x + (R() - 0.5) * rx * 2, py = y + (R() - 0.5) * ry * 2, ps = Math.max(0.5, s * 0.008);
      c.fillRect(px, py, ps, ps);
    }
    /* the gas holes */
    for (i = 0; i < 6; i++) {
      var hx = x + (R() - 0.5) * rx * 1.3, hy = y + (R() - 0.5) * ry * 1.2, hr = s * (0.025 + R() * 0.03);
      c.fillStyle = '#121316';
      c.beginPath(); c.ellipse(hx, hy, hr * 1.2, hr, 0, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = Math.max(0.6, s * 0.006);
      c.beginPath(); c.ellipse(hx, hy + hr * 0.15, hr * 1.2, hr, 0, 0.2, Math.PI - 0.2); c.stroke();
    }
    c.restore();
    smooth(c, pts); c.strokeStyle = '#17181b'; c.lineWidth = Math.max(1, s * 0.016); c.stroke();
  };

  D.obsidian = function (c, x, y, s, seed) {
    var R = rng(seed + 2), rx = s * 0.48, ry = s * 0.33;
    var pts = [], n = 7;
    for (var i = 0; i < n; i++) {
      var a = i / n * TAU + R() * 0.3, k = 0.75 + R() * 0.35;
      pts.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]);
    }
    poly(c, pts);
    c.fillStyle = shade(c, x, y, rx, ry, '#4a4452', '#1d1a22', '#09080b'); c.fill();
    c.save(); poly(c, pts); c.clip();
    /* the curved ripples of a shell-like break */
    c.strokeStyle = 'rgba(200,210,235,0.22)'; c.lineWidth = Math.max(0.8, s * 0.01);
    var cx = x + rx * 0.3, cy = y + ry * 0.5;
    for (i = 1; i <= 5; i++) {
      c.beginPath(); c.arc(cx, cy, s * 0.09 * i, Math.PI * 1.05, Math.PI * 1.75); c.stroke();
    }
    /* a glassy shine */
    c.fillStyle = 'rgba(255,255,255,0.55)';
    c.beginPath();
    c.moveTo(x - rx * 0.55, y - ry * 0.2); c.lineTo(x - rx * 0.1, y - ry * 0.62); c.lineTo(x - rx * 0.02, y - ry * 0.5); c.lineTo(x - rx * 0.46, y - ry * 0.08);
    c.closePath(); c.fill();
    c.restore();
    poly(c, pts); c.strokeStyle = '#000'; c.lineWidth = Math.max(1, s * 0.014); c.stroke();
    /* a thin edge glowing smoky brown */
    c.strokeStyle = 'rgba(150,110,80,0.6)'; c.lineWidth = Math.max(0.8, s * 0.01);
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); c.lineTo(pts[1][0], pts[1][1]); c.stroke();
  };

  D.pumice = function (c, x, y, s, seed) {
    var rx = s * 0.47, ry = s * 0.35, R = rng(seed + 3);
    var pts = outline(x, y, rx, ry, seed, 14, 0.12);
    smooth(c, pts);
    c.fillStyle = shade(c, x, y, rx, ry, '#f0ede4', '#d3cec1', '#a59f90'); c.fill();
    c.save(); smooth(c, pts); c.clip();
    var n = Math.round(s * 1.1);
    for (var i = 0; i < n; i++) {
      var hx = x + (R() - 0.5) * rx * 2.1, hy = y + (R() - 0.5) * ry * 2.1, hr = s * (0.008 + R() * 0.022);
      c.fillStyle = 'rgba(90,84,72,0.55)';
      c.beginPath(); c.ellipse(hx, hy, hr * 1.6, hr, 0.2, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.5)';
      c.beginPath(); c.ellipse(hx, hy + hr * 0.6, hr * 1.3, hr * 0.35, 0.2, 0, TAU); c.fill();
    }
    c.restore();
    smooth(c, pts); c.strokeStyle = '#8c8676'; c.lineWidth = Math.max(1, s * 0.014); c.stroke();
  };

  D.granite = function (c, x, y, s, seed) {
    var rx = s * 0.48, ry = s * 0.34, R = rng(seed + 4);
    var pts = outline(x, y, rx, ry, seed, 12, 0.1);
    smooth(c, pts);
    c.fillStyle = shade(c, x, y, rx, ry, '#efe3dc', '#d6c4bb', '#a99389'); c.fill();
    c.save(); smooth(c, pts); c.clip();
    var n = Math.round(s * 1.4), i;
    for (i = 0; i < n; i++) {
      var gx = x + (R() - 0.5) * rx * 2.1, gy = y + (R() - 0.5) * ry * 2.1, gs = s * (0.02 + R() * 0.035), k = R();
      if (k < 0.38) {        /* pink feldspar, blocky */
        c.fillStyle = R() < 0.5 ? '#e3a493' : '#f0d6cc';
        c.save(); c.translate(gx, gy); c.rotate(R() * 1.5);
        c.fillRect(-gs * 0.6, -gs * 0.45, gs * 1.2, gs * 0.9); c.restore();
      } else if (k < 0.72) { /* glassy grey quartz */
        c.fillStyle = 'rgba(150,152,160,0.75)';
        c.beginPath(); c.ellipse(gx, gy, gs * 0.6, gs * 0.48, R(), 0, TAU); c.fill();
      } else {               /* black flakes of mica */
        c.fillStyle = '#1f1d1f';
        c.save(); c.translate(gx, gy); c.rotate(R() * 3);
        c.fillRect(-gs * 0.35, -gs * 0.22, gs * 0.7, gs * 0.44); c.restore();
      }
    }
    c.restore();
    gloss(c, x, y, rx, ry, 0.18);
    smooth(c, pts); c.strokeStyle = '#8f7b72'; c.lineWidth = Math.max(1, s * 0.014); c.stroke();
  };

  /* one six-sided quartz point, standing at angle a from its base */
  function quartzPoint(c, bx, by, w, h, a, tint) {
    c.save();
    c.translate(bx, by); c.rotate(a);
    var hw = w / 2, tip = h, shoulder = h * 0.72;
    /* left face, middle face, right face */
    var faces = [
      [[-hw, 0], [-hw, -shoulder], [0, -tip], [-hw * 0.25, -shoulder], [-hw * 0.25, 0]],
      [[-hw * 0.25, 0], [-hw * 0.25, -shoulder], [0, -tip], [hw * 0.4, -shoulder], [hw * 0.4, 0]],
      [[hw * 0.4, 0], [hw * 0.4, -shoulder], [0, -tip], [hw, -shoulder], [hw, 0]]
    ];
    var cols = tint ? ['rgba(232,232,240,0.92)', 'rgba(250,250,255,0.95)', 'rgba(205,210,222,0.92)']
      : ['rgba(226,234,240,0.9)', 'rgba(248,252,255,0.94)', 'rgba(198,212,224,0.9)'];
    for (var i = 0; i < 3; i++) { poly(c, faces[i]); c.fillStyle = cols[i]; c.fill(); }
    c.strokeStyle = 'rgba(120,135,150,0.75)'; c.lineWidth = Math.max(0.7, w * 0.04);
    poly(c, [[-hw, 0], [-hw, -shoulder], [0, -tip], [hw, -shoulder], [hw, 0]]); c.stroke();
    c.beginPath();
    c.moveTo(-hw * 0.25, 0); c.lineTo(-hw * 0.25, -shoulder); c.lineTo(0, -tip);
    c.moveTo(hw * 0.4, 0); c.lineTo(hw * 0.4, -shoulder); c.lineTo(0, -tip);
    c.moveTo(-hw, -shoulder); c.lineTo(-hw * 0.25, -shoulder); c.lineTo(hw * 0.4, -shoulder); c.lineTo(hw, -shoulder);
    c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.8)';
    c.fillRect(-hw * 0.12, -shoulder * 0.9, w * 0.08, shoulder * 0.7);
    c.restore();
  }
  D.quartz = function (c, x, y, s, seed) {
    /* a little white bed with three points growing from it */
    var R = rng(seed + 5);
    var pts = outline(x, y + s * 0.12, s * 0.44, s * 0.16, seed, 10, 0.12);
    smooth(c, pts); c.fillStyle = shade(c, x, y + s * 0.12, s * 0.44, s * 0.16, '#f4f2ee', '#d9d6cf', '#aeaaa2'); c.fill();
    c.strokeStyle = '#9d988f'; c.lineWidth = Math.max(1, s * 0.012); c.stroke();
    quartzPoint(c, x - s * 0.2, y + s * 0.13, s * 0.17, s * 0.42, -0.45 + (R() - 0.5) * 0.1, true);
    quartzPoint(c, x + s * 0.2, y + s * 0.14, s * 0.16, s * 0.36, 0.5 + (R() - 0.5) * 0.1, false);
    quartzPoint(c, x, y + s * 0.16, s * 0.22, s * 0.58, (R() - 0.5) * 0.15, false);
  };

  D.calcite = function (c, x, y, s, seed) {
    /* a rhomb: a slanted box */
    var w = s * 0.62, h = s * 0.36, k = s * 0.2, d = s * 0.2;
    var x0 = x - w / 2 - k / 2 + d * 0.2, y0 = y - h / 2 + d * 0.35;
    var top = [[x0 + k, y0 - d], [x0 + k + w, y0 - d], [x0 + w, y0], [x0, y0]];
    var front = [[x0, y0], [x0 + w, y0], [x0 + w - k * 0.35, y0 + h], [x0 - k * 0.35, y0 + h]];
    var side = [[x0 + w, y0], [x0 + k + w, y0 - d], [x0 + k + w - k * 0.35, y0 - d + h], [x0 + w - k * 0.35, y0 + h]];
    poly(c, front); c.fillStyle = 'rgba(240,226,188,0.95)'; c.fill();
    poly(c, side); c.fillStyle = 'rgba(214,190,138,0.95)'; c.fill();
    poly(c, top); c.fillStyle = 'rgba(252,244,220,0.97)'; c.fill();
    /* a line seen twice through it */
    c.strokeStyle = 'rgba(120,90,50,0.45)'; c.lineWidth = Math.max(0.8, s * 0.012);
    c.beginPath();
    c.moveTo(x0 + w * 0.18, y0 + h * 0.4); c.lineTo(x0 + w * 0.78, y0 + h * 0.4);
    c.moveTo(x0 + w * 0.15, y0 + h * 0.56); c.lineTo(x0 + w * 0.75, y0 + h * 0.56);
    c.stroke();
    c.strokeStyle = 'rgba(150,120,70,0.9)'; c.lineWidth = Math.max(1, s * 0.014);
    poly(c, [[x0 + k, y0 - d], [x0 + k + w, y0 - d], [x0 + k + w - k * 0.35, y0 - d + h], [x0 + w - k * 0.35, y0 + h], [x0 - k * 0.35, y0 + h], [x0, y0]]);
    c.stroke();
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + w, y0); c.lineTo(x0 + k + w, y0 - d);
    c.moveTo(x0 + w, y0); c.lineTo(x0 + w - k * 0.35, y0 + h); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.7)';
    poly(c, [[x0 + k * 0.6, y0 - d * 0.55], [x0 + w * 0.5, y0 - d * 0.55], [x0 + w * 0.46, y0 - d * 0.35], [x0 + k * 0.45, y0 - d * 0.35]]); c.fill();
  };

  D.mica = function (c, x, y, s, seed) {
    var R = rng(seed + 6), rx = s * 0.44, ry = s * 0.24, th = s * 0.16;
    var top = [], n = 6;
    for (var i = 0; i < n; i++) {
      var a = i / n * TAU + 0.25 + (R() - 0.5) * 0.2;
      top.push([x + Math.cos(a) * rx, y - th * 0.4 + Math.sin(a) * ry]);
    }
    /* the side of the book, with its many pages */
    var sideCol = c.createLinearGradient(0, y - th, 0, y + ry + th);
    sideCol.addColorStop(0, '#b3a57c'); sideCol.addColorStop(1, '#7b6d4a');
    c.fillStyle = sideCol;
    c.beginPath();
    c.moveTo(top[0][0], top[0][1]);
    for (i = 0; i <= 3; i++) c.lineTo(top[i][0], top[i][1]);
    for (i = 3; i >= 0; i--) c.lineTo(top[i][0], top[i][1] + th);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,245,210,0.55)'; c.lineWidth = Math.max(0.5, s * 0.006);
    for (var L = 1; L < 7; L++) {
      c.beginPath();
      for (i = 0; i <= 3; i++) c[i ? 'lineTo' : 'moveTo'](top[i][0], top[i][1] + th * L / 7);
      c.stroke();
    }
    /* the shiny top sheet */
    poly(c, top);
    var g = c.createLinearGradient(x - rx, y - ry, x + rx, y + ry);
    g.addColorStop(0, '#f4ecd0'); g.addColorStop(0.45, '#cdbf94'); g.addColorStop(0.6, '#fff8e2'); g.addColorStop(1, '#bcae84');
    c.fillStyle = g; c.fill();
    c.strokeStyle = '#7b6d4a'; c.lineWidth = Math.max(1, s * 0.012); c.stroke();
    /* one sheet peeling up at a corner */
    c.fillStyle = 'rgba(255,252,236,0.75)';
    c.beginPath();
    c.moveTo(top[4][0], top[4][1]); c.lineTo(top[5][0], top[5][1]);
    c.lineTo(top[5][0] - s * 0.02, top[5][1] - s * 0.12); c.lineTo(top[4][0] + s * 0.06, top[4][1] - s * 0.1);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(123,109,74,0.7)'; c.stroke();
  };

  D.magnetite = function (c, x, y, s, seed) {
    var R = rng(seed + 7), rx = s * 0.4, ry = s * 0.32;
    /* an eight-faced crystal, a little worn */
    var top = [x + (R() - 0.5) * s * 0.06, y - ry * 1.05];
    var L = [x - rx, y - ry * 0.05], Rr = [x + rx, y + ry * 0.02], F = [x + s * 0.04, y + ry * 0.25], B = [x - s * 0.05, y - ry * 0.3];
    var bot = [x, y + ry * 1.0];
    function face(a, b, d, col) { poly(c, [a, b, d]); c.fillStyle = col; c.fill(); }
    face(top, L, F, '#4c505a'); face(top, F, Rr, '#2d3038'); face(top, B, L, '#5b606c');
    face(bot, L, F, '#24262c'); face(bot, F, Rr, '#16171b');
    c.strokeStyle = 'rgba(150,160,180,0.55)'; c.lineWidth = Math.max(0.7, s * 0.01);
    poly(c, [top, L, bot, Rr]); c.stroke();
    c.beginPath(); c.moveTo(top[0], top[1]); c.lineTo(F[0], F[1]); c.lineTo(bot[0], bot[1]);
    c.moveTo(L[0], L[1]); c.lineTo(F[0], F[1]); c.lineTo(Rr[0], Rr[1]); c.stroke();
    c.fillStyle = 'rgba(190,205,235,0.6)';
    c.beginPath(); c.moveTo(top[0] - s * 0.02, top[1] + s * 0.1); c.lineTo(L[0] + s * 0.08, L[1] - s * 0.02); c.lineTo(L[0] + s * 0.12, L[1] - s * 0.02); c.closePath(); c.fill();
    /* black sand grains about it */
    c.fillStyle = '#1a1a1d';
    for (var i = 0; i < 9; i++) {
      c.beginPath(); c.arc(x + (R() - 0.5) * s * 0.95, y + ry * (0.8 + R() * 0.35), Math.max(0.6, s * 0.012), 0, TAU); c.fill();
    }
  };

  function bandsIn(c, pts, x, y, rx, ry, cols, seed) {
    var R = rng(seed + 8);
    c.save(); smooth(c, pts); c.clip();
    for (var i = 0; i < 9; i++) {
      var k = 1 - i / 9;
      var inner = outline(x + rx * 0.08 * (1 - k), y + ry * 0.05 * (1 - k), rx * k * 1.05, ry * k * 1.05, seed + i * 0.01, 12, 0.08 + R() * 0.04);
      smooth(c, inner);
      c.fillStyle = cols[i % cols.length]; c.fill();
    }
    c.restore();
  }
  D.agate = function (c, x, y, s, seed) {
    var rx = s * 0.46, ry = s * 0.34;
    var pts = outline(x, y, rx, ry, seed, 12, 0.1);
    bandsIn(c, pts, x, y, rx, ry, ['#c8763c', '#f1d7b6', '#d98d4e', 'rgba(246,232,214,0.95)', '#b8622c', '#efd2a8'], seed);
    /* the light glowing through */
    var g = c.createRadialGradient(x - rx * 0.2, y - ry * 0.2, 0, x, y, rx);
    g.addColorStop(0, 'rgba(255,240,200,0.45)'); g.addColorStop(1, 'rgba(255,240,200,0)');
    smooth(c, pts); c.fillStyle = g; c.fill();
    gloss(c, x, y, rx, ry, 0.5);
    smooth(c, pts); c.strokeStyle = '#8f4e22'; c.lineWidth = Math.max(1, s * 0.014); c.stroke();
  };

  D.jasper = function (c, x, y, s, seed) {
    var rx = s * 0.46, ry = s * 0.33, R = rng(seed + 9);
    var pts = outline(x, y, rx, ry, seed, 12, 0.12);
    smooth(c, pts);
    c.fillStyle = shade(c, x, y, rx, ry, '#c8584a', '#a33a2c', '#6d2219'); c.fill();
    c.save(); smooth(c, pts); c.clip();
    for (var i = 0; i < 14; i++) {
      c.fillStyle = R() < 0.5 ? 'rgba(120,30,20,0.35)' : 'rgba(220,140,100,0.3)';
      c.beginPath();
      c.ellipse(x + (R() - 0.5) * rx * 1.8, y + (R() - 0.5) * ry * 1.8, s * (0.04 + R() * 0.08), s * (0.02 + R() * 0.04), R() * 3, 0, TAU);
      c.fill();
    }
    c.restore();
    gloss(c, x, y, rx, ry, 0.42);
    smooth(c, pts); c.strokeStyle = '#5a1c14'; c.lineWidth = Math.max(1, s * 0.014); c.stroke();
  };

  D.petrified = function (c, x, y, s, seed) {
    var R = rng(seed + 10), w = s * 0.78, h = s * 0.36, ex = x - w / 2, er = h / 2;
    /* the side, with its bark and grain */
    var g = c.createLinearGradient(0, y - h / 2, 0, y + h / 2);
    g.addColorStop(0, '#a58a6c'); g.addColorStop(0.5, '#8a6f55'); g.addColorStop(1, '#5d4936');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(ex, y - er); c.lineTo(ex + w, y - er * 0.9);
    c.ellipse(ex + w, y + er * 0.05, er * 0.42, er * 0.95, 0, -Math.PI / 2, Math.PI / 2);
    c.lineTo(ex, y + er); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(60,40,25,0.5)'; c.lineWidth = Math.max(0.6, s * 0.008);
    for (var i = 0; i < 7; i++) {
      var yy = y - er * 0.8 + i * er * 0.27;
      c.beginPath(); c.moveTo(ex + s * 0.05, yy);
      c.bezierCurveTo(ex + w * 0.3, yy + (R() - 0.5) * s * 0.04, ex + w * 0.7, yy + (R() - 0.5) * s * 0.04, ex + w, yy * 0.98 + y * 0.02);
      c.stroke();
    }
    /* the end, with its rings */
    var ring = ['#e8c48e', '#c99a62', '#e2b679', '#b07c46', '#d8a668', '#9e6c3c'];
    for (i = 0; i < 6; i++) {
      var k = 1 - i / 6;
      c.fillStyle = ring[i];
      c.beginPath(); c.ellipse(ex + (1 - k) * s * 0.012, y + (1 - k) * s * 0.01, er * 0.45 * k, er * k, 0, 0, TAU); c.fill();
    }
    c.strokeStyle = '#4e3826'; c.lineWidth = Math.max(1, s * 0.014);
    c.beginPath(); c.ellipse(ex, y, er * 0.45, er, 0, 0, TAU); c.stroke();
    c.beginPath(); c.moveTo(ex, y - er); c.lineTo(ex + w, y - er * 0.9);
    c.moveTo(ex, y + er); c.lineTo(ex + w, y + er); c.stroke();
    /* a crack, as old logs have */
    c.strokeStyle = 'rgba(70,45,25,0.8)';
    c.beginPath(); c.moveTo(ex, y); c.lineTo(ex - er * 0.3, y - er * 0.4); c.stroke();
  };

  D.thunderegg = function (c, x, y, s, seed) {
    var R = rng(seed + 11), rx = s * 0.45, ry = s * 0.36;
    /* the knobbly skin, with the broken face on top */
    var pts = outline(x, y + s * 0.04, rx, ry, seed, 16, 0.2);
    smooth(c, pts);
    c.fillStyle = shade(c, x, y, rx, ry, '#a1866a', '#7c624a', '#4f3c2b'); c.fill();
    c.strokeStyle = '#3d2e20'; c.lineWidth = Math.max(1, s * 0.014); c.stroke();
    c.save(); smooth(c, pts); c.clip();
    for (var i = 0; i < 12; i++) {
      c.fillStyle = 'rgba(60,40,25,0.3)';
      c.beginPath(); c.arc(x + (R() - 0.5) * rx * 2, y + (R() - 0.2) * ry * 1.6, s * (0.02 + R() * 0.04), 0, TAU); c.fill();
    }
    c.restore();
    /* the flat broken face */
    var fx = x, fy = y - s * 0.04, frx = rx * 0.86, fry = ry * 0.62;
    c.fillStyle = '#c9ad88';
    c.beginPath(); c.ellipse(fx, fy, frx, fry, 0, 0, TAU); c.fill();
    c.strokeStyle = '#8f7556'; c.stroke();
    /* the star of agate in the middle */
    var star = [], n = 5, ph = R() * TAU;
    for (i = 0; i < n * 2; i++) {
      var a = ph + i / (n * 2) * TAU, k = i % 2 ? 0.34 : 0.74 + R() * 0.15;
      star.push([fx + Math.cos(a) * frx * k, fy + Math.sin(a) * fry * k]);
    }
    poly(c, star); c.fillStyle = '#8fa3b8'; c.fill();
    c.save(); poly(c, star); c.clip();
    c.strokeStyle = 'rgba(230,240,250,0.65)'; c.lineWidth = Math.max(0.6, s * 0.008);
    for (i = 1; i < 6; i++) {
      c.beginPath(); c.ellipse(fx, fy, frx * 0.13 * i, fry * 0.13 * i, 0, 0, TAU); c.stroke();
    }
    c.restore();
    poly(c, star); c.strokeStyle = '#5d6f84'; c.lineWidth = Math.max(0.8, s * 0.01); c.stroke();
  };

  function cube(c, cx, cy, e, a) {
    /* a little cube seen from above and to one side */
    var dx = Math.cos(a) * e, dy = Math.sin(a) * e * 0.5, ux = -Math.sin(a) * e * 0.55, uy = Math.cos(a) * e * 0.28;
    var A = [cx, cy], B = [cx + dx, cy + dy], C = [cx + dx + ux, cy + dy - uy - e * 0.1], Dd = [cx + ux, cy - uy - e * 0.1];
    var down = e * 0.72;
    var top = [A, B, C, Dd];
    var f1 = [A, B, [B[0], B[1] + down], [A[0], A[1] + down]];
    var f2 = [A, Dd, [Dd[0], Dd[1] + down], [A[0], A[1] + down]];
    poly(c, f2); c.fillStyle = '#a7882c'; c.fill();
    poly(c, f1); c.fillStyle = '#c9a640'; c.fill();
    poly(c, top); c.fillStyle = '#ecd273'; c.fill();
    /* the fine stripes on its faces */
    c.strokeStyle = 'rgba(120,90,20,0.45)'; c.lineWidth = Math.max(0.5, e * 0.03);
    for (var i = 1; i < 5; i++) {
      var t = i / 5;
      c.beginPath();
      c.moveTo(A[0] + (Dd[0] - A[0]) * t, A[1] + (Dd[1] - A[1]) * t);
      c.lineTo(B[0] + (C[0] - B[0]) * t, B[1] + (C[1] - B[1]) * t);
      c.stroke();
      c.beginPath();
      c.moveTo(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t);
      c.lineTo(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t + down);
      c.stroke();
    }
    c.strokeStyle = '#7a611c'; c.lineWidth = Math.max(0.7, e * 0.04);
    poly(c, [A, B, C, Dd]); c.stroke();
    poly(c, [Dd, [Dd[0], Dd[1] + down], [A[0], A[1] + down], [B[0], B[1] + down], B]); c.stroke();
    c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(A[0], A[1] + down); c.stroke();
    c.fillStyle = 'rgba(255,255,240,0.85)';
    c.beginPath(); c.arc(A[0] + dx * 0.35 + ux * 0.4, A[1] + dy * 0.35 - uy * 0.4 - e * 0.04, Math.max(0.6, e * 0.06), 0, TAU); c.fill();
  }
  D.pyrite = function (c, x, y, s, seed) {
    var R = rng(seed + 12);
    cube(c, x - s * 0.3, y - s * 0.02, s * 0.3, -0.25 + (R() - 0.5) * 0.2);
    cube(c, x + s * 0.02, y - s * 0.12, s * 0.38, 0.12 + (R() - 0.5) * 0.2);
    cube(c, x - s * 0.08, y + s * 0.06, s * 0.24, 0.4 + (R() - 0.5) * 0.2);
  };

  D.hematite = function (c, x, y, s, seed) {
    var R = rng(seed + 13);
    var bumps = [];
    for (var i = 0; i < 9; i++) {
      bumps.push([x + (R() - 0.5) * s * 0.62, y + (R() - 0.5) * s * 0.34, s * (0.13 + R() * 0.07)]);
    }
    bumps.sort(function (a, b) { return a[1] - b[1]; });
    /* a rusty red dusting where it has rubbed */
    c.fillStyle = 'rgba(150,60,40,0.55)';
    c.beginPath(); c.ellipse(x + s * 0.06, y + s * 0.2, s * 0.36, s * 0.1, 0, 0, TAU); c.fill();
    bumps.forEach(function (b) {
      var g = c.createRadialGradient(b[0] - b[2] * 0.35, b[1] - b[2] * 0.4, b[2] * 0.05, b[0], b[1], b[2]);
      g.addColorStop(0, '#d8dde6'); g.addColorStop(0.3, '#6f7480'); g.addColorStop(1, '#25262b');
      c.fillStyle = g;
      c.beginPath(); c.arc(b[0], b[1], b[2], 0, TAU); c.fill();
      c.strokeStyle = 'rgba(20,20,24,0.6)'; c.lineWidth = Math.max(0.5, s * 0.008); c.stroke();
    });
    c.fillStyle = 'rgba(160,70,48,0.5)';
    for (i = 0; i < 5; i++) {
      c.beginPath(); c.arc(x + (R() - 0.5) * s * 0.5, y + s * 0.1 + R() * s * 0.12, s * 0.025, 0, TAU); c.fill();
    }
  };

  D.gypsum = function (c, x, y, s, seed) {
    /* a clear blade of selenite, lying on its side */
    var R = rng(seed + 14), w = s * 0.86, h = s * 0.3, a = -0.18 + (R() - 0.5) * 0.12;
    c.save();
    c.translate(x, y); c.rotate(a);
    var pts = [[-w / 2, -h * 0.25], [-w * 0.3, -h / 2], [w * 0.42, -h * 0.46], [w / 2, -h * 0.05], [w * 0.36, h / 2], [-w * 0.42, h * 0.44]];
    poly(c, pts);
    var g = c.createLinearGradient(0, -h / 2, 0, h / 2);
    g.addColorStop(0, 'rgba(250,250,252,0.95)'); g.addColorStop(0.5, 'rgba(226,232,238,0.88)'); g.addColorStop(1, 'rgba(196,204,212,0.9)');
    c.fillStyle = g; c.fill();
    /* pearly lines along its length */
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = Math.max(0.6, s * 0.007);
    for (var i = 1; i < 6; i++) {
      c.beginPath(); c.moveTo(-w * 0.38, -h / 2 + h * i / 6); c.lineTo(w * 0.42, -h / 2 + h * i / 6 - h * 0.04); c.stroke();
    }
    c.fillStyle = 'rgba(255,240,250,0.35)';
    poly(c, [[-w * 0.3, -h / 2], [w * 0.42, -h * 0.46], [w * 0.3, -h * 0.1], [-w * 0.36, -h * 0.12]]); c.fill();
    poly(c, pts); c.strokeStyle = 'rgba(130,140,150,0.85)'; c.lineWidth = Math.max(0.8, s * 0.012); c.stroke();
    c.restore();
  };

  GG.RockArt = {
    has: function (id) { return !!D[id]; },
    /* the rock itself, about s pixels across */
    draw: function (c, id, x, y, s, seed, noShadow) {
      var f = D[id];
      if (!f) return;
      c.save();
      if (!noShadow) shadow(c, x, y + s * 0.3, s * 0.42);
      f(c, x, y, s, seed === undefined ? 0.5 : seed);
      c.restore();
    },
    /* the same rock as a grey shape, for a page not found yet */
    drawGrey: function (cv, id, x, y, s) {
      var c = cv.getContext('2d');
      c.save();
      this.draw(c, id, x, y, s, 0.5, true);
      c.globalCompositeOperation = 'source-atop';
      c.fillStyle = 'rgba(150,158,140,1)';
      c.fillRect(0, 0, cv.width, cv.height);
      c.restore();
    }
  };
})(window.GG = window.GG || {});
