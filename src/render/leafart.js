/* Guin's Garden - v1.34: pictures for the leaf detective.

   leaf(c, id, x, y, L, opt) paints one leaf (or a sprig of needles, or a
   spray of cedar scales), about L pixels from the end of its stalk to its
   tip, centred on x, y. opt: { rot, under, grey, seed }.
     under: the back of it, where the white stripes, the silvery skin, the
            fuzz and the cedar's little butterflies are.
     grey:  a plain grey shape, for one not found yet.
   seeds(c, id, x, y, s)   what lies under the tree, about s pixels across
   shape(c, id, x, y, w, h) the whole tree in a little landscape
   bark(id)                a crayon rubbing of the bark (a cached canvas)
   tips(id)                the lobe tips, for counting (leaf units)
   focus(id)               where the hand lens looks (leaf units)
   at(id, x, y, L, p)      a point in leaf units, on the canvas

   Every leaf is drawn from a recipe of numbers: how wide it is, where it is
   widest, how blunt its base and tip are, and what its teeth are like. The
   maples are drawn round from the top of the stalk, lobe by lobe. */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2, PI = Math.PI;

  /* ---------- the recipes ---------- */
  var S = {
    redAlder: { t: 'simple', W: 0.34, tw: 0.42, bp: 0.8, tp: 1.25, teeth: { n: 15, a: 0.026, k: 'double' }, pet: 0.2,
      col: '#5b9a46', dark: '#3d7330', veins: 9, rolled: true },
    apple: { t: 'simple', W: 0.3, tw: 0.42, bp: 1.0, tp: 1.35, teeth: { n: 26, a: 0.011, k: 'saw' }, pet: 0.26,
      col: '#5da64a', dark: '#3f7e32', veins: 7, fuzz: true },
    cherry: { t: 'simple', W: 0.27, tw: 0.46, bp: 1.0, tp: 2.0, teeth: { n: 34, a: 0.01, k: 'saw' }, pet: 0.24,
      col: '#4e9a4a', dark: '#346f33', veins: 9, glands: true },
    pacificWillow: { t: 'simple', W: 0.125, tw: 0.33, bp: 0.9, tp: 1.7, teeth: { n: 48, a: 0.005, k: 'saw' }, pet: 0.08,
      col: '#4a9140', dark: '#2f6a2c', veins: 13, gloss: true },
    arcticWillow: { t: 'simple', W: 0.38, tw: 0.5, bp: 0.75, tp: 0.85, teeth: null, pet: 0.12,
      col: '#729e5c', dark: '#4d7540', veins: 5, hairs: true },
    blackCottonwood: { t: 'simple', W: 0.44, tw: 0.2, bp: 0.42, tp: 1.75, teeth: { n: 19, a: 0.013, k: 'round' }, pet: 0.32,
      col: '#4c984f', dark: '#2f6c36', veins: 7, silver: true },
    garryOak: { t: 'oak', W: 0.4, tw: 0.6, bp: 1.15, tp: 0.55, lobes: 3.5, rin: 0.36, pet: 0.1,
      col: '#4a853a', dark: '#2f5f26', gloss: true },
    bigleafMaple: { t: 'palm', lobes: [[0, 1], [1.0, 0.92], [-1.0, 0.92], [1.98, 0.58], [-1.98, 0.58]], w: 0.62, q: 0.72,
      rc: 0.36, extra: 0.09, pet: 0.75, col: '#64a446', dark: '#41782d' },
    vineMaple: { t: 'palm', lobes: [[0, 1], [0.8, 0.99], [-0.8, 0.99], [1.6, 0.95], [-1.6, 0.95], [2.36, 0.86], [-2.36, 0.86]],
      w: 0.56, q: 0.55, rc: 0.8, extra: 0, fine: 0.014, pet: 0.5, col: '#73b04a', dark: '#4c8130', hairs: true },
    douglasFir: { t: 'sprig', col: '#2f6e45', lite: '#4e9364', pet: 0.1 },
    westernHemlock: { t: 'sprig', col: '#2d6a40', lite: '#4c8e5c', pet: 0.1 },
    westernRedcedar: { t: 'sprig', col: '#5a923c', lite: '#86b55a', pet: 0.1 },
    sitkaSpruce: { t: 'sprig', col: '#5c8e5e', lite: '#8ab48a', pet: 0.1 },
    subalpineFir: { t: 'sprig', col: '#4e7f7a', lite: '#8fb7b2', pet: 0.1 },
    blackSpruce: { t: 'sprig', col: '#3f6c66', lite: '#6f9a92', pet: 0.1 }
  };
  var GREY = '#b9b3a6', GREY2 = '#a39c8e';

  function rng(seed) { return GG.mulberry32(Math.floor(((seed || 0.5) % 1) * 1e6) + 11); }
  function frac(v) { return v - Math.floor(v); }

  /* ---------- simple leaves and the oak: a half-width along the midrib ---------- */
  function prof(R, t) {
    if (t <= 0 || t >= 1) return 0;
    if (t < R.tw) return Math.pow(Math.sin(PI / 2 * t / R.tw), R.bp);
    return Math.pow(Math.cos(PI / 2 * (t - R.tw) / (1 - R.tw)), R.tp);
  }
  function tooth(k, u) {
    if (k === 'round') return Math.pow(Math.sin(PI * u), 0.6);
    return u;   // a saw tooth, its point toward the tip
  }
  function halfW(R, t, side) {
    var f = prof(R, t), w = R.W * f;
    if (R.t === 'oak') {
      var ph = side > 0 ? 0 : 0.035;
      var s = Math.abs(Math.sin(PI * R.lobes * Math.max(0, t - ph) / (1 - ph)));
      w *= R.rin + (1 - R.rin) * Math.pow(s, 0.45);
      return w;
    }
    var T = R.teeth;
    if (T) {
      var fade = Math.min(1, f * 3.2) * Math.min(1, (1 - t) * 6);
      var sh = tooth(T.k, frac(T.n * t + (side > 0 ? 0 : 0.5)));
      if (T.k === 'double') sh = 0.62 * sh + 0.38 * tooth('saw', frac(T.n * 2 * t));
      w += T.a * (sh - 1) * fade;
    }
    return Math.max(0, w);
  }
  var _outl = {};
  function outline(id) {
    if (_outl[id]) return _outl[id];
    var R = S[id], pts = [], i, n, t;
    if (R.t === 'palm') {
      n = 360;
      for (i = 0; i <= n; i++) {
        var ph = -PI + 0.02 + (TAU - 0.04) * i / n, r = palmR(R, ph);
        pts.push([r * Math.sin(ph), -r * Math.cos(ph)]);
      }
    } else {
      n = R.teeth ? Math.max(120, R.teeth.n * 10) : (R.t === 'oak' ? 220 : 90);
      for (i = 0; i <= n; i++) { t = i / n; pts.push([halfW(R, t, 1), -t]); }
      for (i = n; i >= 0; i--) { t = i / n; pts.push([-halfW(R, t, -1), -t]); }
    }
    return (_outl[id] = pts);
  }

  /* ---------- maples: a radius all the way round from the top of the stalk ---------- */
  function palmR(R, ph) {
    var r = R.rc * (0.45 + 0.55 * Math.pow(Math.abs(Math.cos(ph / 2)), 0.7)), L = R.lobes;
    for (var i = 0; i < L.length; i++) {
      var d = (ph - L[i][0]) / R.w;
      if (d > -1 && d < 1) {
        var v = L[i][1] * Math.pow(1 - Math.abs(d), R.q);
        /* the bigleaf's few big blunt points, part way down each lobe */
        if (R.extra) v += R.extra * L[i][1] * Math.max(0, Math.sin(Math.abs(d) * PI * 2.2 - 0.6)) * (1 - Math.abs(d));
        if (v > r) r = v;
      }
    }
    if (R.fine) r -= R.fine * (1 - frac(ph * 84 / TAU)) * Math.min(1, (r - R.rc * 0.6) * 4);
    return r;
  }
  function palmTips(R) {
    return R.lobes.map(function (l) { return [l[1] * Math.sin(l[0]), -l[1] * Math.cos(l[0])]; });
  }

  /* ---------- the frame: leaf units onto the canvas ---------- */
  /* simple leaves run from (0,0) at the top of the stalk to (0,-1) at the
     tip, and the stalk hangs below to (0, pet). A maple is about 2 wide. */
  function frame(id) {
    var R = S[id];
    if (R.t === 'palm') return { top: -1.04, bot: R.pet, cx: 0 };
    if (R.t === 'sprig') return { top: -1.02, bot: 0.14, cx: 0 };
    return { top: -1.0, bot: R.pet, cx: 0 };
  }
  function place(c, id, x, y, L, rot) {
    var F = frame(id), sc = L / (F.bot - F.top);
    c.translate(x, y);
    if (rot) c.rotate(rot);
    c.scale(sc, sc);
    c.translate(-F.cx, -(F.top + F.bot) / 2);
    return sc;
  }

  function pathOf(c, pts) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
  }

  /* ---------- one broad leaf ---------- */
  function broad(c, id, R, o, sc) {
    var pts = outline(id), grey = o.grey, under = o.under;
    var lw = 1 / sc;
    /* the stalk */
    var pet = R.pet;
    c.lineCap = 'round';
    c.strokeStyle = grey ? GREY2 : (id === 'cherry' || id === 'vineMaple' ? '#8a5a3a' : '#7c8a3a');
    c.lineWidth = (R.t === 'palm' ? 0.045 : 0.03);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(0.02, pet * 0.5, -0.01, pet); c.stroke();
    if (R.glands && !grey) {
      c.fillStyle = '#c0392b';
      c.beginPath(); c.arc(-0.024, 0.045, 0.016, 0, TAU); c.arc(0.026, 0.06, 0.016, 0, TAU); c.fill();
    }
    /* the blade */
    pathOf(c, pts);
    if (grey) { c.fillStyle = GREY; c.fill(); return; }
    var base = under ? (R.silver ? '#dfe6da' : (R.fuzz ? '#cfe0c4' : shade(R.col, 0.38))) : R.col;
    var g = c.createLinearGradient(-0.5, -1, 0.5, 0.1);
    g.addColorStop(0, shade(base, 0.16)); g.addColorStop(1, shade(base, -0.12));
    c.fillStyle = g; c.fill();
    c.strokeStyle = under ? shade(base, -0.3) : R.dark; c.lineWidth = lw * 1.4; c.stroke();
    /* the veins */
    c.save();
    pathOf(c, pts); c.clip();
    c.strokeStyle = under ? 'rgba(120,140,100,0.55)' : 'rgba(225,245,190,0.55)';
    if (R.t === 'palm') {
      var tips = palmTips(R);
      c.lineWidth = 0.022;
      tips.forEach(function (p) {
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(p[0] * 0.5, p[1] * 0.45, p[0] * 0.96, p[1] * 0.96); c.stroke();
      });
      c.lineWidth = 0.01;
      tips.forEach(function (p) {
        for (var k = 1; k < 4; k++) {
          var f = k / 4.2, mx = p[0] * f, my = p[1] * f, a = Math.atan2(p[1], p[0]);
          [-1, 1].forEach(function (sd) {
            c.beginPath(); c.moveTo(mx, my);
            c.lineTo(mx + Math.cos(a + sd * 0.9) * 0.16, my + Math.sin(a + sd * 0.9) * 0.16); c.stroke();
          });
        }
      });
    } else {
      c.lineWidth = 0.02;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -0.98); c.stroke();
      c.lineWidth = 0.009;
      if (R.t === 'oak') {
        for (var k = 0; k < 3; k++) {
          var tk = (k + 0.5) / R.lobes;
          [-1, 1].forEach(function (sd) {
            var tt = tk + (sd < 0 ? 0.035 : 0);
            c.beginPath(); c.moveTo(0, -tt + 0.07); c.quadraticCurveTo(sd * halfW(R, tt, sd) * 0.4, -tt + 0.03, sd * halfW(R, tt, sd) * 0.9, -tt); c.stroke();
          });
        }
      } else {
        var nv = R.veins;
        for (var j = 1; j <= nv; j++) {
          var t0 = 0.04 + j * 0.84 / (nv + 1), t1 = Math.min(0.97, t0 + R.W * 0.55 + 0.03);
          if (halfW(R, t1, 1) < R.W * 0.12) continue;
          [-1, 1].forEach(function (sd) {
            var hx = halfW(R, t1, sd) * 0.9;
            c.beginPath(); c.moveTo(0, -t0); c.quadraticCurveTo(sd * hx * 0.55, -t0 - (t1 - t0) * 0.35, sd * hx, -t1); c.stroke();
          });
        }
      }
    }
    /* a shine on the glossy ones */
    if (R.gloss && !under) {
      c.fillStyle = 'rgba(255,255,255,0.16)';
      c.beginPath(); c.ellipse(-R.W * 0.3, -0.45, R.W * 0.22, 0.28, 0.2, 0, TAU); c.fill();
    }
    /* fuzz underneath, and silky hairs */
    if ((under && (R.fuzz || R.hairs)) || (R.hairs && id === 'arcticWillow')) {
      var rr = rng(0.37);
      c.strokeStyle = under ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.45)'; c.lineWidth = 0.006;
      for (var h = 0; h < 160; h++) {
        var hx2 = (rr() - 0.5) * 2.2, hy2 = -rr() * 1.05;
        c.beginPath(); c.moveTo(hx2, hy2); c.lineTo(hx2 + 0.02, hy2 - 0.025); c.stroke();
      }
    }
    c.restore();
    /* the alder's edge, rolled under: a dark rim just inside the edge */
    if (R.rolled) {
      c.save();
      pathOf(c, pts); c.clip();
      c.strokeStyle = 'rgba(40,70,25,0.55)'; c.lineWidth = 0.03;
      pathOf(c, pts); c.stroke();
      c.restore();
    }
  }

  function shade(hex, k) {
    var r, g, b, m = /^rgb\((\d+),(\d+),(\d+)\)/.exec(hex);
    if (m) { r = +m[1]; g = +m[2]; b = +m[3]; }
    else { var n = parseInt(hex.slice(1), 16); r = n >> 16; g = (n >> 8) & 255; b = n & 255; }
    if (k >= 0) { r += (255 - r) * k; g += (255 - g) * k; b += (255 - b) * k; }
    else { r *= 1 + k; g *= 1 + k; b *= 1 + k; }
    return 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
  }

  /* ---------- sprigs of needles and scales ---------- */
  function twigAt(s) {
    /* a gentle curve from the base (0, 0.12) to the tip (0, -1) */
    var u = 1 - s, x = 2 * u * s * 0.07, y = u * u * 0.12 + 2 * u * s * -0.45 + s * s * -1;
    var dx = 2 * (1 - 2 * s) * 0.07, dy = 2 * u * (-0.45 - 0.12) + 2 * s * (-1 + 0.45);
    return { x: x, y: y, a: Math.atan2(dy, dx) };
  }
  function needle(c, x, y, a, len, wid, col, blunt, bend) {
    var ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
    var nx = -Math.sin(a) * wid / 2, ny = Math.cos(a) * wid / 2;
    var bx = bend ? Math.cos(a + bend) * len * 0.5 : Math.cos(a) * len * 0.5;
    var by = bend ? Math.sin(a + bend) * len * 0.5 : Math.sin(a) * len * 0.5;
    if (bend) { ex = x + Math.cos(a + bend * 1.8) * len; ey = y + Math.sin(a + bend * 1.8) * len; }
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(x + nx * 0.6, y + ny * 0.6);
    c.quadraticCurveTo(x + bx + nx, y + by + ny, blunt ? ex + nx * 0.5 : ex, blunt ? ey + ny * 0.5 : ey);
    if (blunt) c.quadraticCurveTo(ex + Math.cos(a) * wid * 0.4, ey + Math.sin(a) * wid * 0.4, ex - nx * 0.5, ey - ny * 0.5);
    c.quadraticCurveTo(x + bx - nx, y + by - ny, x - nx * 0.6, y - ny * 0.6);
    c.closePath(); c.fill();
  }
  function stem(c, from, to, col, w) {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.beginPath();
    for (var i = 0; i <= 20; i++) {
      var p = twigAt(from + (to - from) * i / 20);
      if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y);
    }
    c.stroke();
  }
  function sprig(c, id, R, o) {
    var grey = o.grey, under = o.under, rr = rng(o.seed || 0.41), i, p, s, k, sd;
    var col = grey ? GREY : R.col, lite = grey ? GREY : R.lite, brown = grey ? GREY2 : '#7a5232';
    if (id === 'westernRedcedar') { cedar(c, R, o); return; }
    if (id === 'westernHemlock') { hemlock(c, R, o); return; }
    stem(c, 0, 1, brown, 0.028);
    if (id === 'douglasFir') {
      for (s = 0.06; s < 0.95; s += 0.026) {
        p = twigAt(s);
        for (sd = -1; sd <= 1; sd += 2) {
          var aa = p.a + sd * (1.15 + (rr() - 0.5) * 0.35);
          needle(c, p.x, p.y, aa, 0.19 * (1 - 0.2 * s), 0.028, rr() < 0.5 ? col : lite, false, sd * -0.08);
        }
        if (rr() < 0.6) needle(c, p.x, p.y, p.a + (rr() - 0.5) * 0.9, 0.075, 0.022, lite, false, 0);
      }
      /* the pointed red-brown buds on the tip, the best clue on the twig */
      p = twigAt(1);
      c.fillStyle = grey ? GREY2 : '#a04a2a';
      c.beginPath(); c.ellipse(p.x, p.y - 0.035, 0.022, 0.05, 0, 0, TAU); c.fill();
      if (!grey) { c.fillStyle = 'rgba(255,220,190,0.6)'; c.beginPath(); c.ellipse(p.x - 0.006, p.y - 0.045, 0.006, 0.02, 0, 0, TAU); c.fill(); }
      c.fillStyle = grey ? GREY2 : '#a04a2a';
      [0.55, 0.78].forEach(function (q, j) {
        var b = twigAt(q), a2 = b.a + (j ? 0.7 : -0.7);
        c.beginPath(); c.ellipse(b.x + Math.cos(a2) * 0.03, b.y + Math.sin(a2) * 0.03, 0.013, 0.03, a2 + PI / 2, 0, TAU); c.fill();
      });
    } else if (id === 'sitkaSpruce') {
      /* bare twig at the bottom, showing the little woody pegs */
      for (s = 0.0; s < 0.14; s += 0.022) {
        p = twigAt(s);
        c.fillStyle = grey ? GREY2 : '#9a6a42';
        c.beginPath(); c.ellipse(p.x + 0.018, p.y, 0.012, 0.008, 0, 0, TAU); c.ellipse(p.x - 0.018, p.y - 0.01, 0.012, 0.008, 0, 0, TAU); c.fill();
      }
      for (s = 0.15; s < 0.97; s += 0.022) {
        p = twigAt(s);
        for (sd = -1; sd <= 1; sd += 2) needle(c, p.x, p.y, p.a + sd * (0.72 + rr() * 0.3), 0.17, 0.024, rr() < 0.5 ? col : lite, false, 0);
        if (rr() < 0.7) needle(c, p.x, p.y, p.a + (rr() - 0.5) * 0.8, 0.07, 0.018, lite, false, 0);
      }
    } else if (id === 'subalpineFir') {
      for (s = 0.05; s < 0.95; s += 0.034) {
        p = twigAt(s);
        for (sd = -1; sd <= 1; sd += 2) {
          /* they start out sideways and all sweep up */
          needle(c, p.x, p.y, p.a + sd * 1.35, 0.17, 0.024, rr() < 0.5 ? col : lite, true, -sd * 0.3);
        }
        if (rr() < 0.4) needle(c, p.x, p.y, p.a + (rr() - 0.5) * 0.4, 0.09, 0.022, lite, true, 0);
      }
      if (!grey && under) {
        c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 0.006;
        for (s = 0.05; s < 0.95; s += 0.044) {
          p = twigAt(s);
          for (sd = -1; sd <= 1; sd += 2) {
            var a3 = p.a + sd * 1.3;
            c.beginPath(); c.moveTo(p.x + Math.cos(a3) * 0.03, p.y + Math.sin(a3) * 0.03); c.lineTo(p.x + Math.cos(a3 - sd * 0.5) * 0.12, p.y + Math.sin(a3 - sd * 0.5) * 0.12); c.stroke();
          }
        }
      }
    } else if (id === 'blackSpruce') {
      for (s = 0.04; s < 0.97; s += 0.014) {
        p = twigAt(s);
        for (k = 0; k < 2; k++) {
          sd = k ? 1 : -1;
          needle(c, p.x, p.y, p.a + sd * (0.5 + rr() * 0.9), 0.085, 0.024, rr() < 0.5 ? col : lite, false, 0);
        }
      }
    }
  }
  /* hemlock: a flat, feathery spray, needles long and short mixed */
  function hemlock(c, R, o) {
    var grey = o.grey, under = o.under, rr = rng(0.53);
    var col = grey ? GREY : R.col, lite = grey ? GREY : R.lite, brown = grey ? GREY2 : '#7a5232';
    var axes = [[0, 0.12, 0, -1, 0]];
    [[0.3, 1], [0.48, -1], [0.64, 1], [0.78, -1]].forEach(function (b) {
      var p = twigAt(b[0]), a = p.a + b[1] * 0.85, len = 0.42 * (1 - b[0] * 0.6);
      axes.push([p.x, p.y, p.x + Math.cos(a) * len, p.y + Math.sin(a) * len, 1]);
    });
    axes.forEach(function (ax) {
      c.strokeStyle = brown; c.lineWidth = ax[4] ? 0.014 : 0.022; c.lineCap = 'round';
      c.beginPath(); c.moveTo(ax[0], ax[1]); c.lineTo(ax[2], ax[3]); c.stroke();
    });
    axes.forEach(function (ax) {
      var dx = ax[2] - ax[0], dy = ax[3] - ax[1], len = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
      for (var s = 0.04; s < 0.98; s += 0.022 / len) {
        var x = ax[0] + dx * s, y = ax[1] + dy * s;
        for (var sd = -1; sd <= 1; sd += 2) {
          var nl = 0.035 + rr() * 0.045;   // long and short ones mixed
          var na = a + sd * (1.35 + (rr() - 0.5) * 0.2);
          needle(c, x, y, na, nl, 0.02, rr() < 0.5 ? col : lite, true, 0);
          if (under && !grey) {
            c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 0.0045;
            for (var w = -1; w <= 1; w += 2) {
              var ox = -Math.sin(na) * 0.0045 * w, oy = Math.cos(na) * 0.0045 * w;
              c.beginPath(); c.moveTo(x + Math.cos(na) * 0.008 + ox, y + Math.sin(na) * 0.008 + oy);
              c.lineTo(x + Math.cos(na) * (nl - 0.006) + ox, y + Math.sin(na) * (nl - 0.006) + oy); c.stroke();
            }
          }
        }
      }
    });
  }
  /* cedar: flat lacy sprays of tiny scales, with white butterflies behind */
  function cedar(c, R, o) {
    var grey = o.grey, under = o.under;
    var col = grey ? GREY : (under ? '#6f9a52' : R.col), lite = grey ? GREY : R.lite;
    function strip(x0, y0, x1, y1, w) {
      var dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
      var n = Math.max(2, Math.round(len / (w * 1.1))), i;
      c.save();
      c.translate(x0, y0); c.rotate(a);
      /* a flat ribbon of scales, narrowing toward its end */
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(0, -w * 0.5);
      for (i = 1; i <= n; i++) {
        var sx = i * len / n, ww = w * 0.5 * (1 - 0.35 * i / n);
        c.quadraticCurveTo(sx - len / n * 0.5, -ww * 1.25, sx, -ww * 0.85);
      }
      c.quadraticCurveTo(len + w * 0.35, 0, len, w * 0.3);
      for (i = n; i >= 1; i--) {
        var sx2 = i * len / n, ww2 = w * 0.5 * (1 - 0.35 * i / n);
        c.quadraticCurveTo(sx2 - len / n * 0.5, ww2 * 1.25, sx2 - len / n, ww2 * 0.95);
      }
      c.closePath(); c.fill();
      /* the overlapping scales, as little chevrons */
      c.strokeStyle = lite; c.lineWidth = w * 0.11; c.lineCap = 'round';
      for (i = 0; i < n; i++) {
        var cx = (i + 0.7) * len / n, cw = w * 0.32 * (1 - 0.35 * i / n);
        c.beginPath(); c.moveTo(cx - len / n * 0.45, -cw); c.lineTo(cx, 0); c.lineTo(cx - len / n * 0.45, cw); c.stroke();
        if (under && !grey) {
          /* the white butterfly (or bow tie) at each joint */
          c.fillStyle = 'rgba(255,255,255,0.92)';
          var bx = (i + 0.35) * len / n, bw = cw * 0.9, bl = len / n * 0.28;
          c.beginPath(); c.moveTo(bx, 0); c.lineTo(bx - bl, -bw); c.lineTo(bx - bl * 0.6, 0); c.lineTo(bx - bl, bw); c.closePath(); c.fill();
          c.beginPath(); c.moveTo(bx, 0); c.lineTo(bx + bl, -bw); c.lineTo(bx + bl * 0.6, 0); c.lineTo(bx + bl, bw); c.closePath(); c.fill();
        }
      }
      c.restore();
    }
    function frond(x, y, a, len, w, depth, side) {
      var ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
      if (depth > 0) {
        var n = depth > 1 ? 7 : 4;
        for (var i = 1; i <= n; i++) {
          var f = i / (n + 0.6), sd = (i % 2 ? 1 : -1) * (side || 1);
          var bx = x + (ex - x) * f, by = y + (ey - y) * f;
          frond(bx, by, a + sd * 0.7, len * (depth > 1 ? 0.5 : 0.42) * (1 - f * 0.45), w * 0.8, depth - 1, 1);
        }
      }
      strip(x, y, ex, ey, w);
    }
    c.strokeStyle = grey ? GREY2 : '#8a5a32'; c.lineWidth = 0.03; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0.14); c.lineTo(0, 0.0); c.stroke();
    frond(0, 0.02, -PI / 2 + 0.04, 1.0, 0.085, 2);
  }

  /* ---------- the public drawing ---------- */
  function leaf(c, id, x, y, L, o) {
    var R = S[id];
    if (!R) return;
    o = o || {};
    c.save();
    var sc = place(c, id, x, y, L, o.rot || 0);
    c.lineJoin = 'round';
    if (o.shadow && !o.grey && R.t !== 'sprig') {
      c.save();
      c.translate(0.03, 0.05);
      c.globalAlpha = 0.18;
      leafShadow(c, id, R);
      c.restore();
    }
    if (R.t === 'sprig') sprig(c, id, R, o);
    else broad(c, id, R, o, sc);
    c.restore();
  }
  function leafShadow(c, id, R) {
    c.fillStyle = '#000';
    if (R.t === 'sprig') { c.beginPath(); c.ellipse(0, -0.45, 0.18, 0.55, 0, 0, TAU); c.fill(); return; }
    pathOf(c, outline(id)); c.fill();
  }
  function at(id, x, y, L, p) {
    var F = frame(id), sc = L / (F.bot - F.top);
    return [x + (p[0] - F.cx) * sc, y + (p[1] - (F.top + F.bot) / 2) * sc];
  }
  function tips(id) {
    var R = S[id];
    if (!R) return [];
    if (R.t === 'palm') return palmTips(R);
    if (R.t === 'oak') {
      var out = [];
      for (var k = 0; k < 3; k++) {
        var t = (k + 0.5) / R.lobes;
        out.push([halfW(R, t, 1) * 0.92, -t]);
        out.push([-halfW(R, t + 0.035, -1) * 0.92, -t - 0.035]);
      }
      out.push([0, -0.95]);
      return out;
    }
    return [];
  }
  /* where the lens looks, and whether it looks at the back */
  var FOCUS = {
    bigleafMaple: [[0.62, -0.5], false], vineMaple: [[0.5, -0.62], true], garryOak: [[0.2, -0.45], false],
    redAlder: [[0.3, -0.48], false], blackCottonwood: [[0.3, -0.28], true], pacificWillow: [[0.1, -0.35], false],
    arcticWillow: [[0.25, -0.5], false], apple: [[0.24, -0.45], true], cherry: [[0, 0.04], false],
    douglasFir: [[0.02, -0.97], false], westernHemlock: [[0.05, -0.55], true], westernRedcedar: [[0.05, -0.55], true],
    sitkaSpruce: [[0.03, -0.1], false], subalpineFir: [[0.04, -0.55], false], blackSpruce: [[0.03, -0.55], false]
  };
  function focus(id) { var f = FOCUS[id] || [[0, -0.5], false]; return { p: f[0], under: f[1] }; }

  /* ---------- seeds, cones and fruit ---------- */
  function cone(c, x, y, len, wid, a, body, rim, kind) {
    c.save();
    c.translate(x, y); c.rotate(a);
    /* rows of scales, from the stalk end (bottom) to the tip */
    var rows = kind === 'tiny' ? 5 : (kind === 'paper' ? 7 : 8);
    c.fillStyle = body;
    c.beginPath(); c.ellipse(0, 0, wid / 2, len / 2, 0, 0, TAU); c.fill();
    for (var i = rows - 1; i >= 0; i--) {
      var t = (i + 0.5) / rows, yy = len / 2 - t * len, ww = wid / 2 * Math.sin(PI * Math.min(0.98, 0.12 + t * 0.86));
      for (var j = -1; j <= 1; j++) {
        var sx = j * ww * 0.55 + (i % 2 ? ww * 0.25 : 0);
        if (Math.abs(sx) > ww * 0.9) continue;
        c.fillStyle = j === 1 ? shade(body, -0.25) : body;
        c.beginPath();
        if (kind === 'paper') c.ellipse(sx, yy, ww * 0.48, len / rows * 0.75, 0, 0, TAU);
        else c.ellipse(sx, yy, ww * 0.42, len / rows * 0.62, 0, 0, TAU);
        c.fill();
        c.strokeStyle = rim; c.lineWidth = Math.max(0.8, wid * 0.03);
        c.beginPath(); c.ellipse(sx, yy, ww * 0.42, len / rows * 0.62, 0, 0.15 * PI, 0.85 * PI); c.stroke();
      }
    }
    c.restore();
  }
  function samara(c, x, y, a, len, col, hairy) {
    c.save();
    c.translate(x, y); c.rotate(a);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(len * 0.15, -len * 0.28, len * 0.6, -len * 0.3);
    c.quadraticCurveTo(len * 1.02, -len * 0.26, len, -len * 0.06);
    c.quadraticCurveTo(len * 0.6, len * 0.05, len * 0.2, len * 0.08);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(90,60,30,0.35)'; c.lineWidth = Math.max(0.6, len * 0.012);
    for (var i = 1; i < 6; i++) {
      c.beginPath(); c.moveTo(len * 0.18, 0); c.quadraticCurveTo(len * 0.5, -len * 0.06 * i, len * (0.6 + i * 0.07), -len * (0.03 + i * 0.045)); c.stroke();
    }
    /* the seed end */
    c.fillStyle = shade(col, -0.25);
    c.beginPath(); c.ellipse(len * 0.1, -len * 0.02, len * 0.15, len * 0.11, 0, 0, TAU); c.fill();
    if (hairy) {
      c.strokeStyle = 'rgba(250,240,210,0.9)'; c.lineWidth = Math.max(0.6, len * 0.01);
      for (var h = 0; h < 14; h++) {
        var ha = h / 14 * TAU;
        c.beginPath(); c.moveTo(len * 0.1 + Math.cos(ha) * len * 0.1, -len * 0.02 + Math.sin(ha) * len * 0.08);
        c.lineTo(len * 0.1 + Math.cos(ha) * len * 0.18, -len * 0.02 + Math.sin(ha) * len * 0.14); c.stroke();
      }
    }
    c.restore();
  }
  function acorn(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#b07a3c';
    c.beginPath(); c.ellipse(0, s * 0.18, s * 0.3, s * 0.42, 0, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,230,180,0.4)';
    c.beginPath(); c.ellipse(-s * 0.1, s * 0.12, s * 0.07, s * 0.22, 0, 0, TAU); c.fill();
    c.fillStyle = '#7a5a34';
    c.beginPath(); c.ellipse(0, -s * 0.1, s * 0.36, s * 0.2, 0, PI, TAU); c.lineTo(s * 0.36, -s * 0.06); c.lineTo(-s * 0.36, -s * 0.06); c.fill();
    c.strokeStyle = '#5a3f22'; c.lineWidth = Math.max(0.6, s * 0.03);
    for (var i = -2; i <= 2; i++) { c.beginPath(); c.arc(i * s * 0.13, -s * 0.12, s * 0.06, 0, PI); c.stroke(); }
    c.strokeStyle = '#5a3f22'; c.lineWidth = s * 0.05;
    c.beginPath(); c.moveTo(0, -s * 0.28); c.lineTo(s * 0.04, -s * 0.38); c.stroke();
    c.restore();
  }
  function catkin(c, x, y, a, len, col, droop) {
    c.save(); c.translate(x, y); c.rotate(a);
    for (var i = 0; i < 9; i++) {
      var t = i / 8, yy = -t * len, xx = droop ? Math.sin(t * 1.4) * len * 0.14 : 0;
      c.fillStyle = i % 2 ? col : shade(col, 0.2);
      c.beginPath(); c.ellipse(xx, yy, len * 0.13 * (1 - t * 0.3), len * 0.09, 0, 0, TAU); c.fill();
    }
    c.restore();
  }
  function blossom(c, x, y, r, col, notch) {
    for (var i = 0; i < 5; i++) {
      var a = i / 5 * TAU - PI / 2;
      c.save(); c.translate(x, y); c.rotate(a);
      c.fillStyle = col;
      c.beginPath(); c.moveTo(0, 0);
      c.quadraticCurveTo(r * 0.9, -r * 0.55, r * (notch ? 0.95 : 1.05), notch ? -r * 0.12 : 0);
      if (notch) c.lineTo(r * 0.8, 0);
      c.quadraticCurveTo(r * 0.9, r * 0.55, 0, 0); c.fill();
      c.restore();
    }
    c.fillStyle = '#f2c94c';
    c.beginPath(); c.arc(x, y, r * 0.2, 0, TAU); c.fill();
  }
  function seeds(c, id, x, y, s) {
    var u = s / 100, rr = rng(0.6), i;
    c.save();
    c.translate(x, y); c.scale(u, u);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (id === 'bigleafMaple') {
      [[-22, 10, -0.2], [20, -8, 0.5]].forEach(function (q) {
        c.save(); c.translate(q[0], q[1]); c.rotate(q[2]);
        samara(c, 0, 0, -PI / 2 - 0.55, 46, '#cdb56a', true);
        samara(c, 0, 0, -PI / 2 + 0.55, 46, '#c4ab5e', true);
        c.restore();
      });
    } else if (id === 'vineMaple') {
      [[-6, -6, 0.15], [8, 24, -0.2]].forEach(function (q) {
        c.save(); c.translate(q[0], q[1]); c.rotate(q[2]);
        samara(c, 0, 0, 0.05, 36, '#d9493a', false);
        samara(c, 0, 0, PI - 0.05, 36, '#c63c30', false);
        c.strokeStyle = '#7a4a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(2, 16); c.stroke();
        c.restore();
      });
    } else if (id === 'garryOak') {
      acorn(c, -22, 4, 36, -0.3); acorn(c, 16, 10, 40, 0.25); acorn(c, 2, -24, 30, 0.1);
    } else if (id === 'redAlder') {
      c.strokeStyle = '#6b4a2a'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(-30, 34); c.quadraticCurveTo(-6, 6, 6, -30); c.stroke();
      [[0, -24, 0.1], [-14, -6, -0.5], [10, -4, 0.6], [-6, 14, -0.2]].forEach(function (q) {
        c.beginPath(); c.moveTo(-6, 8); c.lineTo(q[0], q[1]); c.stroke();
        cone(c, q[0], q[1], 20, 13, q[2], '#7a4e2c', '#4a2e18', 'tiny');
      });
      catkin(c, 18, 26, 2.9, 40, '#9a7a3a', true);
    } else if (id === 'blackCottonwood') {
      for (i = 0; i < 6; i++) {
        var fx = (rr() - 0.5) * 80, fy = (rr() - 0.5) * 60, fr = 10 + rr() * 9;
        c.fillStyle = 'rgba(255,255,255,0.95)';
        for (var k = 0; k < 7; k++) { c.beginPath(); c.arc(fx + (rr() - 0.5) * fr, fy + (rr() - 0.5) * fr * 0.7, fr * 0.6, 0, TAU); c.fill(); }
        c.strokeStyle = 'rgba(200,200,200,0.9)'; c.lineWidth = 0.8;
        c.beginPath(); c.arc(fx, fy, fr, 0, TAU); c.stroke();
        c.fillStyle = '#6b5a3a'; c.beginPath(); c.ellipse(fx, fy, 2.2, 1.4, 0.4, 0, TAU); c.fill();
      }
    } else if (id === 'pacificWillow') {
      c.strokeStyle = '#c6a43a'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(-36, -30); c.quadraticCurveTo(0, -38, 36, -26); c.stroke();
      catkin(c, -18, -34, PI, 34, '#d8c45a', true);
      catkin(c, 14, -32, PI - 0.15, 40, '#b8b04a', true);
      for (i = 0; i < 4; i++) {
        var px = -30 + i * 20, py = 26 + (rr() - 0.5) * 14;
        c.fillStyle = 'rgba(255,255,255,0.9)';
        c.beginPath(); c.arc(px, py, 7, 0, TAU); c.arc(px + 5, py - 3, 6, 0, TAU); c.fill();
      }
    } else if (id === 'arcticWillow') {
      c.strokeStyle = '#7a5a3a'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-44, 30); c.quadraticCurveTo(0, 22, 44, 28); c.stroke();
      [-26, 0, 24].forEach(function (xx, j) {
        catkin(c, xx, 26, 0, 34 + j * 4, j === 1 ? '#c9566a' : '#b0485c', false);
        c.fillStyle = 'rgba(255,255,255,0.55)';
        c.beginPath(); c.ellipse(xx, 26 - 18, 6, 16, 0, 0, TAU); c.fill();
      });
    } else if (id === 'apple') {
      [[-20, 14, 30], [20, 18, 26]].forEach(function (q) {
        var g = c.createRadialGradient(q[0] - q[2] * 0.3, q[1] - q[2] * 0.3, 2, q[0], q[1], q[2]);
        g.addColorStop(0, '#ff7a6a'); g.addColorStop(1, '#b8281e');
        c.fillStyle = g;
        c.beginPath(); c.arc(q[0] - q[2] * 0.35, q[1], q[2] * 0.72, 0, TAU); c.arc(q[0] + q[2] * 0.35, q[1], q[2] * 0.72, 0, TAU); c.fill();
        c.strokeStyle = '#5a3a1a'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(q[0], q[1] - q[2] * 0.55); c.lineTo(q[0] + 3, q[1] - q[2] * 0.95); c.stroke();
      });
      blossom(c, 4, -30, 16, '#fbe3ea', false);
    } else if (id === 'cherry') {
      for (i = 0; i < 12; i++) {
        c.save(); c.translate((rr() - 0.5) * 90, (rr() - 0.5) * 70); c.rotate(rr() * TAU);
        c.fillStyle = rr() < 0.5 ? '#f7c6d6' : '#fbdbe6';
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(7, -6, 12, -1); c.lineTo(9, 1); c.lineTo(12, 3); c.quadraticCurveTo(6, 7, 0, 0); c.fill();
        c.restore();
      }
      blossom(c, 0, 0, 20, '#f6bfd1', true);
    } else if (id === 'douglasFir') {
      [[-18, 4, -0.35, 74], [22, 10, 0.3, 64]].forEach(function (q) {
        cone(c, q[0], q[1], q[3], q[3] * 0.42, q[2], '#9a6a3c', '#5a3a1e');
        /* the mouse tails: three-pointed bracts poking out of the scales */
        c.save(); c.translate(q[0], q[1]); c.rotate(q[2]);
        c.fillStyle = '#e0cf9a'; c.strokeStyle = '#8a7444'; c.lineWidth = 0.8;
        for (var b = 0; b < 7; b++) {
          var by = q[3] * 0.38 - b * q[3] * 0.11, bx = (b % 2 ? 1 : -1) * q[3] * 0.08;
          c.beginPath();
          c.moveTo(bx - 3, by); c.lineTo(bx - 5, by - 6); c.lineTo(bx - 1.6, by - 3.5);
          c.lineTo(bx, by - 10); c.lineTo(bx + 1.6, by - 3.5); c.lineTo(bx + 5, by - 6); c.lineTo(bx + 3, by);
          c.closePath(); c.fill(); c.stroke();
        }
        c.restore();
      });
    } else if (id === 'westernHemlock') {
      [[-24, 8, 0.3], [0, -6, -0.2], [22, 12, 0.6], [6, 24, -0.4]].forEach(function (q) {
        cone(c, q[0], q[1], 24, 15, q[2], '#9a7a50', '#5e4628', 'tiny');
      });
      c.fillStyle = 'rgba(58,44,24,0.6)'; c.font = '800 9px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText('only 2 cm!', 0, 44);
    } else if (id === 'westernRedcedar') {
      c.save(); c.translate(-6, 36); c.scale(60, 60); c.rotate(0.2);
      cedar(c, S.westernRedcedar, {});
      c.restore();
      [[-8, -30], [8, -18], [-20, -8]].forEach(function (q) {
        c.fillStyle = '#9a6a3a';
        for (var k = 0; k < 6; k++) {
          var a = k / 6 * TAU;
          c.beginPath(); c.ellipse(q[0] + Math.cos(a) * 3, q[1] + Math.sin(a) * 4, 3.2, 4.4, a, 0, TAU); c.fill();
        }
        c.fillStyle = '#c4945a'; c.beginPath(); c.arc(q[0], q[1], 2.4, 0, TAU); c.fill();
      });
    } else if (id === 'sitkaSpruce') {
      cone(c, -16, 2, 70, 34, -0.25, '#c49a62', '#7a5a34', 'paper');
      cone(c, 22, 8, 56, 28, 0.3, '#b48a54', '#6a4a28', 'paper');
    } else if (id === 'subalpineFir') {
      c.strokeStyle = '#6a4a2a'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(-46, 30); c.lineTo(46, 22); c.stroke();
      cone(c, -14, 0, 50, 22, 0, '#6a3f86', '#3e2052');
      c.fillStyle = '#5a3a2a';
      c.fillRect(18, -16, 3, 40);
      c.fillStyle = 'rgba(58,44,24,0.6)'; c.font = '800 9px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText('cone', -14, -32); c.fillText('spike', 20, -22);
    } else if (id === 'blackSpruce') {
      c.strokeStyle = '#6b4a2a'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-40, 30); c.quadraticCurveTo(0, 6, 34, -28); c.stroke();
      [[-12, 2, -0.8], [2, -10, -0.6], [14, -20, -0.5], [-2, 10, 0.6], [12, -4, 0.7]].forEach(function (q) {
        cone(c, q[0], q[1], 22, 15, q[2], '#6a4a52', '#3e2830', 'tiny');
      });
    }
    c.restore();
  }

  /* ---------- the whole tree ---------- */
  function kid(c, x, y, h) {
    c.save();
    c.fillStyle = '#e36d8e';
    GG.roundRect(c, x - h * 0.16, y - h * 0.62, h * 0.32, h * 0.38, h * 0.08); c.fill();
    c.fillStyle = '#4a5a8a';
    c.fillRect(x - h * 0.13, y - h * 0.26, h * 0.1, h * 0.26); c.fillRect(x + h * 0.03, y - h * 0.26, h * 0.1, h * 0.26);
    c.fillStyle = '#f2c3a4';
    c.beginPath(); c.arc(x, y - h * 0.8, h * 0.17, 0, TAU); c.fill();
    c.fillStyle = '#6b3f22';
    c.beginPath(); c.arc(x, y - h * 0.84, h * 0.18, PI, TAU); c.fill();
    c.restore();
  }
  function blobs(c, x, y, rx, ry, n, col, seed) {
    var rr = rng(seed);
    for (var i = 0; i < n; i++) {
      var a = rr() * TAU, d = Math.sqrt(rr());
      c.fillStyle = i % 3 ? col : shade(col, 0.12);
      c.beginPath(); c.arc(x + Math.cos(a) * rx * d * 0.8, y + Math.sin(a) * ry * d * 0.8, Math.min(rx, ry) * (0.28 + rr() * 0.22), 0, TAU); c.fill();
    }
  }
  function trunk(c, x, y, h, w, col) {
    c.fillStyle = col;
    c.beginPath(); c.moveTo(x - w, y); c.lineTo(x - w * 0.55, y - h); c.lineTo(x + w * 0.55, y - h); c.lineTo(x + w, y); c.closePath(); c.fill();
  }
  function conifer(c, x, y, H, W, o) {
    var tiers = o.tiers || 9, col = o.col, i;
    if (o.flare) { c.fillStyle = o.bark; c.beginPath(); c.moveTo(x - W * 0.16, y); c.quadraticCurveTo(x - W * 0.05, y - H * 0.05, x - W * 0.05, y - H * 0.2); c.lineTo(x + W * 0.05, y - H * 0.2); c.quadraticCurveTo(x + W * 0.05, y - H * 0.05, x + W * 0.16, y); c.fill(); }
    trunk(c, x, y, H * 0.98, W * 0.05, o.bark);
    var b0 = o.bare || 0.04;
    for (i = 0; i < tiers; i++) {
      var t = i / tiers, yb = y - H * (b0 + (1 - b0) * t), yt = y - H * (b0 + (1 - b0) * (t + 1.6 / tiers));
      var w = W * (o.spire ? 0.3 : 0.5) * (1 - t) * (o.wide || 1) + W * 0.04;
      if (o.club && t > 0.82) w = W * 0.2;
      c.fillStyle = i % 2 ? col : shade(col, 0.1);
      c.beginPath();
      if (o.droopy) {
        c.moveTo(x, yt);
        c.quadraticCurveTo(x - w * 0.5, yt + (yb - yt) * 0.3, x - w, yb + (yb - yt) * 0.25);
        c.quadraticCurveTo(x - w * 0.9, yb - (yb - yt) * 0.15, x - w * 0.75, yb);
        c.lineTo(x + w * 0.75, yb);
        c.quadraticCurveTo(x + w * 0.9, yb - (yb - yt) * 0.15, x + w, yb + (yb - yt) * 0.25);
        c.quadraticCurveTo(x + w * 0.5, yt + (yb - yt) * 0.3, x, yt);
      } else {
        c.moveTo(x, yt); c.lineTo(x - w, yb); c.lineTo(x + w, yb);
      }
      c.closePath(); c.fill();
    }
    if (o.nod) {
      /* the drooping top */
      c.strokeStyle = col; c.lineWidth = Math.max(2, W * 0.03); c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y - H * 0.97); c.quadraticCurveTo(x + W * 0.02, y - H * 1.06, x + W * 0.12, y - H * 1.0); c.stroke();
    }
  }
  function shape(c, id, bx, by, bw, bh) {
    c.save();
    var gy = by + bh * 0.9, x = bx + bw * 0.46, H = bh * 0.82, W = bw * 0.6;
    /* the sky and the ground */
    var sky = c.createLinearGradient(0, by, 0, gy);
    sky.addColorStop(0, '#dcefff'); sky.addColorStop(1, '#f6fbf0');
    c.fillStyle = sky; c.fillRect(bx, by, bw, bh);
    var water = id === 'blackCottonwood' || id === 'pacificWillow';
    c.fillStyle = id === 'arcticWillow' ? '#cfd6b8' : (id === 'subalpineFir' ? '#dfe7e8' : '#a9cf7a');
    c.fillRect(bx, gy, bw, by + bh - gy);
    if (water) { c.fillStyle = '#8cc6e8'; c.fillRect(bx, gy + (by + bh - gy) * 0.4, bw, (by + bh - gy) * 0.6); }
    var bark = '#6e4a2a', leafy = '#4f9a3c';
    if (id === 'bigleafMaple') {
      trunk(c, x, gy, H * 0.55, W * 0.07, bark);
      c.strokeStyle = bark; c.lineWidth = W * 0.04; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, gy - H * 0.45); c.lineTo(x - W * 0.3, gy - H * 0.7); c.moveTo(x, gy - H * 0.5); c.lineTo(x + W * 0.32, gy - H * 0.72); c.stroke();
      blobs(c, x, gy - H * 0.72, W * 0.62, H * 0.3, 26, '#5fa04a', 0.21);
      c.strokeStyle = '#8fb46a'; c.lineWidth = 3;
      for (var m = 0; m < 6; m++) { var mx = x - W * 0.3 + m * W * 0.12; c.beginPath(); c.moveTo(mx, gy - H * 0.5); c.lineTo(mx + 2, gy - H * 0.36 - (m % 2) * 8); c.stroke(); }
      c.fillStyle = '#7da84a'; c.beginPath(); c.ellipse(x - W * 0.01, gy - H * 0.3, W * 0.05, H * 0.09, 0, 0, TAU); c.fill();
    } else if (id === 'vineMaple') {
      c.strokeStyle = '#7a8a3a'; c.lineWidth = 4; c.lineCap = 'round';
      for (var v = 0; v < 6; v++) {
        var sx = x - W * 0.1 + v * W * 0.04, ex = x - W * 0.55 + v * W * 0.22;
        c.beginPath(); c.moveTo(sx, gy); c.quadraticCurveTo(sx + (ex - sx) * 0.2, gy - H * 0.75, ex, gy - H * (0.3 + (v % 3) * 0.08)); c.stroke();
        blobs(c, ex, gy - H * (0.34 + (v % 3) * 0.08), W * 0.16, H * 0.1, 6, '#70ae46', 0.3 + v * 0.1);
      }
    } else if (id === 'garryOak') {
      c.strokeStyle = '#5e4a3a'; c.lineCap = 'round';
      c.lineWidth = W * 0.09; c.beginPath(); c.moveTo(x, gy); c.quadraticCurveTo(x - W * 0.06, gy - H * 0.3, x + W * 0.02, gy - H * 0.4); c.stroke();
      c.lineWidth = W * 0.04;
      c.beginPath(); c.moveTo(x, gy - H * 0.38); c.quadraticCurveTo(x - W * 0.3, gy - H * 0.4, x - W * 0.42, gy - H * 0.58);
      c.moveTo(x, gy - H * 0.38); c.quadraticCurveTo(x + W * 0.25, gy - H * 0.36, x + W * 0.4, gy - H * 0.55); c.stroke();
      blobs(c, x, gy - H * 0.62, W * 0.7, H * 0.22, 26, '#4a853a', 0.44);
      c.fillStyle = '#d8c98a';
      for (var gq = 0; gq < 14; gq++) c.fillRect(bx + gq * bw / 14, gy - 4, 2, 6);
    } else if (id === 'redAlder') {
      trunk(c, x, gy, H * 0.8, W * 0.045, '#b6b8b0');
      c.fillStyle = '#f1f1e8';
      for (var l = 0; l < 6; l++) { c.beginPath(); c.ellipse(x + (l % 2 ? 2 : -2), gy - H * (0.08 + l * 0.08), 3.5, 2.5, 0, 0, TAU); c.fill(); }
      blobs(c, x, gy - H * 0.75, W * 0.32, H * 0.25, 20, '#5b9a46', 0.52);
    } else if (id === 'blackCottonwood') {
      trunk(c, x, gy, H * 0.75, W * 0.06, '#7c7466');
      blobs(c, x, gy - H * 0.7, W * 0.34, H * 0.34, 24, '#4c984f', 0.63);
    } else if (id === 'pacificWillow') {
      c.strokeStyle = '#7a6a4a'; c.lineWidth = 5; c.lineCap = 'round';
      [-0.18, 0, 0.16].forEach(function (d, j) {
        c.beginPath(); c.moveTo(x + d * W * 0.3, gy); c.quadraticCurveTo(x + d * W, gy - H * 0.3, x + d * W * 1.6, gy - H * (0.55 + j * 0.05)); c.stroke();
        blobs(c, x + d * W * 1.6, gy - H * (0.6 + j * 0.05), W * 0.2, H * 0.14, 10, '#5a9a44', 0.7 + j * 0.1);
      });
    } else if (id === 'arcticWillow') {
      blobs(c, x, gy - 6, W * 0.35, 6, 18, '#78a05e', 0.81);
      c.fillStyle = '#c9566a';
      for (var cq = 0; cq < 5; cq++) c.fillRect(x - W * 0.25 + cq * W * 0.12, gy - 16, 3, 9);
      kid(c, bx + bw * 0.82, gy, bh * 0.62);
      c.restore();
      return;
    } else if (id === 'apple') {
      trunk(c, x, gy, H * 0.38, W * 0.07, bark);
      blobs(c, x, gy - H * 0.48, W * 0.5, H * 0.2, 22, '#5da64a', 0.91);
      c.fillStyle = '#d8342a';
      var ar = rng(0.95);
      for (var ap = 0; ap < 12; ap++) { c.beginPath(); c.arc(x + (ar() - 0.5) * W * 0.8, gy - H * 0.48 + (ar() - 0.5) * H * 0.3, 3.5, 0, TAU); c.fill(); }
    } else if (id === 'cherry') {
      c.strokeStyle = '#5a3a30'; c.lineCap = 'round'; c.lineWidth = W * 0.06;
      c.beginPath(); c.moveTo(x, gy); c.lineTo(x, gy - H * 0.25); c.stroke();
      c.lineWidth = W * 0.035;
      c.beginPath(); c.moveTo(x, gy - H * 0.25); c.lineTo(x - W * 0.35, gy - H * 0.48); c.moveTo(x, gy - H * 0.25); c.lineTo(x + W * 0.35, gy - H * 0.5); c.moveTo(x, gy - H * 0.25); c.lineTo(x, gy - H * 0.52); c.stroke();
      blobs(c, x, gy - H * 0.56, W * 0.7, H * 0.2, 28, '#f6bfd1', 1.01);
    } else if (id === 'douglasFir') {
      conifer(c, x, gy, H * 1.05, W * 0.7, { col: '#2f6e45', bark: '#5a3a24', bare: 0.38, tiers: 10, droopy: true });
    } else if (id === 'westernHemlock') {
      conifer(c, x, gy, H, W * 0.75, { col: '#2d6a40', bark: '#6a4a30', bare: 0.08, tiers: 11, droopy: true, nod: true });
    } else if (id === 'westernRedcedar') {
      conifer(c, x, gy, H, W * 0.8, { col: '#5a923c', bark: '#8a4a2a', bare: 0.12, tiers: 11, droopy: true, flare: true });
    } else if (id === 'sitkaSpruce') {
      conifer(c, x, gy, H, W * 0.95, { col: '#4e7f58', bark: '#6a4a40', bare: 0.08, tiers: 9, flare: true });
    } else if (id === 'subalpineFir') {
      conifer(c, x, gy, H, W * 0.55, { col: '#3f6f6a', bark: '#6a6a6a', bare: 0.0, tiers: 12, spire: true });
    } else if (id === 'blackSpruce') {
      conifer(c, x, gy, H, W * 0.36, { col: '#3f6c66', bark: '#4a3a30', bare: 0.1, tiers: 12, spire: true, club: true });
      blobs(c, x, gy - H * 0.88, W * 0.08, H * 0.07, 8, '#3f6c66', 1.2);
    }
    kid(c, bx + bw * 0.86, gy, bh * 0.16);
    c.restore();
  }

  /* ---------- the bark rubbing ---------- */
  var BARK = {
    bigleafMaple: ['ridge', 13, 0.5], garryOak: ['block', 15, 0.7], redAlder: ['smooth', 0, 0, 'lichen'],
    blackCottonwood: ['ridge', 20, 0.8], pacificWillow: ['block', 24, 0.6], arcticWillow: ['twigs'],
    apple: ['scale', 14], cherry: ['smooth', 0, 0, 'lenticel'], vineMaple: ['smooth', 0, 0, 'soft'],
    douglasFir: ['ridge', 28, 1.0], westernHemlock: ['ridge', 8, 0.45], westernRedcedar: ['string'],
    sitkaSpruce: ['scale', 18], subalpineFir: ['smooth', 0, 0, 'blister'], blackSpruce: ['scale', 9]
  };
  var _bark = {};
  function bark(id) {
    if (_bark[id]) return _bark[id];
    var W = 240, H = 150, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), img = c.createImageData(W, H), d = img.data, B = BARK[id] || ['smooth'];
    var N = GG.noise2, kind = B[0], sp = B[1] || 10, deep = B[2] || 0.6, ext = B[3];
    var spots = [], rr = rng(0.77), i;
    if (ext) for (i = 0; i < (ext === 'lenticel' ? 26 : (ext === 'lichen' ? 7 : 12)); i++) spots.push([rr() * W, rr() * H, 6 + rr() * 16]);
    for (var y = 0; y < H; y++) {
      for (var x = 0; x < W; x++) {
        var h = 0.35, wob, u;
        if (kind === 'ridge') {
          wob = (N(x / 40, y / 60, 3) - 0.5) * sp * 1.6 + (N(x / 9, y / 22, 5) - 0.5) * sp * 0.3;
          u = Math.cos(TAU * (x + wob) / sp);
          var brk = N(x / sp, y / (sp * 3.2), 9);
          h = 0.25 + deep * 0.6 * Math.max(0, u) * (brk > 0.3 ? 1 : 0.4);
        } else if (kind === 'block') {
          wob = (N(x / 30, y / 50, 3) - 0.5) * sp;
          var bxv = Math.abs(Math.cos(PI * (x + wob) / sp)), byv = Math.abs(Math.cos(PI * (y + N(x / 20, y / 20, 4) * sp) / (sp * 1.4)));
          h = 0.2 + deep * 0.75 * (bxv < 0.3 || byv < 0.2 ? 0 : 1) * (0.7 + N(x / 6, y / 6, 2) * 0.3);
        } else if (kind === 'scale') {
          /* plates: distance to the nearest jittered middle */
          var gx = Math.floor(x / sp), gy = Math.floor(y / (sp * 0.8)), best = 9, nxt = 9;
          for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
            var cx = (gx + a + GG.hash2(gx + a, gy + b, 21)) * sp, cy = (gy + b + GG.hash2(gx + a, gy + b, 22)) * sp * 0.8;
            var dd = Math.hypot(x - cx, (y - cy) * 1.1);
            if (dd < best) { nxt = best; best = dd; } else if (dd < nxt) nxt = dd;
          }
          h = 0.15 + 0.7 * Math.min(1, (nxt - best) / (sp * 0.25));
        } else if (kind === 'string') {
          wob = (N(x / 50, y / 90, 3) - 0.5) * 18 + y * 0.06;
          u = Math.abs(Math.sin(PI * (x + wob) / 4.2));
          h = 0.2 + 0.6 * Math.pow(u, 3) * (0.6 + 0.4 * N(x / 3, y / 40, 6));
        } else if (kind === 'twigs') {
          h = 0.12;
        } else {
          h = 0.42 + (N(x / 30, y / 30, 3) - 0.5) * 0.12;
        }
        for (i = 0; i < spots.length; i++) {
          var s = spots[i], ex = x - s[0], ey = y - s[1];
          if (ext === 'lenticel') { if (Math.abs(ey) < 2.6 && Math.abs(ex) < s[2] * 1.4) h = 0.95; }
          else if (ext === 'lichen') { var q = Math.hypot(ex, ey * 1.3) / s[2]; if (q < 1) h = q > 0.85 ? 0.7 : 0.18; }
          else if (ext === 'blister') { var q2 = Math.hypot(ex, ey) / (s[2] * 0.4); if (q2 < 1) h = q2 > 0.7 ? 0.95 : 0.6; }
        }
        /* the crayon catches on the paper grain */
        var grain = GG.hash2(x, y, 31);
        var v = h > grain * 0.9 + 0.08 ? h : h * 0.3;
        var o = (y * W + x) * 4;
        d[o] = 58; d[o + 1] = 40; d[o + 2] = 30; d[o + 3] = Math.round(Math.min(1, v) * 235);
      }
    }
    c.putImageData(img, 0, 0);
    if (kind === 'twigs') {
      c.strokeStyle = 'rgba(58,40,30,0.85)'; c.lineCap = 'round';
      for (i = 0; i < 6; i++) {
        var y0 = 20 + i * 22;
        c.lineWidth = 4 - (i % 3);
        c.beginPath(); c.moveTo(0, y0); c.bezierCurveTo(60, y0 - 12, 140, y0 + 14, W, y0 - 4); c.stroke();
        c.lineWidth = 2; c.beginPath(); c.moveTo(60 + i * 20, y0 - 5); c.lineTo(80 + i * 20, y0 - 18); c.stroke();
      }
    }
    return (_bark[id] = cv);
  }

  GG.LeafArt = {
    S: S, leaf: leaf, seeds: seeds, shape: shape, bark: bark, tips: tips, focus: focus, at: at, cone: cone,
    isSprig: function (id) { return !!(S[id] && S[id].t === 'sprig'); },
    grey: function (cv, id, x, y, L) { leaf(cv.getContext('2d'), id, x, y, L, { grey: true }); }
  };
})(window.GG = window.GG || {});
