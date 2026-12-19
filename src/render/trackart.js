/* Guin's Garden - v1.32: drawing animal tracks.

   Each print is drawn pressed into the ground: a dark hollow with a little
   lit edge along one side, the way a print in mud catches the light. A
   print is drawn in its own units, one unit being its length, pointing up
   (the way the animal was going). side is -1 for a left foot and 1 for a
   right one, so the two feet are mirror pictures of each other.

   A trail is the prints laid out the way that animal really moves (see
   data/tracks.js): one after another in a line, in pairs, in groups of
   four, two treads for a turtle, a wavy line for a snake. */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2, D2R = Math.PI / 180;

  var MUD = { base: '#7a5a3d', wet: '#684b32', deep: '#3a281a', rim: '#a8875f', fleck: '#8c6c4c', sheen: 'rgba(232,224,205,0.22)' };
  var SAND = { base: '#d8c29b', wet: '#cdb48a', deep: '#7f6446', rim: '#f6ebd2', fleck: '#c4ab83', sheen: 'rgba(255,250,235,0.25)' };
  /* v1.37: fresh snow, where a print is a cold blue hollow with a bright rim */
  var SNOW = { base: '#eef3fc', wet: '#e6edf9', deep: '#8d9fc4', rim: '#ffffff', fleck: '#d6e0f1', sheen: 'rgba(255,255,255,0.55)' };

  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, TAU); c.fill(); }
  /* a toe: a little capsule from r0 to r1 along an angle from (ox, oy) */
  function toe(c, ox, oy, deg, r0, r1, w, tip) {
    var a = (deg - 90) * D2R, ca = Math.cos(a), sa = Math.sin(a);
    var x0 = ox + ca * r0, y0 = oy + sa * r0, x1 = ox + ca * r1, y1 = oy + sa * r1;
    c.lineWidth = w; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    if (tip) ell(c, x1 + ca * tip * 0.6, y1 + sa * tip * 0.6, tip * 0.55, tip * 0.75, a + Math.PI / 2);
  }
  function claw(c, x, y, deg, len, w) {
    var a = (deg - 90) * D2R;
    c.lineWidth = w; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); c.stroke();
  }

  /* ---------- the prints, one unit long, pointing up ---------- */
  var PRINT = {
    /* five long thin fingers; the front one is like a little hand */
    raccoon: function (c, hind) {
      if (!hind) {
        ell(c, 0, 0.14, 0.27, 0.15);
        ell(c, -0.17, 0.08, 0.11, 0.1); ell(c, 0.17, 0.08, 0.11, 0.1);
        ell(c, 0, 0.36, 0.08, 0.07);
        [-64, -31, 0, 30, 62].forEach(function (d, i) { toe(c, 0, 0.06, d, 0.2, i === 0 || i === 4 ? 0.38 : 0.44, 0.075, 0.07); });
      } else {
        ell(c, 0, 0.06, 0.24, 0.16);
        ell(c, 0, 0.26, 0.15, 0.2);
        [-58, -27, -2, 25, 52].forEach(function (d, i) { toe(c, 0, -0.06, d, 0.18, i === 0 ? 0.33 : 0.4, 0.07, 0.065); });
      }
    },
    /* four toes, claws, a small heel pad, a halo of fur */
    red_fox: function (c) {
      c.save(); c.globalAlpha *= 0.22; ell(c, 0, -0.02, 0.34, 0.5); c.restore();
      ell(c, -0.1, -0.26, 0.085, 0.115, -0.1); ell(c, 0.1, -0.26, 0.085, 0.115, 0.1);
      ell(c, -0.23, -0.05, 0.075, 0.1, -0.35); ell(c, 0.23, -0.05, 0.075, 0.1, 0.35);
      claw(c, -0.11, -0.38, -4, 0.07, 0.035); claw(c, 0.11, -0.38, 4, 0.07, 0.035);
      claw(c, -0.27, -0.16, -22, 0.06, 0.03); claw(c, 0.27, -0.16, 22, 0.06, 0.03);
      c.beginPath();
      c.moveTo(-0.14, 0.33); c.quadraticCurveTo(-0.12, 0.17, 0, 0.15); c.quadraticCurveTo(0.12, 0.17, 0.14, 0.33);
      c.quadraticCurveTo(0, 0.27, -0.14, 0.33); c.fill();
    },
    /* four toes with claws, a big heel pad: one bump in front, three behind */
    dog: function (c) {
      ell(c, -0.11, -0.25, 0.1, 0.13, -0.08); ell(c, 0.11, -0.25, 0.1, 0.13, 0.08);
      ell(c, -0.26, -0.03, 0.09, 0.12, -0.35); ell(c, 0.26, -0.03, 0.09, 0.12, 0.35);
      claw(c, -0.12, -0.39, -5, 0.09, 0.045); claw(c, 0.12, -0.39, 5, 0.09, 0.045);
      claw(c, -0.31, -0.15, -25, 0.08, 0.04); claw(c, 0.31, -0.15, 25, 0.08, 0.04);
      ell(c, 0, 0.2, 0.08, 0.07);
      ell(c, 0, 0.29, 0.19, 0.1);
      ell(c, -0.13, 0.35, 0.075, 0.075); ell(c, 0, 0.38, 0.08, 0.075); ell(c, 0.13, 0.35, 0.075, 0.075);
    },
    /* four round toes and no claws, one toe leading; a wide heel pad with
       two bumps in front and three behind */
    cat: function (c) {
      ell(c, -0.38, -0.08, 0.105, 0.12, -0.3);
      ell(c, -0.15, -0.3, 0.11, 0.125, -0.1);
      ell(c, 0.12, -0.35, 0.11, 0.125, 0.1);
      ell(c, 0.37, -0.12, 0.105, 0.12, 0.3);
      ell(c, -0.09, 0.07, 0.11, 0.09); ell(c, 0.09, 0.07, 0.11, 0.09);
      ell(c, 0, 0.19, 0.27, 0.13);
      ell(c, -0.19, 0.29, 0.1, 0.09); ell(c, 0, 0.32, 0.1, 0.09); ell(c, 0.19, 0.29, 0.1, 0.09);
    },
    /* the heart: two halves, pointed end first, and two dewclaw dots behind */
    mule_deer: function (c) { cloven(c, 0.3, 0.5, true); },
    moose: function (c) { cloven(c, 0.3, 0.5, true, 0.84); },
    /* five toes over a wide pad, the biggest toe on the outside */
    black_bear: function (c, hind) {
      var toes = [[-0.34, -0.22, 0.075], [-0.18, -0.33, 0.095], [0.01, -0.37, 0.105], [0.2, -0.34, 0.11], [0.38, -0.23, 0.13]];
      if (!hind) {
        c.beginPath();
        c.moveTo(-0.42, 0.02); c.quadraticCurveTo(-0.4, -0.14, -0.12, -0.15); c.quadraticCurveTo(0.2, -0.17, 0.42, -0.06);
        c.quadraticCurveTo(0.5, 0.12, 0.3, 0.2); c.quadraticCurveTo(0, 0.25, -0.3, 0.2); c.quadraticCurveTo(-0.46, 0.16, -0.42, 0.02); c.fill();
        ell(c, 0.02, 0.38, 0.07, 0.06);
      } else {
        toes = [[-0.22, -0.29, 0.045], [-0.11, -0.38, 0.055], [0.02, -0.41, 0.06], [0.14, -0.39, 0.065], [0.27, -0.31, 0.075]];
        c.beginPath();
        c.moveTo(-0.24, -0.2); c.quadraticCurveTo(0, -0.28, 0.27, -0.2); c.quadraticCurveTo(0.31, 0.1, 0.17, 0.4);
        c.quadraticCurveTo(0.02, 0.52, -0.12, 0.4); c.quadraticCurveTo(-0.27, 0.12, -0.24, -0.2); c.fill();
      }
      for (var i = 0; i < toes.length; i++) {
        c.save();
        if (i === 0) c.globalAlpha *= 0.45;   // the small inside toe may hardly show
        ell(c, toes[i][0], toes[i][1], toes[i][2], toes[i][2] * 1.2);
        claw(c, toes[i][0] * 1.12, toes[i][1] - toes[i][2] * 1.1, toes[i][0] * 40, hind ? 0.05 : 0.08, 0.03);
        c.restore();
      }
    },
    /* five toes spread round a pad, with webbing between */
    river_otter: function (c) {
      c.save(); c.globalAlpha *= 0.4;
      c.beginPath(); c.moveTo(-0.32, 0.06);
      c.quadraticCurveTo(-0.26, -0.18, -0.2, -0.28); c.quadraticCurveTo(-0.12, -0.24, -0.08, -0.35);
      c.quadraticCurveTo(0, -0.28, 0.08, -0.36); c.quadraticCurveTo(0.13, -0.24, 0.21, -0.28);
      c.quadraticCurveTo(0.27, -0.16, 0.33, 0.05); c.lineTo(0, 0.12); c.closePath(); c.fill();
      c.restore();
      ell(c, 0, 0.17, 0.25, 0.17); ell(c, -0.12, 0.3, 0.09, 0.08); ell(c, 0.12, 0.3, 0.09, 0.08);
      [-72, -36, 0, 35, 70].forEach(function (d) { toe(c, 0, 0.06, d, 0.28, 0.36, 0.11, 0.05); });
    },
    /* three toes forward, joined by webbing */
    mallard: function (c) {
      c.save(); c.globalAlpha *= 0.55;
      c.beginPath(); c.moveTo(0, 0.42); c.lineTo(-0.4, -0.3);
      c.quadraticCurveTo(-0.22, -0.2, -0.05, -0.42); c.lineTo(0.05, -0.42);
      c.quadraticCurveTo(0.22, -0.2, 0.4, -0.3); c.closePath(); c.fill();
      c.restore();
      c.lineCap = 'round'; c.lineWidth = 0.075;
      c.beginPath();
      c.moveTo(0, 0.42); c.lineTo(-0.42, -0.33);
      c.moveTo(0, 0.42); c.lineTo(0, -0.5);
      c.moveTo(0, 0.42); c.lineTo(0.42, -0.33); c.stroke();
      ell(c, 0, 0.4, 0.07, 0.06);
    },
    /* three thin toes forward and one back, no webbing */
    chicken: function (c) {
      c.lineCap = 'round'; c.lineWidth = 0.07;
      c.beginPath();
      c.moveTo(0, 0.18); c.lineTo(-0.38, -0.36);
      c.moveTo(0, 0.18); c.lineTo(0.02, -0.5);
      c.moveTo(0, 0.18); c.lineTo(0.37, -0.35);
      c.moveTo(0, 0.18); c.lineTo(-0.05, 0.5); c.stroke();
      ell(c, 0, 0.17, 0.07, 0.07);
      [[-0.18, -0.08], [0.01, -0.13], [0.18, -0.07], [-0.19, -0.27], [0.02, -0.34], [0.19, -0.26]].forEach(function (k) { ell(c, k[0], k[1], 0.045, 0.045); });
    },
    /* front: four toes; back: five longer toes and a long heel */
    fox_squirrel: function (c, hind) {
      if (!hind) {
        ell(c, -0.12, 0.08, 0.1, 0.1); ell(c, 0.12, 0.08, 0.1, 0.1); ell(c, 0, 0.18, 0.1, 0.09);
        ell(c, -0.16, 0.36, 0.06, 0.06); ell(c, 0.16, 0.36, 0.06, 0.06);
        [-58, -18, 18, 58].forEach(function (d) { toe(c, 0, 0.04, d, 0.2, 0.4, 0.07, 0.05); });
      } else {
        ell(c, -0.2, -0.02, 0.075, 0.075); ell(c, -0.07, -0.08, 0.075, 0.075);
        ell(c, 0.07, -0.08, 0.075, 0.075); ell(c, 0.2, -0.02, 0.075, 0.075);
        c.save(); c.globalAlpha *= 0.65; ell(c, 0, 0.27, 0.11, 0.2); c.restore();
        [-68, -24, 0, 24, 66].forEach(function (d) { toe(c, 0, -0.02, d, 0.22, 0.44, 0.06, 0.045); });
      }
    },
    /* furry feet: soft ovals, toes hard to count */
    cottontail: function (c, hind) {
      c.save(); c.globalAlpha *= 0.3;
      if (!hind) ell(c, 0, 0, 0.36, 0.48); else ell(c, 0, 0, 0.24, 0.52);
      c.restore();
      if (!hind) {
        ell(c, 0, 0.1, 0.24, 0.3);
        c.save(); c.globalAlpha *= 0.6;
        ell(c, -0.17, -0.27, 0.08, 0.09); ell(c, -0.05, -0.34, 0.08, 0.09); ell(c, 0.07, -0.34, 0.08, 0.09); ell(c, 0.18, -0.26, 0.08, 0.09);
        c.restore();
      } else {
        ell(c, 0, 0.08, 0.15, 0.4);
        c.save(); c.globalAlpha *= 0.6;
        ell(c, -0.11, -0.36, 0.05, 0.07); ell(c, -0.035, -0.42, 0.05, 0.07); ell(c, 0.045, -0.42, 0.05, 0.07); ell(c, 0.12, -0.35, 0.05, 0.07);
        c.restore();
      }
    },
    /* one round hoof with a horseshoe rim, open at the back */
    horse: function (c) {
      c.save(); c.globalAlpha *= 0.55; ell(c, 0, 0, 0.43, 0.47); c.restore();
      c.save(); c.globalAlpha *= 0.35;
      c.beginPath(); c.moveTo(0, -0.02); c.lineTo(-0.16, 0.42); c.lineTo(0.16, 0.42); c.closePath(); c.fill();
      c.restore();
      c.lineWidth = 0.1; c.lineCap = 'round';
      c.beginPath(); c.ellipse(0, 0, 0.43, 0.47, 0, Math.PI / 2 + 0.75, Math.PI / 2 - 0.75 + TAU); c.stroke();
    }
  };
  /* a cloven hoof: two halves making a heart, pointed in front, rounded
     behind, and two dewclaw dots further back */
  function cloven(c, w, len, dew, narrow) {
    var n = narrow || 1;
    for (var k = -1; k <= 1; k += 2) {
      var q = k * n;
      c.beginPath();
      c.moveTo(k * 0.02, -0.5);
      c.bezierCurveTo(q * 0.19, -0.42, q * 0.32, -0.16, q * 0.31, 0.1);
      c.bezierCurveTo(q * 0.3, 0.34, q * 0.21, 0.46, q * 0.09, 0.46);
      c.quadraticCurveTo(k * 0.035, 0.45, k * 0.035, 0.3);
      c.lineTo(k * 0.02, -0.5);
      c.fill();
    }
    if (dew) {
      c.save(); c.globalAlpha *= 0.8;
      ell(c, -0.2 * n, 0.74, 0.06, 0.08, 0.3); ell(c, 0.2 * n, 0.74, 0.06, 0.08, -0.3);
      c.restore();
    }
  }

  var TA = GG.TrackArt = {
    MUD: MUD, SAND: SAND, SNOW: SNOW,
    has: function (k) { return !!PRINT[k] || k === 'painted_turtle' || k === 'garter_snake'; },
    /* one print, pressed into the ground, at (x, y), L pixels long */
    print: function (c, k, hind, x, y, L, dir, side, pal) {
      var fn = PRINT[k];
      if (!fn) return;
      pal = pal || MUD;
      c.save();
      c.translate(x, y); c.rotate((dir || 0) + Math.PI / 2);
      c.scale(L * (side < 0 ? -1 : 1), L);
      /* the lit edge first, then the hollow just off it */
      c.fillStyle = c.strokeStyle = pal.rim; c.globalAlpha = 0.85;
      c.save(); c.translate(0.035 * (side < 0 ? -1 : 1), 0.045); fn(c, hind); c.restore();
      c.fillStyle = c.strokeStyle = pal.deep; c.globalAlpha = 0.86;
      fn(c, hind);
      c.restore();
    },

    /* ---------- trails, in inches ---------- */
    /* each step: { s: inches forward, u: inches to the right, hind, side } */
    layout: function (k, units) {
      var T = GG.TRACKS[k], g = T.gait, out = [], i, n = units, sg;
      var R = GG.mulberry32(77 + k.length * 13);
      function j(a) { return (R() - 0.5) * a; }
      if (g === 'line') {
        var st = k === 'cat' ? 9 : 13, w = k === 'cat' ? 0.9 : 0.45;
        for (i = 0; i < n; i++) { sg = i % 2 ? 1 : -1; out.push({ s: i * st + j(1), u: sg * w + j(0.4), hind: false, side: sg, turn: sg * 4 }); }
      } else if (g === 'walk') {
        var ws = { dog: [15, 2.6], mule_deer: [19, 2.6], moose: [30, 4.2], horse: [24, 3.6] }[k] || [15, 2.5];
        for (i = 0; i < n; i++) {
          sg = i % 2 ? 1 : -1;
          out.push({ s: i * ws[0] + j(k === 'dog' ? 3 : 1.5), u: sg * ws[1] + j(k === 'dog' ? 1.6 : 0.6), hind: false, side: sg,
            turn: sg * (k === 'dog' ? 10 : 6) + j(k === 'dog' ? 14 : 4) });
        }
      } else if (g === 'paired') {
        for (i = 0; i < n; i++) {
          sg = i % 2 ? 1 : -1;
          out.push({ s: i * 15 + j(1), u: -sg * 1.9, hind: false, side: -sg, turn: -sg * 8 });
          out.push({ s: i * 15 + 0.9 + j(1), u: sg * 1.9, hind: true, side: sg, turn: sg * 4 });
        }
      } else if (g === 'over') {
        for (i = 0; i < n; i++) {
          sg = i % 2 ? 1 : -1;
          out.push({ s: i * 21, u: sg * 4.6, hind: false, side: sg, turn: -sg * 12 });
          out.push({ s: i * 21 + 7.5, u: sg * 4.8, hind: true, side: sg, turn: -sg * 6 });
        }
      } else if (g === 'otter') {
        for (i = 0; i < n; i++) {
          var b = i * 27;
          out.push({ s: b, u: -2.4, hind: false, side: -1, turn: -6 });
          out.push({ s: b + 2.2, u: 0.9, hind: false, side: 1, turn: 6 });
          out.push({ s: b + 5.6, u: -1.4, hind: true, side: -1, turn: -8 });
          out.push({ s: b + 7.6, u: 2.3, hind: true, side: 1, turn: 8 });
        }
      } else if (g === 'squirrel') {
        for (i = 0; i < n; i++) {
          var q = i * 28 + j(2);
          out.push({ s: q, u: -1.5, hind: false, side: -1, turn: -6 });
          out.push({ s: q + 0.3, u: 1.5, hind: false, side: 1, turn: 6 });
          out.push({ s: q + 4.8, u: -2.9, hind: true, side: -1, turn: -10 });
          out.push({ s: q + 5.1, u: 2.9, hind: true, side: 1, turn: 10 });
        }
      } else if (g === 'rabbit') {
        for (i = 0; i < n; i++) {
          var r = i * 36 + j(3);
          out.push({ s: r, u: -0.3, hind: false, side: -1, turn: -4 });
          out.push({ s: r + 3.4, u: 0.4, hind: false, side: 1, turn: 4 });
          out.push({ s: r + 8.4, u: -2.7, hind: true, side: -1, turn: -6 });
          out.push({ s: r + 8.7, u: 2.7, hind: true, side: 1, turn: 6 });
        }
      } else if (g === 'bird') {
        var bs = k === 'mallard' ? 5 : 6.2;
        for (i = 0; i < n; i++) { sg = i % 2 ? 1 : -1; out.push({ s: i * bs + j(0.6), u: sg * 1.3 + j(0.3), hind: false, side: sg, turn: sg * 5 + j(8) }); }
      }
      return out;
    },
    /* how long a trail of so many units is, in inches */
    span: function (k, units) {
      var T = GG.TRACKS[k], g = T.gait;
      if (g === 'turtle') return units * 6;
      if (g === 'snake') return units * 7;
      var L = this.layout(k, units), lo = 1e9, hi = -1e9;
      for (var i = 0; i < L.length; i++) { lo = Math.min(lo, L[i].s); hi = Math.max(hi, L[i].s); }
      return hi - lo + Math.max(T.front, T.hind);
    },
    /* the whole trail, centred on (cx, cy), going towards dir, ppi pixels
       to the inch; o.big makes each print bigger than the spacing says
       (for the little picture out in the world) */
    trail: function (c, k, units, cx, cy, ppi, dir, pal, o) {
      var T = GG.TRACKS[k];
      if (!T) return;
      o = o || {};
      pal = pal || MUD;
      var big = o.big || 1, ca = Math.cos(dir), sa = Math.sin(dir);
      var len = this.span(k, units), s0 = -len / 2 + Math.max(T.front, T.hind) / 2;
      /* forward is along dir; to the right is dir turned a quarter */
      function at(s, u) { return [cx + (ca * (s + s0) - sa * u) * ppi, cy + (sa * (s + s0) + ca * u) * ppi]; }
      if (T.gait === 'turtle') { this.turtle(c, len, at, ppi, dir, pal, big); return; }
      if (T.gait === 'snake') { this.snake(c, len, at, ppi, dir, pal, big); return; }
      var steps = this.layout(k, units);
      /* the otter's tail now and then leaves a line between its groups */
      if (k === 'river_otter') {
        c.save(); c.strokeStyle = pal.deep; c.globalAlpha = 0.3; c.lineWidth = Math.max(1, 0.45 * ppi * big); c.lineCap = 'round';
        for (var g = 0; g < units - 1; g++) {
          if (g % 2) continue;
          var a = at(g * 27 + 9.5, 0.5), b = at(g * 27 + 24.5, -0.3);
          c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + b[0]) / 2 + 2, (a[1] + b[1]) / 2 - 2, b[0], b[1]); c.stroke();
        }
        c.restore();
      }
      for (var i = 0; i < steps.length; i++) {
        var st = steps[i], p = at(st.s, st.u), Lin = st.hind ? T.hind : T.front;
        this.print(c, k, st.hind, p[0], p[1], Lin * ppi * big, dir + (st.turn || 0) * D2R, st.side, pal);
      }
    },
    /* a turtle: two treads of claw scratches, nearly unbroken */
    turtle: function (c, len, at, ppi, dir, pal, big) {
      var W = 2.6, s, k;
      c.save();
      c.lineCap = 'round';
      for (k = -1; k <= 1; k += 2) {
        /* the faint groove the feet keep dragging */
        c.strokeStyle = pal.deep; c.globalAlpha = 0.28; c.lineWidth = Math.max(1, 0.7 * ppi * big);
        var a = at(0, k * W), b = at(len, k * W);
        c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
        for (s = 0.4; s < len; s += 1.25) {
          for (var t = 0; t < 4; t++) {
            var u0 = k * (W - 0.55 + t * 0.36), p0 = at(s + t * 0.12, u0), p1 = at(s + 0.55 + t * 0.1, u0 + k * 0.28);
            c.strokeStyle = pal.rim; c.globalAlpha = 0.7; c.lineWidth = Math.max(0.8, 0.13 * ppi * big);
            c.beginPath(); c.moveTo(p0[0] + 0.6, p0[1] + 0.8); c.lineTo(p1[0] + 0.6, p1[1] + 0.8); c.stroke();
            c.strokeStyle = pal.deep; c.globalAlpha = 0.85;
            c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke();
          }
        }
      }
      c.restore();
    },
    /* a snake: a wavy smudge, with soil pushed back on the outside of each
       bend, behind the way it went */
    snake: function (c, len, at, ppi, dir, pal, big) {
      var A = 2.2, LAM = 14, pts = [], s;
      for (s = 0; s <= len; s += 0.5) pts.push(at(s, A * Math.sin(s / LAM * TAU)));
      c.save();
      c.lineCap = 'round'; c.lineJoin = 'round';
      function path(dx, dy) { c.beginPath(); c.moveTo(pts[0][0] + dx, pts[0][1] + dy); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0] + dx, pts[i][1] + dy); c.stroke(); }
      c.strokeStyle = pal.rim; c.globalAlpha = 0.7; c.lineWidth = Math.max(1.4, 0.75 * ppi * big); path(0.8, 1);
      c.strokeStyle = pal.deep; c.globalAlpha = 0.72; path(0, 0);
      /* the little piles of pushed-back soil */
      c.fillStyle = pal.rim; c.globalAlpha = 0.9;
      for (s = LAM / 4; s < len; s += LAM / 2) {
        var side = Math.sin(s / LAM * TAU) > 0 ? 1 : -1;
        var p = at(s - 1.4, side * (A + 0.75));
        var pb = Math.min(big || 1, 1.5);
        ell(c, p[0], p[1], Math.max(1, 0.55 * ppi * pb), Math.max(0.7, 0.3 * ppi * pb), dir);
      }
      c.restore();
    },

    /* the ground itself: a patch of soft mud (or sand), wx by wy pixels */
    ground: function (c, x, y, rx, ry, pal, seed, frame) {
      var R = GG.mulberry32(Math.floor((seed || 0.5) * 99991));
      c.save();
      c.fillStyle = pal.base;
      var pts = [], i;
      for (i = 0; i < 14; i++) {
        var a = i / 14 * TAU, w = 1 + (R() - 0.5) * 0.16;
        pts.push([x + Math.cos(a) * rx * w, y + Math.sin(a) * ry * w]);
      }
      /* a smooth edge through the middles of the points */
      c.beginPath();
      c.moveTo((pts[13][0] + pts[0][0]) / 2, (pts[13][1] + pts[0][1]) / 2);
      for (i = 0; i < 14; i++) {
        var nx = pts[(i + 1) % 14];
        c.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + nx[0]) / 2, (pts[i][1] + nx[1]) / 2);
      }
      c.closePath(); c.fill();
      if (!frame) {
        c.fillStyle = pal.wet;
        ell(c, x + rx * 0.05, y + ry * 0.04, rx * 0.8, ry * 0.72, 0.05);
        c.fillStyle = pal.fleck; c.globalAlpha = 0.6;
        for (var k = 0; k < 14; k++) ell(c, x + (R() - 0.5) * rx * 1.6, y + (R() - 0.5) * ry * 1.4, 1 + R() * 1.4, 0.7 + R(), R() * 3);
        c.globalAlpha = 1; c.fillStyle = pal.sheen;
        ell(c, x - rx * 0.32, y - ry * 0.3, rx * 0.22, ry * 0.12, -0.15);
        ell(c, x + rx * 0.3, y + ry * 0.28, rx * 0.15, ry * 0.08, -0.1);
      }
      c.restore();
    }
  };
})(window.GG = window.GG || {});
