/* Guin's Garden - v1.36: snow crystals, drawn in code.

   Every kind is drawn from its real shape (see src/data/snowflakes.js):
   six-fold for the stars and plates, a prism seen from the side for the
   columns, a triangle with its corners cut, and a lumpy ball of rime for
   graupel. A seed varies the side branches and markings a little, the
   same on every arm, because a real crystal grows all six arms in the
   same air at the same time. */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2, SIX = Math.PI / 3;
  var ICE = 'rgba(214,236,255,0.55)', EDGE = 'rgba(255,255,255,0.96)', LINE = 'rgba(255,255,255,0.7)';

  function rng(seed) { return GG.mulberry32 ? GG.mulberry32((seed * 1e6) | 0) : Math.random; }
  function hexPath(c, x, y, r, rot, sy) {
    c.beginPath();
    for (var k = 0; k < 6; k++) {
      var a = (rot || 0) + k * SIX;
      var px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * (sy || 1);
      if (k) c.lineTo(px, py); else c.moveTo(px, py);
    }
    c.closePath();
  }
  function six(c, x, y, rot, fn) {
    for (var k = 0; k < 6; k++) {
      c.save(); c.translate(x, y); c.rotate((rot || 0) + k * SIX - Math.PI / 2); fn(k); c.restore();
    }
  }

  /* ---------- the arms ---------- */
  function dendriteArm(c, R, rn, dense) {
    /* the spine */
    c.lineWidth = Math.max(1, R * (dense ? 0.035 : 0.045));
    c.beginPath(); c.moveTo(0, 0); c.lineTo(R, 0);
    var n = rn.branches;
    for (var i = 0; i < n.length; i++) {
      var t = n[i][0], L = n[i][1] * R, bx = t * R;
      c.moveTo(bx, 0); c.lineTo(bx + Math.cos(SIX) * L, -Math.sin(SIX) * L);
      c.moveTo(bx, 0); c.lineTo(bx + Math.cos(SIX) * L, Math.sin(SIX) * L);
      if (dense && L > R * 0.14) {
        /* little branches on the branches, as on a fern */
        for (var j = 0.35; j < 0.95; j += 0.22) {
          var sx = bx + Math.cos(SIX) * L * j, sy = Math.sin(SIX) * L * j, l2 = L * (1 - j) * 0.45;
          c.moveTo(sx, -sy); c.lineTo(sx + l2, -sy);
          c.moveTo(sx, sy); c.lineTo(sx + l2, sy);
        }
      }
    }
    c.stroke();
  }
  function plateArm(c, R, rn) {
    var w = R * 0.11, tip = rn.tip;
    c.beginPath();
    c.moveTo(0, -w); c.lineTo(R * 0.52, -w * 0.85); c.lineTo(R * 0.66, -w * tip);
    c.lineTo(R * 0.97, -w * 1.15); c.lineTo(R * 0.97, w * 1.15); c.lineTo(R * 0.66, w * tip);
    c.lineTo(R * 0.52, w * 0.85); c.lineTo(0, w); c.closePath();
    c.fillStyle = ICE; c.fill();
    c.strokeStyle = EDGE; c.lineWidth = Math.max(1, R * 0.025); c.stroke();
    /* the markings: a ridge up the middle and a few bars across */
    c.strokeStyle = LINE; c.lineWidth = Math.max(0.7, R * 0.014);
    c.beginPath(); c.moveTo(R * 0.1, 0); c.lineTo(R * 0.9, 0);
    for (var i = 0; i < rn.bars.length; i++) { var b = rn.bars[i] * R; c.moveTo(b, -w * 0.6); c.lineTo(b, w * 0.6); }
    c.moveTo(R * 0.7, -w * tip * 0.7); c.lineTo(R * 0.9, 0); c.lineTo(R * 0.7, w * tip * 0.7);
    c.stroke();
  }

  function seedParts(seed) {
    var r = rng(seed), br = [], fb = [];
    for (var t = 0.28; t < 0.92; t += 0.11 + r() * 0.05) br.push([t, (1 - t) * (0.38 + r() * 0.22)]);
    for (t = 0.14; t < 0.97; t += 0.05) fb.push([t, Math.pow(Math.sin(Math.PI * t), 0.8) * (0.24 + r() * 0.05) * (1 - t * 0.3)]);
    return { branches: br, fern: fb, tip: 1.8 + r() * 0.9, bars: [0.3 + r() * 0.1, 0.5 + r() * 0.1], r: r };
  }

  var FA = GG.FlakeArt = {
    /* a dark knitted mitten, and the round bright window of the lens */
    mitten: function (c, W, H, lx, ly, lr) {
      var g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#26335c'); g.addColorStop(1, '#18213f');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      /* rows of knitted stitches */
      c.strokeStyle = 'rgba(120,140,200,0.16)'; c.lineWidth = 2; c.lineCap = 'round';
      c.beginPath();
      for (var y = 6; y < H + 10; y += 13) {
        for (var x = (y / 13) % 2 ? 0 : 6; x < W + 10; x += 12) { c.moveTo(x - 4, y - 4); c.lineTo(x, y + 2); c.lineTo(x + 4, y - 4); }
      }
      c.stroke();
      if (lr) {
        c.save();
        c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.clip();
        c.fillStyle = 'rgba(160,190,255,0.12)'; c.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
        c.restore();
        c.strokeStyle = '#d9dee8'; c.lineWidth = 7;
        c.beginPath(); c.arc(lx, ly, lr + 3, 0, TAU); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2;
        c.beginPath(); c.arc(lx, ly, lr + 3, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
      }
    },

    draw: function (c, id, x, y, R, seed) {
      var F = GG.FLAKE_BY_ID[id];
      if (!F) return;
      var rn = seedParts(seed || 0.37);
      c.save();
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.shadowColor = 'rgba(190,220,255,0.55)'; c.shadowBlur = Math.max(2, R * 0.06);
      var sh = F.shape;
      if (sh === 'dendrite' || sh === 'fern') {
        c.fillStyle = ICE; hexPath(c, x, y, R * 0.15, 0); c.fill();
        c.strokeStyle = EDGE;
        var parts = { branches: sh === 'fern' ? rn.fern : rn.branches };
        six(c, x, y, 0, function () { dendriteArm(c, R, parts, sh === 'fern'); });
        c.strokeStyle = LINE; c.lineWidth = Math.max(0.7, R * 0.012); hexPath(c, x, y, R * 0.15, 0); c.stroke();
      } else if (sh === 'starplate') {
        six(c, x, y, 0, function () { plateArm(c, R, rn); });
        c.fillStyle = ICE; hexPath(c, x, y, R * 0.2, 0); c.fill();
        c.strokeStyle = EDGE; c.lineWidth = Math.max(1, R * 0.02); hexPath(c, x, y, R * 0.2, 0); c.stroke();
      } else if (sh === 'sectored' || sh === 'hexplate') {
        var big = sh === 'sectored' ? R * 0.9 : R * 0.72;
        c.fillStyle = ICE; hexPath(c, x, y, big, 0); c.fill();
        c.strokeStyle = EDGE; c.lineWidth = Math.max(1, R * 0.03); hexPath(c, x, y, big, 0); c.stroke();
        c.shadowBlur = 0;
        c.strokeStyle = LINE; c.lineWidth = Math.max(0.7, R * 0.016);
        if (sh === 'sectored') {
          c.beginPath();
          for (var k = 0; k < 6; k++) { c.moveTo(x, y); c.lineTo(x + Math.cos(k * SIX) * big, y + Math.sin(k * SIX) * big); }
          c.stroke();
          hexPath(c, x, y, big * (0.32 + rn.bars[0] * 0.2), 0); c.stroke();
          hexPath(c, x, y, big * 0.78, 0); c.stroke();
        } else {
          hexPath(c, x, y, big * 0.62, 0); c.stroke();
          c.fillStyle = 'rgba(255,255,255,0.5)'; hexPath(c, x, y, big * 0.12, 0); c.fill();
        }
      } else if (sh === 'needle') {
        var r = rn.r, nN = 4;
        for (var i = 0; i < nN; i++) {
          var a = -0.9 + i * 0.55 + r() * 0.3, L = R * (1.1 + r() * 0.6), ox = (r() - 0.5) * R * 0.7, oy = (r() - 0.5) * R * 0.7;
          c.save(); c.translate(x + ox, y + oy); c.rotate(a);
          c.fillStyle = ICE; c.fillRect(-L / 2, -R * 0.035, L, R * 0.07);
          c.strokeStyle = EDGE; c.lineWidth = Math.max(1, R * 0.018); c.strokeRect(-L / 2, -R * 0.035, L, R * 0.07);
          c.restore();
        }
      } else if (sh === 'column' || sh === 'capped') {
        var cw = sh === 'capped' ? R * 0.3 : R * 0.36, chh = sh === 'capped' ? R * 0.42 : R * 0.8, sq = 0.42;
        c.translate(x, y); c.rotate(sh === 'capped' ? 0.18 : -0.25);
        /* the side faces */
        c.fillStyle = ICE;
        c.beginPath();
        c.moveTo(-cw, -chh); c.lineTo(-cw, chh); c.lineTo(-cw * 0.5, chh + cw * 0.866 * sq); c.lineTo(cw * 0.5, chh + cw * 0.866 * sq);
        c.lineTo(cw, chh); c.lineTo(cw, -chh); c.closePath(); c.fill();
        c.strokeStyle = EDGE; c.lineWidth = Math.max(1, R * 0.025); c.stroke();
        c.strokeStyle = LINE; c.lineWidth = Math.max(0.7, R * 0.014);
        c.beginPath(); c.moveTo(-cw * 0.5, -chh + cw * 0.866 * sq); c.lineTo(-cw * 0.5, chh + cw * 0.866 * sq);
        c.moveTo(cw * 0.5, -chh + cw * 0.866 * sq); c.lineTo(cw * 0.5, chh + cw * 0.866 * sq); c.stroke();
        /* the top end, and its hollow */
        c.fillStyle = 'rgba(230,244,255,0.7)'; hexPath(c, 0, -chh, cw, 0, sq); c.fill();
        c.strokeStyle = EDGE; hexPath(c, 0, -chh, cw, 0, sq); c.stroke();
        if (sh === 'column') {
          c.fillStyle = 'rgba(40,60,110,0.45)'; hexPath(c, 0, -chh, cw * 0.62, 0, sq); c.fill();
          c.strokeStyle = LINE; c.beginPath(); c.moveTo(-cw * 0.62, -chh); c.lineTo(0, -chh + R * 0.3); c.lineTo(cw * 0.62, -chh); c.stroke();
          c.strokeStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.moveTo(-cw * 0.62, chh); c.lineTo(0, chh - R * 0.3); c.lineTo(cw * 0.62, chh); c.stroke();
        } else {
          /* a thin flat plate on each end */
          for (var e = -1; e <= 1; e += 2) {
            var py = e * chh;
            c.fillStyle = ICE; hexPath(c, 0, py, R * 0.95, 0, 0.3); c.fill();
            c.strokeStyle = EDGE; c.lineWidth = Math.max(1, R * 0.025); hexPath(c, 0, py, R * 0.95, 0, 0.3); c.stroke();
            c.strokeStyle = LINE; c.lineWidth = Math.max(0.7, R * 0.012); hexPath(c, 0, py, R * 0.6, 0, 0.3); c.stroke();
          }
        }
      } else if (sh === 'triangle') {
        var T = R * 0.95, cut = 0.24, pts = [];
        for (var q = 0; q < 3; q++) {
          var a0 = -Math.PI / 2 + q * TAU / 3, a1 = a0 + TAU / 3;
          var Ax = Math.cos(a0) * T, Ay = Math.sin(a0) * T, Bx = Math.cos(a1) * T, By = Math.sin(a1) * T;
          pts.push([Ax + (Bx - Ax) * cut, Ay + (By - Ay) * cut], [Ax + (Bx - Ax) * (1 - cut), Ay + (By - Ay) * (1 - cut)]);
        }
        c.translate(x, y);
        c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath();
        c.fillStyle = ICE; c.fill(); c.strokeStyle = EDGE; c.lineWidth = Math.max(1, R * 0.03); c.stroke();
        c.shadowBlur = 0;
        c.strokeStyle = LINE; c.lineWidth = Math.max(0.7, R * 0.015);
        c.beginPath(); pts.forEach(function (p, i) { var px = p[0] * 0.55, py = p[1] * 0.55; if (i) c.lineTo(px, py); else c.moveTo(px, py); }); c.closePath(); c.stroke();
        /* little arms sprouting from the cut corners */
        c.strokeStyle = EDGE; c.lineWidth = Math.max(1, R * 0.03);
        c.beginPath();
        for (q = 0; q < 3; q++) {
          var aa = -Math.PI / 2 + q * TAU / 3, cx0 = Math.cos(aa) * T * (1 - cut * 1.5), cy0 = Math.sin(aa) * T * (1 - cut * 1.5);
          c.moveTo(cx0, cy0); c.lineTo(Math.cos(aa) * T * 0.98, Math.sin(aa) * T * 0.98);
        }
        c.stroke();
      } else if (sh === 'twelve') {
        c.globalAlpha = 0.85;
        six(c, x + R * 0.03, y + R * 0.03, Math.PI / 6, function () { dendriteArm(c, R * 0.92, { branches: rn.branches.slice(0, 3) }, false); });
        c.globalAlpha = 1; c.strokeStyle = EDGE;
        six(c, x, y, 0, function () { dendriteArm(c, R, { branches: rn.branches.slice(0, 3) }, false); });
        c.fillStyle = ICE; hexPath(c, x, y, R * 0.14, 0); c.fill();
      } else if (sh === 'graupel') {
        var g = c.createRadialGradient(x - R * 0.2, y - R * 0.2, R * 0.1, x, y, R * 0.62);
        g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#c9d8ee');
        c.fillStyle = g; c.beginPath(); c.arc(x, y, R * 0.55, 0, TAU); c.fill();
        c.shadowBlur = 0;
        var rr = rn.r;
        c.fillStyle = 'rgba(255,255,255,0.92)';
        c.beginPath();
        for (var b = 0; b < 46; b++) {
          var ang = rr() * TAU, dist = R * (0.3 + rr() * 0.28), br2 = R * (0.06 + rr() * 0.07);
          var bx = x + Math.cos(ang) * dist, by = y + Math.sin(ang) * dist;
          c.moveTo(bx + br2, by); c.arc(bx, by, br2, 0, TAU);
        }
        c.fill();
        c.strokeStyle = 'rgba(150,170,210,0.35)'; c.lineWidth = Math.max(0.7, R * 0.012);
        c.beginPath(); c.arc(x, y, R * 0.6, 0, TAU); c.stroke();
      }
      c.restore();
    },

    /* a small round picture for her collection; a kind she has not found
       yet is a grey hexagon with a question mark */
    icon: function (cv, id, found, seed) {
      var c = cv.getContext('2d'), W = cv.width, H = cv.height;
      c.clearRect(0, 0, W, H);
      c.save();
      c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 1, 0, TAU); c.clip();
      c.fillStyle = found ? '#22305a' : '#d9dde6'; c.fillRect(0, 0, W, H);
      c.restore();
      if (found) this.draw(c, id, W / 2, H / 2, W * 0.4, seed);
      else {
        c.fillStyle = '#b7bfcd'; hexPath(c, W / 2, H / 2, W * 0.3, 0); c.fill();
        c.fillStyle = '#fff'; c.font = 'bold ' + Math.round(W * 0.32) + 'px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('?', W / 2, H / 2 + 1);
      }
    }
  };
})(window.GG = window.GG || {});
