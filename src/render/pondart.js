/* Guin's Garden - v1.30: the pond animals that only live in the dipping
   tray (the ones already in her bug book are drawn by GG.BugArt).

   Each is drawn facing up the page (head towards -y), about 26 units long
   at size 1, in the same units as the bug pictures, so GG.Dip can draw them
   all the same way: translate, rotate to the heading, scale. `t` is time
   for the wiggling, and `o` holds this one animal's own little differences
   (a tadpole with back legs, a caddis case of plants or of sand). */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;
  function ell(c, x, y, rx, ry, rot) {
    c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, TAU); c.fill();
  }
  function legs(c, col, w, pairs, y0, gap, reach, t, sp) {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    for (var s = -1; s <= 1; s += 2) {
      for (var i = 0; i < pairs; i++) {
        var y = y0 + i * gap, k = Math.sin(t * (sp || 6) + i * 1.7 + (s > 0 ? 0 : 1.6)) * 1.1;
        var back = (i - (pairs - 1) / 2) * 1.6;
        c.beginPath();
        c.moveTo(s * reach * 0.3, y);
        c.quadraticCurveTo(s * reach * 0.85, y - 1 + k, s * reach, y + back + k);
        c.stroke();
      }
    }
  }

  var S = {};

  /* A water flea, seen from the side the way it is always drawn: a clear
     rounded shell, one big dark eye, two branched feelers held up like
     arms, and the little heart that you can see beating through it. */
  S.water_flea = function (c, t, o) {
    var beat = Math.sin(t * 9);
    c.strokeStyle = 'rgba(120,90,40,0.85)'; c.lineWidth = 1.1; c.lineCap = 'round';
    /* the feelers, rowing */
    for (var s = -1; s <= 1; s += 2) {
      var a = beat * 0.35 * s;
      c.save(); c.translate(s * 1.5, -6); c.rotate(s * (0.9 + a));
      c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -6);
      c.moveTo(0, -6); c.lineTo(-1.6, -9.5); c.moveTo(0, -6); c.lineTo(1.6, -9.5); c.stroke();
      c.restore();
    }
    /* the see-through shell */
    c.fillStyle = 'rgba(214,176,96,0.55)';
    c.beginPath();
    c.moveTo(0, -8); c.bezierCurveTo(6, -7, 6.6, 3, 2.2, 8);
    c.lineTo(0, 11.5); c.lineTo(-2.2, 8);
    c.bezierCurveTo(-6.6, 3, -6, -7, 0, -8); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,110,40,0.7)'; c.lineWidth = 0.8; c.stroke();
    /* the gut, a line of green it has eaten */
    c.strokeStyle = 'rgba(90,130,50,0.8)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(0, -4); c.quadraticCurveTo(1.6, 1, 0, 6); c.stroke();
    /* the heart */
    c.fillStyle = 'rgba(214,90,70,' + (0.55 + 0.35 * Math.max(0, Math.sin(t * 14))) + ')';
    ell(c, -1.8, -1.2, 1.2 + Math.max(0, Math.sin(t * 14)) * 0.35, 1.1);
    /* the eye */
    c.fillStyle = '#1c1a16'; ell(c, 0, -6.6, 1.7, 1.6);
  };

  /* A bloodworm: a thin red thread, lashing itself into loops. */
  S.bloodworm = function (c, t, o) {
    var n = 14, ph = t * 7 + (o.seed || 0) * 6;
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath();
    for (var i = 0; i <= n; i++) {
      var u = i / n, y = -11 + u * 22;
      var x = Math.sin(ph - u * 4.2) * (2 + u * 4.5);
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.strokeStyle = '#a3241c'; c.lineWidth = 2.6; c.stroke();
    c.strokeStyle = '#d8483a'; c.lineWidth = 1.2; c.stroke();
    c.fillStyle = '#5a1712'; ell(c, Math.sin(ph) * 2, -11.2, 1.4, 1.3);
  };

  /* A damselfly nymph: thin, with big eyes and three flat gills at the
     tail end standing out like a tripod. */
  S.damselfly_nymph = function (c, t, o) {
    var w = Math.sin(t * 5) * (o.swim ? 1.6 : 0.4);
    legs(c, '#6d7b3e', 0.9, 3, -5.6, 2.2, 7.6, t, 4);
    /* the tail gills */
    c.fillStyle = 'rgba(132,150,78,0.9)';
    for (var q = -1; q <= 1; q++) {
      c.save(); c.translate(q * 0.6 + w * 0.6, 7.8); c.rotate(q * 0.35 + w * 0.08);
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(1.6, 3.6, 0, 7.4); c.quadraticCurveTo(-1.6, 3.6, 0, 0); c.fill();
      c.restore();
    }
    /* the long thin body */
    c.fillStyle = '#7c8a46';
    c.beginPath();
    c.moveTo(-1.6, -3); c.quadraticCurveTo(-1.3 + w * 0.3, 3, -0.7 + w * 0.6, 8.2);
    c.lineTo(0.7 + w * 0.6, 8.2); c.quadraticCurveTo(1.3 + w * 0.3, 3, 1.6, -3); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(70,80,36,0.7)'; c.lineWidth = 0.4;
    for (var r = 0; r < 5; r++) { c.beginPath(); c.moveTo(-1.4, -1 + r * 1.8); c.lineTo(1.4, -1 + r * 1.8); c.stroke(); }
    /* wing pads */
    c.fillStyle = '#93a258';
    for (var s = -1; s <= 1; s += 2) { c.beginPath(); c.moveTo(s * 0.5, -4.2); c.quadraticCurveTo(s * 2.6, -2.4, s * 1.4, 1.2); c.lineTo(s * 0.3, -1); c.fill(); }
    c.fillStyle = '#6a7838'; ell(c, 0, -4.6, 2.2, 2.2);
    /* the head and its big eyes */
    c.fillStyle = '#7c8a46'; ell(c, 0, -7.6, 3.6, 1.9);
    c.fillStyle = '#2b2e1c'; ell(c, -3, -7.8, 1.3, 1.3); ell(c, 3, -7.8, 1.3, 1.3);
    c.strokeStyle = '#5c6a30'; c.lineWidth = 0.5;
    c.beginPath(); c.moveTo(-1, -9.2); c.lineTo(-2, -12); c.moveTo(1, -9.2); c.lineTo(2, -12); c.stroke();
  };

  /* A mayfly nymph: leafy gills down both sides that flutter, three long
     tails, and a neat flat head. */
  S.mayfly_nymph = function (c, t, o) {
    legs(c, '#8a7444', 1, 3, -5.2, 2.3, 7.2, t, 7);
    /* three tails */
    c.strokeStyle = '#8a7444'; c.lineWidth = 0.6;
    for (var q = -1; q <= 1; q++) {
      c.beginPath(); c.moveTo(q * 0.4, 6.6);
      c.quadraticCurveTo(q * 2.2 + Math.sin(t * 3 + q) * 0.6, 10.6, q * 3.4, 14.6); c.stroke();
    }
    /* the gills, fluttering */
    c.fillStyle = 'rgba(196,170,118,0.85)';
    for (var g = 0; g < 6; g++) {
      var gy = -0.6 + g * 1.25, fl = Math.sin(t * 16 + g * 0.9) * 0.4;
      for (var s = -1; s <= 1; s += 2) ell(c, s * (2.7 + fl), gy, 1.3, 0.75, s * 0.5);
    }
    /* body */
    c.fillStyle = '#a68e58';
    c.beginPath();
    c.moveTo(-2.4, -3); c.quadraticCurveTo(-2.6, 3, -0.8, 7); c.lineTo(0.8, 7); c.quadraticCurveTo(2.6, 3, 2.4, -3); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(110,90,50,0.6)'; c.lineWidth = 0.4;
    for (var r = 0; r < 5; r++) { c.beginPath(); c.moveTo(-2.1, -0.8 + r * 1.5); c.lineTo(2.1, -0.8 + r * 1.5); c.stroke(); }
    c.fillStyle = '#937c4a'; ell(c, 0, -4.4, 2.8, 2.4);
    c.fillStyle = '#b39b62'; for (var s2 = -1; s2 <= 1; s2 += 2) ell(c, s2 * 1.3, -3.4, 1.2, 2.2, s2 * 0.3);
    c.fillStyle = '#a68e58'; ell(c, 0, -7.4, 3, 2);
    c.fillStyle = '#2a2418'; ell(c, -2, -7.8, 0.9, 0.9); ell(c, 2, -7.8, 0.9, 0.9);
    c.strokeStyle = '#8a7444'; c.lineWidth = 0.45;
    c.beginPath(); c.moveTo(-0.8, -9.2); c.lineTo(-2.2, -12.4); c.moveTo(0.8, -9.2); c.lineTo(2.2, -12.4); c.stroke();
  };

  /* A caddis larva in its case: a tube of bits of plant (or of sand), and
     only the head and legs poking out of the front. */
  S.caddis_larva = function (c, t, o) {
    var k = Math.sin(t * 5) * 0.8;
    /* the head and legs out of the front */
    c.strokeStyle = '#4a3a22'; c.lineWidth = 1; c.lineCap = 'round';
    for (var s = -1; s <= 1; s += 2) {
      for (var i = 0; i < 3; i++) {
        c.beginPath(); c.moveTo(s * 1, -8 + i * 0.9);
        c.lineTo(s * (4.6 + i * 0.4), -10 + i * 1.6 + (s > 0 ? k : -k)); c.stroke();
      }
    }
    c.fillStyle = '#e8dcb8'; ell(c, 0, -8.4, 2, 1.6);
    c.fillStyle = '#3e3020'; ell(c, 0, -10.2, 1.7, 1.6);
    /* the case */
    if (o.sand) {
      c.fillStyle = '#b8a27a';
      c.beginPath(); c.moveTo(-3.2, -8); c.lineTo(3.2, -8); c.lineTo(2.4, 11); c.lineTo(-2.4, 11); c.closePath(); c.fill();
      var cols = ['#cdb98f', '#9e8a64', '#d9caa6', '#8f7c58'];
      for (var g = 0; g < 26; g++) {
        var u = (g * 0.618) % 1, v = (g * 0.37) % 1;
        c.fillStyle = cols[g % 4];
        ell(c, -2.6 + u * 5.2 * (1 - v * 0.2), -7 + v * 17.5, 0.9, 0.8);
      }
    } else {
      var pc = ['#6f6a3a', '#8a7a46', '#5d6e36', '#a08a52', '#77723e'];
      for (var p = 0; p < 9; p++) {
        c.fillStyle = pc[p % 5];
        c.save(); c.translate(((p * 7) % 5 - 2) * 0.5, -6.4 + p * 2.1); c.rotate(((p * 13) % 7 - 3) * 0.18);
        c.fillRect(-3.6, -1.1, 7.2, 2.4);
        c.restore();
      }
    }
  };

  /* A tadpole: a round body and a long finned tail that waves. Some have
     their back legs coming. */
  S.tadpole = function (c, t, o) {
    var ph = t * (o.swim ? 12 : 4), amp = o.swim ? 2.4 : 0.8;
    c.save(); c.scale(o.big ? 1.12 : 1, o.big ? 1.12 : 1);
    /* the tail, a fin round a muscle */
    var n = 10;
    c.fillStyle = 'rgba(120,110,72,0.45)';
    c.beginPath();
    for (var i = 0; i <= n; i++) { var u = i / n; c.lineTo(Math.sin(ph - u * 3) * amp * u + 2.6 * (1 - u), 3 + u * 13); }
    for (i = n; i >= 0; i--) { u = i / n; c.lineTo(Math.sin(ph - u * 3) * amp * u - 2.6 * (1 - u), 3 + u * 13); }
    c.closePath(); c.fill();
    c.strokeStyle = '#4e4a30'; c.lineWidth = 1.6; c.lineCap = 'round';
    c.beginPath();
    for (i = 0; i <= n; i++) { u = i / n; var x = Math.sin(ph - u * 3) * amp * u, y = 3 + u * 12; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
    c.stroke();
    /* back legs, if it has them yet */
    if (o.legs) {
      c.strokeStyle = '#4a4630'; c.lineWidth = 1.1;
      for (var s = -1; s <= 1; s += 2) {
        c.beginPath(); c.moveTo(s * 1.6, 3.6); c.lineTo(s * 4, 5.4); c.lineTo(s * 3.2, 8.2); c.stroke();
      }
    }
    /* the round body */
    c.fillStyle = '#4f4b30'; ell(c, 0, -2, 5.2, 6.2);
    c.fillStyle = 'rgba(150,140,90,0.35)'; ell(c, -1.4, -3.6, 2.2, 2.4);
    c.fillStyle = 'rgba(210,200,150,0.6)';
    for (var d = 0; d < 6; d++) ell(c, -3 + (d * 1.7) % 6, -5 + (d * 2.3) % 7, 0.35, 0.35);
    c.fillStyle = '#1c1a12'; ell(c, -2.6, -5.6, 0.9, 0.9); ell(c, 2.6, -5.6, 0.9, 0.9);
    c.restore();
  };

  /* A flatworm: a soft flat ribbon with a spade-shaped head, two eyespots
     that look cross-eyed, and edges that ripple as it glides. */
  S.flatworm = function (c, t, o) {
    var r = Math.sin(t * 3) * 0.4;
    c.fillStyle = '#6e5844';
    c.beginPath();
    c.moveTo(0, -11);
    c.quadraticCurveTo(2, -10.6, 3.6, -9.4);   /* the little ear */
    c.quadraticCurveTo(2.4 + r, -7.6, 2.8, -6);
    c.bezierCurveTo(3.4 - r, 0, 2.6 + r, 7, 0, 11);
    c.bezierCurveTo(-2.6 - r, 7, -3.4 + r, 0, -2.8, -6);
    c.quadraticCurveTo(-2.4 - r, -7.6, -3.6, -9.4);
    c.quadraticCurveTo(-2, -10.6, 0, -11);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(160,130,100,0.35)'; ell(c, 0, 0.5, 1.2, 5);
    /* the eyespots, in pale patches */
    c.fillStyle = '#e6dccb'; ell(c, -1.1, -8.4, 0.9, 0.8); ell(c, 1.1, -8.4, 0.9, 0.8);
    c.fillStyle = '#1a1410'; ell(c, -0.85, -8.35, 0.45, 0.45); ell(c, 0.85, -8.35, 0.45, 0.45);
  };

  /* A water mite: a round red ball scurrying on eight legs. */
  S.water_mite = function (c, t, o) {
    c.strokeStyle = '#9a1f18'; c.lineWidth = 0.9; c.lineCap = 'round';
    for (var s = -1; s <= 1; s += 2) {
      for (var i = 0; i < 4; i++) {
        var a = (-0.9 + i * 0.6) , k = Math.sin(t * 14 + i * 1.6 + (s > 0 ? 0 : 1.3)) * 0.25;
        c.beginPath(); c.moveTo(s * 3, -1.5 + i * 1.1);
        c.lineTo(s * (3 + Math.cos(a + k) * 4.4), -1.5 + i * 1.1 + Math.sin(a + k) * 4.4); c.stroke();
      }
    }
    c.fillStyle = '#d0281c'; ell(c, 0, 0, 4.4, 4.8);
    c.fillStyle = '#ef5a45'; ell(c, -1.3, -1.6, 1.8, 1.6);
    c.fillStyle = '#3a0c08'; ell(c, -1.2, -4, 0.45, 0.45); ell(c, 1.2, -4, 0.45, 0.45);
  };

  /* A water sowbug: flat and grey-brown in neat plates, seven pairs of
     legs, long feelers, and two forked prongs at the back. */
  S.water_sowbug = function (c, t, o) {
    legs(c, '#6a6152', 0.8, 7, -5.8, 1.7, 6.6, t, 8);
    c.strokeStyle = '#6a6152'; c.lineWidth = 0.6;
    c.beginPath(); c.moveTo(-1, -7.6); c.quadraticCurveTo(-4, -11, -5.6, -14); c.moveTo(1, -7.6); c.quadraticCurveTo(4, -11, 5.6, -14); c.stroke();
    c.beginPath(); c.moveTo(-1, 6.6); c.lineTo(-2.6, 10.4); c.moveTo(1, 6.6); c.lineTo(2.6, 10.4); c.stroke();
    c.fillStyle = '#857b69';
    c.beginPath();
    c.moveTo(0, -8.4); c.quadraticCurveTo(4.4, -7.6, 4.2, -1); c.quadraticCurveTo(4, 5.4, 0, 7.4);
    c.quadraticCurveTo(-4, 5.4, -4.2, -1); c.quadraticCurveTo(-4.4, -7.6, 0, -8.4); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(80,72,60,0.7)'; c.lineWidth = 0.5;
    for (var r = 0; r < 8; r++) { var y = -6.2 + r * 1.7, hw = 3.9 - Math.abs(r - 3) * 0.3; c.beginPath(); c.moveTo(-hw, y); c.lineTo(hw, y); c.stroke(); }
    c.fillStyle = 'rgba(180,170,150,0.35)'; ell(c, 0, -1, 1.2, 5.6);
    c.fillStyle = '#2c2820'; ell(c, -1.6, -7.2, 0.5, 0.5); ell(c, 1.6, -7.2, 0.5, 0.5);
  };

  /* A water tiger: a long pale hunter in segments, with a flat head and
     two great curved jaws, and two little tails. */
  S.water_tiger = function (c, t, o) {
    var strike = o.strike || 0;
    legs(c, '#7a6a4a', 0.9, 3, -5, 2, 7.4, t, 3);
    c.strokeStyle = '#8a7650'; c.lineWidth = 0.7;
    c.beginPath(); c.moveTo(-0.5, 11); c.lineTo(-1.6, 14.4); c.moveTo(0.5, 11); c.lineTo(1.6, 14.4); c.stroke();
    /* the segments */
    c.fillStyle = '#b8a17a';
    for (var i = 0; i < 9; i++) {
      var y = -5 + i * 1.8, hw = 2.6 - Math.max(0, i - 3) * 0.3;
      ell(c, 0, y, hw, 1.2);
    }
    c.fillStyle = 'rgba(120,100,66,0.6)';
    for (i = 0; i < 9; i++) ell(c, 0, -5 + i * 1.8, 0.7, 0.5);
    /* the head and jaws */
    c.fillStyle = '#a58c62'; ell(c, 0, -7.6, 3.1, 2.4);
    c.strokeStyle = '#4a3a22'; c.lineWidth = 1; c.lineCap = 'round';
    var open = 0.5 + strike * 0.6;
    for (var s = -1; s <= 1; s += 2) {
      c.beginPath(); c.moveTo(s * 1.4, -9.4);
      c.quadraticCurveTo(s * (3.6 + open * 2), -12.6 - strike * 1.5, s * (0.6 + open * 0.8), -14.6 - strike * 1.5); c.stroke();
    }
    c.fillStyle = '#2a2014'; ell(c, -2.2, -8.4, 0.6, 0.6); ell(c, 2.2, -8.4, 0.6, 0.6);
  };

  /* little bits of pond weed that come up in the net with them */
  function weed(c, w, t) {
    if (w.kind === 'duck') {
      c.fillStyle = '#6fbf4a'; ell(c, 0, 0, 2.6, 2.1); ell(c, 2.6, 1.2, 2, 1.6);
      c.fillStyle = '#8ad35f'; ell(c, -0.6, -0.5, 1.1, 0.8);
      return;
    }
    if (w.kind === 'leaf') {
      c.fillStyle = 'rgba(120,86,46,0.75)';
      c.beginPath(); c.moveTo(0, -7); c.quadraticCurveTo(5, -1, 0, 7); c.quadraticCurveTo(-5, -1, 0, -7); c.fill();
      c.strokeStyle = 'rgba(80,56,30,0.6)'; c.lineWidth = 0.6;
      c.beginPath(); c.moveTo(0, -6); c.lineTo(0, 6.5); c.stroke();
      return;
    }
    /* a sprig of waterweed: a stem with little leaves in rings */
    c.strokeStyle = '#3f7d34'; c.lineWidth = 1; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, -12); c.quadraticCurveTo(1.5, 0, 0, 12); c.stroke();
    c.fillStyle = '#5a9e45';
    for (var i = 0; i < 7; i++) {
      var y = -10 + i * 3.4;
      for (var s = -1; s <= 1; s += 2) {
        c.save(); c.translate(0.3, y); c.rotate(s * 0.9);
        ell(c, 0, -2.2, 0.9, 2.2);
        c.restore();
      }
    }
  }

  GG.PondArt = {
    shapes: S,
    has: function (id) { return !!S[id]; },
    /* x, y is its middle; ang is where it is heading; s is the scale */
    draw: function (c, id, x, y, s, ang, t, o) {
      var fn = S[id];
      if (!fn) return;
      c.save();
      c.translate(x, y);
      if (ang != null) c.rotate(ang + Math.PI / 2);
      c.scale(s, s);
      fn(c, t || 0, o || {});
      c.restore();
    },
    weed: function (c, w, x, y, s, t) {
      c.save(); c.translate(x, y); c.rotate(w.a || 0); c.scale(s, s);
      weed(c, w, t || 0);
      c.restore();
    }
  };
})(window.GG = window.GG || {});
