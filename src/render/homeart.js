/* v1.20 - the art for decorating the cottage: wallpapers, floors, rugs,
   quilts, curtains and the things she can put down or hang up.

   The first option of each kind ('cream', 'honey', 'blue', 'pink', 'none')
   is drawn with EXACTLY the same calls as the v1.19 cottage, so a room she
   has never decorated is pixel-for-pixel what it was. Everything else is
   free to be bright.

   Room geometry comes from GG.House (W 560, H 440, FLOOR 112). Things are
   drawn with (x, y) at the middle of their base, like the animals. */
(function (GG) {
  'use strict';
  var ell = GG.dr.ell0;
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;

  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function starPath(c, x, y, R, r, n, rot) {
    n = n || 5; rot = rot == null ? -Math.PI / 2 : rot;
    c.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var a = rot + i * Math.PI / n, d = (i % 2) ? r : R;
      if (i) c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); else c.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
    }
    c.closePath();
  }
  function star(c, x, y, R, r) { starPath(c, x, y, R, r || R * 0.45); c.fill(); }
  function shadow(c, x, y, rx, ry) { c.fillStyle = 'rgba(60,35,15,0.16)'; ell(c, x, y, rx, ry || rx * 0.3); }
  function flower5(c, x, y, r, petal, mid) {
    c.fillStyle = petal;
    for (var k = 0; k < 5; k++) { var a = k * TAU / 5 - Math.PI / 2; circ(c, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.78); }
    c.fillStyle = mid; circ(c, x, y, r * 0.62);
  }
  function leafShape(c, x, y, len, wid, ang) {
    c.save(); c.translate(x, y); c.rotate(ang);
    pen(c, 0, 0);
    c.quadraticCurveTo(len * 0.5, -wid, len, 0);
    c.quadraticCurveTo(len * 0.5, wid, 0, 0);
    c.fill(); c.restore();
  }
  var RAINBOW = ['#ff6f7d', '#ffa552', '#ffd84d', '#7ed66b', '#5fbdf0', '#8f86ea', '#d58ce8'];
  var PASTEL = ['#ffc2c9', '#ffdcb5', '#fff3a8', '#c9f2b8', '#bfe4fb', '#d6ccfb', '#f4c9f1'];

  var A = GG.HomeArt = {};

  /* ================= walls ================= */
  /* the paper itself, over any rectangle (the room's back wall or a swatch) */
  A.wallPattern = function (c, id, x0, y0, w, h) {
    var o = GG.HOME_DECOR.byId.wall[id] || GG.HOME_DECOR.wall[0];
    var x, y, i, k;
    c.save();
    c.beginPath(); c.rect(x0, y0, w, h); c.clip();
    if (id === 'cream' || !o.base && id !== 'rainbow') {
      rect(c, '#e9d3b4', x0, y0, w, h);
      c.fillStyle = '#dfc6a2';
      for (x = x0; x < x0 + w; x += 26) c.fillRect(x, y0, 1.5, h);
    } else if (id === 'rainbow') {
      var bh = h / PASTEL.length;
      for (i = 0; i < PASTEL.length; i++) { rect(c, PASTEL[i], x0, y0 + i * bh, w, bh + 0.6); }
      c.fillStyle = 'rgba(255,255,255,0.85)';
      for (x = x0 + 30, k = 0; x < x0 + w + 40; x += 110, k++) {
        var cy = y0 + h * (k % 2 ? 0.34 : 0.62);
        ell(c, x, cy, 16, 6); ell(c, x + 10, cy - 4, 10, 6); ell(c, x - 9, cy - 2, 8, 5);
      }
    } else {
      rect(c, o.base, x0, y0, w, h);
      if (id === 'mint' || id === 'sky') {
        c.fillStyle = o.line;
        for (x = x0; x < x0 + w; x += 26) c.fillRect(x, y0, 1.5, h);
        c.fillStyle = 'rgba(255,255,255,0.22)';
        for (x = x0 + 4; x < x0 + w; x += 26) c.fillRect(x, y0, 5, h);
      } else if (id === 'sunny' || id === 'candy') {
        c.fillStyle = o.stripe;
        for (x = x0; x < x0 + w; x += 24) c.fillRect(x, y0, 11, h);
        c.fillStyle = 'rgba(255,255,255,0.55)';
        for (x = x0 + 16; x < x0 + w; x += 24) c.fillRect(x, y0, 2, h);
      } else if (id === 'dots') {
        c.fillStyle = o.dot;
        for (y = y0 + 8, k = 0; y < y0 + h + 6; y += 16, k++)
          for (x = x0 + (k % 2) * 11 + 4; x < x0 + w + 6; x += 22) circ(c, x, y, 3.6);
      } else if (id === 'flowers') {
        var pc = ['#ff8fb1', '#7ec8f2', '#c49af0', '#ffb45c'];
        for (y = y0 + 12, k = 0; y < y0 + h + 10; y += 24, k++)
          for (x = x0 + (k % 2) * 16 + 8, i = k; x < x0 + w + 10; x += 32, i++) {
            c.fillStyle = '#8fd07a'; leafShape(c, x + 2, y + 3, 9, 3, 0.5); leafShape(c, x - 2, y + 3, 9, 3, 2.6);
            flower5(c, x, y, 3.2, pc[i % 4], '#ffe066');
          }
      } else if (id === 'stars') {
        var g = c.createLinearGradient(0, y0, 0, y0 + h);
        g.addColorStop(0, '#34408f'); g.addColorStop(1, '#5a63c0');
        rect(c, g, x0, y0, w, h);
        for (y = y0 + 10, k = 0; y < y0 + h + 8; y += 22, k++)
          for (x = x0 + (k % 2) * 17 + 8, i = k; x < x0 + w + 8; x += 34, i++) {
            c.fillStyle = i % 3 ? '#ffe36b' : '#fff6c4';
            star(c, x, y, i % 3 ? 4.6 : 3.2);
            c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, x + 11, y + 9, 0.9);
          }
        c.fillStyle = '#fff6c4';
        for (x = x0 + 60; x < x0 + w; x += 190) { circ(c, x, y0 + h * 0.4, 8); c.fillStyle = g; circ(c, x + 4, y0 + h * 0.4 - 3, 7); c.fillStyle = '#fff6c4'; }
      } else if (id === 'leaves') {
        for (y = y0 + 10, k = 0; y < y0 + h + 12; y += 22, k++)
          for (x = x0 + (k % 2) * 15 + 6, i = k; x < x0 + w + 12; x += 30, i++) {
            c.fillStyle = i % 2 ? '#8fd46b' : '#63bb5a';
            leafShape(c, x, y, 13, 4.5, -0.6 + (i % 3) * 0.3);
            c.fillStyle = 'rgba(255,255,255,0.35)'; leafShape(c, x + 1, y - 0.5, 10, 1.2, -0.6 + (i % 3) * 0.3);
          }
      } else if (id === 'gingham') {
        c.fillStyle = o.check;
        for (x = x0; x < x0 + w; x += 20) c.fillRect(x, y0, 10, h);
        for (y = y0; y < y0 + h; y += 20) c.fillRect(x0, y, w, 10);
      } else if (id === 'panel') {
        for (x = x0, i = 0; x < x0 + w; x += 22, i++) {
          c.fillStyle = i % 3 === 0 ? '#bf8454' : i % 3 === 1 ? '#b3784a' : '#c28a5b';
          c.fillRect(x, y0, 22, h);
          rect(c, o.line, x, y0, 1.6, h);
          c.fillStyle = 'rgba(90,50,20,0.16)';
          c.fillRect(x + 7 + (i * 5) % 9, y0 + (i * 13) % 30, 1, h * 0.5);
        }
        rect(c, 'rgba(255,230,190,0.18)', x0, y0, w, h * 0.3);
      }
    }
    c.restore();
  };

  /* the whole back wall of the room, skirting and picture rail included */
  A.wall = function (c, id) {
    var W = GG.House.W, FLOOR = GG.House.FLOOR, i;
    if (id === 'cream') {
      /* v1.19, call for call */
      c.fillStyle = '#e9d3b4';
      c.fillRect(0, 0, W, FLOOR);
      c.fillStyle = '#dfc6a2';
      for (i = 0; i < W; i += 26) c.fillRect(i, 0, 1.5, FLOOR - 8);
      c.fillStyle = '#b98f63';
      c.fillRect(0, FLOOR - 8, W, 8);
      c.fillStyle = '#d2b48c';
      c.fillRect(0, 0, W, 6);
      return;
    }
    A.wallPattern(c, id, 0, 0, W, FLOOR);
    /* a soft light from the window side, and a shade under the rail */
    var g = c.createLinearGradient(0, 0, 0, FLOOR);
    g.addColorStop(0, 'rgba(0,0,0,0.07)'); g.addColorStop(0.15, 'rgba(0,0,0,0)');
    g.addColorStop(0.8, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.08)');
    rect(c, g, 0, 0, W, FLOOR);
    c.fillStyle = id === 'panel' ? '#7f4f2c' : '#ffffff';
    c.fillRect(0, FLOOR - 8, W, 8);
    c.fillStyle = id === 'panel' ? '#6b4122' : 'rgba(0,0,0,0.1)';
    c.fillRect(0, FLOOR - 8, W, 1.5);
    c.fillStyle = id === 'panel' ? '#d9a16c' : '#ffffff';
    c.fillRect(0, 0, W, 6);
    rect(c, 'rgba(0,0,0,0.08)', 0, 6, W, 1.5);
  };

  /* ================= floors ================= */
  function boards(c, x0, y0, w, h, base, line, vary) {
    c.fillStyle = base;
    c.fillRect(x0, y0, w, h);
    var y, row, bx;
    if (vary) {
      for (row = 0; y0 + row * 18 < y0 + h; row++) {
        for (bx = (row % 2) * 46 - 92, y = 0; bx < x0 + w; bx += 92, y++) {
          var v = ((row * 7 + y * 13) % 5) / 5;
          c.fillStyle = v > 0.5 ? 'rgba(255,255,255,' + (0.05 + (v - 0.5) * 0.12).toFixed(3) + ')' : 'rgba(80,40,10,' + (0.02 + v * 0.1).toFixed(3) + ')';
          c.fillRect(x0 + bx, y0 + row * 18, 92, 18);
        }
      }
    }
    c.fillStyle = line;
    for (y = y0 + 18; y < y0 + h; y += 18) c.fillRect(x0, y, w, 1.5);
    for (row = 0; y0 + row * 18 < y0 + h; row++) {
      for (bx = (row % 2) * 46; bx < w; bx += 92) c.fillRect(x0 + bx, y0 + row * 18, 1.5, 18);
    }
  }
  A.floorPattern = function (c, id, x0, y0, w, h) {
    var o = GG.HOME_DECOR.byId.floor[id] || GG.HOME_DECOR.floor[0];
    var x, y, i, k;
    c.save();
    c.beginPath(); c.rect(x0, y0, w, h); c.clip();
    if (id === 'honey' || !GG.HOME_DECOR.byId.floor[id]) {
      boards(c, x0, y0, w, h, '#c69a6b', '#b98c5f', false);
    } else if (id === 'dark' || id === 'pale') {
      boards(c, x0, y0, w, h, o.base, o.line, true);
    } else if (id === 'checker' || id === 'bluecheck') {
      var s = 22;
      rect(c, o.a, x0, y0, w, h);
      c.fillStyle = o.b;
      for (y = 0, k = 0; y < h; y += s, k++)
        for (x = (k % 2) * s; x < w; x += s * 2) c.fillRect(x0 + x, y0 + y, s, s);
      c.fillStyle = 'rgba(255,255,255,0.35)';
      for (y = 0; y < h; y += s) c.fillRect(x0, y0 + y, w, 1);
    } else if (id === 'hex') {
      rect(c, '#e9a22c', x0, y0, w, h);
      var r = 12, hw = r * Math.sqrt(3);
      for (y = 0, k = 0; y < h + r * 2; y += r * 1.5, k++)
        for (x = (k % 2) * hw / 2; x < w + hw; x += hw) {
          c.fillStyle = ((k + Math.floor(x / hw)) % 3) ? o.a : o.b;
          c.beginPath();
          for (i = 0; i < 6; i++) {
            var a = Math.PI / 6 + i * Math.PI / 3;
            var px = x0 + x + Math.cos(a) * (r - 1.2), py = y0 + y + Math.sin(a) * (r - 1.2);
            if (i) c.lineTo(px, py); else c.moveTo(px, py);
          }
          shut(c);
          c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, x0 + x - 3, y0 + y - 4, 3.5, 1.6);
        }
    } else if (id === 'carpet' || id === 'grass') {
      rect(c, o.base, x0, y0, w, h);
      var g = c.createLinearGradient(0, y0, 0, y0 + h);
      g.addColorStop(0, 'rgba(0,0,0,0.06)'); g.addColorStop(1, 'rgba(255,255,255,0.08)');
      rect(c, g, x0, y0, w, h);
      for (i = 0; i < (w * h) / 60; i++) {
        var sx = x0 + (i * 37.7) % w, sy = y0 + ((i * 53.3) % h + (i * 0.37) % 7) % h;
        c.fillStyle = (i % 3) ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.08)';
        if (id === 'grass') { c.fillRect(sx, sy, 1, 3); c.fillRect(sx + 1.5, sy + 0.5, 1, 2.5); }
        else c.fillRect(sx, sy, 1.4, 1.4);
      }
      if (id === 'grass') {
        for (i = 0; i < (w * h) / 1400; i++) {
          var fx = x0 + (i * 71.3) % w, fy = y0 + (i * 97.1) % h;
          flower5(c, fx, fy, 1.6, i % 2 ? '#ffffff' : '#fff27a', '#ffcf3a');
        }
      }
    } else if (id === 'stone') {
      rect(c, '#a79f91', x0, y0, w, h);
      var shades = ['#d3cdc0', '#c6bfb0', '#dbd5c9', '#cbc3b3', '#bfb8aa'];
      for (y = 0, k = 0; y < h; y += 30, k++) {
        for (x = -((k * 23) % 40), i = 0; x < w; i++) {
          var fw = 38 + ((i * 17 + k * 11) % 26);
          c.fillStyle = shades[(i + k * 2) % shades.length];
          GG.roundRect(c, x0 + x + 1.5, y0 + y + 1.5, fw - 3, 27, 4); c.fill();
          rect(c, 'rgba(255,255,255,0.25)', x0 + x + 4, y0 + y + 3, fw - 12, 2);
          x += fw;
        }
      }
    }
    c.restore();
  };
  A.floor = function (c, id) {
    var H = GG.House;
    if (id === 'honey') {
      /* v1.19, call for call */
      c.save();
      c.beginPath(); c.rect(0, H.FLOOR, H.W, H.H - H.FLOOR); c.clip();
      boards(c, 0, H.FLOOR, H.W, H.H - H.FLOOR, '#c69a6b', '#b98c5f', false);
      c.restore();
      return;
    }
    A.floorPattern(c, id, 0, H.FLOOR, H.W, H.H - H.FLOOR);
    /* a little warmth by the back wall */
    var g = c.createLinearGradient(0, H.FLOOR, 0, H.FLOOR + 40);
    g.addColorStop(0, 'rgba(60,30,10,0.16)'); g.addColorStop(1, 'rgba(60,30,10,0)');
    rect(c, g, 0, H.FLOOR, H.W, 40);
  };

  /* ================= rugs (centred on cx, cy; s scales) ================= */
  A.rug = function (c, id, cx, cy, s) {
    s = s || 1;
    var i, a;
    if (id === 'none') return;
    if (id === 'blue' || !GG.HOME_DECOR.byId.rug[id]) {
      if (s === 1) {
        /* v1.19, call for call */
        c.fillStyle = '#8fc7d8';
        c.beginPath(); c.ellipse(cx, cy, 74, 44, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#a9d9e6';
        c.beginPath(); c.ellipse(cx, cy, 56, 32, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#8fc7d8';
        c.beginPath(); c.ellipse(cx, cy, 34, 19, 0, 0, Math.PI * 2); c.fill();
        return;
      }
      c.fillStyle = '#8fc7d8'; ell(c, cx, cy, 74 * s, 44 * s);
      c.fillStyle = '#a9d9e6'; ell(c, cx, cy, 56 * s, 32 * s);
      c.fillStyle = '#8fc7d8'; ell(c, cx, cy, 34 * s, 19 * s);
      return;
    }
    c.save(); c.translate(cx, cy); c.scale(s, s);
    if (id === 'rag') {
      var rc = ['#e8505b', '#ffc93c', '#3fb6a8', '#ff8fb1', '#7cc95a', '#5a8fe0', '#ffa552'];
      for (i = 0; i < 7; i++) { c.fillStyle = rc[i]; ell(c, 0, 0, 70 - i * 10, 42 - i * 6); }
      nib(c, 'rgba(255,255,255,0.45)', 1); c.setLineDash([3, 3]);
      for (i = 0; i < 6; i++) { c.beginPath(); c.ellipse(0, 0, 65 - i * 10, 39 - i * 6, 0, 0, TAU); c.stroke(); }
      c.setLineDash([]);
    } else if (id === 'rainbow') {
      c.save(); GG.roundRect(c, -70, -40, 140, 80, 12); c.clip();
      for (i = 0; i < 7; i++) { rect(c, RAINBOW[i], -70, -40 + i * 80 / 7, 140, 80 / 7 + 0.5); }
      rect(c, 'rgba(255,255,255,0.2)', -70, -40, 140, 14);
      c.restore();
      c.fillStyle = '#fff4e0';
      for (i = 0; i < 12; i++) { c.fillRect(-76, -37 + i * 6.6, 6, 1.6); c.fillRect(70, -37 + i * 6.6, 6, 1.6); }
    } else if (id === 'flower') {
      for (i = 0; i < 6; i++) {
        a = i * TAU / 6;
        c.fillStyle = i % 2 ? '#ff8fb1' : '#ffa8c6';
        c.save(); c.translate(Math.cos(a) * 36, Math.sin(a) * 21); c.rotate(Math.atan2(Math.sin(a) * 0.6, Math.cos(a)));
        ell(c, 0, 0, 30, 17); c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, 6, -3, 14, 5); c.restore();
      }
      c.fillStyle = '#ffd23f'; ell(c, 0, 0, 26, 16);
      c.fillStyle = '#f5a623';
      for (i = 0; i < 9; i++) circ(c, Math.cos(i * 2.4) * (i * 2), Math.sin(i * 2.4) * (i * 1.2), 1.8);
    } else if (id === 'ladybug') {
      nib(c, '#2b2226', 2.4); c.lineCap = 'round';
      pen(c, -78, -8); c.quadraticCurveTo(-92, -24, -86, -34); c.moveTo(-78, 8); c.quadraticCurveTo(-94, 18, -90, 30); c.stroke();
      c.fillStyle = '#2b2226'; ell(c, -64, 0, 20, 18);
      c.fillStyle = '#ffffff'; circ(c, -72, -7, 4.5); circ(c, -72, 7, 4.5);
      c.fillStyle = '#e8343f'; ell(c, 6, 0, 66, 40);
      c.fillStyle = '#ff6770'; ell(c, 0, -14, 46, 14);
      rect(c, '#2b2226', -58, -1.5, 128, 3);
      var sp = [[-30, -20, 9], [10, -24, 8], [42, -14, 8], [-30, 20, 9], [10, 24, 8], [42, 14, 8]];
      for (i = 0; i < sp.length; i++) ell(c, sp[i][0], sp[i][1], sp[i][2], sp[i][2] * 0.75);
    } else if (id === 'bee') {
      c.fillStyle = 'rgba(255,255,255,0.85)'; ell(c, -10, -34, 26, 14); ell(c, 16, -34, 22, 12);
      c.save(); c.beginPath(); c.ellipse(0, 0, 66, 38, 0, 0, TAU); c.clip();
      rect(c, '#ffd23f', -70, -40, 140, 80);
      c.fillStyle = '#35291f';
      for (i = -2; i <= 1; i++) c.fillRect(i * 28 + 4, -40, 13, 80);
      rect(c, 'rgba(255,255,255,0.25)', -70, -32, 140, 10);
      c.restore();
      c.fillStyle = '#35291f'; ell(c, 70, 0, 18, 16);
      c.fillStyle = '#ffffff'; circ(c, 76, -5, 3.5);
      nib(c, '#35291f', 2); c.lineCap = 'round';
      pen(c, 80, -10); c.quadraticCurveTo(92, -22, 90, -28); c.stroke();
    } else if (id === 'leaf') {
      var lg = c.createLinearGradient(-70, 0, 70, 0);
      lg.addColorStop(0, '#5cbf62'); lg.addColorStop(1, '#8edc6f');
      c.fillStyle = lg;
      pen(c, -74, 6);
      c.quadraticCurveTo(-20, -60, 74, -4); c.quadraticCurveTo(10, 56, -74, 6); c.fill();
      nib(c, '#cdf5b0', 2.4); c.lineCap = 'round';
      pen(c, -70, 5); c.quadraticCurveTo(0, -4, 70, -4); c.stroke();
      c.lineWidth = 1.5;
      for (i = -3; i <= 3; i++) {
        var vx = i * 17;
        pen(c, vx, -2); c.lineTo(vx + 14, -22 + Math.abs(i) * 3);
        c.moveTo(vx, -2); c.lineTo(vx + 12, 20 - Math.abs(i) * 3); c.stroke();
      }
    } else if (id === 'star') {
      c.save(); c.scale(1, 0.62);
      c.fillStyle = '#ffa52e'; star(c, 0, 4, 74, 34);
      c.fillStyle = '#ffd84d'; star(c, 0, 4, 64, 28);
      c.fillStyle = '#fff09a'; star(c, 0, 4, 34, 15);
      c.restore();
    }
    c.restore();
  };

  /* ================= the quilt on her bed ================= */
  A.quilt = function (c, id, B) {
    var qx = B.x0 + 3, qy = B.y0 + 20, qw = B.x1 - B.x0 - 6, qh = B.y1 - B.y0 - 23, q, i, j;
    if (id === 'pink' || !GG.HOME_DECOR.byId.quilt[id]) {
      /* v1.19, call for call */
      c.fillStyle = '#e07f9c';
      GG.roundRect(c, B.x0 + 3, B.y0 + 20, B.x1 - B.x0 - 6, B.y1 - B.y0 - 23, 5); c.fill();
      c.fillStyle = '#f09cb4';
      GG.roundRect(c, B.x0 + 3, B.y0 + 20, B.x1 - B.x0 - 6, 9, 3); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.35)';
      for (q = 0; q < 3; q++) c.fillRect(B.x0 + 8 + q * 13, B.y0 + 40, 2, B.y1 - B.y0 - 48);
      return;
    }
    var o = GG.HOME_DECOR.byId.quilt[id];
    c.save();
    GG.roundRect(c, qx, qy, qw, qh, 5); c.clip();
    if (id === 'sunny' || id === 'sky') {
      rect(c, o.a, qx, qy, qw, qh);
      c.fillStyle = o.b;
      for (j = 0; j < 5; j++) for (i = 0; i < 4; i++) if ((i + j) % 2) c.fillRect(qx + i * 18, qy + j * 16, 18, 16);
      for (j = 0; j < 5; j++) for (i = 0; i < 4; i++) if (!((i + j) % 2)) {
        if (id === 'sunny') flower5(c, qx + 9 + i * 18, qy + 8 + j * 16, 2.6, '#ffffff', '#ff9a3c');
        else { c.fillStyle = '#ffffff'; ell(c, qx + 9 + i * 18, qy + 9 + j * 16, 5, 2.6); ell(c, qx + 11 + i * 18, qy + 7 + j * 16, 3.4, 2.4); }
      }
    } else if (id === 'patch') {
      var pc = ['#ff8fb1', '#ffd23f', '#6fcaf0', '#8fd46b', '#c49af0', '#ffa552'];
      for (j = 0; j < 5; j++) for (i = 0; i < 4; i++) {
        rect(c, pc[(i + j * 3) % pc.length], qx + i * 18, qy + j * 16, 18, 16);
        c.fillStyle = 'rgba(255,255,255,0.3)';
        if ((i + j) % 2) circ(c, qx + 9 + i * 18, qy + 8 + j * 16, 2.4); else c.fillRect(qx + 3 + i * 18, qy + 7 + j * 16, 12, 2);
      }
      nib(c, 'rgba(255,255,255,0.7)', 0.8); c.setLineDash([2, 2]);
      for (i = 1; i < 4; i++) { sline(c, qx + i * 18, qy, qx + i * 18, qy + qh); }
      for (j = 1; j < 5; j++) { sline(c, qx, qy + j * 16, qx + qw, qy + j * 16); }
      c.setLineDash([]);
    } else if (id === 'gingham') {
      rect(c, '#f4fff0', qx, qy, qw, qh);
      c.fillStyle = 'rgba(72,178,86,0.4)';
      for (i = 0; i < qw; i += 12) c.fillRect(qx + i, qy, 6, qh);
      for (j = 0; j < qh; j += 12) c.fillRect(qx, qy + j, qw, 6);
    } else if (id === 'stars') {
      rect(c, '#4a58b8', qx, qy, qw, qh);
      for (j = 0; j < 6; j++) for (i = 0; i < 4; i++) {
        c.fillStyle = (i + j) % 3 ? '#ffe36b' : '#ffffff';
        star(c, qx + 9 + i * 18 + (j % 2) * 5, qy + 8 + j * 14, (i + j) % 3 ? 3.8 : 2.4);
      }
    } else if (id === 'rainbow') {
      for (i = 0; i < 7; i++) { rect(c, RAINBOW[i], qx + i * qw / 7, qy, qw / 7 + 0.5, qh); }
    } else if (id === 'ladybug') {
      rect(c, '#ef3e4a', qx, qy, qw, qh);
      c.fillStyle = '#2b2226';
      for (j = 0; j < 5; j++) for (i = 0; i < 4; i++) circ(c, qx + 9 + i * 18 + (j % 2) * 6, qy + 10 + j * 15, 3.6);
    }
    /* the soft fold down its length and the turned-down sheet */
    var sh = c.createLinearGradient(qx, 0, qx + qw, 0);
    sh.addColorStop(0, 'rgba(255,255,255,0.16)'); sh.addColorStop(0.45, 'rgba(255,255,255,0)');
    sh.addColorStop(1, 'rgba(0,0,0,0.08)');
    rect(c, sh, qx, qy, qw, qh);
    c.restore();
    c.fillStyle = '#fffaf2';
    GG.roundRect(c, qx, qy, qw, 10, 3); c.fill();
    c.fillStyle = o && o.a ? o.a : '#ff8fb1';
    if (id === 'patch' || id === 'rainbow') c.fillStyle = '#ffa8c6';
    if (id === 'stars') c.fillStyle = '#ffe36b';
    if (id === 'gingham') c.fillStyle = '#6cc36c';
    if (id === 'ladybug') c.fillStyle = '#2b2226';
    c.fillRect(qx + 2, qy + 7, qw - 4, 1.6);
  };

  /* ================= curtains, round a window at wx, wy (ww x wh) ================= */
  /* v1.342.1: the two curtain panels as subpaths, the same shapes as A.curtain
     draws, so the window's weather can be kept off them */
  A.curtainPath = function (c, id, wx, wy, ww, wh) {
    if (id === 'none' || !GG.HOME_DECOR.byId.curtain[id]) return;
    var top = wy - 9, bot = wy + wh + 12;
    for (var side = -1; side <= 1; side += 2) {
      var ex = side < 0 ? wx - 20 : wx + ww + 20, ix = side < 0 ? wx + 14 : wx + ww - 14;
      var tx = side < 0 ? wx + 1 : wx + ww - 1, ty = wy + wh * 0.62;
      c.moveTo(ex, top); c.lineTo(ix, top);
      c.quadraticCurveTo(ix, ty - 12, tx, ty);
      c.quadraticCurveTo(tx - side * 3, ty + 12, tx + side * 3, bot);
      c.lineTo(ex, bot + 1); c.closePath();
    }
  };
  A.curtain = function (c, id, wx, wy, ww, wh) {
    if (id === 'none' || !GG.HOME_DECOR.byId.curtain[id]) return;
    var o = GG.HOME_DECOR.byId.curtain[id];
    var top = wy - 9, bot = wy + wh + 12;
    function fillPanel(side) {
      /* side -1 = left, 1 = right. Gathered to the edge of the window with a tie-back. */
      var ex = side < 0 ? wx - 20 : wx + ww + 20;      // outer edge
      var ix = side < 0 ? wx + 14 : wx + ww - 14;      // inner edge at the top
      var tx = side < 0 ? wx + 1 : wx + ww - 1;        // pulled in to here at the tie
      var ty = wy + wh * 0.62;
      pen(c, ex, top);
      c.lineTo(ix, top);
      c.quadraticCurveTo(ix, ty - 12, tx, ty);
      c.quadraticCurveTo(tx - side * 3, ty + 12, tx + side * 3, bot);
      c.lineTo(ex, bot + 1);
      c.closePath();
    }
    for (var s = -1; s <= 1; s += 2) {
      c.save();
      fillPanel(s); c.clip();
      var x0 = wx - 24, x1 = wx + ww + 24, x, y, k;
      rect(c, o.a, x0, top, x1 - x0, bot - top + 2);
      if (id === 'redcheck') {
        rect(c, '#ffffff', x0, top, x1 - x0, bot - top + 2);
        c.fillStyle = 'rgba(239,90,100,0.55)';
        for (x = x0; x < x1; x += 8) c.fillRect(x, top, 4, bot - top + 2);
        for (y = top; y < bot + 2; y += 8) c.fillRect(x0, y, x1 - x0, 4);
      } else if (id === 'yellow' || id === 'lace') {
        c.fillStyle = o.b;
        for (y = top + 4, k = 0; y < bot; y += 8, k++) for (x = x0 + (k % 2) * 4; x < x1; x += 8) circ(c, x, y, id === 'lace' ? 1.8 : 1.4);
      } else if (id === 'starry') {
        c.fillStyle = o.b;
        for (y = top + 6, k = 0; y < bot; y += 12, k++) for (x = x0 + (k % 2) * 6; x < x1; x += 12) star(c, x, y, 2.6);
      } else if (id === 'leafy') {
        c.fillStyle = o.b;
        for (y = top + 6, k = 0; y < bot; y += 11, k++) for (x = x0 + (k % 2) * 6; x < x1; x += 12) leafShape(c, x - 3, y, 7, 2.5, -0.5);
      } else if (id === 'pink') {
        c.fillStyle = o.b;
        for (x = x0; x < x1; x += 10) c.fillRect(x, top, 4, bot - top + 2);
      }
      /* folds */
      c.fillStyle = 'rgba(0,0,0,0.1)';
      var ex = s < 0 ? wx - 20 : wx + ww + 20;
      for (k = 1; k <= 3; k++) c.fillRect(ex - s * k * 7.5, top, 2.2, bot - top + 2);
      c.fillStyle = 'rgba(255,255,255,0.22)';
      for (k = 1; k <= 3; k++) c.fillRect(ex - s * (k * 7.5 + 3), top, 1.6, bot - top + 2);
      c.restore();
      if (id === 'pink' || id === 'lace') {
        /* a frilly hem */
        c.fillStyle = id === 'pink' ? '#ffd9e6' : '#ffffff';
        for (x = Math.min(ex, s < 0 ? wx + 6 : ex); x < Math.max(ex, s < 0 ? wx + 6 : wx + ww - 6); x += 5) circ(c, x + 2.5, bot, 2.6);
      }
      /* tie-back */
      c.fillStyle = id === 'starry' ? '#ffe36b' : id === 'leafy' ? '#ffd23f' : '#ffffff';
      var tx = s < 0 ? wx - 1 : wx + ww + 1;
      GG.roundRect(c, s < 0 ? wx - 20 : tx - 2, wy + wh * 0.62 - 3, 22 + 1, 5, 2.5); c.fill();
    }
    /* the pole and its knobs */
    c.fillStyle = '#8a5f36';
    GG.roundRect(c, wx - 26, top - 4, ww + 52, 4, 2); c.fill();
    c.fillStyle = '#e0a86c'; circ(c, wx - 27, top - 2, 3.4); circ(c, wx + ww + 27, top - 2, 3.4);
    /* a scalloped pelmet */
    c.fillStyle = o.a;
    c.fillRect(wx - 22, top, ww + 44, 6);
    for (var px = wx - 22; px < wx + ww + 22; px += 9) circ(c, px + 4.5, top + 6, 4.5);
    rect(c, 'rgba(255,255,255,0.3)', wx - 22, top, ww + 44, 2);
  };

  /* ================= things ================= */
  var ITEM = A.items = {};

  ITEM.plant = function (c, x, y) {
    shadow(c, x, y, 13);
    c.fillStyle = '#2f8a44'; ell(c, x - 8, y - 22, 9, 8); ell(c, x + 8, y - 22, 9, 8);
    c.fillStyle = '#45a857'; ell(c, x, y - 30, 11, 9); ell(c, x - 10, y - 17, 7, 5); ell(c, x + 10, y - 17, 7, 5);
    c.fillStyle = '#6cc66e'; ell(c, x - 3, y - 33, 6, 4); ell(c, x + 6, y - 26, 5, 3);
    c.fillStyle = '#e37b45';
    pen(c, x - 10, y - 14); c.lineTo(x + 10, y - 14); c.lineTo(x + 7.5, y); c.lineTo(x - 7.5, y); shut(c);
    c.fillStyle = '#f39a64'; rr(c, x - 11.5, y - 16, 23, 5, 2);
    rect(c, 'rgba(255,255,255,0.25)', x - 6, y - 11, 2.5, 9);
  };
  ITEM.teddy = function (c, x, y) {
    shadow(c, x, y, 12);
    var b = '#c1834e', l = '#e2b17c';
    c.fillStyle = b; ell(c, x - 7, y - 3, 5, 3.5); ell(c, x + 7, y - 3, 5, 3.5);  // feet
    ell(c, x, y - 10, 9, 8.5);                                                    // body
    ell(c, x - 9, y - 12, 3.2, 5); ell(c, x + 9, y - 12, 3.2, 5);                 // arms
    circ(c, x - 6.5, y - 25, 3.4); circ(c, x + 6.5, y - 25, 3.4);                 // ears
    ell(c, x, y - 19.5, 8, 7.2);                                                  // head
    c.fillStyle = l; ell(c, x, y - 9, 5.5, 5.5); ell(c, x, y - 17, 3.8, 2.8);
    circ(c, x - 6.5, y - 25, 1.6); circ(c, x + 6.5, y - 25, 1.6);
    c.fillStyle = '#3a2618'; circ(c, x - 2.8, y - 21, 1.1); circ(c, x + 2.8, y - 21, 1.1); ell(c, x, y - 18, 1.4, 1);
    c.fillStyle = '#ef4b6a';
    pen(c, x, y - 13.5); c.lineTo(x - 4.5, y - 16); c.lineTo(x - 4.5, y - 11); shut(c);
    pen(c, x, y - 13.5); c.lineTo(x + 4.5, y - 16); c.lineTo(x + 4.5, y - 11); shut(c);
    circ(c, x, y - 13.5, 1.4);
  };
  ITEM.cushions = function (c, x, y) {
    shadow(c, x, y, 20, 5);
    c.fillStyle = '#ff8fb1'; rr(c, x - 19, y - 10, 38, 10, 5);
    c.fillStyle = '#6fcaf0'; rr(c, x - 15, y - 17, 26, 9, 4.5);
    c.fillStyle = '#ffd23f'; rr(c, x - 4, y - 23, 20, 9, 4.5);
    c.fillStyle = 'rgba(255,255,255,0.4)';
    c.fillRect(x - 15, y - 9, 26, 1.8); c.fillRect(x - 11, y - 16, 16, 1.6); c.fillRect(x, y - 22, 11, 1.6);
    c.fillStyle = 'rgba(0,0,0,0.18)'; circ(c, x, y - 5, 1.2); circ(c, x - 2, y - 12.5, 1.1); circ(c, x + 6, y - 18.5, 1.1);
  };
  ITEM.fern = function (c, x, y) {
    shadow(c, x, y, 16);
    var fr = [[-2.5, 26], [-2.0, 30], [-1.55, 34], [-1.1, 30], [-0.7, 26], [-2.2, 20], [-0.95, 20]];
    for (var i = 0; i < fr.length; i++) {
      var a = fr[i][0], L = fr[i][1];
      var ex = x + Math.cos(a) * L, ey = y - 14 + Math.sin(a) * L * 1.05;
      nib(c, '#3f9446', 1.4);
      pen(c, x, y - 14); c.quadraticCurveTo(x + Math.cos(a) * L * 0.5, y - 14 + Math.sin(a) * L * 0.9 - 6, ex, ey); c.stroke();
      c.fillStyle = i % 2 ? '#56b35a' : '#6cc66e';
      for (var k = 1; k <= 6; k++) {
        var t = k / 7;
        var px = x + (ex - x) * t, py = (y - 14) + (ey - (y - 14)) * t - Math.sin(t * Math.PI) * 5;
        var sz = 5.2 * (1 - t * 0.6);
        leafShape(c, px, py, sz, sz * 0.4, a - 1.2);
        leafShape(c, px, py, sz, sz * 0.4, a + 1.2);
      }
    }
    c.fillStyle = '#4e9ad0';
    pen(c, x - 11, y - 15); c.lineTo(x + 11, y - 15); c.lineTo(x + 8, y); c.lineTo(x - 8, y); shut(c);
    c.fillStyle = '#76b8e6'; rr(c, x - 12.5, y - 17, 25, 5, 2);
    c.fillStyle = '#ffffff'; circ(c, x - 3, y - 8, 1.4); circ(c, x + 3, y - 6, 1.4);
  };
  ITEM.sunflower = function (c, x, y, t) {
    shadow(c, x, y, 11);
    nib(c, '#4a9a3e', 2.4);
    pen(c, x, y - 12); c.quadraticCurveTo(x + 3, y - 30, x, y - 44); c.stroke();
    c.fillStyle = '#5cbf52'; leafShape(c, x + 1, y - 26, 12, 4.5, -0.4); leafShape(c, x, y - 21, 11, 4.2, Math.PI + 0.35);
    c.fillStyle = '#ffc928';
    for (var i = 0; i < 12; i++) { var a = i * TAU / 12; c.save(); c.translate(x + Math.cos(a) * 7, y - 46 + Math.sin(a) * 7); c.rotate(a); ell(c, 0, 0, 5, 2.4); c.restore(); }
    c.fillStyle = '#ffe36b';
    for (i = 0; i < 12; i++) { a = i * TAU / 12 + 0.26; c.save(); c.translate(x + Math.cos(a) * 6, y - 46 + Math.sin(a) * 6); c.rotate(a); ell(c, 0, 0, 3.4, 1.5); c.restore(); }
    c.fillStyle = '#7a4a22'; circ(c, x, y - 46, 5);
    c.fillStyle = '#5a3416'; circ(c, x - 1.5, y - 47, 1); circ(c, x + 1.5, y - 45, 1); circ(c, x + 1.8, y - 47.5, 0.8);
    c.fillStyle = '#ffb04a';
    pen(c, x - 9, y - 13); c.lineTo(x + 9, y - 13); c.lineTo(x + 7, y); c.lineTo(x - 7, y); shut(c);
    c.fillStyle = '#ffc978'; rr(c, x - 10.5, y - 15, 21, 4.5, 2);
  };
  ITEM.lamp = function (c, x, y) {
    shadow(c, x, y, 10, 3);
    c.fillStyle = '#6b4a2e'; ell(c, x, y - 1.5, 8, 2.6);
    rect(c, '#8a5f36', x - 1.2, y - 50, 2.4, 49);
    c.fillStyle = '#ffd98a';
    pen(c, x - 7, y - 64); c.lineTo(x + 7, y - 64); c.lineTo(x + 12, y - 48); c.lineTo(x - 12, y - 48); shut(c);
    rect(c, '#ff9fb6', x - 12, y - 50, 24, 2.2); c.fillRect(x - 7.5, y - 64, 15, 1.8);
    c.fillStyle = 'rgba(255,255,255,0.5)';
    pen(c, x - 4, y - 63); c.lineTo(x - 1, y - 63); c.lineTo(x - 3, y - 51); c.lineTo(x - 7, y - 51); shut(c);
  };
  ITEM.starlamp = function (c, x, y) {
    shadow(c, x, y, 9, 3);
    c.fillStyle = '#b57fd1'; rr(c, x - 7, y - 7, 14, 7, 3);
    rect(c, '#d6a8ec', x - 6, y - 6, 12, 1.6);
    rect(c, '#8a5f36', x - 1, y - 12, 2, 5);
    c.fillStyle = '#ffb92e'; star(c, x, y - 21, 11, 5.2);
    c.fillStyle = '#ffe36b'; star(c, x, y - 21, 8.5, 4);
    c.fillStyle = '#fff6c4'; star(c, x - 1, y - 22.5, 3.6, 1.8);
  };
  ITEM.beanbag = function (c, x, y) {
    shadow(c, x, y, 20, 5);
    c.fillStyle = '#9b6ae0';
    pen(c, x - 19, y - 2);
    c.quadraticCurveTo(x - 22, y - 18, x - 8, y - 24);
    c.quadraticCurveTo(x + 6, y - 28, x + 16, y - 18);
    c.quadraticCurveTo(x + 22, y - 8, x + 18, y - 1);
    c.quadraticCurveTo(x, y + 2, x - 19, y - 2);
    c.fill();
    c.fillStyle = '#b48cf0'; ell(c, x - 2, y - 13, 12, 7);
    c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, x - 8, y - 20, 5, 2.5);
    nib(c, 'rgba(70,30,120,0.35)', 1);
    pen(c, x - 10, y - 7); c.quadraticCurveTo(x, y - 4, x + 12, y - 8); c.stroke();
  };
  ITEM.flowertable = function (c, x, y) {
    shadow(c, x, y, 14, 4);
    rect(c, '#b07845', x - 2, y - 20, 4, 19); ell(c, x, y - 1.5, 8, 2.5);
    c.fillStyle = '#e0a86c'; ell(c, x, y - 21, 15, 4.5);
    rect(c, '#c98f56', x - 15, y - 21, 30, 2);
    c.fillStyle = '#8fd3f0'; rr(c, x - 4, y - 31, 8, 10, 3);
    rect(c, 'rgba(255,255,255,0.5)', x - 2.5, y - 29, 1.5, 6);
    nib(c, '#4a9a3e', 1.2);
    pen(c, x, y - 30); c.lineTo(x - 6, y - 37); c.moveTo(x, y - 30); c.lineTo(x + 1, y - 39); c.moveTo(x, y - 30); c.lineTo(x + 6, y - 36); c.stroke();
    flower5(c, x - 6, y - 37.5, 2.3, '#ff6f91', '#ffe066');
    flower5(c, x + 1, y - 40, 2.3, '#ffd23f', '#ff8a3c');
    flower5(c, x + 6.5, y - 36, 2.3, '#8f86ea', '#ffe066');
  };
  ITEM.fishbowl = function (c, x, y) {
    shadow(c, x, y, 11, 3);
    rect(c, '#8a5f36', x - 8, y - 18, 3, 18); c.fillRect(x + 5, y - 18, 3, 18);
    c.fillStyle = '#b07845'; rr(c, x - 11, y - 21, 22, 4, 2);
    c.fillStyle = 'rgba(200,238,255,0.55)'; circ(c, x, y - 32, 11);
    c.save(); c.beginPath(); c.arc(x, y - 32, 10.2, 0, TAU); c.clip();
    rect(c, '#6fc3ec', x - 11, y - 34, 22, 14);
    rect(c, '#9ad8f4', x - 11, y - 34, 22, 1.4);
    rect(c, '#f2d9a0', x - 11, y - 25, 22, 4);
    rect(c, '#4fae5a', x - 5, y - 31, 1.6, 7); c.fillRect(x + 4, y - 29, 1.6, 5);
    c.restore();
    nib(c, 'rgba(255,255,255,0.8)', 1.2);
    c.beginPath(); c.arc(x, y - 32, 11, 0, TAU); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, x - 5, y - 38, 2.2, 3.2);
    c.fillStyle = '#e0f4ff'; ell(c, x, y - 43, 6, 1.6);
  };
  /* the goldfish in the bowl moves, so it is drawn on top of the cached bowl */
  A.fishInBowl = function (c, x, y, t) {
    var fx = x + Math.sin(t * 0.9) * 5, dir = Math.cos(t * 0.9) > 0 ? 1 : -1;
    var fy = y - 29 + Math.sin(t * 2.1) * 1;
    c.fillStyle = '#ff8a2e';
    c.beginPath(); c.ellipse(fx, fy, 3.2, 2, 0, 0, TAU); c.fill();
    pen(c, fx - dir * 2.6, fy); c.lineTo(fx - dir * 5.2, fy - 2); c.lineTo(fx - dir * 5.2, fy + 2); shut(c);
  };
  /* v1.331.1: the globe turns. Its stand, its brass ring and the sea are
     painted once; the land, the ice at the top and the glint are drawn live
     over them (A.globeLive), the continents going slowly round from left to
     right, as the Earth turns towards the east. Each piece of land sits at
     about its own longitude and latitude (A.GLOBE_LAND: longitude in
     radians, then height, width and depth as parts of the globe's radius),
     and only the half that faces her is drawn, squeezed as it turns away,
     so the Americas come round, then Asia and Australia, then Europe and
     Africa. Antarctica stays along the bottom */
  var GLOBE_R2 = 11, GLOBE_Y2 = 30;
  var GLOBE_LAND = [
    { name: 'North America', lon: -1.75, y: -0.38, w: 0.52, h: 0.34 },
    { name: 'Greenland', lon: -0.72, y: -0.72, w: 0.2, h: 0.14 },
    { name: 'South America', lon: -1.05, y: 0.3, w: 0.25, h: 0.42 },
    { name: 'Europe', lon: 0.3, y: -0.52, w: 0.22, h: 0.15 },
    { name: 'Africa', lon: 0.35, y: 0.08, w: 0.34, h: 0.44 },
    { name: 'Asia', lon: 1.75, y: -0.42, w: 0.56, h: 0.32 },
    { name: 'Australia', lon: 2.35, y: 0.44, w: 0.25, h: 0.17 }
  ];
  A.GLOBE_LAND = GLOBE_LAND;
  A.GLOBE_SPIN = 0.4;   // radians a second: once round in about 16 s
  ITEM.globe = function (c, x, y) {
    shadow(c, x, y, 10, 3);
    c.fillStyle = '#8a5f36'; ell(c, x, y - 2, 8, 2.6); c.fillRect(x - 1.2, y - 18, 2.4, 16);
    c.fillStyle = '#4fa6e8'; circ(c, x, y - GLOBE_Y2, GLOBE_R2);
    nib(c, '#e0a86c', 1.8);
    c.beginPath(); c.arc(x, y - GLOBE_Y2, 13.5, -Math.PI * 0.62, Math.PI * 0.62); c.stroke();
    c.fillStyle = '#e0a86c'; circ(c, x, y - 17, 1.8);
  };
  A.globeLive = function (c, x, y, t) {
    var cy = y - GLOBE_Y2, R = GLOBE_R2, turn = (t || 0) * A.GLOBE_SPIN;
    c.save();
    c.beginPath(); c.arc(x, cy, R - 0.7, 0, TAU); c.clip();
    c.fillStyle = '#76c85a';
    for (var i = 0; i < GLOBE_LAND.length; i++) {
      var L = GLOBE_LAND[i], a = L.lon + turn, k = Math.cos(a);
      if (k <= 0) continue;
      c.beginPath(); c.ellipse(x + R * Math.sqrt(1 - L.y * L.y) * Math.sin(a), cy + R * L.y, Math.max(0.3, R * L.w * k), R * L.h, 0, 0, TAU); c.fill();
    }
    c.fillStyle = '#ffffff'; ell(c, x, cy - 10.5, 7, 2); ell(c, x, cy + 10.5, 7, 2);
    c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, x - 4, cy - 5, 4, 6);
    c.restore();
  };
  ITEM.piano = function (c, x, y) {
    shadow(c, x, y, 18, 4);
    rect(c, '#c23e58', x - 15, y - 8, 3, 8); c.fillRect(x + 12, y - 8, 3, 8);
    c.fillStyle = '#ef5a78'; rr(c, x - 18, y - 28, 36, 21, 4);
    rect(c, '#ff88a1', x - 16, y - 26, 32, 2);
    rect(c, '#ffffff', x - 16, y - 17, 32, 8);
    c.fillStyle = '#d9ccd0';
    for (var i = 1; i < 8; i++) c.fillRect(x - 16 + i * 4, y - 17, 0.8, 8);
    c.fillStyle = '#2b2226';
    var bk = [1, 2, 4, 5, 6];
    for (i = 0; i < bk.length; i++) c.fillRect(x - 16 + bk[i] * 4 - 1.1, y - 17, 2.2, 4.8);
    c.fillStyle = '#ffd23f'; star(c, x, y - 22, 2.8);
  };
  ITEM.stool = function (c, x, y) {
    shadow(c, x, y, 10, 3);
    rect(c, '#6b4a2e', x - 7, y - 6, 2, 6); c.fillRect(x + 5, y - 6, 2, 6);
    c.fillStyle = '#e8343f';
    c.beginPath(); c.ellipse(x, y - 7, 10, 8, 0, Math.PI, 0); c.fill();
    c.fillRect(x - 10, y - 7.5, 20, 2);
    rect(c, '#2b2226', x - 0.6, y - 15, 1.2, 8);
    ell(c, x - 10.5, y - 9, 3.2, 3);
    circ(c, x - 5, y - 11, 1.8); circ(c, x + 4.5, y - 11, 1.8); circ(c, x + 6.5, y - 7.5, 1.4); circ(c, x - 3, y - 8, 1.3);
    c.fillStyle = 'rgba(255,255,255,0.4)'; ell(c, x - 2, y - 13, 3, 1.2);
  };
  ITEM.easel = function (c, x, y) {
    shadow(c, x, y, 14, 3.5);
    nib(c, '#a0703f', 2.4); c.lineCap = 'round';
    pen(c, x - 11, y); c.lineTo(x - 2, y - 56); c.moveTo(x + 11, y); c.lineTo(x + 2, y - 56); c.moveTo(x, y - 2); c.lineTo(x, y - 50); c.stroke();
    rect(c, '#8a5f36', x - 14, y - 22, 28, 3);
    c.fillStyle = '#ffffff'; rr(c, x - 13, y - 50, 26, 28, 2);
    rect(c, '#bfe6ff', x - 11, y - 48, 22, 16);
    rect(c, '#8edc6f', x - 11, y - 32, 22, 8);
    c.fillStyle = '#ffd23f'; circ(c, x + 6, y - 43, 3.2);
    flower5(c, x - 5, y - 32, 2.2, '#ff6f91', '#ffe066');
    nib(c, '#4a9a3e', 1); sline(c, x - 5, y - 30, x - 5, y - 25);
  };
  ITEM.toychest = function (c, x, y) {
    shadow(c, x, y, 21, 5);
    c.fillStyle = '#ff6b6b'; circ(c, x - 9, y - 25, 5);                 // a ball peeping out
    c.fillStyle = '#ffffff'; c.fillRect(x - 14, y - 26, 10, 1.6);
    c.fillStyle = '#c1834e'; circ(c, x + 8, y - 26, 3); circ(c, x + 13, y - 26, 3);  // teddy's ears
    c.fillStyle = '#5fb3e8'; rr(c, x - 19, y - 22, 38, 22, 3);
    c.fillStyle = '#7ec8f2'; rr(c, x - 20.5, y - 25, 41, 7, 3);
    c.fillStyle = '#ffd23f'; star(c, x - 10, y - 10, 4); star(c, x + 10, y - 10, 4);
    c.fillStyle = '#ff8fb1'; circ(c, x, y - 11, 3.4);
    rect(c, 'rgba(255,255,255,0.3)', x - 17, y - 17, 34, 1.6);
  };
  ITEM.gameshelf = function (c, x, y) {
    shadow(c, x, y, 22, 4);
    c.fillStyle = '#b07845'; rr(c, x - 21, y - 50, 42, 50, 3);
    rect(c, '#8a5f36', x - 18, y - 47, 36, 44);
    var cols = ['#ff6f7d', '#ffd23f', '#5fbdf0', '#7ed66b', '#b57fd1', '#ffa552', '#ff8fb1'];
    for (var s = 0; s < 3; s++) {
      var sy = y - 47 + s * 15;
      for (var k = 0; k < 4; k++) {
        c.fillStyle = cols[(k + s * 2) % cols.length];
        if (s === 1) rr(c, x - 17 + k * 9, sy + 3, 8, 10, 1.5);                        // board games on end
        else { c.fillRect(x - 17, sy + 11 - k * 3, 30 - k * 4, 2.8); }                  // stacked boxes
      }
      rect(c, '#b07845', x - 18, sy + 13.5, 36, 2);
    }
    c.fillStyle = '#ffffff'; circ(c, x + 12, y - 36, 1.6); circ(c, x + 14, y - 38, 1.6);   // dice
    c.fillStyle = '#ff6b6b'; circ(c, x + 11, y - 55, 5);                                   // a ball on top
    c.fillStyle = '#ffd23f'; c.fillRect(x + 6, y - 56, 10, 1.6);
  };
  ITEM.rocker = function (c, x, y) {
    shadow(c, x, y, 17, 4);
    nib(c, '#8a5f36', 2.6); c.lineCap = 'round';
    pen(c, x - 17, y - 5); c.quadraticCurveTo(x, y + 3, x + 17, y - 5); c.stroke();
    c.lineWidth = 2.2;
    pen(c, x - 11, y - 2); c.lineTo(x - 11, y - 20); c.moveTo(x + 11, y - 2); c.lineTo(x + 11, y - 20); c.stroke();
    c.fillStyle = '#b07845'; rr(c, x - 13, y - 44, 26, 6, 3);
    c.fillStyle = '#c98f56';
    for (var i = -2; i <= 2; i++) c.fillRect(x + i * 5 - 1, y - 39, 2, 19);
    rect(c, '#b07845', x - 13, y - 44, 3, 26); c.fillRect(x + 10, y - 44, 3, 26);
    c.fillStyle = '#c98f56'; rr(c, x - 14, y - 22, 28, 5, 2);
    c.fillStyle = '#ff8fb1'; rr(c, x - 11, y - 26, 22, 6, 3);
    rect(c, '#ffc2d6', x - 8, y - 25, 16, 1.4);
  };
  ITEM.dollhouse = function (c, x, y) {
    shadow(c, x, y, 23, 5);
    rect(c, '#ffb6cf', x - 19, y - 28, 38, 28);
    c.fillStyle = '#ef5a78';
    pen(c, x - 23, y - 27); c.lineTo(x, y - 44); c.lineTo(x + 23, y - 27); shut(c);
    rect(c, '#ff88a1', x - 23, y - 28.5, 46, 2.5);
    c.fillStyle = '#fff4d6'; circ(c, x, y - 34, 3.6);
    rect(c, '#9ad8f4', x - 15, y - 23, 9, 8); c.fillRect(x + 6, y - 23, 9, 8);
    rect(c, '#ffffff', x - 11, y - 23, 1.2, 8); c.fillRect(x + 10, y - 23, 1.2, 8);
    c.fillRect(x - 15, y - 19.5, 9, 1.2); c.fillRect(x + 6, y - 19.5, 9, 1.2);
    c.fillStyle = '#b07845'; rr(c, x - 4, y - 13, 8, 13, 2);
    c.fillStyle = '#ffd23f'; circ(c, x + 2, y - 6, 1);
    c.fillStyle = '#7ed66b'; ell(c, x - 13, y - 1.5, 5, 2.5); ell(c, x + 13, y - 1.5, 5, 2.5);
  };

  /* wall things: (x, y) is the middle of the bottom edge */
  ITEM.bunting = function (c, x, y, t, def) {
    var w = (def && def.fw) || 96, x0 = x - w / 2, top = y - 22;
    nib(c, '#fff4e0', 1.2);
    pen(c, x0, top); c.quadraticCurveTo(x, top + 10, x0 + w, top); c.stroke();
    var n = Math.round(w / 12);
    for (var i = 0; i < n; i++) {
      var u = (i + 0.5) / n, fx = x0 + u * w, fy = top + 4 * (1 - Math.pow(2 * u - 1, 2)) * 1.25;
      c.fillStyle = RAINBOW[i % RAINBOW.length];
      pen(c, fx - 5, fy); c.lineTo(fx + 5, fy); c.lineTo(fx, fy + 12); shut(c);
      rect(c, 'rgba(255,255,255,0.35)', fx - 4, fy, 8, 1.4);
    }
  };
  ITEM.garland = function (c, x, y, t, def) {
    var w = (def && def.fw) || 80, x0 = x - w / 2, top = y - 20;
    nib(c, '#8a6a45', 0.8);
    pen(c, x0, top); c.quadraticCurveTo(x, top + 14, x0 + w, top); c.stroke();
    var n = 7;
    for (var i = 0; i < n; i++) {
      var u = (i + 0.5) / n, fx = x0 + u * w, fy = top + 7 * (1 - Math.pow(2 * u - 1, 2)) * 1;
      c.strokeStyle = '#8a6a45'; sline(c, fx, fy, fx, fy + 4 + (i % 2) * 4);
      c.fillStyle = i % 2 ? '#ffe36b' : '#ffb92e'; star(c, fx, fy + 8 + (i % 2) * 4, 4.4);
      c.fillStyle = 'rgba(255,255,255,0.6)'; circ(c, fx - 1, fy + 7 + (i % 2) * 4, 1);
    }
  };
  ITEM.poster = function (c, x, y) {
    rect(c, 'rgba(0,0,0,0.12)', x - 15, y - 42, 34, 44);
    rect(c, '#ffffff', x - 17, y - 44, 34, 44);
    rect(c, '#e4f6ff', x - 15, y - 42, 30, 40);
    rect(c, '#8edc6f', x - 15, y - 9, 30, 7);
    c.fillStyle = '#ff9a3c'; ell(c, x - 7, y - 28, 7, 8.5); ell(c, x + 7, y - 28, 7, 8.5);
    c.fillStyle = '#ffc24a'; ell(c, x - 5.5, y - 18, 4.5, 5); ell(c, x + 5.5, y - 18, 4.5, 5);
    c.fillStyle = '#2b2226'; ell(c, x, y - 24, 1.6, 9);
    c.fillStyle = '#ffffff'; circ(c, x - 10, y - 31, 1.5); circ(c, x + 10, y - 31, 1.5); circ(c, x - 11, y - 25, 1); circ(c, x + 11, y - 25, 1);
    nib(c, '#2b2226', 0.8);
    pen(c, x - 0.5, y - 32); c.quadraticCurveTo(x - 3, y - 37, x - 5, y - 38); c.moveTo(x + 0.5, y - 32); c.quadraticCurveTo(x + 3, y - 37, x + 5, y - 38); c.stroke();
    c.fillStyle = '#ef5a78'; circ(c, x - 17, y - 44, 1.6); circ(c, x + 17, y - 44, 1.6);
  };
  ITEM.clock = function (c, x, y, t) {
    rect(c, '#6b4a2e', x - 0.6, y - 12, 1.2, 12); c.fillRect(x + 5.4, y - 12, 1.2, 9);
    c.fillStyle = '#ffd23f'; ell(c, x, y - 1, 2, 3); ell(c, x + 6, y - 2.5, 2, 3);
    rect(c, '#9a6f43', x - 11, y - 30, 22, 18);
    c.fillStyle = '#c1834e';
    pen(c, x - 14, y - 29); c.lineTo(x, y - 41); c.lineTo(x + 14, y - 29); shut(c);
    c.fillStyle = '#7ed66b'; leafShape(c, x - 13, y - 29, 7, 2.4, -0.2); leafShape(c, x + 13, y - 29, 7, 2.4, Math.PI + 0.2);
    c.fillStyle = '#fff8e8'; circ(c, x, y - 21, 6.5);
    nib(c, '#3a2618', 1); c.lineCap = 'round';
    pen(c, x, y - 21); c.lineTo(x, y - 25.5); c.moveTo(x, y - 21); c.lineTo(x + 3.2, y - 21); c.stroke();
    c.fillStyle = '#3a2618'; circ(c, x, y - 33, 2.6);
    c.fillStyle = '#ffd23f';
    pen(c, x - 1, y - 33); c.lineTo(x - 4.5, y - 32); c.lineTo(x - 1, y - 31.5); c.fill();
  };
  ITEM.rainbowpic = function (c, x, y) {
    rect(c, 'rgba(0,0,0,0.12)', x - 19, y - 30, 42, 32);
    rect(c, '#e0a86c', x - 21, y - 32, 42, 32);
    rect(c, '#eaf8ff', x - 18, y - 29, 36, 26);
    c.save(); c.beginPath(); c.rect(x - 18, y - 29, 36, 26); c.clip();
    c.lineWidth = 2.6;
    for (var i = 0; i < 6; i++) { c.strokeStyle = RAINBOW[i]; c.beginPath(); c.arc(x, y - 3, 16 - i * 2.6, Math.PI, 0); c.stroke(); }
    c.fillStyle = '#ffffff'; ell(c, x - 14, y - 5, 6, 3.5); ell(c, x + 14, y - 5, 6, 3.5); ell(c, x - 11, y - 8, 3.5, 3); ell(c, x + 11, y - 8, 3.5, 3);
    c.restore();
  };
  ITEM.mirror = function (c, x, y) {
    c.fillStyle = 'rgba(0,0,0,0.12)'; circ(c, x + 2, y - 14, 16);
    c.fillStyle = '#f2b93c'; circ(c, x, y - 16, 16);
    c.fillStyle = '#ffd97a';
    for (var i = 0; i < 12; i++) circ(c, x + Math.cos(i * TAU / 12) * 14.5, y - 16 + Math.sin(i * TAU / 12) * 14.5, 2);
    var g = c.createLinearGradient(x - 11, y - 27, x + 11, y - 5);
    g.addColorStop(0, '#e9f8ff'); g.addColorStop(1, '#a9d8f0');
    c.fillStyle = g; circ(c, x, y - 16, 11.5);
    c.fillStyle = 'rgba(255,255,255,0.8)';
    c.save(); c.translate(x - 4, y - 20); c.rotate(-0.7); c.fillRect(-1.5, -6, 3, 12); c.fillRect(3.5, -3, 1.5, 7); c.restore();
  };

  /* v1.315.1: seven more things, for a girl whose garden is full of science */
  ITEM.telescope = function (c, x, y) {
    shadow(c, x, y, 14, 4);
    /* three legs of a tripod */
    nib(c, '#8a5f36', 2.2); c.lineCap = 'round';
    pen(c, x, y - 26); c.lineTo(x - 12, y - 1); c.moveTo(x, y - 26); c.lineTo(x + 12, y - 1); c.moveTo(x, y - 26); c.lineTo(x + 1, y + 1); c.stroke();
    /* the tube, pointing up at the sky */
    c.save(); c.translate(x, y - 30); c.rotate(-0.62);
    c.fillStyle = '#3d5aa8'; rr(c, -16, -4, 30, 8, 3);
    c.fillStyle = '#5a7ad0'; c.fillRect(-14, -3.4, 26, 2);
    c.fillStyle = '#c9a24a'; c.fillRect(12, -5, 4, 10); c.fillRect(-18, -3, 3, 6);
    c.fillStyle = '#bfe4fb'; ell(c, 16.5, 0, 1.4, 4);
    c.restore();
    c.fillStyle = '#c9a24a'; circ(c, x, y - 28, 2.4);
  };
  ITEM.microscope = function (c, x, y) {
    shadow(c, x, y, 10, 3);
    c.fillStyle = '#e9edf2'; rr(c, x - 9, y - 5, 18, 5, 2);
    nib(c, '#e9edf2', 3.2); c.lineCap = 'round';
    pen(c, x + 5, y - 4); c.quadraticCurveTo(x + 9, y - 16, x + 3, y - 24); c.stroke();
    c.fillStyle = '#cfd5dc'; c.fillRect(x - 8, y - 13, 12, 2.4);
    c.fillStyle = '#9fd0f0'; c.fillRect(x - 5, y - 14, 6, 1.4);
    c.save(); c.translate(x - 1, y - 21); c.rotate(-0.35);
    c.fillStyle = '#4a4e58'; rr(c, -2.6, -9, 5.2, 14, 1.6);
    c.fillStyle = '#2b2e34'; c.fillRect(-3.2, -11, 6.4, 3);
    c.fillStyle = '#c9a24a'; c.fillRect(-2, 4, 4, 2.4);
    c.restore();
  };
  ITEM.rockshelf = function (c, x, y) {
    shadow(c, x, y, 22, 5);
    rect(c, '#9a6a3e', x - 20, y - 50, 3, 50); c.fillRect(x + 17, y - 50, 3, 50);
    var sh = [y - 2, y - 18, y - 34, y - 50];
    for (var i = 0; i < sh.length; i++) { rect(c, '#c98f56', x - 20, sh[i] - 2.5, 40, 3); }
    /* rocks, crystals and gems on each shelf */
    c.fillStyle = '#8a8f96'; ell(c, x - 11, y - 8, 6, 4.5);
    c.fillStyle = '#c9b49a'; ell(c, x + 1, y - 7, 5, 3.6);
    c.fillStyle = '#7a5a8a'; pen(c, x + 9, y - 4.5); c.lineTo(x + 11, y - 13); c.lineTo(x + 13, y - 15); c.lineTo(x + 15, y - 12); c.lineTo(x + 15, y - 4.5); shut(c);
    c.fillStyle = '#e04a5a'; pen(c, x - 14, y - 21); c.lineTo(x - 11, y - 27); c.lineTo(x - 8, y - 21); shut(c);
    c.fillStyle = '#3a8ad8'; pen(c, x - 3, y - 21); c.lineTo(x, y - 28); c.lineTo(x + 3, y - 21); shut(c);
    c.fillStyle = '#3ab86a'; pen(c, x + 7, y - 21); c.lineTo(x + 10, y - 27); c.lineTo(x + 13, y - 21); shut(c);
    c.fillStyle = 'rgba(255,255,255,0.6)'; circ(c, x - 11.5, y - 25, 0.9); circ(c, x - 0.5, y - 26, 0.9); circ(c, x + 9.5, y - 25, 0.9);
    c.fillStyle = '#e8e2d2'; ell(c, x - 8, y - 40, 7, 4); c.fillStyle = '#c8bca4'; ell(c, x - 8, y - 40, 3, 2);
    c.fillStyle = '#4a4a50'; ell(c, x + 9, y - 40, 6, 4);
    c.fillStyle = '#f4e6c8'; pen(c, x + 5, y - 37); c.lineTo(x + 8, y - 44); c.lineTo(x + 11, y - 37); shut(c);
  };
  ITEM.moonlamp = function (c, x, y) {
    shadow(c, x, y, 9, 3);
    c.fillStyle = '#6b4a2e'; rr(c, x - 6, y - 5, 12, 5, 2);
    rect(c, '#8a5f36', x - 1, y - 12, 2, 7);
    c.fillStyle = '#fff6d8'; circ(c, x, y - 23, 11);
    c.fillStyle = 'rgba(200,180,140,0.45)'; circ(c, x - 4, y - 27, 2.6); circ(c, x + 4, y - 20, 2); circ(c, x + 3, y - 29, 1.4); circ(c, x - 3, y - 18, 1.6);
    c.fillStyle = 'rgba(255,255,255,0.55)'; ell(c, x - 5, y - 28, 3, 1.6);
  };
  ITEM.crabcushion = function (c, x, y) {
    shadow(c, x, y, 15, 4);
    nib(c, '#e0604a', 2); c.lineCap = 'round';
    for (var s = -1; s <= 1; s += 2) {
      for (var i = 0; i < 3; i++) { pen(c, x + s * 9, y - 4 + i * 1.5); c.lineTo(x + s * 15, y - 7 + i * 3); c.lineTo(x + s * 16, y - 1 + i); c.stroke(); }
      sline(c, x + s * 6, y - 9, x + s * 11, y - 13);
      c.fillStyle = '#e0604a'; ell(c, x + s * 12.5, y - 15, 3.4, 3); 
    }
    c.fillStyle = '#ff7a5e'; ell(c, x, y - 6, 11, 6.5);
    c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, x - 3, y - 8, 5, 2.4);
    c.fillStyle = '#ffffff'; circ(c, x - 3.5, y - 9, 1.9); circ(c, x + 3.5, y - 9, 1.9);
    c.fillStyle = '#2b2226'; circ(c, x - 3.5, y - 9, 0.9); circ(c, x + 3.5, y - 9, 0.9);
    nib(c, '#2b2226', 0.8); pen(c, x - 2.5, y - 5.5); c.quadraticCurveTo(x, y - 4, x + 2.5, y - 5.5); c.stroke();
  };
  ITEM.starmap = function (c, x, y) {
    rect(c, 'rgba(0,0,0,0.12)', x - 18, y - 34, 40, 36);
    rect(c, '#e0a86c', x - 20, y - 36, 40, 36);
    rect(c, '#1e2a5a', x - 17, y - 33, 34, 30);
    /* a constellation joined up in lines, and other stars */
    var P = [[-11, -27], [-4, -22], [3, -25], [9, -18], [6, -10], [-2, -12]];
    nib(c, 'rgba(255,240,180,0.7)', 0.8);
    pen(c, x + P[0][0], y + P[0][1]); for (var i = 1; i < P.length; i++) c.lineTo(x + P[i][0], y + P[i][1]); c.stroke();
    c.fillStyle = '#fff2b0'; for (i = 0; i < P.length; i++) star(c, x + P[i][0], y + P[i][1], 2.2);
    c.fillStyle = 'rgba(255,255,255,0.75)'; circ(c, x - 13, y - 10, 0.7); circ(c, x + 13, y - 30, 0.7); circ(c, x + 12, y - 7, 0.6); circ(c, x - 8, y - 6, 0.6); circ(c, x + 1, y - 31, 0.6);
  };
  ITEM.fossil = function (c, x, y) {
    rect(c, 'rgba(0,0,0,0.12)', x - 13, y - 28, 30, 30);
    c.fillStyle = '#8a5f36'; rr(c, x - 15, y - 30, 30, 30, 4);
    c.fillStyle = '#d8c8a8'; circ(c, x, y - 15, 11.5);
    /* a coiled shell, an ammonite, turning in on itself */
    nib(c, '#8a7458', 1.4);
    c.beginPath();
    for (var a = 0; a < Math.PI * 5; a += 0.2) { var r = 10.5 * Math.exp(-a * 0.17); var px = x + Math.cos(a) * r, py = y - 15 + Math.sin(a) * r; if (a === 0) c.moveTo(px, py); else c.lineTo(px, py); }
    c.stroke();
    nib(c, 'rgba(120,96,70,0.6)', 0.8);
    for (a = 0; a < Math.PI * 3; a += 0.5) { var r1 = 10.5 * Math.exp(-a * 0.17), r2 = 10.5 * Math.exp(-(a + TAU) * 0.17); sline(c, x + Math.cos(a) * r1, y - 15 + Math.sin(a) * r1, x + Math.cos(a) * r2, y - 15 + Math.sin(a) * r2); }
  };

  /* the paint pots and the little easel by the door: tap here to decorate */
  /* v1.319.1: a tall pendulum clock. Its case is painted once; its hands
     and its swinging pendulum are drawn live over it (A.clockLive), so the
     hands show the time in the garden */
  ITEM.grandclock = function (c, x, y) {
    shadow(c, x, y, 13, 4);
    c.fillStyle = '#6b3e1e'; rr(c, x - 12, y - 66, 24, 66, 3);
    c.fillStyle = '#8a5530'; pen(c, x - 13, y - 62); c.lineTo(x, y - 70); c.lineTo(x + 13, y - 62); shut(c);
    c.fillStyle = '#4a2a14'; rr(c, x - 8, y - 40, 16, 34, 2);
    c.fillStyle = 'rgba(255,255,255,0.12)'; rr(c, x - 7, y - 39, 5, 32, 2);
    c.fillStyle = '#fff6dc'; circ(c, x, y - 53, 8);
    nib(c, '#c8a040', 1.4); c.beginPath(); c.arc(x, y - 53, 8, 0, TAU); c.stroke();
    c.fillStyle = '#3a2618'; for (var i = 0; i < 12; i++) { var a = i * TAU / 12; circ(c, x + Math.cos(a) * 6.2, y - 53 + Math.sin(a) * 6.2, i % 3 ? 0.5 : 0.9); }
    rect(c, '#5a3418', x - 13, y - 4, 26, 4);
  };
  /* where the clock's hands point at a time of day (minutes since
     midnight): the minute hand once round an hour, the hour hand once round
     twelve, both from twelve o'clock, clockwise */
  A.clockHands = function (minutes) {
    var m = ((minutes % 1440) + 1440) % 1440;
    return { hour: ((m / 60) % 12) / 12 * TAU, minute: (m % 60) / 60 * TAU };
  };
  /* how far the pendulum swings at time t: there and back in 2 seconds */
  A.clockSwing = function (t) { return Math.sin((t || 0) * Math.PI) * 0.32; };
  A.clockLive = function (c, x, y, t) {
    var mins = GG.Time && typeof GG.Time.minutes === 'number' ? GG.Time.minutes : 600, h = A.clockHands(mins), cx = x, cy = y - 53;
    c.save();
    c.lineCap = 'round';
    nib(c, '#3a2618', 1.8); pen(c, cx, cy); c.lineTo(cx + Math.sin(h.hour) * 3.8, cy - Math.cos(h.hour) * 3.8); c.stroke();
    nib(c, '#3a2618', 1.1); pen(c, cx, cy); c.lineTo(cx + Math.sin(h.minute) * 6, cy - Math.cos(h.minute) * 6); c.stroke();
    c.fillStyle = '#c8a040'; circ(c, cx, cy, 1);
    var a = A.clockSwing(t), px = x, py = y - 38, L = 24;
    nib(c, '#c8a040', 1.3); pen(c, px, py); c.lineTo(px + Math.sin(a) * L, py + Math.cos(a) * L); c.stroke();
    c.fillStyle = '#ffd23f'; circ(c, px + Math.sin(a) * L, py + Math.cos(a) * L, 3.2);
    c.restore();
  };
  /* v1.322.1: a model of the solar system on a little stand. The stand,
     its brass rings and the Sun are painted once; the eight planets going
     round are drawn live over them (A.orreryLive), in their order from the
     Sun and the nearer the Sun the quicker, as in the real solar system,
     with Pluto, a dwarf planet, the slowest of all on the outside ring */
  var ORRERY = [
    { r: 4, col: '#a8a8a8', s: 1.1, p: 1.4, name: 'Mercury' },
    { r: 6, col: '#f0d8a0', s: 1.5, p: 1.0, name: 'Venus' },
    { r: 8, col: '#4a8ae0', s: 1.6, p: 0.8, name: 'Earth' },
    { r: 10, col: '#d8603a', s: 1.3, p: 0.6, name: 'Mars' },
    { r: 12.5, col: '#d8a878', s: 2.6, p: 0.32, name: 'Jupiter' },
    { r: 14.5, col: '#e8d098', s: 2.2, p: 0.22, name: 'Saturn' },
    { r: 16.2, col: '#9ad8e0', s: 1.7, p: 0.15, name: 'Uranus' },
    { r: 17.8, col: '#4a6ae0', s: 1.7, p: 0.11, name: 'Neptune' },
    { r: 19.4, col: '#d8b088', s: 1.0, p: 0.08, name: 'Pluto' }
  ];
  A.ORRERY = ORRERY;
  ITEM.orrery = function (c, x, y) {
    shadow(c, x, y, 12, 4);
    rect(c, '#6b3e1e', x - 11, y - 5, 22, 5);
    rect(c, '#8a5530', x - 2, y - 24, 4, 20);
    var cy = y - 30;
    nib(c, 'rgba(176,136,52,0.55)', 0.45);
    for (var i = 0; i < ORRERY.length; i++) { c.beginPath(); c.ellipse(x, cy, ORRERY[i].r, ORRERY[i].r * 0.38, 0, 0, TAU); c.stroke(); }
    c.fillStyle = '#ffb02a'; circ(c, x, cy, 3.6); c.fillStyle = '#ffe070'; circ(c, x, cy, 2.6);
  };
  /* where each body of the model is at time t: an angle round its ring */
  A.orreryAngles = function (t) { return ORRERY.map(function (o, i) { return ((t || 0) * o.p + i * 1.7) % TAU; }); };
  A.orreryLive = function (c, x, y, t) {
    var cy = y - 30, an = A.orreryAngles(t);
    c.save();
    for (var i = 0; i < ORRERY.length; i++) {
      var o = ORRERY[i], px = x + Math.cos(an[i]) * o.r, py = cy + Math.sin(an[i]) * o.r * 0.38;
      c.fillStyle = o.col; circ(c, px, py, o.s);
      if (o.name === 'Saturn') { nib(c, '#c8b078', 0.7); sline(c, px - 3.6, py + 0.8, px + 3.6, py - 0.8); }
    }
    c.restore();
  };
  /* v1.326.1: a telegraph key on a little desk. The desk, the key's base
     and its lamp are painted once; the brass lever and the lamp's light are
     drawn live over them (A.telegraphLive), tapping out GUIN in
     International Morse code, over and over. From the ITU's Recommendation
     M.1677, International Morse code: G is dash dash dot, U dot dot dash,
     I dot dot and N dash dot; a dash is as long as three dots, the space
     between the signals of one letter is one dot, between two letters
     three dots and between two words seven dots */
  var MORSE = { G: '--.', U: '..-', I: '..', N: '-.' }, DOT = 0.16;
  A.MORSE = MORSE;
  /* a word's taps, as a list of [key down?, how many dots long], ending
     with the space before it starts again */
  A.morseTaps = function (word) {
    var out = [], w = String(word || 'GUIN').toUpperCase();
    for (var i = 0; i < w.length; i++) {
      var code = MORSE[w.charAt(i)] || '';
      for (var j = 0; j < code.length; j++) {
        out.push([true, code.charAt(j) === '-' ? 3 : 1]);
        out.push([false, j < code.length - 1 ? 1 : (i < w.length - 1 ? 3 : 7)]);
      }
    }
    return out;
  };
  var _taps = null, _tapLen = 0;
  /* whether the key is down at time t (seconds) */
  A.morseDown = function (t) {
    if (!_taps) { _taps = A.morseTaps('GUIN'); _tapLen = 0; for (var i = 0; i < _taps.length; i++) _tapLen += _taps[i][1]; }
    var u = (((t || 0) / DOT) % _tapLen + _tapLen) % _tapLen;
    for (var k = 0; k < _taps.length; k++) { if (u < _taps[k][1]) return _taps[k][0]; u -= _taps[k][1]; }
    return false;
  };
  ITEM.telegraph = function (c, x, y) {
    shadow(c, x, y, 15, 4);
    rect(c, '#6b3e1e', x - 13, y - 22, 3, 22); rect(c, '#6b3e1e', x + 10, y - 22, 3, 22);
    c.fillStyle = '#8a5530'; rr(c, x - 15, y - 26, 30, 5, 1.5);
    rect(c, '#5a3418', x - 10, y - 31, 16, 5);
    c.fillStyle = '#c8a040'; circ(c, x - 6, y - 32, 1.6);
    rect(c, '#3a3a3a', x + 9, y - 36, 2, 10);
    c.fillStyle = '#d8d0b0'; circ(c, x + 10, y - 37, 3);
  };
  A.telegraphLive = function (c, x, y, t) {
    var down = A.morseDown(t), tip = down ? 2 : 0;
    c.save();
    c.lineCap = 'round';
    nib(c, '#c8a040', 2); pen(c, x - 7, y - 33); c.lineTo(x + 3, y - 34 + tip); c.stroke();
    c.fillStyle = '#2a2018'; circ(c, x + 3.5, y - 35 + tip, 2.2);
    if (down) { c.fillStyle = 'rgba(255,224,96,0.45)'; circ(c, x + 10, y - 37, 6); c.fillStyle = '#ffe060'; circ(c, x + 10, y - 37, 3); }
    c.restore();
  };
  /* v1.327.1: four postcards pinned to the wall, two by two, one from each
     place on the landmarks board: the Grand Canyon's banded walls and its
     river, Uluru red on its plain, Ha Long Bay's stone pillars in the sea
     and Mount Fuji's snowy cone. A.POSTCARDS lists them, in that order */
  var POSTCARDS = ['canyon', 'uluru', 'halong', 'fuji'];
  A.POSTCARDS = POSTCARDS;
  ITEM.postcards = function (c, x, y) {
    for (var i = 0; i < 4; i++) {
      var px = x - 22 + (i % 2) * 23, py = y - 34 + Math.floor(i / 2) * 17, w = 20, h = 15, tilt = (i % 3 - 1) * 0.06;
      c.save(); c.translate(px + w / 2, py + h / 2); c.rotate(tilt); c.translate(-w / 2, -h / 2);
      rect(c, 'rgba(0,0,0,0.12)', 1, 1, w, h);
      rect(c, '#fffaf0', 0, 0, w, h);
      rect(c, '#bfe0f4', 1.5, 1.5, w - 3, h - 3);
      var k = POSTCARDS[i];
      if (k === 'canyon') {
        rect(c, '#e0a870', 1.5, 5, 6, 8.5); rect(c, '#e0a870', w - 7.5, 5, 6, 8.5);
        rect(c, '#b8704a', 1.5, 8, 7, 5.5); rect(c, '#b8704a', w - 8.5, 8, 7, 5.5);
        rect(c, '#3a8ab0', 8.5, 11, 3, 2.5);
      } else if (k === 'uluru') {
        rect(c, '#d87a3a', 1.5, 10, w - 3, 3.5);
        c.fillStyle = '#c8502a'; pen(c, 3, 10.5); c.quadraticCurveTo(4, 5, 7, 5); c.lineTo(13, 5); c.quadraticCurveTo(16, 5, 17, 10.5); shut(c);
      } else if (k === 'halong') {
        rect(c, '#3a8a9a', 1.5, 9.5, w - 3, 4);
        rect(c, '#8a9a7a', 4, 4, 3, 7); rect(c, '#8a9a7a', 10, 6, 3, 5); rect(c, '#8a9a7a', 14.5, 3.5, 2.5, 7.5);
        rect(c, '#4a7a3a', 3.5, 3.5, 4, 1.5); rect(c, '#4a7a3a', 9.5, 5.5, 4, 1.5); rect(c, '#4a7a3a', 14, 3, 3.5, 1.5);
      } else {
        rect(c, '#6a9a5a', 1.5, 11, w - 3, 2.5);
        c.fillStyle = '#5a6a8a'; pen(c, 3, 11.5); c.lineTo(9, 3.5); c.lineTo(11, 3.5); c.lineTo(17, 11.5); shut(c);
        c.fillStyle = '#ffffff'; pen(c, 7.6, 5.4); c.lineTo(9, 3.5); c.lineTo(11, 3.5); c.lineTo(12.4, 5.4); shut(c);
      }
      c.fillStyle = '#e04a4a'; circ(c, w / 2, 1.2, 1.3);
      c.restore();
    }
  };
  /* v1.328.1: a snow globe on a wooden base, after the bears board. The
     base, the glass and the little polar bear on its ice inside are
     painted once; the snow is drawn live over them (A.snowGlobeLive),
     A.GLOBE_FLAKES flakes drifting down inside the glass, round and round,
     never outside it */
  var GLOBE_R = 11, GLOBE_Y = 20, GLOBE_FLAKES = 12;
  A.GLOBE_FLAKES = GLOBE_FLAKES;
  ITEM.snowglobe = function (c, x, y) {
    shadow(c, x, y, 12, 3.5);
    c.fillStyle = '#7a4a26'; pen(c, x - 11, y); c.lineTo(x + 11, y); c.lineTo(x + 8, y - 8); c.lineTo(x - 8, y - 8); shut(c);
    rect(c, '#a8703e', x - 9, y - 6, 18, 2);
    var cy = y - GLOBE_Y;
    c.fillStyle = 'rgba(190,224,246,0.85)'; circ(c, x, cy, GLOBE_R);
    /* the ice and the bear on it */
    c.fillStyle = '#ffffff'; ell(c, x, cy + 7, 8.5, 2.6);
    c.fillStyle = '#f4efe0'; ell(c, x - 0.5, cy + 3.2, 4.2, 2.4);
    circ(c, x + 3.6, cy + 1.8, 1.9); circ(c, x + 3, cy + 0.2, 0.7);
    rect(c, '#e0d8c4', x - 3.6, cy + 4, 1.3, 2.6); rect(c, '#e0d8c4', x + 1.6, cy + 4, 1.3, 2.6);
    c.fillStyle = '#111111'; circ(c, x + 5.3, cy + 2, 0.5);
    nib(c, 'rgba(120,150,170,0.7)', 1); c.beginPath(); c.arc(x, cy, GLOBE_R, 0, TAU); c.stroke();
  };
  A.snowGlobeLive = function (c, x, y, t) {
    var cy = y - GLOBE_Y, tt = t || 0;
    c.save();
    c.beginPath(); c.arc(x, cy, GLOBE_R - 0.8, 0, TAU); c.clip();
    c.fillStyle = '#ffffff';
    for (var i = 0; i < GLOBE_FLAKES; i++) {
      var h = Math.sin(i * 91.7 + 3.3) * 43758.5453, r = h - Math.floor(h);
      var fy = ((tt * (2.2 + r * 1.6) + r * 22) % 22) - 11;
      var fx = (r - 0.5) * 18 + Math.sin(tt * 0.9 + i) * 1.6;
      circ(c, x + fx, cy + fy, 0.55 + (i % 3) * 0.2);
    }
    /* a glint on the glass */
    c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.ellipse(x - 4.5, cy - 5, 2.2, 3.6, -0.6, 0, TAU); c.fill();
    c.restore();
  };
  /* v1.332.1: a ship in a bottle, after the four seas board. The bottle
     lies on its side on a little wooden stand; the stand, the glass, the
     cork and the sea inside are painted once, and the little sailing ship
     is drawn live over them (A.shipBottleLive), rocking gently on the
     waves, never outside the glass */
  var SB = { x0: -17, x1: 9, y0: -21, y1: -7, sea: -12 };
  A.SHIP_BOTTLE = SB;
  ITEM.shipbottle = function (c, x, y) {
    shadow(c, x, y, 17, 3.5);
    rect(c, '#7a4a26', x - 16, y - 3, 30, 3);
    c.fillStyle = '#8a5530'; pen(c, x - 13, y - 3); c.lineTo(x - 9, y - 3); c.lineTo(x - 8, y - 8); c.lineTo(x - 14, y - 8); shut(c);
    pen(c, x + 3, y - 3); c.lineTo(x + 7, y - 3); c.lineTo(x + 8, y - 8); c.lineTo(x + 2, y - 8); shut(c);
    c.fillStyle = 'rgba(196,228,240,0.8)'; rr(c, x + SB.x0, y + SB.y0, SB.x1 - SB.x0, SB.y1 - SB.y0, 6);
    c.fillRect(x + SB.x1 - 2, y - 17, 10, 6);
    c.fillStyle = '#b07a44'; rr(c, x + SB.x1 + 7, y - 17.5, 4, 7, 1);
    c.save(); GG.roundRect(c, x + SB.x0, y + SB.y0, SB.x1 - SB.x0, SB.y1 - SB.y0, 6); c.clip();
    c.fillStyle = '#3a7ab8'; c.fillRect(x + SB.x0, y + SB.sea, SB.x1 - SB.x0, SB.y1 - SB.sea);
    c.restore();
    nib(c, 'rgba(110,150,170,0.75)', 0.8); GG.roundRect(c, x + SB.x0, y + SB.y0, SB.x1 - SB.x0, SB.y1 - SB.y0, 6); c.stroke();
  };
  A.shipBottleLive = function (c, x, y, t) {
    var tt = t || 0, a = Math.sin(tt * 1.6) * 0.12, bob = Math.sin(tt * 1.6 + 1) * 0.5;
    c.save();
    GG.roundRect(c, x + SB.x0 + 0.8, y + SB.y0 + 0.8, SB.x1 - SB.x0 - 1.6, SB.y1 - SB.y0 - 1.6, 5.4); c.clip();
    c.translate(x - 4, y + SB.sea + bob); c.rotate(a);
    c.fillStyle = '#8a5a34'; pen(c, -6, -1); c.lineTo(6, -1); c.lineTo(4, 2); c.lineTo(-4.5, 2); shut(c);
    rect(c, '#5a3a20', -0.4, -8, 0.8, 7);
    c.fillStyle = '#ffffff'; pen(c, 0.6, -7.6); c.lineTo(5, -1.8); c.lineTo(0.6, -1.8); shut(c);
    pen(c, -0.6, -6.6); c.lineTo(-4.4, -1.8); c.lineTo(-0.6, -1.8); shut(c);
    c.fillStyle = '#e04a4a'; pen(c, 0.4, -8); c.lineTo(2.6, -7.3); c.lineTo(0.4, -6.6); shut(c);
    c.restore();
    c.save(); GG.roundRect(c, x + SB.x0 + 0.8, y + SB.y0 + 0.8, SB.x1 - SB.x0 - 1.6, SB.y1 - SB.y0 - 1.6, 5.4); c.clip();
    nib(c, 'rgba(255,255,255,0.7)', 0.8);
    for (var i = 0; i < 3; i++) { var wx = x + SB.x0 + 4 + i * 8 + Math.sin(tt * 1.2 + i) * 1.2; c.beginPath(); c.moveTo(wx - 2, y + SB.sea + 0.6); c.quadraticCurveTo(wx, y + SB.sea - 0.6, wx + 2, y + SB.sea + 0.6); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(x + SB.x0 + 4, y + SB.y0 + 2, 12, 1.4);
    c.restore();
  };
  /* v1.333.1: a lava lamp, after the lava landscapes board. The base, the
     cap and the glass with its warm liquid are painted once; the blobs of
     wax are drawn live over them (A.lavaLampLive), rising slowly up the
     glass, stretching a little as they go, and sinking back to the pool
     at the bottom, never outside the glass */
  var LL = { y0: -40, y1: -12, pool: -15 };
  A.LAVA_LAMP = LL;
  /* the glass: widest a little above the base, narrowing to the cap */
  function lavaGlass(c, x, y, inset) {
    var k = inset || 0;
    c.beginPath();
    c.moveTo(x - 5.4 + k, y - 12);
    c.quadraticCurveTo(x - 7.2 + k, y - 20, x - 3 + k, y - 40 + k);
    c.lineTo(x + 3 - k, y - 40 + k);
    c.quadraticCurveTo(x + 7.2 - k, y - 20, x + 5.4 - k, y - 12);
    c.closePath();
  }
  A.lavaGlass = lavaGlass;
  ITEM.lavalamp = function (c, x, y) {
    shadow(c, x, y, 9, 3);
    /* the base, a cone of brushed metal */
    c.fillStyle = '#8a8f9a'; pen(c, x - 8, y); c.lineTo(x + 8, y); c.lineTo(x + 5.6, y - 12); c.lineTo(x - 5.6, y - 12); shut(c);
    c.fillStyle = 'rgba(255,255,255,0.35)'; pen(c, x - 6, y - 1); c.lineTo(x - 3.5, y - 1); c.lineTo(x - 2.6, y - 11); c.lineTo(x - 4.4, y - 11); shut(c);
    rect(c, '#5d626c', x - 8, y - 1.5, 16, 1.5);
    /* the glass and its warm liquid */
    var g = c.createLinearGradient(0, y - 12, 0, y - 40);
    g.addColorStop(0, '#ffd26a'); g.addColorStop(0.55, '#f6a43c'); g.addColorStop(1, '#e07a26');   // brightest near the bulb in the base
    c.fillStyle = g; lavaGlass(c, x, y); c.fill();
    c.save(); lavaGlass(c, x, y); c.clip();
    c.fillStyle = '#d2283a'; ell(c, x, y - 12, 6, 3.2);
    c.restore();
    nib(c, 'rgba(120,60,20,0.7)', 0.8); lavaGlass(c, x, y); c.stroke();
    /* the cap */
    c.fillStyle = '#8a8f9a'; pen(c, x - 3.4, y - 40); c.lineTo(x + 3.4, y - 40); c.lineTo(x + 1.8, y - 44); c.lineTo(x - 1.8, y - 44); shut(c);
  };
  A.lavaLampLive = function (c, x, y, t) {
    var tt = t || 0, i, B = [[0, 0.21, 2.6, -1.4], [2.1, 0.17, 2.1, 1.6], [4.0, 0.26, 1.7, 0.2]];
    c.save(); lavaGlass(c, x, y, 0.7); c.clip();
    c.fillStyle = '#d2283a';
    for (i = 0; i < B.length; i++) {
      var b = B[i], u = 0.5 - 0.5 * Math.cos(tt * b[1] * 2 + b[0]);   // 0 at the pool, 1 near the top
      var v = Math.abs(Math.sin(tt * b[1] * 2 + b[0]));               // how fast it is going
      var by = y - 14 - u * 22, bx = x + b[3] * (1 - u * 0.6) + Math.sin(tt * 0.7 + i) * 0.6;
      var r = b[2] * (1 - u * 0.25);
      c.beginPath(); c.ellipse(bx, by, r * (1 - v * 0.18), r * (1 + v * 0.3), 0, 0, TAU); c.fill();
    }
    /* the pool at the bottom swells and settles */
    c.beginPath(); c.ellipse(x, y - 12, 6, 3.2 + Math.sin(tt * 0.9) * 0.5, 0, 0, TAU); c.fill();
    /* a glint on the glass */
    c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(x - 4.2, y - 30, 1.2, 12);
    c.restore();
  };
  /* v1.334.1: a weather house, after the weather records board. The little
     wooden house with its two doorways is painted once; the girl and the
     boy are drawn live (A.weatherHouseLive). When the garden is dry the
     girl stands out in front of her door and the boy waits inside his;
     when it rains or snows they swap over, slowly, the boy coming out with
     his umbrella. A.weatherHouseWet() says which it should be now */
  var WH = { lx: -7, rx: 7, door: -9 };
  A.WEATHER_HOUSE = WH;
  ITEM.weatherhouse = function (c, x, y) {
    shadow(c, x, y, 15, 3.5);
    rect(c, '#7a4a26', x - 14, y - 4, 28, 4);
    rect(c, '#e8c890', x - 12, y - 30, 24, 26);
    nib(c, 'rgba(120,80,40,0.35)', 0.6); for (var i = 1; i < 4; i++) sline(c, x - 12, y - 30 + i * 6.5, x + 12, y - 30 + i * 6.5);
    /* the roof, with its overhang */
    c.fillStyle = '#8a3a2a'; pen(c, x - 16, y - 29); c.lineTo(x, y - 43); c.lineTo(x + 16, y - 29); c.lineTo(x + 13, y - 27); c.lineTo(x, y - 39); c.lineTo(x - 13, y - 27); shut(c);
    c.fillStyle = '#f0e0c0'; pen(c, x - 11, y - 29); c.lineTo(x, y - 38); c.lineTo(x + 11, y - 29); shut(c);
    c.fillStyle = '#e04a5a'; pen(c, x, y - 31); c.bezierCurveTo(x - 3.4, y - 33.6, x - 1.6, y - 36.4, x, y - 34.6); c.bezierCurveTo(x + 1.6, y - 36.4, x + 3.4, y - 33.6, x, y - 31); shut(c);
    /* two arched doorways, dark inside */
    [WH.lx, WH.rx].forEach(function (dx) {
      c.fillStyle = '#3a2416'; c.beginPath(); c.moveTo(x + dx - 4, y - 4); c.lineTo(x + dx - 4, y - 18); c.arc(x + dx, y - 18, 4, Math.PI, TAU); c.lineTo(x + dx + 4, y - 4); c.closePath(); c.fill();
    });
    /* a little thermometer between them */
    rect(c, '#ffffff', x - 1, y - 24, 2, 14); c.fillStyle = '#ffffff'; circ(c, x, y - 9, 1.8);
    c.fillStyle = '#e0303a'; c.fillRect(x - 0.5, y - 17, 1, 8); circ(c, x, y - 9, 1.1);
    /* the balcony rail along the front */
    rect(c, '#9a6a3a', x - 13, y - 7, 26, 1.4);
    nib(c, '#9a6a3a', 1); for (var j = 0; j < 7; j++) sline(c, x - 12 + j * 4, y - 7, x - 12 + j * 4, y - 4);
  };
  A.weatherHouseWet = function () { var T = GG.Time; return !!(T && (T.rain || T.snow)); };
  A._wh = null;
  A.weatherHouseLive = function (c, x, y, t) {
    var tt = t || 0, want = A.weatherHouseWet() ? 1 : 0, s = A._wh;
    if (!s) s = A._wh = { v: want, t: tt };
    var dt = Math.max(0, Math.min(0.5, tt - s.t)); s.t = tt;
    if (s.v < want) s.v = Math.min(want, s.v + dt * 0.6); else if (s.v > want) s.v = Math.max(want, s.v - dt * 0.6);
    var e = s.v * s.v * (3 - 2 * s.v);   // ease in and out
    /* whoever is further in is drawn first, behind */
    var girl = function () { A.whFigure(c, x + WH.lx, y, 1 - e, false); }, boy = function () { A.whFigure(c, x + WH.rx, y, e, true); };
    if (e < 0.5) { boy(); girl(); } else { girl(); boy(); }
  };
  /* one figure: out (0 inside the doorway, small and in shadow; 1 out in
     front, full size); wet: the boy with his umbrella, or the girl */
  A.whFigure = function (c, x, y, out, wet) {
    var s = 0.62 + 0.38 * out, by = y - 5 - (1 - out) * 3;
    c.save(); c.translate(x, by); c.scale(s, s);
    c.globalAlpha = 0.5 + 0.5 * out;
    if (wet) {
      c.fillStyle = '#2a5ab0'; pen(c, -3.4, 0); c.lineTo(3.4, 0); c.lineTo(2.4, -8); c.lineTo(-2.4, -8); shut(c);
      c.fillStyle = '#f2c8a0'; circ(c, 0, -10.4, 2.6);
      c.fillStyle = '#3a3a48'; c.fillRect(-2.8, -13.6, 5.6, 1.6); c.fillRect(-1.8, -15.4, 3.6, 2);
      /* his umbrella, held up once he is out */
      if (out > 0.4) {
        c.globalAlpha *= Math.min(1, (out - 0.4) / 0.4);
        nib(c, '#3a2a1a', 0.8); sline(c, 3, -6, 3, -17);
        c.fillStyle = '#e04a4a'; c.beginPath(); c.arc(3, -16, 7, Math.PI, TAU); c.closePath(); c.fill();
        c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(3, -23); c.lineTo(0.6, -16); c.lineTo(5.4, -16); c.closePath(); c.fill();
      }
    } else {
      c.fillStyle = '#ffc83a'; pen(c, -4, 0); c.lineTo(4, 0); c.lineTo(1.6, -8); c.lineTo(-1.6, -8); shut(c);
      c.fillStyle = '#f2c8a0'; circ(c, 0, -10.4, 2.6);
      c.fillStyle = '#7a4a26'; c.beginPath(); c.arc(0, -11, 2.9, Math.PI * 0.95, Math.PI * 2.05); c.fill(); c.fillRect(-3, -11, 1.4, 4); c.fillRect(1.6, -11, 1.4, 4);
      /* a flower in her hand */
      nib(c, '#3a8a3a', 0.7); sline(c, -4, -4, -5.4, -9);
      c.fillStyle = '#ff6a8a'; circ(c, -5.4, -9.4, 1.3);
    }
    c.restore();
  };
  /* v1.339.1: a sand timer, after the sand colours board, its sand pink
     like Bermuda's. Only its shadow is painted once (ITEM.sandtimer); the
     whole timer is drawn live (A.sandTimerLive), because it turns over:
     for a minute the sand runs from the top bulb into the bottom one in a
     thin stream, the top emptying and the bottom filling, and then the
     timer turns slowly over, end over end, and starts again. Every sand
     grain is drawn inside the glass */
  var ST = { run: 60, flip: 2.5, hh: 14, cy: -17, bw: 5.6 };
  A.SAND_TIMER = ST;
  /* the glass of the two bulbs, round its middle (0, 0): wide at the ends,
     narrow at the neck */
  function sandGlass(c, x, y, inset) {
    var k = inset || 0, h = ST.hh - k, w = ST.bw - k, n = 0.9;
    c.beginPath();
    c.moveTo(x - w, y - h);
    c.bezierCurveTo(x - w - 1, y - h * 0.35, x - n - 1.2, y - 2, x - n, y);
    c.bezierCurveTo(x - n - 1.2, y + 2, x - w - 1, y + h * 0.35, x - w, y + h);
    c.lineTo(x + w, y + h);
    c.bezierCurveTo(x + w + 1, y + h * 0.35, x + n + 1.2, y + 2, x + n, y);
    c.bezierCurveTo(x + n + 1.2, y - 2, x + w + 1, y - h * 0.35, x + w, y - h);
    c.closePath();
  }
  A.sandGlass = sandGlass;
  ITEM.sandtimer = function (c, x, y) {
    shadow(c, x, y, 9, 2.6);
  };
  /* where it is in its turn: p, how much of the sand is in the bottom bulb
     (0 to 1) while it runs; a, how far it has turned over (0 to 1) */
  A.sandTimerAt = function (t) {
    var tt = Math.max(0, t || 0) % (ST.run + ST.flip);
    if (tt < ST.run) return { p: tt / ST.run, a: 0 };
    var f = (tt - ST.run) / ST.flip;
    return { p: 1, a: f * f * (3 - 2 * f) };
  };
  A.sandTimerLive = function (c, x, y, t) {
    var at = A.sandTimerAt(t), p = at.p, lift = Math.sin(at.a * Math.PI) * 5;
    var H = ST.hh, cx = x, cy = y + ST.cy - lift;
    c.save();
    c.translate(cx, cy); c.rotate(at.a * Math.PI);
    /* the sand, inside the glass */
    c.save(); sandGlass(c, 0, 0, 0.6); c.clip();
    c.fillStyle = 'rgba(214,236,246,0.45)'; c.fillRect(-ST.bw - 2, -H, (ST.bw + 2) * 2, H * 2);
    c.fillStyle = '#eaa4a2';
    var top = (1 - p) * (H - 2.2), bot = p * (H - 2.2);
    if (top > 0.05) {
      /* what is left in the top bulb, sitting on the neck, dipping in the middle */
      c.beginPath(); c.moveTo(-ST.bw - 2, -1 - top); c.lineTo(-2.6, -1 - top); c.quadraticCurveTo(0, -1 - top + Math.min(top, 2.6), 2.6, -1 - top); c.lineTo(ST.bw + 2, -1 - top); c.lineTo(ST.bw + 2, 0); c.lineTo(-ST.bw - 2, 0); c.closePath(); c.fill();
    }
    if (bot > 0.05) {
      /* the pile in the bottom bulb, with a little heap in the middle */
      c.beginPath(); c.moveTo(-ST.bw - 2, H); c.lineTo(-ST.bw - 2, H - bot); c.lineTo(-2.4, H - bot); c.lineTo(0, H - bot - Math.min(2, bot)); c.lineTo(2.4, H - bot); c.lineTo(ST.bw + 2, H - bot); c.lineTo(ST.bw + 2, H); c.closePath(); c.fill();
    }
    if (at.a === 0 && p > 0 && p < 1) {
      /* the thin stream through the neck */
      c.fillStyle = '#e0908e'; c.fillRect(-0.45, -1, 0.9, H - bot - 1 + 1);
    }
    c.fillStyle = 'rgba(160,80,80,0.35)';
    for (var i = 0; i < 6; i++) { var gx = ((i * 37) % 9) - 4; if (bot > 2) c.fillRect(gx, H - bot * (0.3 + (i % 3) * 0.2), 0.7, 0.7); }
    c.restore();
    nib(c, 'rgba(110,150,170,0.75)', 0.7); sandGlass(c, 0, 0, 0); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(-ST.bw + 1.2, -H + 2, 0.9, 6);
    /* the wooden ends and the posts between them */
    rect(c, '#8a5a30', -ST.bw - 2.6, -H - 3, (ST.bw + 2.6) * 2, 3);
    rect(c, '#8a5a30', -ST.bw - 2.6, H, (ST.bw + 2.6) * 2, 3);
    rect(c, '#a8703e', -ST.bw - 2.6, -H - 3, (ST.bw + 2.6) * 2, 1);
    rect(c, '#a8703e', -ST.bw - 2.6, H, (ST.bw + 2.6) * 2, 1);
    rect(c, '#7a4a26', -ST.bw - 2, -H, 1.3, H * 2);
    rect(c, '#7a4a26', ST.bw + 0.7, -H, 1.3, H * 2);
    c.restore();
  };
  /* v1.347.1: a model lighthouse, after the lighthouse board: Bodie
     Island's, with its daymark of broad black and white bands, on a little
     rock. The tower is painted once (ITEM.lighthouse); its lamp is drawn
     live (A.lighthouseLive), keeping Bodie Island's own flash pattern, 5
     seconds on, 5 off, 5 on, then 22.5 off, round and round. On and off
     only, never a flicker, so it is the same for less motion */
  var LH = { on: [[0, 5], [10, 15]], cycle: 37.5, lamp: -46 };
  A.LIGHTHOUSE = LH;
  A.lighthouseOn = function (t) {
    var tt = Math.max(0, t || 0) % LH.cycle;
    for (var i = 0; i < LH.on.length; i++) if (tt >= LH.on[i][0] && tt < LH.on[i][1]) return true;
    return false;
  };
  ITEM.lighthouse = function (c, x, y) {
    shadow(c, x, y, 12, 3);
    /* the rock it stands on */
    c.fillStyle = '#7a7a84'; pen(c, x - 11, y); c.lineTo(x - 9, y - 5); c.lineTo(x - 3, y - 7); c.lineTo(x + 5, y - 6); c.lineTo(x + 10, y - 3); c.lineTo(x + 11, y); shut(c);
    c.fillStyle = '#9a9aa4'; pen(c, x - 8, y - 4); c.lineTo(x - 3, y - 6); c.lineTo(x + 4, y - 5); c.lineTo(x + 2, y - 3); shut(c);
    /* the tower, narrowing as it rises, banded black and white */
    c.save();
    pen(c, x - 6, y - 6); c.lineTo(x - 4, y - 40); c.lineTo(x + 4, y - 40); c.lineTo(x + 6, y - 6); shut(c);
    c.clip();
    rect(c, '#f4f4ee', x - 7, y - 41, 14, 36);
    for (var b = 0; b < 3; b++) rect(c, '#24242a', x - 7, y - 15 - b * 10, 14, 5);
    rect(c, 'rgba(0,0,0,0.12)', x + 1.5, y - 41, 6, 36);
    c.restore();
    rect(c, '#5a3a24', x - 1.3, y - 11, 2.6, 5);
    /* the gallery, the lantern room's frame and its red cap */
    rect(c, '#2a2a30', x - 6, y - 42, 12, 2.2);
    nib(c, '#2a2a30', 0.8); c.strokeRect(x - 3.6, y + LH.lamp - 3, 7.2, 6.4);
    sline(c, x, y + LH.lamp - 3, x, y + LH.lamp + 3.4);
    c.fillStyle = '#c0392b'; pen(c, x - 4.6, y + LH.lamp - 3); c.lineTo(x, y + LH.lamp - 8); c.lineTo(x + 4.6, y + LH.lamp - 3); shut(c);
    circ(c, x, y + LH.lamp - 8.6, 0.9);
  };
  A.lighthouseLive = function (c, x, y, t) {
    var on = A.lighthouseOn(t), ly = y + LH.lamp + 0.2;
    c.save();
    if (on) {
      var g = c.createRadialGradient(x, ly, 0, x, ly, 14);
      g.addColorStop(0, 'rgba(255,236,150,0.75)'); g.addColorStop(1, 'rgba(255,236,150,0)');
      c.fillStyle = g; c.fillRect(x - 14, ly - 14, 28, 28);
    }
    rect(c, on ? '#ffe680' : '#6a8aa0', x - 3, ly - 2.6, 6, 5.4);
    if (on) rect(c, '#fffbe0', x - 1.2, ly - 1.4, 2.4, 2.6);
    nib(c, '#2a2a30', 0.8); sline(c, x, ly - 2.8, x, ly + 3);
    c.restore();
  };
  /* v1.349.1: a counting frame, after the counting tools board: a wooden
     frame on two feet with three wires of ten beads, red, blue and yellow.
     The frame is painted once (ITEM.abacus); the beads are drawn live
     (A.abacusLive), showing the day it is in her garden: on the top wire
     the hundreds, on the middle one the tens and on the bottom one the
     ones, the counted beads pushed to the left and the rest to the right.
     They move only when the day changes, so it is the same for less motion */
  var AB = { w: 40, top: -36, gap: 9, bead: 1.3, cols: ['#d8443c', '#3a78c8', '#f0c030'] };
  A.ABACUS = AB;
  A.abacusDigits = function (day) {
    var d = Math.max(0, Math.floor(day || 0)) % 1000;
    return [Math.floor(d / 100), Math.floor(d / 10) % 10, d % 10];
  };
  ITEM.abacus = function (c, x, y) {
    shadow(c, x, y, 15, 3);
    rect(c, '#7a4a26', x - AB.w / 2 - 2, y - 4, 4, 4);
    rect(c, '#7a4a26', x + AB.w / 2 - 2, y - 4, 4, 4);
    rect(c, '#a8703e', x - AB.w / 2 - 2, y + AB.top - 3, 3, -AB.top - 1);
    rect(c, '#a8703e', x + AB.w / 2 - 1, y + AB.top - 3, 3, -AB.top - 1);
    rect(c, '#8a5a30', x - AB.w / 2 - 3, y + AB.top - 4, AB.w + 6, 3);
    rect(c, '#8a5a30', x - AB.w / 2 - 3, y - 8, AB.w + 6, 3);
    nib(c, '#5a5a62', 0.7);
    for (var r = 0; r < 3; r++) sline(c, x - AB.w / 2 + 1, y + AB.top + 3 + r * AB.gap, x + AB.w / 2 - 1, y + AB.top + 3 + r * AB.gap);
  };
  A.abacusLive = function (c, x, y) {
    var dg = A.abacusDigits(GG.Time ? GG.Time.day : 1), bw = AB.bead * 2, left = x - AB.w / 2 + 1, right = x + AB.w / 2 - 1;
    for (var r = 0; r < 3; r++) {
      var wy = y + AB.top + 3 + r * AB.gap;
      for (var i = 0; i < 10; i++) {
        var counted = i < dg[r];
        var bx = counted ? left + bw * (i + 0.5) : right - bw * (10 - i - 0.5);
        c.fillStyle = AB.cols[r]; ell(c, bx, wy, AB.bead, AB.bead * 1.5);
      }
    }
  };
  /* v1.352.1: a meteorite slice, after the meteorites board: a polished
     slice of a pallasite, a stony-iron meteorite, standing in a little
     wooden holder, its shiny metal set with olive-green crystals of
     olivine inside its dark crust. The slice is painted once
     (ITEM.meteorite); a glint of light crosses it slowly (A.meteoriteLive),
     taking 2.4 seconds, once every 6, and the crystals it passes shine */
  var MT = { w: 24, h: 28, cy: -24, cycle: 6, sweep: 2.4,
    crystals: [[-6, -6, 3.2], [3.5, -8.5, 2.8], [6.5, 1.5, 3.4], [-3, 4, 3], [0.5, -1.5, 2.2], [-7.5, 3.5, 2], [2.5, 8, 2.5]] };
  A.METEORITE = MT;
  A.meteoriteGlint = function (t) {
    var tt = Math.max(0, t || 0) % MT.cycle;
    return tt < MT.sweep ? tt / MT.sweep : -1;
  };
  ITEM.meteorite = function (c, x, y) {
    shadow(c, x, y, 12, 3);
    rect(c, '#8a5a30', x - 11, y - 5, 22, 5);
    rect(c, '#a8703e', x - 11, y - 6, 22, 1.5);
    rect(c, '#6a4424', x - 8, y - 12, 2.2, 7);
    rect(c, '#6a4424', x + 5.8, y - 12, 2.2, 7);
    var cy = y + MT.cy, i;
    c.fillStyle = '#3a3430'; ell(c, x, cy, MT.w / 2, MT.h / 2);
    c.fillStyle = '#c4c8d0'; ell(c, x, cy, MT.w / 2 - 1.6, MT.h / 2 - 1.6);
    c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, x - 3, cy - 5, 4, 6);
    for (i = 0; i < MT.crystals.length; i++) {
      var k = MT.crystals[i];
      c.fillStyle = '#5a7a26'; ell(c, x + k[0], cy + k[1], k[2], k[2] * 0.85);
      c.fillStyle = '#8ab43a'; ell(c, x + k[0] - 0.3, cy + k[1] - 0.3, k[2] * 0.75, k[2] * 0.62);
    }
  };
  A.meteoriteLive = function (c, x, y, t) {
    var g = A.meteoriteGlint(t); if (g < 0) return;
    var cy = y + MT.cy, gx = x - MT.w / 2 + g * MT.w, i;
    c.save();
    c.beginPath(); c.ellipse(x, cy, MT.w / 2 - 1.6, MT.h / 2 - 1.6, 0, 0, TAU); c.clip();
    var gr = c.createLinearGradient(gx - 5, 0, gx + 5, 0);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = gr; c.fillRect(gx - 5, cy - MT.h / 2, 10, MT.h);
    for (i = 0; i < MT.crystals.length; i++) {
      var k = MT.crystals[i];
      if (Math.abs(x + k[0] - gx) < k[2] + 2) { c.fillStyle = 'rgba(230,255,150,0.85)'; ell(c, x + k[0] - 0.3, cy + k[1] - 0.3, k[2] * 0.75, k[2] * 0.62); }
    }
    c.restore();
  };
  /* v1.354.1: a potted cactus, after the drylands board: a little green
     cactus with two arms, ribbed and dotted with spines, in a clay pot
     (ITEM.cactus, painted once). On a day it rains in her garden, and the
     day after, a pink flower is open on its top (A.cactusLive). */
  var CT = { top: -40, w: 11, flower: 5.5 };
  A.CACTUS = CT;
  A.cactusBloom = function () {
    var T = GG.Time, S = GG.Save, d = S && S.data && S.data.rainDay;
    if (!T) return false;
    if (T.rain) return true;
    return typeof d === 'number' && T.day >= d && T.day - d <= 1;
  };
  ITEM.cactus = function (c, x, y) {
    shadow(c, x, y, 11);
    var g = '#3f8a3a', gl = '#5aa84c', gd = '#2c6a2a', i;
    /* the arms, then the stem, rounded on top */
    c.fillStyle = g;
    rr(c, x - 12, y - 30, 5, 13, 2.5); rr(c, x - 12, y - 20, 8, 5, 2.5);
    rr(c, x + 7, y - 34, 5, 13, 2.5); rr(c, x + 4, y - 24, 8, 5, 2.5);
    rr(c, x - CT.w / 2, y + CT.top + 2, CT.w, 30, 5.5);
    c.fillStyle = gl; rr(c, x - 2.6, y + CT.top + 4, 2.4, 25, 1.2); rr(c, x - 10.8, y - 28, 1.6, 9, 0.8); rr(c, x + 8.2, y - 32, 1.6, 9, 0.8);
    nib(c, gd, 0.9);
    sline(c, x + 2.4, y + CT.top + 5, x + 2.4, y - 12); sline(c, x - 4, y + CT.top + 8, x - 4, y - 12);
    /* spines: little pale dots in rows */
    c.fillStyle = '#f4f0c8';
    for (i = 0; i < 7; i++) { circ(c, x - 1.2, y + CT.top + 6 + i * 4, 0.7); circ(c, x + 3.6, y + CT.top + 8 + i * 4, 0.7); }
    for (i = 0; i < 3; i++) { circ(c, x - 9.5, y - 28 + i * 4, 0.6); circ(c, x + 9.5, y - 32 + i * 4, 0.6); }
    /* the clay pot */
    c.fillStyle = '#c86a3a';
    pen(c, x - 9, y - 12); c.lineTo(x + 9, y - 12); c.lineTo(x + 7, y); c.lineTo(x - 7, y); shut(c);
    c.fillStyle = '#e08452'; rr(c, x - 10.5, y - 14, 21, 4.5, 1.5);
    rect(c, 'rgba(255,255,255,0.22)', x - 5, y - 9, 2.2, 8);
  };
  A.cactusLive = function (c, x, y) {
    if (!A.cactusBloom()) return;
    var fy = y + CT.top + 1, i;
    c.fillStyle = '#ff6fa8';
    for (i = 0; i < 6; i++) { var a = i / 6 * TAU - Math.PI / 2; ell(c, x + Math.cos(a) * 3.2, fy + Math.sin(a) * 2.2, 3, 2.2); }
    c.fillStyle = '#ffa8cc'; ell(c, x, fy, 2.6, 1.9);
    c.fillStyle = '#ffd84a'; circ(c, x, fy - 0.3, 1.3);
  };
  /* v1.356.1: a wooden cam toy, after the motion board: a little wooden
     box with an opening in its front, a handle on its side and a wooden
     bird on a rod on its top. The box is painted once (ITEM.camtoy); the
     rest is drawn live (A.camToyLive): the handle goes round once every 3
     seconds (rotary motion), turning a pear-shaped cam inside, which can be
     seen through the opening, and the cam pushes the rod up and lets it
     down again, so the bird rises and drops once each turn (reciprocating
     motion), as a cam's follower does */
  var CM = { turn: 3, cy: -10, r: 3.2, bump: 2.8, lift: 6, top: -20, w: 28, crank: 5.5 };
  A.CAM_TOY = CM;
  /* where it is in its turn: a, the cam's angle; up, how far the bird is
     lifted (0 to 1), which is the cam's reach above its middle */
  A.camToyAt = function (t) {
    var tt = Math.max(0, t || 0) % CM.turn, a = tt / CM.turn * TAU;
    var k = Math.max(0, Math.cos(a)); return { a: a, up: k * k };
  };
  ITEM.camtoy = function (c, x, y) {
    shadow(c, x, y, 16, 3.4);
    var L = x - CM.w / 2, T = y + CM.top;
    c.fillStyle = '#b07a48'; rr(c, L, T, CM.w, -CM.top, 2);
    c.fillStyle = '#c89260'; c.fillRect(L + 1, T + 1, CM.w - 2, 2.2);
    c.fillStyle = '#8a5a30'; c.fillRect(L, y - 2, CM.w, 2);
    /* the opening in the front, dark inside */
    c.fillStyle = '#4a2e18'; rr(c, x - 8, T + 4, 16, 12, 1.5);
    /* the rod's hole in the lid, and the axle's bearing on the side */
    c.fillStyle = '#6a4424'; c.fillRect(x - 1.6, T - 0.5, 3.2, 1.5);
    c.fillStyle = '#8a5a30'; circ(c, x + CM.w / 2, y + CM.cy, 2.4);
  };
  A.camToyLive = function (c, x, y, t) {
    var at = A.camToyAt(t), cy = y + CM.cy, i, b, r, T = y + CM.top;
    /* the cam, seen through the opening, its widest part going round */
    c.save(); c.beginPath(); c.rect(x - 7.5, T + 4.5, 15, 11); c.clip();
    c.fillStyle = '#e0b070'; c.beginPath();
    for (i = 0; i <= 32; i++) {
      b = i / 32 * TAU; var k = Math.max(0, Math.cos(b - at.a + Math.PI / 2)); r = CM.r + CM.bump * k * k;
      if (i) c.lineTo(x + Math.cos(b) * r, cy + Math.sin(b) * r); else c.moveTo(x + Math.cos(b) * r, cy + Math.sin(b) * r);
    }
    c.closePath(); c.fill();
    c.fillStyle = '#6a4424'; circ(c, x, cy, 0.9);
    /* the follower rod, resting on the cam's top */
    var rodFoot = cy - CM.r - CM.bump * at.up;
    rect(c, '#d8d0c0', x - 1, T, 2, rodFoot - T);
    c.restore();
    /* the rod above the lid, and the bird on it */
    var by = T - 5 - CM.lift * at.up;
    rect(c, '#d8d0c0', x - 1, by, 2, T - by);
    c.fillStyle = '#d84a3a'; ell(c, x, by - 2.5, 5.5, 3.6);
    c.fillStyle = '#a83428'; ell(c, x - 1, by - 3.2, 3.4, 1.8);
    pen(c, x - 4.5, by - 3); c.lineTo(x - 9, by - 5.5); c.lineTo(x - 8.5, by - 1.5); shut(c);
    c.fillStyle = '#d84a3a'; circ(c, x + 4.5, by - 5.5, 2.6);
    c.fillStyle = '#ffc040'; pen(c, x + 6.8, by - 6.3); c.lineTo(x + 9.8, by - 5.4); c.lineTo(x + 6.8, by - 4.4); shut(c);
    c.fillStyle = '#1e1a16'; circ(c, x + 5.2, by - 6.1, 0.7);
    /* the handle on its side, going round with the cam */
    var hx = x + CM.w / 2 + 1.5, kx = hx + Math.cos(at.a) * CM.crank * 0.45, ky = cy + Math.sin(at.a) * CM.crank;
    nib(c, '#6a4424', 1.6); sline(c, hx, cy, kx, ky);
    c.fillStyle = '#8a5a30'; circ(c, hx, cy, 1.6);
    c.fillStyle = '#d84a3a'; circ(c, kx, ky, 1.9);
  };
  /* v1.357.1: a world winds map, after the world winds board: a framed
     picture of the Earth with its wind belts, painted once
     (ITEM.windmap); little arrows drawn live (A.windMapLive) blow along
     each belt, west near the equator (the trade winds), east across the
     middle (the westerlies) and west again near the poles (the polar
     easterlies), the same in both halves of the world, each going right
     across the Earth once every 4 seconds */
  var WM = { r: 15, cy: -20, cycle: 4, belts: [[15, -1], [45, 1], [66, -1]] };
  A.WIND_MAP = WM;
  /* where an arrow is along its belt: 0 at the belt's west end, 1 at its
     east end; dir -1 blows west, 1 east */
  A.windMapAt = function (t, dir) {
    var f = (Math.max(0, t || 0) % WM.cycle) / WM.cycle;
    return dir > 0 ? f : 1 - f;
  };
  ITEM.windmap = function (c, x, y) {
    rect(c, 'rgba(0,0,0,0.12)', x - 20, y - 38, 44, 40);
    rect(c, '#8a5f36', x - 22, y - 40, 44, 40);
    rect(c, '#0e1c34', x - 19, y - 37, 38, 34);
    var cy = y + WM.cy, r = WM.r;
    c.save(); c.beginPath(); c.arc(x, cy, r, 0, TAU); c.clip();
    rect(c, '#3a7ac8', x - r, cy - r, r * 2, r * 2);
    c.fillStyle = '#6aa85a'; ell(c, x - 6, cy - 5, 4.5, 3.4); ell(c, x - 4, cy + 6, 2.4, 4.4); ell(c, x + 6, cy - 4, 5, 3); ell(c, x + 5, cy + 4, 2.6, 3.8);
    rect(c, '#eef6fc', x - r, cy - r, r * 2, 2.4); rect(c, '#eef6fc', x - r, cy + r - 2.4, r * 2, 2.4);
    nib(c, 'rgba(255,255,255,0.5)', 0.6);
    [0, 30, 60].forEach(function (lat) { var dy = Math.sin(lat * Math.PI / 180) * r; sline(c, x - r, cy - dy, x + r, cy - dy); if (lat) sline(c, x - r, cy + dy, x + r, cy + dy); });
    c.restore();
    nib(c, 'rgba(255,255,255,0.6)', 0.8); c.beginPath(); c.arc(x, cy, r, 0, TAU); c.stroke();
  };
  A.windMapLive = function (c, x, y, t) {
    var cy = y + WM.cy, r = WM.r, i, s;
    for (i = 0; i < WM.belts.length; i++) {
      var lat = WM.belts[i][0], dir = WM.belts[i][1], dy = Math.sin(lat * Math.PI / 180) * r, half = Math.sqrt(Math.max(0, r * r - dy * dy)) - 1.5;
      var f = A.windMapAt(t, dir), ax = x - half + f * half * 2, fade = Math.min(1, Math.min(f, 1 - f) * 6);
      if (fade <= 0) continue;
      c.globalAlpha = fade;
      for (s = -1; s <= 1; s += 2) {
        var ay = cy - s * dy;
        nib(c, '#ffd84a', 1); sline(c, ax - dir * 3, ay, ax + dir * 1.5, ay);
        c.fillStyle = '#ffd84a'; pen(c, ax + dir * 3, ay); c.lineTo(ax + dir * 0.6, ay - 1.6); c.lineTo(ax + dir * 0.6, ay + 1.6); shut(c);
      }
      c.globalAlpha = 1;
    }
  };
  /* v1.358.1: a binary clock, after the number bases board: a little dark
     panel on a wooden stand with two rows of lights. The top row of four
     shows the hour in her garden (1 to 12) and the bottom row of six the
     minutes (0 to 59), counted in base 2: the lights are worth 8, 4, 2 and
     1, and 32, 16, 8, 4, 2 and 1, from left to right, and a lit light
     counts. Its panel and its unlit lights are painted once
     (ITEM.binclock); the lit ones are drawn live (A.binClockLive), from
     GG.Time */
  var BC = { w: 30, h: 20, top: -30, gap: 4.6, r: 1.7, hours: [8, 4, 2, 1], mins: [32, 16, 8, 4, 2, 1] };
  A.BIN_CLOCK = BC;
  /* the hour (1 to 12) and the minute (0 to 59) the clock shows */
  A.binClockTime = function () {
    var T = GG.Time, m = T && typeof T.minutes === 'number' ? T.minutes : 0;
    m = ((m % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60) % 12; if (h === 0) h = 12;
    return { h: h, m: Math.floor(m % 60) };
  };
  function binLights(c, x, y, lit) {
    var t = lit ? A.binClockTime() : null, i, ry;
    for (var row = 0; row < 2; row++) {
      var vals = row ? BC.mins : BC.hours, n = row ? (t && t.m) : (t && t.h);
      ry = y + BC.top + 6 + row * 9;
      for (i = 0; i < vals.length; i++) {
        var lx = x - (vals.length - 1) * BC.gap / 2 + i * BC.gap;
        if (!lit) { c.fillStyle = '#3a3e4a'; circ(c, lx, ry, BC.r); continue; }
        if (Math.floor(n / vals[i]) % 2 !== 1) continue;
        c.fillStyle = row ? 'rgba(106,232,138,0.35)' : 'rgba(255,216,74,0.35)'; circ(c, lx, ry, BC.r * 1.8);
        c.fillStyle = row ? '#6ae88a' : '#ffd84a'; circ(c, lx, ry, BC.r);
      }
    }
  }
  ITEM.binclock = function (c, x, y) {
    shadow(c, x, y, 14, 3);
    rect(c, '#8a5a30', x - 12, y - 6, 24, 6);
    rect(c, '#a8703e', x - 12, y - 7, 24, 1.5);
    rect(c, '#6a4424', x - 2, y - 11, 4, 5);
    c.fillStyle = '#20222c'; rr(c, x - BC.w / 2, y + BC.top, BC.w, BC.h, 3);
    c.fillStyle = 'rgba(255,255,255,0.08)'; rr(c, x - BC.w / 2 + 2, y + BC.top + 1.2, BC.w - 4, 1.6, 0.8);
    binLights(c, x, y, false);
  };
  A.binClockLive = function (c, x, y) { binLights(c, x, y, true); };
  /* v1.359.1: a settling jar, after the river loads board: a glass jar of
     river water with sand, silt and clay in it, on a little wooden stand.
     Every 40 seconds it turns itself over, end over end, and the water goes
     muddy; then it settles as a slowing river drops its load, the sand
     first (in about 2 seconds), the silt next (12) and the clay last (30),
     each in its own layer, and the water clears from the top. Only its
     shadow and stand are painted once (ITEM.settlejar); the jar is drawn
     live (A.settleJarLive), because it turns over */
  var SJ = { cycle: 40, turn: 2.4, hw: 7, hh: 13, cy: -18, sand: 2, silt: 12, clay: 30, layers: [5, 3.5, 2] };
  A.SETTLE_JAR = SJ;
  /* where it is: a, how far it has turned over (0 to 1); sand, silt and
     clay, how much of each has settled (0 to 1) */
  A.settleJarAt = function (t) {
    var tt = Math.max(0, t || 0) % SJ.cycle;
    if (tt < SJ.turn) { var f = tt / SJ.turn; return { a: f * f * (3 - 2 * f), sand: 0, silt: 0, clay: 0 }; }
    var s = tt - SJ.turn, k = function (n) { var v = Math.min(1, s / n); return 1 - (1 - v) * (1 - v); };
    return { a: 0, sand: k(SJ.sand), silt: k(SJ.silt), clay: k(SJ.clay) };
  };
  ITEM.settlejar = function (c, x, y) {
    shadow(c, x, y, 10, 2.6);
    rect(c, '#8a5a30', x - 10, y - 4, 20, 4);
    rect(c, '#a8703e', x - 10, y - 5, 20, 1.4);
  };
  A.settleJarLive = function (c, x, y, t) {
    var at = A.settleJarAt(t), lift = Math.sin(at.a * Math.PI) * 6, H = SJ.hh, W = SJ.hw, L = SJ.layers, i;
    c.save();
    c.translate(x, y + SJ.cy - lift); c.rotate(at.a * Math.PI * 2);
    /* inside the glass */
    c.save(); c.beginPath(); c.rect(-W + 0.6, -H + 0.6, (W - 0.6) * 2, H * 2 - 1.2); c.clip();
    c.fillStyle = 'rgba(200,228,242,0.6)'; c.fillRect(-W, -H, W * 2, H * 2);
    var bot = H - 0.6, ys = bot - L[0] * at.sand, ysi = ys - L[1] * at.silt, yc = ysi - L[2] * at.clay;
    c.fillStyle = '#d8b878'; c.fillRect(-W, ys, W * 2, bot - ys);
    c.fillStyle = '#8a7a64'; c.fillRect(-W, ysi, W * 2, ys - ysi);
    c.fillStyle = '#b89070'; c.fillRect(-W, yc, W * 2, ysi - yc);
    if (at.sand > 0.5) { c.fillStyle = 'rgba(140,110,60,0.6)'; for (i = 0; i < 6; i++) c.fillRect(-W + 1 + i * 2.2, ys + 1 + (i % 2), 0.8, 0.8); }
    /* what is still held up in the water: a muddy cloud whose top sinks as
       the clay settles, paler as the silt goes */
    var top = -H + 2 + (yc - (-H + 2)) * at.clay, haze = 0.55 + 0.35 * (1 - at.silt);
    if (at.clay < 1 && yc > top) { c.fillStyle = 'rgba(150,112,72,' + haze.toFixed(3) + ')'; c.fillRect(-W, top, W * 2, yc - top); }
    if (at.sand < 1) { c.fillStyle = 'rgba(200,160,96,0.9)'; for (i = 0; i < 7; i++) { var gy = -H + 3 + ((i * 5 + (1 - at.sand) * 9) % 1) + (ys + H - 4) * (at.sand * 0.8 + (i % 4) * 0.05); c.fillRect(-W + 1.2 + i * 1.8, Math.min(ys - 1, gy), 0.9, 0.9); } }
    c.restore();
    /* the glass and its lid */
    nib(c, 'rgba(110,150,170,0.8)', 0.8); c.strokeRect(-W, -H, W * 2, H * 2);
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(-W + 1.3, -H + 2, 0.9, H * 1.3);
    rect(c, '#6a8a9a', -W - 0.6, -H - 3.2, W * 2 + 1.2, 3.2);
    rect(c, '#8aa8b8', -W - 0.6, -H - 3.2, W * 2 + 1.2, 1);
    c.restore();
  };
  /* v1.360.1: a model spine, after the spine board: a little model of the
     spine seen from the front, on a stand, its parts in four colours: the
     seven neck bones blue, the twelve of the middle back green, the five of
     the lower back orange and the sacrum red, with the tailbone under it.
     It bends gently from side to side, once every 6 seconds, each bone a
     little more than the one below it, the sacrum held still on its stand.
     Only its shadow, stand, hips and sacrum are painted once
     (ITEM.spinemodel); the rest of the spine is drawn live
     (A.spineModelLive) */
  var SPM = { cycle: 6, bend: 0.012, base: -9, parts: [['cer', 7, 1.25, 4.2, '#5a9ae8'], ['tho', 12, 1.4, 5.2, '#5ab86a'], ['lum', 5, 1.9, 6.6, '#f0a040']], sacrum: '#e8584a' };
  A.SPINE_MODEL = SPM;
  /* how far it leans, from -1 to 1 */
  A.spineModelAt = function (t) { return Math.sin(Math.max(0, t || 0) * TAU / SPM.cycle); };
  ITEM.spinemodel = function (c, x, y) {
    shadow(c, x, y, 10, 2.6);
    rect(c, '#8a5a30', x - 9, y - 4, 18, 4);
    rect(c, '#a8703e', x - 9, y - 5, 18, 1.4);
    rect(c, '#7a7e86', x - 0.7, y - 9, 1.4, 5);
    /* the hip bones either side of the sacrum, and the sacrum and tailbone,
       which do not move */
    var cy = y + SPM.base;
    c.fillStyle = '#ece2c8';
    pen(c, x - 3, cy - 5.5); c.quadraticCurveTo(x - 10, cy - 8.5, x - 9.5, cy - 4); c.quadraticCurveTo(x - 8, cy - 0.5, x - 3.5, cy - 0.5); shut(c);
    pen(c, x + 3, cy - 5.5); c.quadraticCurveTo(x + 10, cy - 8.5, x + 9.5, cy - 4); c.quadraticCurveTo(x + 8, cy - 0.5, x + 3.5, cy - 0.5); shut(c);
    c.fillStyle = SPM.sacrum; pen(c, x - 3.6, cy - 6); c.lineTo(x + 3.6, cy - 6); c.lineTo(x + 1, cy); c.lineTo(x - 1, cy); shut(c);
    c.fillStyle = '#c8483a'; circ(c, x, cy + 0.9, 0.8);
  };
  A.spineModelLive = function (c, x, y, t) {
    var lean = A.spineModelAt(t), cx = x, cy = y + SPM.base, a = 0, i, j, P = SPM.parts;
    var px = cx, py = cy - 6;
    for (i = P.length - 1; i >= 0; i--) {
      for (j = 0; j < P[i][1]; j++) {
        a += SPM.bend * lean;
        var h = P[i][2], w = P[i][3] * (i === 2 ? 1 - j * 0.03 : i === 1 ? 1 - j * 0.012 : 1 - j * 0.02);
        var nx = px + Math.sin(a) * h, ny = py - Math.cos(a) * h;
        c.save(); c.translate((px + nx) / 2, (py + ny) / 2); c.rotate(a);
        c.fillStyle = P[i][4]; rr(c, -w / 2, -h / 2 + 0.15, w, h - 0.3, Math.min(0.7, h / 3));
        c.fillRect(-w / 2 - 1.1, -h * 0.15, w + 2.2, h * 0.38);
        c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-w / 2 + 0.5, -h / 2 + 0.3, w * 0.35, 0.45);
        c.restore();
        px = nx; py = ny;
      }
    }
  };
  /* v1.361.1: a kaleidoscope, after the nature patterns board: a red tube
     on a little wooden stand, its eyepiece at the left end and at the right
     end a turning cell of coloured pieces; a round picture above it shows
     what you would see through it: the pieces copied round and round by
     its mirrors into a pattern with six mirrored parts, which slowly
     changes as the cell turns (the Huntington Library: David Brewster
     invented it in 1816 and named it from the Greek words for beautiful
     image viewer; Wikipedia: its mirrors are tilted to each other, and
     turning the cell moves the pieces and changes the view). The pattern
     comes back the same every 30 seconds. Only its shadow, stand, tube and
     the dark round picture are painted once (ITEM.kaleidoscope); the
     cell's pieces and the pattern are drawn live (A.kaleidoscopeLive) */
  var KAL = { cycle: 30, cx: 0, cy: -38, r: 8.4, wheel: [10.2, -26.4, 3.4],
    pieces: [[1, 2, 0.1, 0.3, 1.6, '#ff5a6e'], [2, 1, 0.55, 0.8, 1.3, '#ffd23f'], [3, 3, 0.3, 0.05, 1.1, '#4fa6e8'], [1, 4, 0.8, 0.6, 1.0, '#5ad07a'], [2, 2, 0.15, 0.45, 0.9, '#c87af0']] };
  A.KALEIDOSCOPE = KAL;
  /* the pieces in one mirrored part at time t: each with how far out it is
     (0 to 1 of the picture's size), its angle (0 to 30 degrees, in
     radians), its size and its colour */
  A.kaleidoscopeAt = function (t) {
    var u = Math.max(0, t || 0) / KAL.cycle;
    return KAL.pieces.map(function (P) {
      var f = u * P[0] + P[2], tri = 1 - Math.abs(2 * (f - Math.floor(f)) - 1);
      return { r: 0.22 + 0.66 * (0.5 + 0.5 * Math.cos(TAU * (u * P[1] + P[3]))), a: tri * Math.PI / 6, s: P[4], col: P[5] };
    });
  };
  /* every copy of each piece: six turns, each with its mirror image */
  A.kaleidoscopeCopies = function (t) {
    var out = [];
    A.kaleidoscopeAt(t).forEach(function (q, i) {
      for (var k = 0; k < 6; k++) [1, -1].forEach(function (m) { out.push({ i: i, a: k * Math.PI / 3 + m * q.a, r: q.r, s: q.s, col: q.col }); });
    });
    return out;
  };
  ITEM.kaleidoscope = function (c, x, y) {
    shadow(c, x, y, 12, 3);
    /* the stand: a little wooden base and two legs */
    rect(c, '#8a5a30', x - 10, y - 3.5, 20, 3.5);
    rect(c, '#a8703e', x - 10, y - 4.5, 20, 1.4);
    nib(c, '#8a5a30', 1.6); c.lineCap = 'round';
    sline(c, x - 5, y - 4, x - 2, y - 21); sline(c, x + 5, y - 4, x + 2, y - 23);
    /* the tube, rising a little to the right */
    c.save(); c.translate(x, y - 24); c.rotate(-0.18);
    c.fillStyle = '#c8384a'; rr(c, -11, -3, 21, 6, 2.4);
    c.fillStyle = '#e85a6a'; c.fillRect(-10, -2.4, 19, 1.3);
    rect(c, '#d8b048', -12.2, -3.4, 2.4, 6.8);
    rect(c, '#2a2a34', -12.9, -1.4, 1, 2.8);
    rect(c, '#d8b048', 8.6, -3.8, 2, 7.6);
    c.restore();
    /* the round picture of what you would see through it, its brass rim
       and dark glass */
    var cx = x + KAL.cx, cy = y + KAL.cy;
    c.fillStyle = '#b8902a'; circ(c, cx, cy, KAL.r + 1.4);
    c.fillStyle = '#1c1a2a'; circ(c, cx, cy, KAL.r);
    c.fillStyle = 'rgba(255,255,255,0.5)';
    pen(c, x - 1.6, y - 28.2); c.lineTo(cx - 1.2, cy + KAL.r + 1); c.lineTo(cx + 1.2, cy + KAL.r + 1); c.lineTo(x + 0.4, y - 28.6); shut(c);
  };
  A.kaleidoscopeLive = function (c, x, y, t) {
    var cx = x + KAL.cx, cy = y + KAL.cy, R = KAL.r, W = KAL.wheel, turn = Math.max(0, t || 0) / KAL.cycle * TAU;
    /* the cell at the end of the tube, turning */
    var wx = x + W[0], wy = y + W[1];
    for (var k = 0; k < 5; k++) {
      c.fillStyle = KAL.pieces[k][5];
      c.beginPath(); c.moveTo(wx, wy); c.arc(wx, wy, W[2], turn + k * TAU / 5, turn + (k + 1) * TAU / 5); c.closePath(); c.fill();
    }
    c.fillStyle = 'rgba(255,255,255,0.45)'; circ(c, wx, wy, W[2] * 0.3);
    /* the pattern: each piece, six times round, each with its mirror image */
    c.save(); c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.clip();
    A.kaleidoscopeCopies(t).forEach(function (q) {
      c.fillStyle = q.col; circ(c, cx + Math.cos(q.a - Math.PI / 2) * q.r * R, cy + Math.sin(q.a - Math.PI / 2) * q.r * R, q.s);
    });
    c.fillStyle = '#ffffff'; circ(c, cx, cy, 0.9);
    c.restore();
  };
  /* v1.362.1: a toy train set, after the electric travel board: an oval
     of track on the floor, seen from above and a little in front, with a
     little electric engine and two carriages running round and round it,
     once every 8 seconds, the engine with a folding arm on its roof like a
     real electric train's. Only its shadow and the track are painted once
     (ITEM.trainset); the train is drawn live (A.trainSetLive) */
  var TRS = { lap: 8, cx: 0, cy: -12, rx: 26, ry: 10, cars: [['#e8584a', 1], ['#3a7ad8', 0], ['#5ab86a', 0]], gap: 0.4, len: 8.4, wid: 4.2, ht: 4.6 };
  A.TRAIN_SET = TRS;
  /* where each car is at time t: its angle round the oval (the engine
     first), its place, and which way it is heading */
  A.trainSetAt = function (t) {
    var a0 = Math.max(0, t || 0) / TRS.lap * TAU;
    return TRS.cars.map(function (C, i) {
      var a = a0 - i * TRS.gap;
      return { a: a, x: TRS.cx + Math.cos(a) * TRS.rx, y: TRS.cy + Math.sin(a) * TRS.ry, dir: Math.atan2(Math.cos(a) * TRS.ry, -Math.sin(a) * TRS.rx), col: C[0], engine: !!C[1] };
    });
  };
  ITEM.trainset = function (c, x, y) {
    shadow(c, x, y - 11, 29, 12);
    var cx = x + TRS.cx, cy = y + TRS.cy, k;
    /* sleepers round the oval, then the two rails */
    c.fillStyle = '#8a5a30';
    for (k = 0; k < 38; k++) {
      var a = k / 38 * TAU, px = cx + Math.cos(a) * TRS.rx, py = cy + Math.sin(a) * TRS.ry, d = Math.atan2(Math.cos(a) * TRS.ry, -Math.sin(a) * TRS.rx);
      c.save(); c.translate(px, py); c.rotate(d); c.fillRect(-0.7, -2.6, 1.4, 5.2); c.restore();
    }
    nib(c, '#9aa0a8', 0.7);
    c.beginPath(); c.ellipse(cx, cy, TRS.rx + 1.8, TRS.ry + 1.6, 0, 0, TAU); c.stroke();
    c.beginPath(); c.ellipse(cx, cy, TRS.rx - 1.8, TRS.ry - 1.6, 0, 0, TAU); c.stroke();
  };
  A.trainSetLive = function (c, x, y, t) {
    var P = A.trainSetAt(t).slice().sort(function (p, q) { return p.y - q.y; }), sq = TRS.ry / TRS.rx;
    /* each car is drawn in the floor's own plane, squashed the way the
       oval is, and raised into a little block */
    function body(p, lift, col, roof) {
      c.save(); c.translate(x + TRS.cx, y + TRS.cy - lift); c.scale(1, sq);
      c.translate(Math.cos(p.a) * TRS.rx, Math.sin(p.a) * TRS.rx); c.rotate(p.a + Math.PI / 2);
      c.fillStyle = col; rr(c, -TRS.len / 2, -TRS.wid / 2, TRS.len, TRS.wid, 0.9);
      if (roof) {
        c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(-TRS.len / 2 + 0.8, -TRS.wid / 2 + 0.5, TRS.len - 1.6, 0.7);
        if (p.engine) {
          c.fillStyle = '#ffd23f'; c.fillRect(TRS.len / 2 - 1.4, -TRS.wid / 2, 1.4, TRS.wid);
          nib(c, '#3a3e46', 0.6); c.beginPath(); c.moveTo(-1.8, 0); c.lineTo(-0.2, -1.1); c.lineTo(1.2, 0); c.stroke();
        }
      }
      c.restore();
    }
    var SIDE = { '#e8584a': '#a83a30', '#3a7ad8': '#2a5aa0', '#5ab86a': '#3a8a4a' };
    P.forEach(function (p) {
      for (var h = 0; h < TRS.ht; h += 0.5) body(p, h, SIDE[p.col] || '#555', false);
      body(p, TRS.ht, p.col, true);
    });
  };
  /* v1.363.1: a mountain height chart, after the high peaks board: a
     framed picture of Kilimanjaro, Aconcagua, Elbrus and Kosciuszko side by
     side, all drawn to the same scale, so Aconcagua stands tallest and
     Kosciuszko not half as tall as the rest; a little red flag climbs to
     the top of each in turn, 2 seconds on each. The chart is painted once
     (ITEM.peakchart); the flag is drawn live (A.peakChartLive) */
  var PKC = { base: -7, scale: 24 / 7000, half: 6.5, each: 2, peaks: [['kil', 5895, -15, '#8a7a6a'], ['aco', 6960, -5, '#6a6058'], ['elb', 5642, 5, '#8a8a92'], ['kos', 2228, 15, '#6a9a5a']] };
  A.PEAK_CHART = PKC;
  /* which peak the flag is on at time t, and where its top is */
  A.peakChartAt = function (t) {
    var i = Math.floor(Math.max(0, t || 0) / PKC.each) % PKC.peaks.length, P = PKC.peaks[i];
    return { i: i, id: P[0], x: P[2], y: PKC.base - P[1] * PKC.scale };
  };
  ITEM.peakchart = function (c, x, y) {
    rect(c, 'rgba(0,0,0,0.12)', x - 22, y - 38, 48, 40);
    rect(c, '#8a5f36', x - 24, y - 40, 48, 40);
    var g = c.createLinearGradient(0, y - 37, 0, y - 3); g.addColorStop(0, '#a8d0ec'); g.addColorStop(1, '#e8f2f4');
    c.fillStyle = g; c.fillRect(x - 21, y - 37, 42, 34);
    rect(c, '#c8b878', x - 21, y + PKC.base, 42, -PKC.base - 3);
    PKC.peaks.forEach(function (P) {
      var px = x + P[2], top = y + PKC.base - P[1] * PKC.scale, h = P[1] * PKC.scale;
      c.fillStyle = P[3]; pen(c, px - PKC.half, y + PKC.base); c.lineTo(px, top); c.lineTo(px + PKC.half, y + PKC.base); shut(c);
      if (P[1] > 4000) { c.fillStyle = '#f8fafc'; pen(c, px - PKC.half * 0.3, top + h * 0.3); c.lineTo(px, top); c.lineTo(px + PKC.half * 0.3, top + h * 0.3); shut(c); }
    });
    nib(c, 'rgba(36,48,58,0.35)', 0.4);
    for (var m = 1000; m <= 7000; m += 1000) { var ly = y + PKC.base - m * PKC.scale; sline(c, x - 21, ly, x - 19, ly); }
  };
  A.peakChartLive = function (c, x, y, t) {
    var f = A.peakChartAt(t), fx = x + f.x, fy = y + f.y;
    nib(c, '#3a3e46', 0.6); sline(c, fx, fy, fx, fy - 5);
    c.fillStyle = '#e8384a'; pen(c, fx, fy - 5); c.lineTo(fx + 3.4, fy - 4); c.lineTo(fx, fy - 3); shut(c);
  };
  /* v1.364.1: an Earth history clock, after the deep time board: a round
     clock for the wall whose face is split into the four eons, each as big
     as the time it lasted (the Hadean 536 million years, the Archaean 1,531
     million, the Proterozoic 1,961 million and the Phanerozoic 539
     million, from the Geological Survey of Western Australia's dates), so
     the Proterozoic takes up nearly half of it. Its one hand sweeps through
     all of Earth's history once every 24 seconds, as if it were one day,
     and the eon it is in glows. The face is painted once (ITEM.eonclock);
     the hand and the glow are drawn live (A.eonClockLive) */
  var EOC = { cy: -22, r: 17, day: 24, eons: [['had', 536, '#6a6a8a'], ['arc', 1531, '#b8a878'], ['pro', 1961, '#7ab8c8'], ['pha', 539, '#7ab86a']] };
  EOC.total = EOC.eons.reduce(function (s, E) { return s + E[1]; }, 0);
  A.EON_CLOCK = EOC;
  /* where each eon's wedge starts and ends, as parts of the whole way round
     from the top */
  A.eonClockParts = function () {
    var at = 0;
    return EOC.eons.map(function (E) { var p = { id: E[0], from: at / EOC.total, to: (at + E[1]) / EOC.total }; at += E[1]; return p; });
  };
  /* how far round the hand is at time t, and which eon it is in */
  A.eonClockAt = function (t) {
    var tt = Math.max(0, +t || 0), f = (tt % EOC.day) / EOC.day, parts = A.eonClockParts(), i = 0;
    while (i < parts.length - 1 && f >= parts[i].to) i++;
    return { f: f, i: i, id: parts[i].id, a: -Math.PI / 2 + f * Math.PI * 2 };
  };
  function eonWedge(c, x, y, r, from, to) {
    var a0 = -Math.PI / 2 + from * Math.PI * 2, a1 = -Math.PI / 2 + to * Math.PI * 2;
    pen(c, x, y); c.arc(x, y, r, a0, a1); c.closePath();
  }
  ITEM.eonclock = function (c, x, y) {
    var cy = y + EOC.cy;
    c.fillStyle = 'rgba(0,0,0,0.12)'; pen(c, x + 2, cy + 2); c.arc(x + 2, cy + 2, EOC.r + 3, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#8a5f36'; pen(c, x, cy); c.arc(x, cy, EOC.r + 3, 0, Math.PI * 2); c.fill();
    A.eonClockParts().forEach(function (p, i) { c.fillStyle = EOC.eons[i][2]; eonWedge(c, x, cy, EOC.r, p.from, p.to); c.fill(); });
    nib(c, 'rgba(40,34,50,0.45)', 0.5);
    A.eonClockParts().forEach(function (p) { var a = -Math.PI / 2 + p.from * Math.PI * 2; sline(c, x, cy, x + Math.cos(a) * EOC.r, cy + Math.sin(a) * EOC.r); });
    nib(c, '#f6f0e0', 0.8); sline(c, x, cy - EOC.r + 0.5, x, cy - EOC.r + 3);
    rect(c, '#8a5f36', x - 1.5, cy + EOC.r + 2, 3, 3);
  };
  A.eonClockLive = function (c, x, y, t) {
    var h = A.eonClockAt(t), p = A.eonClockParts()[h.i], cy = y + EOC.cy;
    c.fillStyle = 'rgba(255,240,180,0.45)'; eonWedge(c, x, cy, EOC.r, p.from, p.to); c.fill();
    nib(c, '#ffd84a', 0.9); eonWedge(c, x, cy, EOC.r - 0.4, p.from, p.to); c.stroke();
    nib(c, '#282232', 1.3); c.lineCap = 'round'; sline(c, x, cy, x + Math.cos(h.a) * (EOC.r - 2), cy + Math.sin(h.a) * (EOC.r - 2));
    c.fillStyle = '#282232'; pen(c, x, cy); c.arc(x, cy, 1.6, 0, Math.PI * 2); c.fill();
  };
  /* v1.365.1: a rocking camel, after the camel cousins board: a wooden
     toy Bactrian camel, with its two humps and a red blanket between them,
     standing on two curved rockers that gently rock it to and fro, once
     every 2.4 seconds. The rockers roll on the floor as they rock, as real
     ones do, so their lowest point always touches it. Only its shadow is
     painted once (ITEM.rockcamel); the camel and its rockers are drawn
     live (A.rockCamelLive) */
  var RKC = { R: 42, amp: 0.16, period: 2.4, half: 20, body: '#c8955a', wood: '#8a5f36', blanket: '#d8443a' };
  A.ROCK_CAMEL = RKC;
  /* how far it is tipped at time t (forwards is plus), and how far the
     rockers have rolled along the floor */
  A.rockCamelAt = function (t) {
    var a = RKC.amp * Math.sin(Math.max(0, +t || 0) / RKC.period * Math.PI * 2);
    return { a: a, roll: -RKC.R * a };
  };
  ITEM.rockcamel = function (c, x, y) {
    shadow(c, x, y, 20, 4);
  };
  A.rockCamelLive = function (c, x, y, t) {
    var r = A.rockCamelAt(t), R = RKC.R, h = RKC.half;
    c.save(); c.translate(x + r.roll, y - R); c.rotate(r.a); c.translate(0, R);
    /* the rockers: an arc of the circle the toy rolls on, with its two legs
       pairs standing on it */
    var a0 = Math.asin(h / R);
    nib(c, RKC.wood, 2.6); c.lineCap = 'round';
    pen(c, -h, -R + Math.sqrt(R * R - h * h) - 0.0); c.arc(0, -R, R, Math.PI / 2 + a0, Math.PI / 2 - a0, true); c.stroke();
    nib(c, RKC.wood, 2.2);
    sline(c, -11, -2.4, -9, -16); sline(c, 11, -2.4, 9, -16);
    /* the camel */
    c.fillStyle = RKC.body; ell(c, 0, -19, 15, 6);
    ell(c, -6, -25, 5, 6); ell(c, 6, -25, 5, 6);
    c.fillStyle = RKC.blanket; c.fillRect(-2.5, -26, 5, 8);
    nib(c, RKC.body, 4); pen(c, 12, -21); c.quadraticCurveTo(19, -20, 19, -31); c.stroke();
    c.fillStyle = RKC.body; ell(c, 22, -33, 5, 3, 0.15);
    c.fillStyle = '#1a1a1a'; ell(c, 23, -34.5, 0.9, 0.9);
    nib(c, RKC.body, 1.4); sline(c, -15, -19, -18, -12);
    c.restore();
  };
  /* v1.366.1: wind chimes, after the named winds board: five silver tubes
     of different lengths hanging on strings from a wooden ring, with a
     little wooden sail in the middle. Each tube swings gently on its
     string like a pendulum, and as with any pendulum the longer ones swing
     more slowly: the time of each swing grows with the square root of its
     length. Only the hook is painted once (ITEM.windchimes); the ring, the
     tubes and the sail are drawn live (A.windChimesLive) */
  var WCH = { top: -40, ring: 11, amp: 0.13, base: 2.6, long: 24, tubes: [[-8, 24], [-4, 20], [0, 17], [4, 14], [8, 11]], sail: 26, metal: '#b8c4cc', wood: '#8a5f36' };
  A.WIND_CHIMES = WCH;
  /* how far each tube (and, last, the sail) is swung at time t, and how
     long each one's swing takes */
  A.windChimesAt = function (t) {
    var tt = Math.max(0, +t || 0), out = WCH.tubes.map(function (T, i) {
      var P = WCH.base * Math.sqrt(T[1] / WCH.long);
      return { x: T[0], len: T[1], period: P, a: WCH.amp * Math.sin(tt / P * Math.PI * 2 + i * 1.3) };
    });
    var Ps = WCH.base * Math.sqrt(WCH.sail / WCH.long);
    out.push({ x: 0, len: WCH.sail, period: Ps, a: WCH.amp * 0.7 * Math.sin(tt / Ps * Math.PI * 2 + 0.6), sail: true });
    return out;
  };
  ITEM.windchimes = function (c, x, y) {
    nib(c, '#5a4a3a', 1.6); c.lineCap = 'round';
    pen(c, x, y + WCH.top - 8); c.lineTo(x, y + WCH.top - 3); c.stroke();
    rect(c, '#5a4a3a', x - 3, y + WCH.top - 10, 6, 2);
  };
  A.windChimesLive = function (c, x, y, t) {
    var S = A.windChimesAt(t), ty = y + WCH.top;
    nib(c, 'rgba(60,50,40,0.6)', 0.6);
    sline(c, x, ty - 3, x - WCH.ring + 1, ty); sline(c, x, ty - 3, x + WCH.ring - 1, ty);
    S.forEach(function (T) {
      var px = x + T.x, py = ty + 1.5, sx = Math.sin(T.a), cy = Math.cos(T.a);
      if (T.sail) {
        var ex = px + sx * T.len, ey = py + cy * T.len;
        nib(c, 'rgba(60,50,40,0.6)', 0.5); sline(c, px, py, ex, ey);
        c.save(); c.translate(ex, ey); c.rotate(-T.a);
        c.fillStyle = WCH.wood; ell(c, 0, 4, 3.4, 5.2);
        c.restore();
        return;
      }
      var s0 = 3, ax = px + sx * s0, ay = py + cy * s0, bx = px + sx * T.len, by = py + cy * T.len;
      nib(c, 'rgba(60,50,40,0.6)', 0.5); sline(c, px, py, ax, ay);
      nib(c, WCH.metal, 2.4); c.lineCap = 'butt'; sline(c, ax, ay, bx, by);
      nib(c, 'rgba(255,255,255,0.7)', 0.6); sline(c, ax - 0.6 * cy, ay + 0.6 * sx, bx - 0.6 * cy, by + 0.6 * sx);
      c.lineCap = 'round';
    });
    c.fillStyle = WCH.wood; ell(c, x, ty, WCH.ring, 2.4);
  };
  /* v1.367.1: a metronome, after the note lengths board: a wooden case
     like a little pyramid, with a pendulum arm that swings from side to
     side, one swing for each beat, and a brass weight on the arm. The
     weight slowly slides up and down the arm, and as on a real metronome
     the higher it is, the slower the beat: from 120 beats a minute with
     the weight at the bottom to 60 with it at the top, over half a minute.
     Only the case is painted once (ITEM.metronome); the arm and its
     weight are drawn live (A.metronomeLive) */
  var MET = { pivot: 7, len: 33, amp: 0.34, b0: 1.5, b1: 0.5, cycle: 30, lo: 11, hi: 27, case: '#8a5a30', face: '#e8d0a0', arm: '#3a3a40', brass: '#c8a040' };
  A.METRONOME = MET;
  /* at time t: the arm's angle, the beats so far, the beats a minute and
     where the weight sits along the arm (p is 0 at the bottom, 1 at the top) */
  A.metronomeAt = function (t) {
    var tt = Math.max(0, +t || 0), w = Math.PI * 2 / MET.cycle;
    var b = MET.b0 - MET.b1 * Math.cos(w * tt), beats = MET.b0 * tt - MET.b1 / w * Math.sin(w * tt);
    var p = (MET.b0 + MET.b1 - b) / (2 * MET.b1);
    return { a: MET.amp * Math.sin(Math.PI * beats), beats: beats, bpm: b * 60, p: p, at: MET.lo + p * (MET.hi - MET.lo) };
  };
  ITEM.metronome = function (c, x, y) {
    shadow(c, x, y, 17, 4);
    c.fillStyle = MET.case; c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x + 14, y); c.lineTo(x + 5, y - 44); c.lineTo(x - 5, y - 44); c.closePath(); c.fill();
    rect(c, '#6a4220', x - 15, y - 3, 30, 3);
    c.fillStyle = MET.face; c.beginPath(); c.moveTo(x - 9, y - 5); c.lineTo(x + 9, y - 5); c.lineTo(x + 3.4, y - 40); c.lineTo(x - 3.4, y - 40); c.closePath(); c.fill();
    nib(c, 'rgba(90,60,30,0.6)', 0.6);
    for (var i = 0; i < 8; i++) { var yy = y - 12 - i * 3.6; sline(c, x - 1.6, yy, x + 1.6, yy); }
    c.fillStyle = '#5a3a1a'; ell(c, x, y - 44, 5, 1.6);
  };
  A.metronomeLive = function (c, x, y, t) {
    var m = A.metronomeAt(t), px = x, py = y - MET.pivot, sa = Math.sin(m.a), ca = Math.cos(m.a);
    nib(c, MET.arm, 1.6); c.lineCap = 'round';
    sline(c, px, py, px + sa * MET.len, py - ca * MET.len);
    c.save(); c.translate(px + sa * m.at, py - ca * m.at); c.rotate(m.a);
    c.fillStyle = MET.brass; c.beginPath(); c.moveTo(-3.6, 2.2); c.lineTo(3.6, 2.2); c.lineTo(2.4, -2.6); c.lineTo(-2.4, -2.6); c.closePath(); c.fill();
    c.restore();
    c.fillStyle = MET.arm; ell(c, px, py, 1.8, 1.8);
  };
  /* v1.368.1: a marble run, after the friction board: a wooden frame
     with four sloping ramps, one under the other. A glass marble rolls
     down the top ramp, drops onto the next one and rolls back the other
     way, and so on to the bottom, speeding up as it rolls downhill each
     time; then a little lift carries it back up to the top to go round
     again. It turns as it rolls, without slipping: once round for every
     length of its own edge that it rolls. The ramps take it as far right
     as left, so it turns back to just as it was each time round. Only the
     frame and the ramps are painted once (ITEM.marblerun); the marble and
     the lift's cup are drawn live (A.marbleRunLive) */
  var MRN = { r: 3, liftX: -21, sit: 1.3, ramp: 1.1, fall: 0.25, last: 0.35, lift: 1.6, hop: 0.3,
    ramps: [{ x0: -16, x1: 14, y0: -40, y1: -37 }, { x0: 16, x1: -12, y0: -30, y1: -27 }, { x0: -14, x1: 14, y0: -20, y1: -17 }, { x0: 16, x1: -14, y0: -10, y1: -7 }],
    wood: '#a8703c', dark: '#6a4220', glass: '#3a8ad8' };
  A.MARBLE_RUN = MRN;
  MRN.cycle = 4 * MRN.ramp + 3 * MRN.fall + MRN.last + MRN.lift + MRN.hop;
  /* where the marble is at time t (x and y from the foot of the frame), and
     how far it has turned: on a ramp (0 to 3), falling to the next, falling
     into the lift's cup, riding the lift up, or hopping onto the top ramp */
  A.marbleRunAt = function (t) {
    var R = MRN, Q = R.ramps, tt = ((Math.max(0, +t || 0)) % R.cycle), i, turned = 0, top = Q[0].y0 - R.r - R.sit - 4;
    var on = function (q, f) { return { x: q.x0 + (q.x1 - q.x0) * f, y: q.y0 + (q.y1 - q.y0) * f - R.r - R.sit }; };
    var out = function (o, stage, k, f, turn, cup) { o.stage = stage; o.ramp = k; o.f = f; o.turn = turn; o.cup = cup; o.cycle = R.cycle; return o; };
    for (i = 0; i < 4; i++) {
      var q = Q[i];
      if (tt < R.ramp) {
        var u = tt / R.ramp, f = 0.3 * u + 0.7 * u * u;
        return out(on(q, f), 'ramp', i, f, (turned + (q.x1 - q.x0) * f) / R.r, i === 0 ? top + R.r + (-2 - top - R.r) * u : -2);
      }
      tt -= R.ramp; turned += q.x1 - q.x0;
      if (i < 3) {
        if (tt < R.fall) {
          var g = tt / R.fall, a = on(q, 1), b = on(Q[i + 1], 0);
          return out({ x: a.x + (b.x - a.x) * g, y: a.y + (b.y - a.y) * g * g }, 'fall', -1, g, turned / R.r, -2);
        }
        tt -= R.fall;
      }
    }
    var e = on(Q[3], 1);
    if (tt < R.last) { var h = tt / R.last; return out({ x: e.x + (R.liftX - e.x) * h, y: e.y + (-2 - R.r - e.y) * h * h }, 'fall', -1, h, turned / R.r, -2); }
    tt -= R.last;
    if (tt < R.lift) { var l = tt / R.lift, ly = -2 - R.r + (top - (-2 - R.r)) * l; return out({ x: R.liftX, y: ly }, 'lift', -1, l, turned / R.r, ly + R.r); }
    tt -= R.lift;
    var k = tt / R.hop, s0 = on(Q[0], 0);
    return out({ x: R.liftX + (s0.x - R.liftX) * k, y: top + (s0.y - top) * k - Math.sin(k * Math.PI) * 2 }, 'hop', -1, k, turned / R.r, top + R.r);
  };
  ITEM.marblerun = function (c, x, y) {
    var R = MRN;
    shadow(c, x, y, 26, 4);
    rect(c, R.dark, x - 26, y - 52, 4, 52); rect(c, R.dark, x + 22, y - 52, 4, 52);
    rect(c, R.wood, x - 26, y - 3, 52, 3);
    nib(c, R.wood, 2.6); c.lineCap = 'round';
    R.ramps.forEach(function (q) { sline(c, x + q.x0, y + q.y0, x + q.x1, y + q.y1); });
    nib(c, 'rgba(90,60,30,0.45)', 1); sline(c, x + R.liftX, y - 3, x + R.liftX, y + R.ramps[0].y0 - 6);
  };
  A.marbleRunLive = function (c, x, y, t) {
    var m = A.marbleRunAt(t), R = MRN, mx = x + m.x, my = y + m.y;
    c.fillStyle = R.dark; c.fillRect(x + R.liftX - 4, y + m.cup, 8, 2);
    c.fillStyle = R.glass; circ(c, mx, my, R.r);
    c.save(); c.translate(mx, my); c.rotate(m.turn);
    c.fillStyle = '#e8f4ff'; c.fillRect(-R.r * 0.6, -0.6, R.r * 1.2, 1.2);
    c.restore();
  };
  /* v1.369.1: a balance scale, after the weights board: on one pan a pound
     weight, and on the other, one by one, little ounce weights. Until there
     are sixteen the pound is heavier and its side stays down; with the
     sixteenth the beam comes level, because sixteen ounces make a pound.
     Then the ounces are lifted off and it begins again. Only the stand is
     painted once (ITEM.balancescale); the beam, the pans and the weights
     are drawn live (A.balanceScaleLive) */
  var BAL = { post: 40, arm: 16, tilt: 0.32, add: 0.5, hold: 2, off: 1, brass: '#c8a040', iron: '#4a4a52', wood: '#8a5f36' };
  BAL.cycle = 16 * BAL.add + BAL.hold + BAL.off;
  A.BALANCE_SCALE = BAL;
  /* at time t: how many ounce weights are on (0 to 16), and the beam's
     tilt (positive: the pound's side, on the left, is down) */
  A.balanceScaleAt = function (t) {
    var B = BAL, tt = ((Math.max(0, +t || 0)) % B.cycle), n, on;
    if (tt < 16 * B.add) { n = tt / B.add; on = Math.floor(n + 1e-9); }
    else if (tt < 16 * B.add + B.hold) { n = 16; on = 16; }
    else { n = 16 * (1 - (tt - 16 * B.add - B.hold) / B.off); on = Math.ceil(n - 1e-9); }
    /* the beam swings smoothly towards where the weights put it */
    return { ounces: on, a: B.tilt * (16 - n) / 16, cycle: B.cycle };
  };
  ITEM.balancescale = function (c, x, y) {
    var B = BAL;
    shadow(c, x, y, 22, 4);
    rect(c, B.wood, x - 16, y - 5, 32, 5);
    rect(c, '#6a4a2a', x - 2, y - B.post, 4, B.post - 5);
  };
  A.balanceScaleLive = function (c, x, y, t) {
    var B = BAL, m = A.balanceScaleAt(t), py = y - B.post, ca = Math.cos(m.a), sa = Math.sin(m.a);
    var lx = x - ca * B.arm, ly = py + sa * B.arm, rx = x + ca * B.arm, ry = py - sa * B.arm;
    nib(c, '#5a4a3a', 2.4); c.lineCap = 'round'; sline(c, lx, ly, rx, ry);
    c.fillStyle = '#5a4a3a'; ell(c, x, py, 2.4, 2.4);
    [[lx, ly], [rx, ry]].forEach(function (p) {
      nib(c, '#5a4a3a', 0.8); sline(c, p[0], p[1], p[0] - 7, p[1] + 14); sline(c, p[0], p[1], p[0] + 7, p[1] + 14);
      c.fillStyle = '#8a7a5a'; ell(c, p[0], p[1] + 15, 9, 2.4);
    });
    /* the pound weight on the left pan */
    var wy = ly + 13.5;
    c.fillStyle = B.iron; c.beginPath(); c.moveTo(lx - 6, wy); c.lineTo(lx + 6, wy); c.lineTo(lx + 4.4, wy - 8); c.lineTo(lx - 4.4, wy - 8); c.closePath(); c.fill(); circ(c, lx, wy - 9.4, 1.8);
    /* the ounce weights on the right pan, in rows of eight */
    c.fillStyle = B.brass;
    for (var i = 0; i < m.ounces; i++) c.fillRect(rx - 8 + (i % 8) * 2, ry + 13.5 - 2.4 - Math.floor(i / 8) * 2.6, 1.8, 2.4);
  };
  /* v1.370.1: a tide clock, after the coast waters board: a round clock
     for the wall with one hand that goes round once every 12 hours and 25
     minutes of her garden's time. That is the time from one high tide to
     the next on coasts with two tides a day, because a place on the Earth
     takes about 24 hours and 50 minutes to turn round under the Moon
     (Wikipedia, Tide clock). At the top it is high tide and at the bottom
     low tide; the hand goes round clockwise, down the right side towards
     low tide and up the left towards high tide, with twelve marks round
     the face. A little window under the face shows the sea rising and
     falling with it. The face and the window's frame are painted once
     (ITEM.tideclock); the hand and the water are drawn live
     (A.tideClockLive), from GG.Time */
  var TDC = { cy: -32, r: 13, period: 745.25, wy: -11, ww: 20, wh: 9, wood: '#7a5a3a', face: '#f4f0e4', sea: '#3a7ab0', sky: '#d8ecf4', sand: '#e0c890', hand: '#1c303c' };
  A.TIDE_CLOCK = TDC;
  /* her garden's time in minutes, counted on from her first day, so the
     tide runs on past midnight */
  A.tideClockMinutes = function () {
    var T = GG.Time; if (!T) return 0;
    var m = typeof T.minutes === 'number' && isFinite(T.minutes) ? T.minutes : 0, d = typeof T.day === 'number' && isFinite(T.day) ? T.day : 1;
    return (d - 1) * 1440 + m;
  };
  /* where the tide is at minute m of her garden's time: f, how far round
     the hand is from high tide (0) through low tide (0.5) and back; a, the
     hand's angle; level, how high the sea is, from 0 (low) to 1 (high) */
  A.tideClockAt = function (m) {
    if (typeof m !== 'number' || !isFinite(m)) m = A.tideClockMinutes();
    var P = TDC.period, f = (((m % P) + P) % P) / P;
    return { f: f, a: -Math.PI / 2 + f * Math.PI * 2, level: (1 + Math.cos(f * Math.PI * 2)) / 2 };
  };
  ITEM.tideclock = function (c, x, y) {
    var cy = y + TDC.cy, R = TDC.r, i, a;
    c.fillStyle = 'rgba(0,0,0,0.12)'; pen(c, x + 2, cy + 2); c.arc(x + 2, cy + 2, R + 3, 0, TAU); c.fill();
    c.fillStyle = TDC.wood; pen(c, x, cy); c.arc(x, cy, R + 3, 0, TAU); c.fill();
    c.fillStyle = TDC.face; pen(c, x, cy); c.arc(x, cy, R, 0, TAU); c.fill();
    /* high tide at the top, a blue wave; low tide at the bottom, sand */
    c.fillStyle = TDC.sea; pen(c, x - 5, cy - R + 7); c.quadraticCurveTo(x - 2.5, cy - R + 2.5, x, cy - R + 5); c.quadraticCurveTo(x + 2.5, cy - R + 2.5, x + 5, cy - R + 5.5); c.lineTo(x + 5, cy - R + 7); shut(c);
    c.fillStyle = TDC.sand; pen(c, x - 5, cy + R - 4); c.quadraticCurveTo(x, cy + R - 7, x + 5, cy + R - 4); shut(c);
    nib(c, 'rgba(28,48,60,0.55)', 0.6);
    for (i = 0; i < 12; i++) { if (i === 0 || i === 6) continue; a = -Math.PI / 2 + i * TAU / 12; sline(c, x + Math.cos(a) * (R - 2.2), cy + Math.sin(a) * (R - 2.2), x + Math.cos(a) * (R - 0.6), cy + Math.sin(a) * (R - 0.6)); }
    /* the little window under it, its wooden frame */
    rect(c, TDC.wood, x - TDC.ww / 2 - 1.5, y + TDC.wy - 1.5, TDC.ww + 3, TDC.wh + 3);
    rect(c, TDC.sky, x - TDC.ww / 2, y + TDC.wy, TDC.ww, TDC.wh);
    rect(c, TDC.wood, x - 1, cy + R + 2.5, 2, y + TDC.wy - 1.5 - (cy + R + 2.5));
  };
  A.tideClockLive = function (c, x, y, m) {
    var at = A.tideClockAt(m), cy = y + TDC.cy, R = TDC.r;
    /* the sea in the window, higher at high tide, with a little wave on top */
    var h = 1.5 + at.level * (TDC.wh - 3), top = y + TDC.wy + TDC.wh - h;
    c.save(); c.beginPath(); c.rect(x - TDC.ww / 2, y + TDC.wy, TDC.ww, TDC.wh); c.clip();
    c.fillStyle = TDC.sea; pen(c, x - TDC.ww / 2, top + 0.6);
    for (var i = 0; i < 4; i++) { var x0 = x - TDC.ww / 2 + i * TDC.ww / 4; c.quadraticCurveTo(x0 + TDC.ww / 8, top - 0.9, x0 + TDC.ww / 4, top + 0.6); }
    c.lineTo(x + TDC.ww / 2, y + TDC.wy + TDC.wh); c.lineTo(x - TDC.ww / 2, y + TDC.wy + TDC.wh); shut(c);
    c.restore();
    /* the hand */
    nib(c, TDC.hand, 1.4); c.lineCap = 'round';
    sline(c, x, cy, x + Math.cos(at.a) * (R - 3), cy + Math.sin(at.a) * (R - 3));
    c.fillStyle = TDC.hand; circ(c, x, cy, 1.6);
  };
  /* v1.371.1: a blinking light kit, after the circuit parts board: a
     little green circuit board on short legs with a battery pack, a
     resistor, a capacitor and a red LED. The battery charges the capacitor
     slowly through the resistor, faster at first and then more and more
     slowly, as a capacitor does: after one time constant (the resistor's
     ohms times the capacitor's farads, here 0.8 seconds) it is about 63%
     charged (Wikipedia, RC time constant). When it is 90% charged, it
     empties all at once through the LED, which flashes, and it begins
     again, about every 2 seconds. Its board, its battery, its resistor and
     the capacitor's case are painted once (ITEM.blinker); the charge in
     the capacitor and the LED are drawn live (A.blinkerLive) */
  var BLK = { tau: 0.8, at: 0.9, flash: 0.15, board: '#2e6a40', cap: '#2a4a9a', fill: '#7ac0ff', red: '#ff5a4a', dim: '#a8443c' };
  BLK.charge = -BLK.tau * Math.log(1 - BLK.at);
  BLK.cycle = BLK.charge + BLK.flash;
  A.BLINKER = BLK;
  /* at time t: q, how charged the capacitor is (0 to 1); lit, how bright
     the LED is (0 to 1) */
  A.blinkerAt = function (t) {
    var B = BLK, tt = Math.max(0, +t || 0) % B.cycle;
    if (tt < B.charge) return { q: 1 - Math.exp(-tt / B.tau), lit: 0, cycle: B.cycle };
    var f = (tt - B.charge) / B.flash;
    return { q: B.at * (1 - f), lit: 1 - f * 0.6, cycle: B.cycle };
  };
  ITEM.blinker = function (c, x, y) {
    var B = BLK;
    shadow(c, x, y, 20, 3.4);
    rect(c, '#9a9aa2', x - 17, y - 4, 2, 4); rect(c, '#9a9aa2', x + 15, y - 4, 2, 4);
    rect(c, B.board, x - 20, y - 8, 40, 5);
    rect(c, '#3e8a54', x - 20, y - 8, 40, 1.2);
    /* the battery pack on the left: two cells in a black holder */
    rect(c, '#26262c', x - 18, y - 15, 12, 7);
    rect(c, '#d8a020', x - 17, y - 14, 4.6, 5); rect(c, '#d8a020', x - 11.6, y - 14, 4.6, 5);
    /* the resistor, lying on the board, with its coloured stripes */
    rect(c, '#e8d0a0', x - 4, y - 11, 8, 3);
    rect(c, '#7a4a20', x - 2.6, y - 11, 1, 3); rect(c, '#26262c', x - 0.8, y - 11, 1, 3); rect(c, '#d83a2a', x + 1, y - 11, 1, 3);
    /* the capacitor's case, standing up */
    rect(c, B.cap, x + 5, y - 20, 6, 12);
    rect(c, '#c8ccd4', x + 5, y - 20, 6, 1.4);
    /* the LED's legs */
    nib(c, '#c8ccd4', 0.8); sline(c, x + 14, y - 8, x + 14, y - 14); sline(c, x + 17, y - 8, x + 17, y - 13);
  };
  A.blinkerLive = function (c, x, y, t) {
    var B = BLK, s = A.blinkerAt(t), h = 9.6 * s.q;
    c.fillStyle = B.fill; c.fillRect(x + 6, y - 9 - h, 4, h);
    if (s.lit > 0) { c.fillStyle = 'rgba(255,120,100,' + (0.45 * s.lit) + ')'; circ(c, x + 15.5, y - 17, 7 * s.lit + 2); }
    c.fillStyle = s.lit > 0 ? B.red : B.dim;
    c.beginPath(); c.moveTo(x + 13, y - 14); c.lineTo(x + 13, y - 17); c.arc(x + 15.5, y - 17, 2.5, Math.PI, 0); c.lineTo(x + 18, y - 14); c.closePath(); c.fill();
  };
  /* v1.372.1: a gear drawing set, after the maths makers board: a small
     drawing board on a stand with a clear ring of 96 teeth pinned to it.
     A little toothed wheel rolls round inside the ring, and a pen in one
     of its holes draws a looping curve (a hypotrochoid). How many loops it
     makes, and how many times the wheel goes round before the pen gets
     back where it began, come from the two numbers of teeth cut down to
     lowest terms: 96 and 60 are 8 and 5, so a wheel of 60 teeth makes 8
     loops in 5 times round; 96 and 40 are 12 and 5, so 12 loops in 5
     times round; 96 and 72 are 4 and 3, so 4 loops in 3 times round
     (Craig Kaplan, University of Waterloo, on Spirograph curves, Bridges
     2016). Each pattern is drawn, stays a moment and is wiped for the
     next, in another colour. The board, its stand and the ring are painted
     once (ITEM.geardraw); the pen's line and the wheel are drawn live
     (A.gearDrawLive) */
  var GDR = { ring: 96, R: 12, cy: -30, pen: 0.75, lap: 2, hold: 2,
    wheels: [[60, '#3a7ad8'], [40, '#3a9a4a'], [72, '#e8584a']],
    paper: '#fbfaf4', plastic: '#bcd8f0', teeth: '#7aa0c8', wheel: 'rgba(255,214,90,0.55)', rim: '#d8a020' };
  (function () {
    function gcd(a, b) { while (b) { var k = a % b; a = b; b = k; } return a; }
    var at = 0;
    GDR.parts = GDR.wheels.map(function (w) {
      var g = gcd(GDR.ring, w[0]), laps = w[0] / g, P = { teeth: w[0], col: w[1], loops: GDR.ring / g, laps: laps, from: at, draw: laps * GDR.lap };
      P.to = at + P.draw + GDR.hold; at = P.to; return P;
    });
    GDR.cycle = at;
    GDR.start = GDR.parts[0].draw;   /* so it begins with the first pattern just finished */
  })();
  A.GEAR_DRAW = GDR;
  /* the pen's place, from the ring's centre, when the wheel's centre has
     gone round by the angle th */
  A.gearDrawPen = function (P, th) {
    var R = GDR.R, r = R * P.teeth / GDR.ring, d = r * GDR.pen, k = (R - r) / r;
    return { x: (R - r) * Math.cos(th) + d * Math.cos(k * th), y: (R - r) * Math.sin(th) - d * Math.sin(k * th) };
  };
  /* at time t: which pattern, how far round the wheel has gone (th), and
     where the wheel and the pen are */
  A.gearDrawAt = function (t) {
    var tt = (Math.max(0, +t || 0) + GDR.start) % GDR.cycle, i = 0;
    while (i < GDR.parts.length - 1 && tt >= GDR.parts[i].to) i++;
    var P = GDR.parts[i], f = Math.min(1, (tt - P.from) / P.draw), th = f * P.laps * TAU;
    var r = GDR.R * P.teeth / GDR.ring;
    return { i: i, part: P, f: f, done: f >= 1, th: th, wheel: { x: (GDR.R - r) * Math.cos(th), y: (GDR.R - r) * Math.sin(th), r: r }, pen: A.gearDrawPen(P, th), cycle: GDR.cycle };
  };
  ITEM.geardraw = function (c, x, y) {
    var G = GDR, cx = x, cy = y + G.cy, k;
    shadow(c, x, y, 19, 3.6);
    /* the stand: a wooden foot and two legs, leaning the board back */
    rect(c, '#8a5f36', x - 17, y - 5, 34, 5);
    rect(c, '#a0703f', x - 17, y - 5, 34, 1.2);
    nib(c, '#8a5f36', 2); sline(c, x - 11, y - 5, x - 11, y - 13); sline(c, x + 11, y - 5, x + 11, y - 13);
    /* three coloured pens lying on the foot */
    for (k = 0; k < 3; k++) { rect(c, G.wheels[k][1], x - 12 + k * 9, y - 4, 7, 1.6); rect(c, '#26262c', x - 5.6 + k * 9, y - 3.8, 1, 1.2); }
    /* the board and its paper */
    c.fillStyle = '#a0703f'; rr(c, x - 17, y - 48, 34, 36, 2);
    c.fillStyle = G.paper; c.fillRect(x - 15, y - 46, 30, 32);
    /* the clear ring, with its teeth round the inside */
    c.fillStyle = G.plastic; circ(c, cx, cy, G.R + 2.2);
    c.fillStyle = G.paper; circ(c, cx, cy, G.R);
    nib(c, G.teeth, 0.5);
    c.beginPath();
    for (k = 0; k < 48; k++) { var a = k / 48 * TAU; c.moveTo(cx + Math.cos(a) * G.R, cy + Math.sin(a) * G.R); c.lineTo(cx + Math.cos(a) * (G.R + 0.9), cy + Math.sin(a) * (G.R + 0.9)); }
    c.stroke();
    /* two pins holding the ring to the board */
    c.fillStyle = '#d83a4a'; circ(c, cx - G.R - 1.1, cy, 0.8); circ(c, cx + G.R + 1.1, cy, 0.8);
  };
  A.gearDrawLive = function (c, x, y, t) {
    var G = GDR, s = A.gearDrawAt(t), P = s.part, cx = x, cy = y + G.cy;
    if (s.th > 0) {
      var steps = Math.max(1, Math.ceil(s.th / (TAU / 90))), j, q;
      nib(c, P.col, 0.7); c.lineJoin = 'round';
      q = A.gearDrawPen(P, 0); c.beginPath(); c.moveTo(cx + q.x, cy + q.y);
      for (j = 1; j <= steps; j++) { q = A.gearDrawPen(P, s.th * j / steps); c.lineTo(cx + q.x, cy + q.y); }
      c.stroke();
    }
    /* the little wheel, rolling round inside the ring, and the pen in it */
    c.fillStyle = G.wheel; circ(c, cx + s.wheel.x, cy + s.wheel.y, s.wheel.r);
    nib(c, G.rim, 0.5); c.beginPath(); c.arc(cx + s.wheel.x, cy + s.wheel.y, s.wheel.r, 0, TAU); c.stroke();
    c.fillStyle = P.col; circ(c, cx + s.pen.x, cy + s.pen.y, 1);
  };
  /* v1.374.1: model lungs, after the hiccup or yawn board: a clear bottle
     on a little stand, like the model in Science Buddies' lung model
     activity. The bottle is the ribcage; inside it a forked tube, the
     windpipe, holds two balloons, the lungs; and a rubber sheet stretched
     over the bottle's open bottom is the diaphragm. When the sheet is
     pulled down there is more room inside the bottle, the air in it is at
     a lower pressure, and air comes in down the tube and fills the
     balloons; when the sheet goes back up, the air is pushed out again.
     It breathes 15 times a minute, one breath every 4 seconds, inside the
     12 to 20 breaths a minute that the American Lung Association gives
     for a grown-up at rest. The stand, the bottle and the tube are
     painted once (ITEM.lungmodel); the balloons and the sheet are drawn
     live (A.lungModelLive) */
  var LGM = { perMinute: 15, low: 12, high: 20, top: -44, neck: -40, base: -10, half: 11,
    lung: '#f08a9a', lungD: '#c8607a', sheet: '#e8c04a', sheetD: '#b88a20', glass: 'rgba(200,226,246,0.38)', rim: '#8ab0cc', tube: '#d8dce4' };
  LGM.cycle = 60 / LGM.perMinute;
  A.LUNG_MODEL = LGM;
  /* at time t: pull, how far the sheet is pulled down (0 at rest to 1 at
     its lowest); fill, how full the balloons are (0 to 1); inhale, true
     while air goes in */
  A.lungModelAt = function (t) {
    var L = LGM, tt = Math.max(0, +t || 0) % L.cycle, ph = tt / L.cycle, pull = (1 - Math.cos(2 * Math.PI * ph)) / 2;
    return { pull: pull, fill: pull, inhale: ph < 0.5, cycle: L.cycle };
  };
  /* the size of one balloon when the balloons are fill full */
  A.lungModelBalloon = function (fill) { return { rx: 2.8 + 1.4 * fill, ry: 4.2 + 3.2 * fill }; };
  ITEM.lungmodel = function (c, x, y) {
    var L = LGM, b = y + L.base, h = L.half;
    shadow(c, x, y, 16, 3.2);
    /* the stand: a wooden foot and two legs that hold the bottle up, so
       its sheet can be pulled down below it */
    rect(c, '#a8733e', x - 15, y - 3, 30, 3);
    rect(c, '#c48a4a', x - 15, y - 3, 30, 1);
    rect(c, '#8a5a2e', x - 14, b - 6, 3, y - 3 - b + 6); rect(c, '#8a5a2e', x + 11, b - 6, 3, y - 3 - b + 6);
    /* the clear bottle: the ribcage */
    c.fillStyle = L.glass;
    c.beginPath(); c.moveTo(x - h, b - 2); c.lineTo(x - h, y - 34); c.quadraticCurveTo(x - h, y + L.neck, x - 3, y + L.neck); c.lineTo(x + 3, y + L.neck); c.quadraticCurveTo(x + h, y + L.neck, x + h, y - 34); c.lineTo(x + h, b - 2); c.closePath(); c.fill();
    rect(c, L.glass, x - 3, y + L.top, 6, L.neck - L.top);
    nib(c, L.rim, 0.9);
    c.beginPath(); c.moveTo(x - h, b - 2); c.lineTo(x - h, y - 34); c.quadraticCurveTo(x - h, y + L.neck, x - 3, y + L.neck); c.lineTo(x - 3, y + L.top); c.moveTo(x + 3, y + L.top); c.lineTo(x + 3, y + L.neck); c.quadraticCurveTo(x + h, y + L.neck, x + h, y - 34); c.lineTo(x + h, b - 2); c.stroke();
    nib(c, 'rgba(255,255,255,0.7)', 0.9); sline(c, x - h + 2, y - 32, x - h + 2, b - 5);
    /* a cork in its neck, and the windpipe: a tube that forks into two */
    rect(c, '#b8865a', x - 3.4, y + L.top - 2, 6.8, 4);
    nib(c, L.tube, 1.6);
    c.beginPath(); c.moveTo(x, y + L.top - 3); c.lineTo(x, y - 33); c.lineTo(x - 4.5, y - 29); c.moveTo(x, y - 33); c.lineTo(x + 4.5, y - 29); c.stroke();
  };
  A.lungModelLive = function (c, x, y, t) {
    var L = LGM, s = A.lungModelAt(t), bl = A.lungModelBalloon(s.fill), b = y + L.base - 2, h = L.half, dip = 4.5 * s.pull;
    /* the two balloons, the lungs, hanging from the tube's two ends */
    for (var k = -1; k <= 1; k += 2) {
      var cx = x + k * 4.6, cy = y - 29 + bl.ry;
      c.fillStyle = L.lung; ell(c, cx, cy, bl.rx, bl.ry);
      c.fillStyle = L.lungD; ell(c, cx, y - 29 + 0.6, 1.2, 0.9);
      c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, cx - bl.rx * 0.35, cy - bl.ry * 0.35, bl.rx * 0.25, bl.ry * 0.2);
    }
    /* the rubber sheet over the bottom, the diaphragm, and its knot */
    c.fillStyle = L.sheet;
    c.beginPath(); c.moveTo(x - h - 0.8, b - 0.6); c.quadraticCurveTo(x, b + 2 * dip, x + h + 0.8, b - 0.6); c.lineTo(x + h + 0.8, b + 0.6); c.quadraticCurveTo(x, b + 2 * dip + 1.6, x - h - 0.8, b + 0.6); c.closePath(); c.fill();
    var ky = b + dip + 1.2;
    c.fillStyle = L.sheetD; circ(c, x, ky + 0.8, 1.6);
  };
  /* v1.376.1: Iceland spar, after the quartz or mica board: a clear crystal
     of calcite on a little turning stand. Iceland spar is the clear,
     colourless kind of calcite, named after Iceland, where a lot of it was
     found; it splits light into two rays, so whatever is seen through it
     looks doubled (Wikipedia, Iceland spar). The crystal sits on a white
     card over one black dot, at the middle of a stand that turns once
     every 16 seconds, so through it there are two dots: as the crystal
     turns, one of them stays where it is and the other goes round it
     (Florida State University's Molecular Expressions primer on Iceland
     spar: one image stays still while the other goes round the first).
     The one that stays is the ordinary ray's; the one that goes round is
     the extraordinary ray's, and it is always the same way across the
     crystal. The plinth, the stand and its card are painted once
     (ITEM.icespar); the crystal, the two dots and a red mark on the card's
     rim, which shows the stand turning, are drawn live (A.iceSparLive) */
  var ISP = { turn: 16, d: 3.6, side: 10, ang: 78, sy: 0.5, h: 5, cy: -22.4, card: 13, mark: 11.2, phi: 0.5,
    dot: '#26262e', glass: 'rgba(226,242,252,0.5)', face: 'rgba(196,224,240,0.55)', edge: '#8fb0c6', red: '#e8584a', paper: '#fbfaf4' };
  A.ICE_SPAR = ISP;
  /* at time t: how far round the crystal has turned (th), where the two
     dots are, from the middle of the card, seen from straight above, and
     the crystal's four corners */
  A.iceSparAt = function (t) {
    var S = ISP, tt = Math.max(0, +t || 0), th = (tt / S.turn % 1) * TAU, a = S.ang * Math.PI / 180;
    var ux = S.side * Math.cos(th), uy = S.side * Math.sin(th), vx = S.side * Math.cos(th + a), vy = S.side * Math.sin(th + a);
    var p0 = { x: -(ux + vx) / 2, y: -(uy + vy) / 2 };
    return { th: th, turn: S.turn,
      o: { x: 0, y: 0 },
      e: { x: S.d * Math.cos(th + S.phi), y: S.d * Math.sin(th + S.phi) },
      mark: { x: S.mark * Math.cos(th), y: S.mark * Math.sin(th) },
      corners: [p0, { x: p0.x + ux, y: p0.y + uy }, { x: p0.x + ux + vx, y: p0.y + uy + vy }, { x: p0.x + vx, y: p0.y + vy }] };
  };
  ITEM.icespar = function (c, x, y) {
    var S = ISP, cy = y + S.cy;
    shadow(c, x, y, 16, 3.2);
    /* a little wooden plinth */
    rect(c, '#8a5f36', x - 10, y - 14, 20, 14);
    rect(c, '#a0703f', x - 10, y - 14, 3, 14);
    rect(c, '#a0703f', x - 12, y - 16, 24, 2.5);
    /* the round turning stand on it */
    c.fillStyle = '#6e4a28'; ell(c, x, y - 17, 15, 7.5);
    rect(c, '#6e4a28', x - 15, y - 22, 30, 5);
    c.fillStyle = '#b8864e'; ell(c, x, y - 22, 15, 7.5);
    c.fillStyle = '#d8a020'; circ(c, x + 9, y - 15.8, 1.1);
    /* the white card on it, with one black dot under the crystal */
    c.fillStyle = S.paper; ell(c, x, cy, S.card, S.card * S.sy);
    nib(c, '#d8d2c0', 0.5); c.beginPath(); c.ellipse(x, cy, S.card, S.card * S.sy, 0, 0, TAU); c.stroke();
  };
  A.iceSparLive = function (c, x, y, t) {
    var S = ISP, s = A.iceSparAt(t), cy = y + S.cy, h = S.h, k;
    var P = function (q, up) { return { x: x + q.x, y: cy + q.y * S.sy - (up || 0) }; };
    /* the red mark on the card's rim, turning with the stand */
    var m = P(s.mark); c.fillStyle = S.red; ell(c, m.x, m.y, 1.1, 0.8);
    /* the crystal: its sides that face us, then its top */
    var C = s.corners, n = C.length;
    for (k = 0; k < n; k++) {
      var a = C[k], b = C[(k + 1) % n], nx = b.y - a.y, ny = -(b.x - a.x);
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny; }
      if (ny <= 0) continue;
      var a0 = P(a), b0 = P(b), a1 = P(a, h), b1 = P(b, h);
      c.fillStyle = S.face; c.beginPath(); c.moveTo(a0.x, a0.y); c.lineTo(b0.x, b0.y); c.lineTo(b1.x, b1.y); c.lineTo(a1.x, a1.y); c.closePath(); c.fill();
      nib(c, S.edge, 0.5); c.beginPath(); c.moveTo(a0.x, a0.y); c.lineTo(b0.x, b0.y); c.moveTo(a0.x, a0.y); c.lineTo(a1.x, a1.y); c.stroke();
    }
    c.fillStyle = S.glass; c.beginPath();
    for (k = 0; k < n; k++) { var q = P(C[k], h); if (k) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); }
    c.closePath(); c.fill();
    /* the two dots seen through it: one stays, the other goes round it */
    var o = P(s.o, h), e = P(s.e, h);
    c.fillStyle = S.dot; ell(c, o.x, o.y, 1, 0.65); ell(c, e.x, e.y, 1, 0.65);
    nib(c, S.edge, 0.6); c.beginPath();
    for (k = 0; k <= n; k++) { var r = P(C[k % n], h); if (k) c.lineTo(r.x, r.y); else c.moveTo(r.x, r.y); }
    c.stroke();
    var g0 = P(C[0], h), g1 = P(C[1], h);
    nib(c, 'rgba(255,255,255,0.85)', 0.6); sline(c, g0.x + (g1.x - g0.x) * 0.2, g0.y + (g1.y - g0.y) * 0.2 + 0.6, g0.x + (g1.x - g0.x) * 0.6, g0.y + (g1.y - g0.y) * 0.6 + 0.6);
  };
  /* v1.377.1: Newton's cradle, after the bronze or brass board: five steel
     balls hanging in a row from a frame, just touching. One end ball swings
     out and back, knocks into the row, and the ball at the other end swings
     out to the same height, while the balls between stay still; then it
     swings back, and so on. Three times round with one ball, then three
     with two: let two go and two swing out at the other end. It shows
     momentum and energy passing through the row (Virginia Tech's physics
     demonstrations: the same number of balls go up on the other side to
     about the same height; Wikipedia, Newton's cradle: the balls are
     usually steel, which stays springy with little lost as heat). The
     frame is painted once (ITEM.newtoncradle); the threads and balls are
     drawn live (A.newtonCradleLive) */
  var NCR = { n: 5, r: 3.8, L: 24, top: -38, A: 0.38, half: 0.55, reps: 3, post: 30,
    steel: '#b8c2cc', steelD: '#7a8490', shine: '#f4f8fc', thread: '#6a6a72', frame: '#8a9098', wood: '#8a5f36' };
  NCR.cycle = 2 * NCR.half * NCR.reps * 2;
  A.NEWTON_CRADLE = NCR;
  /* at time t: how many balls are swinging (k, 1 or 2), which end is out
     (side, -1 the left, 1 the right, as it goes out and back), how far
     through that swing it is (u, 0 to 1) and each ball's angle from
     hanging straight down (to the right is plus) */
  A.newtonCradleAt = function (t) {
    var N = NCR, tt = (Math.max(0, +t || 0)) % N.cycle, swing = Math.floor(tt / N.half), u = tt / N.half - swing;
    var k = swing < 2 * N.reps ? 1 : 2, side = swing % 2 ? 1 : -1, a = side * N.A * Math.sin(Math.PI * u), ang = [], i;
    for (i = 0; i < N.n; i++) ang.push((side < 0 && i < k) || (side > 0 && i >= N.n - k) ? a : 0);
    return { k: k, side: side, u: u, ang: ang, cycle: N.cycle };
  };
  /* where ball i is, from the middle of the top bar, at angle a */
  A.newtonCradleBall = function (i, a) {
    var N = NCR, px = (i - (N.n - 1) / 2) * 2 * N.r;
    return { px: px, x: px + N.L * Math.sin(a), y: N.top + N.L * Math.cos(a) };
  };
  ITEM.newtoncradle = function (c, x, y) {
    var N = NCR, p = N.post;
    shadow(c, x, y, 31, 3.4);
    /* a wooden base and a steel frame: two posts and a bar across the top */
    rect(c, N.wood, x - p - 3, y - 5, 2 * p + 6, 5);
    rect(c, '#a0703f', x - p - 3, y - 5, 2 * p + 6, 1.2);
    nib(c, N.frame, 2.2);
    c.beginPath(); c.moveTo(x - p, y - 5); c.lineTo(x - p, y + N.top - 2); c.lineTo(x + p, y + N.top - 2); c.lineTo(x + p, y - 5); c.stroke();
    nib(c, 'rgba(255,255,255,0.3)', 0.7); sline(c, x - p + 0.6, y - 6, x - p + 0.6, y + N.top);
  };
  A.newtonCradleLive = function (c, x, y, t) {
    var N = NCR, s = A.newtonCradleAt(t), i, b;
    nib(c, N.thread, 0.5);
    c.beginPath();
    for (i = 0; i < N.n; i++) { b = A.newtonCradleBall(i, s.ang[i]); c.moveTo(x + b.px, y + N.top - 1); c.lineTo(x + b.x, y + b.y); }
    c.stroke();
    for (i = 0; i < N.n; i++) {
      b = A.newtonCradleBall(i, s.ang[i]);
      c.fillStyle = N.steelD; circ(c, x + b.x, y + b.y, N.r);
      c.fillStyle = N.steel; circ(c, x + b.x - 0.4, y + b.y - 0.4, N.r * 0.8);
      c.fillStyle = N.shine; circ(c, x + b.x - 1.1, y + b.y - 1.1, N.r * 0.28);
    }
  };
  /* v1.378.1: a rock tumbler, after the hematite or bauxite board: a
     little box with two rollers, and on them a rubber barrel, seen end on,
     with rough stones, grit and water inside. The barrel turns round and
     round, carrying the stones up its side until they tumble back down,
     rubbing on each other, and the grit wears their sharp edges away. Each
     week of the garden the grit is finer: coarse, medium, fine and then
     polish, a week each, and by the fourth week the stones are round and
     shiny; then rough ones go in again (Geology.com on rock tumblers:
     coarse grit for one or two weeks, then medium, fine and polish for a
     week each; the stones come out slightly smaller, rounded and brightly
     polished; the International Gem Society: it is like the way a stream
     or a beach rounds stones, only much faster, about a month in all).
     Four little lights on the box show which week it is. The box, the
     rollers and the lights' sockets are painted once (ITEM.rocktumbler);
     the barrel, the stones and the lit light are drawn live
     (A.rockTumblerLive) */
  var RTB = { turn: 2.4, R: 13, lid: 9.5, cy: -27, n: 6, carry: 0.7, from: Math.PI / 2, to: Math.PI * 0.9,
    stages: ['coarse', 'medium', 'fine', 'polish'], rubber: '#2a2a30', rib: '#4a4a54', lidc: 'rgba(200,226,240,0.18)', box: '#3a7ab8', boxD: '#2a5a8a', lamp: '#ffd84a', lampOff: '#1e3a5a',
    stoneCols: ['#d88a8a', '#c8583a', '#e8c06a', '#8ab89a', '#b8a0d8', '#d8d0c0'] };
  A.ROCK_TUMBLER = RTB;
  /* a stone's colour: dull and grey while rough, bright once polished */
  A.rockTumblerColour = function (hex, round) {
    var f = 0.6 * (1 - Math.max(0, Math.min(1, +round || 0))), g = [138, 138, 138], o = [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16); });
    return 'rgb(' + o.map(function (v, i) { return Math.round(v + (g[i] - v) * f); }).join(',') + ')';
  };
  /* the garden week it shows, 0 to 3, from the garden's day */
  A.rockTumblerWeek = function (day) { var d = Math.max(1, Math.floor(+day || 1)); return Math.floor((d - 1) / 7) % 4; };
  /* at time t on garden day day: how far the barrel has turned (th), the
     week and its grit, how round the stones are (0 rough to 1 polished),
     and where each stone is inside the barrel, from its middle */
  A.rockTumblerAt = function (t, day) {
    var S = RTB, tt = Math.max(0, +t || 0), th = (tt / S.turn % 1) * TAU, wk = A.rockTumblerWeek(day), st = [], j;
    var r = S.lid - 2.9;
    for (j = 0; j < S.n; j++) {
      var u = ((tt / S.turn) * 2 + j / S.n) % 1, a, x, y;
      if (u < S.carry) { a = S.from + (S.to - S.from) * (u / S.carry); x = Math.cos(a) * r; y = Math.sin(a) * r; }
      else { var f = (u - S.carry) / (1 - S.carry), a1 = S.to, a0 = S.from, x1 = Math.cos(a1) * r, y1 = Math.sin(a1) * r, x0 = Math.cos(a0) * r, y0 = Math.sin(a0) * r; x = x1 + (x0 - x1) * f; y = y1 + (y0 - y1) * f - Math.sin(f * Math.PI) * 2.5; }
      st.push({ x: x, y: y, u: u });
    }
    return { th: th, turn: S.turn, week: wk, stage: S.stages[wk], round: wk / 3, stones: st };
  };
  ITEM.rocktumbler = function (c, x, y) {
    var S = RTB, k;
    shadow(c, x, y, 21, 3.4);
    /* the box, with its four little lights for the weeks */
    c.fillStyle = S.box; rr(c, x - 20, y - 14, 40, 14, 2);
    rect(c, S.boxD, x - 20, y - 3, 40, 3);
    for (k = 0; k < 4; k++) { c.fillStyle = S.lampOff; circ(c, x - 9 + k * 6, y - 8, 1.6); }
    /* the two rollers the barrel sits on */
    c.fillStyle = '#9aa4ae'; circ(c, x - 8, y - 15, 2.6); circ(c, x + 8, y - 15, 2.6);
  };
  A.rockTumblerLive = function (c, x, y, t) {
    var S = RTB, day = (GG.Save && GG.Save.data && GG.Save.data.day) || 1, s = A.rockTumblerAt(t, day), cx = x, cy = y + S.cy, k;
    /* the barrel's rubber rim, with ribs that turn with it */
    c.fillStyle = S.rubber; circ(c, cx, cy, S.R);
    nib(c, S.rib, 1.4); c.beginPath();
    for (k = 0; k < 10; k++) { var a = s.th + k / 10 * TAU; c.moveTo(cx + Math.cos(a) * (S.lid + 0.8), cy + Math.sin(a) * (S.lid + 0.8)); c.lineTo(cx + Math.cos(a) * (S.R - 0.8), cy + Math.sin(a) * (S.R - 0.8)); }
    c.stroke();
    /* inside, through its clear lid: grey water, and the stones */
    c.fillStyle = '#8a9098'; circ(c, cx, cy, S.lid);
    c.fillStyle = 'rgba(120,130,140,0.9)'; c.beginPath(); c.arc(cx, cy, S.lid, 0.15, Math.PI - 0.15); c.closePath(); c.fill();
    for (k = 0; k < S.n; k++) {
      var p = s.stones[k], col = S.stoneCols[k], rr0 = 2.7;
      c.save(); c.translate(cx + p.x, cy + p.y);
      c.fillStyle = A.rockTumblerColour(col, s.round);
      if (s.round < 1) {
        /* a rough stone: a few straight sides, fewer as it wears down */
        var sides = 4 + Math.round(s.round * 6); c.beginPath();
        for (var q = 0; q < sides; q++) { var qa = q / sides * TAU + k, qr = rr0 * (1 - (1 - s.round) * 0.3 * ((q + k) % 2)); if (q) c.lineTo(Math.cos(qa) * qr, Math.sin(qa) * qr); else c.moveTo(Math.cos(qa) * qr, Math.sin(qa) * qr); }
        c.closePath(); c.fill();
      } else circ(c, 0, 0, rr0);
      if (s.round >= 1) { c.fillStyle = 'rgba(255,255,255,0.85)'; circ(c, -0.7, -0.7, 0.6); }
      c.restore();
    }
    c.fillStyle = S.lidc; circ(c, cx, cy, S.lid);
    nib(c, 'rgba(255,255,255,0.6)', 0.6); c.beginPath(); c.arc(cx, cy, S.lid - 1.2, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
    /* the light for this week */
    c.fillStyle = S.lamp; circ(c, x - 9 + s.week * 6, y - 8, 1.6);
  };
  /* v1.379.1: after the force finders board, a Galileo thermometer: a tall
     glass tube of clear liquid with five glass bulbs in it, each with a
     little gold tag stamped with a temperature, 18, 20, 22, 24 and 26
     degrees. As the room warms the liquid gets lighter for its size, so the
     bulbs sink one by one, the one marked lowest first; as it cools they
     float up again, and the lowest bulb still floating at the top shows
     about how warm it is (the Royal Meteorological Society: the balls sink
     as the temperature rises and float up as it falls, and the reading is
     the tag on the lowest floating ball; Wikipedia: named after Galileo,
     who found the idea it works on, but made by the Accademia del Cimento
     in Florence). The cottage is coolest, 18 degrees, at 5 in the morning
     and warmest, 26, at 5 in the afternoon. The base, the cap and the
     empty tube are painted once (ITEM.galileothermo); the liquid's shine
     and the bulbs are drawn live (A.galileoThermoLive) */
  var GTH = { tags: [18, 20, 22, 24, 26], cols: ['#5a9ad8', '#4ec08a', '#f0c840', '#f0963a', '#e8789a'],
    low: 18, high: 26, coolest: 300, top: -58, bot: -8, half: 5.5, r: 2.7, gap: 6, band: 0.4,
    wood: '#8a5f36', woodD: '#6a4526', brass: '#c8a040', tag: '#e8c24a', glass: 'rgba(210,236,250,0.35)', liquid: 'rgba(200,230,246,0.45)' };
  A.GALILEO_THERMO = GTH;
  /* how warm the cottage is, in degrees, at a time of the garden's day (minutes after midnight) */
  A.galileoTemp = function (mins) {
    var m = +mins; if (!isFinite(m)) m = 600;
    return (GTH.low + GTH.high) / 2 - (GTH.high - GTH.low) / 2 * Math.cos((m - GTH.coolest) / 1440 * TAU);
  };
  /* at that warmth: how far up each bulb is floating (1 at the top, 0 sunk
     to the bottom), where its middle is from the base, and which tag it
     reads, the lowest bulb still floating at the top */
  A.galileoThermoAt = function (mins) {
    var S = GTH, temp = A.galileoTemp(mins), n = S.tags.length, b = [], k, read = null;
    for (k = 0; k < n; k++) {
      var f = Math.max(0, Math.min(1, 0.5 + (S.tags[k] - temp) / (2 * S.band))), e = f * f * (3 - 2 * f);
      var yUp = S.top + S.r + 1 + (n - 1 - k) * S.gap, yDown = S.bot - S.r - 3 - k * S.gap;
      b.push({ tag: S.tags[k], up: f, y: yDown + (yUp - yDown) * e });
      if (read === null && f >= 0.5) read = S.tags[k];
    }
    return { temp: temp, bulbs: b, read: read };
  };
  ITEM.galileothermo = function (c, x, y) {
    var S = GTH;
    shadow(c, x, y, 12, 3);
    /* the wooden base and the brass cap */
    c.fillStyle = S.woodD; rr(c, x - 10, y - 6, 20, 6, 2);
    c.fillStyle = S.wood; rr(c, x - 8, y - 9, 16, 4, 1.5);
    c.fillStyle = S.brass; rr(c, x - 7, y + S.top - 4, 14, 4, 1.5);
    c.fillStyle = S.brass; circ(c, x, y + S.top - 4.6, 1.6);
    /* the empty glass tube */
    c.fillStyle = S.glass; c.fillRect(x - S.half, y + S.top, S.half * 2, S.bot - S.top);
    nib(c, 'rgba(120,160,190,0.7)', 0.8); sline(c, x - S.half, y + S.top, x - S.half, y + S.bot); sline(c, x + S.half, y + S.top, x + S.half, y + S.bot);
  };
  A.galileoThermoLive = function (c, x, y, t) {
    var S = GTH, mins = GG.Time && typeof GG.Time.minutes === 'number' ? GG.Time.minutes : 600, s = A.galileoThermoAt(mins), k;
    c.fillStyle = S.liquid; c.fillRect(x - S.half + 0.6, y + S.top + 1.5, S.half * 2 - 1.2, S.bot - S.top - 1.5);
    /* each bulb's little gold tag hangs just under it, behind the bulb below */
    for (k = 0; k < s.bulbs.length; k++) {
      var q = y + s.bulbs[k].y;
      nib(c, S.tag, 0.5); sline(c, x, q + S.r, x, q + S.r + 1);
      c.fillStyle = S.tag; circ(c, x, q + S.r + 1.7, 1.1);
    }
    for (k = 0; k < s.bulbs.length; k++) {
      var p = s.bulbs[k], by = y + p.y;
      c.fillStyle = S.cols[k]; circ(c, x, by, S.r);
      c.fillStyle = 'rgba(255,255,255,0.7)'; circ(c, x - 0.9, by - 0.9, 0.7);
    }
    nib(c, 'rgba(255,255,255,0.55)', 0.7); sline(c, x - S.half + 1.4, y + S.top + 3, x - S.half + 1.4, y + S.bot - 3);
  };
  /* v1.380.1: after the balloon or radar board, a rain radar screen for
     her wall: a round dark screen in a grey case, with the coast, rings for
     distance and a gold dot for her cottage in the middle. Its beam goes
     round and round, as a weather radar scans all the way round about
     itself (the Met Office: its radars make a set of scans round about
     themselves, at different heights, every five minutes); and when it is
     raining or snowing in her garden, showers drift across the screen in
     colours for how heavy they are, light at their edges and heaviest in
     their middles (the Met Office: the radar picture uses colours for how
     heavy the rain is), brightest just after the beam passes over them.
     When it is dry the screen shows no rain. The case, the screen, the
     coast and the rings are painted once (ITEM.rainradar); the beam and the
     showers are drawn live (A.rainRadarLive), from GG.Time */
  var RRD = { cy: -24, r: 15, turn: 4, trail: 0.9, drift: 40, frame: '#4a525c', frameD: '#353b43', screen: '#0c2418', land: '#1c4a2c',
    ring: 'rgba(110,220,140,0.35)', beam: '#8af0a8', home: '#ffd84a', rain: ['#3a8ad8', '#40c060', '#f0d040'], snow: ['#a8c8e8', '#d8e8f4', '#ffffff'],
    cells: [[-9, -4, 4.6], [3, 5, 3.6], [8, -8, 3]] };
  A.RAIN_RADAR = RRD;
  /* at time t: the beam's angle (a, from straight up, turning clockwise);
     and, when it is wet, where each shower is on the screen, from its
     middle (they drift slowly across and come round again), and how bright
     it is, from 0.55 to 1, brightest just after the beam has passed it */
  A.rainRadarAt = function (t, wet, snow) {
    var S = RRD, tt = Math.max(0, +t || 0), a = (tt / S.turn % 1) * TAU, cells = [], k;
    if (wet) for (k = 0; k < S.cells.length; k++) {
      var b = S.cells[k], span = 2 * S.r + 2 * b[2], x = ((b[0] + S.r + b[2] + tt * S.r * 2 / S.drift) % span) - S.r - b[2], y = b[1];
      var ang = (Math.atan2(x, -y) + TAU) % TAU, age = ((a - ang) % TAU + TAU) % TAU / TAU;
      cells.push({ x: x, y: y, r: b[2], glow: 1 - 0.45 * age });
    }
    return { a: a, turn: S.turn, cells: cells, snow: !!(wet && snow) };
  };
  ITEM.rainradar = function (c, x, y) {
    var S = RRD, cy = y + S.cy, R = S.r;
    c.fillStyle = 'rgba(0,0,0,0.12)'; rr(c, x - R - 3, cy - R - 3 + 2, 2 * R + 8, 2 * R + 8, 4);
    c.fillStyle = S.frame; rr(c, x - R - 4, cy - R - 4, 2 * R + 8, 2 * R + 8, 4);
    c.fillStyle = S.frameD; rr(c, x - R - 4, cy + R + 1, 2 * R + 8, 3, 1.5);
    c.fillStyle = S.screen; pen(c, x, cy); c.arc(x, cy, R, 0, TAU); c.fill();
    /* the coast down one side */
    c.save(); pen(c, x, cy); c.arc(x, cy, R, 0, TAU); c.clip();
    c.fillStyle = S.land; pen(c, x - R, cy - R); c.lineTo(x + 2, cy - R); c.quadraticCurveTo(x - 4, cy - 4, x + 3, cy + 2); c.quadraticCurveTo(x + 8, cy + 8, x + 4, cy + R); c.lineTo(x - R, cy + R); shut(c);
    c.restore();
    nib(c, S.ring, 0.6);
    pen(c, x + R * 0.5, cy); c.arc(x, cy, R * 0.5, 0, TAU); c.stroke();
    pen(c, x + R - 0.6, cy); c.arc(x, cy, R - 0.6, 0, TAU); c.stroke();
    sline(c, x - R, cy, x + R, cy); sline(c, x, cy - R, x, cy + R);
    c.fillStyle = S.home; circ(c, x, cy, 1.2);
    /* a little knob and a light on the case */
    c.fillStyle = '#9aa4ae'; circ(c, x + R + 1.5, cy + R + 1.5, 1);
  };
  A.rainRadarLive = function (c, x, y, t) {
    var S = RRD, T = GG.Time || {}, s = A.rainRadarAt(t, !!(T.rain || T.snow), !!T.snow), cy = y + S.cy, R = S.r, k, j;
    c.save(); pen(c, x, cy); c.arc(x, cy, R, 0, TAU); c.clip();
    /* the showers, in rings from light at the edge to heavy in the middle */
    var cols = s.snow ? S.snow : S.rain;
    for (k = 0; k < s.cells.length; k++) {
      var p = s.cells[k];
      c.globalAlpha = p.glow;
      for (j = 0; j < 3; j++) { c.fillStyle = cols[j]; circ(c, x + p.x, cy + p.y, p.r * (1 - j * 0.32)); }
    }
    c.globalAlpha = 1;
    /* the beam, with a fading trail behind it */
    var n = 8;
    for (j = n; j >= 1; j--) {
      var aa = s.a - S.trail * j / n;
      c.fillStyle = 'rgba(138,240,168,' + (0.22 * (1 - j / (n + 1))).toFixed(3) + ')';
      pen(c, x, cy); c.arc(x, cy, R, aa - Math.PI / 2, aa - Math.PI / 2 + S.trail / n); shut(c);
    }
    nib(c, S.beam, 1); c.lineCap = 'round';
    sline(c, x, cy, x + Math.sin(s.a) * R, cy - Math.cos(s.a) * R);
    c.restore();
    c.fillStyle = S.home; circ(c, x, cy, 1.2);
    c.fillStyle = (T.rain || T.snow) ? '#7af09a' : '#2a5a3a'; circ(c, x - R - 1.5, cy + R + 1.5, 0.9);
  };
  /* v1.381.1: a cyanometer for the wall, after the sky or sunset board: a
     round card with a ring of sixteen blue squares, from nearly white at
     the top round to the darkest blue, and a needle in the middle that
     points to the square that matches the sky outside (Wikipedia on the
     cyanometer: Horace de Saussure's had 53 shades of Prussian blue, from
     0 for white to 52 for black; it was held up to the sky to find the
     closest colour, and his readings were highest about noon and lower in
     the early morning and evening; wet haze makes the sky paler). In the
     garden the needle points to a deep blue at midday on a clear day, to
     paler squares in the morning and evening, to almost white when it
     rains or snows, and rests at the top at night. The card, its wooden
     rim and the squares are painted once (ITEM.cyanometer); the needle and
     the glow round the matched square are drawn live (A.cyanometerLive),
     from GG.Time */
  var CYN = { cy: -22, r: 17, n: 16, rs: 12, side: 4.2, wood: '#b0804c', woodD: '#8a5f36', card: '#f4efe2', mid: '#fbf8f0',
    needle: '#3a2a1a', pin: '#d8b04a', speed: 3, cur: null, lastT: null,
    stops: [[0, [246, 249, 252]], [3, [200, 222, 242]], [6, [138, 182, 228]], [9, [70, 130, 202]], [12, [28, 76, 150]], [15, [10, 24, 60]]] };
  A.CYANOMETER = CYN;
  /* the colour of square k, 0 nearly white to 15 the darkest blue */
  A.cyanShade = function (k) {
    var S = CYN.stops, i, a, b, u;
    k = Math.max(0, Math.min(15, k));
    for (i = 0; i < S.length - 1; i++) if (k <= S[i + 1][0]) break;
    a = S[i]; b = S[i + 1]; u = (k - a[0]) / (b[0] - a[0]);
    return 'rgb(' + Math.round(a[1][0] + (b[1][0] - a[1][0]) * u) + ',' + Math.round(a[1][1] + (b[1][1] - a[1][1]) * u) + ',' + Math.round(a[1][2] + (b[1][2] - a[1][2]) * u) + ')';
  };
  /* the square the sky matches at garden time mins (0-1440): from 2 at
     sunrise up to 11 at midday on a clear day, 1 when it rains or snows,
     and 0 at night (it rests at the top); sun is how high the Sun is, 0-1 */
  A.cyanometerAt = function (mins, wet) {
    var h = ((+mins || 0) % 1440 + 1440) % 1440 / 60, night = h < 5.5 || h > 19.5;
    var sun = night ? 0 : Math.max(0, Math.sin(Math.PI * (h - 5.5) / 14));
    var sq = night ? 0 : wet ? 1 : 2 + 9 * Math.pow(sun, 0.8);
    return { sq: sq, sun: sun, night: night, wet: !!wet && !night };
  };
  ITEM.cyanometer = function (c, x, y) {
    var S = CYN, cy = y + S.cy, R = S.r, k;
    c.fillStyle = 'rgba(0,0,0,0.12)'; circ(c, x + 1, cy + 2, R + 0.5);
    /* the nail and the cord it hangs by */
    nib(c, '#7a6a58', 0.8);
    pen(c, x - 6, cy - R + 3); c.lineTo(x, cy - R - 4); c.lineTo(x + 6, cy - R + 3); c.stroke();
    c.fillStyle = '#8a8a90'; circ(c, x, cy - R - 4, 1.2);
    c.fillStyle = S.wood; circ(c, x, cy, R);
    c.fillStyle = S.woodD; pen(c, x + R, cy); c.arc(x, cy, R, 0, Math.PI); c.arc(x, cy, R - 1.5, Math.PI, 0, true); shut(c);
    c.fillStyle = S.card; circ(c, x, cy, R - 1.8);
    /* the ring of blue squares, 0 at the top, going round clockwise */
    for (k = 0; k < S.n; k++) {
      var a = k / S.n * TAU, px = x + Math.sin(a) * S.rs, py = cy - Math.cos(a) * S.rs;
      c.save(); c.translate(px, py); c.rotate(a);
      c.fillStyle = A.cyanShade(k); c.fillRect(-S.side / 2, -S.side / 2, S.side, S.side);
      c.strokeStyle = 'rgba(60,60,80,0.35)'; c.lineWidth = 0.5; c.strokeRect(-S.side / 2, -S.side / 2, S.side, S.side);
      c.restore();
    }
    c.fillStyle = S.mid; circ(c, x, cy, 6.6);
    nib(c, 'rgba(120,100,70,0.45)', 0.6); pen(c, x + 6.6, cy); c.arc(x, cy, 6.6, 0, TAU); c.stroke();
  };
  A.cyanometerLive = function (c, x, y, t) {
    var S = CYN, T = GG.Time || {}, tt = +t || 0, r = A.cyanometerAt(T.minutes, !!(T.rain || T.snow)), cy = y + S.cy;
    /* the needle swings round to a new square rather than jumping */
    var dt = S.lastT == null ? -1 : tt - S.lastT;
    if (S.cur == null || !(dt >= 0 && dt < 0.5)) S.cur = r.sq;
    else S.cur += Math.max(-S.speed * dt, Math.min(S.speed * dt, r.sq - S.cur));
    S.lastT = tt;
    var k = Math.round(S.cur) % S.n, a = k / S.n * TAU, px = x + Math.sin(a) * S.rs, py = cy - Math.cos(a) * S.rs;
    /* a soft glow round the square it points to (none at night, when it only rests) */
    if (!r.night) {
      c.save(); c.translate(px, py); c.rotate(a);
      c.strokeStyle = 'rgba(255,236,150,' + (0.55 + 0.35 * Math.sin(tt * 3)).toFixed(3) + ')'; c.lineWidth = 1.1;
      c.strokeRect(-S.side / 2 - 0.9, -S.side / 2 - 0.9, S.side + 1.8, S.side + 1.8);
      c.restore();
    }
    var na = S.cur / S.n * TAU + 0.035 * Math.sin(tt * 1.7), L = 8.6, ex = x + Math.sin(na) * L, ey = cy - Math.cos(na) * L;
    nib(c, S.needle, 1.2); c.lineCap = 'round';
    sline(c, x - Math.sin(na) * 2.5, cy + Math.cos(na) * 2.5, ex, ey);
    c.fillStyle = S.needle; pen(c, ex + Math.sin(na) * 1.6, ey - Math.cos(na) * 1.6);
    c.lineTo(ex + Math.cos(na) * 1.3, ey + Math.sin(na) * 1.3); c.lineTo(ex - Math.cos(na) * 1.3, ey - Math.sin(na) * 1.3); shut(c);
    c.fillStyle = S.pin; circ(c, x, cy, 1.3);
  };
  /* v1.382.1: a model canal lock, after the famous canals board: a long
     glass tank on a wooden stand, seen from the side, with low water on the
     left, high water on the right (on a raised stone bed) and a lock
     between them with a gate at each end. A little narrowboat sails into
     the lock and the gate closes behind it; water flows in from the high
     side and lifts it until it is level with the high water; the gate
     ahead opens and out it sails. Then it comes back down the same way,
     the water flowing out to the low side (the Canal and River Trust: a
     lock is a stretch of canal blocked off at each end by solid gates; when
     a boat enters, the gates close behind it, and when the water reaches
     the level of the next part of the canal, the gates ahead open; Parks
     Canada: boats are raised or lowered by filling or emptying the lock
     chamber, the water entering by gravity). The model's gates slide down
     into slots in its floor to open. The stand, the glass and the stone
     bed are painted once (ITEM.canallock); the water, the gates and the
     boat are drawn live (A.canalLockLive), on a 24-second round */
  var CLK = { period: 24, w: 33, bed: -7, low: -15, high: -27, step: -19, top: -31, gx: 12, bx: 22,
    wood: '#8a5f36', woodD: '#6a4526', glass: 'rgba(200,228,246,0.55)', stone: '#9a9488', stoneD: '#7a756b', water: '#4a8ad0', waterT: '#a8d0f0',
    gate: '#7a4e28', hull: '#b8403a', cabin: '#2e7a4a', roof: '#f0e6c8' };
  A.CANAL_LOCK = CLK;
  /* at time t: how full the lock is (level, 0 low to 1 high), how open each
     gate is (0 shut, 1 open), where the boat is (boat, from -22 on the low
     side through 0 in the lock to 22 on the high side) and which way water
     is flowing (fill, drain) */
  A.canalLockAt = function (t) {
    var S = CLK, P = S.period, tt = ((+t || 0) % P + P) % P, e = function (a, b) { var u = Math.max(0, Math.min(1, (tt - a) / (b - a))); return u * u * (3 - 2 * u); };
    var r = { t: tt, level: 0, low: 1, high: 0, boat: -S.bx, fill: false, drain: false };
    if (tt < 2.5) { r.boat = -S.bx + S.bx * e(0, 2.5); }
    else if (tt < 3.3) { r.boat = 0; r.low = 1 - e(2.5, 3.3); }
    else if (tt < 8.3) { r.boat = 0; r.low = 0; r.level = e(3.3, 8.3); r.fill = true; }
    else if (tt < 9.1) { r.boat = 0; r.low = 0; r.level = 1; r.high = e(8.3, 9.1); }
    else if (tt < 11.6) { r.low = 0; r.level = 1; r.high = 1; r.boat = S.bx * e(9.1, 11.6); }
    else if (tt < 12.4) { r.low = 0; r.level = 1; r.high = 1; r.boat = S.bx; }
    else if (tt < 14.9) { r.low = 0; r.level = 1; r.high = 1; r.boat = S.bx - S.bx * e(12.4, 14.9); }
    else if (tt < 15.7) { r.low = 0; r.level = 1; r.boat = 0; r.high = 1 - e(14.9, 15.7); }
    else if (tt < 20.7) { r.low = 0; r.high = 0; r.boat = 0; r.level = 1 - e(15.7, 20.7); r.drain = true; }
    else if (tt < 21.5) { r.high = 0; r.boat = 0; r.low = e(20.7, 21.5); }
    else { r.high = 0; r.boat = -S.bx * e(21.5, 24); }
    /* the top of the water under the boat, from the stand's foot (negative is up) */
    r.boatY = r.boat < -S.gx ? S.low : r.boat > S.gx ? S.high : S.low + (S.high - S.low) * r.level;
    return r;
  };
  ITEM.canallock = function (c, x, y) {
    var S = CLK, W = S.w;
    shadow(c, x, y, W + 4, 4);
    c.fillStyle = S.woodD; rr(c, x - W - 3, y + S.bed - 1, 2 * W + 6, 8, 2);
    c.fillStyle = S.wood; rr(c, x - W - 3, y + S.bed - 1, 2 * W + 6, 5, 2);
    c.fillStyle = S.glass; c.fillRect(x - W, y + S.top - 4, 2 * W, S.bed - S.top + 4);
    /* the raised stone bed on the high side */
    c.fillStyle = S.stone; c.fillRect(x + S.gx, y + S.step, W - S.gx, S.bed - S.step);
    nib(c, S.stoneD, 0.6); sline(c, x + S.gx, y + S.step + 4, x + W, y + S.step + 4); sline(c, x + S.gx + 8, y + S.step, x + S.gx + 8, y + S.step + 4); sline(c, x + S.gx + 15, y + S.step + 4, x + S.gx + 15, y + S.bed);
    /* the lock's walls: two slots in the floor for its gates */
    c.fillStyle = S.stoneD; c.fillRect(x - S.gx - 2, y + S.bed - 1, 4, 1.5); c.fillRect(x + S.gx - 2, y + S.step - 1, 4, 1.5);
    /* the glass's frame */
    nib(c, 'rgba(255,255,255,0.8)', 0.8); c.strokeRect(x - W, y + S.top - 4, 2 * W, S.bed - S.top + 4);
    c.fillStyle = S.woodD; c.fillRect(x - W - 1.5, y + S.top - 5, 3, S.bed - S.top + 5); c.fillRect(x + W - 1.5, y + S.top - 5, 3, S.bed - S.top + 5);
  };
  A.canalLockLive = function (c, x, y, t) {
    var S = CLK, W = S.w, r = A.canalLockAt(t), tt = +t || 0, i;
    var lv = y + S.low + (S.high - S.low) * r.level;
    c.save(); c.beginPath(); c.rect(x - W, y + S.top - 4, 2 * W, S.bed - S.top + 4); c.clip();
    /* the water: low on the left, the lock between, high on the right */
    c.fillStyle = S.water;
    c.fillRect(x - W, y + S.low, W - S.gx, S.bed - S.low);
    c.fillRect(x - S.gx, lv, 2 * S.gx, y + S.bed - lv);
    c.fillRect(x + S.gx, y + S.high, W - S.gx, S.step - S.high);
    nib(c, S.waterT, 0.9);
    sline(c, x - W, y + S.low, x - S.gx, y + S.low); sline(c, x - S.gx, lv, x + S.gx, lv); sline(c, x + S.gx, y + S.high, x + W, y + S.high);
    /* water running in from the high side, or out to the low side */
    if (r.fill || r.drain) {
      c.fillStyle = 'rgba(255,255,255,0.85)';
      for (i = 0; i < 5; i++) {
        var u = ((tt * 1.6 + i / 5) % 1);
        if (r.fill) circ(c, x + S.gx - 1 - u * 7, y + S.step + 2 + u * 3, 0.7);
        else circ(c, x - S.gx - 1 - u * 7, y + S.bed - 3 + (i % 2) * 1.2, 0.7);
      }
    }
    /* the gates, each sliding down into its slot to open */
    c.fillStyle = S.gate;
    var lt = y + S.top, lb = y + S.bed, lh = (lb - lt) * (1 - r.low);
    if (lh > 0.3) { c.fillRect(x - S.gx - 1.5, lb - lh, 3, lh); }
    var ht = y + S.top, hb = y + S.step, hh = (hb - ht) * (1 - r.high);
    if (hh > 0.3) { c.fillRect(x + S.gx - 1.5, hb - hh, 3, hh); }
    nib(c, '#4a2e14', 0.5);
    if (lh > 3) for (i = lb - 3; i > lb - lh; i -= 4) sline(c, x - S.gx - 1.5, i, x - S.gx + 1.5, i);
    if (hh > 3) for (i = hb - 3; i > hb - hh; i -= 4) sline(c, x + S.gx - 1.5, i, x + S.gx + 1.5, i);
    /* the little narrowboat, floating on the water under it */
    var bx = x + r.boat, by = y + r.boatY + 1;
    c.fillStyle = S.hull; c.beginPath(); c.moveTo(bx - 8, by - 3); c.lineTo(bx + 8.5, by - 3); c.lineTo(bx + 7, by); c.lineTo(bx - 7, by); c.closePath(); c.fill();
    c.fillStyle = S.cabin; c.fillRect(bx - 5, by - 6.5, 10, 3.5);
    c.fillStyle = S.roof; c.fillRect(bx - 5.5, by - 7.2, 11, 0.9);
    c.fillStyle = '#ffe08a'; for (i = 0; i < 3; i++) c.fillRect(bx - 3.6 + i * 3, by - 5.6, 1.4, 1.4);
    c.restore();
  };
  /* v1.383.1: after the animal tails board, a seahorse tank for her
     cottage. Two seahorses hold on to the seagrass with their tails, and
     every few seconds one lets go and swims slowly across to a free blade,
     upright, its little back fin a blur, then curls its tail round that one
     (National Geographic: seahorses swim upright, getting around with fast
     beats of a dorsal fin, and their prehensile tails grip things on the
     sea floor to keep from drifting; Mark Tupper, University of
     Portsmouth, in The Conversation: the tail is square in outline and can
     wrap round seagrass, coral or sponges, and the eyes move independently;
     the male carries the eggs in his brood pouch until they hatch). The
     stand, the glass, the water and the sand are painted once
     (ITEM.seahorsetank); the seagrass, the seahorses and the bubbles are
     drawn live (A.seahorseTankLive). The two take turns: each step lasts 6
     seconds, 4 of swimming and 2 of resting, and in eight steps (48
     seconds) each has held every blade and both are back where they began,
     never on the same blade at once. */
  var SHT = { w: 26, top: -50, bed: -11, foot: -6, step: 6, swim: 4, s: 0.3, grip: 0.3,
    blades: [[-17, 32], [-6, 27], [7, 35], [18, 29]],
    /* which blade each holds at the start, and who swims where at each step */
    start: [0, 3], moves: [[0, 2], [1, 1], [0, 3], [1, 0], [0, 1], [1, 2], [0, 0], [1, 3]],
    cols: [['#f0b040', '#d88a24'], ['#e87a5a', '#c45a3e']],
    wood: '#8a5f36', woodD: '#6a4526', water: 'rgba(90,170,220,0.42)', glass: 'rgba(220,240,252,0.5)',
    sand: '#e8d4a0', sandD: '#cfb47a', grass: '#4a9a4a', grassD: '#3a7a3a' };
  A.SEAHORSE_TANK = SHT;
  /* the top of blade j (x from the tank's middle, y from its foot) at time t */
  A.seahorseBladeAt = function (j, t) {
    var S = SHT, b = S.blades[j], sw = Math.sin((+t || 0) * 0.9 + j * 1.7) * 1.6;
    return { x: b[0], y: S.bed, tx: b[0] + sw * 1.6, ty: S.bed - b[1], sway: sw };
  };
  /* a point a fraction u of the way up blade j */
  A.seahorseBladePoint = function (j, u, t) {
    var B = A.seahorseBladeAt(j, t), m = 1 - u;
    var cx = B.x + B.sway, cy = (B.y + B.ty) / 2;
    return { x: m * m * B.x + 2 * m * u * cx + u * u * B.tx, y: m * m * B.y + 2 * m * u * cy + u * u * B.ty };
  };
  /* where both seahorses are at time t: the blade each holds (or -1 while
     it swims), the blade it is swimming from and to, how far it has got,
     which way it faces (1 right, -1 left), and the point its tail holds */
  A.seahorseTankAt = function (t) {
    var S = SHT, P = S.step * S.moves.length, tt = ((+t || 0) % P + P) % P;
    var k = Math.floor(tt / S.step), f = tt - k * S.step, i, j;
    var on = [S.start[0], S.start[1]];
    for (i = 0; i < k; i++) on[S.moves[i][0]] = S.moves[i][1];
    var out = [];
    for (j = 0; j < 2; j++) {
      var mv = S.moves[k], me = mv[0] === j && f < S.swim;
      var r = { blade: on[j], from: on[j], to: on[j], swim: 0, swimming: false, face: 1 };
      if (mv[0] === j && f >= S.swim) { r.blade = mv[1]; r.from = mv[1]; r.to = mv[1]; }
      var gu = S.grip;
      if (me) {
        var u = f / S.swim; u = u * u * (3 - 2 * u);
        r.blade = -1; r.to = mv[1]; r.swim = u; r.swimming = true;
        var a = A.seahorseBladePoint(r.from, gu, t), b = A.seahorseBladePoint(r.to, gu, t);
        r.gx = a.x + (b.x - a.x) * u;
        /* up and over in a gentle arc, bobbing a little as the fin pushes it */
        r.gy = a.y + (b.y - a.y) * u - Math.sin(u * Math.PI) * 4 + Math.sin(tt * 7) * 0.5;
        r.face = b.x >= a.x ? 1 : -1;
      } else {
        var p = A.seahorseBladePoint(r.blade, gu, t);
        r.gx = p.x; r.gy = p.y;
        /* resting, each looks towards the middle of the tank */
        r.face = S.blades[r.blade][0] < 0 ? 1 : -1;
      }
      out.push(r);
    }
    return out;
  };
  ITEM.seahorsetank = function (c, x, y) {
    var S = SHT, W = S.w, i;
    shadow(c, x, y, W + 4, 4);
    /* the wooden stand */
    c.fillStyle = S.woodD; rr(c, x - W - 3, y + S.foot - 1, 2 * W + 6, 7, 2);
    c.fillStyle = S.wood; rr(c, x - W - 3, y + S.foot - 1, 2 * W + 6, 4, 2);
    /* the glass, full of water */
    c.fillStyle = S.glass; c.fillRect(x - W, y + S.top, 2 * W, S.foot - S.top);
    c.fillStyle = S.water; c.fillRect(x - W, y + S.top + 4, 2 * W, S.foot - S.top - 4);
    nib(c, 'rgba(255,255,255,0.75)', 0.8); sline(c, x - W, y + S.top + 4, x + W, y + S.top + 4);
    /* the sand, with a few pebbles and a shell */
    c.fillStyle = S.sand; c.fillRect(x - W, y + S.bed, 2 * W, S.foot - S.bed);
    c.fillStyle = S.sandD;
    var peb = [[-21, 1.6], [-11, 1.2], [2, 1.5], [13, 1.1], [22, 1.4]];
    for (i = 0; i < peb.length; i++) ell(c, x + peb[i][0], y + S.bed + 2.4, peb[i][1] * 1.4, peb[i][1]);
    c.fillStyle = '#f6e6dc'; pen(c, x + 10, y + S.bed + 3.6); c.lineTo(x + 12.5, y + S.bed + 0.4); c.lineTo(x + 15, y + S.bed + 3.6); shut(c);
    nib(c, '#d8b8a8', 0.5); sline(c, x + 12.5, y + S.bed + 0.6, x + 11.4, y + S.bed + 3.4); sline(c, x + 12.5, y + S.bed + 0.6, x + 13.6, y + S.bed + 3.4);
    /* the glass's frame */
    nib(c, 'rgba(255,255,255,0.85)', 0.8); c.strokeRect(x - W, y + S.top, 2 * W, S.foot - S.top);
    c.fillStyle = S.woodD; c.fillRect(x - W - 1.5, y + S.top - 1.5, 2 * W + 3, 2.5);
  };
  function seahorseShape(c, x, y, s, col, dark, face, hold, fin, t) {
    /* x, y: the point its tail holds (or where its tail hangs, swimming) */
    c.save(); c.translate(x, y); c.scale(face, 1);
    var bx = -2 * s, by = -28 * s;
    c.lineCap = 'round';
    /* the tail, curled round the blade or hanging in a loose curl */
    nib(c, col, 5 * s); c.beginPath(); c.moveTo(bx, by);
    if (hold) {
      c.quadraticCurveTo(bx + 2 * s, by + 18 * s, 4 * s, -2 * s); c.stroke();
      nib(c, col, 3 * s); c.beginPath(); c.arc(0, 0, 4 * s, -0.3, Math.PI * 1.7); c.stroke();
    } else {
      var sw = Math.sin(t * 3) * 2 * s;
      c.quadraticCurveTo(bx + 1 * s + sw, by + 16 * s, bx + 5 * s + sw, by + 24 * s); c.stroke();
      nib(c, col, 3 * s); c.beginPath(); c.arc(bx + 5 * s + sw - 3 * s, by + 25 * s, 3 * s, -0.5, Math.PI * 1.3); c.stroke();
    }
    /* the body, the head and the long snout */
    c.fillStyle = col; ell(c, bx, by - 8 * s, 8 * s, 14 * s, 0.15);
    circ(c, bx + 1 * s, by - 26 * s, 6 * s);
    pen(c, bx + 5 * s, by - 28 * s); c.lineTo(bx + 16 * s, by - 27 * s); c.lineTo(bx + 16 * s, by - 23 * s); c.lineTo(bx + 5 * s, by - 23 * s); shut(c);
    /* the little crown on its head */
    pen(c, bx - 3 * s, by - 30 * s); c.lineTo(bx - 1 * s, by - 36 * s); c.lineTo(bx + 3 * s, by - 31 * s); shut(c);
    /* ridges round its belly */
    nib(c, dark, 0.9 * s * 2);
    for (var i = 0; i < 3; i++) sline(c, bx + 2 * s, by - 14 * s + i * 5 * s, bx + 7 * s, by - 13 * s + i * 5 * s);
    /* the back fin: still when it rests, a flutter when it swims */
    c.fillStyle = dark;
    if (fin > 0) {
      c.globalAlpha = 0.55 + 0.3 * Math.abs(Math.sin(t * 31));
      ell(c, bx - 8.5 * s, by - 8 * s, (2.2 + 1.6 * Math.abs(Math.sin(t * 47))) * s, 6.5 * s, 0.2);
      c.globalAlpha = 1;
    } else {
      ell(c, bx - 8 * s, by - 8 * s, 2.6 * s, 6 * s, 0.2);
    }
    c.fillStyle = '#ffffff'; circ(c, bx + 2.4 * s, by - 27 * s, Math.max(0.9, 1.9 * s));
    c.fillStyle = '#1a1a1a'; circ(c, bx + 2.6 * s, by - 27 * s, Math.max(0.55, 1.1 * s));
    c.restore();
  }
  A.seahorseTankLive = function (c, x, y, t) {
    var S = SHT, W = S.w, tt = +t || 0, i, j;
    c.save(); c.beginPath(); c.rect(x - W, y + S.top + 4, 2 * W, S.foot - S.top - 4); c.clip();
    /* bubbles rising from the back corner */
    c.fillStyle = 'rgba(255,255,255,0.8)';
    for (i = 0; i < 4; i++) {
      var u = ((tt * 0.35 + i / 4) % 1);
      circ(c, x - W + 4 + Math.sin(tt * 2 + i * 2) * 1.2, y + S.bed - 1 - u * (S.bed - S.top - 6), 0.6 + u * 0.6);
    }
    /* the seagrass, swaying */
    c.lineCap = 'round';
    for (j = 0; j < S.blades.length; j++) {
      var B = A.seahorseBladeAt(j, tt);
      nib(c, j % 2 ? S.grassD : S.grass, 2.6);
      c.beginPath(); c.moveTo(x + B.x, y + B.y); c.quadraticCurveTo(x + B.x + B.sway, y + (B.y + B.ty) / 2, x + B.tx, y + B.ty); c.stroke();
    }
    /* the seahorses, the one swimming in front */
    var H = A.seahorseTankAt(tt), order = H[0].swimming ? [1, 0] : [0, 1];
    for (i = 0; i < 2; i++) {
      j = order[i];
      var h = H[j];
      seahorseShape(c, x + h.gx, y + h.gy, S.s, S.cols[j][0], S.cols[j][1], h.face, !h.swimming, h.swimming ? 1 : 0, tt + j);
    }
    c.restore();
    /* a shine on the front of the glass */
    nib(c, 'rgba(255,255,255,0.35)', 1.2); sline(c, x + W - 5, y + S.top + 7, x + W - 9, y + S.bed - 4);
  };
  /* v1.384.1: after the crow family board, a crow family mobile for her
     wall: a wooden bar hung from a nail, and on four threads of different
     lengths four little painted birds of the crow family, a crow, a raven,
     a magpie and a jay. Each swings gently on its thread, the ones on longer
     threads more slowly, as a pendulum does, and each slowly turns round
     on its thread; and every 10 seconds the raven rolls right over, as real
     ravens do in the air (All About Birds, Common Raven: an acrobatic flier,
     often doing rolls and somersaults; RSPB: the jay is a member of the
     crow family). The nail, the cords and the bar are painted once
     (ITEM.corvidmobile); the threads and the birds are drawn live
     (A.corvidMobileLive). */
  var CMB = { bar: -40, nail: -50, half: 20, every: 10, rollFor: 1.4,
    birds: [
      { k: 'crw', dx: -17, len: 16, col: '#24242c', wing: '#3a3a48', tail: 'square' },
      { k: 'rav', dx: -6, len: 27, col: '#1c1c24', wing: '#30303e', tail: 'diamond' },
      { k: 'mag', dx: 6, len: 20, col: '#18181e', wing: '#2a4a8a', tail: 'long' },
      { k: 'jay', dx: 17, len: 31, col: '#d4a088', wing: '#22222a', tail: 'square' }
    ], wood: '#a8784a', woodD: '#7a5430' };
  A.CORVID_MOBILE = CMB;
  /* at time t, for each bird: where it hangs (x, y from the item's foot),
     how far its thread has swung (ang), how far round it has turned (spin,
     -1 to 1, its width), and how far it has rolled over (roll, radians) */
  A.corvidMobileAt = function (t) {
    var S = CMB, tt = +t || 0, out = [], i;
    for (i = 0; i < S.birds.length; i++) {
      var B = S.birds[i], w = 1.7 * Math.sqrt(14 / B.len);
      var ang = 0.14 * Math.sin(tt * w + i * 1.9);
      var spin = Math.cos(tt * (0.45 + i * 0.07) + i * 2.1);
      var roll = 0;
      if (B.k === 'rav') {
        var ph = ((tt % S.every) + S.every) % S.every;
        if (ph < S.rollFor) { var u = ph / S.rollFor; roll = u * u * (3 - 2 * u) * TAU; }
      }
      out.push({ k: B.k, ax: B.dx, ay: S.bar, x: B.dx + Math.sin(ang) * B.len, y: S.bar + Math.cos(ang) * B.len, ang: ang, spin: spin, roll: roll, w: w });
    }
    return out;
  };
  ITEM.corvidmobile = function (c, x, y) {
    var S = CMB, by = y + S.bar;
    /* the nail and the two cords the bar hangs by */
    nib(c, '#7a6a58', 0.8);
    pen(c, x - S.half + 3, by); c.lineTo(x, y + S.nail); c.lineTo(x + S.half - 3, by); c.stroke();
    c.fillStyle = '#8a8a90'; circ(c, x, y + S.nail, 1.3);
    /* the wooden bar, with a knob at each end */
    c.fillStyle = 'rgba(0,0,0,0.12)'; rr(c, x - S.half, by + 1, 2 * S.half, 3, 1.5);
    c.fillStyle = S.wood; rr(c, x - S.half, by - 1.5, 2 * S.half, 3, 1.5);
    c.fillStyle = S.woodD; circ(c, x - S.half, by, 2); circ(c, x + S.half, by, 2);
  };
  /* one little painted bird, facing right, its middle at (0,0), about 10 long */
  function mobileBird(c, B) {
    var C = B.col;
    c.fillStyle = C;
    if (B.tail === 'diamond') { pen(c, -3, -1); c.lineTo(-7, -2.4); c.lineTo(-10.5, 0); c.lineTo(-7, 2.4); c.lineTo(-3, 1); shut(c); }
    else if (B.tail === 'long') { c.fillStyle = '#2a6a4a'; pen(c, -3, -0.8); c.lineTo(-12, -1.6); c.lineTo(-12, 1.6); c.lineTo(-3, 0.8); shut(c); c.fillStyle = C; }
    else { pen(c, -3, -1); c.lineTo(-8, -1.8); c.lineTo(-8, 1.8); c.lineTo(-3, 1); shut(c); }
    ell(c, 0, 0, 5, 2.8);
    circ(c, 4.2, -1.4, B.k === 'rav' ? 2.4 : 2.1);
    c.fillStyle = B.k === 'jay' ? '#2a2a30' : '#141418';
    pen(c, 5.8, -2.2); c.lineTo(B.k === 'rav' ? 9.8 : 8.6, -1.2); c.lineTo(5.8, -0.4); shut(c);
    if (B.k === 'mag') { c.fillStyle = '#f6f6f2'; ell(c, 0.8, 1, 3, 1.5); }
    if (B.k === 'jay') { c.fillStyle = '#ece4dc'; circ(c, 4.2, -1.4, 1.2); }
    c.fillStyle = B.wing; pen(c, -2.6, -0.6); c.lineTo(2, -0.8); c.lineTo(-0.4, -4.6); shut(c);
    if (B.k === 'jay') { c.fillStyle = '#4a8ae8'; c.fillRect(-1, -2.2, 1.6, 1.3); }
    c.fillStyle = B.k === 'jay' ? '#101014' : '#ffffff'; circ(c, 4.9, -1.8, 0.45);
  }
  A.corvidMobileLive = function (c, x, y, t) {
    var S = CMB, M = A.corvidMobileAt(t), i;
    for (i = 0; i < M.length; i++) {
      var m = M[i], B = S.birds[i], bx = x + m.x, by = y + m.y;
      nib(c, 'rgba(90,80,70,0.7)', 0.45); pen(c, x + m.ax, y + m.ay); c.lineTo(bx, by - 2.6); c.stroke();
      c.save(); c.translate(bx, by + 0.6); c.rotate(m.ang * 0.6);
      var sx = m.spin >= 0 ? Math.max(0.12, m.spin) : Math.min(-0.12, m.spin);
      c.scale(sx, 1);
      if (m.roll) c.rotate(m.roll);
      mobileBird(c, B);
      c.restore();
    }
  };
  /* v1.385.1: after the cone slices board, an ellipse board for her wall:
     a cork board in a wooden frame, with white paper, two drawing pins, a
     string tied to both pins and a pencil. The pencil goes round keeping
     the string tight, and draws an ellipse; then the pins move closer
     together and each new ellipse is rounder, until the two pins meet and
     the pencil draws a circle. The string is the same length all the way
     round, as the distances from a point of an ellipse to its two foci
     always add up to the same (Wikipedia, Ellipse: two drawing pins, a
     length of string and a pencil draw one, the pins being its foci;
     gardeners mark out an oval flower bed the same way with two pegs and a
     rope, so it is called the gardener's ellipse; a circle is an ellipse
     whose two foci are the same point). The frame, the cork and the paper
     are painted once (ITEM.ellipseboard); the pins, the string, the pencil
     and its line are drawn live (A.ellipseBoardLive). */
  var ELB = { half: 27, top: -48, foot: -6, px: 20, ptop: -42, pfoot: -12, cy: -27, a: 14,
    gaps: [11, 8, 5, 0], stage: 8, draw: 5.5, hold: 1,
    frame: '#8a5f36', cork: '#c8955a', corkD: '#a87440', paper: '#fbfaf4', lead: '#4a4a58',
    string: '#e07a5a', pin1: '#e8504a', pin2: '#4a7ae8', pencil: '#f2c230' };
  A.ELLIPSE_BOARD = ELB;
  /* at time t: which ellipse (stage 0 to 3), how far apart the pins are
     from the middle (gap: the pins stand at -gap and +gap), the ellipse's
     half-width a and half-height b, how far round the pencil has drawn
     (th, 0 to a whole turn), where the pencil's point is (x, y, from the
     item's foot) and how strongly the line shows (ink, 0 to 1) */
  A.ellipseBoardAt = function (t) {
    var S = ELB, n = S.gaps.length, round = n * S.stage, tt = +t || 0;
    var ph = ((tt % round) + round) % round, st = Math.min(n - 1, Math.floor(ph / S.stage)), u = ph - st * S.stage;
    var gap = S.gaps[st], th = TAU, ink = 1;
    if (u < S.draw) { var k = u / S.draw; th = TAU * k * k * (3 - 2 * k); }
    else if (u >= S.draw + S.hold) {
      var v = (u - S.draw - S.hold) / (S.stage - S.draw - S.hold), sm = v * v * (3 - 2 * v);
      ink = 1 - sm; gap = S.gaps[st] + (S.gaps[(st + 1) % n] - S.gaps[st]) * sm;
    }
    var b = Math.sqrt(S.a * S.a - gap * gap);
    return { stage: st, gap: gap, a: S.a, b: b, th: th, ink: ink, x: S.a * Math.cos(th), y: S.cy + b * Math.sin(th) };
  };
  ITEM.ellipseboard = function (c, x, y) {
    var S = ELB;
    c.fillStyle = 'rgba(0,0,0,0.12)'; rr(c, x - S.half + 1, y + S.top + 2, 2 * S.half, S.foot - S.top, 3);
    c.fillStyle = S.frame; rr(c, x - S.half, y + S.top, 2 * S.half, S.foot - S.top, 3);
    c.fillStyle = S.cork; c.fillRect(x - S.half + 3, y + S.top + 3, 2 * S.half - 6, S.foot - S.top - 6);
    /* the cork's little dark flecks, round the paper's edge */
    c.fillStyle = S.corkD;
    for (var i = 0; i < 26; i++) {
      var fx = ((i * 37) % 48) - 24, fy = S.top + 4 + ((i * 23) % 36);
      if (Math.abs(fx) > S.px - 1 || fy < S.ptop + 1 || fy > S.pfoot - 1) c.fillRect(x + fx, y + fy, 1, 1);
    }
    c.fillStyle = S.paper; c.fillRect(x - S.px, y + S.ptop, 2 * S.px, S.pfoot - S.ptop);
    /* tape at the paper's corners */
    c.fillStyle = 'rgba(240,226,160,0.85)';
    var cs = [[-S.px, S.ptop], [S.px, S.ptop], [-S.px, S.pfoot], [S.px, S.pfoot]];
    for (var j = 0; j < 4; j++) {
      c.save(); c.translate(x + cs[j][0], y + cs[j][1]); c.rotate(j === 0 || j === 3 ? -0.7 : 0.7);
      c.fillRect(-3, -1.2, 6, 2.4); c.restore();
    }
  };
  A.ellipseBoardLive = function (c, x, y, t) {
    var S = ELB, m = A.ellipseBoardAt(t), cy = y + S.cy, px = x + m.x, py = y + m.y;
    /* the pencil's line, drawn so far */
    if (m.ink > 0.01) {
      c.save(); c.globalAlpha = m.ink; nib(c, S.lead, 0.8);
      c.beginPath(); c.ellipse(x, cy, m.a, m.b, 0, 0, m.th); c.stroke(); c.restore();
    }
    /* the string, tied to both pins and pulled tight by the pencil */
    nib(c, S.string, 0.5);
    pen(c, x - m.gap, cy); c.lineTo(px, py); c.lineTo(x + m.gap, cy); c.stroke();
    /* the two pins */
    c.fillStyle = 'rgba(0,0,0,0.18)'; circ(c, x - m.gap + 0.5, cy + 0.6, 1.7); circ(c, x + m.gap + 0.5, cy + 0.6, 1.7);
    c.fillStyle = S.pin1; circ(c, x - m.gap, cy, 1.7);
    c.fillStyle = S.pin2; circ(c, x + m.gap, cy, 1.7);
    /* the pencil, leaning up and to the right, its point on the line */
    c.lineCap = 'round';
    nib(c, '#d8b48a', 1.4); sline(c, px, py, px + 1.6, py - 1.9);
    nib(c, S.pencil, 1.7); sline(c, px + 1.6, py - 1.9, px + 4.6, py - 5.5);
    nib(c, '#f08a9a', 1.7); sline(c, px + 4.6, py - 5.5, px + 5.3, py - 6.3);
    c.fillStyle = '#3a3a44'; circ(c, px, py, 0.5);
    c.lineCap = 'butt';
  };
  /* v1.386.1: after the sensors board, a sensor night lamp for her
     cottage: a little round lamp on a stand, with a small round sensor
     window on the front of its foot. At night it lights up when she walks near it, stays on for
     a few seconds after she walks away, then dims and goes out; in the
     daytime it stays off, as its light sensor can tell it is light
     (Wikipedia, Motion detector: passive infrared sensors notice a
     person's warmth; a twilight switch turns a lamp on when it gets dark;
     smart lighting saves energy by staying on only for a timer). Its stand
     and dome are painted once (ITEM.sensorlamp); how bright it is goes by
     where she is (A.sensorLampStep), and the lit dome and its glow are
     drawn live (A.sensorLampLive, A.sensorLampGlow). */
  var SNL = { reach: 70, hold: 5, rise: 0.4, fade: 1.2, dome: '#f2eee4', lit: '#ffe27a', stem: '#8a6a48', foot: '#6b4a2e', lens: '#3a3e4a' };
  A.SENSOR_LAMP = SNL;
  /* one step of the lamp, dt seconds long: st holds how long since someone
     was in reach (away) and how bright it is (level, 0 to 1). dark says
     whether it is night, near whether she is in reach now */
  A.sensorLampStep = function (st, dark, near, dt) {
    var S = SNL, d = +dt; if (!isFinite(d) || d < 0) d = 0; d = Math.min(d, 1);
    if (typeof st.away !== 'number' || !isFinite(st.away)) st.away = 1e9;
    if (typeof st.level !== 'number' || !isFinite(st.level)) st.level = 0;
    st.away = near ? 0 : st.away + d;
    var want = dark && st.away <= S.hold ? 1 : 0;
    if (want > st.level) st.level = Math.min(1, st.level + d / S.rise);
    else if (want < st.level) st.level = Math.max(0, st.level - d / S.fade);
    return st;
  };
  /* where the lamp's state is kept, one for each place in the room */
  A._sensorLamps = {};
  A.sensorLampState = function (x, y) { var k = Math.round(x) + ',' + Math.round(y); return A._sensorLamps[k] || (A._sensorLamps[k] = { away: 1e9, level: 0, t: null }); };
  ITEM.sensorlamp = function (c, x, y) {
    var S = SNL;
    shadow(c, x, y, 9, 3);
    c.fillStyle = S.foot; rr(c, x - 7, y - 5, 14, 5, 2);
    rect(c, S.stem, x - 1.2, y - 11, 2.4, 6);
    c.fillStyle = S.dome; circ(c, x, y - 19, 9);
    c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, x - 3.5, y - 23, 2.6, 1.4);
    /* the little round sensor window on the front of its foot */
    c.fillStyle = S.lens; circ(c, x, y - 2.6, 1.7);
    c.fillStyle = 'rgba(255,255,255,0.55)'; circ(c, x - 0.5, y - 3.1, 0.5);
  };
  /* the lit dome, as bright as the lamp is now; in the decorating panel
     and away from the house it is simply off */
  A.sensorLampLive = function (c, x, y, t, level) {
    var S = SNL, l = +level || 0;
    if (l <= 0.01) return;
    c.save(); c.globalAlpha = Math.min(1, l);
    c.fillStyle = S.lit; circ(c, x, y - 19, 9);
    c.fillStyle = 'rgba(255,255,255,0.7)'; ell(c, x - 3.5, y - 23, 2.6, 1.4);
    c.restore();
  };
  /* its glow over the night tint */
  A.sensorLampGlow = function (c, x, y, level) {
    var l = +level || 0; if (l <= 0.01) return;
    var g = A.glowSprite(), r = 46;
    c.save(); c.globalAlpha = Math.min(1, l); c.drawImage(g, x - r, y - 19 - r, r * 2, r * 2); c.restore();
  };
  /* v1.387.1: after the voice board, a singing bird box for her cottage,
     on a little wooden stand. Every half minute its oval lid lifts, a tiny
     bird rises out of the box, turns from side to side, flaps its wings,
     moves its tail and opens its beak as it sings for 15 seconds, then it
     sinks back and the lid closes (Wikipedia, Singing bird box: a
     clockwork motor works a small bellows and a set of cams; the bellows
     sends air to a whistle, in which a close-fitting piston moves up and
     down to give a range of notes; the bird's beak moves with the cam
     that controls the air to the whistle; when the slider is pushed, the
     lid lifts and the bird rises, turns from side to side, flaps its
     wings, moves its tail and opens and closes its beak, then drops back
     into the box and the lid closes; Pierre Jaquet-Droz invented it in
     1784 or 1785 in Geneva; a well-adjusted movement sings for about
     fifteen seconds). The stand and the box are painted once
     (ITEM.birdbox); the lid, the bird and its song are drawn live
     (A.birdBoxLive), from where they are at each moment (A.birdBoxAt). */
  var SBB = { round: 30, open: 1, rise: 1, song: 15, w: 13, top: -31, base: -21, lidW: 7.5, up: 8,
    /* the song: [start, length, note] in seconds from its start, the note from 0 (low) to 1 (high) */
    notes: [], wood: '#8a5f36', woodD: '#6a4526', box: '#3a5aa8', boxD: '#2a4280', gold: '#e8bf4a', goldD: '#b88e2a',
    body: '#4aa0d8', wing: '#2a70b0', breast: '#f2d24a', beak: '#f0a020', eye: '#2a2a3a', hole: '#1e2440', inside: '#f6ecd2', tune: '#5a4ab0' };
  (function () {
    /* phrases of quick chirps and longer notes, with rests between, that
       fill the 15 seconds */
    var t = 0.2, k = 0, pat = [[0.18, 0.12], [0.18, 0.12], [0.18, 0.12], [0.5, 0.25], [0.3, 0.15], [0.3, 0.6]];
    while (t < SBB.song - 0.6) {
      var p = pat[k % pat.length], n = 0.5 + 0.45 * Math.sin(k * 1.7) * Math.cos(k * 0.6);
      SBB.notes.push([t, p[0], Math.max(0, Math.min(1, n))]);
      t += p[0] + p[1]; k++;
    }
  })();
  A.SINGING_BIRD_BOX = SBB;
  function bbEase(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  /* where everything is at time t: how far the lid is open and the bird
     risen (0 to 1), whether it is singing, the note sounding (or -1), how
     open the beak is, which way the bird faces (-1 left to 1 right), and
     its wings and tail */
  A.birdBoxAt = function (t) {
    var S = SBB, tt = +t || 0, u = ((tt % S.round) + S.round) % S.round;
    var s0 = S.open + S.rise, s1 = s0 + S.song, r = {};
    r.lid = u < S.open ? bbEase(u / S.open) : u < s1 + S.rise ? 1 : u < s1 + S.rise + S.open ? 1 - bbEase((u - s1 - S.rise) / S.open) : 0;
    r.rise = u < S.open ? 0 : u < s0 ? bbEase((u - S.open) / S.rise) : u < s1 ? 1 : u < s1 + S.rise ? 1 - bbEase((u - s1) / S.rise) : 0;
    r.singing = u >= s0 && u < s1;
    var st = u - s0, note = -1, beak = 0, i;
    if (r.singing) for (i = 0; i < S.notes.length; i++) {
      var N = S.notes[i];
      if (st >= N[0] && st < N[0] + N[1]) { note = N[2]; beak = Math.min(1, (st - N[0]) / 0.05, (N[0] + N[1] - st) / 0.05); break; }
    }
    r.note = note; r.beak = beak;
    /* it turns and moves its tail only as far as it has risen, so it
       starts and ends each round facing the same way */
    var ph = Math.max(0, u - S.open), f0 = Math.sin(0.9);
    r.face = f0 + (Math.sin(ph * TAU / 5 + 0.9) - f0) * r.rise;
    r.wing = r.singing ? Math.sin(st * TAU * 2.5) : 0;
    r.tail = Math.sin(ph * TAU / 1.6) * r.rise;
    return r;
  };
  ITEM.birdbox = function (c, x, y) {
    var S = SBB, W = S.w;
    shadow(c, x, y, 15, 3.5);
    /* the little stand: two legs and a top */
    rect(c, S.woodD, x - 10, y - 18, 2.4, 18); rect(c, S.woodD, x + 7.6, y - 18, 2.4, 18);
    rect(c, S.wood, x - 9, y - 9, 18, 1.8);
    c.fillStyle = S.woodD; rr(c, x - 15, y - 21.5, 30, 3.5, 1.5);
    c.fillStyle = S.wood; rr(c, x - 15, y - 21.5, 30, 2.2, 1.5);
    /* the box, blue with gold edges */
    c.fillStyle = S.boxD; rr(c, x - W, y + S.top, 2 * W, S.base - S.top, 1.2);
    c.fillStyle = S.box; rr(c, x - W, y + S.top, 2 * W, S.base - S.top - 1.6, 1.2);
    nib(c, S.gold, 0.8); c.strokeRect(x - W + 1.4, y + S.top + 1.4, 2 * W - 2.8, S.base - S.top - 3.6);
    rect(c, S.gold, x - W - 0.6, y + S.top - 0.8, 2 * W + 1.2, 1.4);
    /* a gold flower on the front, and the winding lever at the side */
    c.fillStyle = S.gold; circ(c, x, y + S.top + 5, 1.6);
    for (var i = 0; i < 6; i++) { var a = i * TAU / 6; circ(c, x + Math.cos(a) * 2.4, y + S.top + 5 + Math.sin(a) * 2.4, 0.9); }
    rect(c, S.goldD, x + W, y + S.top + 3, 2.6, 1.6); c.fillStyle = S.gold; circ(c, x + W + 2.8, y + S.top + 3.8, 1.3);
  };
  A.birdBoxLive = function (c, x, y, t) {
    var S = SBB, B = A.birdBoxAt(t), top = y + S.top - 0.8, L = S.lidW;
    /* the lid, hinged at the back: flat on the box when shut, standing up behind the opening when open */
    var ry = 1.6 + (L - 1.6) * B.lid, cy = top - (L - 0.2) * B.lid;
    c.fillStyle = S.goldD; ell(c, x, cy + 0.5, L + 0.6, ry + 0.5);
    c.fillStyle = S.gold; ell(c, x, cy, L, ry);
    c.fillStyle = B.lid > 0.3 ? S.inside : S.box; ell(c, x, cy, L - 2, Math.max(0.3, ry - 2));
    if (B.lid <= 0.02) return;
    /* the opening in the top, with its gold grille */
    c.fillStyle = S.hole; ell(c, x, top + 0.2, L - 1, 1.5);
    nib(c, S.gold, 0.6); c.beginPath(); c.ellipse(x, top + 0.2, L - 1, 1.5, 0, 0, TAU); c.stroke();
    if (B.rise <= 0) return;
    /* the bird, rising out of the opening */
    c.save(); c.beginPath(); c.rect(x - 20, top - 30, 40, 30.2); c.clip();
    var by = top + 6 - S.up * B.rise - 4, f = B.face, af = Math.abs(f), sx = f >= 0 ? 1 : -1;
    /* its tail, behind */
    nib(c, S.wing, 1.6); c.lineCap = 'round';
    sline(c, x - 3.2 * f, by + 0.6, x - 7 * f, by - 0.6 + B.tail * 1.4);
    /* its body and breast */
    c.fillStyle = S.body; ell(c, x, by, 2.4 + 2.4 * af, 2.8);
    c.fillStyle = S.breast; ell(c, x + 1.2 * f, by + 1, 1.2 + 1.1 * af, 1.6);
    /* its wing, flapping as it sings */
    c.fillStyle = S.wing; pen(c, x - 1.6 * f, by - 0.8); c.lineTo(x + 1.4 * f, by - 0.6); c.lineTo(x - 3.6 * f, by - 2.2 - B.wing * 2.6); shut(c);
    /* its head and eye */
    var hx = x + 3 * f, hy = by - 2.8;
    c.fillStyle = S.body; circ(c, hx, hy, 2);
    c.fillStyle = S.eye; circ(c, hx + 0.8 * f, hy - 0.4, 0.5);
    /* its beak, which opens as each note sounds */
    var bl = 0.8 + 1.6 * af, gape = 0.25 + B.beak * 0.9, bx = hx + 1.6 * f;
    c.fillStyle = S.beak;
    pen(c, bx, hy - 0.5); c.lineTo(bx + bl * sx, hy - 0.2 - gape * 0.4); c.lineTo(bx, hy + 0.1); shut(c);
    pen(c, bx, hy + 0.1); c.lineTo(bx + bl * sx, hy + 0.4 + gape * 0.6); c.lineTo(bx, hy + 0.6); shut(c);
    c.restore();
    /* its song: little purple arcs in front of the beak while a note sounds, higher notes higher up */
    if (B.note >= 0 && B.beak > 0.2) {
      nib(c, S.tune, 0.8); c.globalAlpha = Math.min(1, B.beak);
      var ax = bx + bl * sx + 1, ay = hy - B.note * 2.5;
      for (var i = 0; i < 2; i++) { c.beginPath(); c.arc(ax, ay, 1.5 + i * 1.8, sx > 0 ? -0.7 : Math.PI - 0.7, sx > 0 ? 0.7 : Math.PI + 0.7); c.stroke(); }
      c.globalAlpha = 1;
    }
  };
  /* v1.388.1: after the codes board, a string of signal flags for her
     wall: four of the flags that ships use, each standing for a letter,
     hung from a cord between two nails, and spelling G, U, I and N. They
     sway gently one after another, as if a breeze were blowing along the
     string (Wikipedia, International maritime signal flags: a series of
     flags can spell out a message, each flag standing for a letter; each
     flag on its own also has a set meaning, G being "I require a pilot";
     for special occasions ships string their flags in a line from the bow
     over the masts to the stern; G is six upright stripes, yellow and
     blue; U is red and white quarters; I is yellow with a black circle; N
     is a chequerboard of blue and white, four squares by four). The nails
     and the cord are painted once (ITEM.signalflags); the flags are drawn
     live (A.signalFlagsLive), from how far each has swung at each moment
     (A.signalFlagsAt). */
  var SGF = { letters: 'GUIN', top: -32, sag: 4, half: 32, fw: 12, fh: 10, xs: [-21, -7, 7, 21], swing: 0.13, speed: 1.6, lag: 0.9,
    yel: '#f2c230', blue: '#2a5ab8', red: '#d84a3a', white: '#fbfaf4', black: '#1e2228', cord: '#8a7a64', nail: '#7a6a58' };
  A.SIGNAL_FLAGS = SGF;
  /* where the cord is at x (from the item's middle): it sags a little in the middle */
  A.signalFlagsCordY = function (x) { var S = SGF, u = x / S.half; return S.top + S.sag * (1 - u * u); };
  /* at time t, for each flag: its letter, where it hangs from the cord
     (x, y from the item's foot) and how far it has swung (ang, radians);
     the breeze comes and goes, and each flag swings a little after the
     one before it */
  A.signalFlagsAt = function (t) {
    var S = SGF, tt = +t || 0, out = [], gust = 0.75 + 0.25 * Math.sin(tt * 0.31);
    for (var i = 0; i < S.letters.length; i++) {
      var x = S.xs[i];
      out.push({ letter: S.letters.charAt(i), x: x, y: A.signalFlagsCordY(x), ang: S.swing * gust * Math.sin(tt * S.speed - i * S.lag) });
    }
    return out;
  };
  ITEM.signalflags = function (c, x, y) {
    var S = SGF, i;
    c.fillStyle = S.nail; circ(c, x - S.half, y + S.top - 0.5, 1.2); circ(c, x + S.half, y + S.top - 0.5, 1.2);
    nib(c, S.cord, 0.8); c.beginPath();
    for (i = 0; i <= 20; i++) { var cx = -S.half + i * S.half / 10; if (i) c.lineTo(x + cx, y + A.signalFlagsCordY(cx)); else c.moveTo(x + cx, y + A.signalFlagsCordY(cx)); }
    c.stroke();
  };
  /* one flag, its top edge's middle at (0, 0), w wide and h tall */
  function signalFlag(c, L, w, h) {
    var S = SGF, x0 = -w / 2, i, j;
    if (L === 'G') { for (i = 0; i < 6; i++) rect(c, i % 2 ? S.blue : S.yel, x0 + i * w / 6, 0, w / 6 + 0.05, h); }
    else if (L === 'U') { rect(c, S.white, x0, 0, w, h); rect(c, S.red, x0, 0, w / 2, h / 2); rect(c, S.red, 0, h / 2, w / 2, h / 2); }
    else if (L === 'I') { rect(c, S.yel, x0, 0, w, h); c.fillStyle = S.black; circ(c, 0, h / 2, h * 0.27); }
    else if (L === 'N') { for (j = 0; j < 4; j++) for (i = 0; i < 4; i++) rect(c, (i + j) % 2 ? S.white : S.blue, x0 + i * w / 4, j * h / 4, w / 4 + 0.05, h / 4 + 0.05); }
    nib(c, 'rgba(60,50,40,0.45)', 0.4); c.strokeRect(x0, 0, w, h);
  }
  A.signalFlagsLive = function (c, x, y, t) {
    var S = SGF, F = A.signalFlagsAt(t);
    for (var i = 0; i < F.length; i++) {
      var f = F[i];
      c.save(); c.translate(x + f.x, y + f.y); c.rotate(f.ang);
      /* the little toggle that holds it on the cord */
      nib(c, S.cord, 0.6); sline(c, 0, 0, 0, 1.2);
      c.translate(0, 1.2);
      signalFlag(c, f.letter, S.fw, S.fh);
      c.restore();
    }
  };
  /* v1.389.1: after the hill shapes board, a layered hill model for her
     cottage: five layers on a wooden board, each smaller than the one
     below, stacked into a hill with a peak, a lower top and a saddle
     between them, coloured from green low down to brown high up. A little
     peg walker hops up the layers to the top, waves, and hops back down
     (Wikipedia, Raised-relief map: one way to make one is to cut out
     successive layers from sheet material, their edges following the
     contour lines on the map, and stack them to get a rough model of the
     land; architectural models often use this layer-stacking way; relief
     maps usually exaggerate the height by between five and ten times, but
     layer-stacked models usually do not). The board and the layers are
     painted once (ITEM.hillmodel); the walker is drawn live
     (A.hillModelLive), from where it is at each moment (A.hillModelAt). */
  var HLM = { round: 20, rest: 2, hop: 0.9, top: 3, k: 0.5, T: 3, board: [22, 15, 3], arc: 3.2,
    /* the layers, bottom first: each one or two blobs [centre x, centre z, half width, half depth] */
    layers: [
      [[0, 0, 19, 12.5]],
      [[-0.5, -0.5, 15.5, 9]],
      [[-6, -1, 8, 6], [9.5, -0.5, 4.2, 3.8]],
      [[-6.5, -1.5, 5.4, 4]],
      [[-7, -2, 3, 2.3]]
    ],
    tops: ['#7cb85a', '#a6c96a', '#d8c97a', '#c99c62', '#a8784e'],
    sides: ['#5a9040', '#84a44a', '#b6a65a', '#a67a46', '#84583a'],
    wood: '#8a5f36', woodD: '#6a4526', woodL: '#a87a4c', peg: '#3a6ac8', pegD: '#2a4a90', head: '#f2c79a', hat: '#e8bf4a' };
  A.HILL_MODEL = HLM;
  /* how far each layer's edge reaches at angle a: a little wobbly, as a contour line is */
  function hlmR(li, bi, a) { return 1 + 0.07 * Math.sin(2 * a + 0.6 + li * 0.5 + bi) + 0.05 * Math.cos(3 * a - 0.4 + li * 0.9); }
  /* the outline of one blob, on the screen, with its top at height h */
  function hlmPath(c, x, y0, b, li, bi) {
    var S = HLM; c.beginPath();
    for (var i = 0; i <= 48; i++) {
      var a = i * TAU / 48, m = hlmR(li, bi, a), px = x + b[0] + Math.cos(a) * b[2] * m, py = y0 + (b[1] + Math.sin(a) * b[3] * m) * S.k;
      if (i) c.lineTo(px, py); else c.moveTo(px, py);
    }
    c.closePath();
  }
  /* whether a point on the board (x across, z from back to front, from the
     board's middle) lies on layer li (-1 for the board itself) */
  A.hillModelInside = function (li, x, z) {
    var S = HLM;
    if (li < 0) return Math.abs(x) <= S.board[0] && Math.abs(z) <= S.board[1];
    var L = S.layers[li]; if (!L) return false;
    for (var bi = 0; bi < L.length; bi++) {
      var b = L[bi], dx = (x - b[0]) / b[2], dz = (z - b[1]) / b[3], a = Math.atan2(dz, dx);
      if (Math.sqrt(dx * dx + dz * dz) <= hlmR(li, bi, a)) return true;
    }
    return false;
  };
  /* the middle of the board's top, on the screen */
  function hlmY0(y) { var S = HLM; return y - S.board[2] - S.board[1] * S.k; }
  /* the walker's stops, from the board's front edge up to the very top:
     each halfway between the front edge of one layer and the next */
  A.hillModelStops = function () {
    var S = HLM, st = [], fr = function (li) { var b = S.layers[li][0]; return [b[0], b[1] + b[3] * hlmR(li, 0, Math.PI / 2)]; };
    var prev = [0, S.board[1]];
    for (var li = 0; li < S.layers.length; li++) {
      var f = fr(li);
      st.push({ x: (prev[0] + f[0]) / 2, z: (prev[1] + f[1]) / 2, h: li * S.T });
      prev = f;
    }
    var tb = S.layers[S.layers.length - 1][0];
    st.push({ x: tb[0], z: tb[1], h: S.layers.length * S.T });
    return st;
  };
  function hlmEase(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  /* where the walker is at time t: pos from 0 (the board) to 5 (the top),
     how high it is off the layer it is hopping from or to (lift), whether
     it is waving, and its arm (0 down to 1 up) */
  A.hillModelAt = function (t) {
    var S = HLM, n = S.layers.length, tt = +t || 0, u = ((tt % S.round) + S.round) % S.round, r = { wave: false, arm: 0, lift: 0 };
    var up0 = S.rest, up1 = up0 + n * S.hop, dn0 = up1 + S.top, dn1 = dn0 + n * S.hop;
    var hopAt = function (v, dir) {
      var k = Math.min(n - 1, Math.floor(v / S.hop)), f = (v - k * S.hop) / S.hop, e = hlmEase(f);
      r.pos = dir > 0 ? k + e : n - k - e;
      r.lift = Math.sin(Math.PI * f) * S.arc;
    };
    if (u < up0) r.pos = 0;
    else if (u < up1) hopAt(u - up0, 1);
    else if (u < dn0) { r.pos = n; r.wave = true; var w = (u - up1) / S.top; r.arm = Math.min(1, w * 6, (1 - w) * 6) * (0.75 + 0.25 * Math.sin((u - up1) * TAU * 1.5)); }
    else if (u < dn1) hopAt(u - dn0, -1);
    else r.pos = 0;
    return r;
  };
  ITEM.hillmodel = function (c, x, y) {
    var S = HLM, B = S.board, y0 = hlmY0(y);
    shadow(c, x, y, B[0] + 1, 3.5);
    /* the wooden board */
    rect(c, S.woodD, x - B[0], y0, 2 * B[0], B[1] * S.k + B[2]);
    c.fillStyle = S.wood; rr(c, x - B[0], y0 - B[1] * S.k, 2 * B[0], 2 * B[1] * S.k, 2);
    nib(c, S.woodL, 0.5); sline(c, x - B[0] + 2, y0 - B[1] * S.k + 1, x + B[0] - 2, y0 - B[1] * S.k + 1);
    /* the layers, bottom first: each one's side, then its top, with its edge drawn like a contour line */
    for (var li = 0; li < S.layers.length; li++) {
      var L = S.layers[li], h = (li + 1) * S.T, bi, d;
      for (bi = 0; bi < L.length; bi++) for (d = S.T; d >= 0.5; d -= 0.5) { c.fillStyle = S.sides[li]; hlmPath(c, x, y0 - h + d, L[bi], li, bi); c.fill(); }
      for (bi = 0; bi < L.length; bi++) { c.fillStyle = S.tops[li]; hlmPath(c, x, y0 - h, L[bi], li, bi); c.fill(); nib(c, S.sides[li], 0.5); c.stroke(); }
    }
  };
  A.hillModelLive = function (c, x, y, t) {
    var S = HLM, W = A.hillModelAt(t), st = A.hillModelStops(), y0 = hlmY0(y);
    var k = Math.min(st.length - 2, Math.floor(W.pos)), f = W.pos - k, a = st[k], b = st[k + 1];
    var px = x + a.x + (b.x - a.x) * f, pz = a.z + (b.z - a.z) * f, ph = a.h + (b.h - a.h) * f;
    /* its feet: on the layer it stands on, or a little above while hopping */
    var fy = y0 - ph + pz * S.k - W.lift;
    /* a little shadow under it while it hops */
    if (W.lift > 0.3) { c.globalAlpha = 0.2; c.fillStyle = '#2a2a2a'; ell(c, px, fy + W.lift, 1.6, 0.5); c.globalAlpha = 1; }
    /* a peg walker: body, head, a yellow cap, and an arm that waves at the top */
    c.fillStyle = S.pegD; rr(c, px - 1.4, fy - 4.6, 2.8, 4.6, 1.2);
    c.fillStyle = S.peg; rr(c, px - 1.4, fy - 4.6, 2.2, 4.2, 1.1);
    c.fillStyle = S.head; circ(c, px, fy - 5.9, 1.4);
    c.fillStyle = S.hat; ell(c, px, fy - 6.9, 1.4, 0.6);
    nib(c, S.peg, 0.9); c.lineCap = 'round';
    var aa = 1.25 - W.arm * 2.95;
    sline(c, px + 1.1, fy - 3.8, px + 1.1 + Math.cos(aa) * 2.6, fy - 3.8 + Math.sin(aa) * 2.6);
  };
  /* v1.390.1: after the star patterns board, a planisphere for her wall:
     a round star map on a disc, with a cover on top whose oval window
     shows part of the sky. The star disc turns once round each garden day,
     as the stars seem to wheel round the North Star; the Plough and
     Cassiopeia, near the pole, always stay in the window, but Orion, out
     near the edge, comes and goes (Wikipedia, Planisphere: a star chart in
     the form of two adjustable disks that rotate on a common pivot; when
     the local time on the overlay lines up with the date on the star disc,
     the window shows the part of the sky that can be seen; stars below the
     horizon are masked; each is designed for a particular latitude; the
     first star chart to have the name planisphere was made in 1624 by
     Jacob Bartsch). Everything is painted once at the garden's time
     (ITEM.planisphere); the disc and the cover are drawn again live, turned
     to the garden's time (A.planisphereLive), at the angle
     A.planisphereAngle gives; the sky shows only through the window. */
  var PLN = { cy: -21, disc: 19, coverR: 16.5, win: [0, 3, 15, 13], seed: 5,
    /* the patterns on the disc, each [angle from the top, distance from the pole, scale, stars, lines] */
    plough: [0, 5.6, 0.055], cas: [Math.PI, 5.6, 0.06], orion: [Math.PI * 0.62, 13.6, 0.07],
    sky: '#16204a', rim: '#efe6cc', tick: '#8a7a58', cover: '#3a4a8a', coverD: '#2a3870', gold: '#e8bf4a', star: '#fffbe8', nail: '#7a6a58' };
  A.PLANISPHERE = PLN;
  PLN.ploughStars = [[-72, -34], [-46, -26], [-20, -14], [6, -2], [10, 34], [58, 38], [60, -6]];
  PLN.casStars = [[-64, -18], [-32, 22], [0, -10], [32, 26], [64, -22]];
  PLN.orionStars = [[-30, -62], [32, -56], [-12, 4], [0, -2], [12, -8], [-26, 66], [36, 60]];
  /* how far the star disc has turned at the garden's minutes (0 to 1440): once round each garden day, anticlockwise */
  A.planisphereAngle = function (mins) { var m = +mins; if (!isFinite(m)) m = 600; m = ((m % 1440) + 1440) % 1440; return -m / 1440 * TAU; };
  /* where a star of the disc is, from the pivot, once the disc has turned by ang */
  A.planisphereStar = function (pat, i, ang) {
    var S = PLN, P = S[pat], st = S[pat + 'Stars'][i], a = P[0] + ang;
    var cx = Math.sin(a) * P[1], cy = -Math.cos(a) * P[1];
    /* each pattern turns with the disc too, so it keeps its place round the pole */
    var sx = st[0] * P[2], sy = st[1] * P[2], ca = Math.cos(a), sa = Math.sin(a);
    return [cx + sx * ca - sy * sa, cy + sx * sa + sy * ca];
  };
  /* whether a point (from the pivot) shows through the cover's window */
  A.planisphereInWindow = function (px, py) { var W = PLN.win, dx = (px - W[0]) / W[2], dy = (py - W[1]) / W[3]; return dx * dx + dy * dy <= 1; };
  function plnDisc(c, x, y, ang) {
    var S = PLN, cx = x, cy = y + S.cy, i;
    /* the disc: its rim with a tick for each month, and the sky inside */
    c.fillStyle = S.rim; circ(c, cx, cy, S.disc);
    nib(c, S.tick, 0.6);
    for (i = 0; i < 48; i++) { var a = ang + i * TAU / 48, r0 = S.disc - (i % 4 ? 1.2 : 2.2); sline(c, cx + Math.sin(a) * r0, cy - Math.cos(a) * r0, cx + Math.sin(a) * (S.disc - 0.3), cy - Math.cos(a) * (S.disc - 0.3)); }
    /* the cover, a round card, and the sky on the disc seen through its oval window */
    var W = S.win;
    c.fillStyle = S.cover; circ(c, cx, cy, S.coverR);
    c.save(); c.beginPath(); c.ellipse(cx + W[0], cy + W[1], W[2], W[3], 0, 0, TAU); c.clip();
    c.fillStyle = S.sky; circ(c, cx, cy, S.disc - 2.6);
    /* faint stars scattered over it, turning with it */
    var sd = S.seed; c.fillStyle = 'rgba(255,255,255,0.55)';
    for (i = 0; i < 40; i++) {
      sd = (sd * 16807) % 2147483647; var ra = sd / 2147483647 * TAU; sd = (sd * 16807) % 2147483647; var rd = Math.sqrt(sd / 2147483647) * (S.disc - 3.4);
      circ(c, cx + Math.sin(ra + ang) * rd, cy - Math.cos(ra + ang) * rd, 0.35);
    }
    /* the three patterns, joined up */
    ['plough', 'cas', 'orion'].forEach(function (pat) {
      var n = S[pat + 'Stars'].length, pts = [];
      for (var k = 0; k < n; k++) pts.push(A.planisphereStar(pat, k, ang));
      var L = pat === 'plough' ? [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] : pat === 'cas' ? [[0, 1], [1, 2], [2, 3], [3, 4]] : [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 1]];
      nib(c, 'rgba(170,200,255,0.6)', 0.35);
      L.forEach(function (l) { sline(c, cx + pts[l[0]][0], cy + pts[l[0]][1], cx + pts[l[1]][0], cy + pts[l[1]][1]); });
      c.fillStyle = S.star; pts.forEach(function (p) { circ(c, cx + p[0], cy + p[1], 0.6); });
    });
    /* the North Star, at the pivot */
    c.fillStyle = S.star; circ(c, cx, cy, 0.9);
    c.restore();
  }
  function plnCover(c, x, y) {
    var S = PLN, cx = x, cy = y + S.cy, W = S.win;
    /* the edges of the cover and of its window */
    nib(c, S.gold, 0.6); c.beginPath(); c.ellipse(cx + W[0], cy + W[1], W[2], W[3], 0, 0, TAU); c.stroke();
    nib(c, S.coverD, 0.6); c.beginPath(); c.arc(cx, cy, S.coverR, 0, TAU); c.stroke();
    /* the pointer at the bottom, to the rim's ticks, and the pivot pin */
    c.fillStyle = S.gold; pen(c, cx, cy + S.disc - 0.6); c.lineTo(cx - 1.3, cy + S.coverR - 0.4); c.lineTo(cx + 1.3, cy + S.coverR - 0.4); shut(c);
    c.fillStyle = S.gold; circ(c, cx, cy, 0.7);
  }
  ITEM.planisphere = function (c, x, y) {
    var S = PLN, mins = GG.Time && typeof GG.Time.minutes === 'number' ? GG.Time.minutes : 600;
    /* hung from a nail by a cord, with a soft shadow behind */
    c.fillStyle = 'rgba(0,0,0,0.12)'; circ(c, x + 1.5, y + S.cy + 1.5, S.disc);
    nib(c, '#8a7a64', 0.6); sline(c, x, y + S.cy - S.disc - 2.4, x - 9, y + S.cy - S.disc + 3.2); sline(c, x, y + S.cy - S.disc - 2.4, x + 9, y + S.cy - S.disc + 3.2);
    c.fillStyle = S.nail; circ(c, x, y + S.cy - S.disc - 2.4, 0.9);
    plnDisc(c, x, y, A.planisphereAngle(mins));
    plnCover(c, x, y);
  };
  A.planisphereLive = function (c, x, y, t) {
    var mins = GG.Time && typeof GG.Time.minutes === 'number' ? GG.Time.minutes : 600;
    plnDisc(c, x, y, A.planisphereAngle(mins));
    plnCover(c, x, y);
  };
  /* v1.391.1: after the snow crystals board, a snowflake photo frame for
     her wall: a dark frame that shows one snow crystal at a time on black,
     fading from one to the next every five seconds: a dendrite, a plate, a
     column and a capped column, as on the snow crystals board (Wikipedia, Wilson
     Bentley: Snowflake Bentley photographed his first snowflake on January
     15, 1885; he caught the flakes on black velvet, attached a bellows
     camera to a compound microscope, and captured more than 5,000 images of
     crystals).
     The frame is painted once (ITEM.snowframe); the crystals are drawn
     live (A.snowFrameLive), each as bright as A.snowFrameAt says. */
  var SNF = { show: 5, fade: 1, cy: -19, half: 15, inner: 12.5,
    kinds: ['dendrite', 'plate', 'column', 'capped'],
    wood: '#5a3e2a', woodL: '#7a5a3e', velvet: '#121418', ice: '#eef6ff', iceD: '#a8c8e8', nail: '#7a6a58' };
  A.SNOW_FRAME = SNF;
  /* at time t: how bright each crystal shows, 0 to 1, in the order of SNF.kinds; one at a time, fading over a second into the next */
  A.snowFrameAt = function (t) {
    var S = SNF, n = S.kinds.length, R = n * S.show, tt = +t || 0, u = ((tt % R) + R) % R, k = Math.floor(u / S.show), f = u - k * S.show, out = [];
    for (var i = 0; i < n; i++) out.push(0);
    if (f < S.show - S.fade) out[k] = 1;
    else { var m = (f - (S.show - S.fade)) / S.fade, e = m * m * (3 - 2 * m); out[k] = 1 - e; out[(k + 1) % n] = e; }
    return out;
  };
  function snfHex(c, x, y, r, a, fill) { c.beginPath(); for (var i = 0; i < 6; i++) { var t = a + i * TAU / 6; c.lineTo(x + Math.cos(t) * r, y + Math.sin(t) * r); } c.closePath(); c.fillStyle = fill; c.fill(); }
  function snfCrystal(c, kind, x, y) {
    var S = SNF, i, t;
    c.lineCap = 'round';
    if (kind === 'plate') {
      snfHex(c, x, y, 9, 0, S.ice); nib(c, S.iceD, 0.6); c.beginPath(); for (i = 0; i < 6; i++) { t = i * TAU / 6; c.lineTo(x + Math.cos(t) * 5, y + Math.sin(t) * 5); } c.closePath(); c.stroke();
    } else if (kind === 'column' || kind === 'capped') {
      var L = kind === 'column' ? 18 : 11, w = kind === 'column' ? 5.4 : 4.2;
      c.save(); c.translate(x, y); c.rotate(-0.5);
      c.fillStyle = S.ice; pen(c, -L / 2, -w / 2); c.lineTo(L / 2, -w / 2); c.lineTo(L / 2 + 1.2, 0); c.lineTo(L / 2, w / 2); c.lineTo(-L / 2, w / 2); c.lineTo(-L / 2 - 1.2, 0); shut(c);
      nib(c, S.iceD, 0.5); sline(c, -L / 2, -w / 6, L / 2, -w / 6); sline(c, -L / 2, w / 6, L / 2, w / 6);
      if (kind === 'capped') { c.fillStyle = S.ice; c.fillRect(-L / 2 - 2.2, -7.5, 1.8, 15); c.fillRect(L / 2 + 0.4, -7.5, 1.8, 15); }
      c.restore();
    } else {
      var arm = 10.5;
      snfHex(c, x, y, 1.8, 0, S.ice);
      for (i = 0; i < 6; i++) {
        t = i * TAU / 6; var ux = Math.cos(t), uy = Math.sin(t);
        nib(c, S.ice, 0.9); sline(c, x, y, x + ux * arm, y + uy * arm);
        for (var k = 1; k <= 3; k++) { var d = arm * (0.3 + k * 0.18), bl = arm * (0.3 - k * 0.06); [-1, 1].forEach(function (s) { var bt = t + s * Math.PI / 3; nib(c, S.ice, 0.6); sline(c, x + ux * d, y + uy * d, x + ux * d + Math.cos(bt) * bl, y + uy * d + Math.sin(bt) * bl); }); }
      }
    }
  }
  ITEM.snowframe = function (c, x, y) {
    var S = SNF, cy = y + S.cy, h = S.half;
    rect(c, 'rgba(0,0,0,0.12)', x - h + 2, cy - h + 2, 2 * h, 2 * h);
    nib(c, '#8a7a64', 0.6); sline(c, x, cy - h - 4, x - 8, cy - h + 0.5); sline(c, x, cy - h - 4, x + 8, cy - h + 0.5);
    c.fillStyle = S.nail; circ(c, x, cy - h - 4, 0.9);
    rect(c, S.wood, x - h, cy - h, 2 * h, 2 * h);
    rect(c, S.woodL, x - h, cy - h, 2 * h, 1.2);
    rect(c, S.velvet, x - S.inner, cy - S.inner, 2 * S.inner, 2 * S.inner);
    /* the first crystal, for a still picture */
    snfCrystal(c, S.kinds[0], x, cy);
  };
  A.snowFrameLive = function (c, x, y, t) {
    var S = SNF, cy = y + S.cy, a = A.snowFrameAt(t);
    rect(c, S.velvet, x - S.inner, cy - S.inner, 2 * S.inner, 2 * S.inner);
    c.save(); c.beginPath(); c.rect(x - S.inner, cy - S.inner, 2 * S.inner, 2 * S.inner); c.clip();
    for (var i = 0; i < a.length; i++) if (a[i] > 0.001) { c.globalAlpha = a[i]; snfCrystal(c, S.kinds[i], x, cy); }
    c.globalAlpha = 1; c.restore();
  };
  /* v1.392.1: after the fibres board, a little weaving loom for her wall:
     a wooden frame with nine warp threads held tight between two bars, on
     which a striped cloth is woven, row by row. For each row the heddle bar
     lifts every other warp thread to open the shed, a little shuttle carries
     the weft across, one way and then the other, and the beater pushes the
     new row down against the cloth; after twelve rows the cloth rests, then
     fades away and weaving starts again (Wikipedia, Loom: a loom holds the
     warp threads under tension so the weft threads can be woven between
     them; its three motions are shedding, picking and battening; the shed is
     the space between the raised and unraised warp threads, through which
     the shuttle carries the weft; the newest weft thread is beaten against
     the fell; lifting all the odd threads and all the even threads
     alternately makes a tabby weave; the earliest evidence of a horizontal
     loom is on a pottery dish from ancient Egypt, from 4400 BC). The frame
     is painted once (ITEM.loom); the cloth, shuttle, heddle and beater are
     drawn live (A.loomLive), as A.loomAt says. */
  var LOOM = { rows: 12, row: 2.5, shed: 0.3, pick: 1.4, beat: 0.8, rest: 2, fade: 1, warps: 9,
    top: -42, bot: -5, half: 17, gap: 3, rowH: 2.3, first: -8.5, heddleY: -37.5,
    wood: '#9a6a3e', woodD: '#6e4a2a', woodL: '#b8855a', warp: '#f4efe2', back: '#e8dcc4',
    stripes: ['#e86a9a', '#f4c24a', '#5aa0e0', '#7ac46a'], shuttle: '#8a5a34', nail: '#7a6a58' };
  A.LOOM = LOOM;
  /* the round: twelve rows, each opening the shed, carrying the weft across and beating it down; then a rest and a fade */
  A.loomRound = function () { return LOOM.rows * LOOM.row + LOOM.rest + LOOM.fade; };
  /* at time t: rows woven, the row being woven, how far the shuttle is across (0 at its start side, 1 at its end side),
     which side it starts from, which warps are lifted, how far down the beater is (0 up, 1 on the cloth), and how faded */
  A.loomAt = function (t) {
    var L = LOOM, R = A.loomRound(), tt = +t || 0, u = ((tt % R) + R) % R, weave = L.rows * L.row;
    var o = { done: 0, row: -1, across: 0, from: -1, lifted: 0, beater: 0, shed: 0, fade: 0 };
    if (u >= weave) { o.done = L.rows; o.fade = u < weave + L.rest ? 0 : (u - weave - L.rest) / L.fade; o.fade = o.fade * o.fade * (3 - 2 * o.fade); return o; }
    var r = Math.floor(u / L.row), f = u - r * L.row, ease = function (m) { m = Math.max(0, Math.min(1, m)); return m * m * (3 - 2 * m); };
    o.done = r; o.row = r; o.from = r % 2 ? 1 : -1; o.lifted = r % 2;
    o.shed = f < L.shed ? ease(f / L.shed) : (f < L.shed + L.pick ? 1 : 1 - ease((f - L.shed - L.pick) / 0.3));
    o.across = f < L.shed ? 0 : ease((f - L.shed) / L.pick);
    var b = f - L.shed - L.pick; o.beater = b <= 0 ? 0 : (b < L.beat / 2 ? ease(b / (L.beat / 2)) : 1 - ease((b - L.beat / 2) / (L.beat / 2)));
    if (b > 0 && b >= L.beat / 2) o.done = r + 1;
    return o;
  };
  /* in row r, does the weft pass over warp w? Over and under, alternating in each row: a tabby weave */
  A.loomOver = function (r, w) { return (r + w) % 2 === 0; };
  function loomWarpX(w) { return (w - (LOOM.warps - 1) / 2) * LOOM.gap; }
  function loomRowY(r) { return LOOM.first - r * LOOM.rowH; }
  function loomRow(c, x, y, r, upto) {
    var L = LOOM, col = L.stripes[Math.floor(r / 3) % L.stripes.length], x0 = x + loomWarpX(0) - 1.6, x1 = x + loomWarpX(L.warps - 1) + 1.6, yy = y + loomRowY(r);
    var lim = upto === undefined ? x1 : upto;
    if (lim <= x0) return;
    c.fillStyle = col; c.fillRect(x0, yy - L.rowH / 2, Math.min(x1, lim) - x0, L.rowH - 0.3);
    c.fillStyle = 'rgba(0,0,0,0.16)';
    for (var w = 0; w < L.warps; w++) { var wx = x + loomWarpX(w); if (wx > lim) break; if (!A.loomOver(r, w)) c.fillRect(wx - 0.55, yy - L.rowH / 2, 1.1, L.rowH - 0.3); }
  }
  ITEM.loom = function (c, x, y) {
    var L = LOOM, h = L.half;
    rect(c, 'rgba(0,0,0,0.12)', x - h + 2, y + L.top + 2, 2 * h, L.bot - L.top + 2);
    nib(c, '#8a7a64', 0.6); sline(c, x, y + L.top - 5, x - 10, y + L.top - 1); sline(c, x, y + L.top - 5, x + 10, y + L.top - 1);
    c.fillStyle = L.nail; circ(c, x, y + L.top - 5, 0.9);
    rect(c, L.back, x - h + 2, y + L.top + 2, 2 * h - 4, L.bot - L.top - 2);
    rect(c, L.woodD, x - h, y + L.top, 2.5, L.bot - L.top + 2); rect(c, L.woodD, x + h - 2.5, y + L.top, 2.5, L.bot - L.top + 2);
    rect(c, L.wood, x - h, y + L.top - 1, 2 * h, 3); rect(c, L.woodL, x - h, y + L.top - 1, 2 * h, 0.8);
    rect(c, L.wood, x - h, y + L.bot - 1, 2 * h, 3); rect(c, L.woodL, x - h, y + L.bot - 1, 2 * h, 0.8);
    /* the warp threads, wound round both bars */
    nib(c, L.warp, 0.75); for (var w = 0; w < L.warps; w++) sline(c, x + loomWarpX(w), y + L.top - 1, x + loomWarpX(w), y + L.bot + 2);
  };
  A.loomLive = function (c, x, y, t) {
    var L = LOOM, s = A.loomAt(t), w, h = L.half;
    /* the space inside the frame, painted again each frame */
    rect(c, L.back, x - h + 2.5, y + L.top + 2, 2 * h - 5, L.bot - L.top - 3);
    /* the woven rows, and the one being woven up to the shuttle */
    c.globalAlpha = 1 - s.fade;
    for (var r = 0; r < Math.min(s.done, L.rows); r++) if (r !== s.row) loomRow(c, x, y, r);
    if (s.row >= 0) {
      var x0 = x + loomWarpX(0) - 1.6, x1 = x + loomWarpX(L.warps - 1) + 1.6, sx = s.from < 0 ? x0 + (x1 - x0) * s.across : x1 - (x1 - x0) * s.across;
      if (s.from < 0) loomRow(c, x, y, s.row, sx);
      else if (s.across > 0) { c.save(); c.beginPath(); c.rect(sx, y + L.top, x1 - sx + 1, L.bot - L.top); c.clip(); loomRow(c, x, y, s.row); c.restore(); }
    }
    c.globalAlpha = 1;
    /* the warp threads, every other one a little forward while the shed is open */
    for (w = 0; w < L.warps; w++) {
      var lift = (w % 2 === s.lifted) ? s.shed : 0;
      nib(c, L.warp, 0.75); sline(c, x + loomWarpX(w), y + L.top + 2.4, x + loomWarpX(w), y + L.bot - 1.4);
      if (lift > 0.01) { nib(c, 'rgba(90,60,30,0.22)', 0.5); sline(c, x + loomWarpX(w) + 0.5 * lift, y + L.heddleY + 1, x + loomWarpX(w) + 0.5 * lift, y + L.bot - 1.5); }
    }
    /* the woven rows sit over the warp threads where the weft passes over */
    c.globalAlpha = 1 - s.fade;
    for (r = 0; r < Math.min(s.done, L.rows); r++) if (r !== s.row) for (w = 0; w < L.warps; w++) if (A.loomOver(r, w)) { c.fillStyle = L.stripes[Math.floor(r / 3) % L.stripes.length]; c.fillRect(x + loomWarpX(w) - 0.6, y + loomRowY(r) - L.rowH / 2, 1.2, L.rowH - 0.3); }
    c.globalAlpha = 1;
    /* the heddle bar, lifted a little while the shed is open */
    var hy = y + L.heddleY - 1.2 * s.shed;
    rect(c, L.woodD, x - h + 2.5, hy - 0.8, 2 * h - 5, 1.6);
    /* the beater, coming down to push the new row against the cloth */
    if (s.row >= 0) {
      var restY = y + L.heddleY + 3, toY = y + loomRowY(s.row) - L.rowH / 2 - 0.6, by = restY + (toY - restY) * s.beater;
      rect(c, L.woodL, x - h + 2.5, by - 0.9, 2 * h - 5, 1.8);
      /* the shuttle, carrying the weft across the open shed */
      if (s.across > 0 && s.across < 1) {
        var x0b = x + loomWarpX(0) - 1.6, x1b = x + loomWarpX(L.warps - 1) + 1.6, shx = Math.max(x0b + 2.6, Math.min(x1b - 2.6, s.from < 0 ? x0b + (x1b - x0b) * s.across : x1b - (x1b - x0b) * s.across)), shy = y + loomRowY(s.row);
        c.fillStyle = L.shuttle; c.beginPath(); c.moveTo(shx - 3.2, shy); c.quadraticCurveTo(shx, shy - 1.6, shx + 3.2, shy); c.quadraticCurveTo(shx, shy + 1.6, shx - 3.2, shy); c.fill();
        c.fillStyle = L.stripes[Math.floor(s.row / 3) % L.stripes.length]; circ(c, shx, shy, 0.7);
      }
    }
  };
  /* v1.393.1: after the looking tools board, a pinhole camera box for her
     cottage: a little wooden box on short legs with a tiny hole in its far
     side and a frosted screen on its near side, on which the garden outside
     shows upside down: grass along the top, a tree hanging down and the sky
     at the bottom, its clouds drifting by. The sky follows the garden's
     clock, blue by day, peach at dawn and dusk and dark blue with stars and
     the moon at night (Wikipedia, Pinhole camera: a light-proof box with a
     small hole in one side; light from a scene passes through it and makes
     an inverted image on the opposite side; Camera obscura: the image is
     upside down; if it is caught on a transparent screen it can be viewed
     from the back; it shows the colours as they are; portable models in
     boxes became available in the 18th century). The box is painted once
     (ITEM.pinbox), its screen too at the garden's time; the screen is drawn
     again live (A.pinboxLive), as A.pinboxSky, A.pinboxDark and
     A.pinboxCloud say. */
  var PBX = { half: 18, top: -31, bot: -7, leg: 6, scr: [-13, -27, 26, 17], drift: 24,
    wood: '#a8784a', woodD: '#7a5432', woodL: '#c8986a', frame: '#5a3c24',
    day: '#8ac8f0', twi: '#f0b888', pale: '#cfe2f2', night: '#1e2a50', grass: '#6ab04a', grassN: '#2a4a36', trunk: '#7a5a3a', leaf: '#4a9a3a', leafN: '#2a5a34',
    keys: [[0, 'night'], [300, 'night'], [360, 'twi'], [390, 'pale'], [420, 'day'], [1080, 'day'], [1110, 'pale'], [1140, 'twi'], [1200, 'night'], [1440, 'night']] };
  A.PINBOX = PBX;
  function pbxHex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function pbxMix(a, b, f) { var p = pbxHex(a), q = pbxHex(b), r = []; for (var i = 0; i < 3; i++) r.push(Math.round(p[i] + (q[i] - p[i]) * f)); return 'rgb(' + r.join(',') + ')'; }
  /* the sky's colour at a garden time, in minutes after midnight: dark blue at night, peach at dawn and dusk, blue by day */
  A.pinboxSky = function (mins) {
    var m = ((+mins || 0) % 1440 + 1440) % 1440, K = PBX.keys;
    for (var i = 1; i < K.length; i++) if (m <= K[i][0]) { var f = (m - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return pbxMix(PBX[K[i - 1][1]], PBX[K[i][1]], f); }
    return pbxMix(PBX.night, PBX.night, 0);
  };
  /* how dark it is, 0 by day to 1 at night, changing smoothly at dawn and dusk */
  A.pinboxDark = function (mins) {
    var m = ((+mins || 0) % 1440 + 1440) % 1440;
    if (m < 300 || m > 1200) return 1;
    if (m >= 420 && m <= 1080) return 0;
    return m < 420 ? 1 - (m - 300) / 120 : (m - 1080) / 120;
  };
  /* where the cloud is across the screen, from 0 (just off the left) to 1 (just off the right), drifting steadily and round again */
  A.pinboxCloud = function (t) { var u = (+t || 0) / PBX.drift; return ((u % 1) + 1) % 1; };
  /* the garden as it is outside, in a box w by h with its top at 0: sky, sun or moon, a cloud, grass and a tree */
  function pbxScene(c, w, h, mins, t) {
    var S = PBX, dk = A.pinboxDark(mins), i;
    c.fillStyle = A.pinboxSky(mins); c.fillRect(0, 0, w, h);
    if (dk > 0.5) { c.fillStyle = 'rgba(255,255,240,' + (dk - 0.5) * 1.8 + ')'; [[0.12, 0.18], [0.4, 0.1], [0.55, 0.3], [0.85, 0.16], [0.3, 0.4]].forEach(function (p) { c.fillRect(p[0] * w, p[1] * h, 0.7, 0.7); }); c.fillStyle = '#f4f0d8'; circ(c, w * 0.22, h * 0.24, 1.8); }
    else { c.fillStyle = '#ffe070'; circ(c, w * 0.22, h * 0.24, 2.2); }
    var cu = A.pinboxCloud(t), cx = -0.25 * w + cu * 1.5 * w;
    c.fillStyle = dk > 0.5 ? 'rgba(200,210,230,0.35)' : 'rgba(255,255,255,0.92)'; circ(c, cx, h * 0.3, 1.9); circ(c, cx + 2.2, h * 0.27, 2.3); circ(c, cx + 4.4, h * 0.31, 1.7);
    c.fillStyle = pbxMix(S.grass, S.grassN, dk); c.fillRect(0, h * 0.72, w, h * 0.28);
    c.fillStyle = S.trunk; c.fillRect(w * 0.72 - 0.6, h * 0.48, 1.2, h * 0.26);
    c.fillStyle = pbxMix(S.leaf, S.leafN, dk); circ(c, w * 0.72, h * 0.42, 3); circ(c, w * 0.72 - 2.2, h * 0.5, 2.1); circ(c, w * 0.72 + 2.2, h * 0.5, 2.1);
  }
  /* the screen: the scene turned upside down, seen from behind the frosted screen */
  function pbxScreen(c, x, y, mins, t) {
    var S = PBX, R = S.scr;
    c.save(); c.beginPath(); c.rect(x + R[0], y + R[1], R[2], R[3]); c.clip();
    c.translate(x + R[0], y + R[1] + R[3]); c.scale(1, -1);
    pbxScene(c, R[2], R[3], mins, t);
    c.restore();
    c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(x + R[0], y + R[1], R[2], R[3]);
  }
  ITEM.pinbox = function (c, x, y) {
    var S = PBX, h = S.half, mins = GG.Time && typeof GG.Time.minutes === 'number' ? GG.Time.minutes : 600;
    shadow(c, x, y + 1, h + 4, 4);
    rect(c, S.woodD, x - h + 2, y - S.leg - 1, 2.5, S.leg + 1); rect(c, S.woodD, x + h - 4.5, y - S.leg - 1, 2.5, S.leg + 1);
    c.fillStyle = S.woodL; c.beginPath(); c.moveTo(x - h, y + S.top); c.lineTo(x - h + 5, y + S.top - 4); c.lineTo(x + h + 5, y + S.top - 4); c.lineTo(x + h, y + S.top); c.fill();
    c.fillStyle = S.woodD; c.beginPath(); c.moveTo(x + h, y + S.top); c.lineTo(x + h + 5, y + S.top - 4); c.lineTo(x + h + 5, y + S.bot - 4); c.lineTo(x + h, y + S.bot); c.fill();
    rect(c, S.wood, x - h, y + S.top, 2 * h, S.bot - S.top);
    rect(c, S.frame, x + S.scr[0] - 1.2, y + S.scr[1] - 1.2, S.scr[2] + 2.4, S.scr[3] + 2.4);
    pbxScreen(c, x, y, mins, 0);
  };
  A.pinboxLive = function (c, x, y, t) {
    var mins = GG.Time && typeof GG.Time.minutes === 'number' ? GG.Time.minutes : 600;
    pbxScreen(c, x, y, mins, t);
  };
  /* v1.394.1: after the springs board, a walking spring toy for her
     cottage: a soft, rainbow coil spring on a little set of wooden steps,
     which walks down them by itself, end over end, one step at a time: its
     top end swings over and lands on the step below, then the rest follows
     over, until it stands on the next step; at the bottom it rests, fades
     away and stands again at the top (Wikipedia, Slinky: a helical spring
     toy; demonstrated at Gimbels department store in Philadelphia on 27
     November 1945, when the first 400 sold within 90 minutes; the whole
     spring descends end over end, as if walking down one step at a time).
     The steps are painted once (ITEM.walkspring); the spring is drawn live
     (A.walkSpringLive), from where it is at each moment (A.walkSpringAt). */
  var WSP = { steps: [[-22, -11, -24], [-11, 0, -17], [0, 11, -10], [11, 22, -3]], dx: 4, dy: 3, rings: 14, gap: 0.85, r: 5,
    walk: 1.6, rest: 0.5, end: 1.2, fade: 0.8, bulge: 0.9,
    wood: '#c8986a', woodD: '#9a6e44', woodL: '#e2b886',
    cols: ['#e8566a', '#f4a04a', '#f4d04a', '#7ac45a', '#4aa0e0', '#8a6ad8'] };
  A.WALKSPRING = WSP;
  /* how long one round takes: three walks with a rest before each, a rest at the bottom, a fade away and a fade back in at the top */
  A.walkSpringRound = function () { var S = WSP, n = S.steps.length - 1; return n * (S.walk + S.rest) + S.end + 2 * S.fade; };
  /* where the spring is at time t: the step it is on or walking from, how far through that walk (0 to 1, 0 while resting) and how strongly it shows (1, or less while fading) */
  A.walkSpringAt = function (t) {
    var S = WSP, n = S.steps.length - 1, R = A.walkSpringRound(), w = (+t || 0) % R;
    if (!isFinite(w)) w = 0;
    if (w < 0) w += R;
    for (var k = 0; k < n; k++) {
      if (w < S.rest) return { step: k, u: 0, alpha: 1 };
      w -= S.rest;
      if (w < S.walk) return { step: k, u: w / S.walk, alpha: 1 };
      w -= S.walk;
    }
    if (w < S.end) return { step: n, u: 0, alpha: 1 };
    w -= S.end;
    if (w < S.fade) return { step: n, u: 0, alpha: 1 - w / S.fade };
    w -= S.fade;
    return { step: 0, u: 0, alpha: Math.min(1, w / S.fade) };
  };
  /* where the spring stands on step k: the middle of its tread */
  function wspBase(x, y, k) { var s = WSP.steps[k]; return [x + (s[0] + s[1]) / 2 + WSP.dx / 2, y + s[2] - WSP.dy / 2]; }
  function wspEase(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
  /* the spring's two ends at a moment: [back end, front end]; standing, the front end is straight above the back end */
  A.walkSpringEnds = function (x, y, t) {
    var S = WSP, W = A.walkSpringAt(t), H = S.rings * S.gap, b0 = wspBase(x, y, W.step);
    if (W.u <= 0 || W.step >= S.steps.length - 1) return [b0, [b0[0], b0[1] - H]];
    var b1 = wspBase(x, y, W.step + 1), dx = b1[0] - b0[0], dy = b1[1] - b0[1], D = Math.hypot(dx, dy), a1 = Math.atan2(dy, dx), v, a, rad;
    if (W.u < 0.5) {
      /* the top end swings over, round the end that stays, and lands on the step below */
      v = wspEase(W.u / 0.5); a = -Math.PI / 2 + (a1 + Math.PI / 2) * v; rad = H + (D - H) * v;
      return [b0, [b0[0] + Math.cos(a) * rad, b0[1] + Math.sin(a) * rad]];
    }
    /* then the other end follows over, round the end on the step below, until the spring stands up again */
    v = wspEase((W.u - 0.5) / 0.5); var aS = Math.atan2(-dy, -dx); a = aS + (-Math.PI / 2 - aS) * v; rad = D + (H - D) * v;
    return [[b1[0] + Math.cos(a) * rad, b1[1] + Math.sin(a) * rad], b1];
  };
  /* the rings along the spring, from its back end to its front end: centre, the way the spring runs there, and colour */
  A.walkSpringRings = function (x, y, t) {
    var S = WSP, W = A.walkSpringAt(t), E = A.walkSpringEnds(x, y, t), p0 = E[0], p1 = E[1], out = [];
    var cx = (p0[0] + p1[0]) / 2, cy = (p0[1] + p1[1]) / 2 - S.bulge * Math.abs(p1[0] - p0[0]);
    var flip = W.step % 2;
    for (var i = 0; i < S.rings; i++) {
      var f = S.rings > 1 ? i / (S.rings - 1) : 0, g = 1 - f;
      var px = g * g * p0[0] + 2 * g * f * cx + f * f * p1[0], py = g * g * p0[1] + 2 * g * f * cy + f * f * p1[1];
      var tx = 2 * g * (cx - p0[0]) + 2 * f * (p1[0] - cx), ty = 2 * g * (cy - p0[1]) + 2 * f * (p1[1] - cy);
      if (Math.abs(tx) + Math.abs(ty) < 1e-6) { tx = 0; ty = -1; }
      var ci = flip ? S.rings - 1 - i : i;
      out.push({ x: px, y: py, a: Math.atan2(ty, tx), col: S.cols[Math.floor(ci * S.cols.length / S.rings)] });
    }
    return out;
  };
  ITEM.walkspring = function (c, x, y) {
    var S = WSP, d = S.dx, e = S.dy;
    shadow(c, x + 2, y + 0.5, 26, 3.5);
    for (var k = 0; k < S.steps.length; k++) {
      var s = S.steps[k], x0 = x + s[0], x1 = x + s[1], top = y + s[2];
      /* the step's front, its tread, and its side, facing the step below */
      rect(c, S.wood, x0, top, x1 - x0, y - top);
      c.fillStyle = S.woodL; c.beginPath(); c.moveTo(x0, top); c.lineTo(x1, top); c.lineTo(x1 + d, top - e); c.lineTo(x0 + d, top - e); c.closePath(); c.fill();
      c.fillStyle = S.woodD; c.beginPath(); c.moveTo(x1, top); c.lineTo(x1 + d, top - e); c.lineTo(x1 + d, y - e); c.lineTo(x1, y); c.closePath(); c.fill();
      nib(c, S.woodD, 0.5); sline(c, x0 + 1, top + 2.2, x1 - 1, top + 2.2);
    }
  };
  A.walkSpringLive = function (c, x, y, t) {
    var S = WSP, W = A.walkSpringAt(t), R = A.walkSpringRings(x, y, t);
    c.save(); c.globalAlpha *= W.alpha; c.lineCap = 'round';
    R.forEach(function (q) {
      c.strokeStyle = 'rgba(40,40,60,0.35)'; c.lineWidth = 1.9;
      c.beginPath(); c.ellipse(q.x, q.y, S.r, S.r * 0.32, q.a + Math.PI / 2, 0, TAU); c.stroke();
      c.strokeStyle = q.col; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(q.x, q.y, S.r, S.r * 0.32, q.a + Math.PI / 2, 0, TAU); c.stroke();
    });
    c.restore();
  };

  /* v1.395.1: after the spiny animals board, a wind-up hedgehog toy for her
     cottage, on a little green mat: its key turns as it walks across the
     mat; then it rolls into a tight spiny ball and rolls back across,
     uncurls, and its key is wound up again, ready to go (Wikipedia,
     Hedgehog: hedgehogs roll into a tight spiny ball, tucking in the furry
     face, feet and belly; Wind-up toy: a toy powered by a clockwork motor,
     with a spring drive; European toy makers made the first wind-up tin
     toys in the late 1880s). The mat is painted once (ITEM.windhog); the
     hedgehog is drawn live (A.windHogLive), from where it is at each moment
     (A.windHogAt). */
  var WHG = { walk: 3, curl: 0.6, roll: 2, uncurl: 0.6, wind: 1.4, left: -14, right: 14, s: 20,
    mat: '#5aa04a', matD: '#3e7a34', matL: '#78bc64', body: '#8a6a4a', spine: '#4e3a28', tip: '#ece0c8', face: '#e6cfa4', key: '#d8a838', keyD: '#a87a20' };
  A.WINDHOG = WHG;
  A.windHogRound = function () { var S = WHG; return S.walk + S.curl + S.roll + S.uncurl + S.wind; };
  /* where the hedgehog is at time t: x (from the mat's middle), ball (0 walking, 1 rolled up), roll (how far round it has rolled, in turns),
     key (how far round its key has turned, in turns: forward as it walks, back as it is wound), step (its legs, 0 to 1), part (which part of the round) */
  A.windHogAt = function (t) {
    var S = WHG, R = A.windHogRound(), w = (+t || 0) % R, r;
    if (!isFinite(w)) w = 0;
    if (w < 0) w += R;
    var run = S.right - S.left, rad = S.s * 0.24;
    if (w < S.walk) { var u = w / S.walk; return { x: S.left + run * u, ball: 0, roll: 0, key: u * 3, step: (w * 2.5) % 1, part: 'walk' }; }
    w -= S.walk;
    if (w < S.curl) { var c1 = w / S.curl; return { x: S.right, ball: c1 * c1 * (3 - 2 * c1), roll: 0, key: 3, step: 0, part: 'curl' }; }
    w -= S.curl;
    if (w < S.roll) { var v = w / S.roll, e = v * v * (3 - 2 * v), d = run * e; return { x: S.right - d, ball: 1, roll: -d / (2 * Math.PI * rad), key: 3, step: 0, part: 'roll' }; }
    w -= S.roll;
    var full = -run / (2 * Math.PI * rad);
    if (w < S.uncurl) { var c2 = w / S.uncurl; return { x: S.left, ball: 1 - c2 * c2 * (3 - 2 * c2), roll: full, key: 3, step: 0, part: 'uncurl' }; }
    w -= S.uncurl;
    var k = w / S.wind;
    return { x: S.left, ball: 0, roll: 0, key: 3 * (1 - k), step: 0, part: 'wind' };
  };
  ITEM.windhog = function (c, x, y) {
    var S = WHG;
    shadow(c, x, y + 0.5, 28, 3);
    c.fillStyle = S.matD; rr(c, x - 27, y - 5, 54, 5, 2);
    c.fillStyle = S.mat; rr(c, x - 27, y - 7, 54, 4.5, 2);
    nib(c, S.matL, 0.5); sline(c, x - 24, y - 6.3, x + 24, y - 6.3);
  };
  A.windHogLive = function (c, x, y, t) {
    var S = WHG, W = A.windHogAt(t), s = S.s, hx = x + W.x, fy = y - 6;
    c.save(); c.lineCap = 'round';
    /* walking (or uncurled): legs, face, body, spines and its key */
    if (W.ball < 1) {
      c.save(); c.globalAlpha *= 1 - W.ball;
      var lift = W.part === 'walk' ? Math.abs(Math.sin(W.step * Math.PI * 2)) * 0.8 : 0;
      c.fillStyle = '#4a3a2a'; ell(c, hx - s * 0.2, fy - s * 0.04 - (W.step < 0.5 ? lift : 0), s * 0.06, s * 0.05); ell(c, hx + s * 0.18, fy - s * 0.04 - (W.step >= 0.5 ? lift : 0), s * 0.06, s * 0.05);
      c.fillStyle = S.face; ell(c, hx + s * 0.32, fy - s * 0.16, s * 0.18, s * 0.12, 0.15);
      c.beginPath(); c.moveTo(hx + s * 0.42, fy - s * 0.21); c.lineTo(hx + s * 0.6, fy - s * 0.13); c.lineTo(hx + s * 0.42, fy - s * 0.08); c.fill();
      c.fillStyle = '#1e1a18'; circ(c, hx + s * 0.6, fy - s * 0.13, s * 0.035); circ(c, hx + s * 0.38, fy - s * 0.19, s * 0.03);
      c.fillStyle = S.body; ell(c, hx - s * 0.06, fy - s * 0.2, s * 0.38, s * 0.19);
      for (var i = 0; i < 16; i++) {
        var a = -Math.PI * 0.97 + Math.PI * 0.82 * i / 15, bx = hx - s * 0.06 + Math.cos(a) * s * 0.36, by = fy - s * 0.2 + Math.sin(a) * s * 0.19, b = a - 0.5;
        nib(c, S.spine, 0.9); sline(c, bx, by, bx + Math.cos(b) * s * 0.1, by + Math.sin(b) * s * 0.1);
        nib(c, S.tip, 0.7); sline(c, bx + Math.cos(b) * s * 0.1, by + Math.sin(b) * s * 0.1, bx + Math.cos(b) * s * 0.16, by + Math.sin(b) * s * 0.16);
      }
      /* the brass key on its back, turning: seen from the side, its bow looks wider and narrower as it goes round */
      var kx = hx - s * 0.12, ky = fy - s * 0.43, kw = Math.abs(Math.cos(W.key * Math.PI * 2)) * s * 0.16 + s * 0.02;
      nib(c, S.keyD, 1); sline(c, kx, fy - s * 0.36, kx, ky);
      c.fillStyle = S.key; ell(c, kx, ky - s * 0.07, kw, s * 0.07);
      c.fillStyle = S.keyD; ell(c, kx, ky - s * 0.07, kw * 0.35, s * 0.025);
      c.restore();
    }
    /* rolled up: a spiny ball, rolling */
    if (W.ball > 0) {
      c.save(); c.globalAlpha *= W.ball;
      var r = s * 0.24, cy = fy - r - s * 0.12, ang = W.roll * Math.PI * 2;
      c.fillStyle = S.body; circ(c, hx, cy, r);
      for (var j = 0; j < 20; j++) {
        var q = ang + j * Math.PI * 2 / 20, ex = hx + Math.cos(q) * r, ey = cy + Math.sin(q) * r, d2 = q - 0.4;
        nib(c, S.spine, 0.9); sline(c, ex, ey, ex + Math.cos(d2) * s * 0.09, ey + Math.sin(d2) * s * 0.09);
        nib(c, S.tip, 0.7); sline(c, ex + Math.cos(d2) * s * 0.09, ey + Math.sin(d2) * s * 0.09, ex + Math.cos(d2) * s * 0.14, ey + Math.sin(d2) * s * 0.14);
      }
      c.fillStyle = S.face; ell(c, hx + Math.cos(ang + 0.9) * r * 0.35, cy + Math.sin(ang + 0.9) * r * 0.35, r * 0.4, r * 0.3, ang);
      c.restore();
    }
    c.restore();
  };

  /* v1.396.1: after the horse family board, a toy carousel for her
     cottage: four horses on poles go round under a striped canopy, rising
     and falling as they go, as if galloping (Wikipedia, Carousel: an
     amusement ride with a rotating circular platform and seats, usually
     horses on posts that move up and down to imitate galloping; called a
     merry-go-round, and a galloper in British English; in the United
     Kingdom carousels usually turn clockwise; in 1880 Frederick Savage
     added gears and offset cranks so that the horses moved up and down).
     The platform is painted once (ITEM.carousel); the horses, their poles,
     the middle column and the canopy are drawn live (A.carouselLive),
     from where they are at each moment (A.carouselAt). */
  var CRS = { turn: 12, ups: 3, R: 17, dz: 4.5, lift: 4, base: 6, top: 38, peak: 50, s: 11,
    deck: '#c8925a', deckD: '#8a5a32', pole: '#e0b040', poleD: '#a87a20', red: '#d84a4a', cream: '#fff4e4',
    horse: '#f8f2e6', line: '#a89a84', mane: '#d8a838', saddles: ['#d84a6a', '#4a8ad8', '#4ab86a', '#8a5ac8'] };
  A.CAROUSEL = CRS;
  A.carouselRound = function () { return CRS.turn; };
  /* where things are at time t: ang (how far it has turned, clockwise seen from above, in turns),
     horses: for each, its angle round (phi, in radians from the back, clockwise), x (across), z (towards her, -1 to 1),
     lift (how far it has risen, 0 to 1) and face (1 facing right, -1 facing left, shrinking as it turns side on) */
  A.carouselAt = function (t) {
    var S = CRS, tt = +t || 0;
    if (!isFinite(tt)) tt = 0;
    var u = tt / S.turn, ang = u - Math.floor(u), hs = [];
    for (var i = 0; i < 4; i++) {
      var phi = (ang + i / 4) * Math.PI * 2, cs = Math.cos(phi), f = Math.abs(cs) < 0.2 ? (cs < 0 ? -0.2 : 0.2) : cs;
      hs.push({ phi: phi, x: S.R * Math.sin(phi), z: -cs, lift: 0.5 + 0.5 * Math.sin((u * S.ups + i / 4) * Math.PI * 2), face: f });
    }
    return { ang: ang, horses: hs };
  };
  ITEM.carousel = function (c, x, y) {
    var S = CRS;
    shadow(c, x, y + 0.5, 24, 4);
    c.fillStyle = S.deckD; ell(c, x, y - S.base + 2.5, S.R + 5, S.dz + 1.5);
    c.fillRect(x - S.R - 5, y - S.base - 0.5, (S.R + 5) * 2, 3);
    c.fillStyle = S.deck; ell(c, x, y - S.base - 0.5, S.R + 5, S.dz + 1.5);
    nib(c, '#e0b07a', 0.5); c.beginPath(); c.ellipse(x, y - S.base - 0.5, S.R + 3, S.dz + 0.6, 0, 0, Math.PI * 2); c.stroke();
  };
  /* a little carousel horse, its middle at (x,y) on its pole, s long; face scales it across (1 right, -1 left) */
  function carouselHorse(c, x, y, s, face, saddle) {
    var S = CRS;
    c.save(); c.translate(x, y); c.scale(face * s / 10, s / 10); c.lineCap = 'round'; c.lineJoin = 'round';
    nib(c, S.mane, 1.1); c.beginPath(); c.moveTo(-4.6, -1); c.quadraticCurveTo(-7, 0, -6.6, 3.4); c.stroke();
    nib(c, S.line, 1.5); sline(c, -3.4, 1, -4.6, 5); sline(c, -2.2, 1.2, -1.8, 5.4);
    nib(c, S.horse, 1); sline(c, -3.4, 1, -4.6, 5); sline(c, -2.2, 1.2, -1.8, 5.4);
    nib(c, S.line, 1.5); c.beginPath(); c.moveTo(3, 1); c.lineTo(4.6, 2.8); c.lineTo(3.6, 4.4); c.stroke(); c.beginPath(); c.moveTo(2.2, 1.2); c.lineTo(4, 2.4); c.lineTo(5.6, 1.8); c.stroke();
    nib(c, S.horse, 1); c.beginPath(); c.moveTo(3, 1); c.lineTo(4.6, 2.8); c.lineTo(3.6, 4.4); c.stroke(); c.beginPath(); c.moveTo(2.2, 1.2); c.lineTo(4, 2.4); c.lineTo(5.6, 1.8); c.stroke();
    c.fillStyle = S.line; ell(c, 0, 0, 5.1, 2.6);
    c.beginPath(); c.moveTo(2.1, -1.9); c.lineTo(4.8, 0.3); c.lineTo(7, -3.9); c.lineTo(5, -5.9); c.closePath(); c.fill();
    ell(c, 6.9, -4.6, 2.5, 1.35, 0.6);
    c.fillStyle = S.horse; ell(c, 0, 0, 4.8, 2.3);
    c.beginPath(); c.moveTo(2.4, -1.6); c.lineTo(4.6, 0); c.lineTo(6.7, -3.9); c.lineTo(5.1, -5.5); c.closePath(); c.fill();
    ell(c, 6.9, -4.6, 2.2, 1.1, 0.6);
    nib(c, S.mane, 1.2); sline(c, 5, -5.6, 2.6, -2);
    c.fillStyle = saddle; ell(c, -0.4, -2, 1.9, 0.9); c.fillRect(-1.4, -2, 2, 2.6);
    nib(c, S.red, 0.5); sline(c, 6.2, -5.4, 8.1, -3.5);
    c.fillStyle = '#2a2018'; circ(c, 6.6, -5, 0.45);
    c.fillStyle = S.mane; ell(c, 5.5, -6.2, 0.5, 0.9, -0.3);
    c.restore();
  }
  A.carouselLive = function (c, x, y, t) {
    var S = CRS, W = A.carouselAt(t), py = y - S.base - 0.5, ty = y - S.top;
    c.save(); c.lineCap = 'round';
    function pole(h) {
      var hx = x + h.x, by = py - S.dz * (-h.z), tyy = ty - S.dz * (-h.z);
      nib(c, S.poleD, 1.4); sline(c, hx, by, hx, tyy);
      nib(c, S.pole, 0.8); sline(c, hx, by, hx, tyy);
      return { x: hx, y: (by + tyy) / 2 + 3 - h.lift * S.lift };
    }
    function horse(h, i) {
      var p = pole(h), sc = 0.9 + 0.1 * h.z;
      c.save(); if (h.z < 0) c.globalAlpha *= 0.85;
      carouselHorse(c, p.x, p.y, S.s * sc, h.face, S.saddles[i]);
      c.restore();
    }
    var order = W.horses.map(function (h, i) { return i; }).sort(function (a, b) { return W.horses[a].z - W.horses[b].z; });
    order.forEach(function (i) { if (W.horses[i].z < 0) horse(W.horses[i], i); });
    /* the middle column, with a mirror band */
    c.fillStyle = S.poleD; c.fillRect(x - 3.5, ty, 7, py - ty);
    c.fillStyle = S.pole; c.fillRect(x - 2.5, ty, 5, py - ty);
    c.fillStyle = '#bfe0f4'; c.fillRect(x - 2.5, ty + 6, 5, 5);
    order.forEach(function (i) { if (W.horses[i].z >= 0) horse(W.horses[i], i); });
    /* the canopy: a striped cone, turning, with a scalloped edge and a little flag at its top */
    var n = 16, rim = [], k;
    for (k = 0; k <= n; k++) { var a = (W.ang + k / n) * Math.PI * 2; rim.push({ x: x + (S.R + 4) * Math.sin(a), y: ty - (S.dz + 1) * Math.cos(a), z: -Math.cos(a) }); }
    var tris = []; for (k = 0; k < n; k++) tris.push(k);
    tris.sort(function (a, b) { return (rim[a].z + rim[a + 1].z) - (rim[b].z + rim[b + 1].z); });
    tris.forEach(function (k2) {
      c.fillStyle = k2 % 2 ? S.cream : S.red;
      c.beginPath(); c.moveTo(x, y - S.peak); c.lineTo(rim[k2].x, rim[k2].y); c.lineTo(rim[k2 + 1].x, rim[k2 + 1].y); c.closePath(); c.fill();
    });
    for (k = 0; k < n; k++) {
      var m = { x: (rim[k].x + rim[k + 1].x) / 2, y: (rim[k].y + rim[k + 1].y) / 2, z: (rim[k].z + rim[k + 1].z) / 2 };
      if (m.z < -0.05) continue;
      c.fillStyle = k % 2 ? S.red : S.cream;
      c.beginPath(); c.arc(m.x, m.y, 2.2, 0, Math.PI); c.fill();
    }
    nib(c, S.poleD, 0.8); sline(c, x, y - S.peak, x, y - S.peak - 3);
    c.fillStyle = S.pole; circ(c, x, y - S.peak, 1.3);
    c.fillStyle = S.red; c.beginPath(); c.moveTo(x, y - S.peak - 3); c.lineTo(x + 4, y - S.peak - 2.2); c.lineTo(x, y - S.peak - 1.4); c.closePath(); c.fill();
    c.restore();
  };

  /* v1.397.1: after the puzzles board, a sliding picture puzzle for her
     wall: fifteen square tiles in a wooden frame, four by four, with one
     space; the tiles slide into the space one at a time until the picture,
     a sunny garden, is whole, rest, and are mixed up again (Wikipedia, 15
     puzzle: a sliding puzzle of 15 square tiles in a frame four tiles high
     and wide, with one tile missing, slid into order; it became a craze in
     the United States in 1880; half of all starting positions can never be
     solved; Sliding puzzle: the pieces may show sections of a larger
     picture, and slide flat without being lifted). The frame is painted
     once (ITEM.slidepuzzle); the tiles are drawn live (A.slidePuzzleLive),
     from where they are at each moment (A.slidePuzzleAt). */
  var SLD = { cell: 8, top: -44, solve: 0.5, slide: 0.38, rest: 3, mix: 0.25,
    moves: ['L', 'U', 'U', 'R', 'D', 'L', 'U', 'L', 'D', 'D', 'L', 'U', 'U', 'U', 'R', 'R'],
    wood: '#9a6a3e', woodD: '#6e4a2a', woodL: '#b8855a', back: '#4a3a2c', nail: '#7a6a58' };
  A.SLIDEPUZZLE = SLD;
  /* the states, from all in place (0) to all mixed up (the last): for each tile, which cell it is in (cells 0 to 15, row by row) */
  var SLD_STATES = (function () {
    var pos = [], b = 15, out = [], i;
    for (i = 0; i < 15; i++) pos.push(i);
    out.push(pos.slice());
    SLD.moves.forEach(function (m) {
      var r = Math.floor(b / 4), cc = b % 4, nr = r + (m === 'D' ? 1 : m === 'U' ? -1 : 0), nc = cc + (m === 'R' ? 1 : m === 'L' ? -1 : 0);
      var nb = nr * 4 + nc, t = pos.indexOf(nb);
      pos[t] = b; b = nb; out.push(pos.slice());
    });
    return out;
  })();
  A.slidePuzzleRound = function () { var S = SLD, n = S.moves.length; return n * S.solve + S.rest + n * S.mix; };
  /* where every tile is at time t: tiles (x and y, in cells from the frame's top left), moving (which tile is sliding, or -1),
     part ('solve', 'rest' or 'mix') and step (how many moves into that part) */
  A.slidePuzzleAt = function (t) {
    var S = SLD, n = S.moves.length, R = A.slidePuzzleRound(), w = (+t || 0) % R;
    if (!isFinite(w)) w = 0;
    if (w < 0) w += R;
    var from, to, u, part, step;
    if (w < n * S.solve) { step = Math.floor(w / S.solve); u = Math.min(1, (w - step * S.solve) / S.slide); from = SLD_STATES[n - step]; to = SLD_STATES[n - step - 1]; part = 'solve'; }
    else if (w < n * S.solve + S.rest) { from = to = SLD_STATES[0]; u = 1; part = 'rest'; step = 0; }
    else { w -= n * S.solve + S.rest; step = Math.min(n - 1, Math.floor(w / S.mix)); u = Math.min(1, (w - step * S.mix) / S.mix); from = SLD_STATES[step]; to = SLD_STATES[step + 1]; part = 'mix'; }
    var e = u * u * (3 - 2 * u), tiles = [], moving = -1;
    for (var i = 0; i < 15; i++) {
      var a = from[i], b = to[i];
      if (a !== b) moving = i;
      tiles.push({ x: (a % 4) + ((b % 4) - (a % 4)) * e, y: Math.floor(a / 4) + (Math.floor(b / 4) - Math.floor(a / 4)) * e });
    }
    return { tiles: tiles, moving: u < 1 ? moving : -1, part: part, step: step };
  };
  /* the picture the tiles make, 32 across, its top left at (ox, oy): a sunny garden */
  function slidePicture(c, ox, oy) {
    var g = c.createLinearGradient(0, oy, 0, oy + 18); g.addColorStop(0, '#7ac0ec'); g.addColorStop(1, '#cfe8f6');
    c.fillStyle = g; c.fillRect(ox, oy, 32, 20);
    c.fillStyle = '#ffd84a'; circ(c, ox + 24, oy + 7, 4);
    c.fillStyle = '#ffffff'; ell(c, ox + 8, oy + 6, 4.5, 1.8); ell(c, ox + 11, oy + 5, 3, 1.6);
    c.fillStyle = '#6ab45a'; ell(c, ox + 8, oy + 22, 14, 6); c.fillStyle = '#7ac86a'; ell(c, ox + 26, oy + 23, 12, 5);
    c.fillStyle = '#5aa04a'; c.fillRect(ox, oy + 22, 32, 10);
    c.fillStyle = '#8a5a34'; c.fillRect(ox + 5, oy + 13, 2, 10); c.fillStyle = '#3e8a3a'; circ(c, ox + 6, oy + 12, 4.5);
    var fl = ['#e86a9a', '#f4c24a', '#ffffff', '#a070d8', '#e86a9a'];
    for (var i = 0; i < 5; i++) { c.fillStyle = fl[i]; circ(c, ox + 12 + i * 4, oy + 27 + (i % 2) * 2, 1.2); }
  }
  ITEM.slidepuzzle = function (c, x, y) {
    var S = SLD, h = 19, top = y + S.top;
    nib(c, '#8a7a64', 0.6); sline(c, x, top - 4, x - 10, top + 1); sline(c, x, top - 4, x + 10, top + 1);
    c.fillStyle = S.nail; circ(c, x, top - 4, 0.9);
    rect(c, 'rgba(0,0,0,0.12)', x - h + 2, top + 2, 2 * h, 38);
    rect(c, S.woodD, x - h, top, 2 * h, 38);
    rect(c, S.wood, x - h + 0.6, top + 0.6, 2 * h - 1.2, 36.8);
    rect(c, S.woodL, x - h + 0.6, top + 0.6, 2 * h - 1.2, 0.8);
    rect(c, S.back, x - 16, top + 3, 32, 32);
  };
  A.slidePuzzleLive = function (c, x, y, t) {
    var S = SLD, W = A.slidePuzzleAt(t), ox = x - 16, oy = y + S.top + 3, k = S.cell;
    c.save();
    c.fillStyle = S.back; c.fillRect(ox, oy, 32, 32);
    W.tiles.forEach(function (T, i) {
      var hx = (i % 4) * k, hy = Math.floor(i / 4) * k, tx = T.x * k, ty = T.y * k;
      c.save(); c.beginPath(); c.rect(ox + tx + 0.25, oy + ty + 0.25, k - 0.5, k - 0.5); c.clip();
      slidePicture(c, ox + tx - hx, oy + ty - hy);
      c.restore();
      nib(c, 'rgba(255,255,255,0.35)', 0.4); c.strokeRect(ox + tx + 0.45, oy + ty + 0.45, k - 0.9, k - 0.9);
    });
    /* when the picture is whole, a little shine crosses it */
    if (W.part === 'rest') {
      var R = A.slidePuzzleRound(), n = S.moves.length, u = ((+t || 0) % R - n * S.solve) / S.rest;
      if (u > 0 && u < 1) { c.save(); c.beginPath(); c.rect(ox, oy, 32, 32); c.clip(); c.globalAlpha = 0.45 * Math.sin(u * Math.PI); c.fillStyle = '#ffffff'; c.beginPath(); var sx = ox - 10 + u * 52; c.moveTo(sx, oy); c.lineTo(sx + 5, oy); c.lineTo(sx - 7, oy + 32); c.lineTo(sx - 12, oy + 32); c.closePath(); c.fill(); c.restore(); }
    }
    c.restore();
  };

  /* v1.399.1: after the electric music board, a record player for her
     cottage: a wooden box with a speaker in front, its record turning
     clockwise at 33 and a third turns a minute; its arm lifts, swings over
     to the outside edge and goes down, plays its way in towards the middle
     while little notes float up above it, then lifts and swings
     back to its rest, and the record slows to a stop (Wikipedia,
     Phonograph: invented in 1877 by Thomas Edison; a playback stylus
     traces the groove and is vibrated by it; Emile Berliner moved from
     cylinders to flat discs in the 1890s; Phonograph record: 12 inch discs
     played at 33 and a third rpm, 7 inch ones at 45; the groove usually
     starts near the outside edge and ends near the centre; Columbia showed
     the LP on 21 June 1948, and RCA Victor sold the first 45 in February
     1949). The box, platter and record are painted once
     (ITEM.recordplayer); the label, the arm and the notes are drawn live
     (A.recordPlayerLive), from where they are at each moment
     (A.recordPlayerAt). */
  var RPL = { half: 22, front: 13, feet: 2, dx: 5, dy: 10, px: -1, py: -20, k: 0.32, plat: 14.5, rec: 13.5, label: 4.5,
    outer: 13, inner: 5.2, pivot: [20, -9.4], arm: 21, rest: 65, rpm: 100 / 3, lift: 2.2,
    up: [1.6, 2.6], raise1: [1.6, 2], over: [2, 3], lower1: [3, 3.4], play: [3.4, 17.4],
    raise2: [17.4, 17.8], back: [17.8, 18.8], lower2: [18.8, 19.2], down: [17.8, 19.2], round: 20.5,
    note: 1.2, rise: 2.4, high: 13,
    wood: '#b0703e', woodD: '#7e4a26', woodL: '#c8885a', deck: '#e2d4b8', deckD: '#c4b496',
    platC: '#9aa0aa', platL: '#c8ccd4', disc: '#26222a', groove: '#3c3644', shine: 'rgba(255,255,255,0.16)',
    lab1: '#e8566a', lab2: '#f8e2a8', armC: '#dde0e8', armD: '#6a6e78', grille: '#4a3424', knob: '#e2b040',
    notes: ['#8a6ad8', '#4aa0e0', '#e8566a'] };
  A.RECORDPLAYER = RPL;
  A.recordPlayerRound = function () { return RPL.round; };
  function rplClamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function rplEase(v) { v = rplClamp(v); return v * v * (3 - 2 * v); }
  /* how many turns the record has made by time u into a round, from standing still */
  function rplTurns(u) {
    var S = RPL, w = S.rpm / 60, a = S.up[0], b = S.up[1], c = S.down[0], e = S.down[1], n = 0;
    if (u <= a) return 0;
    n += w * (Math.min(u, b) - a) * (Math.min(u, b) - a) / (2 * (b - a));
    if (u <= b) return n;
    n += w * (Math.min(u, c) - b);
    if (u <= c) return n;
    var s = Math.min(u, e) - c;
    n += w * (s - s * s / (2 * (e - c)));
    return n;
  }
  /* the arm's angle (degrees, swung away from the line to the middle) that puts its stylus r from the middle */
  function rplPhi(r) {
    var S = RPL, P = S.pivot, d2 = P[0] * P[0] + P[1] * P[1], L = S.arm, cosA = (r * r - d2 - L * L) / (2 * L * Math.sqrt(d2));
    return 180 - Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI;
  }
  /* where the stylus is, seen from above, from the middle of the record, with the arm swung phi degrees */
  function rplStylus(phi) {
    var S = RPL, P = S.pivot, d = Math.sqrt(P[0] * P[0] + P[1] * P[1]), ux = -P[0] / d, uy = -P[1] / d, a = -phi * Math.PI / 180,
      vx = ux * Math.cos(a) - uy * Math.sin(a), vy = ux * Math.sin(a) + uy * Math.cos(a);
    return { X: P[0] + S.arm * vx, Y: P[1] + S.arm * vy };
  }
  /* where things are at time t: turns (how far the record has turned, counting on from round to round),
     rpm (how fast it turns now), phi (the arm's swing), lift (0 down, 1 lifted), r (the stylus's distance
     from the middle), on (the stylus is down on the record), playing, and the notes floating up */
  A.recordPlayerAt = function (t) {
    var S = RPL, tt = +t || 0;
    if (!isFinite(tt) || tt < 0) tt = 0;
    var n = Math.floor(tt / S.round), u = tt - n * S.round;
    if (u < 0) u = 0;
    if (u >= S.round) u = S.round - 1e-9;
    var turns = n * rplTurns(S.round) + rplTurns(u), w = S.rpm, rpm = 0;
    if (u >= S.up[0] && u < S.up[1]) rpm = w * (u - S.up[0]) / (S.up[1] - S.up[0]);
    else if (u >= S.up[1] && u < S.down[0]) rpm = w;
    else if (u >= S.down[0] && u < S.down[1]) rpm = w * (1 - (u - S.down[0]) / (S.down[1] - S.down[0]));
    var phiOut = rplPhi(S.outer), phiIn = rplPhi(S.inner), phi = S.rest, lift = 0, r;
    if (u < S.raise1[0]) { phi = S.rest; lift = 0; }
    else if (u < S.raise1[1]) { phi = S.rest; lift = rplEase((u - S.raise1[0]) / (S.raise1[1] - S.raise1[0])); }
    else if (u < S.over[1]) { phi = S.rest + (phiOut - S.rest) * rplEase((u - S.over[0]) / (S.over[1] - S.over[0])); lift = 1; }
    else if (u < S.lower1[1]) { phi = phiOut; lift = 1 - rplEase((u - S.lower1[0]) / (S.lower1[1] - S.lower1[0])); }
    else if (u < S.play[1]) { r = S.outer + (S.inner - S.outer) * (u - S.play[0]) / (S.play[1] - S.play[0]); phi = rplPhi(r); lift = 0; }
    else if (u < S.raise2[1]) { phi = phiIn; lift = rplEase((u - S.raise2[0]) / (S.raise2[1] - S.raise2[0])); }
    else if (u < S.back[1]) { phi = phiIn + (S.rest - phiIn) * rplEase((u - S.back[0]) / (S.back[1] - S.back[0])); lift = 1; }
    else if (u < S.lower2[1]) { phi = S.rest; lift = 1 - rplEase((u - S.lower2[0]) / (S.lower2[1] - S.lower2[0])); }
    var st = rplStylus(phi), rr0 = Math.sqrt(st.X * st.X + st.Y * st.Y), playing = u >= S.play[0] && u < S.play[1];
    var notes = [];
    for (var k = 0; k * S.note < S.play[1] - S.play[0]; k++) {
      var b = S.play[0] + k * S.note, age = u - b;
      if (age < 0 || age > S.rise) continue;
      var f = age / S.rise;
      notes.push({ x: -12 + (k % 3) * 3.5 + 2.2 * Math.sin(f * Math.PI * 2 + k), y: -25 - f * S.high, alpha: f < 0.2 ? f / 0.2 : 1 - (f - 0.2) / 0.8, kind: k % 3 });
    }
    return { turns: turns, rpm: rpm, phi: phi, lift: lift, r: rr0, X: st.X, Y: st.Y, on: lift < 1e-6 && rr0 <= S.rec, playing: playing, notes: notes };
  };
  ITEM.recordplayer = function (c, x, y) {
    var S = RPL, h = S.half, ft = y - S.feet, tp = ft - S.front, cx = x + S.px, cy = y + S.py, k = S.k;
    shadow(c, x + 1, y + 0.5, h + 3, 3.5);
    rect(c, S.woodD, x - h + 2, ft, 4, S.feet); rect(c, S.woodD, x + h - 6, ft, 4, S.feet);
    /* the deck on top, and the box's right side */
    c.fillStyle = S.deck; c.beginPath(); c.moveTo(x - h, tp); c.lineTo(x - h + S.dx, tp - S.dy); c.lineTo(x + h + S.dx, tp - S.dy); c.lineTo(x + h, tp); c.closePath(); c.fill();
    nib(c, S.deckD, 0.8); c.beginPath(); c.moveTo(x - h, tp); c.lineTo(x - h + S.dx, tp - S.dy); c.lineTo(x + h + S.dx, tp - S.dy); c.stroke();
    c.fillStyle = S.woodD; c.beginPath(); c.moveTo(x + h, tp); c.lineTo(x + h + S.dx, tp - S.dy); c.lineTo(x + h + S.dx, ft - S.dy); c.lineTo(x + h, ft); c.closePath(); c.fill();
    rect(c, S.wood, x - h, tp, 2 * h, S.front);
    rect(c, S.woodL, x - h, tp, 2 * h, 1.2);
    /* the speaker grille on the front, and a knob */
    c.fillStyle = S.grille; GG.roundRect(c, x - h + 3, tp + 2.5, 20, S.front - 5, 2); c.fill();
    c.fillStyle = '#6a4a34';
    for (var gy = 0; gy < 3; gy++) for (var gx = 0; gx < 7; gx++) circ(c, x - h + 5.6 + gx * 2.5, tp + 4.6 + gy * 2.4, 0.6);
    c.fillStyle = S.woodD; circ(c, x + 12, tp + S.front / 2, 2.8);
    c.fillStyle = S.knob; circ(c, x + 12, tp + S.front / 2, 2.1);
    nib(c, S.woodD, 0.7); sline(c, x + 12, tp + S.front / 2, x + 12, tp + S.front / 2 - 1.8);
    /* the platter, and the record on it, its grooves going round and round */
    c.fillStyle = S.platC; ell(c, cx, cy + 0.9, S.plat, S.plat * k);
    c.fillStyle = S.platL; ell(c, cx, cy, S.plat, S.plat * k);
    c.fillStyle = S.disc; ell(c, cx, cy - 0.3, S.rec, S.rec * k);
    nib(c, S.groove, 0.35);
    for (var r = S.inner - 0.2; r < S.rec - 0.4; r += 0.9) { c.beginPath(); c.ellipse(cx, cy - 0.3, r, r * k, 0, 0, TAU); c.stroke(); }
    nib(c, S.shine, 1.4);
    c.beginPath(); c.ellipse(cx, cy - 0.3, S.rec * 0.75, S.rec * 0.75 * k, 0, Math.PI * 1.05, Math.PI * 1.35); c.stroke();
    c.beginPath(); c.ellipse(cx, cy - 0.3, S.rec * 0.75, S.rec * 0.75 * k, 0, Math.PI * 0.05, Math.PI * 0.35); c.stroke();
    /* the arm's rest post and its pivot's base */
    var rs = rplStylus(S.rest), rx = cx + rs.X, ry = cy + rs.Y * k;
    rect(c, S.armD, rx - 0.7, ry - 1.6, 1.4, 1.8);
    c.fillStyle = S.armD; ell(c, cx + S.pivot[0], cy + S.pivot[1] * k + 0.6, 2.8, 1.2);
  };
  A.recordPlayerLive = function (c, x, y, t) {
    var S = RPL, W = A.recordPlayerAt(t), cx = x + S.px, cy = y + S.py - 0.3, k = S.k;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    /* the label in the middle, in two colours, turning with the record, and the spindle */
    var a = (W.turns - Math.floor(W.turns)) * TAU, L = S.label;
    c.fillStyle = S.lab2; ell(c, cx, cy, L, L * k);
    c.fillStyle = S.lab1; c.beginPath();
    for (var i = 0; i <= 16; i++) { var b = a + Math.PI * i / 16; c[i ? 'lineTo' : 'moveTo'](cx + L * Math.cos(b), cy + L * k * Math.sin(b)); }
    c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; circ(c, cx + L * 0.62 * Math.cos(a + Math.PI * 1.5), cy + L * 0.62 * k * Math.sin(a + Math.PI * 1.5), 0.55);
    c.fillStyle = S.armD; circ(c, cx, cy - 0.4, 0.7);
    /* the arm, from its pivot to the stylus, lifted a little when it moves */
    var px = cx + S.pivot[0], py = cy + S.pivot[1] * k, up = W.lift * S.lift, sx = cx + W.X, sy = cy + W.Y * k;
    var dx = sx - px, dy = sy - py, dl = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / dl, uy = dy / dl;
    if (up > 0.05) { nib(c, 'rgba(0,0,0,0.18)', 1.2); sline(c, px, py, sx, sy); }
    c.fillStyle = S.armD; ell(c, px - ux * 3.4, py - uy * 3.4 - 1.6 - up * 0.3, 1.8, 1.5);
    nib(c, S.armD, 1.5); sline(c, px - ux * 3, py - uy * 3 - 1.6 - up * 0.3, sx - ux * 1.5, sy - uy * 1.5 - 1.4 - up);
    nib(c, S.armC, 0.8); sline(c, px - ux * 3, py - uy * 3 - 1.6 - up * 0.3, sx - ux * 1.5, sy - uy * 1.5 - 1.4 - up);
    c.fillStyle = S.armD; circ(c, px, py - 1.6, 1.4);
    c.save(); c.translate(sx, sy - 1.2 - up); c.rotate(Math.atan2(uy, ux));
    c.fillStyle = S.armD; c.fillRect(-2.4, -1.2, 3.4, 2.4);
    c.fillStyle = S.armC; c.fillRect(-2, -0.8, 2.6, 1.6);
    c.restore();
    nib(c, S.armD, 0.5); sline(c, sx, sy - 0.2 - up, sx, sy - 1.2 - up);
    /* little notes floating up above it while it plays */
    W.notes.forEach(function (nt) {
      if (nt.alpha <= 0) return;
      c.save(); c.globalAlpha *= Math.min(1, nt.alpha); var nx = x + nt.x, ny = y + nt.y, col = S.notes[nt.kind];
      c.fillStyle = col; nib(c, col, 0.6);
      if (nt.kind === 1) { ell(c, nx, ny, 1.2, 0.85, -0.4); ell(c, nx + 3, ny - 0.8, 1.2, 0.85, -0.4); sline(c, nx + 1, ny - 0.4, nx + 1, ny - 4.4); sline(c, nx + 4, ny - 1.2, nx + 4, ny - 5.2); nib(c, col, 0.9); sline(c, nx + 1, ny - 4.4, nx + 4, ny - 5.2); }
      else { ell(c, nx, ny, 1.2, 0.85, -0.4); sline(c, nx + 1, ny - 0.4, nx + 1, ny - 4.6); c.beginPath(); c.moveTo(nx + 1, ny - 4.6); c.quadraticCurveTo(nx + 2.8, ny - 3.6, nx + 2.4, ny - 2); c.stroke(); }
      c.restore();
    });
    c.restore();
  };
  /* v1.400.1: after the ocean currents board, a wave bottle for her
     cottage: a glass bottle lying on a little wooden rocker, half blue
     water and half clear oil; the rocker rocks gently from side to side,
     and the water rolls from end to end under the oil, like a wave, its
     line always coming back level (Wikipedia, Miscibility: oil is not
     soluble in water, so the two are immiscible; Decantation: immiscible
     liquids with different densities can be separated, as when oil and
     water stand in a beaker, the oil layer floating on top of the water
     layer). The rocker's shadow is painted once (ITEM.wavebottle); the
     rocker, the bottle and what is inside it are drawn live
     (A.waveBottleLive), from where they are at each moment
     (A.waveBottleAt): water and oil never mix, the water stays the same
     amount, and the line between them never reaches the glass. */
  var WVB = { rock: 4, tilt: 0.16, lag: 0.45, wave: 2.4, H: 6, mid: 0.4, cy: -16, half: 22, r: 7,
    wood: '#b8844e', woodD: '#8a5a32', woodL: '#d4a470', glass: 'rgba(214,236,246,0.55)', rim: '#8ab4c8',
    oil: '#f6e7a2', oilL: '#fbf1c8', water: '#3a8ad8', waterD: '#2a6ab8', line: '#e8f6ff', cork: '#c89a5a' };
  A.WAVEBOTTLE = WVB;
  A.waveBottleRound = function () { return WVB.rock; };
  /* where things are at time t: tilt (how far the rocker leans, radians, right end down when positive), and the line between
     the water and the oil inside the bottle: y at each of 21 places along it (in the bottle's own frame, x from -L to L) */
  /* how far the inside of the bottle reaches up and down from its middle line, at x along it: its round end, its straight
     part, its shoulder and its neck */
  function wvbHalf(x) {
    if (x < -22.5 || x > 28) return 0;
    if (x < -15) return Math.sqrt(Math.max(0, 56.25 - (x + 15) * (x + 15)));
    if (x < 19) return 7.5;
    if (x < 24) return 7.5 - (x - 19) * 0.9;
    return 3;
  }
  function wvbY(P, x) { return P.c + P.slope * (x - 2.75) + P.wob * Math.sin(Math.PI * (x - 2.75) / 25.25); }
  /* how much of the inside is water, below the line */
  function wvbWater(P) {
    var a = 0;
    for (var x = -22.25; x < 28; x += 0.5) { var h = wvbHalf(x), top = Math.max(wvbY(P, x), -h); if (h - top > 0) a += (h - top) * 0.5; }
    return a;
  }
  var WVB_FULL = wvbWater({ c: WVB.mid, slope: 0, wob: 0 });
  /* where things are at time t: tilt (how far the rocker leans, radians, right end down when positive), the line between
     the water and the oil (its height c, slope and wobble, in the bottle's own frame, with c set so that there is always
     the same amount of water), 21 places along it over the bottle's straight part, and water (how much there is) */
  A.waveBottleAt = function (t) {
    var S = WVB, tt = +t || 0;
    if (!isFinite(tt)) tt = 0;
    var w = TAU / S.rock, tilt = S.tilt * Math.sin(w * tt), lagged = S.tilt * Math.sin(w * (tt - S.lag));
    var P = { c: 0, slope: -Math.tan(lagged), wob: S.wave * Math.cos(w * tt) }, lo = -12, hi = 12;
    for (var k = 0; k < 26; k++) { P.c = (lo + hi) / 2; if (wvbWater(P) > WVB_FULL) lo = P.c; else hi = P.c; }
    P.c = (lo + hi) / 2;
    var pts = [];
    for (var i = 0; i <= 20; i++) { var x = -15 + i * 1.7; pts.push([x, wvbY(P, x)]); }
    return { tilt: tilt, slope: P.slope, c: P.c, wob: P.wob, line: pts, water: wvbWater(P), y: function (x) { return wvbY(P, x); } };
  };
  ITEM.wavebottle = function (c, x, y) {
    shadow(c, x, y + 0.5, 22, 3.5);
  };
  function wvbBottle(c, S) {
    c.beginPath(); c.moveTo(-S.half + S.r, -S.H - 1.5); c.lineTo(S.half - 3, -S.H - 1.5); c.quadraticCurveTo(S.half + 1, -S.H - 1.5, S.half + 2, -3);
    c.lineTo(S.half + 6, -3); c.lineTo(S.half + 6, 3); c.lineTo(S.half + 2, 3); c.quadraticCurveTo(S.half + 1, S.H + 1.5, S.half - 3, S.H + 1.5);
    c.lineTo(-S.half + S.r, S.H + 1.5); c.arc(-S.half + S.r, 0, S.H + 1.5, Math.PI / 2, Math.PI * 1.5); c.closePath();
  }
  A.waveBottleLive = function (c, x, y, t) {
    var S = WVB, W = A.waveBottleAt(t);
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    c.translate(x, y); c.rotate(W.tilt);
    /* the rocker: a little wooden cradle with a curved bottom, and two cups that hold the bottle */
    c.fillStyle = S.woodD; c.beginPath(); c.moveTo(-19, -7); c.lineTo(19, -7); c.quadraticCurveTo(0, 7, -19, -7); c.closePath(); c.fill();
    c.fillStyle = S.wood; c.beginPath(); c.moveTo(-18, -7.5); c.lineTo(18, -7.5); c.quadraticCurveTo(0, 4.6, -18, -7.5); c.closePath(); c.fill();
    rect(c, S.woodL, -18, -8, 36, 1.4);
    /* the bottle, its inside clear oil above blue water */
    c.save(); c.translate(0, S.cy);
    c.save(); wvbBottle(c, S); c.clip();
    c.fillStyle = S.oil; c.fillRect(-S.half - 2, -S.H - 3, 2 * S.half + 10, 2 * S.H + 6);
    c.fillStyle = S.oilL; c.fillRect(-S.half - 2, -S.H - 3, 2 * S.half + 10, 2.4);
    var xs = []; for (var q = -23; q <= 29; q += 0.5) xs.push(q);
    c.fillStyle = S.water; c.beginPath(); c.moveTo(-23, S.H + 3);
    xs.forEach(function (q) { c.lineTo(q, W.y(q)); });
    c.lineTo(29, S.H + 3); c.closePath(); c.fill();
    c.fillStyle = S.waterD; c.fillRect(-S.half - 2, S.H - 0.2, 2 * S.half + 10, 3);
    nib(c, S.line, 0.9); c.beginPath(); xs.forEach(function (q, i) { c[i ? 'lineTo' : 'moveTo'](q, W.y(q)); }); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.7)';
    var tt = +t || 0; if (!isFinite(tt)) tt = 0;
    for (var b = 0; b < 3; b++) { var bx = -12 + b * 11, ph = ((tt * 0.25 + b * 0.33) % 1 + 1) % 1, by = S.H - 1.5 - ph * 3.5; circ(c, bx + Math.sin(ph * 6 + b) * 0.6, by, 0.55); }
    c.restore();
    /* the glass over it, its rim, a shine and the cork */
    c.fillStyle = 'rgba(255,255,255,0.12)'; wvbBottle(c, S); c.fill();
    nib(c, S.rim, 0.9); wvbBottle(c, S); c.stroke();
    nib(c, 'rgba(255,255,255,0.75)', 1.1); c.beginPath(); c.moveTo(-S.half + S.r - 2, -S.H + 0.2); c.lineTo(S.half - 6, -S.H + 0.2); c.stroke();
    c.fillStyle = S.cork; c.fillRect(S.half + 5.5, -2.6, 3.4, 5.2);
    c.restore();
    /* the two cups of the cradle, in front of the bottle */
    c.fillStyle = S.wood; c.fillRect(-13, -12.5, 3, 5); c.fillRect(10, -12.5, 3, 5);
    c.fillStyle = S.woodD; c.fillRect(-13, -8.5, 3, 1); c.fillRect(10, -8.5, 3, 1);
    c.restore();
  };
  /* v1.401.1: after the drawing tools board, a drawing pantograph for her
     wall: a little drawing board with four wooden bars joined in a
     parallelogram, fixed at one corner; its pointer traces a small shape,
     and its pencil, at the far end, draws the same shape twice the size,
     a star, then a heart, a little house and a flower, each fading away
     before the next (Wikipedia, Pantograph: a mechanical linkage based on
     parallelograms, in which the movement of one pen tracing an image is
     copied by a second pen; it was first used for copying and scaling
     line drawings; in 1603 Christoph Scheiner used one to copy and scale
     diagrams; its name is from the Greek for all and to write). The board
     is painted once (ITEM.pantograph); the small shapes, the big copies,
     the bars, the pointer and the pencil are drawn live
     (A.pantographLive), from where they are at each moment
     (A.pantographAt): the pencil is always twice as far from the fixed
     corner as the pointer, in the same direction. */
  var PNT = { O: [-16, 16], L: 19, trace: 5, hold: 1.2, fade: 0.8, half: 21, top: -44, bot: 0,
    wood: '#b8844e', woodD: '#8a5a32', paper: '#fbfaf2', bar: '#e2b060', barD: '#9a6a30', ink: '#4a4a58', small: 'rgba(90,110,160,0.5)',
    shapes: ['star', 'heart', 'house', 'flower'] };
  A.PANTOGRAPH = PNT;
  A.pantographRound = function () { return PNT.shapes.length * (PNT.trace + PNT.hold + PNT.fade); };
  /* the small shape's path (in the board's own space), as points, closed: k is which shape */
  function pntPath(k) {
    var c = [-7, 4], pts = [], i, a, r;
    if (k === 'star') { for (i = 0; i <= 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; r = i % 2 ? 1.45 : 3.5; pts.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]); } }
    else if (k === 'heart') { for (i = 0; i <= 40; i++) { a = i / 40 * Math.PI * 2; pts.push([c[0] + 0.21 * 16 * Math.pow(Math.sin(a), 3), c[1] - 0.21 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) + 0.3]); } }
    else if (k === 'house') { pts = [[-2.7, 3], [2.7, 3], [2.7, -0.8], [0, -3.5], [-2.7, -0.8], [-2.7, 3]].map(function (p) { return [c[0] + p[0], c[1] + p[1] + 0.3]; }); }
    else { for (i = 0; i <= 60; i++) { a = i / 60 * Math.PI * 2; r = 2 + 1.4 * Math.abs(Math.cos(2.5 * a)); pts.push([c[0] + Math.cos(a - Math.PI / 2) * r, c[1] + Math.sin(a - Math.PI / 2) * r]); } }
    return pts;
  }
  var PNT_PATHS = {};
  PNT.shapes.forEach(function (k) {
    var pts = pntPath(k), L = [0];
    for (var i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    PNT_PATHS[k] = { pts: pts, L: L, tot: L[L.length - 1] };
  });
  function pntAlong(P, u) {
    var d = Math.max(0, Math.min(1, u)) * P.tot, i;
    for (i = 1; i < P.pts.length; i++) if (P.L[i] >= d || i === P.pts.length - 1) break;
    var f = (d - P.L[i - 1]) / ((P.L[i] - P.L[i - 1]) || 1), a = P.pts[i - 1], b = P.pts[i];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  }
  /* the bars, for the pointer at T: the fixed corner O, the pencil P (twice as far from O as T), the knee K
     (L from both O and P), and the middles of the two long bars, M1 and M2, that the short bars join to T */
  function pntBars(T) {
    var S = PNT, O = S.O, P = [2 * T[0] - O[0], 2 * T[1] - O[1]], mx = (O[0] + P[0]) / 2, my = (O[1] + P[1]) / 2, dx = P[0] - O[0], dy = P[1] - O[1], d = Math.hypot(dx, dy) || 1,
      h = Math.sqrt(Math.max(0, S.L * S.L * 4 - d * d)) / 2, nx = dy / d, ny = -dx / d;
    if (ny < 0) { nx = -nx; ny = -ny; }
    var K = [mx + nx * h, my + ny * h];
    return { O: O, T: T, P: P, K: K, M1: [(O[0] + K[0]) / 2, (O[1] + K[1]) / 2], M2: [(K[0] + P[0]) / 2, (K[1] + P[1]) / 2] };
  }
  /* where things are at time t: which shape (k), how far along it the pointer has traced (u, 0 to 1), how faded its
     drawings are (show, 1 to 0), and the bars */
  A.pantographAt = function (t) {
    var S = PNT, tt = +t || 0;
    if (!isFinite(tt) || tt < 0) tt = 0;
    var each = S.trace + S.hold + S.fade, R = each * S.shapes.length, w = tt % R, n = Math.floor(w / each), s = w - n * each, k = S.shapes[n];
    var u = Math.min(1, s / S.trace), show = s < S.trace + S.hold ? 1 : Math.max(0, 1 - (s - S.trace - S.hold) / S.fade);
    var P = PNT_PATHS[k], T = s < S.trace + S.hold ? pntAlong(P, u) : pntAlong(P, 1 - Math.min(1, (s - S.trace - S.hold) / S.fade) * 0);
    return { k: k, u: u, show: show, bars: pntBars(T), path: P.pts };
  };
  ITEM.pantograph = function (c, x, y) {
    var S = PNT, h = S.half;
    rect(c, S.woodD, x - h, y + S.top, 2 * h, S.bot - S.top);
    rect(c, S.wood, x - h + 1.5, y + S.top + 1.5, 2 * h - 3, S.bot - S.top - 3);
    rect(c, S.paper, x - h + 3.5, y + S.top + 3.5, 2 * h - 7, S.bot - S.top - 7);
    c.fillStyle = '#c84a3a'; circ(c, x - h + 5.5, y + S.top + 5.5, 0.9); circ(c, x + h - 5.5, y + S.top + 5.5, 0.9);
  };
  A.pantographLive = function (c, x, y, t) {
    var S = PNT, W = A.pantographAt(t), B = W.bars, my = y + (S.top + S.bot) / 2;
    function at(p) { return [x + p[0], my + p[1]]; }
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    /* the small shape, printed faintly, and the big copy the pencil has drawn so far, both fading together at the end */
    c.save(); c.globalAlpha *= W.show;
    nib(c, S.small, 0.6); c.beginPath(); W.path.forEach(function (p, i) { var q = at(p); c[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); c.stroke();
    var Pp = PNT_PATHS[W.k], d = W.u * Pp.tot;
    nib(c, S.ink, 0.8); c.beginPath();
    for (var i = 0; i < Pp.pts.length; i++) {
      var big = [2 * Pp.pts[i][0] - S.O[0], 2 * Pp.pts[i][1] - S.O[1]], q = at(big);
      if (Pp.L[i] > d) { var e = [2 * B.T[0] - S.O[0], 2 * B.T[1] - S.O[1]], q2 = at(e); c.lineTo(q2[0], q2[1]); break; }
      c[i ? 'lineTo' : 'moveTo'](q[0], q[1]);
    }
    c.stroke();
    c.restore();
    /* the bars: two long ones from the fixed corner to the knee and on to the pencil, and two short ones to the pointer */
    function bar(a, b) { var p = at(a), q = at(b); nib(c, S.barD, 1.9); sline(c, p[0], p[1], q[0], q[1]); nib(c, S.bar, 1.2); sline(c, p[0], p[1], q[0], q[1]); }
    bar(B.O, B.K); bar(B.K, B.P); bar(B.M1, B.T); bar(B.T, B.M2);
    [B.K, B.M1, B.M2].forEach(function (p) { var q = at(p); c.fillStyle = S.barD; circ(c, q[0], q[1], 0.8); });
    var o = at(B.O); c.fillStyle = '#6a7080'; circ(c, o[0], o[1], 1.6); c.fillStyle = '#b8bcc8'; circ(c, o[0], o[1], 0.8);
    /* the pointer, and the pencil at the far end */
    var tq = at(B.T); c.fillStyle = '#6a7080'; circ(c, tq[0], tq[1], 1.1); c.fillStyle = '#e8566a'; circ(c, tq[0], tq[1], 0.55);
    var pq = at(B.P);
    nib(c, '#f4c430', 1.6); sline(c, pq[0], pq[1] - 1, pq[0] + 1.2, pq[1] - 4.5);
    c.fillStyle = '#f2d8b0'; c.beginPath(); c.moveTo(pq[0], pq[1]); c.lineTo(pq[0] - 0.8, pq[1] - 1.4); c.lineTo(pq[0] + 0.8, pq[1] - 1.2); c.closePath(); c.fill();
    c.fillStyle = S.ink; circ(c, pq[0], pq[1], 0.35);
    c.restore();
  };
  /* v1.402.1: after the astronomers board, glow-in-the-dark stars for her
     wall: six stars and a crescent moon, stuck straight on to the wall. By
     day they look pale yellow-green; at night, by the garden's clock, they
     glow green in the dark room, brightest at dusk after a day of light,
     and fading slowly through the night (Wikipedia, Phosphorescence: a
     phosphorescent material does not immediately give out the light it
     takes in, but gives it out over a much longer time; everyday ones
     include glow-in-the-dark toys, stickers, paint and clock dials; they
     glow after being charged with a bright light, such as room light;
     common pigments are zinc sulfide and strontium aluminate, which is far
     brighter and glows much longer; the glow can last a few minutes or up
     to a few hours; the word comes from the Greek phos, light). The
     stickers are painted once (ITEM.glowstars); their glow is drawn over
     the night tint (A.glowStarsGlow), as bright as A.glowStarsLevel says
     for the garden's time. */
  var GST = { stars: [[-15, -30, 5.5, 0.2], [3, -36, 4, -0.15], [17, -27, 6, 0.35], [-10, -11, 4.5, -0.3], [14, -9, 3.6, 0.1], [-20, -3, 3, 0]], moon: [3, -19, 7, -0.5],
    dusk: 1170, dawn: 330, tau: 200, base: 0.3, day: '#e8eec8', edge: '#c0c894', glow: '150,255,120', core: '205,255,180' };
  A.GLOWSTARS = GST;
  /* how brightly they glow at a garden time, in minutes after midnight: 0 by day, and at night brightest at dusk, fading through the night */
  A.glowStarsLevel = function (mins) {
    var S = GST, m = ((+mins || 0) % 1440 + 1440) % 1440;
    if (m >= S.dawn && m <= S.dusk) return 0;
    var gone = (m - S.dusk + 1440) % 1440;
    return S.base + (1 - S.base) * Math.exp(-gone / S.tau);
  };
  /* a crescent moon, r across, its open side turned by a */
  function gstMoon(c, x, y, r, a) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.beginPath(); c.arc(0, 0, r, 1.318, TAU - 1.318); c.arc(r * 0.5, 0, r, 4.46, 1.823, true); c.closePath();
    c.restore();
  }
  function gstShapes(c, x, y, fill) {
    var S = GST;
    S.stars.forEach(function (st) { starPath(c, x + st[0], y + st[1], st[2], st[2] * 0.45, 5, -Math.PI / 2 + st[3]); fill(st[2]); });
    gstMoon(c, x + S.moon[0], y + S.moon[1], S.moon[2], S.moon[3]); fill(S.moon[2]);
  }
  ITEM.glowstars = function (c, x, y) {
    var S = GST;
    gstShapes(c, x, y, function () { c.fillStyle = S.day; c.fill(); nib(c, S.edge, 0.7); c.stroke(); });
  };
  A.glowStarsGlow = function (c, x, y, mins) {
    var S = GST, L = A.glowStarsLevel(mins);
    if (L <= 0) return;
    var all = S.stars.map(function (st) { return [st[0], st[1], st[2]]; }).concat([[S.moon[0], S.moon[1], S.moon[2]]]);
    all.forEach(function (p) {
      var gx = x + p[0], gy = y + p[1], R = p[2] * 2.2, g = c.createRadialGradient(gx, gy, 0, gx, gy, R);
      g.addColorStop(0, 'rgba(' + S.glow + ',' + (0.5 * L).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + S.glow + ',0)');
      c.fillStyle = g; circ(c, gx, gy, R);
    });
    gstShapes(c, x, y, function () { c.fillStyle = 'rgba(' + S.core + ',' + (0.3 + 0.7 * L).toFixed(3) + ')'; c.fill(); });
  };
  /* v1.403.1: after the famous caves board, an amethyst geode for her
     cottage: half of a round rock on a little wooden stand, which turns
     slowly round, showing its plain, rough outside and then its cut face:
     a pale band of agate inside the rock, then a lining of purple
     crystals pointing in to a dark hollow in the middle, with sparkles
     on the crystals as they catch the light (Wikipedia, Geode: geodes are
     hollow, roughly round rocks in which masses of mineral matter, which
     may include crystals, are kept; they can form in gas bubbles in
     igneous rocks, or in rounded holes in sedimentary rocks, as
     mineral-rich water slowly leaves crystals in the hole; many hold
     banded agate; their quartz may be colourless, white or purple, as
     amethyst; the word comes from the Ancient Greek for earthlike). The
     stand is painted once (ITEM.geode); the half-rock is drawn live
     (A.geodeLive), at the angle A.geodeAt gives: its flat face is an
     ellipse that narrows as it turns away, and its round back is half a
     circle on the far side. */
  var GEO = { R: 15, cy: -22, turn: 16, rind: '#8a7c6c', rindD: '#6a5e52', rindL: '#a89a88', agate: '#dde2ec', agateD: '#b8c0d0',
    amL: '#c8a0e8', am: '#9a64c8', amD: '#6a3a98', hole: '#2e1a40', wood: '#a8784a', woodD: '#7a5432', crystals: 14 };
  A.GEODE = GEO;
  /* how far round it has turned at time t: its angle, cos (above 0 when its cut face looks out at her) and which side its round back bulges to */
  A.geodeAt = function (t) {
    var S = GEO, u = (+t || 0) / S.turn; if (!isFinite(u)) u = 0;
    var a = (((u % 1) + 1) % 1) * TAU, cs = Math.cos(a), sn = Math.sin(a);
    return { a: a, s: cs, face: cs > 0, dir: sn > 0 ? -1 : 1, sparkle: cs > 0 ? cs : 0 };
  };
  ITEM.geode = function (c, x, y) {
    var S = GEO;
    shadow(c, x, y, 16, 4);
    c.fillStyle = S.woodD; ell(c, x, y - 2, 14, 4);
    c.fillStyle = S.wood; ell(c, x, y - 3, 13, 3.4);
    rect(c, S.woodD, x - 2, y - 7, 4, 4);
  };
  A.geodeLive = function (c, x, y, t) {
    var S = GEO, W = A.geodeAt(t), R = S.R, cx = x, cy = y + S.cy, sx = Math.max(0.04, Math.abs(W.s)), i;
    /* the round back: half a circle on the side it bulges to, and the face's own outline, in rough rock */
    c.save(); c.beginPath(); c.rect(W.dir > 0 ? cx : cx - R - 1, cy - R - 1, R + 1, 2 * R + 2); c.clip();
    c.fillStyle = S.rindD; circ(c, cx, cy, R);
    c.fillStyle = S.rind; circ(c, cx + W.dir * R * 0.08, cy - R * 0.06, R * 0.9);
    c.restore();
    c.save(); c.translate(cx, cy); c.scale(sx, 1);
    c.fillStyle = S.rindD; circ(c, 0, 0, R);
    if (W.face) {
      c.fillStyle = S.rind; circ(c, 0, 0, R * 0.98);
      c.fillStyle = S.agateD; circ(c, 0, 0, R * 0.82); c.fillStyle = S.agate; circ(c, 0, 0, R * 0.76);
      c.fillStyle = S.amD; circ(c, 0, 0, R * 0.66);
      /* the crystals, pointing in towards the hollow */
      var tip = []; for (i = 0; i < S.crystals; i++) tip.push(R * (0.27 + 0.05 * ((i * 7) % 4)));
      for (i = 0; i < S.crystals; i++) {
        var an = i * TAU / S.crystals, ca = Math.cos(an), sa = Math.sin(an), w2 = 0.24;
        c.fillStyle = i % 2 ? S.am : S.amL;
        c.beginPath(); c.moveTo(Math.cos(an - w2) * R * 0.66, Math.sin(an - w2) * R * 0.66); c.lineTo(ca * tip[i], sa * tip[i]); c.lineTo(Math.cos(an + w2) * R * 0.66, Math.sin(an + w2) * R * 0.66); c.closePath(); c.fill();
      }
      /* the hollow in the middle, its edge as uneven as the crystal tips */
      c.fillStyle = S.hole; c.beginPath();
      for (i = 0; i < S.crystals; i++) { var am = (i + 0.5) * TAU / S.crystals, rh = Math.min(tip[i], tip[(i + 1) % S.crystals]) * 0.86; if (i) c.lineTo(Math.cos(am) * rh, Math.sin(am) * rh); else c.moveTo(Math.cos(am) * rh, Math.sin(am) * rh); c.lineTo(Math.cos((i + 1) * TAU / S.crystals) * tip[(i + 1) % S.crystals] * 0.97, Math.sin((i + 1) * TAU / S.crystals) * tip[(i + 1) % S.crystals] * 0.97); }
      c.closePath(); c.fill();
    } else {
      c.fillStyle = S.rind; circ(c, 0, 0, R * 0.96);
      c.fillStyle = S.rindL; circ(c, -R * 0.3, -R * 0.35, R * 0.2); circ(c, R * 0.25, R * 0.3, R * 0.16); c.fillStyle = S.rindD; circ(c, R * 0.35, -R * 0.2, R * 0.14); circ(c, -R * 0.2, R * 0.42, R * 0.12);
    }
    c.restore();
    /* sparkles on the crystals while its face looks out, twinkling one after another */
    if (W.sparkle > 0.3) {
      for (i = 0; i < 4; i++) {
        var k = (i * 4 + 1) % S.crystals, an2 = k * TAU / S.crystals, tw = 0.5 + 0.5 * Math.sin((+t || 0) * 5 + i * 1.7);
        var a2 = (W.sparkle - 0.3) / 0.7 * tw; if (!(a2 > 0.05)) continue;
        var px = cx + Math.cos(an2) * R * 0.5 * sx, py = cy + Math.sin(an2) * R * 0.5, r2 = 1.6 * tw + 0.6;
        c.fillStyle = 'rgba(255,255,255,' + a2.toFixed(3) + ')';
        c.beginPath(); c.moveTo(px, py - r2 * 1.8); c.lineTo(px + r2 * 0.4, py); c.lineTo(px, py + r2 * 1.8); c.lineTo(px - r2 * 0.4, py); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(px - r2 * 1.8, py); c.lineTo(px, py - r2 * 0.4); c.lineTo(px + r2 * 1.8, py); c.lineTo(px, py + r2 * 0.4); c.closePath(); c.fill();
      }
    }
    /* the front lip of the stand's cradle, in front of the rock */
    c.fillStyle = S.wood; c.beginPath(); c.ellipse(cx, cy + R - 2, 7, 3, 0, 0, Math.PI); c.fill();
  };
  /* v1.404.1: after the mineral powers board, a magnetic field tray for
     her cottage: a little wooden table with a tray on it, where iron
     filings lie in curving lines round a bar magnet (its north end red,
     its south end grey-blue), and a little compass goes slowly round the
     magnet, its needle turning to point along the lines as it goes
     (Wikipedia, Iron filings: very small pieces of iron, often used in
     science demonstrations to show the direction of a magnetic field; the
     field makes each one a tiny bar magnet, so they form chains parallel
     to it. Field line: iron filings placed in a magnetic field form lines
     that match its field lines, and compass needles point in the
     direction of the local magnetic field, towards a magnet's south pole
     and away from its north pole). The table, the tray, its filings and
     the magnet are painted once (ITEM.magnettray); the compass is drawn
     live (A.magnetTrayLive), where A.magnetTrayAt puts it. The field is
     worked out as from two poles at the magnet's ends (A.magnetField),
     on the tray's own flat grid (u across, v from back to front), which
     is drawn squashed to MTR.squash of its depth, as seen from above. */
  var MTR = { cy: -21, pole: 6.5, round: 20, pathU: 15, pathV: 9, squash: 0.55, wood: '#a8784a', woodD: '#7a5432', woodL: '#c89a68', paper: '#f4efe2',
    filing: '58,58,66', north: '#d8403a', northD: '#a82a24', south: '#5a78a8', southD: '#3a5480', brass: '#c8a040', brassD: '#8a6a20', face: '#fbf8ee' };
  A.MAGTRAY = MTR;
  /* the magnetic field at (u,v) on the tray, from the north pole at +pole and the south pole at -pole */
  A.magnetField = function (u, v) {
    var p = MTR.pole, du = u - p, dn = du * du + v * v, ds, eu = u + p;
    dn = Math.max(1, dn); ds = Math.max(1, eu * eu + v * v);
    var kn = 1 / (dn * Math.sqrt(dn)), ks = 1 / (ds * Math.sqrt(ds));
    return [du * kn - eu * ks, v * kn - v * ks];
  };
  /* where the compass is at time t, on the tray's grid, and which way its needle points */
  A.magnetTrayAt = function (t) {
    var S = MTR, tt = +t || 0; if (!isFinite(tt)) tt = 0;
    var a = (((tt / S.round) % 1) + 1) % 1 * TAU, u = S.pathU * Math.cos(a), v = S.pathV * Math.sin(a), B = A.magnetField(u, v);
    return { a: a, u: u, v: v, B: B, needle: Math.atan2(B[1], B[0]) + 0.06 * Math.sin(tt * 4) };
  };
  ITEM.magnettray = function (c, x, y) {
    var S = MTR, cy = y + S.cy, i, j;
    shadow(c, x, y, 22, 4);
    /* the little table */
    rect(c, S.woodD, x - 18, y - 12, 3, 12); rect(c, S.woodD, x + 15, y - 12, 3, 12);
    rect(c, S.wood, x - 21, y - 14, 42, 3);
    /* the tray: a wooden rim round a sheet of pale card */
    rect(c, S.woodD, x - 21, cy - 9, 42, 18); rect(c, S.woodL, x - 21, cy - 9, 42, 2);
    rect(c, S.paper, x - 19, cy - 7, 38, 14);
    /* the iron filings, in short dashes along the field */
    c.lineCap = 'round';
    for (i = -17; i <= 17; i += 2.6) {
      for (j = -11.4; j <= 11.4; j += 2.85) {
        var u = i + ((j * 7) % 2.6 - 1.3) * 0.4, v = j;
        if (Math.abs(u) < 9.6 && Math.abs(v) < 4) continue;
        var B = A.magnetField(u, v), m = Math.hypot(B[0], B[1]), al = Math.min(0.8, 0.16 + m * 55);
        if (al < 0.22) continue;
        var cs = B[0] / m, sn = B[1] / m, h = 0.95;
        c.strokeStyle = 'rgba(' + S.filing + ',' + al.toFixed(2) + ')'; c.lineWidth = 0.7;
        c.beginPath(); c.moveTo(x + u - cs * h, cy + (v - sn * h) * S.squash); c.lineTo(x + u + cs * h, cy + (v + sn * h) * S.squash); c.stroke();
      }
    }
    /* the bar magnet: its north end red, its south end grey-blue */
    var hh = 2.6 * S.squash * 1.6;
    rect(c, S.southD, x - 8, cy - hh + 1, 8, hh * 2); rect(c, S.northD, x, cy - hh + 1, 8, hh * 2);
    rect(c, S.south, x - 8, cy - hh, 8, hh * 2 - 0.6); rect(c, S.north, x, cy - hh, 8, hh * 2 - 0.6);
    rect(c, 'rgba(255,255,255,0.35)', x - 8, cy - hh, 16, 0.8);
  };
  A.magnetTrayLive = function (c, x, y, t) {
    var S = MTR, W = A.magnetTrayAt(t), cx = x + W.u, cy = y + S.cy + W.v * S.squash;
    /* a little brass compass, its needle red at the end that points along the field */
    c.fillStyle = 'rgba(40,30,20,0.25)'; ell(c, cx + 0.4, cy + 0.9, 3.4, 2.2);
    c.fillStyle = S.brassD; ell(c, cx, cy, 3.4, 2.3);
    c.fillStyle = S.brass; ell(c, cx, cy - 0.3, 3.1, 2.0);
    c.fillStyle = S.face; ell(c, cx, cy - 0.3, 2.5, 1.6);
    var nu = Math.cos(W.needle) * 2.3, nv = Math.sin(W.needle) * 2.3 * S.squash;
    c.lineCap = 'round'; c.lineWidth = 0.9;
    c.strokeStyle = '#5a5a66'; c.beginPath(); c.moveTo(cx, cy - 0.3); c.lineTo(cx - nu, cy - 0.3 - nv); c.stroke();
    c.strokeStyle = S.north; c.beginPath(); c.moveTo(cx, cy - 0.3); c.lineTo(cx + nu, cy - 0.3 + nv); c.stroke();
    c.fillStyle = '#3a3a44'; circ(c, cx, cy - 0.3, 0.45);
  };
  /* v1.406.1: after the plant materials board, a bamboo water fountain for
     her cottage, of a kind used in Japanese gardens: a thin trickle of water
     runs from a little bamboo spout into the open end of a bamboo tube,
     which rests on a pivot with its closed end down on a stone; as it fills,
     the open end grows heavier, until the tube tips, pours its water into a
     stone basin, and swings back to strike the stone with a clack, over and
     over (Wikipedia, Shishi-odoshi: a type of water fountain used in
     Japanese gardens, a segmented tube, usually of bamboo, pivoted to one
     side of its balance point; when the water in it outweighs its other
     end, it tips and the water pours out, then its heavier end falls back
     against a rock, making a sharp sound, and the cycle is repeated; now
     part of the visual and aural design of gardens. Bamboo: its stems are
     usually hollow between their joints). The basin, the stone, the posts
     and the spout are painted once (ITEM.bamboofount); the tube, the water
     and the clack are drawn live (A.bambooFountLive), as A.bambooFountAt
     says. */
  var BFT = { period: 6, fill: 4.3, tip: 0.3, pour: 0.6, back: 0.25, bounce: 0.3, rest: -0.44, full: -0.36, down: 0.32,
    px: -4, py: -18, left: 14, right: 20, spoutX: 15, spoutY: -34, waterY: -12, basinX: 14, stoneX: -15, stoneY: -6,
    bam: '#8ab04a', bamD: '#668c34', bamL: '#b8d478', stone: '#8a8a92', stoneD: '#686870', stoneL: '#a8a8b0', water: '#5a9ad0', waterL: '#a8d0f0', post: '#6a4a30' };
  A.BAMBOOF = BFT;
  /* where the fountain is in its round at time t: the tube's angle (0 is level; less is its open end up), how full it is, whether it pours, and its clack */
  A.bambooFountAt = function (t) {
    var S = BFT, tt = +t || 0; if (!isFinite(tt)) tt = 0;
    var s = ((tt % S.period) + S.period) % S.period, t1 = S.fill, t2 = t1 + S.tip, t3 = t2 + S.pour, t4 = t3 + S.back, t5 = t4 + S.bounce;
    var e = function (f) { f = Math.max(0, Math.min(1, f)); return f * f * (3 - 2 * f); };
    if (s < t1) { var f = s / t1; return { s: s, phase: 'fill', a: S.rest + (S.full - S.rest) * f * f, fill: f, pour: 0, clack: 0 }; }
    if (s < t2) { var g = (s - t1) / S.tip; return { s: s, phase: 'tip', a: S.full + (S.down - S.full) * e(g), fill: 1, pour: 0, clack: 0 }; }
    if (s < t3) { var h = (s - t2) / S.pour; return { s: s, phase: 'pour', a: S.down, fill: 1 - h, pour: 1 - h * 0.6, clack: 0 }; }
    if (s < t4) { var k = (s - t3) / S.back; return { s: s, phase: 'back', a: S.down + (S.rest - S.down) * k * k, fill: 0, pour: 0, clack: 0 }; }
    if (s < t5) { var m = (s - t4) / S.bounce; return { s: s, phase: 'clack', a: S.rest + 0.07 * Math.sin(Math.PI * m) * (1 - m), fill: 0, pour: 0, clack: 1 - m }; }
    return { s: s, phase: 'rest', a: S.rest, fill: 0, pour: 0, clack: 0 };
  };
  /* the tube's two ends at angle a, from the pivot: its open end (the mouth) and its closed end */
  A.bambooFountEnds = function (a) {
    var S = BFT, cs = Math.cos(a), sn = Math.sin(a);
    return { mouth: [S.px + cs * S.right, S.py + sn * S.right], back: [S.px - cs * S.left, S.py - sn * S.left] };
  };
  ITEM.bamboofount = function (c, x, y) {
    var S = BFT;
    shadow(c, x, y, 24, 4);
    /* the spout's post at the back, and its little bamboo pipe */
    rect(c, S.post, x + 21, y + S.spoutY - 3, 3, -S.spoutY);
    c.lineCap = 'butt'; nib(c, S.bamD, 3.2); c.beginPath(); c.moveTo(x + 23, y + S.spoutY - 1.5); c.lineTo(x + S.spoutX - 1, y + S.spoutY - 0.5); c.stroke();
    nib(c, S.bam, 1.8); c.beginPath(); c.moveTo(x + 23, y + S.spoutY - 2.2); c.lineTo(x + S.spoutX - 1, y + S.spoutY - 1.2); c.stroke();
    /* the stone basin, with water in it */
    rect(c, S.stoneD, x + 3, y - 12, 23, 12);
    rect(c, S.stone, x + 3, y - 12, 23, 9);
    c.fillStyle = S.stoneL; ell(c, x + S.basinX + 0.5, y - 12, 11.5, 3.4);
    c.fillStyle = S.water; ell(c, x + S.basinX + 0.5, y - 12, 9.5, 2.4);
    c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, x + S.basinX - 3, y - 12.6, 3.5, 0.8);
    /* the stone the tube strikes */
    c.fillStyle = S.stoneD; ell(c, x + S.stoneX, y + S.stoneY, 7.5, 5.6);
    c.fillStyle = S.stone; ell(c, x + S.stoneX - 0.6, y + S.stoneY - 0.8, 6.6, 4.6);
    c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, x + S.stoneX - 2.4, y + S.stoneY - 2.6, 2.4, 1.2);
    /* the two posts that hold the pivot */
    rect(c, S.post, x + S.px - 3.2, y + S.py, 1.8, -S.py); rect(c, S.post, x + S.px + 1.4, y + S.py, 1.8, -S.py);
  };
  A.bambooFountLive = function (c, x, y, t) {
    var S = BFT, W = A.bambooFountAt(t), E = A.bambooFountEnds(W.a);
    var mx = x + E.mouth[0], my = y + E.mouth[1], bx = x + E.back[0], by = y + E.back[1], px = x + S.px, py = y + S.py;
    /* the trickle from the spout: into the tube's mouth while it is under the spout, or on down to the basin */
    var under = Math.abs(E.mouth[0] - S.spoutX) < 3 && E.mouth[1] > S.spoutY;
    c.lineCap = 'round'; nib(c, 'rgba(120,180,230,0.85)', 0.9);
    c.beginPath(); c.moveTo(x + S.spoutX - 1, y + S.spoutY + 0.5); c.lineTo(x + S.spoutX - 1, under ? my - 1 : y + S.waterY); c.stroke();
    /* the tube: a bamboo stem on its pivot, with a joint near each end */
    c.lineCap = 'butt'; nib(c, S.bamD, 4.2); c.beginPath(); c.moveTo(bx, by); c.lineTo(mx, my); c.stroke();
    nib(c, S.bam, 2.6); c.beginPath(); c.moveTo(bx, by - 0.6); c.lineTo(mx, my - 0.6); c.stroke();
    var cs = Math.cos(W.a), sn = Math.sin(W.a);
    nib(c, S.bamD, 1.2); [-S.left + 2, 6].forEach(function (d) { var jx = px + cs * d, jy = py + sn * d; c.beginPath(); c.moveTo(jx + sn * 2.3, jy - cs * 2.3); c.lineTo(jx - sn * 2.3, jy + cs * 2.3); c.stroke(); });
    /* its open mouth, and the water inside it as it fills */
    c.fillStyle = S.bamL; ell(c, mx, my, 1.2, 2.2, W.a);
    if (W.fill > 0.05) { c.fillStyle = 'rgba(90,154,208,' + (0.45 + 0.5 * W.fill).toFixed(2) + ')'; ell(c, mx, my, 0.8, 1.6 * W.fill + 0.3, W.a); }
    /* the pin it turns on */
    c.fillStyle = '#3a2a1e'; circ(c, px, py, 0.9);
    /* water pouring out of the mouth into the basin, and its ripples */
    if (W.pour > 0) {
      nib(c, 'rgba(110,170,226,' + (0.5 + 0.4 * W.pour).toFixed(2) + ')', 1 + 1.4 * W.pour);
      c.beginPath(); c.moveTo(mx, my); c.quadraticCurveTo(mx + 2.5, my + 1, mx + 2.8, y + S.waterY); c.stroke();
      nib(c, 'rgba(255,255,255,' + (0.6 * W.pour).toFixed(2) + ')', 0.6); c.beginPath(); c.ellipse(mx + 2.8, y + S.waterY, 2 + 3 * (1 - W.pour), 0.8 + (1 - W.pour), 0, 0, TAU); c.stroke();
    }
    /* the clack: little lines that spring out where the tube strikes the stone */
    if (W.clack > 0) {
      nib(c, 'rgba(255,255,255,' + (0.9 * W.clack).toFixed(2) + ')', 0.8);
      var r0 = 3 + 3 * (1 - W.clack);
      [-2.4, -1.6, -0.8].forEach(function (an) { c.beginPath(); c.moveTo(bx + Math.cos(an) * r0, by + Math.sin(an) * r0); c.lineTo(bx + Math.cos(an) * (r0 + 2.4), by + Math.sin(an) * (r0 + 2.4)); c.stroke(); });
    }
  };
  /* v1.407.1: after the world instruments board, a music box for her
     cottage: a little wooden box with its lid open, where a brass cylinder
     turns and the little pins on it pluck the teeth of a steel comb, one
     after another, so a tune plays over and over; each tooth quivers as it
     is plucked, and a little note floats up from it (Wikipedia, Music box:
     an automatic musical instrument in a box that makes its notes with a
     set of pins on a revolving cylinder or disc, which pluck the tuned
     teeth of a steel comb; spring-wound and driven; in 1796 Antoine
     Favre-Salomon, a clockmaker from Geneva, replaced a stack of bells with
     a comb of pre-tuned metal notes). The box, its lid and the comb's base
     are painted once (ITEM.musicbox); the cylinder's pins, the teeth and
     the notes are drawn live (A.musicBoxLive), as A.musicBoxAt says. */
  var MBX = { period: 8, tune: [0, 2, 4, 5, 7, 5, 4, 2, 0, 4, 7, 9, 7, 4, 2, 4], teeth: 10, x0: -15, gap: 3.2, cy: -21, cyl: 3.6,
    wood: '#9a5a32', woodD: '#6a3a1e', woodL: '#c07a48', lid: '#7a2a3a', lidL: '#a84a5a', brass: '#d8b048', brassD: '#a88428', steel: '#d8dce4', steelD: '#9aa0aa', pin: '#5a4a2a', note: '#4a3a8a' };
  A.MUSICBOX = MBX;
  /* how far the cylinder has turned at time t (0 to 1), which tooth was plucked last, and how long ago */
  A.musicBoxAt = function (t) {
    var S = MBX, tt = +t || 0; if (!isFinite(tt)) tt = 0;
    var n = S.tune.length, rot = ((tt / S.period) % 1 + 1) % 1, f = rot * n, step = Math.floor(f) % n;
    return { rot: rot, step: step, tooth: S.tune[step], since: (f - Math.floor(f)) * S.period / n };
  };
  /* where tooth i stands, across the comb */
  A.musicBoxTooth = function (i) { return MBX.x0 + i * MBX.gap; };
  ITEM.musicbox = function (c, x, y) {
    var S = MBX;
    shadow(c, x, y, 22, 4);
    /* the open lid, standing up at the back */
    rect(c, S.lid, x - 20, y - 38, 40, 12); rect(c, S.lidL, x - 18, y - 36, 36, 8);
    c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, x - 7, y - 33, 7, 1.8);
    /* the open top, seen from above: its walls round a dark inside */
    rect(c, S.woodL, x - 20, y - 27, 40, 15);
    rect(c, '#4a2c1a', x - 18, y - 25.5, 36, 12);
    /* the front of the box, with its keyhole */
    rect(c, S.woodD, x - 20, y - 12, 40, 12); rect(c, S.wood, x - 20, y - 12, 40, 9);
    rect(c, S.woodL, x - 20, y - 12, 40, 1.2);
    c.fillStyle = S.brass; circ(c, x, y - 6.5, 1.3); rect(c, '#3a2418', x - 0.4, y - 6.4, 0.8, 2);
    /* the comb's base, along the front of the inside */
    rect(c, S.steelD, x - 17, y - 14.6, 34, 1.8);
  };
  A.musicBoxLive = function (c, x, y, t) {
    var S = MBX, W = A.musicBoxAt(t), cy = y + S.cy, n = S.tune.length, i;
    /* the brass cylinder, lying across the box, with its pins going round */
    rect(c, S.brassD, x - 17, cy - S.cyl, 34, S.cyl * 2);
    rect(c, S.brass, x - 17, cy - S.cyl, 34, S.cyl * 1.1);
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x - 17, cy - S.cyl + 0.6, 34, 0.7);
    for (i = 0; i < n; i++) {
      /* each pin sits where its tooth is, round the cylinder at its own place in the tune */
      var a = ((i / n - W.rot) % 1 + 1) % 1 * TAU, front = Math.cos(a);
      if (front <= 0) continue;
      var px = x + A.musicBoxTooth(S.tune[i]) + 0.2, py = cy + Math.sin(a) * S.cyl * 0.9;
      c.fillStyle = S.pin; circ(c, px, py, 0.55 + 0.25 * front);
    }
    /* the comb's teeth, reaching back to the cylinder; the one just plucked quivers */
    for (i = 0; i < S.teeth; i++) {
      var tx = x + A.musicBoxTooth(i), q = (i === W.tooth && W.since < 0.4) ? Math.sin(W.since * 80) * (0.4 - W.since) * 1.6 : 0;
      rect(c, S.steel, tx - 0.8 + q, cy + S.cyl - 0.4, 1.6, (y - 14) - (cy + S.cyl - 0.4));
    }
    /* little notes floating up from the teeth just plucked */
    for (var k = 0; k < 3; k++) {
      var st = ((W.step - k) % n + n) % n, age = W.since + k * S.period / n;
      if (age > 1.4) continue;
      var nx = x + A.musicBoxTooth(S.tune[st]) + Math.sin(age * 4 + st) * 1.5, ny = cy - 10 - age * 5, al = Math.max(0, 1 - age / 1.4);
      c.fillStyle = 'rgba(74,58,138,' + al.toFixed(2) + ')'; ell(c, nx, ny, 1.4, 1.05, -0.4); c.fillRect(nx + 0.9, ny - 4.6, 0.55, 4.6);
    }
  };
  /* v1.408.1: after the spinning things board, a thaumatrope for her
     cottage: a little card disc on two strings, strung between two wooden
     posts, with a bare tree painted on one side and its leaves on the
     other; the strings twist and untwist, so the disc twirls one way, slows,
     stops and twirls back, and while it spins fast the two pictures seem to
     blend into one, a tree in full leaf (Wikipedia, Thaumatrope: an optical
     toy introduced in 1825, a small illustrated disk on strings; when the
     strings are twirled quickly between the fingers, the pictures on either
     side appear to blend into one image; one classic pair is a bare tree on
     one side and its leaves on the other; the name means roughly wonder
     turner, from Greek words for wonder and turn). The stand, the posts and
     the strings are painted once (ITEM.thaumatrope); the disc and its
     pictures are drawn live (A.thaumatropeLive), as A.thaumatropeAt says;
     its top speed is set so that it comes to rest facing out each time. */
  var THM = { period: 6, top: 4 * Math.PI * Math.PI, fast: 14, blur: 24, r: 9, cy: -19, post: 18,
    wood: '#a8703f', woodD: '#7a4a26', woodL: '#c88a52', card: '#fbf3df', rim: '#d8a838', string: '#e8e2d2',
    trunk: '#8a5a32', leaf: '#5aa84a', leafD: '#3f8a36' };
  A.THAUMATROPE = THM;
  /* how the disc stands at time t: its angle round the strings, how fast it
     spins (turns a second, either way), how much of it faces out (0 to 1),
     which side is out (1 the bare tree, -1 the leaves) and how far the two
     pictures blend (0 to 1) */
  A.thaumatropeAt = function (t) {
    var S = THM, tt = +t || 0; if (!isFinite(tt)) tt = 0;
    var ph = ((tt / S.period) % 1 + 1) % 1, w = S.top * Math.sin(ph * TAU),
      ang = S.top * S.period / TAU * (1 - Math.cos(ph * TAU)), cs = Math.cos(ang);
    var sp = Math.abs(w), blend = sp <= S.fast ? 0 : (sp >= S.blur ? 1 : (sp - S.fast) / (S.blur - S.fast));
    return { ang: ang, spin: w, face: Math.abs(cs), side: cs >= 0 ? 1 : -1, blend: blend };
  };
  /* the bare tree, and the leaves for it, painted on a disc of radius r */
  A.thaumatropeTree = function (c, x, y, r, al) {
    if (al <= 0) return;
    c.save(); c.globalAlpha *= al;
    nib(c, THM.trunk, r * 0.16); c.lineCap = 'round';
    sline(c, x, y + r * 0.72, x, y - r * 0.05);
    nib(c, THM.trunk, r * 0.09);
    sline(c, x, y + r * 0.05, x - r * 0.42, y - r * 0.38); sline(c, x, y + r * 0.05, x + r * 0.44, y - r * 0.34);
    sline(c, x, y - r * 0.05, x - r * 0.1, y - r * 0.55); sline(c, x + r * 0.2, y - r * 0.15, x + r * 0.2, y - r * 0.5);
    rect(c, '#9ac46a', x - r * 0.5, y + r * 0.7, r, r * 0.12);
    c.restore();
  };
  A.thaumatropeLeaves = function (c, x, y, r, al) {
    if (al <= 0) return;
    c.save(); c.globalAlpha *= al;
    c.fillStyle = THM.leafD; ell(c, x, y - r * 0.28, r * 0.62, r * 0.42);
    c.fillStyle = THM.leaf;
    circ(c, x - r * 0.32, y - r * 0.22, r * 0.3); circ(c, x + r * 0.32, y - r * 0.24, r * 0.3);
    circ(c, x, y - r * 0.45, r * 0.32); circ(c, x - r * 0.05, y - r * 0.1, r * 0.26);
    c.restore();
  };
  ITEM.thaumatrope = function (c, x, y) {
    var S = THM, cy = y + S.cy;
    shadow(c, x, y, 23, 4);
    /* the wooden stand and its two posts */
    rect(c, S.woodD, x - 22, y - 5, 44, 5); rect(c, S.wood, x - 22, y - 5, 44, 3.4); rect(c, S.woodL, x - 22, y - 5, 44, 1);
    [-1, 1].forEach(function (k) {
      var px = x + k * S.post;
      rect(c, S.woodD, px - 1.6, cy - 6, 3.2, (y - 5) - (cy - 6)); rect(c, S.wood, px - 1.6, cy - 6, 2, (y - 5) - (cy - 6));
      c.fillStyle = S.woodL; circ(c, px, cy - 6.5, 2.1);
      /* the string, from the post across to the disc's edge */
      nib(c, S.string, 0.8); sline(c, px - k * 1.2, cy, x + k * (S.r + 0.3), cy);
    });
  };
  A.thaumatropeLive = function (c, x, y, t) {
    var S = THM, W = A.thaumatropeAt(t), cy = y + S.cy, r = S.r;
    /* little turns in the strings, running along them as they twist */
    nib(c, 'rgba(150,130,100,0.7)', 0.7);
    [-1, 1].forEach(function (k) {
      for (var i = 0; i < 3; i++) {
        var f = ((i / 3 + W.ang / 6) % 1 + 1) % 1, sx = x + k * (r + 1 + f * (S.post - r - 3));
        sline(c, sx - 0.6, cy - 0.9, sx + 0.6, cy + 0.9);
      }
    });
    if (W.blend >= 1) {
      /* spinning fast: the whole disc, the two pictures as one */
      c.fillStyle = S.rim; circ(c, x, cy, r + 0.6);
      c.fillStyle = S.card; circ(c, x, cy, r - 0.4);
      A.thaumatropeTree(c, x, cy, r, 0.85); A.thaumatropeLeaves(c, x, cy, r, 0.85);
      c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, x, cy - r * 0.62, r * 0.7, r * 0.18);
      return;
    }
    /* turning slowly: one side faces out, as wide as ever and as tall as
       it is turned towards her; as it speeds up the other side shows through */
    var h = Math.max(0.08, W.face);
    c.save(); c.translate(x, cy); c.scale(1, h);
    c.fillStyle = S.rim; circ(c, 0, 0, r + 0.6);
    c.fillStyle = S.card; circ(c, 0, 0, r - 0.4);
    if (W.side > 0) { A.thaumatropeTree(c, 0, 0, r, 1); A.thaumatropeLeaves(c, 0, 0, r, W.blend * 0.85); }
    else { A.thaumatropeLeaves(c, 0, 0, r, 1); A.thaumatropeTree(c, 0, 0, r, W.blend * 0.85); }
    c.restore();
  };
  /* v1.410.1: after the world boats board, a model junk for her cottage,
     on a little wooden stand: over and over, its two sails are pulled up,
     their battens spreading out one panel at a time, held up for a while,
     then let down again, dropping back into a neat bundle on the deck
     (Wikipedia, Junk rig: battens span the full width of the sail and keep
     it from collapsing; reefing is very easy, as all that is needed is to
     ease the halyard, and the sail drops down into its lazy jacks; one
     writer, Paul Johnstone, thought the rig came from Austronesian peoples
     in Indonesia, as woven mats stiffened with bamboo). The stand, the
     hull and the masts are painted once (ITEM.modeljunk); the sails are
     drawn live (A.modelJunkLive), as A.modelJunkAt says. */
  var MJK = { period: 10, rise: 3, hold: 4.5, drop: 1.2, panels: 5,
    masts: [{ x: -6, h: 40, w: 22 }, { x: 13, h: 30, w: 16 }],
    wood: '#a8703f', woodD: '#7a4a26', hull: '#8a5a32', hullD: '#6a4022', sailA: '#c8703a', sailB: '#d8844c', batten: '#8a4222' };
  A.MODELJUNK = MJK;
  /* how far up its sails are at time t, from 0 (down on the deck) to 1 (all the way up) */
  A.modelJunkAt = function (t) {
    var S = MJK, tt = +t || 0; if (!isFinite(tt)) tt = 0;
    var p = ((tt % S.period) + S.period) % S.period, e = function (v) { return v * v * (3 - 2 * v); };
    if (p < S.rise) return { up: e(p / S.rise), phase: 'rise' };
    p -= S.rise; if (p < S.hold) return { up: 1, phase: 'hold' };
    p -= S.hold; if (p < S.drop) return { up: 1 - e(p / S.drop), phase: 'drop' };
    return { up: 0, phase: 'down' };
  };
  ITEM.modeljunk = function (c, x, y) {
    var S = MJK;
    shadow(c, x, y, 24, 4);
    /* the stand: a little plank with two cradles */
    rect(c, S.woodD, x - 22, y - 5, 44, 5); rect(c, S.wood, x - 22, y - 5, 44, 3.4);
    rect(c, S.woodD, x - 14, y - 10, 4, 6); rect(c, S.woodD, x + 10, y - 10, 4, 6);
    /* the hull, high at the stern on the left */
    c.fillStyle = S.hullD; c.beginPath(); c.moveTo(x - 24, y - 22); c.lineTo(x - 17, y - 16); c.lineTo(x + 20, y - 16); c.lineTo(x + 25, y - 20); c.lineTo(x + 18, y - 9); c.lineTo(x - 18, y - 9); c.closePath(); c.fill();
    rect(c, S.hull, x - 17, y - 16, 37, 2.4);
    /* the masts */
    S.masts.forEach(function (M) { rect(c, S.hullD, x + M.x - 0.8, y - 16 - M.h, 1.6, M.h); });
  };
  A.modelJunkLive = function (c, x, y, t) {
    var S = MJK, u = A.modelJunkAt(t).up, deck = y - 17;
    S.masts.forEach(function (M) {
      var mx = x + M.x, top = deck - 3 - (M.h - 5) * u, base = deck - 2, n = S.panels, ph = (base - top) / n, i;
      for (i = 0; i < n; i++) {
        var y0 = top + i * ph, fan = 0.9 + 0.1 * i / (n - 1), w = M.w * fan, x0 = mx - w * 0.32;
        c.fillStyle = i % 2 ? S.sailA : S.sailB; c.fillRect(x0, y0, w, Math.max(0.6, ph));
      }
      /* the battens, from the top yard down to the bundle on the deck */
      for (i = 0; i <= n; i++) {
        var yb = top + i * ph, fb = 0.9 + 0.1 * Math.min(i, n - 1) / (n - 1), wb = M.w * fb;
        rect(c, S.batten, mx - wb * 0.32, yb - 0.5, wb, 1);
      }
    });
  };
  /* v1.412.1: after the record trees board, a coast redwood sapling in a
     pot for her cottage. It grows a little each day from the day she gets
     it, for SAP.days days, each day a tier of needles taller, and sways a
     touch (still for less motion). The pot is painted once
     (ITEM.sapling); the tree is drawn live (A.saplingLive), as tall as
     A.saplingDays says (Wikipedia, Sequoia sempervirens: the species has
     produced the tallest living trees on Earth, the tallest Hyperion at
     116.22 m; its leaves take in water straight from fog). */
  var SAP = { days: 10, base: 10, per: 3.4, pot: '#c8703a', potD: '#a8562a', soil: '#6a4e34', bark: '#8a4a2a', n0: '#2a6a3a', n1: '#1e4e2c' };
  A.SAPLING = SAP;
  /* how many days it has grown since she got it, 0 to SAP.days, or null if she has not got one */
  A.saplingDays = function () {
    var d = GG.Save && GG.Save.data, h = d && d.home, since = h && h.since && h.since.sapling;
    if (since == null || !GG.Time) return null;
    var n = Math.floor((GG.Time.day || 0) - since);
    return isFinite(n) ? Math.max(0, Math.min(SAP.days, n)) : 0;
  };
  /* how tall the little tree stands above the soil after n days */
  A.saplingHeight = function (n) { var k = +n; if (!isFinite(k)) k = 0; k = Math.max(0, Math.min(SAP.days, k)); return SAP.base + SAP.per * k; };
  ITEM.sapling = function (c, x, y) {
    var S = SAP;
    shadow(c, x, y, 13, 3);
    c.fillStyle = S.potD; c.beginPath(); c.moveTo(x - 11, y - 14); c.lineTo(x + 11, y - 14); c.lineTo(x + 8, y); c.lineTo(x - 8, y); c.closePath(); c.fill();
    c.fillStyle = S.pot; c.beginPath(); c.moveTo(x - 11, y - 14); c.lineTo(x + 3, y - 14); c.lineTo(x + 1, y); c.lineTo(x - 8, y); c.closePath(); c.fill();
    rect(c, S.potD, x - 13, y - 17, 26, 4); rect(c, S.pot, x - 13, y - 17, 18, 2.4);
    c.fillStyle = S.soil; c.beginPath(); c.ellipse(x, y - 16, 10.5, 2, 0, 0, Math.PI * 2); c.fill();
  };
  A.saplingLive = function (c, x, y, t, still) {
    var S = SAP, n = still ? 5 : A.saplingDays(); if (n == null) n = 0;
    var h = A.saplingHeight(n), foot = y - 16, top = foot - h;
    var calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced());
    var sway = still || calm ? 0 : Math.sin((+t || 0) * 0.9) * 0.8;
    c.save(); c.lineCap = 'round';
    c.strokeStyle = S.bark; c.lineWidth = 1.6 + h * 0.03; c.beginPath(); c.moveTo(x, foot); c.lineTo(x + sway, top); c.stroke();
    /* a tier of needles for every few px of height, wide at the bottom and narrow at the top */
    var tiers = Math.max(2, Math.round(h / 5));
    for (var i = 0; i < tiers; i++) {
      var f = i / (tiers - 1), ty = foot - h * (0.3 + 0.7 * f), w = 3 + (1 - f) * (3 + h * 0.18), sx = x + sway * (0.3 + 0.7 * f);
      c.fillStyle = i % 2 ? S.n0 : S.n1; c.beginPath(); c.ellipse(sx, ty, w, 1.8 + (1 - f) * 0.8, 0, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = S.n0; c.beginPath(); c.ellipse(x + sway, top, 1.6, 2.6, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  };
  /* v1.415.1: after the chances board, a bean machine for her cottage: a
     little upright wooden board behind glass, with a funnel at the top,
     six rows of pegs and seven slots at the bottom. Beads drop one at a
     time through the funnel; at each peg a bead bounces left or right,
     each just as likely, so most end up in the middle slots and only a few
     at the edges, and the slots fill into a hump, a bell curve. When all
     BMC.beads have fallen, they empty out and it starts again (Wikipedia,
     Galton board: a vertical board with interleaved rows of pegs; beads
     dropped from the top bounce either left or right as they hit the pegs,
     with a chance of 0.5 each way on a level machine, and the bins fill
     into a pattern that comes close to a bell curve; it was first shown in
     1874). Which slot each bead lands in is set out once, in the shares of
     a fair six-row machine (1, 6, 15, 20, 15, 6 and 1 in 64), so the hump
     always comes out the same. The frame is painted once
     (ITEM.beanmachine); the beads are drawn live (A.beanMachineLive), as
     A.beanMachineAt says. */
  var BMC = { rows: 6, gap: 5, beads: 40, every: 0.3, fall: 1.6, hold: 2.6, counts: [1, 4, 9, 12, 9, 4, 1],
    wood: '#b07a46', woodD: '#7a4e2a', back: '#efe2c8', peg: '#8a6a4a', bead: '#d84a4a', beadL: '#f08a6a', glass: 'rgba(200,230,255,0.16)' };
  A.BEANMACHINE = BMC;
  /* each bead's slot and the way it takes, worked out once: a fixed shuffle */
  BMC.plan = (function () {
    var bins = [], seed = 12345, rnd = function () { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }, i, j;
    BMC.counts.forEach(function (n, b) { for (var k = 0; k < n; k++) bins.push(b); });
    for (i = bins.length - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); var tmp = bins[i]; bins[i] = bins[j]; bins[j] = tmp; }
    return bins.map(function (b) {
      var steps = [];
      for (var s = 0; s < BMC.rows; s++) steps.push(s < b ? 1 : 0);
      for (i = steps.length - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); var t2 = steps[i]; steps[i] = steps[j]; steps[j] = t2; }
      return { bin: b, steps: steps };
    });
  })();
  BMC.period = BMC.beads * BMC.every + BMC.fall + BMC.hold;
  /* at time t: which beads are falling, and where (from 0 at the funnel to 1 in its slot), and how many lie in each slot */
  A.beanMachineAt = function (t) {
    var S = BMC, tt = +t || 0; if (!isFinite(tt)) tt = 0;
    var p = ((tt % S.period) + S.period) % S.period, fill = [0, 0, 0, 0, 0, 0, 0], falling = [], i;
    for (i = 0; i < S.beads; i++) {
      var f = (p - i * S.every) / S.fall;
      if (f < 0) break;
      if (f >= 1) fill[S.plan[i].bin]++; else falling.push({ i: i, f: f });
    }
    return { fill: fill, falling: falling };
  };
  /* where a bead is, f of the way down, on the way plan[i] says: x across from the middle, y down from the funnel, in pegs */
  A.beanMachineSpot = function (i, f) {
    var S = BMC, P = S.plan[i] || S.plan[0], n = S.rows, ff = Math.max(0, Math.min(1, +f || 0)), d = ff * (n + 1.2), row = Math.floor(d), k = 0, s;
    for (s = 0; s < Math.min(row, n); s++) k += P.steps[s];
    var here = k - Math.min(row, n) / 2;
    if (row >= n) return { x: k - n / 2, y: d };
    var nxt = here + (P.steps[row] ? 0.5 : -0.5), u = d - row, e = u * u * (3 - 2 * u);
    return { x: here + (nxt - here) * e, y: d };
  };
  ITEM.beanmachine = function (c, x, y) {
    var S = BMC, g = S.gap, top = y - 60, i, j;
    shadow(c, x, y, 22, 4);
    /* the board and its frame */
    rect(c, S.woodD, x - 21, top - 2, 42, 58); rect(c, S.back, x - 18, top + 1, 36, 52);
    /* the funnel at the top */
    c.fillStyle = S.woodD; c.beginPath(); c.moveTo(x - 10, top + 1); c.lineTo(x - 2, top + 7); c.lineTo(x - 2, top + 9); c.lineTo(x - 4, top + 9); c.lineTo(x - 12, top + 2); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 10, top + 1); c.lineTo(x + 2, top + 7); c.lineTo(x + 2, top + 9); c.lineTo(x + 4, top + 9); c.lineTo(x + 12, top + 2); c.closePath(); c.fill();
    /* the pegs, in a triangle */
    c.fillStyle = S.peg;
    for (i = 0; i < S.rows; i++) for (j = 0; j <= i; j++) circ(c, x + (j - i / 2) * g, top + 13 + i * g, 0.9);
    /* the slots at the bottom */
    for (i = 0; i <= 7; i++) rect(c, '#b49674', x + (i - 3.5) * g - 0.4, y - 20, 0.8, 16);
    /* the base and the glass in front */
    rect(c, S.wood, x - 23, y - 5, 46, 5); rect(c, S.woodD, x - 23, y - 1.4, 46, 1.4);
    c.fillStyle = S.glass; c.fillRect(x - 18, top + 1, 36, 52);
  };
  A.beanMachineLive = function (c, x, y, t, still) {
    var S = BMC, g = S.gap, top = y - 60, i, k;
    var at = still ? { fill: S.counts.slice(), falling: [] } : A.beanMachineAt(t);
    /* the beads lying in the slots, a column each */
    for (i = 0; i < 7; i++) for (k = 0; k < at.fill[i]; k++) {
      var bx = x + (i - 3) * g, by = y - 6.4 - k * 1.1;
      c.fillStyle = S.bead; circ(c, bx, by, 1.25);
    }
    /* and the ones on their way down */
    at.falling.forEach(function (F) {
      var P = A.beanMachineSpot(F.i, F.f), bx = x + P.x * g, by = top + 9 + P.y * g * 1.0;
      if (by > y - 6.4 - at.fill[S.plan[F.i].bin] * 1.1) by = y - 6.4 - at.fill[S.plan[F.i].bin] * 1.1;
      c.fillStyle = S.bead; circ(c, bx, by, 1.3); c.fillStyle = S.beadL; circ(c, bx - 0.4, by - 0.4, 0.5);
    });
  };
  /* v1.417.1: after the knots board, a knotted plant hanger for her wall:
     a little wooden ring on a nail, and four cream cords tied in three rows
     of square knots, the same knot as the reef knot, which then part to
     hold a clay pot with a trailing green plant in it, and gather in a
     little knot and a tassel below. The whole hanger sways gently on its
     nail, and its trailing stems a little more (still for less motion).
     Knotting like this is called macrame (Wikipedia, Macrame: a textile
     made by knotting, not weaving or knitting; its main knots are the
     square knot, or reef knot, and forms of hitching; sailors made it
     while they were not busy at sea, and called it square knotting; in
     the 1970s it was used for wall hangings and plant hangers). The nail
     is painted once (ITEM.planthanger); the rest is drawn live
     (A.plantHangerLive). */
  var PHG = { nail: -67, ring: -62, cords: [-7.5, -2.5, 2.5, 7.5], rows: [-50, -44, -38],
    potTop: -26, potBot: -13, potW: 11, potWb: 8, gather: -9,
    cord: '#efe4cc', cordD: '#b8a888', pot: '#c8703f', potD: '#9a5028', potL: '#dc8a58', leaf: '#4f9a4a', leafL: '#6ab85a', wood: '#a8784a' };
  A.PLANT_HANGER = PHG;
  /* at time t: how far the hanger has swung on its nail (ang, radians) and
     how far its trailing stems swing (trail); both 0 for less motion */
  A.plantHangerAt = function (t) {
    var calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced()), tt = +t || 0;
    if (!isFinite(tt)) tt = 0;
    if (calm) return { ang: 0, trail: 0 };
    var ang = 0.045 * Math.sin(tt * 1.7) + 0.015 * Math.sin(tt * 0.63 + 1.1);
    return { ang: ang, trail: 0.12 * Math.sin(tt * 1.7 - 0.6) };
  };
  ITEM.planthanger = function (c, x, y) {
    c.fillStyle = 'rgba(60,35,15,0.14)'; circ(c, x + 0.6, y + PHG.nail + 0.8, 1.6);
    c.fillStyle = '#8a8a90'; circ(c, x, y + PHG.nail, 1.3);
  };
  /* one square knot, its middle at (x, y): a little bump over two cords */
  function squareKnot(c, x, y) {
    c.fillStyle = PHG.cordD; rr(c, x - 3.4, y - 1.9, 6.8, 3.8, 1.8);
    c.fillStyle = PHG.cord; rr(c, x - 2.9, y - 1.5, 5.8, 3, 1.4);
    nib(c, PHG.cordD, 0.4); sline(c, x, y - 1.3, x, y + 1.3);
  }
  function cordLine(c, pts) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    nib(c, PHG.cordD, 1.5); pen(c, pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke();
    nib(c, PHG.cord, 0.9); pen(c, pts[0][0], pts[0][1]); for (var j = 1; j < pts.length; j++) c.lineTo(pts[j][0], pts[j][1]); c.stroke();
  }
  /* a trailing stem from (x, y), hanging down and out to side d, swung by a */
  function trailStem(c, x, y, d, len, a) {
    var pts = [], k;
    for (k = 0; k <= 6; k++) { var u = k / 6; pts.push([x + d * (2 + u * 4.5) * Math.sin(u * 1.6) + Math.sin(a) * len * u * u, y + u * len]); }
    nib(c, '#3a7a3a', 0.7); pen(c, pts[0][0], pts[0][1]); for (k = 1; k < pts.length; k++) c.lineTo(pts[k][0], pts[k][1]); c.stroke();
    for (k = 1; k < pts.length; k++) { var side = k % 2 ? 1 : -1; c.fillStyle = k % 2 ? PHG.leaf : PHG.leafL; leafShape(c, pts[k][0], pts[k][1], 4.6, 2.4, Math.PI / 2 + side * 1.0 - d * 0.3 + a); }
  }
  A.plantHangerLive = function (c, x, y, t) {
    var S = PHG, M = A.plantHangerAt(t), ny = y + S.nail, i, k;
    c.save(); c.translate(x, ny); c.rotate(M.ang); c.translate(-x, -ny);
    var X = S.cords.map(function (d) { return x + d; }), r0 = y + S.rows[0], r1 = y + S.rows[1], r2 = y + S.rows[2];
    /* the ring on the nail */
    nib(c, S.wood, 1.3); c.beginPath(); c.arc(x, y + S.ring, 2.6, 0, TAU); c.stroke();
    /* the four cords, drawing together at each row's knots */
    var pt = y + S.potTop;
    cordLine(c, [[x - 1, y + S.ring + 2.4], [X[0], r0 - 4], [X[0] + 0.8, r0], [X[0], r1], [X[0] + 0.8, r2], [x - S.potW - 0.5, pt]]);
    cordLine(c, [[x + 1, y + S.ring + 2.4], [X[3], r0 - 4], [X[3] - 0.8, r0], [X[3], r1], [X[3] - 0.8, r2], [x + S.potW + 0.5, pt]]);
    cordLine(c, [[x - 0.4, y + S.ring + 2.6], [X[1], r0 - 4], [X[1] - 0.8, r0], [X[1] + 1.2, r1], [X[1] - 0.8, r2], [x - 4.5, pt]]);
    cordLine(c, [[x + 0.4, y + S.ring + 2.6], [X[2], r0 - 4], [X[2] + 0.8, r0], [X[2] - 1.2, r1], [X[2] + 0.8, r2], [x + 4.5, pt]]);
    squareKnot(c, x - 5, r0); squareKnot(c, x + 5, r0);
    squareKnot(c, x, r1);
    squareKnot(c, x - 5, r2); squareKnot(c, x + 5, r2);
    /* the plant's upright leaves, behind the pot's rim */
    var lv = [[-0.5, -2.3, 8], [0.5, -0.9, 8.5], [-2.5, -1.9, 6.5], [2.5, -1.2, 6.5], [0, -1.57, 9]];
    for (k = 0; k < lv.length; k++) { c.fillStyle = k % 2 ? S.leafL : S.leaf; leafShape(c, x + lv[k][0] * 2, pt - 0.5, lv[k][2], 2.6, lv[k][1] + M.trail * 0.3); }
    /* the clay pot, with its rim */
    c.fillStyle = S.pot; pen(c, x - S.potW, pt); c.lineTo(x + S.potW, pt); c.lineTo(x + S.potWb, y + S.potBot); c.lineTo(x - S.potWb, y + S.potBot); shut(c);
    c.fillStyle = S.potD; pen(c, x + S.potW - 3, pt); c.lineTo(x + S.potW, pt); c.lineTo(x + S.potWb, y + S.potBot); c.lineTo(x + S.potWb - 2.4, y + S.potBot); shut(c);
    c.fillStyle = S.potL; rr(c, x - S.potW - 1, pt - 1.5, 2 * S.potW + 2, 3.4, 1);
    /* the cords on the front of the pot, meeting below it */
    var gy = y + S.gather;
    cordLine(c, [[x - S.potW - 0.5, pt], [x - S.potWb - 0.8, y + S.potBot], [x - 1, gy]]);
    cordLine(c, [[x + S.potW + 0.5, pt], [x + S.potWb + 0.8, y + S.potBot], [x + 1, gy]]);
    cordLine(c, [[x - 4.5, pt], [x - 3.2, y + S.potBot + 0.5], [x - 0.5, gy]]);
    cordLine(c, [[x + 4.5, pt], [x + 3.2, y + S.potBot + 0.5], [x + 0.5, gy]]);
    /* the stems trailing over the rim */
    trailStem(c, x - S.potW + 1, pt, -1, 13, M.trail);
    trailStem(c, x + S.potW - 1, pt, 1, 9, M.trail);
    /* the knot that gathers the cords, and the tassel */
    c.fillStyle = S.cordD; rr(c, x - 2.6, gy - 1.2, 5.2, 3.6, 1.4); c.fillStyle = S.cord; rr(c, x - 2.1, gy - 0.8, 4.2, 2.8, 1.1);
    for (i = -3; i <= 3; i++) cordLine(c, [[x + i * 0.4, gy + 2.2], [x + i * 0.75, y - 1.2]]);
    c.restore();
  };
  /* v1.418.1: after the famous gardens board, a pot of tulips for her
     cottage: a white pot with a blue pattern, and five tulips, red, yellow,
     pink, orange and purple, among their long leaves. Through the morning,
     as the day warms, the flowers open wide, showing the dark middle and
     its six stamens; through the evening, as it cools, they close up again
     into tight cups, and stay shut all night; and they sway a touch (still
     for less motion). Some tulips really open and close with the warmth
     (Wikipedia, Thermonasty: flower opening in certain crocus and tulip
     species is thermonastic, a signal for opening and closing with rising
     and falling temperatures; Tulipa: a tulip flower has six tepals and
     six stamens, and tulips bloom in spring). The pot is painted once
     (ITEM.tulippot); the tulips are drawn live (A.tulipPotLive), as open
     as A.tulipPotOpen says for the garden's time. */
  var TUL = { pot: '#f6f4ee', potD: '#d8d8e0', blue: '#3a5ab8', stem: '#3a8a3a', leaf: '#4a9a3a', leafL: '#6ab85a', mid: '#3a2a3a', anther: '#2a2028',
    flowers: [{ dx: -7, h: 16, col: '#e84a5a', d: '#b82a3a' }, { dx: -3, h: 22, col: '#f0d23a', d: '#c8a82a' }, { dx: 1, h: 19, col: '#e87ab8', d: '#c0508e' }, { dx: 5, h: 23, col: '#f08a3a', d: '#c8682a' }, { dx: 8.5, h: 15, col: '#9a6ad8', d: '#7448b0' }] };
  A.TULIP_POT = TUL;
  /* how open the tulips are, from 0 (shut) to 1 (wide open), at m minutes
     past midnight: they open from 7 to 10 in the morning, stay open, close
     from half past 4 to half past 7 in the evening, and stay shut at night */
  A.tulipPotOpen = function (m) {
    var mm = +m; if (!isFinite(mm)) mm = 12 * 60;
    mm = ((mm % 1440) + 1440) % 1440;
    var s = function (u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
    if (mm < 420 || mm >= 1170) return 0;
    if (mm < 600) return s((mm - 420) / 180);
    if (mm < 990) return 1;
    return 1 - s((mm - 990) / 180);
  };
  ITEM.tulippot = function (c, x, y) {
    shadow(c, x, y, 12, 3);
    var S = TUL;
    c.fillStyle = S.pot; pen(c, x - 9, y - 16); c.lineTo(x + 9, y - 16); c.lineTo(x + 7, y - 1); c.quadraticCurveTo(x, y + 1, x - 7, y - 1); shut(c);
    c.fillStyle = S.potD; pen(c, x + 5, y - 16); c.lineTo(x + 9, y - 16); c.lineTo(x + 7, y - 1); c.lineTo(x + 4, y - 0.5); shut(c);
    c.fillStyle = S.pot; rr(c, x - 10.5, y - 18, 21, 3.4, 1.4);
    /* its blue pattern: a band with little flowers round it */
    c.fillStyle = S.blue; c.fillRect(x - 8.6, y - 13.6, 17.2, 1.2); c.fillRect(x - 7.6, y - 4.4, 15.2, 1);
    for (var i = -1; i <= 1; i++) { c.fillStyle = S.blue; circ(c, x + i * 5, y - 9, 1.6); c.fillStyle = S.pot; circ(c, x + i * 5, y - 9, 0.6); }
  };
  /* one tulip flower, its foot at (x, y), opened by o (0 to 1) */
  function tulipHead(c, x, y, F, o) {
    var w = 2.6 + o * 3.4, h = 5.6 - o * 1.8, sp = o * 0.9;
    /* the back tepals, then the middle when open, then the front ones */
    c.fillStyle = F.d;
    c.save(); c.translate(x, y); c.rotate(-sp * 0.5); ell(c, -w * 0.35, -h * 0.55, w * 0.42, h * 0.6, -sp * 0.6); c.restore();
    c.save(); c.translate(x, y); c.rotate(sp * 0.5); ell(c, w * 0.35, -h * 0.55, w * 0.42, h * 0.6, sp * 0.6); c.restore();
    if (o > 0.25) {
      c.fillStyle = '#f6e27a'; c.globalAlpha *= Math.min(1, (o - 0.25) / 0.4); ell(c, x, y - h * 0.62, w * 0.42, h * 0.26);
      c.fillStyle = TUL.anther; for (var k = 0; k < 6; k++) { var a = Math.PI + k * Math.PI / 5; circ(c, x + Math.cos(a) * w * 0.3, y - h * 0.62 + Math.sin(a) * h * 0.16, 0.34); }
      c.globalAlpha /= Math.min(1, (o - 0.25) / 0.4);
    }
    c.fillStyle = F.col;
    c.save(); c.translate(x, y); c.rotate(-sp); ell(c, -w * 0.3, -h * 0.4, w * 0.36, h * 0.52, -sp * 0.4); c.restore();
    c.save(); c.translate(x, y); c.rotate(sp); ell(c, w * 0.3, -h * 0.4, w * 0.36, h * 0.52, sp * 0.4); c.restore();
    if (o < 0.6) { ell(c, x, -0 + y - h * 0.46, w * 0.36 * (1 - o), h * 0.5); }
  }
  A.tulipPotLive = function (c, x, y, t, still) {
    var S = TUL, o = still ? 1 : A.tulipPotOpen(GG.Time ? GG.Time.minutes : 720);
    var calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced());
    var sway = still || calm ? 0 : Math.sin((+t || 0) * 1.1) * 0.7, top = y - 17;
    c.save(); c.lineCap = 'round';
    /* the long leaves, from the pot */
    var LV = [[-6, -10, 11, -0.5], [6, 10, 10, 0.5], [-2, -6, 13, -0.2], [3, 7, 12, 0.25]];
    for (var i = 0; i < LV.length; i++) { var L = LV[i]; c.fillStyle = i % 2 ? S.leafL : S.leaf; pen(c, x + L[0] - 1.6, top); c.quadraticCurveTo(x + L[1] * 0.6, top - L[2] * 0.6, x + L[1] + sway * 0.5, top - L[2]); c.quadraticCurveTo(x + L[1] * 0.4, top - L[2] * 0.4, x + L[0] + 1.6, top); shut(c); }
    /* the stems and their flowers */
    for (i = 0; i < S.flowers.length; i++) {
      var F = S.flowers[i], fx = x + F.dx + sway * (F.h / 30), fy = top - F.h;
      nib(c, S.stem, 1.1); pen(c, x + F.dx * 0.6, top); c.quadraticCurveTo(x + F.dx * 0.8, top - F.h * 0.6, fx, fy); c.stroke();
      tulipHead(c, fx, fy + 0.5, F, o);
    }
    c.restore();
  };
  /* v1.420.1: after the chemists board, a periodic table for her wall: a
     paper poster with all 118 elements as little squares in their places,
     18 columns wide, coloured by block (the s-block's two columns on the
     left, with helium, an s element, at the far right of the top row; the
     d-block's ten in the middle; the p-block's six on the right; and the
     f-block's fourteen, La to Yb and Ac to No, in two rows below). A soft
     light goes through them one by one, in order of atomic number, along
     each row and on to the next, down to the two rows below after barium
     and radium and back up again, then rests a moment and starts over
     (still for less motion) (Wikipedia, Periodic table: in the standard
     table the elements are listed in order of increasing atomic number;
     the groups are numbered 1 to 18; 118 elements are known; elements in
     the same group tend to show similar chemical characteristics; for
     reasons of space the f-block elements are cut out and put below the
     main body, which takes the columns from 32 to 18; Block (periodic
     table): the s-block is on the left, the p-block on the right, the
     d-block is groups 3 to 12, and the f-block, La to Yb and Ac to No, is
     a footnote below; helium is an s element, though it sits in group 18).
     The poster is painted once (ITEM.ptable); the light is drawn over it
     (A.ptableLive), on the square that A.ptableAt gives for the time. */
  var PTB = { s: '#f4a4ac', p: '#f4dc7a', d: '#9cc8f0', f: '#a8dc9c', sL: '#d8384c', pL: '#d89a10', dL: '#2a6ac8', fL: '#2a9a3e',
    paper: '#fbf8ef', edge: '#cfc6ae', pin: '#5a8ad8', pitch: 2.95, cell: 2.5, y0: -36, fgap: 1.4, step: 0.25, rest: 2.5, cells: [] };
  PTB.x0 = -(17 * PTB.pitch + PTB.cell) / 2;
  (function () {
    var C = PTB.cells, r, k;
    function add(row, col, b) { C.push({ row: row, col: col, b: b }); }
    add(0, 0, 's'); add(0, 17, 's');
    for (r = 1; r <= 2; r++) { add(r, 0, 's'); add(r, 1, 's'); for (k = 12; k < 18; k++) add(r, k, 'p'); }
    for (r = 3; r <= 4; r++) { add(r, 0, 's'); add(r, 1, 's'); for (k = 2; k < 12; k++) add(r, k, 'd'); for (k = 12; k < 18; k++) add(r, k, 'p'); }
    for (r = 5; r <= 6; r++) { add(r, 0, 's'); add(r, 1, 's'); for (k = 0; k < 14; k++) add(r + 2, k + 2, 'f'); for (k = 2; k < 12; k++) add(r, k, 'd'); for (k = 12; k < 18; k++) add(r, k, 'p'); }
  })();
  A.PTABLE = PTB;
  /* where element z's square is, from the poster's foot (x, y) */
  A.ptableCell = function (z) {
    var S = PTB, q = S.cells[Math.max(1, Math.min(S.cells.length, Math.round(+z) || 1)) - 1];
    return { x: S.x0 + q.col * S.pitch, y: S.y0 + q.row * S.pitch + (q.row >= 7 ? S.fgap : 0), b: q.b, row: q.row, col: q.col };
  };
  /* which element is lit at time t (0 while it rests, and always 0 for less motion), and how far into its turn */
  A.ptableAt = function (t) {
    var S = PTB, n = S.cells.length, per = n * S.step + S.rest, u = +t || 0;
    if (!isFinite(u)) u = 0;
    if (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced()) return { z: 0, fade: 0 };
    u = ((u % per) + per) % per;
    var i = Math.floor(u / S.step);
    if (i >= n) return { z: 0, fade: 0 };
    return { z: i + 1, fade: u / S.step - i };
  };
  ITEM.ptable = function (c, x, y) {
    var S = PTB, i, p;
    rect(c, 'rgba(0,0,0,0.12)', x - 27, y - 41, 56, 40);
    c.fillStyle = S.paper; rr(c, x - 28, y - 42, 56, 40, 1.2);
    nib(c, S.edge, 0.6); GG.roundRect(c, x - 28, y - 42, 56, 40, 1.2); c.stroke();
    for (i = 1; i <= S.cells.length; i++) { p = A.ptableCell(i); rect(c, S[p.b], x + p.x, y + p.y, S.cell, S.cell); }
    c.fillStyle = S.pin; circ(c, x - 25.5, y - 39.5, 1.3); circ(c, x + 25.5, y - 39.5, 1.3);
  };
  A.ptableLive = function (c, x, y, t) {
    var S = PTB, M = A.ptableAt(t);
    if (!M.z) return;
    function lit(z, a) {
      if (a <= 0.01) return;
      var p = A.ptableCell(z), col = S[p.b + 'L'], cx = x + p.x + S.cell / 2, cy = y + p.y + S.cell / 2, R = S.cell * 1.9;
      var g = c.createRadialGradient(cx, cy, 0, cx, cy, R);
      g.addColorStop(0, 'rgba(255,250,220,' + (0.85 * a).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,250,220,0)');
      c.fillStyle = g; circ(c, cx, cy, R);
      c.globalAlpha = a; rect(c, col, x + p.x - 0.4, y + p.y - 0.4, S.cell + 0.8, S.cell + 0.8); c.globalAlpha = 1;
    }
    if (M.z > 1) lit(M.z - 1, 1 - M.fade);
    lit(M.z, Math.min(1, 0.3 + M.fade * 2));
  };
  /* v1.421.1: after the famous tunnels board, an ant farm for her
     cottage: two panes of glass in a little wooden frame on a stand, with
     sand between them and a little colony of ants inside. Each day for
     ANT.days days from the day she gets it, the ants dig their tunnels and
     rooms a little further (A.antFarmDays, as the sapling grows); they walk
     along the tunnels they have dug, and carry tiny bits of sand up to the
     top, where a little hill grows by the way in; still for less motion
     (Wikipedia, Formicarium: an ant farm, made for watching ant colonies
     and how ants behave; it is made thin enough that the tunnels and
     hollows the ants make can be seen; Charles Janet, a French
     entomologist, came up with it, a nest between two panes of glass, and
     showed it at the Exposition Universelle in Paris in 1900; Ant colony:
     workers carry tiny bits of dirt and pebbles in their mandibles and put
     them near the way out, and pile sand or soil outside the entrance into
     a mound). The frame, glass and sand are painted once (ITEM.antfarm);
     the tunnels, the hill and the ants are drawn live (A.antFarmLive). */
  var ANT = { days: 10, sand: '#e6cc92', sandD: '#d2b47a', tun: '#8a6440', room: '#7a5636', wood: '#a8784a', woodD: '#7a5432', glass: 'rgba(210,235,255,0.14)', ant: '#2a1e1a',
    top: -32, door: 4,
    /* the tunnels, in the order they are dug: each a line [x0, y0, x1, y1], and some end in a room */
    segs: [[4, -32, 6, -27], [6, -27, 3, -22], [3, -22, -5, -20], [3, -22, 8, -17], [-5, -20, -10, -15], [8, -17, 12, -13], [8, -17, 2, -14], [-10, -15, -12, -10], [2, -14, -3, -11], [12, -13, 15, -9], [-3, -11, -5, -8], [-12, -10, -15, -8]],
    rooms: { 2: [-8, -20, 3.2, 1.7], 5: [13, -12.5, 2.8, 1.6], 7: [-12.5, -9.5, 3, 1.6], 9: [15.5, -8.6, 2.6, 1.4], 10: [-6, -7.8, 3.2, 1.6] },
    /* the ants' ways, from the way in down to a room: each a list of the tunnels they follow */
    ways: [[0, 1, 2], [0, 1, 3, 5], [0, 1, 2, 4, 7], [0, 1, 3, 6, 8, 10], [0, 1, 3, 5, 9], [0, 1, 2, 4, 7, 11]], ants: 7 };
  A.ANTFARM = ANT;
  /* how many days the ants have dug since she got it, 0 to ANT.days, or null if she has not got one */
  A.antFarmDays = function () {
    var d = GG.Save && GG.Save.data, h = d && d.home, since = h && h.since && h.since.antfarm;
    if (since == null || !GG.Time) return null;
    var n = Math.floor((GG.Time.day || 0) - since);
    return isFinite(n) ? Math.max(0, Math.min(ANT.days, n)) : 0;
  };
  /* how many of the tunnels are dug after n days: two on the first day, all of them after ANT.days */
  A.antFarmDug = function (n) { var k = +n; if (!isFinite(k)) k = 0; k = Math.max(0, Math.min(ANT.days, k)); return Math.round(2 + (ANT.segs.length - 2) * k / ANT.days); };
  /* where ant i is at time t, with dug tunnels dug: on a way that is all dug, going down and coming back up, or on the top */
  A.antFarmAnt = function (i, t, dug) {
    var S = ANT, u = +t || 0; if (!isFinite(u)) u = 0;
    if (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced()) u = 0;
    var open = S.ways.filter(function (w) { return w.every(function (s) { return s < dug; }); });
    if (i >= S.ants - 2 || !open.length) {
      /* walking to and fro on the top of the sand */
      var q = ((u * 0.07 + i * 0.31) % 1 + 1) % 1, side = q < 0.5 ? q * 2 : 2 - q * 2;
      return { x: -15 + side * 30, y: S.top, up: true, carry: false, dir: q < 0.5 ? 1 : -1 };
    }
    var way = open[i % open.length], len = 0, L = way.map(function (s) { var g = S.segs[s], l = Math.hypot(g[2] - g[0], g[3] - g[1]); len += l; return l; });
    var p = ((u * 0.06 + i * 0.27) % 1 + 1) % 1, down = p < 0.5, along = (down ? p * 2 : 2 - p * 2) * len, k = 0;
    while (k < way.length - 1 && along > L[k]) { along -= L[k]; k++; }
    var g = S.segs[way[k]], f = L[k] ? Math.min(1, along / L[k]) : 0;
    /* coming back up, it carries a bit of sand to the top */
    return { x: g[0] + (g[2] - g[0]) * f, y: g[1] + (g[3] - g[1]) * f, up: false, carry: !down, dir: (g[2] - g[0]) * (down ? 1 : -1) >= 0 ? 1 : -1 };
  };
  ITEM.antfarm = function (c, x, y) {
    var S = ANT;
    shadow(c, x, y, 20, 3.4);
    /* its stand and frame */
    rect(c, S.woodD, x - 20, y - 4, 40, 4); rect(c, S.wood, x - 19, y - 5, 38, 2);
    rect(c, S.woodD, x - 20, y - 40, 3, 36); rect(c, S.woodD, x + 17, y - 40, 3, 36); rect(c, S.wood, x - 20, y - 41, 40, 3);
    /* the sand between the panes, a little darker lower down */
    rect(c, S.sand, x - 17, y + S.top, 34, y - 5 - (y + S.top));
    rect(c, S.sandD, x - 17, y - 14, 34, 9);
    c.fillStyle = 'rgba(255,255,255,0.35)';
    for (var i = 0; i < 18; i++) circ(c, x - 15 + (i * 37 % 31), y + S.top + 3 + (i * 23 % 24), 0.45);
  };
  A.antFarmLive = function (c, x, y, t, still) {
    var S = ANT, n = still ? 5 : A.antFarmDays(); if (n == null) n = 0;
    var dug = A.antFarmDug(n), i;
    c.save(); c.lineCap = 'round';
    /* the hill of sand by the way in, bigger as more is dug */
    var hh = 0.8 + 0.28 * n;
    c.fillStyle = S.sandD; c.beginPath(); c.moveTo(x + S.door - 6, y + S.top); c.quadraticCurveTo(x + S.door, y + S.top - hh * 2, x + S.door + 6, y + S.top); c.closePath(); c.fill();
    /* the tunnels and rooms dug so far */
    c.strokeStyle = S.tun; c.lineWidth = 2;
    for (i = 0; i < dug; i++) { var g = S.segs[i]; c.beginPath(); c.moveTo(x + g[0], y + g[1]); c.lineTo(x + g[2], y + g[3]); c.stroke(); }
    c.fillStyle = S.room;
    Object.keys(S.rooms).forEach(function (k) { if (+k < dug) { var r = S.rooms[k]; c.beginPath(); c.ellipse(x + r[0], y + r[1], r[2], r[3], 0, 0, Math.PI * 2); c.fill(); } });
    /* the ants */
    for (i = 0; i < S.ants; i++) {
      var m = A.antFarmAnt(i, still ? 0 : t, dug), ax = x + m.x, ay = y + m.y - (m.up ? 0.9 : 0);
      c.fillStyle = S.ant;
      circ(c, ax - m.dir * 1.1, ay, 0.62); circ(c, ax, ay, 0.45); circ(c, ax + m.dir * 0.9, ay, 0.5);
      c.strokeStyle = S.ant; c.lineWidth = 0.3;
      for (var k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(ax + k * 0.4, ay); c.lineTo(ax + k * 0.6, ay + 0.9); c.stroke(); }
      if (m.carry) { c.fillStyle = '#f4e0a8'; circ(c, ax + m.dir * 1.7, ay - 0.2, 0.45); }
    }
    /* the glass over it all */
    c.fillStyle = S.glass; c.fillRect(x - 17, y - 38, 34, 33);
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x - 15, y - 37, 1.4, 30);
    c.restore();
  };
  /* v1.422.1: after the navigation board, a ship's compass for her
     cottage: a brass bowl in a little wooden box, hung in a gimbal ring so
     it stays level, with a compass card floating in liquid inside, its
     north point in red. Now and then the card swings and, slowed by the
     liquid, settles back on north, away from her, the way north lies on
     the garden map; still for less motion (Wikipedia, Edward Samuel
     Ritchie: by 1860 he had a patent for the first successful liquid-filled
     marine compass, the first big step forward for the compass in several
     hundred years; the liquid damps the card, and with its gimbals it
     stayed steady as the deck pitched and rolled; a floating card of
     nearly the same weight as the liquid; it soon became a US Navy
     standard; Binnacle: the waist-high stand on a ship's deck, in front of
     the person steering, that holds the compass, mounted in gimbals to
     keep it level while the ship pitched and rolled; the word comes,
     through French, from the Latin habitaculum, a little dwelling). The
     box, ring and bowl are painted once (ITEM.shipcompass); the card is
     drawn live (A.shipCompassLive). */
  var SHC = { wood: '#8a5a34', woodD: '#5e3c22', woodL: '#a8744a', brass: '#d4a640', brassD: '#9a7424', brassL: '#f0cc70', card: '#f6efd8', ink: '#4a5674', red: '#d23a3a',
    cy: -15, rx: 10.5, ry: 4.2, every: 30 };
  A.SHIPCOMPASS = SHC;
  /* how far the card is turned from north, in radians, at time t: every
     SHC.every seconds it swings out and the liquid slows it back to north */
  A.shipCompassAngle = function (t) {
    var u = +t || 0; if (!isFinite(u)) u = 0;
    if (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced()) return 0;
    var p = ((u % SHC.every) + SHC.every) % SHC.every;
    return 0.9 * Math.exp(-p * 0.55) * Math.sin(p * 2.2);
  };
  /* a point on the card, at angle a round it (0 is north, away from her) and r out from its middle */
  function shcAt(x, y, a, r) { return [x + Math.sin(a) * r * SHC.rx, y - Math.cos(a) * r * SHC.ry]; }
  ITEM.shipcompass = function (c, x, y) {
    var S = SHC, cy = y + S.cy;
    shadow(c, x, y, 16, 3);
    /* the box: its front, and its top going back */
    c.fillStyle = S.woodD; c.fillRect(x - 15, y - 12, 30, 12);
    c.fillStyle = S.wood; c.fillRect(x - 14, y - 11, 28, 10);
    c.fillStyle = S.woodL; pen(c, x - 15, y - 12); c.lineTo(x + 15, y - 12); c.lineTo(x + 13, y - 19); c.lineTo(x - 13, y - 19); shut(c);
    /* the gimbal ring, on its two pins, and the brass bowl hung in it */
    c.fillStyle = S.brassD; c.fillRect(x - 15, cy - 1, 3, 2.4); c.fillRect(x + 12, cy - 1, 3, 2.4);
    c.strokeStyle = S.brass; c.lineWidth = 1.6; c.beginPath(); c.ellipse(x, cy, S.rx + 2.4, S.ry + 1.4, 0, 0, Math.PI * 2); c.stroke();
    c.fillStyle = S.brassD; c.beginPath(); c.ellipse(x, cy + 0.6, S.rx + 0.8, S.ry + 0.9, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = S.brass; c.beginPath(); c.ellipse(x, cy, S.rx + 0.6, S.ry + 0.6, 0, 0, Math.PI * 2); c.fill();
  };
  A.shipCompassLive = function (c, x, y, t, still) {
    var S = SHC, cy = y + S.cy, a = still ? 0 : A.shipCompassAngle(t), i, p, q, r;
    c.save();
    /* the card, floating in its bowl */
    c.fillStyle = S.card; c.beginPath(); c.ellipse(x, cy, S.rx, S.ry, 0, 0, Math.PI * 2); c.fill();
    /* its eight points, the four big ones in blue and north in red */
    for (i = 7; i >= 0; i--) {
      var pa = a + i * Math.PI / 4, L = i % 2 ? 0.55 : 0.9, w = 0.16;
      p = shcAt(x, cy, pa, L); q = shcAt(x, cy, pa + Math.PI / 2, w); r = shcAt(x, cy, pa - Math.PI / 2, w);
      c.fillStyle = i === 0 ? S.red : i % 2 ? '#c8b890' : S.ink;
      pen(c, p[0], p[1]); c.lineTo(q[0], q[1]); c.lineTo(r[0], r[1]); shut(c);
    }
    c.fillStyle = S.brassL; circ(c, x, cy, 0.9);
    /* the liquid's shine, and the glass over it */
    c.fillStyle = 'rgba(200,230,255,0.18)'; c.beginPath(); c.ellipse(x, cy, S.rx, S.ry, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.45)'; c.beginPath(); c.ellipse(x - 4, cy - 2, 3.2, 0.8, -0.15, 0, Math.PI * 2); c.fill();
    /* the little mark at the front of the bowl, the way the ship would go */
    c.fillStyle = S.woodD; c.fillRect(x - 0.5, cy + S.ry - 1.4, 1, 1.8);
    c.restore();
  };
  /* v1.423.1: after the composers board, a four seasons picture for her
     wall: a painting of a tree on a hill in a gold frame, in whatever
     season it is now (spring from March, summer from June, autumn from
     September and winter from December, as the snow in her garden goes).
     In spring two little birds sing in it, in summer a warm sun shines, in
     autumn leaves drift down, and in winter snow falls; still for less
     motion (Wikipedia, The Four Seasons (Vivaldi): four violin concertos,
     published in 1725, each picturing a season, with singing birds of
     different kinds, storms and frozen landscapes, and the sonnets that
     go with them may be by Vivaldi himself). The frame is painted once
     (ITEM.seasonspic); the season's picture is drawn live
     (A.seasonsPicLive). */
  var SSP = { frame: '#c89a3a', frameD: '#8a6424', frameL: '#f0cc70', mat: '#f6efd8', trunk: '#7a5434',
    sky: ['#cfe8f4', '#9ad0f4', '#f0dcb4', '#dfe6ee'], hill: ['#9ad06a', '#5aa84a', '#c8a050', '#ffffff'], crown: ['#a8dc7a', '#3e9a3e', '#e08a2e', null],
    x0: -20, y0: -36, w: 40, h: 30 };
  A.SEASONSPIC = SSP;
  /* the season now: 0 spring, 1 summer, 2 autumn, 3 winter, from the month (0 is January) */
  A.seasonsPicSeason = function (month) {
    var m = month == null ? new Date().getMonth() : +month;
    if (!isFinite(m)) m = 0;
    m = ((Math.floor(m) % 12) + 12) % 12;
    var s = m === 11 || m <= 1 ? 3 : m <= 4 ? 0 : m <= 7 ? 1 : 2;
    var f = GG.Snow && GG.Snow.force;
    if (month == null && f === true) s = 3;
    if (month == null && f === false && s === 3) s = 0;
    return s;
  };
  ITEM.seasonspic = function (c, x, y) {
    var S = SSP;
    rect(c, 'rgba(0,0,0,0.12)', x - 22, y - 38, 48, 40);
    rect(c, S.frameD, x - 24, y - 40, 48, 40);
    rect(c, S.frame, x - 23, y - 39, 46, 38);
    rect(c, S.frameL, x - 23, y - 39, 46, 1.4);
    rect(c, S.mat, x + S.x0 - 1, y + S.y0 - 1, S.w + 2, S.h + 2);
    /* a little plate below the painting */
    rect(c, S.frameL, x - 6, y - 4.4, 12, 2.2);
  };
  A.seasonsPicLive = function (c, x, y, t, still, month) {
    var S = SSP, k = A.seasonsPicSeason(month), u = still ? 0 : +t || 0, i;
    if (!isFinite(u) || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) u = 0;
    var X = x + S.x0, Y = y + S.y0, W = S.w, H = S.h;
    c.save(); c.beginPath(); c.rect(X, Y, W, H); c.clip();
    c.fillStyle = S.sky[k]; c.fillRect(X, Y, W, H);
    if (k === 1) { c.fillStyle = 'rgba(255,220,90,0.4)'; circ(c, X + 32, Y + 7, 6); c.fillStyle = '#ffd03a'; circ(c, X + 32, Y + 7, 3.6); }
    /* the hill */
    c.fillStyle = S.hill[k]; c.beginPath(); c.moveTo(X, Y + H); c.lineTo(X, Y + 22); c.quadraticCurveTo(X + 20, Y + 15, X + W, Y + 23); c.lineTo(X + W, Y + H); c.closePath(); c.fill();
    /* the tree */
    var tx = X + 15, ty = Y + 21;
    c.fillStyle = S.trunk; c.fillRect(tx - 1.2, ty - 9, 2.4, 10);
    c.strokeStyle = S.trunk; c.lineWidth = 1; c.lineCap = 'round';
    c.beginPath(); c.moveTo(tx, ty - 6); c.lineTo(tx - 5, ty - 11); c.moveTo(tx, ty - 7); c.lineTo(tx + 5, ty - 12); c.moveTo(tx, ty - 9); c.lineTo(tx + 0.5, ty - 14); c.stroke();
    if (S.crown[k]) {
      c.fillStyle = S.crown[k]; circ(c, tx, ty - 13, 6.4); circ(c, tx - 5, ty - 10, 4.6); circ(c, tx + 5, ty - 10.5, 4.6);
      if (k === 0) { c.fillStyle = '#ffd0e0'; [[-3, -15], [3, -12], [-6, -9], [5, -9], [0, -10]].forEach(function (P) { circ(c, tx + P[0], ty + P[1], 0.9); }); }
      if (k === 2) { c.fillStyle = '#c85a2a'; [[-3, -14], [4, -11], [-5, -9]].forEach(function (P) { circ(c, tx + P[0], ty + P[1], 1.2); }); }
    } else {
      c.fillStyle = '#ffffff'; [[-2.6, -8.6, 1.9, -0.75], [2.6, -9.6, 1.9, 0.8], [0.3, -13.6, 1, 0]].forEach(function (B) { c.beginPath(); c.ellipse(tx + B[0], ty + B[1] - 0.6, B[2], 0.5, B[3], 0, Math.PI * 2); c.fill(); });
    }
    if (k === 0) {
      /* two little birds singing on the hill, a note now and then */
      for (i = 0; i < 2; i++) {
        var bx = X + 27 + i * 7, by = Y + 19.5 - i * 0.8, hop = still ? 0 : Math.max(0, Math.sin(u * 2.4 + i * 1.9)) * 0.8;
        c.fillStyle = i ? '#c84a3a' : '#4a6aa8'; c.beginPath(); c.ellipse(bx, by - hop, 1.9, 1.3, 0, 0, Math.PI * 2); c.fill(); circ(c, bx + 1.5, by - 1.1 - hop, 0.95);
        c.fillStyle = '#f0b040'; c.beginPath(); c.moveTo(bx + 2.4, by - 1.2 - hop); c.lineTo(bx + 3.4, by - 0.9 - hop); c.lineTo(bx + 2.4, by - 0.6 - hop); c.fill();
        var nt = ((u * 0.6 + i * 0.5) % 1 + 1) % 1;
        if (!still && u && nt < 0.6) { c.globalAlpha = 1 - nt / 0.6; c.fillStyle = '#2e3440'; c.beginPath(); c.ellipse(bx + 3 + nt * 3, by - 4 - nt * 5, 0.8, 0.6, -0.4, 0, Math.PI * 2); c.fill(); c.fillRect(bx + 3.6 + nt * 3, by - 7 - nt * 5, 0.3, 3); c.globalAlpha = 1; }
      }
    } else if (k === 2) {
      /* leaves drifting down */
      for (i = 0; i < 4; i++) {
        var p = ((u * 0.12 + i * 0.27) % 1 + 1) % 1, lx = tx - 4 + i * 5 + Math.sin(u * 1.3 + i) * 2, ly = ty - 10 + p * 14;
        c.fillStyle = i % 2 ? '#e08a2e' : '#c85a2a'; c.beginPath(); c.ellipse(lx, ly, 1.1, 0.6, Math.sin(u + i), 0, Math.PI * 2); c.fill();
      }
    } else if (k === 3) {
      /* snow falling */
      c.fillStyle = '#ffffff';
      for (i = 0; i < 10; i++) { var q = ((u * 0.1 + i * 0.137) % 1 + 1) % 1; circ(c, X + 2 + (i * 7.3) % (W - 4) + Math.sin(u + i) * 0.8, Y + q * H, 0.7); }
    }
    c.restore();
  };
  /* v1.425.1: after the painters board, a dot painting for her wall: a
     picture in a gold frame made only of tiny dots of colour side by
     side, in Seurat's way, which is painted a little more each day for
     DOT.days days from the day she gets it (A.dotPicDays, as the ant farm
     digs), until the dots make a little cottage with a red roof, a tree, a
     pond, flowers in the grass and the sun. Now and then one of the newest
     dots catches the light; still for less motion (Wikipedia, Pointillism
     and Georges Seurat: small dots of colour side by side, which the eye
     blends together into one shade; A Sunday Afternoon on the Island of La
     Grande Jatte was painted from 1884 to 1886). The frame is painted once
     (ITEM.dotpic); the dots are drawn live (A.dotPicLive). */
  var DOT = { days: 10, cols: 30, rows: 23, first: 60, frame: '#c89a3a', frameD: '#8a6424', frameL: '#f0cc70', canvas: '#f6f2e4',
    x0: -20, y0: -36, w: 40, h: 30, r: 0.92 };
  DOT.n = DOT.cols * DOT.rows;
  A.DOTPIC = DOT;
  /* the colour of the picture at (u, v), each from 0 to 1, with a choice k from 0 to 1 between its two shades */
  A.dotPicColour = function (u, v, k) {
    var du = (u - 0.8) / 0.1, dv = (v - 0.2) / 0.13;
    if (du * du + dv * dv < 1) return k < 0.6 ? '#f6d02a' : '#f0a03a';                      // the sun
    if (u > 0.16 && u < 0.44 && v > 0.27 && v < 0.4 && v > 0.4 - (0.14 - Math.abs(u - 0.3)) * 0.95) return k < 0.6 ? '#d84a3a' : '#e8784a'; // the roof
    if (u > 0.27 && u < 0.33 && v > 0.55 && v < 0.7) return '#6a4a2e';                     // the door
    if (u > 0.19 && u < 0.41 && v > 0.4 && v < 0.7) return k < 0.6 ? '#f0d4a0' : '#e0b880'; // the walls
    if (u > 0.62 && u < 0.66 && v > 0.52 && v < 0.7) return '#7a5434';                     // the trunk
    var tu = (u - 0.64) / 0.1, tv = (v - 0.4) / 0.16;
    if (tu * tu + tv * tv < 1) return k < 0.55 ? '#2e7a3a' : '#4a9a3a';                     // the tree
    var pu = (u - 0.78) / 0.14, pv = (v - 0.84) / 0.07;
    if (pu * pu + pv * pv < 1) return k < 0.6 ? '#3a7ac8' : '#7ab0e0';                      // the pond
    if (v > 0.66) return k < 0.1 ? '#f080a8' : k < 0.18 ? '#f6e04a' : k < 0.62 ? '#4aa04a' : '#8ac84a'; // grass, with flowers
    return k < 0.8 ? '#9ad0f0' : '#f2eed2';                                                // the sky
  };
  /* the dots, in the order they are painted: one on each place of a grid, a little off it, in a fixed
     shuffled order, so the picture fills in all over and comes out the same each time; each [u, v, colour] */
  A.dotPicDots = function () {
    if (DOT.list) return DOT.list;
    var L = [], r = 24681, i, j;
    function rnd() { r = (r * 16807) % 2147483647; return r / 2147483647; }
    for (j = 0; j < DOT.rows; j++) for (i = 0; i < DOT.cols; i++) {
      var u = (i + 0.5 + (rnd() - 0.5) * 0.7) / DOT.cols, v = (j + 0.5 + (rnd() - 0.5) * 0.7) / DOT.rows;
      L.push([u, v, A.dotPicColour(u, v, rnd())]);
    }
    for (i = L.length - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); var tmp = L[i]; L[i] = L[j]; L[j] = tmp; }
    return (DOT.list = L);
  };
  /* how many days of painting since she got it, 0 to DOT.days, or null if she has not got one */
  A.dotPicDays = function () {
    var d = GG.Save && GG.Save.data, h = d && d.home, since = h && h.since && h.since.dotpic;
    if (since == null || !GG.Time) return null;
    var n = Math.floor((GG.Time.day || 0) - since);
    return isFinite(n) ? Math.max(0, Math.min(DOT.days, n)) : 0;
  };
  /* how many dots are painted after n days: DOT.first on the first day, all of them after DOT.days */
  A.dotPicCount = function (n) { var k = +n; if (!isFinite(k)) k = 0; k = Math.max(0, Math.min(DOT.days, k)); return Math.round(DOT.first + (DOT.n - DOT.first) * k / DOT.days); };
  ITEM.dotpic = function (c, x, y) {
    var S = DOT;
    rect(c, 'rgba(0,0,0,0.12)', x - 22, y - 38, 48, 40);
    rect(c, S.frameD, x - 24, y - 40, 48, 40);
    rect(c, S.frame, x - 23, y - 39, 46, 38);
    rect(c, S.frameL, x - 23, y - 39, 46, 1.4);
    rect(c, S.canvas, x + S.x0 - 1, y + S.y0 - 1, S.w + 2, S.h + 2);
    rect(c, S.frameL, x - 6, y - 4.4, 12, 2.2);
  };
  A.dotPicLive = function (c, x, y, t, still, days) {
    var S = DOT, n = days != null ? days : still ? S.days : A.dotPicDays(); if (n == null) n = S.days;
    var D = A.dotPicDots(), m = A.dotPicCount(n), u = still ? 0 : +t || 0, i;
    if (!isFinite(u) || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) u = 0;
    var X = x + S.x0, Y = y + S.y0;
    c.save(); c.beginPath(); c.rect(X, Y, S.w, S.h); c.clip();
    for (i = 0; i < m; i++) { c.fillStyle = D[i][2]; c.beginPath(); c.arc(X + 0.6 + D[i][0] * (S.w - 1.2), Y + 0.6 + D[i][1] * (S.h - 1.2), S.r, 0, Math.PI * 2); c.fill(); }
    /* now and then one of the newest dots catches the light */
    if (u) {
      var ph = (u / 4) % 1, j = m - 1 - (Math.floor(u / 4) % Math.min(12, m));
      if (ph < 0.2 && j >= 0) { c.globalAlpha = Math.sin(ph / 0.2 * Math.PI) * 0.8; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(X + 0.6 + D[j][0] * (S.w - 1.2), Y + 0.6 + D[j][1] * (S.h - 1.2), S.r * 0.6, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1; }
    }
    c.restore();
  };
  /* v1.427.1: after the bits and bytes board, her name in lights: a little
     wooden sign for her wall that spells out her name, one letter at a
     time. For each letter a row of eight little lights shows its byte, a
     bit at a time, and then the letter itself lights up below them, made of
     tiny lights, five across and seven down. Only the plain letters A to Z
     of her name are shown, in capitals; with none, it spells GUIN. Still,
     on the first letter, for less motion (Wikipedia, Byte: a plain letter
     of text takes one byte; ASCII, first published in 1963: a capital A is
     65, a capital G 71, as seven bits, so with a 0 in front in a byte). The
     frame is painted once (ITEM.namelights); the lights are drawn live
     (A.nameLightsLive). */
  var NML = { per: 2.4, fill: 0.8, show: 0.9, frame: '#a8764a', frameD: '#6a4a2e', frameL: '#d8a878', panel: '#22303a',
    on: '#ffd84a', off: '#5a6a76', dim: '#2e3c46',
    /* the letters, five lights across and seven down, each row a number from 0 to 31 */
    font: { A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30], C: [14, 17, 16, 16, 16, 17, 14], D: [30, 17, 17, 17, 17, 17, 30],
      E: [31, 16, 16, 30, 16, 16, 31], F: [31, 16, 16, 30, 16, 16, 16], G: [14, 17, 16, 23, 17, 17, 15], H: [17, 17, 17, 31, 17, 17, 17],
      I: [14, 4, 4, 4, 4, 4, 14], J: [7, 2, 2, 2, 2, 18, 12], K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31],
      M: [17, 27, 21, 21, 17, 17, 17], N: [17, 17, 25, 21, 19, 17, 17], O: [14, 17, 17, 17, 17, 17, 14], P: [30, 17, 17, 30, 16, 16, 16],
      Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17], S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4],
      U: [17, 17, 17, 17, 17, 17, 14], V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 21, 10], X: [17, 17, 10, 4, 10, 17, 17],
      Y: [17, 17, 10, 4, 4, 4, 4], Z: [31, 1, 2, 4, 8, 16, 31] } };
  A.NAMELIGHTS = NML;
  /* the letters it spells: the plain letters of her name, in capitals, or GUIN */
  A.nameLightsWord = function (name) {
    var n = name != null ? String(name) : (GG.playerName ? GG.playerName() : 'Guin');
    var w = n.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 12);
    return w || 'GUIN';
  };
  /* a letter's byte, as eight bits from the left: its ASCII number, with a 0 in front */
  A.nameLightsBits = function (ch) {
    var k = String(ch || 'A').charCodeAt(0), b = [], i;
    if (!(k >= 65 && k <= 90)) k = 65;
    for (i = 7; i >= 0; i--) b.push((k >> i) & 1);
    return b;
  };
  /* what is lit at time t: which letter, how many of its bits are set (0 to 8) and whether the letter shows */
  A.nameLightsAt = function (t, word, still) {
    var w = word || A.nameLightsWord(), u = +t;
    if (still || !isFinite(u) || u < 0) return { i: 0, ch: w[0], bits: 8, show: true };
    var i = Math.floor(u / NML.per) % w.length, f = (u % NML.per) / NML.per;
    return { i: i, ch: w[i], bits: Math.max(0, Math.min(8, Math.floor(f * NML.per / NML.fill * 8))), show: f >= NML.show / NML.per };
  };
  ITEM.namelights = function (c, x, y) {
    var S = NML;
    rect(c, 'rgba(0,0,0,0.12)', x - 26, y - 38, 56, 40);
    rect(c, S.frameD, x - 28, y - 40, 56, 40);
    rect(c, S.frame, x - 27, y - 39, 54, 38);
    rect(c, S.frameL, x - 27, y - 39, 54, 1.4);
    rect(c, S.panel, x - 24, y - 36, 48, 32);
  };
  A.nameLightsLive = function (c, x, y, t, still) {
    var S = NML, u = still ? 0 : +t || 0;
    if (!isFinite(u) || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) still = true;
    var w = A.nameLightsWord(), at = A.nameLightsAt(u, w, still), B = A.nameLightsBits(at.ch), i, r, k;
    /* the row of eight lights for its byte */
    for (i = 0; i < 8; i++) {
      var lit = i < at.bits;
      rect(c, lit ? (B[i] ? S.on : S.off) : S.dim, x - 22.4 + i * 5.6, y - 34, 4.4, 4.4);
    }
    /* the letter, five lights across and seven down */
    var F = S.font[at.ch] || S.font.A;
    for (r = 0; r < 7; r++) for (k = 0; k < 5; k++) {
      var on = at.show && ((F[r] >> (4 - k)) & 1);
      rect(c, on ? S.on : S.dim, x - 6.2 + k * 2.6, y - 26.4 + r * 2.6, 2.1, 2.1);
    }
    /* a little dot under each letter of the name, the one now spelt lit */
    var n = w.length, gap = Math.min(3.4, 40 / n);
    for (i = 0; i < n; i++) rect(c, i === at.i ? S.on : S.off, x - (n - 1) * gap / 2 + i * gap - 0.8, y - 7, 1.6, 1.6);
  };
  /* v1.429.1: after the famous aircraft board, a model of the Wright
     Flyer on a little wooden stand: its two wings of cotton on a frame of
     wood, the pilot lying on the lower wing beside the engine, and the
     little elevator out in front. Now and then, every MFL.every seconds,
     its two propellers spin up for a few seconds and slow down again,
     turning opposite ways like the real ones; still for less motion
     (Wikipedia, Wright Flyer: spruce and ash for the frame, cotton muslin
     on the wings; the pilot lay on his stomach on the lower wing; a
     sprocket chain drive, borrowing from bicycle technology, powered the
     twin propellers, and one chain was crossed over so that they turned
     in opposite directions). The stand is painted once (ITEM.modelflyer);
     the model is drawn live (A.modelFlyerLive). */
  var MFL = { wood: '#8a5a34', woodD: '#5e3c22', woodL: '#a8744a', cloth: '#f2ead2', clothD: '#cfc2a0', frame: '#9a6e3e', every: 16, spin: 6, my: -27 };
  A.MODELFLYER = MFL;
  /* how far round its propellers are, in radians, at time t: the left one
     turns one way and the right one the other way; on is how fast they go,
     from 0 (still) to 1 */
  A.modelFlyerSpin = function (t, still) {
    var u = +t || 0; if (!isFinite(u)) u = 0;
    if (still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return { on: 0, left: 0.6, right: -0.6 };
    var p = ((u % MFL.every) + MFL.every) % MFL.every, S = MFL.spin, on = 0, a = 0;
    if (p < S) {
      /* speeding up for a second, then steady, then slowing for a second */
      on = p < 1 ? p : p > S - 1 ? S - p : 1;
      a = p < 1 ? p * p / 2 : p < S - 1 ? 0.5 + (p - 1) : 0.5 + (S - 2) + (0.5 - (S - p) * (S - p) / 2);
      a *= 4 * Math.PI;
    } else a = 4 * Math.PI * (S - 1);
    return { on: on, left: 0.6 + a, right: -0.6 - a };
  };
  ITEM.modelflyer = function (c, x, y) {
    var M = MFL;
    shadow(c, x, y, 20, 3.5);
    /* the stand: a little wooden plinth and its post */
    c.fillStyle = M.woodD; c.fillRect(x - 17, y - 6, 34, 6);
    c.fillStyle = M.wood; c.fillRect(x - 16, y - 5, 32, 4);
    c.fillStyle = M.woodL; pen(c, x - 17, y - 6); c.lineTo(x + 17, y - 6); c.lineTo(x + 15, y - 9); c.lineTo(x - 15, y - 9); shut(c);
    c.fillStyle = M.woodD; c.fillRect(x - 1, y + M.my + 3, 2, -M.my - 12);
  };
  A.modelFlyerLive = function (c, x, y, t, still) {
    var M = MFL, my = y + M.my, P = A.modelFlyerSpin(t, still), i;
    c.save(); c.lineCap = 'round';
    function wing(dy) {
      c.fillStyle = M.cloth; pen(c, x - 26, my + dy + 2); c.lineTo(x + 24, my + dy + 2); c.lineTo(x + 26, my + dy - 1); c.lineTo(x - 24, my + dy - 1); shut(c);
      c.strokeStyle = M.clothD; c.lineWidth = 0.8; c.stroke();
    }
    /* the two propellers, behind the wings: a blur while they spin fast */
    [[-9, P.left], [9, P.right]].forEach(function (Q) {
      var px = x + Q[0], py = my - 3.5;
      if (P.on > 0.4) { c.fillStyle = 'rgba(120,90,50,' + (0.25 * P.on).toFixed(3) + ')'; circ(c, px, py, 5.2); }
      c.strokeStyle = M.frame; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(px - Math.cos(Q[1]) * 5, py - Math.sin(Q[1]) * 5); c.lineTo(px + Math.cos(Q[1]) * 5, py + Math.sin(Q[1]) * 5); c.stroke();
      c.fillStyle = M.woodD; circ(c, px, py, 0.9);
    });
    wing(0);
    /* the pilot, lying on the lower wing, and the engine beside him */
    c.fillStyle = '#3a3e4a'; c.beginPath(); c.ellipse(x - 3, my - 0.4, 3.4, 1.3, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#e8b894'; circ(c, x - 3, my - 1.4, 1.3);
    c.fillStyle = '#4a4e56'; c.fillRect(x + 2, my - 2.2, 3.4, 2.4);
    /* the struts between the wings */
    c.strokeStyle = M.frame; c.lineWidth = 0.9;
    for (i = -1; i <= 1; i += 2) { c.beginPath(); c.moveTo(x + i * 23, my - 8); c.lineTo(x + i * 23, my); c.moveTo(x + i * 15, my - 8); c.lineTo(x + i * 15, my); c.stroke(); }
    wing(-9);
    /* the elevator, out in front, on its two booms */
    c.strokeStyle = M.frame; c.lineWidth = 0.8; c.beginPath(); c.moveTo(x - 4, my + 1); c.lineTo(x - 5, my + 6); c.moveTo(x + 4, my + 1); c.lineTo(x + 5, my + 6); c.stroke();
    c.fillStyle = M.cloth; c.fillRect(x - 8, my + 4.4, 16, 1.6); c.fillRect(x - 8, my + 7, 16, 1.6);
    c.restore();
  };
  /* v1.430.1: after the famous ships board, a ship's bell for her wall: a
     brass bell hung on a little wooden board, with a short bell rope. It
     keeps ship's time by the garden's clock: at every half hour it swings
     and strikes, a stroke for each half hour of the four-hour watch, from
     one bell up to eight bells, in pairs to make them easy to count, and
     round again; still for less motion (Wikipedia, Watchkeeping: bells
     would be struck every half-hour, in a pattern of pairs for easier
     counting, with any odd bells at the end of the sequence; eight bells,
     one for each half-hour of a four-hour watch). The board is painted
     once (ITEM.shipbell); the bell is drawn live (A.shipBellLive). */
  var SBL = { wood: '#8a5a34', woodD: '#5e3c22', brass: '#d4a640', brassD: '#9a7424', brassL: '#f4d27a', rope: '#e8dcc0', ropeD: '#c8b896',
    gap: 0.9, pair: 3, ring: 0.8, by: -30 };
  A.SHIPBELL = SBL;
  /* at the garden clock's minutes m: how many bells this half hour (1 to 8),
     which stroke is ringing now (0 to n - 1, or -1 between strokes), and how
     far the bell has swung, from -1 to 1 */
  A.shipBellAt = function (m, still) {
    var u = +m; if (!isFinite(u)) u = 0;
    u = ((u % 1440) + 1440) % 1440;
    var k = Math.floor(u / 30), d = u - k * 30, n = ((k - 1) % 8 + 8) % 8 + 1, i, at = -1, sw = 0;
    if (!still && !(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) {
      for (i = 0; i < n; i++) {
        var t0 = Math.floor(i / 2) * SBL.pair + (i % 2) * SBL.gap;
        if (d >= t0 && d < t0 + SBL.ring) { at = i; sw = Math.sin((d - t0) / SBL.ring * Math.PI) * (i % 2 ? -1 : 1); }
      }
    }
    return { n: n, at: at, swing: sw };
  };
  ITEM.shipbell = function (c, x, y) {
    var S = SBL;
    /* a rounded wooden board on the wall, and the little brass yoke on it
       that the bell hangs from */
    c.fillStyle = S.woodD; rr(c, x - 15, y - 44, 30, 40, 6);
    c.fillStyle = S.wood; rr(c, x - 13, y - 42, 26, 36, 5);
    c.fillStyle = S.woodD; c.fillRect(x - 10, y - 39, 20, 1); c.fillRect(x - 10, y - 10, 20, 1);
    c.fillStyle = S.brassD; c.fillRect(x - 5, y - 40, 10, 3);
    c.fillStyle = S.brass; c.fillRect(x - 4, y - 40, 8, 1.5);
  };
  A.shipBellLive = function (c, x, y, t, still) {
    var S = SBL, T = GG.Time, m = T && typeof T.minutes === 'number' ? T.minutes : 0, B = A.shipBellAt(m, still), a = B.swing * 0.28;
    var hx = x, hy = y - 37;
    c.save(); c.translate(hx, hy); c.rotate(a);
    /* the bell: its crown, its flared body and its rim */
    c.fillStyle = S.brassD; c.fillRect(-2, 0, 4, 4);
    c.fillStyle = S.brass; pen(c, -4.5, 4); c.quadraticCurveTo(-5.5, 12, -9, 19); c.lineTo(9, 19); c.quadraticCurveTo(5.5, 12, 4.5, 4); shut(c);
    c.fillStyle = S.brassD; c.fillRect(-9.5, 18, 19, 2.4);
    c.fillStyle = S.brassL; pen(c, -2.6, 6); c.quadraticCurveTo(-3.4, 12, -5.6, 17); c.lineTo(-3.8, 17); c.quadraticCurveTo(-2, 12, -1.4, 6); shut(c);
    /* the clapper inside, and the short bell rope hanging from it */
    c.strokeStyle = S.rope; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 20); c.lineTo(0, 27); c.stroke();
    c.fillStyle = S.ropeD; circ(c, 0, 27.5, 1.8);
    c.fillStyle = S.brassD; circ(c, -a * 6, 18.6, 1.4);
    c.restore();
    /* a ring in the air, as each stroke is struck */
    if (B.at >= 0 && Math.abs(B.swing) > 0.6) {
      c.save(); c.strokeStyle = 'rgba(244,210,122,0.85)'; c.lineWidth = 1.2;
      var sd = B.swing > 0 ? 1 : -1;
      for (var r = 0; r < 2; r++) { c.beginPath(); c.arc(hx + sd * 12, hy + 14, 3 + r * 3, -0.7, 0.7); if (sd < 0) { c.beginPath(); c.arc(hx + sd * 12, hy + 14, 3 + r * 3, Math.PI - 0.7, Math.PI + 0.7); } c.stroke(); }
      c.restore();
    }
  };
  /* v1.431.1: after the famous astronauts board, a model of the Moon
     landing on a little wooden plinth: a patch of grey Moon ground, the
     lunar module Eagle on its four legs, and a tiny astronaut. Every
     MLA.every seconds the astronaut climbs down the Eagle's ladder, walks
     out across the dust leaving footprints, stands a while, walks back and
     climbs up inside again; still for less motion, standing out on the
     Moon (Wikipedia, Neil Armstrong: the first person to walk on the
     Moon, on 20 July 1969, with Buzz Aldrin; the two spent two and a half
     hours outside the Lunar Module Eagle). The plinth, the Moon ground and
     the Eagle are painted once (ITEM.moonlander); the astronaut and the
     footprints are drawn live (A.moonLanderLive). */
  var MLA = { wood: '#8a5a34', woodD: '#5e3c22', woodL: '#a8744a', moon: '#b4b4ba', moonD: '#8a8a92', foil: '#d8a83a', foilD: '#a87a24', grey: '#c8c8cc', greyD: '#9a9aa2', leg: '#b8b8be',
    suit: '#f2f2ee', suitD: '#c8c8c4', visor: '#e0b84a', every: 24, lx: -9, gy: -10 };
  A.MOONLANDER = MLA;
  /* where the astronaut is at time t: sx and sy, how far from the model's
     middle and above the floor its feet are; walk, how far its legs swing;
     shown, false while it is inside the Eagle; and steps, how many of the
     three footprints are there, with fade, how strong they are */
  A.moonLanderAt = function (t, still) {
    var u = +t || 0; if (!isFinite(u)) u = 0;
    var top = [MLA.lx + 9, MLA.gy - 18], foot = [MLA.lx + 15, MLA.gy], out = [MLA.lx + 30, MLA.gy];
    if (still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return { sx: out[0], sy: out[1], walk: 0, shown: true, steps: 3, fade: 1 };
    var p = ((u % MLA.every) + MLA.every) % MLA.every, k, sx, sy, walk = 0, shown = true, steps = 0, fade = 1;
    if (p < 3) { k = p / 3; sx = top[0] + (foot[0] - top[0]) * k; sy = top[1] + (foot[1] - top[1]) * k; }
    else if (p < 7) { k = (p - 3) / 4; sx = foot[0] + (out[0] - foot[0]) * k; sy = foot[1]; walk = Math.sin(k * Math.PI * 6); steps = Math.min(3, Math.floor(k * 3 + 0.34)); }
    else if (p < 11) { sx = out[0]; sy = out[1]; steps = 3; }
    else if (p < 15) { k = (p - 11) / 4; sx = out[0] + (foot[0] - out[0]) * k; sy = foot[1]; walk = Math.sin(k * Math.PI * 6); steps = 3; }
    else if (p < 18) { k = (p - 15) / 3; sx = foot[0] + (top[0] - foot[0]) * k; sy = foot[1] + (top[1] - foot[1]) * k; steps = 3; }
    else { sx = top[0]; sy = top[1]; shown = false; steps = 3; fade = Math.max(0, 1 - (p - 20) / 4); }
    return { sx: sx, sy: sy, walk: walk, shown: shown, steps: steps, fade: Math.min(1, fade) };
  };
  ITEM.moonlander = function (c, x, y) {
    var M = MLA, lx = x + M.lx, gy = y + M.gy;
    shadow(c, x, y, 28, 4);
    /* the wooden plinth, and the grey Moon ground on top of it */
    c.fillStyle = M.woodD; c.fillRect(x - 27, y - 7, 54, 7);
    c.fillStyle = M.wood; c.fillRect(x - 26, y - 6, 52, 5);
    c.fillStyle = M.moonD; ell(c, x, y - 8, 27, 5);
    c.fillStyle = M.moon; ell(c, x, y - 9, 26, 4.2);
    c.fillStyle = 'rgba(90,90,98,0.35)'; ell(c, x + 23, y - 7.8, 2.6, 0.7); ell(c, x - 18, y - 8.4, 2.4, 0.7);
    /* the Eagle: its legs and feet, its gold-wrapped lower part and its grey top */
    c.strokeStyle = M.leg; c.lineWidth = 1.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(lx - 7, gy - 11); c.lineTo(lx - 14, gy); c.moveTo(lx + 7, gy - 11); c.lineTo(lx + 14, gy); c.moveTo(lx - 4, gy - 10); c.lineTo(lx - 6, gy); c.moveTo(lx + 4, gy - 10); c.lineTo(lx + 6, gy); c.stroke();
    c.fillStyle = M.leg; ell(c, lx - 14, gy, 2.4, 0.8); ell(c, lx + 14, gy, 2.4, 0.8);
    /* the ladder down the front leg */
    c.strokeStyle = '#d8d8de'; c.lineWidth = 0.6;
    c.beginPath(); c.moveTo(lx + 8, gy - 17); c.lineTo(lx + 13.5, gy - 1); c.moveTo(lx + 10.5, gy - 17); c.lineTo(lx + 16, gy - 1);
    for (var r = 0; r < 4; r++) { var ry = gy - 14 + r * 3.4, rx = lx + 9 + r * 1.2; c.moveTo(rx, ry); c.lineTo(rx + 2.5, ry); }
    c.stroke();
    c.fillStyle = M.foil; pen(c, lx - 9, gy - 18); c.lineTo(lx + 9, gy - 18); c.lineTo(lx + 10.5, gy - 14); c.lineTo(lx + 9, gy - 9); c.lineTo(lx - 9, gy - 9); c.lineTo(lx - 10.5, gy - 14); shut(c);
    c.fillStyle = M.foilD; c.fillRect(lx - 9, gy - 14, 18, 1); c.fillRect(lx - 3, gy - 18, 0.9, 9);
    c.fillStyle = M.grey; pen(c, lx - 7, gy - 18); c.lineTo(lx - 7.6, gy - 25); c.lineTo(lx - 3.5, gy - 29); c.lineTo(lx + 5, gy - 29); c.lineTo(lx + 7.6, gy - 25); c.lineTo(lx + 7, gy - 18); shut(c);
    c.fillStyle = M.greyD; pen(c, lx - 7.6, gy - 25); c.lineTo(lx - 3.5, gy - 29); c.lineTo(lx - 2, gy - 29); c.lineTo(lx - 5.6, gy - 25); shut(c);
    c.fillStyle = '#5a5a62'; c.fillRect(lx - 1.4, gy - 31.5, 1, 3);
  };
  A.moonLanderLive = function (c, x, y, t, still) {
    var M = MLA, P = A.moonLanderAt(t, still), gy = y + M.gy, i;
    c.save();
    /* its footprints in the dust, strongest where it has just walked */
    for (i = 0; i < P.steps; i++) {
      var fx = x + M.lx + 18 + i * 4.4, fy = gy + (i % 2 ? 0.9 : -0.3);
      c.fillStyle = 'rgba(70,70,78,' + (0.5 * P.fade).toFixed(3) + ')'; ell(c, fx, fy, 1.5, 0.55);
    }
    if (P.shown) {
      var ax = x + P.sx, ay = y + P.sy, k = P.walk;
      c.fillStyle = M.suitD; c.fillRect(ax - 3, ay - 12, 1.8, 6.5);
      c.fillStyle = M.suit; c.fillRect(ax - 2, ay - 13, 5, 7);
      c.fillStyle = M.suit; pen(c, ax - 1.8, ay - 6.4); c.lineTo(ax - 0.4, ay - 6.4); c.lineTo(ax - 0.4 + k * 1.3, ay); c.lineTo(ax - 2.2 + k * 1.3, ay); shut(c);
      c.fillStyle = M.suitD; pen(c, ax + 0.4, ay - 6.4); c.lineTo(ax + 2.2, ay - 6.4); c.lineTo(ax + 1.8 - k * 1.3, ay); c.lineTo(ax - k * 1.3, ay); shut(c);
      c.fillStyle = M.suit; circ(c, ax + 0.5, ay - 15, 2.8);
      c.fillStyle = M.visor; ell(c, ax + 1.1, ay - 15, 1.9, 1.5);
    }
    c.restore();
  };
  /* v1.432.1: after the plants that move board, a potted Mimosa, the
     sensitive plant, for her cottage: a clay pot with feathery leaves on
     thin stems and two pale pink pompom flowers. When she walks up close,
     its leaves fold shut and droop, and a little while after she moves
     away they open again; in the dark they stay folded (Wikipedia, Mimosa
     pudica: its compound leaves quickly fold inward and droop when touched
     or shaken, and re-open a few minutes later; the foliage closes during
     darkness and reopens in light). For less motion the leaves change at
     once, with no folding in between. The pot is painted once
     (ITEM.mimosapot); the plant is drawn live (A.mimosaPotLive). */
  var MMP = { reach: 46, hold: 3, shut: 0.35, open: 5, pot: '#c8703a', potD: '#9a5028', soil: '#5a3e2a', stem: '#5a8a3a', leaf: '#4a9a4a', leafD: '#2e7a3a',
    pink: '#f0a8d0', pinkD: '#d878b0' };
  A.MIMOSAPOT = MMP;
  /* one step of its leaves: st.fold goes towards 1 (shut) while she is
     near, for MMP.hold seconds after, and in the dark, and back to 0 (open)
     otherwise */
  A.mimosaStep = function (st, dark, near, dt) {
    var d = +dt; if (!isFinite(d) || d < 0) d = 0; d = Math.min(d, 1);
    if (typeof st.away !== 'number' || !isFinite(st.away)) st.away = 1e9;
    if (typeof st.fold !== 'number' || !isFinite(st.fold)) st.fold = 0;
    st.away = near ? 0 : st.away + d;
    var want = dark || st.away <= MMP.hold ? 1 : 0;
    if (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced()) st.fold = want;
    else if (want > st.fold) st.fold = Math.min(1, st.fold + d / MMP.shut);
    else if (want < st.fold) st.fold = Math.max(0, st.fold - d / MMP.open);
    return st;
  };
  A._mimosas = {};
  A.mimosaState = function (x, y) { var k = Math.round(x) + ',' + Math.round(y); return A._mimosas[k] || (A._mimosas[k] = { away: 1e9, fold: 0, t: null }); };
  ITEM.mimosapot = function (c, x, y) {
    var M = MMP;
    shadow(c, x, y, 12, 3);
    c.fillStyle = M.pot; pen(c, x - 9, y - 14); c.lineTo(x + 9, y - 14); c.lineTo(x + 7, y); c.lineTo(x - 7, y); shut(c);
    c.fillStyle = M.potD; c.fillRect(x - 10.5, y - 16, 21, 3.4);
    c.fillStyle = M.soil; ell(c, x, y - 16, 9, 1.4);
  };
  /* the plant itself: fold, from 0 (open) to 1 (shut) */
  A.mimosaPotLive = function (c, x, y, t, fold) {
    var M = MMP, f = Math.max(0, Math.min(1, +fold || 0)), i, k;
    c.save(); c.lineCap = 'round';
    /* three thin stems, and the leaves along them */
    var stems = [[-6, -34, -0.5], [1, -40, 0], [7, -32, 0.45]];
    c.strokeStyle = M.stem; c.lineWidth = 1.1;
    stems.forEach(function (S) { c.beginPath(); c.moveTo(x + S[0] * 0.3, y - 16); c.quadraticCurveTo(x + S[0] * 0.6, y + S[1] * 0.6 - 6, x + S[0], y + S[1]); c.stroke(); });
    var leaves = [[-3, -26, -2.5], [-5, -31, -2.9], [0, -30, -0.6], [3, -36, -0.3], [-1, -37, -2.8], [6, -28, -0.2], [5, -24, 0.3]];
    leaves.forEach(function (L, j) {
      var lx = x + L[0], ly = y + L[1], a = L[2] + (L[2] < -1.57 ? -1 : 1) * f * 0.6, len = 13;
      c.save(); c.translate(lx, ly); c.rotate(a);
      c.strokeStyle = M.stem; c.lineWidth = 0.7; c.beginPath(); c.moveTo(0, 0); c.lineTo(len, 0); c.stroke();
      for (k = 0; k < 6; k++) {
        var px = len * (0.2 + 0.8 * k / 5), sp = (1 - f) * 1.15 + f * 0.1, ll = 2.6;
        [-1, 1].forEach(function (q) { c.save(); c.translate(px, 0); c.rotate(q * sp); c.fillStyle = q < 0 ? M.leaf : M.leafD; c.beginPath(); c.ellipse(ll * 0.5, 0, ll * 0.5, ll * 0.17, 0, 0, Math.PI * 2); c.fill(); c.restore(); });
      }
      c.restore();
    });
    /* two pale pink pompom flowers */
    [[-6, -36], [7, -34]].forEach(function (P) {
      var px = x + P[0], py = y + P[1];
      c.strokeStyle = M.pinkD; c.lineWidth = 0.5;
      for (i = 0; i < 14; i++) { var a = i * Math.PI * 2 / 14; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(a) * 3, py + Math.sin(a) * 3); c.stroke(); }
      c.fillStyle = M.pink; for (i = 0; i < 14; i++) { var b = i * Math.PI * 2 / 14; circ(c, px + Math.cos(b) * 3, py + Math.sin(b) * 3, 0.5); }
      c.fillStyle = M.pinkD; circ(c, px, py, 0.9);
    });
    c.restore();
  };
  /* v1.433.1: after the invented materials board, a sticky note board for
     her wall: a little cork board, with a yellow sticky note stuck on it
     for each thing she has done that day in the garden, up to twelve. A
     new one comes and sticks on as soon as she finishes something; the
     board is clear again each morning, ready for a new day. At once, with
     no sliding, for less motion (Wikipedia, Post-it note: a glue that
     sticks only lightly and can be used again, from 1968; its yellow chosen
     by chance, from the scrap paper in the lab next door). The board is
     painted once (ITEM.noteboard); the notes are drawn live
     (A.noteBoardLive). */
  var NBD = { max: 12, cols: 4, drop: 0.6, cork: '#c89a62', corkD: '#a87a46', frame: '#8a5a32', frameL: '#b07a4a',
    yel: '#ffe066', yelD: '#e8c440', line: 'rgba(120,96,40,0.45)' };
  A.NOTEBOARD = NBD;
  /* how many things she has done today, from Things to do today's own record */
  A.noteBoardDone = function () {
    var S = GG.Save && GG.Save.data, L = S && S.todo, T = GG.Time, n = 0, k;
    if (!L || !L.done || !T) return 0;
    for (k in L.done) if (L.done[k] === T.day) n++;
    return n;
  };
  /* how many notes are on the board, and how far the newest has come down
     (0 at the start of its slide, 1 stuck on); st keeps count between frames */
  A.noteBoardStep = function (st, done, t, still) {
    var want = Math.max(0, Math.min(NBD.max, done | 0));
    if (want < st.n || still) { st.n = want; st.at = null; return { n: st.n, f: 1 }; }
    if (st.at === null && want > st.n) st.at = t;
    if (st.at !== null) {
      var f = (t - st.at) / NBD.drop;
      if (!(f >= 0) || f >= 1) { st.n++; st.at = st.n < want ? t : null; return { n: st.n, f: 1 }; }
      return { n: st.n + 1, f: f };
    }
    return { n: st.n, f: 1 };
  };
  A._noteBoard = { n: 0, at: null, d: 0, dt: -1 };
  ITEM.noteboard = function (c, x, y) {
    var S = NBD;
    rect(c, 'rgba(0,0,0,0.12)', x - 30, y - 44, 62, 46);
    rect(c, S.frame, x - 32, y - 46, 64, 46);
    rect(c, S.frameL, x - 32, y - 46, 64, 1.6);
    rect(c, S.cork, x - 29, y - 43, 58, 40);
    c.fillStyle = S.corkD;
    for (var i = 0; i < 40; i++) c.fillRect(x - 28 + (i * 37) % 56, y - 42 + (i * 23) % 38, 1.2, 1.2);
  };
  /* one note, its middle at (x, y), turned a little by a */
  function stickyNote(c, x, y, a, alpha) {
    var S = NBD;
    c.save(); c.globalAlpha *= alpha; c.translate(x, y); c.rotate(a);
    c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(-5, -4.4, 10.6, 10.6);
    c.fillStyle = S.yel; c.fillRect(-5.3, -5.3, 10.6, 10.6);
    c.fillStyle = S.yelD; c.fillRect(-5.3, -5.3, 10.6, 1.8);
    c.fillStyle = S.line; c.fillRect(-3.6, -1.6, 7, 0.8); c.fillRect(-3.6, 0.9, 5.6, 0.8); c.fillRect(-3.6, 3.4, 6.2, 0.8);
    c.restore();
  }
  /* the notes on the board: shown is how many to draw (for Things, a few);
     otherwise as many as things she has done today */
  A.noteBoardLive = function (c, x, y, t, shown) {
    var S = NBD, st = A._noteBoard, u = +t || 0, still = !isFinite(u) || !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced()), at;
    if (shown != null) at = { n: Math.max(0, Math.min(S.max, shown | 0)), f: 1 };
    else {
      if (st.dt < 0 || Math.abs(u - st.dt) > 1 || (GG.Time && GG.Time.day !== st.day)) { st.d = A.noteBoardDone(); st.dt = u; st.day = GG.Time && GG.Time.day; }
      at = A.noteBoardStep(st, st.d, u, still);
    }
    for (var i = 0; i < at.n; i++) {
      var col = i % S.cols, row = Math.floor(i / S.cols), nx = x - 20.25 + col * 13.5, ny = y - 35 + row * 12.5;
      var a = (((i * 7) % 5) - 2) * 0.06, last = i === at.n - 1 && at.f < 1, f = last ? at.f : 1;
      stickyNote(c, nx, ny - (1 - f) * (1 - f) * 10, a, last ? Math.min(1, f * 2) : 1);
    }
  };
  /* v1.434.1: after the Platonic solids board, all five Platonic solids on
     a little wooden shelf for her wall: the tetrahedron, the cube, the
     octahedron, the dodecahedron and the icosahedron, each turning slowly
     round at its own pace in the light, the faces turned away hidden.
     Still, for less motion (Wikipedia, Platonic solid: only five; faces 4,
     6, 8, 12 and 20). The shelf is painted once (ITEM.solidshelf); the
     solids are drawn live (A.solidShelfLive). */
  var PSH = { order: ['tet', 'cube', 'oct', 'dod', 'ico'], gap: 14.5, r: 6.2, speed: [0.5, 0.36, 0.44, 0.3, 0.4],
    col: { tet: [232, 120, 96], cube: [240, 190, 70], oct: [96, 168, 224], dod: [150, 112, 214], ico: [92, 184, 128] },
    wood: '#a8764a', woodD: '#6e4a2c', woodL: '#d0a070' };
  A.SOLIDSHELF = PSH;
  (function () {
    var PHI = (1 + Math.sqrt(5)) / 2;
    function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
    function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function order(V, f) {
      var m = [0, 0, 0]; f.forEach(function (i) { m[0] += V[i][0] / f.length; m[1] += V[i][1] / f.length; m[2] += V[i][2] / f.length; });
      var n = norm(m), u = norm(sub(V[f[0]], m)), w = cross(n, u);
      return f.slice().sort(function (a, b) { var pa = sub(V[a], m), pb = sub(V[b], m); return Math.atan2(dot(pa, w), dot(pa, u)) - Math.atan2(dot(pb, w), dot(pb, u)); });
    }
    function faces(V, edge, k) {   /* every k corners all one edge apart, as faces (k is 3 or 4) */
      var F = [], n = V.length, e2 = edge * edge, close = function (a, b) { var d = sub(V[a], V[b]); return Math.abs(dot(d, d) - e2) < 1e-6; }, a, b, c3, d4;
      for (a = 0; a < n; a++) for (b = a + 1; b < n; b++) if (close(a, b)) for (c3 = b + 1; c3 < n; c3++) {
        if (k === 3) { if (close(a, c3) && close(b, c3)) F.push(order(V, [a, b, c3])); continue; }
        for (d4 = c3 + 1; d4 < n; d4++) { var q = [a, b, c3, d4], m = [0, 0, 0]; q.forEach(function (i) { m[0] += V[i][0]; m[1] += V[i][1]; m[2] += V[i][2]; });
          var cnt = 0; q.forEach(function (i) { cnt += Math.abs(dot(norm(m), V[i]) - dot(norm(m), V[q[0]])) < 1e-6 ? 1 : 0; });
          if (cnt === 4 && Math.hypot(m[0], m[1], m[2]) > 1e-6) F.push(order(V, q)); }
      }
      return F;
    }
    var S = {}, T = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
    S.tet = { V: T.map(norm), F: faces(T, Math.sqrt(8), 3) };
    /* stood on one face, a corner straight up */
    var ay0 = -Math.PI / 4, ax0 = -Math.atan2(Math.sqrt(2 / 3), Math.sqrt(1 / 3));
    S.tet.V = S.tet.V.map(function (v) {
      var X = v[0] * Math.cos(ay0) + v[2] * Math.sin(ay0), Z = -v[0] * Math.sin(ay0) + v[2] * Math.cos(ay0), Y = v[1];
      return [X, Y * Math.cos(ax0) - Z * Math.sin(ax0), Y * Math.sin(ax0) + Z * Math.cos(ax0)];
    });
    var C = []; for (var i = 0; i < 8; i++) C.push([(i & 1 ? 1 : -1), (i & 2 ? 1 : -1), (i & 4 ? 1 : -1)]);
    S.cube = { V: C.map(norm), F: faces(C, 2, 4) };
    var O = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    S.oct = { V: O, F: faces(O, Math.SQRT2, 3) };
    var I = [], s2, t2;
    for (s2 = -1; s2 <= 1; s2 += 2) for (t2 = -1; t2 <= 1; t2 += 2) { I.push([0, s2, t2 * PHI]); I.push([s2, t2 * PHI, 0]); I.push([t2 * PHI, 0, s2]); }
    var IF = faces(I, 2, 3); I = I.map(norm);
    S.ico = { V: I, F: IF };
    var D = IF.map(function (f) { return norm([I[f[0]][0] + I[f[1]][0] + I[f[2]][0], I[f[0]][1] + I[f[1]][1] + I[f[2]][1], I[f[0]][2] + I[f[1]][2] + I[f[2]][2]]); });
    S.dod = { V: D, F: I.map(function (v, vi) { var f = []; IF.forEach(function (g, gi) { if (g.indexOf(vi) >= 0) f.push(gi); }); return order(D, f); }) };
    for (var k in S) S[k].lo = Math.min.apply(null, S[k].V.map(function (v) { return v[1]; }));
    PSH.S = S;
  })();
  var PSH_LIGHT = (function () { var v = [-0.45, 0.6, 0.7], l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; })();
  /* one solid, its middle at (x, y), r out to its corners, turned by ay round its upright and tipped by ax */
  A.solidShelfDraw = function (c, k, x, y, r, ay, ax) {
    var S = PSH.S[k], col = PSH.col[k], fs = [];
    var P = S.V.map(function (v) {
      var X = v[0] * Math.cos(ay) + v[2] * Math.sin(ay), Z = -v[0] * Math.sin(ay) + v[2] * Math.cos(ay), Y = v[1];
      return [X, Y * Math.cos(ax) - Z * Math.sin(ax), Y * Math.sin(ax) + Z * Math.cos(ax)];
    });
    S.F.forEach(function (f) {
      var m = [0, 0, 0]; f.forEach(function (i) { m[0] += P[i][0]; m[1] += P[i][1]; m[2] += P[i][2]; });
      var l = Math.hypot(m[0], m[1], m[2]) || 1, n = [m[0] / l, m[1] / l, m[2] / l];
      if (n[2] > 0.02) fs.push({ f: f, z: n[2], b: 0.5 + 0.5 * Math.max(0, n[0] * PSH_LIGHT[0] + n[1] * PSH_LIGHT[1] + n[2] * PSH_LIGHT[2]) });
    });
    fs.sort(function (a, b) { return a.z - b.z; });
    c.lineJoin = 'round';
    fs.forEach(function (F) {
      c.fillStyle = 'rgb(' + Math.round(col[0] * F.b) + ',' + Math.round(col[1] * F.b) + ',' + Math.round(col[2] * F.b) + ')';
      c.beginPath(); F.f.forEach(function (i, j) { var px = x + P[i][0] * r, py = y - P[i][1] * r; if (j) c.lineTo(px, py); else c.moveTo(px, py); }); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = Math.max(0.3, r * 0.05); c.stroke();
    });
    return fs.length;
  };
  /* how far each solid has turned at time t (all still for less motion) */
  A.solidShelfAngles = function (t, still) {
    var u = still || !isFinite(+t) ? 0 : +t;
    return PSH.order.map(function (k, i) { return 0.5 + i * 0.7 + u * PSH.speed[i]; });
  };
  ITEM.solidshelf = function (c, x, y) {
    var S = PSH;
    rect(c, 'rgba(0,0,0,0.12)', x - 35, y - 3, 72, 4);
    rect(c, S.woodD, x - 37, y - 6, 74, 6);
    rect(c, S.wood, x - 37, y - 7, 74, 5);
    rect(c, S.woodL, x - 37, y - 7, 74, 1.2);
    rect(c, S.woodD, x - 30, y - 1, 3, 6); rect(c, S.woodD, x + 27, y - 1, 3, 6);
  };
  A.solidShelfLive = function (c, x, y, t, still) {
    var S = PSH;
    if (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced()) still = true;
    var ang = A.solidShelfAngles(t, still);
    for (var i = 0; i < S.order.length; i++) {
      var sx = x + (i - 2) * S.gap, sy = y - 7.4 + S.S[S.order[i]].lo * S.r;
      c.fillStyle = 'rgba(0,0,0,0.16)'; c.beginPath(); c.ellipse(sx, y - 7, S.r * 0.8, 1.2, 0, 0, Math.PI * 2); c.fill();
      A.solidShelfDraw(c, S.order[i], sx, sy, S.r, ang[i], 0.35);
    }
  };
  /* v1.435.1: after the static machines board, a plasma ball for her
     cottage: a glass ball on a black stand, with a little glowing ball in
     its middle and tendrils of coloured light that wander slowly about
     inside. When she comes close, one tendril reaches out to the side she
     is on, brighter and thinner, as one does to a fingertip on the glass
     (Wikipedia, Plasma globe: invented by Nikola Tesla; popular in the
     1980s; filled with noble gases, usually neon, krypton and xenon, round
     a high-voltage electrode in the middle; a fingertip on the glass makes
     a single filament, from the inner ball to the fingertip, brighter and
     thinner). For less motion its tendrils keep still. The stand and the
     dark glass are painted once (ITEM.plasmaball); the light is drawn
     live (A.plasmaBallLive). */
  var PBA = { reach: 56, r: 15, cy: -29, n: 7, base: '#2a2a34', baseL: '#4a4a58', glass0: '#3a2a5e', glass1: '#160e2a',
    fil: '#d890ff', filL: '#ffd8fa', glow: 'rgba(200,120,255,0.38)', core: '#fbf2ff' };
  A.PLASMABALL = PBA;
  /* the angle of each tendril at time t, in radians round the middle (0 to
     the right, going clockwise on the screen); still keeps them still */
  A.plasmaAngles = function (t, still) {
    var u = +t || 0; if (!isFinite(u) || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) u = 0;
    var out = [];
    for (var i = 0; i < PBA.n; i++) out.push(i * Math.PI * 2 / PBA.n + 0.3 + 0.4 * Math.sin(u * 0.55 + i * 1.7) + 0.2 * Math.sin(u * 1.3 + i * 0.9));
    return out;
  };
  ITEM.plasmaball = function (c, x, y) {
    var P = PBA, cy = y + P.cy;
    shadow(c, x, y, 15, 3.5);
    /* the black stand, a little wider at the bottom */
    c.fillStyle = P.base; pen(c, x - 13, y - 1); c.lineTo(x + 13, y - 1); c.lineTo(x + 9, y - 14); c.lineTo(x - 9, y - 14); shut(c);
    c.fillStyle = P.baseL; c.fillRect(x - 9, y - 15, 18, 2); c.fillRect(x - 11, y - 6, 22, 1);
    /* the dark glass ball */
    var g = c.createRadialGradient(x - 4, cy - 4, 2, x, cy, P.r);
    g.addColorStop(0, P.glass0); g.addColorStop(1, P.glass1);
    c.fillStyle = g; circ(c, x, cy, P.r);
    c.strokeStyle = 'rgba(200,190,230,0.55)'; c.lineWidth = 0.8; c.beginPath(); c.arc(x, cy, P.r, 0, Math.PI * 2); c.stroke();
    /* the little ball in the middle, unlit */
    c.fillStyle = '#8a8098'; circ(c, x, cy, 3.2);
  };
  /* one tendril from the middle out to the glass at angle a; k is how it
     wiggles, bright whether it is the one reaching out to her */
  function plasmaTendril(c, x, cy, a, k, t, bright) {
    var P = PBA, ca = Math.cos(a), sa = Math.sin(a), pts = [];
    for (var j = 0; j <= 8; j++) {
      var d = 3 + (P.r - 4) * j / 8, w = (bright ? 0.5 : 1.6) * Math.sin(t * 6 + j * 1.9 + k * 2.3) * j / 8;
      pts.push([x + ca * d - sa * w, cy + sa * d + ca * w]);
    }
    var line = function (col, wd) { c.strokeStyle = col; c.lineWidth = wd; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); };
    line(bright ? 'rgba(230,170,255,0.6)' : P.glow, bright ? 1.6 : 2.4);
    line(bright ? '#ffffff' : P.filL, bright ? 0.7 : 0.9);
    var e = pts[pts.length - 1];
    c.fillStyle = bright ? 'rgba(255,240,255,0.95)' : 'rgba(255,170,240,0.8)'; circ(c, e[0], e[1], bright ? 1.6 : 1.1);
  }
  /* toward: the angle to her when she is close, or null */
  A.plasmaBallLive = function (c, x, y, t, toward, still) {
    var P = PBA, cy = y + P.cy, u = +t || 0, ang = A.plasmaAngles(u, still), i, near = -1;
    if (!isFinite(u) || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) u = 0;
    if (typeof toward === 'number' && isFinite(toward)) {
      var best = 1e9;
      for (i = 0; i < ang.length; i++) { var dd = Math.abs(Math.atan2(Math.sin(ang[i] - toward), Math.cos(ang[i] - toward))); if (dd < best) { best = dd; near = i; } }
    }
    c.save();
    c.beginPath(); c.arc(x, cy, P.r - 0.4, 0, Math.PI * 2); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (i = 0; i < ang.length; i++) if (i !== near) plasmaTendril(c, x, cy, ang[i], i, u, false);
    if (near >= 0) plasmaTendril(c, x, cy, toward, near, u, true);
    /* the little ball in the middle, glowing */
    var g = c.createRadialGradient(x, cy, 0.5, x, cy, 5);
    g.addColorStop(0, P.core); g.addColorStop(0.5, P.fil); g.addColorStop(1, 'rgba(200,120,255,0)');
    c.fillStyle = g; circ(c, x, cy, 5);
    c.restore();
    /* a shine on the glass */
    c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 1.2; c.lineCap = 'round';
    c.beginPath(); c.arc(x, cy, P.r - 2.5, Math.PI * 1.1, Math.PI * 1.4); c.stroke();
  };
  /* v1.436.1: after the parrots board, a budgerigar play stand for her
     cottage: a wooden stand with a perch across the top, a little ladder
     and a brass bell, and a tame green budgerigar that lives on it. Every
     few seconds it hops along its perch, and now and then it hops to the
     end to ring its bell; when she comes close it turns to look at her; at
     night it sits still in the middle of its perch (Wikipedia, Budgerigar:
     green and yellow with black, scalloped markings in the wild; tame
     budgerigars can be taught to speak, whistle and play with humans, and
     they need toys to keep them busy). For less motion it sits still. The
     stand is painted once (ITEM.budgiestand); the budgerigar and its bell
     are drawn live (A.budgieStandLive), with the garden's own parrot
     drawing (GG.AnimalArt). */
  var BGS = { reach: 60, every: 10, top: -40, L: -9, M: 0, R: 7, hop: 4, wood: '#a8784a', woodD: '#7a5432', woodL: '#c8986a', brass: '#d8b050', brassD: '#a8823a',
    art: { shape: 'parrot', body: '#8fd44a', wing: '#c8e88a', face: '#f2f4d8', beak: '#c8b070', accent: '#3f6b28', cheek: '#5fa8d8', bars: true } };
  A.BUDGIESTAND = BGS;
  /* where the budgerigar is at time t: x, how far along its perch from
     the stand's middle; up, how high it is in a hop; dir, the way it is
     going (1 right, -1 left, 0 sitting); ring, how far its bell swings */
  A.budgieAt = function (t, still) {
    var u = +t || 0; if (!isFinite(u)) u = 0;
    var B = BGS;
    if (still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return { x: B.M, up: 0, dir: 0, ring: 0 };
    var p = ((u % B.every) + B.every) % B.every, k;
    var hop = function (a, b, k0) { var e = Math.min(1, Math.max(0, k0)); return { x: a + (b - a) * e, up: Math.sin(e * Math.PI) * B.hop, dir: b > a ? 1 : -1, ring: 0 }; };
    if (p < 3) return { x: B.L, up: 0, dir: 0, ring: 0 };
    if (p < 3.5) return hop(B.L, B.M, (p - 3) / 0.5);
    if (p < 6) return { x: B.M, up: 0, dir: 0, ring: 0 };
    if (p < 6.5) return hop(B.M, B.R, (p - 6) / 0.5);
    if (p < 8.5) { k = (p - 6.5) / 2; return { x: B.R, up: 0, dir: 0, ring: 0.5 * Math.sin(k * Math.PI * 6) * (1 - k) }; }
    if (p < 9.5) return hop(B.R, B.L, (p - 8.5) / 1);
    return { x: B.L, up: 0, dir: 0, ring: 0 };
  };
  ITEM.budgiestand = function (c, x, y) {
    var B = BGS, top = y + B.top;
    shadow(c, x, y, 16, 3.5);
    /* the base, the upright and the perch across the top */
    c.fillStyle = B.woodD; ell(c, x, y - 2, 15, 3.6);
    c.fillStyle = B.wood; ell(c, x, y - 3, 14, 3);
    c.fillStyle = B.woodD; c.fillRect(x - 1.6, top, 3.2, y - 3 - top);
    c.fillStyle = B.woodL; c.fillRect(x - 0.8, top, 0.9, y - 3 - top);
    c.fillStyle = B.wood; c.fillRect(x - 13, top - 1.2, 26, 2.6);
    c.fillStyle = B.woodD; c.fillRect(x - 13, top + 0.8, 26, 0.6);
    /* the little ladder up the left side */
    c.strokeStyle = B.woodL; c.lineWidth = 0.8;
    c.beginPath(); c.moveTo(x - 10, top + 2); c.lineTo(x - 13, y - 5); c.moveTo(x - 7, top + 2); c.lineTo(x - 10, y - 5);
    for (var r = 0; r < 6; r++) { var ry = top + 6 + r * 5.6, rx = x - 10.6 - r * 0.47; c.moveTo(rx, ry); c.lineTo(rx + 3, ry); }
    c.stroke();
    /* the hook for the bell, at the right end */
    c.strokeStyle = '#8a8a92'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(x + 12, top + 1); c.lineTo(x + 12, top + 4); c.stroke();
  };
  A.budgieStandLive = function (c, x, y, t, faceLeft, still) {
    var B = BGS, top = y + B.top, P = A.budgieAt(t, still);
    /* its bell, swinging when it is rung */
    c.save(); c.translate(x + 12, top + 4); c.rotate(P.ring);
    c.fillStyle = B.brass; pen(c, -2.4, 6); c.quadraticCurveTo(-2.4, 1.4, 0, 1.4); c.quadraticCurveTo(2.4, 1.4, 2.4, 6); shut(c);
    c.fillStyle = B.brassD; c.fillRect(-2.6, 5.6, 5.2, 0.9); circ(c, 0, 6.9, 0.7);
    c.restore();
    /* the budgerigar, facing her when she is close, or the way it hops */
    var left = typeof faceLeft === 'boolean' ? faceLeft : P.dir < 0;
    if (GG.AnimalArt) GG.AnimalArt.draw(c, { id: 'stand_budgie', art: B.art, size: 1 }, x + P.x, top - 0.6 - P.up, 0.42, left, 0.3, 0, null);
  };
  /* v1.437.1: after the nerve cells board, a fibre optic lamp for her
     cottage: a fan of thin strands rising from a little base, branching out
     like a nerve cell's dendrites, each with a dot of coloured light at its
     tip. The colours drift slowly round the rainbow, and when she walks up
     close the tips shine brighter; it glows at night (Wikipedia, Optical
     fiber: a flexible glass or plastic fibre that carries light from one
     end to the other; light is kept inside it by total internal
     reflection; optical-fibre lamps are used for decoration, in signs, art
     and toys; the strands of glass fibre are about the size of a human
     hair). For less motion its colours keep still. The base and strands
     are painted once (ITEM.fibrelamp); the lights at the tips are drawn
     live (A.fibreLampLive). */
  var FBL = { n: 15, reach: 56, base: '#34343e', baseL: '#4a4a58', strand: 'rgba(226,236,250,0.55)', top: -14, len: 32, spread: 0.68, speed: 24 };
  A.FIBRELAMP = FBL;
  /* where strand i's tip is, from the lamp's base at (x, y) */
  A.fibreTip = function (i, x, y) {
    var B = FBL, u = B.n > 1 ? i / (B.n - 1) : 0.5, a = (u - 0.5) * 2 * B.spread, L = B.len * (0.9 + 0.1 * Math.cos((u - 0.5) * 5)) * (i % 2 ? 0.8 : 1);
    return [x + Math.sin(a) * L * 0.85, y + B.top - Math.cos(a) * L * 0.95 + Math.abs(Math.sin(a)) * 10];
  };
  /* the hue of strand i's light at time t; still keeps it where it starts */
  A.fibreHue = function (i, t, still) {
    var u = +t || 0; if (!isFinite(u) || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) u = 0;
    return ((u * FBL.speed + i * 360 / FBL.n) % 360 + 360) % 360;
  };
  ITEM.fibrelamp = function (c, x, y) {
    var B = FBL, sx = x, sy = y + B.top;
    shadow(c, x, y, 12, 3);
    /* the strands, painted once */
    c.strokeStyle = B.strand; c.lineWidth = 0.6; c.lineCap = 'round';
    for (var i = 0; i < B.n; i++) {
      var p = A.fibreTip(i, x, y), mx = sx + (p[0] - sx) * 0.3, my = Math.min(p[1], sy - B.len * 0.8) - 6;
      c.beginPath(); c.moveTo(sx + (i - (B.n - 1) / 2) * 0.25, sy); c.quadraticCurveTo(mx, my, p[0], p[1]); c.stroke();
    }
    /* the base: a little dark cone with a collar round the strands */
    c.fillStyle = B.base; pen(c, x - 8, y - 1); c.lineTo(x - 3.2, sy + 2); c.lineTo(x + 3.2, sy + 2); c.lineTo(x + 8, y - 1); shut(c);
    c.fillStyle = B.baseL; ell(c, x, y - 1.2, 8, 2.2);
    c.fillStyle = B.base; ell(c, x, y - 1.6, 7.6, 1.8);
    c.fillStyle = B.baseL; c.fillRect(x - 3, sy, 6, 3);
  };
  A.fibreLampLive = function (c, x, y, t, near, still) {
    var B = FBL, glow = near ? 1.6 : 1;
    for (var i = 0; i < B.n; i++) {
      var p = A.fibreTip(i, x, y), h = A.fibreHue(i, t, still), col = 'hsl(' + h.toFixed(0) + ',95%,70%)';
      var g = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], 3.2 * glow);
      g.addColorStop(0, 'hsla(' + h.toFixed(0) + ',100%,75%,0.75)'); g.addColorStop(1, 'hsla(' + h.toFixed(0) + ',100%,70%,0)');
      c.fillStyle = g; circ(c, p[0], p[1], 3.2 * glow);
      c.fillStyle = col; circ(c, p[0], p[1], 1.1);
      c.fillStyle = 'rgba(255,255,255,0.85)'; circ(c, p[0], p[1], 0.45);
    }
  };
  /* v1.438.1: after the rock marks board, a little rock garden for her
     cottage: a low wooden tray of pale sand with three rocks, the sand
     raked into ripples that run across it and round each rock, and a tiny
     rake. When she walks up close the rake glides slowly across the sand,
     smoothing it and drawing the ripples fresh behind it, and then it
     starts again; otherwise it rests at the side (Wikipedia, Japanese dry
     garden: rocks, moss and gravel or sand, raked to look like ripples in
     water; the rocks can stand for mountains or islands; the raked
     patterns are redone often). For less motion the rake rests. The tray,
     sand, ripples and rocks are painted once (ITEM.rockgarden); the rake,
     and the smooth sand ahead of it, are drawn live (A.rockGardenLive). */
  var RKG = { reach: 60, every: 7, rake: 5, w: 19, top: -15, bot: -5, wood: '#a87a4a', woodD: '#7a5432', woodL: '#c8986a', sand: '#efe3c6', line: '#cbb88e', lineL: '#fbf4e2', rock: '#8a8a90', rockD: '#626268', rockL: '#b0b0b6',
    rocks: [[-10, -11.5, 3.2], [3, -9.5, 2.4], [11, -12, 1.8]] };
  A.ROCKGARDEN = RKG;
  /* how far across the rake is, from 0 (left) to 1 (right), or -1 when it
     rests at the side */
  A.rakeAt = function (t, active, still) {
    var u = +t || 0; if (!isFinite(u)) u = 0;
    if (!active || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return -1;
    var p = ((u % RKG.every) + RKG.every) % RKG.every;
    return p < RKG.rake ? p / RKG.rake : -1;
  };
  function rkgRocks(c, x, y) {
    RKG.rocks.forEach(function (r) {
      c.fillStyle = 'rgba(80,60,40,0.18)'; ell(c, x + r[0] + 0.6, y + r[1] + r[2] * 0.45, r[2] * 1.2, r[2] * 0.45);
      c.fillStyle = RKG.rockD; ell(c, x + r[0], y + r[1], r[2] * 1.05, r[2] * 0.8);
      c.fillStyle = RKG.rock; ell(c, x + r[0] - r[2] * 0.12, y + r[1] - r[2] * 0.12, r[2] * 0.9, r[2] * 0.66);
      c.fillStyle = RKG.rockL; ell(c, x + r[0] - r[2] * 0.35, y + r[1] - r[2] * 0.35, r[2] * 0.32, r[2] * 0.2);
    });
  }
  function rkgSand(c, x, y, x0, x1, raked) {
    var B = RKG;
    c.save(); c.beginPath(); c.rect(x0, y + B.top, x1 - x0, B.bot - B.top); c.clip();
    c.fillStyle = B.sand; c.fillRect(x0, y + B.top, x1 - x0, B.bot - B.top);
    if (raked) {
      /* the ripples: lines across the tray, bending round each rock, and rings round the rocks */
      c.lineWidth = 0.45;
      for (var k = 0; k < 5; k++) {
        var ly = y + B.top + 1.2 + k * 1.9;
        c.strokeStyle = B.line; c.beginPath();
        for (var xx = x - B.w; xx <= x + B.w + 0.5; xx += 0.5) {
          var dy = 0;
          B.rocks.forEach(function (r) { var dx = (xx - x - r[0]) / (r[2] * 2.6); if (Math.abs(dx) < 1) dy += (ly - (y + r[1]) > 0 ? 1 : -1) * Math.cos(dx * Math.PI / 2) * r[2] * 0.55; });
          if (xx === x - B.w) c.moveTo(xx, ly + dy); else c.lineTo(xx, ly + dy);
        }
        c.stroke();
      }
      B.rocks.forEach(function (r) {
        for (var n = 1; n <= 2; n++) { c.strokeStyle = B.line; c.beginPath(); c.ellipse(x + r[0], y + r[1], r[2] * (1.15 + n * 0.45), r[2] * (0.85 + n * 0.32), 0, 0, Math.PI * 2); c.stroke(); }
      });
    }
    c.restore();
  }
  ITEM.rockgarden = function (c, x, y) {
    var B = RKG;
    shadow(c, x, y, B.w + 3, 3);
    /* the tray: its front, then its rim round the sand */
    c.fillStyle = B.woodD; c.fillRect(x - B.w - 1.5, y + B.bot, (B.w + 1.5) * 2, -B.bot);
    c.fillStyle = B.wood; c.fillRect(x - B.w - 1.5, y + B.bot, (B.w + 1.5) * 2, -B.bot - 1.4);
    c.fillStyle = B.woodL; c.fillRect(x - B.w - 1.5, y + B.top - 1.5, (B.w + 1.5) * 2, B.bot - B.top + 1.5);
    rkgSand(c, x, y, x - B.w, x + B.w, true);
    rkgRocks(c, x, y);
    /* a tuft of moss by the biggest rock */
    c.fillStyle = '#6a9a4a'; ell(c, x - 13.5, y - 9.8, 1.6, 0.9); ell(c, x - 12, y - 9.2, 1.2, 0.7);
  };
  A.rockGardenLive = function (c, x, y, t, active, still) {
    var B = RKG, p = A.rakeAt(t, active, still), rx;
    if (p >= 0) {
      /* ahead of the rake the sand is smooth; behind it, freshly raked */
      rx = x - B.w + p * B.w * 2;
      rkgSand(c, x, y, rx + 1.2, x + B.w, false);
      c.save(); c.beginPath(); c.rect(rx + 1.2, y + B.top, x + B.w - rx, B.bot - B.top); c.clip(); rkgRocks(c, x, y); c.restore();
      /* the rake: a little comb across the tray with its handle up and back */
      c.fillStyle = B.woodD; c.fillRect(rx, y + B.top + 0.2, 1.2, B.bot - B.top - 0.4);
      c.strokeStyle = B.wood; c.lineWidth = 0.9; c.lineCap = 'round';
      c.beginPath(); c.moveTo(rx + 0.6, y + (B.top + B.bot) / 2); c.lineTo(rx + 2.6, y + B.top - 9); c.stroke();
    } else {
      /* resting along the right-hand edge of the tray */
      c.fillStyle = B.woodD; c.fillRect(x + B.w - 1.4, y + B.top + 0.4, 1.1, B.bot - B.top - 0.8);
      c.strokeStyle = B.wood; c.lineWidth = 0.9; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x + B.w - 0.8, y + (B.top + B.bot) / 2); c.lineTo(x + B.w + 4, y + B.top - 8); c.stroke();
    }
  };
  /* v1.439.1: after the frozen ground board, a northern lights lamp for
     her cottage: a frosted dome on a little dark base, with soft curtains
     of green light, and a band of purple, rippling slowly above it. They
     glow brighter at night, and brighter still when she walks up close
     (Wikipedia, Aurora: a natural light display in the upper atmosphere,
     caused by charged particles from the Sun colliding with atoms in the
     air; in the Arctic it is called the northern lights; green is the most
     common colour, and nitrogen can make blue or purple; it shows as
     curtains, rays and spirals). For less motion the curtains keep still.
     The dome and base are painted once (ITEM.northlamp); the curtains of
     light are drawn live (A.northLampLive). */
  var NLL = { reach: 60, w: 17, bands: [[-27, 9, '98,240,168'], [-36, 8, '74,216,192'], [-45, 6, '180,140,255']], speed: 0.9,
    base: '#26304a', baseL: '#3a4666', dome: '#dfe8f6', domeD: '#b8c8e2' };
  A.NORTHLAMP = NLL;
  /* how far band k's lower edge sits above or below its line, at xx across
     from the middle, at time t; still keeps it as it starts */
  A.auroraWave = function (k, xx, t, still) {
    var u = +t || 0; if (!isFinite(u) || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) u = 0;
    return Math.sin(xx * 0.28 + k * 1.7 + u * NLL.speed * (1 + k * 0.2)) * 2.2 + Math.sin(xx * 0.11 - u * 0.6 + k) * 1.2;
  };
  ITEM.northlamp = function (c, x, y) {
    var B = NLL;
    shadow(c, x, y, 11, 3);
    /* the base, then the frosted dome with a few faint stars on it */
    c.fillStyle = B.base; pen(c, x - 9, y - 1); c.lineTo(x - 7.5, y - 6); c.lineTo(x + 7.5, y - 6); c.lineTo(x + 9, y - 1); shut(c);
    c.fillStyle = B.baseL; ell(c, x, y - 1.2, 9, 2.2);
    c.fillStyle = B.base; ell(c, x, y - 1.6, 8.6, 1.8);
    c.fillStyle = B.domeD; c.beginPath(); c.ellipse(x, y - 6, 7.5, 9, 0, Math.PI, 0); c.fill();
    c.fillStyle = B.dome; c.beginPath(); c.ellipse(x - 0.6, y - 6.3, 6.6, 8.2, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#9ab0d8'; [[-3, -10], [2, -12], [3.5, -8], [-1, -7.5], [0.5, -13.5]].forEach(function (q) { circ(c, x + q[0], y + q[1], 0.45); });
    c.fillStyle = B.baseL; c.fillRect(x - 7.5, y - 6.6, 15, 1.4);
  };
  A.northLampLive = function (c, x, y, t, near, still, dark) {
    var B = NLL, a0 = (dark ? 0.75 : 0.45) * (near ? 1.3 : 1);
    for (var k = 0; k < B.bands.length; k++) {
      var bd = B.bands[k], by = y + bd[0], H = bd[1], xx, top = [], bot = [];
      for (xx = -B.w; xx <= B.w + 0.01; xx += 1) {
        var taper = Math.sin(Math.PI * (xx + B.w) / (2 * B.w)), yb = by + A.auroraWave(k, xx, t, still);
        bot.push([x + xx, yb]); top.push([x + xx, yb - H * taper]);
      }
      var g = c.createLinearGradient(0, by - H - 3, 0, by + 3);
      g.addColorStop(0, 'rgba(' + bd[2] + ',0)'); g.addColorStop(0.75, 'rgba(' + bd[2] + ',' + (a0 * 0.7).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + bd[2] + ',' + Math.min(1, a0).toFixed(3) + ')');
      c.fillStyle = g; c.beginPath();
      top.forEach(function (p, i) { if (!i) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]); });
      for (var i = bot.length - 1; i >= 0; i--) c.lineTo(bot[i][0], bot[i][1]);
      c.closePath(); c.fill();
    }
    /* a faint fan of light from the dome up to the curtains */
    var gf = c.createLinearGradient(0, y - 15, 0, y - 30);
    gf.addColorStop(0, 'rgba(160,250,210,' + (a0 * 0.3).toFixed(3) + ')'); gf.addColorStop(1, 'rgba(160,250,210,0)');
    c.fillStyle = gf; pen(c, x - 4, y - 14); c.lineTo(x - 15, y - 30); c.lineTo(x + 15, y - 30); c.lineTo(x + 4, y - 14); shut(c);
    /* the dome glows softly from inside */
    var gd = c.createRadialGradient(x, y - 9, 0, x, y - 9, 9);
    gd.addColorStop(0, 'rgba(160,250,210,' + (a0 * 0.5).toFixed(3) + ')'); gd.addColorStop(1, 'rgba(160,250,210,0)');
    c.fillStyle = gd; circ(c, x, y - 9, 9);
  };
  /* v1.440.1: after the unusual clouds board, a rain cloud planter for her
     cottage: a little clay pot with a leafy plant in it, and above it, held
     on a thin curved stand, a small white cloud. When she walks up close,
     the cloud gives the plant a short shower of rain, and the drops sparkle
     on its leaves for a moment after; then it rests, and showers again
     (Wikipedia, Rain: rain is drops of water that have condensed from
     water vapour in the air and fall by gravity; in a cloud, tiny drops
     bump together and join into bigger ones, until they are heavy enough
     to fall). For less motion the cloud keeps its rain. The pot, plant,
     stand and cloud are painted once (ITEM.raincloud); the rain and the
     sparkle on the leaves are drawn live (A.rainCloudLive). */
  var RCP = { reach: 60, every: 5, rain: 2, drops: 9, cloudY: -46, cw: 12, plantY: -22, pot: '#c8744a', potD: '#a45a36', potL: '#de9068', soil: '#5a4030', leaf: '#5aa04a', leafD: '#3e7e34', stand: '#5a5a66', drop: '#6aaee8' };
  A.RAINCLOUD = RCP;
  /* how far through its shower the cloud is, from 0 to 1, or -1 while it
     rests */
  A.showerAt = function (t, active, still) {
    var u = +t || 0; if (!isFinite(u)) u = 0;
    if (!active || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return -1;
    var p = ((u % RCP.every) + RCP.every) % RCP.every;
    return p < RCP.rain ? p / RCP.rain : -1;
  };
  /* how bright the sparkle on the leaves is just after a shower, 0 to 1 */
  A.leafSparkle = function (t, active, still) {
    var u = +t || 0; if (!isFinite(u)) u = 0;
    if (!active || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return 0;
    var p = ((u % RCP.every) + RCP.every) % RCP.every - RCP.rain;
    return p >= 0 && p < 1.5 ? 1 - p / 1.5 : 0;
  };
  function rcpLeaves(c, x, y) {
    var B = RCP, L = [[-0.9, 9], [-0.45, 11], [0, 12], [0.45, 11], [0.9, 9]];
    L.forEach(function (q, i) {
      var a = q[0] - Math.PI / 2, ex = x + Math.cos(a) * q[1], ey = y - 13 + Math.sin(a) * q[1];
      c.strokeStyle = B.leafD; c.lineWidth = 0.8; c.beginPath(); c.moveTo(x, y - 13); c.lineTo(ex, ey); c.stroke();
      c.fillStyle = i % 2 ? B.leafD : B.leaf; ell(c, (x + ex) / 2 + Math.cos(a) * 1.5, (y - 13 + ey) / 2 + Math.sin(a) * 1.5, q[1] * 0.42, 1.9, a);
    });
  }
  function rcpCloud(c, x, y) {
    var B = RCP, cy = y + B.cloudY;
    c.fillStyle = '#d6dee8'; [[-7, 2, 5], [0, 2.5, 6], [7, 2, 5]].forEach(function (p) { ell(c, x + p[0], cy + p[1], p[2], p[2] * 0.8); });
    c.fillStyle = '#ffffff'; [[-7, 0, 4.6], [-1.5, -3, 5.6], [5, -1, 5], [9, 1, 3.6]].forEach(function (p) { ell(c, x + p[0], cy + p[1], p[2], p[2] * 0.85); });
  }
  ITEM.raincloud = function (c, x, y) {
    var B = RCP;
    shadow(c, x, y, 10, 3);
    /* the stand: a thin rod from the back of the pot, curving over to hold the cloud */
    c.strokeStyle = B.stand; c.lineWidth = 1.1; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 6.5, y - 10); c.lineTo(x + 6.5, y - 40); c.quadraticCurveTo(x + 6.5, y - 50, x + 1, y + B.cloudY - 2); c.stroke();
    /* the pot and its soil */
    c.fillStyle = B.potD; pen(c, x - 7.5, y - 13); c.lineTo(x - 5.5, y); c.lineTo(x + 5.5, y); c.lineTo(x + 7.5, y - 13); shut(c);
    c.fillStyle = B.pot; pen(c, x - 7.5, y - 13); c.lineTo(x - 5.5, y); c.lineTo(x + 2, y); c.lineTo(x + 2.8, y - 13); shut(c);
    c.fillStyle = B.potL; c.fillRect(x - 8.5, y - 15, 17, 3);
    c.fillStyle = B.soil; ell(c, x, y - 14.6, 7.4, 1.2);
    rcpLeaves(c, x, y);
    rcpCloud(c, x, y);
  };
  A.rainCloudLive = function (c, x, y, t, active, still) {
    var B = RCP, p = A.showerAt(t, active, still), s = A.leafSparkle(t, active, still), i;
    if (p >= 0) {
      /* a shower of short streaks of rain from the cloud down to the leaves */
      var top = y + B.cloudY + 5, bot = y + B.plantY + 2;
      c.strokeStyle = B.drop; c.lineWidth = 0.8; c.lineCap = 'round';
      for (i = 0; i < B.drops; i++) {
        var f = ((p * 3 + (0.5 + i * 0.5698403) % 1) % 1), dx = x - B.cw + 3 + ((0.5 + i * 0.7548777) % 1) * (B.cw * 2 - 6), dy = top + f * (bot - top);
        if (p > 0.85 && f < 0.3) continue;
        c.globalAlpha = 0.85; c.beginPath(); c.moveTo(dx, dy); c.lineTo(dx, dy + 2.6); c.stroke();
      }
      c.globalAlpha = 1;
      /* the cloud a little greyer while it rains */
      c.fillStyle = 'rgba(150,164,184,0.3)'; ell(c, x, y + B.cloudY + 3.2, B.cw - 3, 2);
    }
    if (s > 0) {
      /* drops sparkling on the leaves */
      c.fillStyle = 'rgba(255,255,255,' + (0.9 * s).toFixed(3) + ')';
      [[-5, -19], [-2, -23], [3, -22], [6, -18], [0, -26]].forEach(function (q) { circ(c, x + q[0], y + q[1], 0.7); });
    }
  };
  /* v1.441.1: after the logic gates board, a two-switch lamp for her
     cottage: a little wooden board standing on its edge, with two slide
     switches side by side on its face and a round bulb in a socket on top,
     wired in a row so it works like an AND gate. When she walks up close,
     the switches flick
     on and off in turn, a second each (off and off, on and off, off and
     on, on and on), and the bulb lights only when both are on (Wikipedia,
     AND gate: a high output, 1, results only if all the inputs to the AND
     gate are high). Otherwise, and for less motion, both switches rest on
     and the bulb stays lit. The board, wires, switches and lit bulb are
     painted once (ITEM.twolamp); the switches and bulb as they flick are
     drawn live (A.twoLampLive). */
  var TSL = { reach: 60, every: 4, board: '#b98a5a', boardD: '#94683e', boardL: '#d4a878', wire: '#4a4f5c', on: '#4cc06a', off: '#a4acb8', bulb: '#ffe066', dim: '#cdd3dc', socket: '#8a929e', bulbX: 9, bulbY: -32, swX: [-10, -1], swY: -12 };
  A.TWOLAMP = TSL;
  /* the two switches as they are at time t, 1 for on and 0 for off: they
     rest both on, and flick through each way they can be set while she is
     close */
  A.twoSwitchesAt = function (t, active, still) {
    var u = +t || 0; if (!isFinite(u)) u = 0;
    if (!active || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return [1, 1];
    var n = Math.floor(((u % TSL.every) + TSL.every) % TSL.every / (TSL.every / 4)) % 4;
    return [[0, 0], [1, 0], [0, 1], [1, 1]][n];
  };
  /* like an AND gate: lit only when both are on */
  A.twoLampLit = function (sw) { return !!(sw && sw[0] && sw[1]); };
  function tslSwitch(c, x, y, on) {
    var B = TSL;
    c.fillStyle = on ? B.on : B.off; GG.roundRect(c, x - 3.6, y - 1.9, 7.2, 3.8, 1.9); c.fill();
    c.fillStyle = '#ffffff'; circ(c, on ? x + 1.7 : x - 1.7, y, 1.3);
  }
  function tslBulb(c, x, y, lit) {
    var B = TSL, bx = x + B.bulbX, by = y + B.bulbY;
    c.fillStyle = lit ? B.bulb : B.dim; circ(c, bx, by, 5);
    c.fillStyle = 'rgba(255,255,255,0.6)'; circ(c, bx - 1.6, by - 1.7, 1.4);
  }
  ITEM.twolamp = function (c, x, y) {
    var B = TSL;
    shadow(c, x, y, 16, 3);
    /* the board, standing on its edge, with a lighter face */
    c.fillStyle = B.boardD; c.fillRect(x - 16, y - 24, 32, 24);
    c.fillStyle = B.board; c.fillRect(x - 15, y - 23, 30, 21);
    c.fillStyle = B.boardL; c.fillRect(x - 16, y - 26, 32, 2.5);
    /* the wires: from each switch along the face and up to the socket */
    c.strokeStyle = B.wire; c.lineWidth = 0.9; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x - 15, y + B.swY); c.lineTo(x + B.bulbX - 1, y + B.swY); c.lineTo(x + B.bulbX - 1, y - 24); c.stroke();
    c.beginPath(); c.moveTo(x - 15, y - 5); c.lineTo(x + B.bulbX + 1.5, y - 5); c.lineTo(x + B.bulbX + 1.5, y - 24); c.stroke();
    /* the socket on top, and the bulb, lit */
    c.fillStyle = B.socket; c.fillRect(x + B.bulbX - 3, y - 29, 6, 4);
    c.fillStyle = '#6e7682'; c.fillRect(x + B.bulbX - 3, y - 27, 6, 0.8);
    B.swX.forEach(function (sx) { tslSwitch(c, x + sx, y + B.swY, true); });
    tslBulb(c, x, y, true);
  };
  A.twoLampLive = function (c, x, y, t, active, still) {
    var B = TSL;
    if (!active || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return;
    var sw = A.twoSwitchesAt(t, active, still), lit = A.twoLampLit(sw);
    B.swX.forEach(function (sx, i) { tslSwitch(c, x + sx, y + B.swY, !!sw[i]); });
    if (lit) {
      /* a soft glow round the lit bulb, under the bulb itself */
      var bx = x + B.bulbX, by = y + B.bulbY, g = c.createRadialGradient(bx, by, 4, bx, by, 10);
      g.addColorStop(0, 'rgba(255,236,140,0.6)'); g.addColorStop(1, 'rgba(255,236,140,0)');
      c.fillStyle = g; circ(c, bx, by, 10);
    }
    tslBulb(c, x, y, lit);
  };
  /* v1.442.1: after the surprising rocks board, a crystal jar for her
     cottage: a glass jar of water with a pencil laid across its top, and a
     thread hanging from the pencil into the water with a little seed
     crystal on its end. The crystal grows a little bigger each day for
     CJ.days days from the day she gets it (A.crystalJarDays, as the
     redwood sapling grows), and when she walks up close its faces catch
     the light, one after another; still for less motion (Wikipedia, Seed
     crystal: a small piece of crystal, from which a large crystal is
     grown by dipping it into a supersaturated solution). The jar, water,
     pencil and thread are painted once (ITEM.crystaljar); the crystal is
     drawn live (A.crystalJarLive). In Things it shows fully grown. */
  var CJ = { days: 7, reach: 60, every: 3, glass: 'rgba(120,150,170,0.9)', water: 'rgba(170,215,240,0.55)', pencil: '#f2c230', pencilD: '#c89a1c', rubber: '#f08aa0', wood: '#e8c890', lead: '#4a4a4a', thread: '#f4f0e8',
    cry: '#cfeefa', cryD: '#9ccfe8', cryL: '#ffffff', cx: 0, cy: -12, min: 0.3 };
  A.CRYSTALJAR = CJ;
  /* how many days the crystal has grown since she got it, 0 to CJ.days, or null if she has not got one */
  A.crystalJarDays = function () {
    var d = GG.Save && GG.Save.data, h = d && d.home, since = h && h.since && h.since.crystaljar;
    if (since == null || !GG.Time) return null;
    var n = Math.floor((GG.Time.day || 0) - since);
    return isFinite(n) ? Math.max(0, Math.min(CJ.days, n)) : 0;
  };
  /* how big the crystal is after n days, from a small seed to all of it (1) */
  A.crystalJarSize = function (n) { var k = +n; if (!isFinite(k)) k = 0; k = Math.max(0, Math.min(CJ.days, k)); return CJ.min + (1 - CJ.min) * k / CJ.days; };
  /* which of its faces is catching the light while she is close, 0 to 4, or -1 */
  A.crystalJarGlint = function (t, near, still) {
    var u = +t || 0; if (!isFinite(u)) u = 0;
    if (!near || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return -1;
    var p = ((u % CJ.every) + CJ.every) % CJ.every / CJ.every;
    return p < 0.75 ? Math.min(4, Math.floor(p / 0.15)) : -1;
  };
  /* the crystal's faces: little diamond shapes, each [x, y, half-width, half-height] at full size */
  var CJF = [[0, 0, 4.2, 6.4], [-3.6, 1.8, 2.8, 4.2], [3.4, 2.4, 3, 4.4], [-1.6, -3.6, 2.4, 3.4], [2, -3, 2.2, 3.2]];
  function cjDiamond(c, x, y, hw, hh, col, edge) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x, y - hh); c.lineTo(x + hw, y); c.lineTo(x, y + hh); c.lineTo(x - hw, y); c.closePath(); c.fill();
    c.fillStyle = edge; c.beginPath(); c.moveTo(x, y - hh); c.lineTo(x + hw, y); c.lineTo(x, y + hh * 0.2); c.closePath(); c.fill();
  }
  ITEM.crystaljar = function (c, x, y) {
    var B = CJ;
    shadow(c, x, y, 12, 3);
    /* the water in the jar, then the glass */
    c.fillStyle = B.water; GG.roundRect(c, x - 10.5, y - 26, 21, 25.5, 3); c.fill();
    c.strokeStyle = B.glass; c.lineWidth = 0.9; GG.roundRect(c, x - 11, y - 31, 22, 31, 3.5); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(x - 11, y - 32.5, 22, 2);
    c.strokeStyle = B.glass; c.lineWidth = 0.7; c.beginPath(); c.moveTo(x - 10.5, y - 26); c.lineTo(x + 10.5, y - 26); c.stroke();
    /* the thread from the pencil down into the water */
    c.strokeStyle = B.thread; c.lineWidth = 0.6; c.beginPath(); c.moveTo(x + B.cx, y - 34); c.lineTo(x + B.cx, y + B.cy - 4); c.stroke();
    /* the pencil laid across the top */
    c.fillStyle = B.pencilD; c.fillRect(x - 13, y - 34, 22, 2.6);
    c.fillStyle = B.pencil; c.fillRect(x - 13, y - 34.8, 22, 2);
    c.fillStyle = B.rubber; c.fillRect(x - 15.5, y - 34.8, 2.5, 2.6);
    c.fillStyle = B.wood; pen(c, x + 9, y - 34.8); c.lineTo(x + 13, y - 33.5); c.lineTo(x + 9, y - 32.2); shut(c);
    c.fillStyle = B.lead; pen(c, x + 12, y - 33.85); c.lineTo(x + 13.4, y - 33.5); c.lineTo(x + 12, y - 33.15); shut(c);
  };
  A.crystalJarLive = function (c, x, y, t, still, near, days) {
    var B = CJ, n = days != null ? days : still ? B.days : A.crystalJarDays(); if (n == null) n = B.days;
    var s = A.crystalJarSize(n), g = A.crystalJarGlint(t, near, still), X = x + B.cx, Y = y + B.cy;
    /* the end of the thread down to the top of the crystal */
    c.strokeStyle = B.thread; c.lineWidth = 0.6; c.beginPath(); c.moveTo(X, Y - 4); c.lineTo(X, Y - 6.4 * s); c.stroke();
    CJF.forEach(function (q, i) {
      cjDiamond(c, X + q[0] * s, Y + q[1] * s, q[2] * s, q[3] * s, i === g ? B.cryL : i % 2 ? B.cryD : B.cry, 'rgba(255,255,255,0.55)');
    });
    /* the glass in front catches a little light */
    c.fillStyle = 'rgba(255,255,255,0.28)'; c.fillRect(x - 8.5, y - 28, 1.6, 24);
  };
  /* v1.443.1: after the keeping count board, a counting rods tray for her
     cottage: a little wooden frame standing on two feet, its face a green
     cloth, on which small bamboo rods lie as rod numerals, showing how many
     bugs she has caught: the ones digit with its rods standing up, the tens
     with its rods lying across, the hundreds standing up again, and so on,
     each 6 to 9 with one rod across the others for five, and a space where
     a digit is zero (Wikipedia, Counting rods: vertical rod numbers are
     used for the units, hundreds and ten thousands, the perpendicular rod
     represents five, and a space was used for no units). When she walks up
     close, the rods are laid down one by one, from the left, then rest;
     otherwise, and for less motion, they all lie still. The frame and cloth
     are painted once (ITEM.countrods); the rods are drawn live
     (A.countRodsLive). */
  var CRT = { reach: 60, every: 6, lay: 3, w: 40, top: -30, h: 20, frame: '#9a7448', frameD: '#76552e', cloth: '#3e6656', clothL: '#4e7a68', rod: '#ecd486', rodD: '#a88a44' };
  A.COUNTRODS = CRT;
  /* how many bugs she has caught, from 0 to 99,999 */
  A.countRodsNumber = function () {
    var d = GG.Save && GG.Save.data, o = (d && d.caught) || {}, n = 0;
    for (var k in o) if (o[k] && o[k].count > 0) n += o[k].count;
    return Math.max(0, Math.min(99999, Math.floor(n)));
  };
  /* the rods that show n, left to right, each [x, y, standing up?, how
     long], round the middle of the cloth, a cell of cw across for each
     digit; nothing for zero itself */
  A.countRodsLayout = function (n, cw) {
    var s = String(Math.max(0, Math.floor(n || 0))), R = [], L = s.length, w = cw || 7;
    if (s === '0') return R;
    for (var i = 0; i < L; i++) {
      var d = +s[i], p = L - 1 - i, up = p % 2 === 0, cx = (i - (L - 1) / 2) * w, k, m = d > 5 ? d - 5 : d, g = 1.7;
      if (!d) continue;
      if (up) {
        if (d > 5) R.push([cx, -2.6, false, w * 0.8]);
        for (k = 0; k < m; k++) R.push([cx + (k - (m - 1) / 2) * g, d > 5 ? 1.2 : 0, true, d > 5 ? 5 : 7]);
      } else {
        if (d > 5) R.push([cx, -3.6, true, 4]);
        for (k = 0; k < m; k++) R.push([cx, (k - (m - 1) / 2) * g + (d > 5 ? 1.8 : 0), false, w * 0.8]);
      }
    }
    return R;
  };
  /* how many of its rods are down at time t: all, unless she is close,
     when they are laid one by one and then rest */
  A.countRodsShown = function (count, t, active, still) {
    if (!active || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return count;
    var u = +t || 0; if (!isFinite(u)) u = 0;
    var f = ((u % CRT.every) + CRT.every) % CRT.every / CRT.lay;
    return Math.min(count, Math.floor(f * (count + 1)));
  };
  ITEM.countrods = function (c, x, y) {
    var B = CRT, l = x - B.w / 2;
    shadow(c, x, y, 16, 3);
    /* two little feet, the frame and its green cloth */
    rect(c, B.frameD, l + 2, y - 4, 5, 4); rect(c, B.frameD, l + B.w - 7, y - 4, 5, 4);
    rect(c, B.frameD, l - 1, y + B.top - 1, B.w + 2, B.h + 6);
    rect(c, B.frame, l, y + B.top, B.w, B.h + 4);
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(l, y + B.top, B.w, 1.2);
    rect(c, B.cloth, l + 2.5, y + B.top + 2.5, B.w - 5, B.h - 1);
    c.fillStyle = B.clothL; c.fillRect(l + 2.5, y + B.top + 2.5, B.w - 5, 2);
  };
  A.countRodsLive = function (c, x, y, t, active, still, n) {
    var B = CRT, num = n === undefined ? A.countRodsNumber() : n, L = String(num).length, cw = Math.min(7.5, (B.w - 8) / Math.max(1, L));
    var R = A.countRodsLayout(num, cw), show = A.countRodsShown(R.length, t, active, still);
    var cx = x, cy = y + B.top + 2.5 + (B.h - 1) / 2;
    c.save(); c.lineCap = 'butt';
    for (var i = 0; i < show; i++) {
      var r = R[i], rx = cx + r[0], ry = cy + r[1], h = r[3] / 2;
      nib(c, B.rodD, 1.3); if (r[2]) sline(c, rx, ry - h, rx, ry + h); else sline(c, rx - h, ry, rx + h, ry);
      nib(c, B.rod, 0.8); if (r[2]) sline(c, rx, ry - h, rx, ry + h); else sline(c, rx - h, ry, rx + h, ry);
    }
    c.restore();
  };
  /* v1.444.1: after the weather wonders board, a rainstick for her
     cottage: a long tube of dried cactus, painted with bands of colour and
     capped at both ends, standing upright on a little wooden post. When she walks
     up close, it turns over every few seconds, and as the pebbles inside
     fall to its other end, a few little drops of rain drift down beside it
     for its sound of rain (Wikipedia, Rainstick: a long, hollow tube of
     bamboo or dried cactus with small pins or thorns arranged inside; when
     it is turned, the pebbles fall to the other end, bouncing off them to
     make a sound like falling rain; in South America, believed to have
     been invented by the Mapuche). Otherwise, and for less motion, it
     rests still. The post is painted once (ITEM.rainstick); the stick and
     the drops are drawn live (A.rainstickLive). */
  var RS = { reach: 60, every: 5, turn: 0.9, fall: 2.2, len: 36, w: 6.4, py: -28, rest: Math.PI / 2,
    body: '#c9a36c', bodyD: '#9c7a4a', bodyL: '#e2c08a', cap: '#7a5232', bands: ['#d0564a', '#e6bc44', '#4f9e66', '#4a7ec0'], post: '#8a6238', postD: '#6a4a2a', drop: '#6aa8e0' };
  A.RAINSTICK = RS;
  /* how far it has turned at time t, in half turns: 0 at rest, then one
     more half turn each time it tips over while she is close */
  A.rainstickTurns = function (t, active, still) {
    if (!active || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return 0;
    var u = +t || 0; if (!isFinite(u) || u < 0) u = 0;
    var n = Math.floor(u / RS.every), ph = u - n * RS.every, e = Math.min(1, ph / RS.turn);
    return (n % 2) + e * e * (3 - 2 * e);
  };
  /* how much the drops show, 0 to 1: while the pebbles fall, just after
     each turn */
  A.rainstickDrops = function (t, active, still) {
    if (!active || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return 0;
    var u = +t || 0; if (!isFinite(u) || u < 0) u = 0;
    var ph = u % RS.every - RS.turn;
    if (ph < 0 || ph > RS.fall) return 0;
    return Math.min(1, ph / 0.3, (RS.fall - ph) / 0.5);
  };
  ITEM.rainstick = function (c, x, y) {
    var B = RS;
    shadow(c, x, y, 13, 3);
    rect(c, B.postD, x - 10, y - 4, 20, 4);
    rect(c, B.post, x - 9, y - 5, 18, 2);
    rect(c, B.postD, x - 2, y + B.py, 4, -B.py - 4);
    rect(c, B.post, x - 1.4, y + B.py, 2.2, -B.py - 4);
  };
  A.rainstickLive = function (c, x, y, t, active, still) {
    var B = RS, turns = A.rainstickTurns(t, active, still), a = B.rest + turns * Math.PI, hl = B.len / 2, hw = B.w / 2;
    var px = x, py = y + B.py;
    c.save(); c.translate(px, py); c.rotate(a);
    /* the tube, its painted bands and its two caps */
    c.fillStyle = B.bodyD; c.fillRect(-hl, -hw, B.len, B.w);
    c.fillStyle = B.body; c.fillRect(-hl, -hw, B.len, B.w * 0.72);
    c.fillStyle = B.bodyL; c.fillRect(-hl, -hw + 0.6, B.len, B.w * 0.18);
    B.bands.forEach(function (col, i) { var bx = -hl + B.len * (0.18 + i * 0.2); c.fillStyle = col; c.fillRect(bx, -hw, 2.4, B.w); });
    c.fillStyle = B.cap; c.fillRect(-hl - 1.6, -hw - 0.6, 2.2, B.w + 1.2); c.fillRect(hl - 0.6, -hw - 0.6, 2.2, B.w + 1.2);
    c.restore();
    /* the pivot on the post */
    c.fillStyle = B.postD; circ(c, px, py, 1.6);
    var d = A.rainstickDrops(t, active, still);
    if (d > 0) {
      var u = ((+t || 0) % B.every) - B.turn;
      c.save(); c.globalAlpha *= d; c.fillStyle = B.drop;
      for (var i = 0; i < 6; i++) {
        var dx = px + (i % 2 ? 1 : -1) * (9 + (i >> 1) * 3.5), dy = py - 18 + ((u * 6 + i * 3.7) % 16);
        c.beginPath(); c.moveTo(dx, dy - 2.6); c.quadraticCurveTo(dx + 1.2, dy - 0.6, dx + 1.1, dy); c.arc(dx, dy, 1.1, 0, Math.PI); c.quadraticCurveTo(dx - 1.2, dy - 0.6, dx, dy - 2.6); c.closePath(); c.fill();
      }
      c.restore();
    }
  };
  /* v1.447.1: after the poems board, a haiku scroll for the wall: a hanging
     scroll on a nail, its paper mounted on blue-green cloth between a
     slim wooden rod at the top and a round one at the bottom, with a
     little painting of the season it is now at the top of the paper
     (blossom on a twig in spring, a dragonfly over the reeds in summer,
     coloured leaves in autumn and snow on a bare twig in winter, as the
     four seasons picture has the seasons) and three lines of poem brushed
     in ink below it. Each garden day, the first time she walks up to it, a
     note shows the day's haiku (GG.House.haikuUpdate): one of four for the
     season, written for her garden (A.HAIKU, A.haikuFor). A haiku with a
     little painting like this is called a haiga, often painted by the poet
     with the same brush and ink, and a Japanese hanging scroll is a
     kakemono, rolled up for keeping round the rod at its bottom
     (Wikipedia, Haiga; Kakemono). The scroll is painted once
     (ITEM.haikuscroll); the season's little painting is drawn live
     (A.haikuScrollLive), still for less motion. */
  var HKS = { nail: -58.4, rodTop: -52.6, mount: [-12, -51, 24, 45], paper: [-9.5, -47, 19, 37.5], rodBot: -7,
    pic: [-9, -46, 18, 14], lines: [-27, -22, -17],
    wood: '#6a4a2c', woodL: '#8a6a48', woodD: '#4a301c', knob: '#3a2414', cloth: '#557d86', clothD: '#3f646c', gold: '#c8a860',
    paperC: '#f6efd8', ink: '#3a3540', reach: 42 };
  A.HAIKU_SCROLL = HKS;
  /* four haiku for each season (spring, summer, autumn, winter), three
     lines each, of 5, 7 and 5 sounds, written for her garden */
  A.HAIKU = [
    ['A ladybird climbs', 'to the tip of a grass blade,', 'then opens its wings.'],
    ['Bumblebee, so round,', 'hums her way from bloom to bloom,', 'all dusted with gold.'],
    ['After the spring rain', 'the whole garden smells of earth,', 'and the worms come out.'],
    ['Ants in a long line', 'follow the scent of the trail', 'all the way back home.'],
    ['Over the still pond', 'a blue dragonfly hovers,', 'its wings catching light.'],
    ['A butterfly rests', 'on the warm stone by the gate,', 'its wings open wide.'],
    ['Crickets in the grass', 'rub their wings to make a song', 'all the summer night.'],
    ['Quiet garden night:', 'a moth flutters round the lamp', 'under a full moon.'],
    ['Red leaves drifting down', 'settle on the quiet pond', 'like tiny bright boats.'],
    ['Under the old log', 'a pill woodlouse rolls up tight,', 'round as a marble.'],
    ['High in the grey sky', 'the geese fly south in a V,', 'calling as they go.'],
    ['A hedgehog curls up', 'in a warm nest of dry leaves', 'to sleep till spring comes.'],
    ['Snow on the bird bath,', 'a robin hops on the fence,', 'its red breast so bright.'],
    ['Frost on the window', 'has drawn ferns of ice all night', 'while the garden sleeps.'],
    ['Snowflakes drifting down,', 'each one a star with six points,', 'no two quite the same.'],
    ['Under the pond\u2019s ice', 'the frogs rest down in the mud,', 'waiting for the spring.']
  ];
  /* the day's haiku: one of the four for the season it is now (month as
     the four seasons picture takes it), by the garden day */
  A.haikuFor = function (day, month) {
    var k = A.seasonsPicSeason(month), d = Math.floor(+day || 0);
    if (!isFinite(d)) d = 0;
    return A.HAIKU[k * 4 + ((d % 4) + 4) % 4];
  };
  ITEM.haikuscroll = function (c, x, y) {
    var S = HKS, m = S.mount, p = S.paper, i, j;
    /* the nail and the cord up to it */
    c.fillStyle = 'rgba(60,35,15,0.14)'; circ(c, x + 0.6, y + S.nail + 0.8, 1.6);
    nib(c, '#8a6a45', 0.8); pen(c, x - 9, y + S.rodTop + 0.5); c.lineTo(x, y + S.nail); c.lineTo(x + 9, y + S.rodTop + 0.5); c.stroke();
    c.fillStyle = '#8a8a90'; circ(c, x, y + S.nail, 1.3);
    /* its shadow on the wall, the cloth and the paper */
    rect(c, 'rgba(0,0,0,0.12)', x + m[0] + 1.5, y + m[1] + 1.5, m[2], m[3]);
    rect(c, S.cloth, x + m[0], y + m[1], m[2], m[3]);
    rect(c, S.clothD, x + m[0] + m[2] - 2, y + m[1], 2, m[3]);
    rect(c, S.gold, x + p[0] - 0.5, y + p[1] - 1.6, p[2] + 1, 1);
    rect(c, S.gold, x + p[0] - 0.5, y + p[1] + p[3] + 0.6, p[2] + 1, 1);
    rect(c, S.paperC, x + p[0], y + p[1], p[2], p[3]);
    /* the slim rod at the top */
    rect(c, S.woodD, x - 13, y + S.rodTop, 26, 2.6);
    rect(c, S.woodL, x - 13, y + S.rodTop, 26, 0.9);
    /* the three lines of poem, brushed in ink: short, long, short */
    var words = [[3, 2.5, 3.5], [4, 2, 3.6, 3.2], [2.6, 4, 2.6]];
    c.lineCap = 'round';
    for (i = 0; i < 3; i++) {
      var wx = x - 7 + (i === 1 ? 0 : 1.2), ly = y + S.lines[i];
      for (j = 0; j < words[i].length; j++) {
        nib(c, S.ink, j % 2 ? 0.9 : 1.1); sline(c, wx, ly, wx + words[i][j], ly + (j % 2 ? 0.2 : -0.15));
        wx += words[i][j] + 1.3;
      }
    }
    /* the round rod at the bottom, with its knobs */
    rect(c, S.wood, x - 12, y + S.rodBot, 24, 3.6);
    rect(c, S.woodL, x - 12, y + S.rodBot + 0.5, 24, 0.9);
    c.fillStyle = S.knob; rr(c, x - 15.5, y + S.rodBot - 0.4, 3.8, 4.4, 1.4); rr(c, x + 11.7, y + S.rodBot - 0.4, 3.8, 4.4, 1.4);
  };
  /* a leaf on its stalk, hanging from (x, y) at angle ang (0 straight
     down), with its middle vein */
  function hksLeaf(c, x, y, ang, col) {
    c.save(); c.translate(x, y); c.rotate(ang);
    nib(c, '#7a5434', 0.45); sline(c, 0, 0, 0, 1.2);
    c.fillStyle = col; pen(c, 0, 1);
    c.quadraticCurveTo(2.3, 2.6, 0, 5.6); c.quadraticCurveTo(-2.3, 2.6, 0, 1); c.fill();
    nib(c, 'rgba(110,60,20,0.55)', 0.35); sline(c, 0, 1.4, 0, 5);
    c.restore();
  }
  /* the season's little painting at the top of the paper; calm (or less
     motion) holds it still */
  A.haikuScrollLive = function (c, x, y, t, calm, month) {
    var S = HKS, k = A.seasonsPicSeason(month), u = calm ? 0 : +t || 0, i;
    if (!isFinite(u) || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) u = 0;
    var X = x + S.pic[0], Y = y + S.pic[1], W = S.pic[2], H = S.pic[3];
    c.save(); c.beginPath(); c.rect(X, Y, W, H); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 0) {
      /* spring: a twig of blossom, a petal drifting down */
      nib(c, '#5a3e2a', 0.9); pen(c, X + 0.5, Y + 2.5); c.quadraticCurveTo(X + 8, Y + 4, X + 16, Y + 9); c.stroke();
      nib(c, '#5a3e2a', 0.6); pen(c, X + 8, Y + 4.6); c.lineTo(X + 10, Y + 1.5); c.stroke();
      flower5(c, X + 5.5, Y + 4.2, 1.2, '#f6a8c0', '#e06a90');
      flower5(c, X + 10, Y + 1.8, 1, '#f8bccf', '#e06a90');
      flower5(c, X + 12.5, Y + 7.4, 1.15, '#f6a8c0', '#e06a90');
      var pf = (u * 0.22) % 1, px = X + 13 + Math.sin(u * 1.6) * 1.6, py = Y + 9 + pf * 6;
      c.save(); c.globalAlpha *= calm || !u ? 1 : Math.min(1, (1 - pf) * 3);
      c.fillStyle = '#f6a8c0'; ell(c, calm || !u ? X + 7 : px, calm || !u ? Y + 11 : py, 0.9, 0.55);
      c.restore();
    } else if (k === 1) {
      /* summer: reeds, and a dragonfly hovering over them */
      nib(c, '#5a9a4a', 0.7);
      pen(c, X + 3, Y + H); c.quadraticCurveTo(X + 3.5, Y + 8, X + 2, Y + 4); c.stroke();
      pen(c, X + 5, Y + H); c.quadraticCurveTo(X + 5.5, Y + 9, X + 7, Y + 6); c.stroke();
      pen(c, X + 15, Y + H); c.quadraticCurveTo(X + 15.5, Y + 9, X + 16.5, Y + 6.5); c.stroke();
      var dx = X + 10.5 + Math.sin(u * 0.7) * 1.6, dy = Y + 5 + Math.sin(u * 1.3) * 0.9;
      c.fillStyle = 'rgba(190,225,245,0.9)';
      ell(c, dx - 1.2, dy - 1.2, 1.9, 0.7); ell(c, dx + 1.2, dy - 1.2, 1.9, 0.7);
      ell(c, dx - 1, dy + 0.9, 1.5, 0.6); ell(c, dx + 1, dy + 0.9, 1.5, 0.6);
      nib(c, '#3a7ad8', 0.8); sline(c, dx - 3.2, dy, dx + 1.6, dy);
      c.fillStyle = '#2a5ab0'; circ(c, dx + 2.1, dy, 0.8);
    } else if (k === 2) {
      /* autumn: a twig of coloured leaves on their stalks, each with its
         middle vein, and one drifting down */
      nib(c, '#5a3e2a', 0.9); pen(c, X + 1, Y + 1.5); c.quadraticCurveTo(X + 8, Y + 3, X + 15.5, Y + 2.2); c.stroke();
      var AL = [[4.5, 2.4, 1.05, '#e07a2e'], [9.5, 3, 1.5, '#c8642e'], [14, 2.5, 0.95, '#e0a83a']];
      for (i = 0; i < AL.length; i++) hksLeaf(c, X + AL[i][0], Y + AL[i][1], AL[i][2], AL[i][3]);
      var lf = (u * 0.18) % 1, lx = X + 7 + Math.sin(u * 1.2) * 2.4, ly = Y + 6.5 + lf * 6;
      c.save(); c.globalAlpha *= calm || !u ? 1 : Math.min(1, (1 - lf) * 3);
      hksLeaf(c, calm || !u ? X + 6 : lx, calm || !u ? Y + 9.5 : ly, calm || !u ? 0.3 : 0.6 + Math.sin(u * 1.2) * 1.1, '#d8782e');
      c.restore();
    } else {
      /* winter: snow on a bare twig, and a few flakes falling */
      nib(c, '#5a3e2a', 0.9); pen(c, X + 0.5, Y + 4); c.quadraticCurveTo(X + 8, Y + 5.5, X + 16, Y + 3.5); c.stroke();
      nib(c, '#5a3e2a', 0.6); pen(c, X + 7, Y + 5); c.lineTo(X + 9.5, Y + 8.5); c.stroke();
      /* a ridge of snow lying along the top of the twig */
      for (var pass = 0; pass < 2; pass++) {
        c.fillStyle = pass ? '#ffffff' : '#c4cedb';
        for (var q = 0.04; q <= 0.93; q += 0.045) {
          var bx = (1 - q) * (1 - q) * 0.5 + 2 * (1 - q) * q * 8 + q * q * 16, by = (1 - q) * (1 - q) * 4 + 2 * (1 - q) * q * 5.5 + q * q * 3.5;
          circ(c, X + bx, Y + by - 0.75 + (pass ? 0 : 0.3), 0.75 + 0.3 * Math.abs(Math.sin(q * 11)) + (pass ? 0 : 0.25));
        }
      }
      c.fillStyle = '#8aa4c0';
      for (i = 0; i < 4; i++) {
        var ff = ((u * 0.16 + i * 0.27) % 1), fx = X + 2.5 + i * 4.2 + Math.sin(u * 1.1 + i) * 0.8, fy = Y + 6 + ff * 8;
        circ(c, calm || !u ? X + 2.5 + i * 4.2 : fx, calm || !u ? Y + 7 + (i % 2) * 4 : fy, 0.55);
      }
    }
    c.restore();
  };
  /* v1.448.1: after the craters board, a crater tray for her cottage: a
     low wooden tray of fine grey sand, like the dust on the Moon, with
     three glass marbles. When she walks up close, the sand is smoothed
     flat, and then the marbles drop into it one by one, and each leaves a
     round crater with a raised rim and streaks of sand thrown out all
     round it, and rests at the back of it; when she walks away, the
     three craters stay (Wikipedia, Impact crater: impact craters
     typically have raised rims and floors lower than the land around
     them; most of the material thrown out lands within a few crater radii,
     and the radial streaks it leaves are called a ray system). For less
     motion it stays as it is. The tray and the smooth sand are painted
     once (ITEM.cratertray); the craters and marbles are drawn live
     (A.craterTrayLive). */
  var CTR = { reach: 60, w: 19, top: -15, bot: -5, fall: 0.4, smooth: 1, drops: [1.2, 3.5, 5.8], cycle: 8.8, high: 26,
    wood: '#a87a4a', woodD: '#7a5432', woodL: '#c8986a', sand: '#b8b4ac', ray: '#dcd8d0', rim: '#d4d0c8', bowl0: '#86827a', bowl1: '#aaa69e',
    marble: '#4a8ad8', marbleD: '#2e62a8',
    spots: [[-10, -10.5], [1, -8.8], [11, -11]] };
  A.CRATERTRAY = CTR;
  A._craterTrays = {};
  /* each tray's own clock: when she came close to it (t0), or null */
  A.craterTrayState = function (x, y) { var k = Math.round(x) + ',' + Math.round(y); return A._craterTrays[k] || (A._craterTrays[k] = { t0: null }); };
  /* how things stand u seconds after she came close (u < 0: she is not
     close): for each marble, how far it has fallen (0 to 1, or -1 not yet
     dropped), how big its crater is (0 to 1) and how clearly it shows (0
     to 1, as the sand is smoothed) */
  A.craterTrayAt = function (u, still) {
    var B = CTR, i, out = [];
    var v = +u; if (!isFinite(v)) v = -1;
    if (v < 0 || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) {
      for (i = 0; i < 3; i++) out.push({ fall: 1, size: 1, show: 1 });
      return out;
    }
    var p = v % B.cycle;
    for (i = 0; i < 3; i++) {
      if (p < B.smooth) { out.push({ fall: 1, size: 1, show: 1 - p / B.smooth }); continue; }
      var d = p - B.drops[i];
      if (d < 0) out.push({ fall: -1, size: 0, show: 0 });
      else if (d < B.fall) out.push({ fall: d / B.fall, size: 0, show: 0 });
      else out.push({ fall: 1, size: Math.min(1, (d - B.fall) / 0.25), show: 1 });
    }
    return out;
  };
  ITEM.cratertray = function (c, x, y) {
    var B = CTR;
    shadow(c, x, y, B.w + 3, 3);
    c.fillStyle = B.woodD; c.fillRect(x - B.w - 1.5, y + B.bot, (B.w + 1.5) * 2, -B.bot);
    c.fillStyle = B.wood; c.fillRect(x - B.w - 1.5, y + B.bot, (B.w + 1.5) * 2, -B.bot - 1.4);
    c.fillStyle = B.woodL; c.fillRect(x - B.w - 1.5, y + B.top - 1.5, (B.w + 1.5) * 2, B.bot - B.top + 1.5);
    c.fillStyle = B.sand; c.fillRect(x - B.w, y + B.top, B.w * 2, B.bot - B.top);
    c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(x - B.w, y + B.top, B.w * 2, 1.2);
  };
  function ctrMarble(c, x, y, r) {
    c.fillStyle = CTR.marbleD; circ(c, x, y, r);
    c.fillStyle = CTR.marble; circ(c, x - r * 0.12, y - r * 0.12, r * 0.82);
    c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, x - r * 0.38, y - r * 0.4, r * 0.28);
  }
  A.craterTrayLive = function (c, x, y, t, u, still) {
    var B = CTR, S = A.craterTrayAt(u, still), i;
    c.save(); c.beginPath(); c.rect(x - B.w, y + B.top, B.w * 2, B.bot - B.top); c.clip();
    for (i = 0; i < 3; i++) {
      var s = S[i], cx = x + B.spots[i][0], cy = y + B.spots[i][1];
      if (s.size <= 0 || s.show <= 0) continue;
      var k = s.size, a = s.show;
      c.save(); c.globalAlpha *= a;
      /* sand thrown out all round: a pale blanket, and a few soft broad
         streaks, the rays */
      var bl = c.createRadialGradient(cx, cy, 2.5 * k, cx, cy, 7.5 * k);
      bl.addColorStop(0, 'rgba(226,222,214,0.8)'); bl.addColorStop(1, 'rgba(226,222,214,0)');
      c.save(); c.translate(cx, cy); c.scale(1, 0.45); c.translate(-cx, -cy);
      c.fillStyle = bl; circ(c, cx, cy, 7.5 * k);
      c.fillStyle = 'rgba(226,222,214,0.35)';
      for (var r = 0; r < 4; r++) {
        var ang = r / 4 * Math.PI * 2 + i * 0.9 + 0.4, L = (9 + (r % 2) * 2) * k, wd = 0.42;
        c.beginPath(); c.moveTo(cx + Math.cos(ang - wd) * 3.6 * k, cy + Math.sin(ang - wd) * 3.6 * k);
        c.lineTo(cx + Math.cos(ang) * L, cy + Math.sin(ang) * L);
        c.lineTo(cx + Math.cos(ang + wd) * 3.6 * k, cy + Math.sin(ang + wd) * 3.6 * k); c.closePath(); c.fill();
      }
      c.restore();
      /* the raised rim, and the bowl, its far side in shadow */
      c.fillStyle = B.rim; ell(c, cx, cy, 4.6 * k, 2.1 * k);
      var g = c.createLinearGradient(0, cy - 1.6 * k, 0, cy + 1.6 * k);
      g.addColorStop(0, B.bowl0); g.addColorStop(1, B.bowl1);
      c.fillStyle = g; ell(c, cx, cy + 0.15 * k, 3.5 * k, 1.4 * k);
      c.restore();
    }
    c.restore();
    /* the marbles: falling, then resting in their craters */
    for (i = 0; i < 3; i++) {
      var m = S[i], mx = x + B.spots[i][0], my = y + B.spots[i][1];
      if (m.fall < 0) continue;
      if (m.fall < 1) {
        var h = B.high * (1 - m.fall * m.fall);
        c.fillStyle = 'rgba(60,50,40,' + (0.1 + 0.2 * m.fall) + ')'; ell(c, mx, my + 0.4, 1.2 + m.fall * 0.6, 0.5);
        ctrMarble(c, mx, my - 0.4 - h, 1.5);
      } else if (m.show > 0) {
        c.save(); c.globalAlpha *= m.show;
        ctrMarble(c, mx - 1.1, my - 0.2, 1.25);
        /* the near lip of the crater, in front of the marble's foot */
        c.save(); c.beginPath(); c.rect(mx - 6, my + 0.55, 12, 3); c.clip();
        c.fillStyle = B.rim; ell(c, mx, my + 0.15, 3.6, 1.45); c.fillStyle = B.bowl1; ell(c, mx, my + 0.05, 3.1, 1.05); c.restore();
        c.restore();
      }
    }
  };
  /* v1.449.1: after the paints board, a paint box for her cottage: a little
     tin of watercolours, six pans of colour in a row, with a brush, and a
     sheet of white paper held in its open lid. When she walks up close, the
     paper is fresh again, and then the brush paints three washes onto it,
     one by one: yellow, then blue, then red; each wash is see-through, so
     where two cross, the colour under it shows through and the two make a
     new one: green, orange and purple (Wikipedia, Watercolor painting:
     transparency is the main characteristic of watercolours). When she
     walks away, the three washes stay. For less motion it stays as it is.
     The tin, its pans, its lid and the white paper are painted once
     (ITEM.paintbox); the washes and the brush are drawn live
     (A.paintBoxLive). */
  var PNTB = { reach: 60, w: 18, top: -14, bot: -4, lidTop: -40, clean: 1, starts: [1.3, 3.5, 5.7], paint: 1.1, cycle: 9.2,
    tin: '#b84a3e', tinD: '#8a3028', tinL: '#d86a5a', enamel: '#efe8dc', paper: '#fbf8f0', pan: '#e8e4dc',
    pans: ['#f2c94a', '#f08a3a', '#e0505a', '#8a5ac0', '#4a90d8', '#5aa64a'],
    wash: ['#f6dc5a', '#64b8f0', '#f07a8a'],
    spots: [[-4, -29, 7.5, 5.5], [3.5, -27, 7.5, 5.5], [-0.5, -22.5, 7.5, 5]] };
  A.PAINTBOX = PNTB;
  A._paintBoxes = {};
  /* each box's own clock: when she came close to it (t0), or null */
  A.paintBoxState = function (x, y) { var k = Math.round(x) + ',' + Math.round(y); return A._paintBoxes[k] || (A._paintBoxes[k] = { t0: null }); };
  /* how things stand u seconds after she came close (u < 0: she is not
     close): for each wash, how far it has spread (0 to 1) and how clearly
     it shows (0 to 1, as the paper is made fresh), and which wash the brush
     is painting (-1: none) and how far through it */
  A.paintBoxAt = function (u, still) {
    var B = PNTB, i, out = { washes: [], brush: -1, along: 0 };
    var v = +u; if (!isFinite(v)) v = -1;
    if (v < 0 || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) {
      for (i = 0; i < 3; i++) out.washes.push({ grow: 1, show: 1 });
      return out;
    }
    var p = v % B.cycle;
    for (i = 0; i < 3; i++) {
      if (p < B.clean) { out.washes.push({ grow: 1, show: 1 - p / B.clean }); continue; }
      var d = p - B.starts[i];
      if (d < 0) out.washes.push({ grow: 0, show: 0 });
      else if (d < B.paint) { out.washes.push({ grow: d / B.paint, show: 1 }); out.brush = i; out.along = d / B.paint; }
      else out.washes.push({ grow: 1, show: 1 });
    }
    return out;
  };
  ITEM.paintbox = function (c, x, y) {
    var B = PNTB, i;
    shadow(c, x, y, B.w + 3, 3);
    /* the lid, standing open at the back and leaning away a little, white
       inside, with its sheet of paper */
    c.fillStyle = B.tin; pbxLid(c, x, y, 0); c.fill();
    c.fillStyle = B.enamel; pbxLid(c, x, y, 1.3); c.fill();
    c.fillStyle = B.paper; pbxLid(c, x, y, 2.8); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.08)'; c.fillRect(x - B.w + 1.3, y + B.top - 1.6, B.w * 2 - 2.6, 1.6);
    /* the tin, its top with six pans of colour in a row and a brush */
    c.fillStyle = B.tinD; c.fillRect(x - B.w, y + B.top, B.w * 2, B.bot - B.top);
    c.fillStyle = B.enamel; c.fillRect(x - B.w, y + B.top, B.w * 2, 5);
    for (i = 0; i < 6; i++) {
      var px = x - B.w + 2.2 + i * 5.6;
      c.fillStyle = B.pan; c.fillRect(px, y + B.top + 0.8, 4.8, 3.4);
      c.fillStyle = B.pans[i]; c.fillRect(px + 0.6, y + B.top + 1.3, 3.6, 2.4);
    }
    c.fillStyle = B.tinL; c.fillRect(x - B.w, y + B.top + 5, B.w * 2, 1);
    c.fillStyle = B.tin; c.fillRect(x - B.w, y + B.bot, B.w * 2, 1.2);
  };
  /* the open lid's outline, inset by m: a little narrower at the top, as it
     leans away */
  function pbxLid(c, x, y, m) {
    var B = PNTB, lean = 2.5;
    c.beginPath(); c.moveTo(x - B.w + m, y + B.top - (m ? 0.6 * m : 0)); c.lineTo(x - B.w + lean + m, y + B.lidTop + m);
    c.lineTo(x + B.w - lean - m, y + B.lidTop + m); c.lineTo(x + B.w - m, y + B.top - (m ? 0.6 * m : 0)); c.closePath();
  }
  /* the little brush, its tip at (x, y), lying back to the right */
  function pbxBrush(c, x, y, a) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = '#c8553a'; GG.roundRect(c, 4.6, -0.8, 11.5, 1.6, 0.8); c.fill();
    c.fillStyle = '#b8bcc4'; c.fillRect(2.4, -1, 2.4, 2);
    c.fillStyle = '#5a4a3a'; c.beginPath(); c.moveTo(2.6, -1); c.quadraticCurveTo(0.6, -0.8, 0, 0); c.quadraticCurveTo(0.6, 0.8, 2.6, 1); c.closePath(); c.fill();
    c.restore();
  }
  A.paintBoxLive = function (c, x, y, t, u, still) {
    var B = PNTB, S = A.paintBoxAt(u, still), i;
    c.save(); pbxLid(c, x, y, 2.8); c.clip();
    var op = c.globalCompositeOperation;
    c.globalCompositeOperation = 'multiply';
    for (i = 0; i < 3; i++) {
      var s = S.washes[i], P = B.spots[i];
      if (s.grow <= 0 || s.show <= 0) continue;
      var k = 0.35 + 0.65 * s.grow;
      c.save(); c.globalAlpha *= s.show * 0.85;
      c.fillStyle = B.wash[i]; ell(c, x + P[0], y + P[1], P[2] * k, P[3] * k);
      c.restore();
    }
    c.globalCompositeOperation = op;
    c.restore();
    /* the brush, painting the wash it is on in little loops, or lying on
       the tin when it is done */
    if (S.brush >= 0) {
      var Q = B.spots[S.brush], g = S.along, r = 2 + 2 * g, an = g * 14;
      pbxBrush(c, x + Q[0] + Math.cos(an) * r, y + Q[1] + Math.sin(an) * r * 0.7, -0.7);
    } else pbxBrush(c, x - 12, y + B.top + 6.8, -0.12);
  };
  /* v1.452.1: after the deltas board, a delta tray for her cottage: a
     long wooden tray of sand that slopes gently down to a little pool at
     its far end, with a small tank of water at its top end. When she
     walks up close, the sand is smoothed, and then water runs down from
     the tank in a little stream; where it reaches the still water of the
     pool, it drops the sand it carries, and a little delta grows out into
     the pool, splitting into channels as it grows; when she walks away,
     the delta stays (Wikipedia, River delta: a landform, typically
     triangular, created by the deposition of the sediments carried by the
     waters of a river, where it enters slow-moving or standing water).
     For less motion it stays as it is. The tray, its sand, its pool and
     its tank are painted once (ITEM.deltatray); the stream and the delta
     are drawn live (A.deltaTrayLive). */
  var DLT = { reach: 60, w: 21, top: -15, bot: -5, smooth: 1, flow0: 1.2, flow: 1.2, grow0: 2.5, grow: 4, cycle: 9.6,
    wood: '#a87a4a', woodD: '#7a5432', woodL: '#c8986a', sand: '#d8c08a', sandL: '#e8d4a4', fan: '#ecdcb0', pool: '#5a9ad8', poolL: '#8cc0ec',
    stream: '#4a8ad0', tank: '#9aa4b0', tankD: '#6e7884', tankW: '#6aaee8', poolX: 9, tankX: -21, tankW2: 7, my: -10,
    splits: [0.3, 0.6, 0.85] };
  A.DELTATRAY = DLT;
  A._deltaTrays = {};
  /* each tray's own clock: when she came close to it (t0), or null */
  A.deltaTrayState = function (x, y) { var k = Math.round(x) + ',' + Math.round(y); return A._deltaTrays[k] || (A._deltaTrays[k] = { t0: null }); };
  /* how things stand u seconds after she came close (u < 0: she is not
     close): how clearly the last stream and delta show (0 to 1, as the
     sand is smoothed), how far the stream has run (0 to 1), how far the
     delta has grown (0 to 1) and how many channels it has split into
     (1 to 4) */
  A.deltaTrayAt = function (u, still) {
    var B = DLT, out = { show: 1, flow: 1, grow: 1, channels: 4 };
    var v = +u; if (!isFinite(v)) v = -1;
    if (v < 0 || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return out;
    var p = v % B.cycle;
    if (p < B.smooth) { out.show = 1 - p / B.smooth; return out; }
    out.show = 1;
    out.flow = Math.max(0, Math.min(1, (p - B.flow0) / B.flow));
    out.grow = Math.max(0, Math.min(1, (p - B.grow0) / B.grow));
    out.channels = 1; for (var i = 0; i < B.splits.length; i++) if (out.grow >= B.splits[i]) out.channels++;
    if (out.flow <= 0) { out.grow = 0; out.channels = 0; }
    return out;
  };
  ITEM.deltatray = function (c, x, y) {
    var B = DLT;
    shadow(c, x, y, B.w + 3, 3);
    c.fillStyle = B.woodD; c.fillRect(x - B.w - 1.5, y + B.bot, (B.w + 1.5) * 2, -B.bot);
    c.fillStyle = B.wood; c.fillRect(x - B.w - 1.5, y + B.bot, (B.w + 1.5) * 2, -B.bot - 1.4);
    c.fillStyle = B.woodL; c.fillRect(x - B.w - 1.5, y + B.top - 1.5, (B.w + 1.5) * 2, B.bot - B.top + 1.5);
    /* the sand, a little paler at its top end, where it is higher */
    var g = c.createLinearGradient(x - B.w, 0, x + B.poolX, 0);
    g.addColorStop(0, B.sandL); g.addColorStop(1, B.sand);
    c.fillStyle = g; c.fillRect(x - B.w, y + B.top, B.w * 2, B.bot - B.top);
    /* the pool at the far end */
    c.fillStyle = B.pool; c.fillRect(x + B.poolX, y + B.top, B.w - B.poolX, B.bot - B.top);
    c.fillStyle = B.poolL; c.fillRect(x + B.poolX + 2, y + B.top + 2, B.w - B.poolX - 4, 0.8); c.fillRect(x + B.poolX + 4, y + B.bot - 3, B.w - B.poolX - 7, 0.7);
    /* the little metal tank of water at the top end, with its lid, a
       blue stripe and a spout */
    var tx = x + B.tankX + 0.5, tw = B.tankW2;
    c.fillStyle = B.tank; c.fillRect(tx, y + B.top - 8, tw, 12);
    c.fillStyle = B.tankD; c.fillRect(tx - 0.5, y + B.top - 9.4, tw + 1, 1.8);
    c.fillStyle = B.tankW; c.fillRect(tx, y + B.top - 4, tw, 1.6);
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(tx + 1, y + B.top - 7.4, 0.8, 10.6);
    c.fillStyle = B.tankD; c.fillRect(tx + tw, y + B.my - 1, 2, 1.4);
  };
  A.deltaTrayLive = function (c, x, y, t, u, still) {
    var B = DLT, S = A.deltaTrayAt(u, still), sx = x + B.tankX + B.tankW2 + 2, ex = x + B.poolX, my = y + B.my;
    if (S.show <= 0 || S.flow <= 0) return;
    c.save(); c.beginPath(); c.rect(x - B.w, y + B.top, B.w * 2, B.bot - B.top); c.clip();
    c.globalAlpha *= S.show;
    c.lineCap = 'round'; c.lineJoin = 'round';
    /* the delta: a fan of new sand growing out into the pool */
    if (S.grow > 0) {
      var k = S.grow, L = 1 + 8.5 * k, hw = 1 + 3.6 * k;
      c.fillStyle = B.fan;
      c.beginPath(); c.moveTo(ex - 1, my - 0.8); c.quadraticCurveTo(ex + L * 0.45, my - hw * 1.15, ex + L * 0.9, my - hw * 0.75); c.quadraticCurveTo(ex + L * 1.15, my, ex + L * 0.9, my + hw * 0.75); c.quadraticCurveTo(ex + L * 0.45, my + hw * 1.15, ex - 1, my + 0.8); c.closePath(); c.fill();
      /* its channels, splitting again and again as it grows, like the
         branches of a tree */
      var n = S.channels, px = ex + L * 0.35, f = function (a, b, cc, d) { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo((a + cc) / 2, (b + d) / 2 + 0.2, cc, d); c.stroke(); };
      c.strokeStyle = B.stream; c.lineWidth = 0.75;
      if (n <= 1) f(ex, my, ex + L * 0.95, my);
      else {
        f(ex, my, px, my);
        c.lineWidth = 0.6;
        var ux = ex + L * 0.65, uy = my - hw * 0.35, lx = ux, ly = my + hw * 0.35;
        if (n >= 3) { f(px, my, ux, uy); f(ux, uy, ex + L * 0.95, my - hw * 0.7); f(ux, uy, ex + L, my - hw * 0.15); }
        else f(px, my, ex + L * 0.95, my - hw * 0.5);
        if (n >= 4) { f(px, my, lx, ly); f(lx, ly, ex + L, my + hw * 0.15); f(lx, ly, ex + L * 0.95, my + hw * 0.7); }
        else f(px, my, ex + L * 0.95, my + hw * 0.5);
      }
    }
    /* the stream running down the sand from the tank */
    var fx = sx + (ex - sx) * S.flow;
    c.strokeStyle = B.stream; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(sx, my); c.quadraticCurveTo((sx + fx) / 2, my + 1.2 * S.flow, fx, my); c.stroke();
    if (S.flow < 1) { c.fillStyle = B.poolL; circ(c, fx, my, 0.8); }
    c.restore();
  };
  /* v1.453.1: after the rings board, a Saturn lamp for her cottage: a
     glowing ball, banded like Saturn, on a little wooden stand, with a
     clear ring round it. When she walks up close it glows brighter, and
     its ring slowly tilts shut until it is seen edge on and almost
     vanishes, then tilts open again, as Saturn's rings seem to do from
     the Earth: the Earth passes through the plane of the rings every 13
     to 15 years, and in 1612 they vanished from Galileo's view, to come
     back in 1613 (Wikipedia, Rings of Saturn). For less motion its ring
     stays open. The stand is painted once (ITEM.saturnlamp); the glowing
     ball and its ring are drawn live (A.saturnLampLive). */
  var SLM = { reach: 60, cy: -24, r: 8.5, rx: 17, ry: 5.2, tilt: -0.2, cycle: 8, shut0: 0.8, shut: 2.6, hold: 0.8, open: 2.6, glow0: 0.45, rise: 0.6,
    ball: '#f6e2a4', ballD: '#cfa45a', band: 'rgba(160,110,50,0.26)', ring: '#efe0b8', ringD: '#c8b48a', halo: '255,228,160',
    wood: '#6b4a2e', woodL: '#8a5f36' };
  A.SATURNLAMP = SLM;
  A._saturnLamps = {};
  /* each lamp's own clock: when she came close to it (t0), or null */
  A.saturnLampState = function (x, y) { var k = Math.round(x) + ',' + Math.round(y); return A._saturnLamps[k] || (A._saturnLamps[k] = { t0: null }); };
  /* how things stand u seconds after she came close (u < 0: she is not
     close): how open its ring is (1 wide open, 0 edge on) and how
     brightly it glows (from glow0 to 1) */
  A.saturnLampAt = function (u, still) {
    var B = SLM, out = { open: 1, glow: B.glow0 };
    var v = +u; if (!isFinite(v) || v < 0) return out;
    out.glow = B.glow0 + (1 - B.glow0) * Math.min(1, v / B.rise);
    if (still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return out;
    var p = v % B.cycle, sm = function (k) { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
    if (p < B.shut0) out.open = 1;
    else if (p < B.shut0 + B.shut) out.open = 1 - sm((p - B.shut0) / B.shut);
    else if (p < B.shut0 + B.shut + B.hold) out.open = 0;
    else out.open = sm((p - B.shut0 - B.shut - B.hold) / B.open);
    return out;
  };
  ITEM.saturnlamp = function (c, x, y) {
    var B = SLM;
    shadow(c, x, y, 10, 3);
    c.fillStyle = B.wood; rr(c, x - 8, y - 5, 16, 5, 2);
    c.fillStyle = B.woodL; rr(c, x - 7, y - 5, 14, 1.6, 0.8);
    rect(c, B.woodL, x - 1.6, y + B.cy + B.r - 2, 3.2, -B.cy - B.r - 3);
  };
  /* half of its ring: the far half (back) behind the ball, or the near
     half (front) in front of it */
  function saturnRing(c, x, y, ry, k, back) {
    var B = SLM;
    c.save(); c.translate(x, y); c.rotate(B.tilt);
    c.globalAlpha *= 0.35 + 0.65 * k;
    c.strokeStyle = back ? B.ringD : B.ring; c.lineWidth = 0.8 + 2.4 * k;
    c.beginPath(); c.ellipse(0, 0, B.rx, ry, 0, back ? Math.PI : 0, back ? TAU : Math.PI); c.stroke();
    c.restore();
  }
  A.saturnLampLive = function (c, x, y, t, u, still) {
    var B = SLM, S = A.saturnLampAt(u, still), cy = y + B.cy, ry = Math.max(0.3, B.ry * S.open);
    /* its soft glow, brighter when she is close */
    var g = c.createRadialGradient(x, cy, B.r * 0.6, x, cy, B.r * 2.4);
    g.addColorStop(0, 'rgba(' + B.halo + ',' + (0.4 * S.glow).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + B.halo + ',0)');
    c.fillStyle = g; circ(c, x, cy, B.r * 2.4);
    saturnRing(c, x, cy, ry, S.open, true);
    /* the ball, with Saturn's soft bands */
    var bg = c.createRadialGradient(x - B.r * 0.35, cy - B.r * 0.35, B.r * 0.1, x, cy, B.r);
    bg.addColorStop(0, '#fffbe8'); bg.addColorStop(0.35, B.ball); bg.addColorStop(1, B.ballD);
    c.fillStyle = bg; circ(c, x, cy, B.r);
    c.save(); c.beginPath(); c.arc(x, cy, B.r, 0, TAU); c.clip();
    c.fillStyle = B.band; c.fillRect(x - B.r, cy - B.r * 0.42, B.r * 2, B.r * 0.2); c.fillRect(x - B.r, cy + B.r * 0.12, B.r * 2, B.r * 0.26);
    c.fillStyle = 'rgba(255,250,225,' + (0.32 * (S.glow - B.glow0) / (1 - B.glow0)).toFixed(3) + ')'; c.fillRect(x - B.r, cy - B.r, B.r * 2, B.r * 2);
    c.restore();
    saturnRing(c, x, cy, ry, S.open, false);
  };
  /* v1.454.1: after the printing board, a little letterpress for her
     cottage: a small black iron press on a table, with a round ink plate on top,
     a lever at its side and a tray in front for the cards it prints. When
     she walks up close, its tray is empty again, and then it prints three
     cards, one by one: each time its lever comes down, the press closes
     on a card, and the card slides out onto the tray with a star printed
     on it, a star, green, then blue, then purple. When she walks away the cards
     stay. Letterpress printing makes many copies by pressing an inked,
     raised surface against sheets of paper, and it is thought of as a
     craft, done by hand (Wikipedia, Letterpress printing). For less
     motion it stays as it is, with three cards printed. The press is
     painted once (ITEM.letterpress); its lever and its cards are drawn
     live (A.letterpressLive). */
  var LPR = { reach: 60, fresh: 0.8, per: 1.8, down: 0.5, up: 0.5, cycle: 8.4, cards: 3,
    body: '#2e3440', bodyD: '#1e222a', bodyL: '#4a5262', gold: '#d0a848', bed: '#8a909c', platen: '#c8ccd4', disc: '#3a3e4a', discL: '#6a7080', iron: '#4a4e58', tray: '#8a6440', trayL: '#a87e52',
    card: '#f8f2e0', cardD: '#ddd2b4', inks: ['#3e8a46', '#2e64a8', '#8a4ac0'], cy: -18, w: 15 };
  A.LETTERPRESS = LPR;
  A._letterpresses = {};
  /* each press's own clock: when she came close to it (t0), or null */
  A.letterpressState = function (x, y) { var k = Math.round(x) + ',' + Math.round(y); return A._letterpresses[k] || (A._letterpresses[k] = { t0: null }); };
  /* how things stand u seconds after she came close (u < 0: she is not
     close): how many cards lie printed on the tray (0 to 3), how far down
     its lever is (0 to 1) and how far the card being printed has slid out
     (0 to 1, or -1 when none is sliding) */
  A.letterpressAt = function (u, still) {
    var B = LPR, out = { cards: B.cards, lever: 0, slide: -1 };
    var v = +u; if (!isFinite(v)) v = -1;
    if (v < 0 || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return out;
    var p = v % B.cycle;
    if (p < B.fresh) { out.cards = 0; return out; }
    var q = p - B.fresh, n = Math.floor(q / B.per);
    if (n >= B.cards) return out;
    var r = q - n * B.per;
    out.cards = n;
    if (r < B.down) out.lever = r / B.down;
    else if (r < B.down + B.up) { out.lever = 1 - (r - B.down) / B.up; out.slide = 0; }
    else out.slide = Math.min(1, (r - B.down - B.up) / (B.per - B.down - B.up - 0.2));
    return out;
  };
  ITEM.letterpress = function (c, x, y) {
    var B = LPR;
    shadow(c, x, y, 18, 4);
    /* the tray in front, where the printed cards land */
    c.fillStyle = B.tray; rr(c, x - 3, y - 5, 27, 5, 1.2);
    c.fillStyle = B.trayL; c.fillRect(x - 2, y - 5, 25, 1.2);
    /* the press: a low iron base, two sloping side frames with a gold
       line, the upright bed where the type sits, and a round ink plate on
       top, tipped towards her */
    c.fillStyle = B.bodyD; c.fillRect(x - 21, y - 6, 20, 6);
    c.fillStyle = B.body; c.fillRect(x - 21, y - 6, 20, 2);
    c.fillStyle = B.body; c.beginPath(); c.moveTo(x - 20, y - 6); c.lineTo(x - 17, y - 26); c.lineTo(x - 13, y - 26); c.lineTo(x - 12, y - 6); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x - 10, y - 6); c.lineTo(x - 8, y - 26); c.lineTo(x - 4, y - 26); c.lineTo(x - 2, y - 6); c.closePath(); c.fill();
    c.strokeStyle = B.gold; c.lineWidth = 0.7; c.beginPath(); c.moveTo(x - 18.5, y - 8); c.lineTo(x - 16, y - 24); c.moveTo(x - 4, y - 8); c.lineTo(x - 6, y - 24); c.stroke();
    c.fillStyle = B.bed; c.fillRect(x - 13, y - 22, 4, 14);
    c.fillStyle = B.bodyL; c.fillRect(x - 13, y - 22, 4, 1.2);
    c.fillStyle = B.iron; c.fillRect(x - 18, y - 28, 16, 2.4);
    c.fillStyle = B.disc; ell(c, x - 10, y - 30, 8, 2.8);
    c.fillStyle = B.discL; ell(c, x - 12, y - 30.6, 3, 1);
    /* the platen, the plate that closes on the card, standing open in front */
    c.fillStyle = B.platen; c.fillRect(x - 7.5, y - 20, 3, 11);
  };
  /* a little card lying flat, seen at a slant, with a star printed on it
     in colour col */
  function lpCard(c, x, y, col) {
    var B = LPR;
    c.fillStyle = B.cardD; c.fillRect(x - 3.5, y - 1.2, 7, 1.6);
    c.fillStyle = B.card; c.beginPath(); c.moveTo(x - 3, y - 4.6); c.lineTo(x + 3.8, y - 4.6); c.lineTo(x + 3.5, y - 1.2); c.lineTo(x - 3.5, y - 1.2); c.closePath(); c.fill();
    if (col) {
      /* a little five-pointed star */
      c.fillStyle = col; c.beginPath();
      for (var k = 0; k < 10; k++) { var an = -Math.PI / 2 + k * Math.PI / 5, rr0 = k % 2 ? 0.8 : 1.9, px = x + 0.2 + Math.cos(an) * rr0, py = y - 2.9 + Math.sin(an) * rr0 * 0.8; if (k) c.lineTo(px, py); else c.moveTo(px, py); }
      c.closePath(); c.fill();
    }
  }
  A.letterpressLive = function (c, x, y, t, u, still) {
    var B = LPR, S = A.letterpressAt(u, still), i;
    /* the cards on the tray, side by side */
    for (i = 0; i < S.cards; i++) lpCard(c, x + 3 + i * 8, y - 4.6, B.inks[i]);
    /* the card coming out of the slot, sliding down to its place */
    if (S.slide >= 0) {
      var k = S.slide, sx = x - 6 + (9 + S.cards * 8) * k, sy = y - 9 + (-4.6 + 9) * k;
      lpCard(c, sx, sy, k > 0 ? B.inks[S.cards] : null);
    }
    /* the lever at its left side, swinging down from nearly upright */
    var a = 0.15 + 0.85 * S.lever, px = x - 17, py = y - 16, ex = px - Math.sin(a) * 9, ey = py - Math.cos(a) * 9;
    c.save(); c.lineCap = 'round';
    c.strokeStyle = B.iron; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(px, py); c.lineTo(ex, ey); c.stroke();
    c.fillStyle = B.bodyD; circ(c, ex, ey, 2);
    c.fillStyle = B.iron; circ(c, px, py, 1.6);
    c.restore();
  };
  /* v1.455.1: after the paper crafts board, a marbling tray for her
     cottage: a wooden tray of water on a little bench, with a sheet of
     paper lying beside it. When she walks up close, the water is clear
     again; then drops of colour fall onto it, one colour after another,
     blue, gold, green and purple, and spread out; a stick swirls them
     about; and a sheet of paper is laid on the water and lifted off with
     the pattern, which then lies printed beside the tray. Each marbled
     print is one of a kind, so the pattern is new each garden day.
     Marbling floats colours on water and takes them up on paper, the
     colours spattered or dropped on one colour after another, and part of
     its appeal is that each print is a unique monotype (Wikipedia, Paper
     marbling). For less motion it stays as it is, with today's print
     beside it. The bench and tray are painted once (ITEM.marblingtray);
     the colours, the stick and the paper are drawn live
     (A.marblingTrayLive). */
  var MBT = { reach: 60, fresh: 0.6, per: 0.5, cols: 4, swirl: 1.4, down: 0.5, hold: 0.5, up: 0.6, cycle: 8.4,
    wood: '#a87a4c', woodD: '#7e5634', woodL: '#c49a6a', rim: '#6a4628', water: '#cfe4ee', paper: '#f8f2e0', paperD: '#ddd2b4', stick: '#5a3a22',
    colours: ['#3a6ab0', '#e0a830', '#4a9a5a', '#8a5ab8'] };
  A.MARBLINGTRAY = MBT;
  A._marblingTrays = {};
  /* each tray's own clock: when she came close to it (t0), or null */
  A.marblingTrayState = function (x, y) { var k = Math.round(x) + ',' + Math.round(y); return A._marblingTrays[k] || (A._marblingTrays[k] = { t0: null }); };
  /* today's pattern: a number from the garden day */
  A.marblingSeed = function () { var dd = GG.Time && +GG.Time.day; return isFinite(dd) ? Math.abs(Math.round(dd)) % 997 : 0; };
  /* how things stand u seconds after she came close (u < 0: she is not
     close): how many colours lie on the water (0 to 4), how far the newest
     has spread (0 to 1), how far they have been swirled (0 to 1), how far
     down the sheet of paper is (0 to 1, or -1 when it is not over the
     water) and whether today's print lies beside the tray */
  A.marblingTrayAt = function (u, still) {
    var B = MBT, out = { colours: B.cols, spread: 1, swirl: 1, sheet: -1, printed: true };
    var v = +u; if (!isFinite(v)) v = -1;
    if (v < 0 || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return out;
    var p = v % B.cycle;
    if (p < B.fresh) return { colours: 0, spread: 0, swirl: 0, sheet: -1, printed: false };
    var q = p - B.fresh;
    if (q < B.cols * B.per) { var n = Math.floor(q / B.per); return { colours: n + 1, spread: (q - n * B.per) / B.per, swirl: 0, sheet: -1, printed: false }; }
    q -= B.cols * B.per;
    if (q < B.swirl) return { colours: B.cols, spread: 1, swirl: q / B.swirl, sheet: -1, printed: false };
    q -= B.swirl;
    if (q < B.down) return { colours: B.cols, spread: 1, swirl: 1, sheet: q / B.down, printed: false };
    if (q < B.down + B.hold) return { colours: B.cols, spread: 1, swirl: 1, sheet: 1, printed: false };
    if (q < B.down + B.hold + B.up) return { colours: B.cols, spread: 1, swirl: 1, sheet: 1 - (q - B.down - B.hold) / B.up, printed: true };
    return out;
  };
  ITEM.marblingtray = function (c, x, y) {
    var B = MBT;
    shadow(c, x, y, 22, 4);
    /* a little bench: its legs, its front edge and its top, seen from a
       little above */
    c.fillStyle = B.woodD; c.fillRect(x - 21, y - 9, 3, 9); c.fillRect(x + 18, y - 9, 3, 9);
    c.fillStyle = B.woodD; c.fillRect(x - 23, y - 11, 46, 3);
    c.fillStyle = B.wood; c.fillRect(x - 23, y - 18, 46, 7);
    c.fillStyle = B.woodL; c.fillRect(x - 23, y - 18, 46, 1.2);
    /* the tray, with clear water in it, and the sheet of paper beside it */
    c.fillStyle = B.rim; c.fillRect(x - 21, y - 22, 26, 11);
    c.fillStyle = B.woodD; c.fillRect(x - 21, y - 13, 26, 2);
    c.fillStyle = B.water; c.fillRect(x - 19.5, y - 20.5, 23, 6);
    c.fillStyle = B.paperD; c.fillRect(x + 8, y - 13.5, 13, 1.2);
    c.fillStyle = B.paper; c.beginPath(); c.moveTo(x + 9, y - 19); c.lineTo(x + 21, y - 19); c.lineTo(x + 21, y - 13.5); c.lineTo(x + 8, y - 13.5); c.closePath(); c.fill();
  };
  function mbtJ(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  /* the marbled colours in a little box: three wavy bands, swirled by sw,
     their colours, waves and order picked by the day's number */
  function mbtPattern(c, x0, y0, w, h, sw, seed) {
    var B = MBT, rows = 3, bh = h / rows, k = 1.1 + mbtJ(seed + 1) * 1.3, ph0 = mbtJ(seed + 2) * 6.28;
    c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip();
    c.lineCap = 'round';
    for (var b = -1; b <= rows; b++) {
      var yc = y0 + bh * (b + 0.5), ph = ph0 + b * (1 + mbtJ(seed + 3));
      c.strokeStyle = B.colours[(b + 4 + seed) % 4]; c.lineWidth = bh * 0.85;
      c.beginPath();
      for (var xx = x0 - 1; xx <= x0 + w + 1; xx += 0.75) {
        var uu = (xx - x0) / w, yy = yc + bh * 0.9 * (0.35 + 0.65 * sw) * Math.sin(uu * 6.283 * k + ph) + bh * 0.3 * sw * Math.sin(uu * 6.283 * k * 2.7 + ph * 2);
        if (xx === x0 - 1) c.moveTo(xx, yy); else c.lineTo(xx, yy);
      }
      c.stroke();
    }
    c.restore();
  }
  A.marblingTrayLive = function (c, x, y, t, u, still) {
    var B = MBT, S = A.marblingTrayAt(u, still), seed = A.marblingSeed(), i, j;
    var wx = x - 19.5, wy = y - 20.5, ww = 23, wh = 6;
    c.save();
    if (S.swirl < 1) {
      /* the drops, spread flat and soft on the water, two of each colour */
      c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip();
      c.globalAlpha *= 1 - S.swirl;
      for (i = 0; i < S.colours; i++) for (j = 0; j < 2; j++) {
        var r = 2.4 * (i < S.colours - 1 ? 1 : Math.max(0.25, S.spread)), bx = wx + 2.5 + mbtJ(seed + i * 7 + j * 3) * (ww - 5), by = wy + 1.5 + mbtJ(seed + i * 5 + j * 11 + 1) * (wh - 3);
        /* a soft, flat smear, never a round dot */
        c.save(); c.globalAlpha *= 0.75; c.fillStyle = B.colours[i];
        c.beginPath(); c.ellipse(bx, by, r * 1.4, r * 0.38, (mbtJ(seed + i + j * 5) - 0.5) * 0.5, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.ellipse(bx + r * 0.6, by + r * 0.15, r * 0.8, r * 0.3, 0.3, 0, Math.PI * 2); c.fill();
        c.restore();
      }
      c.restore();
    }
    if (S.swirl > 0) {
      /* swirled into bands; once the paper has taken them up, only a
         faint trace stays on the water */
      c.save(); c.globalAlpha *= S.printed ? 0.3 : S.swirl; mbtPattern(c, wx, wy, ww, wh, S.swirl, seed); c.restore();
    }
    if (S.swirl > 0 && S.swirl < 1) {
      /* the stick that swirls them, drawn across the water */
      var sx = x - 18 + 20 * S.swirl;
      c.strokeStyle = B.stick; c.lineWidth = 1; c.lineCap = 'round';
      c.beginPath(); c.moveTo(sx + 1.5, y - 27); c.lineTo(sx, y - 16); c.stroke();
    }
    if (S.sheet >= 0) {
      /* the sheet of paper, laid on the water and lifted off again */
      var sy = wy - 6 * (1 - S.sheet);
      c.fillStyle = B.paperD; c.fillRect(wx - 0.5, sy + wh - 0.6, ww + 1, 1.2);
      c.fillStyle = B.paper; c.fillRect(wx - 0.5, sy, ww + 1, wh);
    }
    /* today's print, lying beside the tray */
    if (S.printed && S.sheet < 0) mbtPattern(c, x + 9.5, y - 18.5, 11, 4.6, 1, seed);
    c.restore();
  };
  /* v1.456.1: after the quartz board, a rainbow crystal for her cottage:
     three clear quartz crystals growing together on a little wooden
     stand. On a sunny day little rainbows fall on the floor around it,
     and when she walks up close they slowly drift round it as the light
     catches the crystal in new ways; at night, or while it rains or
     snows, there are none. Pure quartz, traditionally called rock crystal
     or clear quartz, is colourless and transparent (Wikipedia, Quartz),
     and light going into it bends, each colour by a different amount, so
     the colours spread apart. For less motion the rainbows stay where they
     are. The stand and the crystals are painted once
     (ITEM.rainbowcrystal); the rainbows and the glint are drawn live
     (A.rainbowCrystalLive). */
  var RBC = { reach: 60, spin: 0.5, n: 5, rx: 15, ry: 3,
    wood: '#9a6a40', woodD: '#74502e', woodL: '#b8885a', clear: '#dfe8ee', clearL: '#f8fbfd', clearD: '#b4c4d0',
    bands: ['#ff5a5a', '#ffa63a', '#ffe24a', '#5ad25a', '#4a9ef0', '#9a6ae6'] };
  A.RAINBOWCRYSTAL = RBC;
  A._rainbowCrystals = {};
  A.rainbowCrystalState = function (x, y) { var k = Math.round(x) + ',' + Math.round(y); return A._rainbowCrystals[k] || (A._rainbowCrystals[k] = { t0: null }); };
  /* is the sun shining in? daytime, with no rain or snow */
  A.rainbowSunny = function () { var T = GG.Time; return !!(T && !(T.isDark && T.isDark()) && !T.rain && !T.snow); };
  /* how things stand u seconds after she came close (u < 0: she is not
     close), with the sun in or not: how many rainbows lie on the floor
     (0 or 5), how far round they have drifted (radians) and how bright
     they are (0 to 1) */
  A.rainbowCrystalAt = function (u, still, sunny) {
    var B = RBC, sun = sunny === undefined ? A.rainbowSunny() : !!sunny, v = +u;
    if (!sun) return { n: 0, turn: 0, glow: 0 };
    if (!isFinite(v) || v < 0 || still || (GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced())) return { n: B.n, turn: 0, glow: 0.7 };
    return { n: B.n, turn: (v * B.spin) % (Math.PI * 2), glow: 0.7 + 0.3 * Math.min(1, v / 1.2) };
  };
  function rbcCrystal(c, x, y, w, h, a) {
    var B = RBC, t = w * 0.85, hw = w / 2;
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = B.clearD; c.beginPath(); c.moveTo(-hw, 0); c.lineTo(-hw, -h); c.lineTo(0, -h - t); c.lineTo(0, 0); c.closePath(); c.fill();
    c.fillStyle = B.clear; c.beginPath(); c.moveTo(-hw * 0.2, 0); c.lineTo(-hw * 0.2, -h - t * 0.8); c.lineTo(0, -h - t); c.lineTo(hw, -h); c.lineTo(hw, 0); c.closePath(); c.fill();
    c.fillStyle = B.clearL; c.fillRect(-hw * 0.2, -h - t * 0.75, hw * 0.35, h + t * 0.7);
    c.restore();
  }
  ITEM.rainbowcrystal = function (c, x, y) {
    var B = RBC;
    shadow(c, x, y, 12, 3);
    /* the little wooden stand */
    c.fillStyle = B.woodD; c.fillRect(x - 9, y - 6, 18, 6);
    c.fillStyle = B.wood; c.fillRect(x - 9, y - 8, 18, 3);
    c.fillStyle = B.woodL; c.fillRect(x - 9, y - 8, 18, 0.9);
    /* three clear crystals growing together */
    rbcCrystal(c, x - 4.5, y - 7.5, 5, 9, -0.3);
    rbcCrystal(c, x + 4.5, y - 7.5, 5, 7, 0.28);
    rbcCrystal(c, x, y - 7.5, 6.4, 15, 0.02);
  };
  /* one little rainbow lying on the floor: a thin streak of light with
     its colours running from red to violet, never stripes */
  function rbcPatch(c, x, y, len, ang, alpha) {
    var B = RBC, g;
    c.save(); c.translate(x, y); c.rotate(ang); c.globalAlpha *= alpha;
    g = c.createLinearGradient(-len / 2, 0, len / 2, 0);
    B.bands.forEach(function (col, i) { g.addColorStop(i / (B.bands.length - 1), col); });
    /* a faint wide glow, then a thin bright streak of light: light, never
       a little coloured sweet */
    c.fillStyle = g; c.globalAlpha *= 0.35; c.beginPath(); c.ellipse(0, 0, len / 2, 1.2, 0, 0, Math.PI * 2); c.fill();
    c.globalAlpha /= 0.35; c.globalAlpha *= 0.8; c.beginPath(); c.ellipse(0, 0, len / 2 - 0.4, 0.5, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  A.rainbowCrystalLive = function (c, x, y, t, u, still, sunny) {
    var B = RBC, S = A.rainbowCrystalAt(u, still, sunny), i;
    if (!S.n) return;
    for (i = 0; i < S.n; i++) {
      var a = S.turn + i / S.n * Math.PI * 2 + 0.4, px = x + Math.cos(a) * B.rx, py = y + 0.5 + Math.sin(a) * B.ry;
      /* one that has gone round behind the stand is hidden by it */
      if (Math.abs(px - x) < 11 && py < y + 1) continue;
      rbcPatch(c, px, py, 7, 0.22 * Math.sin(a), S.glow * (0.75 + 0.25 * Math.sin(a * 2 + 1)));
    }
    /* a glint high on the middle crystal */
    c.save(); c.globalAlpha *= S.glow; c.fillStyle = '#ffffff';
    c.beginPath(); c.ellipse(x + 0.8, y - 19.5, 0.9, 2.2, 0.3, 0, Math.PI * 2); c.fill();
    c.restore();
  };
  ITEM._decorate = function (c, x, y) {
    shadow(c, x, y, 18, 4);
    nib(c, '#a0703f', 2.2); c.lineCap = 'round';
    pen(c, x - 8, y - 2); c.lineTo(x - 1, y - 46); c.moveTo(x + 8, y - 2); c.lineTo(x + 1, y - 46); c.stroke();
    rect(c, '#8a5f36', x - 12, y - 20, 24, 3);
    c.fillStyle = '#ffffff'; rr(c, x - 12, y - 44, 24, 24, 2);
    /* a painting of the cottage itself */
    rect(c, '#c9ecff', x - 10, y - 42, 20, 13);
    rect(c, '#8edc6f', x - 10, y - 29, 20, 7);
    rect(c, '#ffe6b0', x - 5, y - 34, 10, 7);
    c.fillStyle = '#ef5a64';
    pen(c, x - 7, y - 34); c.lineTo(x, y - 40); c.lineTo(x + 7, y - 34); shut(c);
    rect(c, '#8a5f36', x - 1.2, y - 31, 2.4, 4);
    /* paint pots at its feet */
    var pots = [[-13, '#ff5a6e'], [-5.5, '#ffd23f'], [13, '#4fa6e8']];
    for (var i = 0; i < pots.length; i++) {
      var px = x + pots[i][0];
      c.fillStyle = '#d7dde3'; rr(c, px - 4, y - 8, 8, 8, 1.5);
      c.fillStyle = pots[i][1]; ell(c, px, y - 8, 4, 1.6); c.fillRect(px - 4, y - 8, 8, 2.4);
      c.fillRect(px - 4.5 + (i === 2 ? 0 : 8), y - 6, 1.4, 3);
    }
    nib(c, '#a0703f', 1.2);
    sline(c, x + 13, y - 8, x + 17, y - 17);
    c.fillStyle = '#ff5a6e'; circ(c, x + 17.3, y - 17.6, 1.6);
  };

  A.drawItem = function (c, id, x, y, t, def, still) {
    var f = ITEM[id]; if (!f) return;
    f(c, x, y, t || 0, def || GG.HOME_DECOR.byId.item[id]);
    if (id === 'fishbowl') A.fishInBowl(c, x, y, t || 0);
    if (id === 'grandclock') A.clockLive(c, x, y, t || 0);
    if (id === 'orrery') A.orreryLive(c, x, y, t || 0);
    if (id === 'telegraph') A.telegraphLive(c, x, y, t || 0);
    if (id === 'snowglobe') A.snowGlobeLive(c, x, y, t || 0);
    if (id === 'globe') A.globeLive(c, x, y, t || 0);
    if (id === 'shipbottle') A.shipBottleLive(c, x, y, t || 0);
    if (id === 'lavalamp') A.lavaLampLive(c, x, y, t || 0);
    if (id === 'weatherhouse') A.weatherHouseLive(c, x, y, t || 0);
    if (id === 'sandtimer') A.sandTimerLive(c, x, y, t || 0);
    if (id === 'lighthouse') A.lighthouseLive(c, x, y, t || 0);
    if (id === 'abacus') A.abacusLive(c, x, y, t || 0);
    if (id === 'meteorite') A.meteoriteLive(c, x, y, t || 0);
    if (id === 'cactus') A.cactusLive(c, x, y);
    if (id === 'camtoy') A.camToyLive(c, x, y, t || 0);
    if (id === 'windmap' && !still) A.windMapLive(c, x, y, t || 0);
    if (id === 'binclock') A.binClockLive(c, x, y);
    if (id === 'settlejar') A.settleJarLive(c, x, y, t || 0);
    if (id === 'spinemodel') A.spineModelLive(c, x, y, t || 0);
    if (id === 'kaleidoscope') A.kaleidoscopeLive(c, x, y, t || 0);
    if (id === 'trainset') A.trainSetLive(c, x, y, t || 0);
    if (id === 'peakchart' && !still) A.peakChartLive(c, x, y, t || 0);
    if (id === 'eonclock' && !still) A.eonClockLive(c, x, y, t || 0);
    if (id === 'rockcamel') A.rockCamelLive(c, x, y, t || 0);
    if (id === 'windchimes' && !still) A.windChimesLive(c, x, y, t || 0);
    if (id === 'metronome') A.metronomeLive(c, x, y, t || 0);
    if (id === 'marblerun') A.marbleRunLive(c, x, y, t || 0);
    if (id === 'balancescale') A.balanceScaleLive(c, x, y, t || 0);
    if (id === 'tideclock' && !still) A.tideClockLive(c, x, y);
    if (id === 'rainradar' && !still) A.rainRadarLive(c, x, y, t || 0);
    if (id === 'cyanometer' && !still) A.cyanometerLive(c, x, y, t || 0);
    if (id === 'corvidmobile' && !still) A.corvidMobileLive(c, x, y, t || 0);
    if (id === 'ellipseboard' && !still) A.ellipseBoardLive(c, x, y, t || 0);
    if (id === 'signalflags' && !still) A.signalFlagsLive(c, x, y, t || 0);
    if (id === 'planisphere' && !still) A.planisphereLive(c, x, y, t || 0);
    if (id === 'snowframe' && !still) A.snowFrameLive(c, x, y, t || 0);
    if (id === 'loom' && !still) A.loomLive(c, x, y, t || 0);
    if (id === 'slidepuzzle' && !still) A.slidePuzzleLive(c, x, y, t || 0);
    if (id === 'blinker') A.blinkerLive(c, x, y, t || 0);
    if (id === 'geardraw') A.gearDrawLive(c, x, y, t || 0);
    if (id === 'lungmodel') A.lungModelLive(c, x, y, t || 0);
    if (id === 'icespar') A.iceSparLive(c, x, y, t || 0);
    if (id === 'newtoncradle') A.newtonCradleLive(c, x, y, t || 0);
    if (id === 'rocktumbler') A.rockTumblerLive(c, x, y, t || 0);
    if (id === 'galileothermo') A.galileoThermoLive(c, x, y, t || 0);
    if (id === 'canallock') A.canalLockLive(c, x, y, t || 0);
    if (id === 'seahorsetank') A.seahorseTankLive(c, x, y, t || 0);
    if (id === 'birdbox') A.birdBoxLive(c, x, y, t || 0);
    if (id === 'hillmodel') A.hillModelLive(c, x, y, t || 0);
    if (id === 'pinbox') A.pinboxLive(c, x, y, t || 0);
    if (id === 'walkspring') A.walkSpringLive(c, x, y, t || 0);
    if (id === 'windhog') A.windHogLive(c, x, y, t || 0);
    if (id === 'carousel') A.carouselLive(c, x, y, t || 0);
    if (id === 'recordplayer') A.recordPlayerLive(c, x, y, t || 0);
    if (id === 'wavebottle') A.waveBottleLive(c, x, y, t || 0);
    if (id === 'geode') A.geodeLive(c, x, y, t || 0);
    if (id === 'magnettray') A.magnetTrayLive(c, x, y, t || 0);
    if (id === 'bamboofount') A.bambooFountLive(c, x, y, t || 0);
    if (id === 'musicbox') A.musicBoxLive(c, x, y, t || 0);
    if (id === 'thaumatrope') A.thaumatropeLive(c, x, y, t || 0);
    if (id === 'modeljunk') A.modelJunkLive(c, x, y, still ? MJK.rise + 1 : t || 0);   // in Things, with its sails up
    if (id === 'sapling') A.saplingLive(c, x, y, t || 0, still);   // in Things, half grown
    if (id === 'tulippot') A.tulipPotLive(c, x, y, t || 0, still);   // in Things, wide open
    if (id === 'ptable' && !still) A.ptableLive(c, x, y, t || 0);
    if (id === 'antfarm') A.antFarmLive(c, x, y, t || 0, still);   // in Things, half dug
    if (id === 'shipcompass') A.shipCompassLive(c, x, y, t || 0, still);   // in Things, on north
    if (id === 'modelflyer') A.modelFlyerLive(c, x, y, t || 0, still);   // in Things, its propellers still
    if (id === 'seasonspic') A.seasonsPicLive(c, x, y, t || 0, still);   // in Things, still, in the season it is now
    if (id === 'dotpic') A.dotPicLive(c, x, y, t || 0, still);   // in Things, all its dots painted
    if (id === 'namelights') A.nameLightsLive(c, x, y, t || 0, still);   // in Things, still, on her name's first letter
    if (id === 'shipbell') A.shipBellLive(c, x, y, t || 0, still);   // in Things, still
    if (id === 'moonlander') A.moonLanderLive(c, x, y, t || 0, still);   // in Things, standing out on the Moon
    if (id === 'mimosapot') A.mimosaPotLive(c, x, y, t || 0, 0);   // in Things, its leaves open
    if (id === 'noteboard' && !still) A.noteBoardLive(c, x, y, t || 0, 5);   // in Things, with a few notes on it
    if (id === 'solidshelf' && !still) A.solidShelfLive(c, x, y, 0, true);   // in Things, still
    if (id === 'plasmaball' && !still) A.plasmaBallLive(c, x, y, t || 0, null);   // in Things, its tendrils of light
    if (id === 'budgiestand' && !still) A.budgieStandLive(c, x, y, t || 0, null, true);   // in Things, its budgerigar sitting on its perch
    if (id === 'fibrelamp' && !still) A.fibreLampLive(c, x, y, t || 0, false, true);   // in Things, the lights at its tips
    if (id === 'rockgarden' && !still) A.rockGardenLive(c, x, y, t || 0, false, true);   // in Things, its rake resting at the side
    if (id === 'northlamp' && !still) A.northLampLive(c, x, y, t || 0, false, true);   // in Things, its curtains of light, still
    if (id === 'raincloud' && !still) A.rainCloudLive(c, x, y, t || 0, false, true);   // in Things, its cloud resting
    if (id === 'twolamp' && !still) A.twoLampLive(c, x, y, t || 0, false, true);   // in Things, both switches on and its bulb lit
    if (id === 'crystaljar') A.crystalJarLive(c, x, y, t || 0, still);   // in Things, its crystal fully grown
    if (id === 'countrods' && !still) A.countRodsLive(c, x, y, t || 0, false, false);   // in Things, all its rods lying in place
    if (id === 'rainstick' && !still) A.rainstickLive(c, x, y, t || 0, false, false);   // in Things, the stick at rest on its post
    if (id === 'haikuscroll' && !still) A.haikuScrollLive(c, x, y, t || 0, true);   // in Things, the season's painting, still
    if (id === 'cratertray' && !still) A.craterTrayLive(c, x, y, t || 0, -1, true);   // in Things, its three craters, each with its marble
    if (id === 'paintbox' && !still) A.paintBoxLive(c, x, y, t || 0, -1, true);   // in Things, its three washes, and its brush lying on the tin
    if (id === 'deltatray' && !still) A.deltaTrayLive(c, x, y, t || 0, -1, true);   // in Things, its stream and its delta, grown
    if (id === 'saturnlamp' && !still) A.saturnLampLive(c, x, y, t || 0, -1, true);   // in Things, glowing softly, its ring open
    if (id === 'letterpress' && !still) A.letterpressLive(c, x, y, t || 0, -1, true);   // in Things, with its three printed cards
    if (id === 'marblingtray' && !still) A.marblingTrayLive(c, x, y, t || 0, -1, true);   // in Things, with today's print beside it
    if (id === 'rainbowcrystal' && !still) A.rainbowCrystalLive(c, x, y, t || 0, -1, true, true);   // in Things, with its little rainbows
    if (id === 'beanmachine') A.beanMachineLive(c, x, y, t || 0, still);   // in Things, its slots full
    if (id === 'planthanger' && !still) A.plantHangerLive(c, x, y, t || 0);
    if (id === 'pantograph' && !still) A.pantographLive(c, x, y, t || 0);
    if (id === 'glowstars' && !still && GG.Time) A.glowStarsGlow(c, x, y, GG.Time.minutes);
  };

  /* A thing drawn once to its own little canvas at the screen's resolution;
     the room then just stamps it. Keyed by the drawing scale. */
  var _sprites = {}, _spriteScale = 0;
  A.SPR_PAD = 14;
  A.sprite = function (id, scale) {
    if (scale !== _spriteScale) { _sprites = {}; _spriteScale = scale; }
    var sp = _sprites[id];
    if (sp) return sp;
    var def = GG.HOME_DECOR.byId.item[id] || { fw: 40, ht: 52 };
    var pad = A.SPR_PAD, bw = def.fw + pad * 2 + 12, bh = def.ht + pad * 2;
    var cv = document.createElement('canvas');
    cv.width = Math.ceil(bw * scale); cv.height = Math.ceil(bh * scale);
    var c = cv.getContext('2d');
    c.scale(scale, scale);
    ITEM[id](c, bw / 2, def.ht + pad, 0, def);
    sp = _sprites[id] = { cv: cv, w: bw, h: bh, ax: bw / 2, ay: def.ht + pad };
    return sp;
  };
  /* a soft pool of light round a lamp at night, drawn once */
  var _glow = null;
  GG.onFreshPictures(function () { _sprites = {}; _spriteScale = 0; _glow = null; });   // v1.33.1
  A.glowSprite = function () {
    if (_glow) return _glow;
    _glow = document.createElement('canvas'); _glow.width = _glow.height = 128;
    var c = _glow.getContext('2d'), g = c.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,214,120,0.55)'); g.addColorStop(0.5, 'rgba(255,200,110,0.2)'); g.addColorStop(1, 'rgba(255,200,110,0)');
    rect(c, g, 0, 0, 128, 128);
    return _glow;
  };

  /* ================= swatches for the decorating panel ================= */
  A.swatch = function (c, kind, id, w, h) {
    var H = GG.House, s, B;
    c.clearRect(0, 0, w, h);
    if (kind === 'wall') {
      A.wallPattern(c, id, 0, 0, w, h * 0.78);
      c.fillStyle = id === 'panel' ? '#7f4f2c' : (id === 'cream' ? '#b98f63' : '#ffffff');
      c.fillRect(0, h * 0.78 - 5, w, 5);
      A.floorPattern(c, 'honey', 0, h * 0.78, w, h * 0.22);
    } else if (kind === 'floor') {
      A.floorPattern(c, id, 0, 0, w, h);
    } else if (kind === 'rug') {
      A.floorPattern(c, 'honey', 0, 0, w, h);
      if (id === 'none') {
        c.fillStyle = 'rgba(255,255,255,0.75)'; c.font = 'bold 15px "Trebuchet MS", sans-serif';
        c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('bare floor', w / 2, h / 2);
      } else {
        s = Math.min(w / 190, h / 110);
        A.rug(c, id, w / 2, h / 2 + 2, s);
      }
    } else if (kind === 'quilt') {
      A.floorPattern(c, 'honey', 0, 0, w, h);
      s = Math.min(w / 120, h / 118);
      c.save(); c.translate(w / 2, h / 2); c.rotate(-Math.PI / 2); c.scale(s, s);
      B = { x0: -39, x1: 39, y0: -50, y1: 50 };
      c.fillStyle = '#9a6f43'; GG.roundRect(c, B.x0, B.y0 - 8, 78, 108, 5); c.fill();
      c.fillStyle = '#f6eadf'; GG.roundRect(c, B.x0 + 4, B.y0, 70, 22, 5); c.fill();
      A.quilt(c, id, B);
      c.restore();
    } else if (kind === 'curtain') {
      A.wallPattern(c, 'cream', 0, 0, w, h);
      s = Math.min(w / 112, h / 88);
      c.save(); c.translate(w / 2 - 28 * s, h / 2 - 22 * s); c.scale(s, s);
      c.fillStyle = '#8a6a45'; GG.roundRect(c, -4, -4, 64, 54, 4); c.fill();
      rect(c, '#a7dcf4', 0, 0, 56, 46);
      rect(c, '#7fc46a', 0, 34, 56, 12);
      c.fillStyle = '#ffe98a'; circ(c, 42, 12, 6);
      nib(c, '#8a6a45', 3);
      pen(c, 28, 0); c.lineTo(28, 46); c.moveTo(0, 23); c.lineTo(56, 23); c.stroke();
      A.curtain(c, id, 0, 0, 56, 46);
      c.restore();
    } else if (kind === 'item') {
      var def = GG.HOME_DECOR.byId.item[id];
      if (def.wall) A.wallPattern(c, 'cream', 0, 0, w, h);
      else {
        rect(c, '#fff4dc', 0, 0, w, h);
      }
      var bw = def.fw + 16, bh = def.ht + 12;
      s = Math.min(w / bw, h / bh, 2.2);
      c.save(); c.translate(w / 2, h - (h - def.ht * s) / 2); c.scale(s, s);
      A.drawItem(c, id, 0, 0, 0, def);
      c.restore();
    }
  };
})(window.GG = window.GG || {});
