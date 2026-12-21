/* v1.23: the polish pass - small things that make the garden feel alive.

   - cloud shadows drifting slowly over the ground by day
   - a puff of dust, sand, snow or a few flecks of grass at every footstep,
     and a ring on the water when she wades
   - a soft white streak behind the net as it swings
   - a ring of sparkles where a bug is caught
   - a faint darkening at the corners of the screen, so the eye rests on her

   Nothing here changes how the game plays. Everything is pooled and cheap:
   a few dozen small shapes a frame at the very most. */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, rect = GG.dr.rect, sline = GG.dr.sline;
  var TAU = Math.PI * 2;
  var puffs = [], rings = [], sparks = [], trail = [];
  var blob = null, vig = null, vigKey = '', vigCut = null;
  var DUST = { sand: '#e9d5a0', stone: '#b9b3a6', snow: '#ffffff', grass: '#7fc75f', wood: null, water: null };

  function soft() {
    if (blob) return blob;
    blob = document.createElement('canvas'); blob.width = blob.height = 128;
    var g = blob.getContext('2d'), gr = g.createRadialGradient(64, 64, 8, 64, 64, 64);
    gr.addColorStop(0, 'rgba(18,36,60,1)'); gr.addColorStop(0.55, 'rgba(18,36,60,0.6)'); gr.addColorStop(1, 'rgba(18,36,60,0)');
    rect(g, gr, 0, 0, 128, 128);
    return blob;
  }

  /* the clouds: fixed shapes in a patch of sky that repeats, sliding east */
  var FIELD_W = 2600, FIELD_H = 1900;
  var CLOUDS = [];
  (function () {
    var R = GG.mulberry32 ? GG.mulberry32(20261123) : Math.random;
    for (var i = 0; i < 7; i++) {
      var lumps = [], n = 3 + Math.floor(R() * 2);
      for (var k = 0; k < n; k++) lumps.push({ dx: (k - (n - 1) / 2) * (110 + R() * 50), dy: (R() - 0.5) * 70, rx: 150 + R() * 110, ry: 90 + R() * 60 });
      CLOUDS.push({ x: R() * FIELD_W, y: R() * FIELD_H, v: 9 + R() * 7, lumps: lumps });
    }
  })();

  /* v1.30.1: each cloud's shadow is a few big soft lumps laid over each
     other, and every lump was drawn over the whole ground under it, every
     frame. Now each cloud's lumps are laid together once, into one small
     picture (it is all soft blur, so a third of the size looks the same),
     and each cloud is drawn with one picture. Laying them together at the
     same faintness gives the same darkness where they overlap. */
  var CLOUD_A = 0.16, CLOUD_SC = 0.34;
  GG.onFreshPictures(function () {   // v1.33.1
    blob = null; vig = null; vigKey = ''; vigCut = null;
    for (var i = 0; i < CLOUDS.length; i++) CLOUDS[i].img = null;
  });
  function baked(cl) {
    if (cl.img) return cl.img;
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, k, L;
    for (k = 0; k < cl.lumps.length; k++) {
      L = cl.lumps[k];
      x0 = Math.min(x0, L.dx - L.rx); x1 = Math.max(x1, L.dx + L.rx);
      y0 = Math.min(y0, L.dy - L.ry); y1 = Math.max(y1, L.dy + L.ry);
    }
    var pad = 2 / CLOUD_SC;
    x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
    var cv = document.createElement('canvas');
    cv.width = Math.ceil((x1 - x0) * CLOUD_SC); cv.height = Math.ceil((y1 - y0) * CLOUD_SC);
    var g = cv.getContext('2d');
    if (!g) return null;
    g.scale(CLOUD_SC, CLOUD_SC);
    g.translate(-x0, -y0);
    g.globalAlpha = CLOUD_A;
    var img = soft();
    for (k = 0; k < cl.lumps.length; k++) {
      L = cl.lumps[k];
      g.drawImage(img, L.dx - L.rx, L.dy - L.ry, L.rx * 2, L.ry * 2);
    }
    cl.img = { cv: cv, x: x0, y: y0, w: cv.width / CLOUD_SC, h: cv.height / CLOUD_SC };
    return cl.img;
  }

  var Polish = GG.Polish = {
    on: true,

    step: function (x, y, surf) {
      if (!this.on) return;
      if (surf === 'water') {
        if (rings.length < 14) rings.push({ x: x, y: y + 3, age: 0, life: 0.9 });
        return;
      }
      var col = DUST[surf == null ? 'grass' : surf];
      if (!col) return;
      var n = surf === 'grass' ? 2 : 3;
      for (var i = 0; i < n && puffs.length < 40; i++) {
        puffs.push({ x: x + (Math.random() - 0.5) * 8, y: y + 2 + Math.random() * 2, vx: (Math.random() - 0.5) * 16,
          vy: -(surf === 'grass' ? 26 : 10) - Math.random() * 12, r: surf === 'grass' ? 1.1 : 2.2 + Math.random() * 1.6,
          age: 0, life: surf === 'grass' ? 0.42 : 0.6, col: col, fleck: surf === 'grass' });
      }
    },

    burst: function (x, y, col) {
      if (!this.on) return;
      for (var i = 0; i < 9 && sparks.length < 36; i++) {
        var a = i / 9 * TAU + Math.random() * 0.3;
        sparks.push({ x: x, y: y, vx: Math.cos(a) * 62, vy: Math.sin(a) * 62 - 14, age: 0, life: 0.5 + Math.random() * 0.2,
          col: i % 3 ? '#fff6b8' : (col || '#ffffff'), r: 2 + Math.random() * 1.6 });
      }
    },

    update: function (dt, P) {
      var i;
      for (i = puffs.length - 1; i >= 0; i--) {
        var p = puffs[i]; p.age += dt;
        if (p.age >= p.life) { puffs.splice(i, 1); continue; }
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.fleck ? 110 : 14) * dt; p.vx *= 0.94;
      }
      for (i = rings.length - 1; i >= 0; i--) { rings[i].age += dt; if (rings[i].age >= rings[i].life) rings.splice(i, 1); }
      for (i = sparks.length - 1; i >= 0; i--) {
        var s = sparks[i]; s.age += dt;
        if (s.age >= s.life) { sparks.splice(i, 1); continue; }
        s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= 0.9; s.vy *= 0.9;
      }
      /* the net leaves a streak while it is moving */
      if (P && P.swinging && P.swinging() && P.netPoint) {
        var np = P.netPoint();
        if (np) trail.push({ x: np.x, y: np.y, age: 0 });
      }
      for (i = trail.length - 1; i >= 0; i--) { trail[i].age += dt; if (trail[i].age > 0.2) trail.splice(i, 1); }
      for (i = 0; i < CLOUDS.length; i++) CLOUDS[i].x = (CLOUDS[i].x + CLOUDS[i].v * dt) % FIELD_W;
    },

    /* on the ground, under everything that stands up */
    drawGround: function (c, cam) {
      var i;
      for (i = 0; i < rings.length; i++) {
        var r = rings[i], k = r.age / r.life;
        c.strokeStyle = 'rgba(255,255,255,' + (0.55 * (1 - k)).toFixed(3) + ')';
        c.lineWidth = 1.4;
        c.beginPath(); c.ellipse(r.x - cam.x, r.y - cam.y, 4 + k * 15, 2 + k * 6.5, 0, 0, TAU); c.stroke();
        if (k > 0.3) { c.beginPath(); c.ellipse(r.x - cam.x, r.y - cam.y, 2 + (k - 0.3) * 12, 1 + (k - 0.3) * 5, 0, 0, TAU); c.stroke(); }
      }
      for (i = 0; i < puffs.length; i++) {
        var p = puffs[i], q = p.age / p.life;
        c.globalAlpha = (p.fleck ? 0.9 : 0.5) * (1 - q);
        c.fillStyle = p.col;
        if (p.fleck) c.fillRect(p.x - cam.x - 0.7, p.y - cam.y - 1.4, 1.4, 2.8);
        else { c.beginPath(); c.arc(p.x - cam.x, p.y - cam.y, p.r * (0.7 + q * 0.9), 0, TAU); c.fill(); }
      }
      c.globalAlpha = 1;
    },

    /* over the world: the net's streak and the sparkles of a catch */
    drawOver: function (c, cam) {
      var i;
      if (trail.length > 1) {
        c.lineCap = 'round'; c.lineJoin = 'round';
        for (i = 1; i < trail.length; i++) {
          var a = trail[i - 1], b = trail[i], k = 1 - b.age / 0.2;
          if (k <= 0) continue;
          c.strokeStyle = 'rgba(255,255,255,' + (0.5 * k).toFixed(3) + ')';
          c.lineWidth = 2 + 7 * k;
          sline(c, a.x - cam.x, a.y - cam.y, b.x - cam.x, b.y - cam.y);
        }
      }
      for (i = 0; i < sparks.length; i++) {
        var s = sparks[i], q = s.age / s.life, r = s.r * (1 - q * 0.5), x = s.x - cam.x, y = s.y - cam.y;
        c.globalAlpha = 1 - q;
        c.fillStyle = s.col;
        pen(c, x, y - r * 2); c.quadraticCurveTo(x, y, x + r * 2, y); c.quadraticCurveTo(x, y, x, y + r * 2);
        c.quadraticCurveTo(x, y, x - r * 2, y); c.quadraticCurveTo(x, y, x, y - r * 2); c.fill();
      }
      c.globalAlpha = 1;
    },

    /* cloud shadows: only in daylight, and not under a grey rainy sky */
    drawClouds: function (c, cam, vw, vh, night, rain) {
      if (!this.on || rain || night > 0.6) return;
      var img = soft(), a = CLOUD_A * (1 - night / 0.6);
      for (var i = 0; i < CLOUDS.length; i++) {
        var cl = CLOUDS[i];
        /* where this cloud's nearest copy is, relative to the screen */
        var x = ((cl.x - cam.x * 1.0) % FIELD_W + FIELD_W) % FIELD_W, y = ((cl.y - cam.y) % FIELD_H + FIELD_H) % FIELD_H;
        if (x > FIELD_W - 500) x -= FIELD_W;
        if (y > FIELD_H - 300) y -= FIELD_H;
        if (x < -500 || x > vw + 500 || y < -300 || y > vh + 300) continue;
        var b = baked(cl);
        if (b) {
          /* its true edges: skip it when none of it is on the screen */
          if (x + b.x > vw || x + b.x + b.w < 0 || y + b.y > vh || y + b.y + b.h < 0) continue;
          c.globalAlpha = a / CLOUD_A;
          c.drawImage(b.cv, x + b.x, y + b.y, b.w, b.h);
          continue;
        }
        c.globalAlpha = a;
        for (var k = 0; k < cl.lumps.length; k++) {
          var L = cl.lumps[k];
          c.drawImage(img, x + L.dx - L.rx, y + L.dy - L.ry, L.rx * 2, L.ry * 2);
        }
      }
      c.globalAlpha = 1;
    },

    drawVignette: function (c, vw, vh) {
      if (!this.on) return;
      var cw = c.canvas && c.canvas.width;
      var key = Math.round(vw) + 'x' + Math.round(vh) + 'x' + cw;
      if (!vig || vigKey !== key) {
        vigKey = key;
        vig = document.createElement('canvas'); vig.width = 160; vig.height = 160;
        var g = vig.getContext('2d'), gr = g.createRadialGradient(80, 76, 52, 80, 80, 116);
        gr.addColorStop(0, 'rgba(10,24,30,0)'); gr.addColorStop(1, 'rgba(10,24,30,0.34)');
        rect(g, gr, 0, 0, 160, 160);
        vigCut = this.cutVignette(c, vw, vh);
      }
      if (!vigCut) { c.drawImage(vig, 0, 0, vw, vh); return; }
      for (var i = 0; i < vigCut.length; i += 8) {
        var q = vigCut;
        c.drawImage(vig, q[i], q[i + 1], q[i + 2], q[i + 3], q[i + 4], q[i + 5], q[i + 6], q[i + 7]);
      }
    },
    /* v1.45.1: the middle of the vignette is perfectly clear, so painting it
       was a whole screen's worth of work every frame for nothing. The frame
       is drawn as strips around the clear middle instead: the same picture,
       stretched exactly the same way, with every strip's edge on a whole
       screen pixel so no seam can show. Returns [sx, sy, sw, sh, dx, dy, dw,
       dh, ...], or null to draw it whole. */
    cutVignette: function (c, vw, vh) {
      var S = 0;
      try { if (typeof c.getTransform === 'function') { var m = c.getTransform(); if (m && !m.b && !m.c) S = m.a; } } catch (e) { S = 0; }
      if (!(S > 0) || !(vw > 0) || !(vh > 0)) return null;
      var DW = vw * S, DH = vh * S, CLEAR = 50, CX = 80, CY = 76, out = [];   // clear to 52: 2 to spare for smoothing
      function piece(x0, y0, x1, y1) {   // in screen pixels
        if (x1 - x0 < 0.5 || y1 - y0 < 0.5) return;
        out.push(x0 / DW * 160, y0 / DH * 160, (x1 - x0) / DW * 160, (y1 - y0) / DH * 160, x0 / S, y0 / S, (x1 - x0) / S, (y1 - y0) / S);
      }
      /* rows of the clear middle, in screen pixels */
      var BANDS = 10, top = Math.ceil((CY - CLEAR) / 160 * DH), bot = Math.floor((CY + CLEAR) / 160 * DH);
      if (bot - top < BANDS * 2) return null;
      piece(0, 0, DW, top);
      for (var b = 0; b < BANDS; b++) {
        var ra = top + Math.round((bot - top) * b / BANDS), rb = top + Math.round((bot - top) * (b + 1) / BANDS);
        var va = ra / DH * 160 - CY, vb = rb / DH * 160 - CY, dy = Math.max(Math.abs(va), Math.abs(vb));
        if (dy >= CLEAR) { piece(0, ra, DW, rb); continue; }
        var half = Math.sqrt(CLEAR * CLEAR - dy * dy);
        var xl = Math.ceil((CX - half) / 160 * DW), xr = Math.floor((CX + half) / 160 * DW);
        if (xr <= xl) { piece(0, ra, DW, rb); continue; }
        piece(0, ra, xl, rb);
        piece(xr, ra, DW, rb);
      }
      piece(0, bot, DW, DH);
      return out;
    },

    clear: function () { puffs.length = rings.length = sparks.length = trail.length = 0; },
    counts: function () { return { puffs: puffs.length, rings: rings.length, sparks: sparks.length, trail: trail.length, clouds: CLOUDS.length }; }
  };
})(window.GG = window.GG || {});
